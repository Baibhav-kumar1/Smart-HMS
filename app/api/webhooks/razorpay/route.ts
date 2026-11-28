import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { logAuditEvent } from "@/lib/audit";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_KEY_SECRET;

    // Verify webhook signature if real secret is configured
    if (webhookSecret && !webhookSecret.includes("placeholder") && signature) {
      const expectedSignature = crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("hex");

      if (expectedSignature !== signature) {
        return NextResponse.json({ success: false, error: "Invalid webhook signature" }, { status: 400 });
      }
    }

    const event = JSON.parse(rawBody);

    if (event.event === "payment.captured" || event.event === "order.paid") {
      const paymentEntity = event.payload?.payment?.entity;
      const notes = paymentEntity?.notes || event.payload?.order?.entity?.notes || {};
      const invoiceId = notes.invoiceId;
      const amountPaid = (paymentEntity?.amount || 0) / 100;

      if (invoiceId) {
        const invoice = await prisma.invoice.findUnique({
          where: { id: invoiceId },
          include: { patient: true },
        });

        if (invoice) {
          const newPaidAmount = invoice.paidAmount + amountPaid;
          const newStatus = newPaidAmount >= invoice.totalAmount ? "PAID" : "PARTIALLY_PAID";

          await prisma.$transaction([
            prisma.invoice.update({
              where: { id: invoiceId },
              data: {
                paidAmount: newPaidAmount,
                status: newStatus,
              },
            }),
            prisma.payment.create({
              data: {
                hospitalId: invoice.hospitalId,
                invoiceId: invoice.id,
                paymentNumber: `PAY-${Date.now().toString().slice(-6)}`,
                receiptNumber: `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
                amount: amountPaid,
                paymentMethod: "UPI_ONLINE",
                transactionId: paymentEntity?.id || `txn_${Date.now()}`,
                notes: "Razorpay Online Webhook Settlement",
              },
            }),
          ]);

          await logAuditEvent({
            hospitalId: invoice.hospitalId,
            action: "ONLINE_PAYMENT_CAPTURED",
            entityType: "Invoice",
            entityId: invoiceId,
            details: `Razorpay captured ₹${amountPaid} for invoice ${invoice.invoiceNumber}. New status: ${newStatus}`,
          });
        }
      }
    }

    return NextResponse.json({ success: true, received: true });
  } catch (error: any) {
    console.error("Razorpay webhook error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
