import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { logAuditEvent } from "@/lib/audit";

export async function GET(req: NextRequest) {
  try {
    // Validate Vercel Cron Secret if configured
    const authHeader = req.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ success: false, error: "Unauthorized cron execution" }, { status: 401 });
    }

    // 1. Find all currently admitted inpatients occupying a bed
    const activeAdmissions = await prisma.admission.findMany({
      where: {
        status: "ADMITTED",
      },
      include: {
        bed: { include: { ward: true } },
        patient: true,
      },
    });

    let processedCount = 0;
    const todayStr = new Date().toISOString().split("T")[0];

    for (const admission of activeAdmissions) {
      if (!admission.bed) continue;

      const dailyRate = admission.bed.dailyCharge || 1500;
      const bedName = `${admission.bed.bedNumber} (${admission.bed.ward?.name || "Ward"})`;

      // Find or create active invoice for this admission
      let invoice = await prisma.invoice.findFirst({
        where: {
          patientId: admission.patientId,
          status: { in: ["PENDING", "PARTIALLY_PAID"] },
        },
        orderBy: { createdAt: "desc" },
      });

      if (!invoice) {
        invoice = await prisma.invoice.create({
          data: {
            hospitalId: admission.hospitalId,
            patientId: admission.patientId,
            invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
            subtotal: dailyRate,
            discount: 0,
            tax: Math.round(dailyRate * 0.05), // 5% healthcare GST
            totalAmount: Math.round(dailyRate * 1.05),
            paidAmount: 0,
            status: "PENDING",
            dueDate: new Date(Date.now() + 7 * 86400000),
          },
        });
      } else {
        // Update existing invoice
        const addedTax = Math.round(dailyRate * 0.05);
        const addedTotal = Math.round(dailyRate * 1.05);

        await prisma.invoice.update({
          where: { id: invoice.id },
          data: {
            subtotal: invoice.subtotal + dailyRate,
            tax: invoice.tax + addedTax,
            totalAmount: invoice.totalAmount + addedTotal,
          },
        });
      }

      // Add Itemized charge
      await prisma.invoiceItem.create({
        data: {
          invoiceId: invoice.id,
          itemType: "BED_CHARGE",
          description: `Daily Inpatient Bed Charge [${todayStr}] - ${bedName}`,
          quantity: 1,
          unitPrice: dailyRate,
          totalPrice: dailyRate,
        },
      });

      processedCount++;
    }

    await logAuditEvent({
      hospitalId: activeAdmissions[0]?.hospitalId || "system",
      action: "MIDNIGHT_BED_CHARGES_COMPLETED",
      entityType: "Cron",
      details: `Automated midnight bed charges posted for ${processedCount} active inpatients.`,
    });

    return NextResponse.json({
      success: true,
      processed: processedCount,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Midnight bed charge cron error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
