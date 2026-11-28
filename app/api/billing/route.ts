import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generateInvoiceNumber, generatePaymentNumber } from "@/lib/utils";
import { logAuditEvent } from "@/lib/audit";
import { sendNotification } from "@/lib/notifications";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const patientId = searchParams.get("patientId");

    let where: any = { hospitalId };

    if (user?.role === "PATIENT") {
      const patient = await prisma.patient.findFirst({
        where: { hospitalId, userId: user.id },
      });
      if (patient) where.patientId = patient.id;
    } else if (patientId) {
      where.patientId = patientId;
    }

    if (status && status !== "ALL") where.status = status;

    const invoices = await prisma.invoice.findMany({
      where,
      include: {
        patient: true,
        items: true,
        payments: {
          include: { receivedBy: true },
        },
      },
      orderBy: { issueDate: "desc" },
    });

    const totalBilled = invoices.reduce((acc, i) => acc + i.totalAmount, 0);
    const totalCollected = invoices.reduce((acc, i) => acc + i.paidAmount, 0);
    const totalPending = invoices
      .filter((i) => i.status !== "PAID" && i.status !== "CANCELLED")
      .reduce((acc, i) => acc + Math.max(0, i.totalAmount - i.paidAmount), 0);

    return NextResponse.json({
      success: true,
      stats: {
        totalInvoices: invoices.length,
        totalBilled,
        totalCollected,
        totalPending,
      },
      invoices,
    });
  } catch (error: any) {
    console.error("Billing GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Create Invoice OR Record Payment
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { action } = body;

    // Action 1: RECORD PAYMENT
    if (action === "RECORD_PAYMENT") {
      const { invoiceId, amount, paymentMethod, transactionId, notes } = body;

      if (!invoiceId || !amount || amount <= 0) {
        return NextResponse.json(
          { success: false, error: "Invoice ID and valid payment amount are required." },
          { status: 400 }
        );
      }

      const invoice = await prisma.invoice.findUnique({
        where: { id: invoiceId },
        include: { patient: true },
      });

      if (!invoice) {
        return NextResponse.json({ success: false, error: "Invoice not found." }, { status: 404 });
      }

      const paymentResult = await prisma.$transaction(async (tx) => {
        const newPaidAmount = invoice.paidAmount + Number(amount);
        const newStatus =
          newPaidAmount >= invoice.totalAmount ? "PAID" : "PARTIALLY_PAID";

        // 1. Update Invoice
        const updatedInvoice = await tx.invoice.update({
          where: { id: invoiceId },
          data: {
            paidAmount: newPaidAmount,
            status: newStatus,
          },
        });

        // 2. Create Payment Record
        const paymentNumber = generatePaymentNumber();
        const receiptNumber = `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

        const payment = await tx.payment.create({
          data: {
            hospitalId,
            invoiceId,
            paymentNumber,
            receiptNumber,
            amount: Number(amount),
            paymentMethod: paymentMethod || "CASH",
            transactionId: transactionId || null,
            notes: notes || null,
            receivedByUserId: user?.id,
          },
        });

        return { updatedInvoice, payment };
      });

      // Notify Patient & Accountant
      await sendNotification({
        hospitalId,
        recipientRole: "ACCOUNTANT",
        title: "Payment Collected",
        message: `₹${amount} received for Invoice ${invoice.invoiceNumber} (${paymentMethod}).`,
        type: "BILLING",
        link: `/billing`,
      });

      await logAuditEvent({
        hospitalId,
        userId: user?.id,
        action: "PAYMENT_RECORDED",
        entityType: "Payment",
        entityId: paymentResult.payment.id,
        details: {
          invoiceNumber: invoice.invoiceNumber,
          amount,
          method: paymentMethod,
        },
      });

      return NextResponse.json({ success: true, ...paymentResult }, { status: 201 });
    }

    // Action 2: CREATE NEW INVOICE
    const { patientId, admissionId, items, discount, tax, notes, dueDate } = body;

    if (!patientId || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Patient ID and at least one itemized line charge are required." },
        { status: 400 }
      );
    }

    const subtotal = items.reduce((acc: number, item: any) => acc + (item.quantity || 1) * item.unitPrice, 0);
    const disc = Number(discount) || 0;
    const txRate = Number(tax) || subtotal * 0.05; // 5% default
    const totalAmount = Math.max(0, subtotal - disc + txRate);
    const invoiceNumber = generateInvoiceNumber();

    const createdInvoice = await prisma.$transaction(async (tx) => {
      const inv = await tx.invoice.create({
        data: {
          hospitalId,
          patientId,
          admissionId: admissionId || null,
          invoiceNumber,
          issueDate: new Date(),
          dueDate: dueDate ? new Date(dueDate) : new Date(Date.now() + 7 * 24 * 3600 * 1000),
          subtotal,
          discount: disc,
          tax: txRate,
          totalAmount,
          paidAmount: 0,
          status: "PENDING",
          notes: notes || null,
        },
      });

      for (const item of items) {
        await tx.invoiceItem.create({
          data: {
            invoiceId: inv.id,
            itemType: item.itemType || "MISC",
            description: item.description,
            quantity: item.quantity || 1,
            unitPrice: item.unitPrice,
            totalPrice: (item.quantity || 1) * item.unitPrice,
            referenceId: item.referenceId || null,
          },
        });
      }

      return inv;
    });

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "INVOICE_GENERATED",
      entityType: "Invoice",
      entityId: createdInvoice.id,
      details: { invoiceNumber, totalAmount },
    });

    return NextResponse.json({ success: true, invoice: createdInvoice }, { status: 201 });
  } catch (error: any) {
    console.error("Billing POST error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
