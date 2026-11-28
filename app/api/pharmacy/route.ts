import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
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
    const filter = searchParams.get("filter"); // ALL, LOW_STOCK, EXPIRED
    const search = searchParams.get("search") || "";

    const medicines = await prisma.medicine.findMany({
      where: {
        hospitalId,
        ...(search
          ? {
              OR: [
                { name: { contains: search } },
                { genericName: { contains: search } },
                { manufacturer: { contains: search } },
              ],
            }
          : {}),
      },
      include: {
        inventories: true,
      },
      orderBy: { name: "asc" },
    });

    // Calculate aggregated inventory numbers
    let lowStockCount = 0;
    let expiredCount = 0;
    const now = new Date();

    const formattedMedicines = medicines.map((med) => {
      const totalStock = med.inventories.reduce((acc, inv) => acc + inv.quantityInStock, 0);
      const minReorder = Math.min(...med.inventories.map((i) => i.reorderLevel), 20);
      const isLowStock = totalStock <= minReorder;
      const isExpired = med.inventories.some((inv) => new Date(inv.expiryDate) <= now);

      if (isLowStock) lowStockCount++;
      if (isExpired) expiredCount++;

      return {
        ...med,
        totalStock,
        reorderLevel: minReorder,
        isLowStock,
        isExpired,
      };
    });

    let result = formattedMedicines;
    if (filter === "LOW_STOCK") {
      result = formattedMedicines.filter((m) => m.isLowStock);
    } else if (filter === "EXPIRED") {
      result = formattedMedicines.filter((m) => m.isExpired);
    }

    return NextResponse.json({
      success: true,
      stats: {
        totalMedicines: medicines.length,
        lowStockItems: lowStockCount,
        expiredItems: expiredCount,
      },
      medicines: result,
    });
  } catch (error: any) {
    console.error("Pharmacy GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Dispense Medicine Workflow with Atomic Stock Decrement OR Add New Medicine/Batch
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { action } = body;

    // Action: ADD NEW MEDICINE (Formulary + Initial Inventory Batch)
    if (action === "ADD_MEDICINE") {
      const {
        name,
        genericName,
        manufacturer,
        category,
        dosageForm,
        strength,
        unitPrice,
        purchasePrice,
        batchNumber,
        initialStock,
        reorderLevel,
        expiryDate,
        rackLocation,
      } = body;

      if (!name || !genericName || !strength) {
        return NextResponse.json(
          { success: false, error: "Brand Name, Generic Name, and Strength are required." },
          { status: 400 }
        );
      }

      // Check if medicine already exists
      const existing = await prisma.medicine.findUnique({
        where: {
          hospitalId_name_strength: {
            hospitalId,
            name: name.trim(),
            strength: strength.trim(),
          },
        },
      });

      if (existing) {
        return NextResponse.json(
          { success: false, error: `Medicine ${name} (${strength}) is already registered in the formulary.` },
          { status: 409 }
        );
      }

      const generatedBatch = batchNumber?.trim() || `BAT-${Math.floor(1000 + Math.random() * 9000)}`;
      const expDate = expiryDate ? new Date(expiryDate) : new Date(Date.now() + 365 * 24 * 3600 * 1000 * 1.5);
      const stockQty = Number(initialStock) || 50;

      const newMedicine = await prisma.$transaction(async (tx) => {
        const med = await tx.medicine.create({
          data: {
            hospitalId,
            name: name.trim(),
            genericName: genericName.trim(),
            manufacturer: manufacturer?.trim() || "Standard Pharma",
            category: category?.trim() || "General",
            dosageForm: dosageForm?.trim() || "TABLET",
            strength: strength.trim(),
            unitPrice: Number(unitPrice) || 50.0,
            purchasePrice: Number(purchasePrice) || Number(unitPrice) * 0.7 || 35.0,
            requiresPrescription: true,
          },
        });

        const inv = await tx.pharmacyInventory.create({
          data: {
            hospitalId,
            medicineId: med.id,
            batchNumber: generatedBatch,
            expiryDate: expDate,
            quantityInStock: stockQty,
            reorderLevel: Number(reorderLevel) || 20,
            rackLocation: rackLocation?.trim() || "Rack A-1",
            status: stockQty <= (Number(reorderLevel) || 20) ? "LOW_STOCK" : "IN_STOCK",
          },
        });

        return { ...med, inventory: inv };
      });

      await logAuditEvent({
        hospitalId,
        userId: user?.id,
        action: "MEDICINE_CATALOGUED",
        entityType: "Medicine",
        entityId: newMedicine.id,
        details: { name: newMedicine.name, strength: newMedicine.strength, batch: generatedBatch, initialStock: stockQty },
      });

      return NextResponse.json({ success: true, medicine: newMedicine }, { status: 201 });
    }

    // Action: ADD STOCK BATCH
    if (action === "ADD_BATCH") {
      const { medicineId: targetMedId, batchNumber: bNum, quantity, expiryDate: exp, reorderLevel: reorder, rackLocation: rack } = body;
      if (!targetMedId || !bNum || !quantity) {
        return NextResponse.json({ success: false, error: "Medicine ID, Batch Number, and Quantity are required." }, { status: 400 });
      }

      const expDate = exp ? new Date(exp) : new Date(Date.now() + 365 * 24 * 3600 * 1000);
      const batch = await prisma.pharmacyInventory.upsert({
        where: {
          medicineId_batchNumber: {
            medicineId: targetMedId,
            batchNumber: bNum.trim(),
          },
        },
        create: {
          hospitalId,
          medicineId: targetMedId,
          batchNumber: bNum.trim(),
          expiryDate: expDate,
          quantityInStock: Number(quantity),
          reorderLevel: Number(reorder) || 20,
          rackLocation: rack?.trim() || "Main Store",
          status: Number(quantity) <= (Number(reorder) || 20) ? "LOW_STOCK" : "IN_STOCK",
        },
        update: {
          quantityInStock: { increment: Number(quantity) },
          expiryDate: expDate,
          status: "IN_STOCK",
        },
      });

      return NextResponse.json({ success: true, batch }, { status: 201 });
    }

    // Default Action: DISPENSE MEDICINE
    const { medicineId, batchNumber, quantity, prescriptionId, patientId } = body;

    if (!medicineId || !quantity || quantity <= 0) {
      return NextResponse.json({ success: false, error: "Valid Medicine ID and quantity are required." }, { status: 400 });
    }

    // 1. Fetch Medicine & Inventory
    const medicine = await prisma.medicine.findUnique({
      where: { id: medicineId },
      include: { inventories: true },
    });

    if (!medicine) {
      return NextResponse.json({ success: false, error: "Medicine not found." }, { status: 404 });
    }

    // Pick target batch
    const targetInventory = batchNumber
      ? medicine.inventories.find((i) => i.batchNumber === batchNumber)
      : medicine.inventories.find((i) => i.quantityInStock >= quantity) || medicine.inventories[0];

    if (!targetInventory) {
      return NextResponse.json(
        { success: false, error: "No inventory batch found for this medicine." },
        { status: 404 }
      );
    }

    // Check stock sufficiency
    if (targetInventory.quantityInStock < quantity) {
      return NextResponse.json(
        {
          success: false,
          error: `Insufficient stock in batch ${targetInventory.batchNumber}. Available: ${targetInventory.quantityInStock}, Requested: ${quantity}.`,
        },
        { status: 409 }
      );
    }

    // Check expiry
    if (new Date(targetInventory.expiryDate) <= new Date()) {
      return NextResponse.json(
        {
          success: false,
          error: `Batch ${targetInventory.batchNumber} has expired on ${new Date(targetInventory.expiryDate).toLocaleDateString()}. Dispensing expired medicines is strictly forbidden.`,
        },
        { status: 400 }
      );
    }

    // Transactional stock decrement & dispense log
    const dispenseResult = await prisma.$transaction(async (tx) => {
      const newStock = targetInventory.quantityInStock - quantity;
      const isNowLow = newStock <= targetInventory.reorderLevel;

      // 1. Decrement Inventory
      const updatedInv = await tx.pharmacyInventory.update({
        where: { id: targetInventory.id },
        data: {
          quantityInStock: newStock,
          status: isNowLow ? "LOW_STOCK" : newStock === 0 ? "OUT_OF_STOCK" : "IN_STOCK",
        },
      });

      // 2. Create Dispense Log
      const totalPrice = quantity * medicine.unitPrice;
      const log = await tx.medicineDispenseLog.create({
        data: {
          hospitalId,
          prescriptionId: prescriptionId || null,
          medicineId,
          quantityDispensed: quantity,
          unitPrice: medicine.unitPrice,
          totalPrice,
          dispensedByUserId: user?.id,
          batchNumber: targetInventory.batchNumber,
        },
      });

      // 3. Update prescription item dispensed quantity if linked
      if (prescriptionId) {
        await tx.prescription.update({
          where: { id: prescriptionId },
          data: { status: "DISPENSED", dispensedAt: new Date() },
        });
      }

      return { updatedInv, log, isNowLow, newStock, totalPrice };
    });

    // Automation: Trigger Low Stock Alert if threshold reached (Requirement 10 & 21)
    if (dispenseResult.isNowLow) {
      await sendNotification({
        hospitalId,
        recipientRole: "PHARMACIST",
        title: "⚠️ Low Medicine Stock Alert",
        message: `${medicine.name} (Batch ${targetInventory.batchNumber}) is low: only ${dispenseResult.newStock} units remaining (Threshold: ${targetInventory.reorderLevel}).`,
        type: "PHARMACY_ALERT",
        link: `/pharmacy`,
      });
    }

    // Audit Log
    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "MEDICINE_DISPENSED",
      entityType: "Medicine",
      entityId: medicine.id,
      details: {
        medicineName: medicine.name,
        quantity,
        batchNumber: targetInventory.batchNumber,
        totalPrice: dispenseResult.totalPrice,
      },
    });

    return NextResponse.json({
      success: true,
      dispense: dispenseResult.log,
      remainingStock: dispenseResult.newStock,
    });
  } catch (error: any) {
    console.error("Dispense error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
