import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { logAuditEvent } from "@/lib/audit";

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ success: false, error: "Unauthorized cron execution" }, { status: 401 });
    }

    const thirtyDaysFromNow = new Date(Date.now() + 30 * 86400000);
    const expiringBatches = await prisma.pharmacyInventory.findMany({
      where: {
        expiryDate: { lte: thirtyDaysFromNow },
        quantityInStock: { gt: 0 },
      },
      include: {
        medicine: true,
      },
    });

    const flagged = expiringBatches.map((b) => ({
      id: b.id,
      batchNumber: b.batchNumber,
      medicineName: b.medicine.name,
      quantityRemaining: b.quantityInStock,
      expiryDate: new Date(b.expiryDate).toISOString().split("T")[0],
      daysLeft: Math.ceil((new Date(b.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
    }));

    if (flagged.length > 0) {
      await logAuditEvent({
        hospitalId: expiringBatches[0]?.hospitalId || "system",
        action: "MEDICINE_EXPIRY_SCAN_COMPLETED",
        entityType: "Pharmacy",
        details: `Identified ${flagged.length} medicine batch(es) nearing expiry within 30 days.`,
      });
    }

    return NextResponse.json({
      success: true,
      expiringCount: flagged.length,
      batches: flagged,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Medicine expiry cron error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
