import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generatePrescriptionNumber } from "@/lib/utils";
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
    const patientId = searchParams.get("patientId");

    const where: any = { hospitalId };
    if (patientId) where.patientId = patientId;

    const records = await prisma.medicalRecord.findMany({
      where,
      include: {
        patient: true,
        doctor: { include: { user: true } },
        diagnoses: true,
        prescriptions: { include: { items: true } },
      },
      orderBy: { visitDate: "desc" },
    });

    return NextResponse.json({ success: true, count: records.length, records });
  } catch (error: any) {
    console.error("EMR GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    // Role check: Only Doctors or Admins can submit medical records/prescriptions (Section 9)
    if (user?.role !== "DOCTOR" && user?.role !== "HOSPITAL_ADMIN" && user?.role !== "SUPER_ADMIN") {
      return NextResponse.json(
        { success: false, error: "FORBIDDEN: Only authorized medical doctors can create clinical diagnoses or prescriptions." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const {
      patientId,
      doctorId,
      appointmentId,
      chiefComplaint,
      vitalSigns, // { bp, pulse, temp, spo2, respiratoryRate, weight, height, bmi }
      doctorNotes,
      treatmentPlan,
      followUpDate,
      diagnoses, // array of { condition, icdCode, type, severity, notes }
      prescriptionItems, // array of { medicineId, medicineName, dosage, frequency, durationDays, instructions, quantity }
    } = body;

    if (!patientId || !doctorId || !chiefComplaint || !doctorNotes) {
      return NextResponse.json(
        { success: false, error: "Patient, Doctor, Chief complaint, and Doctor clinical notes are required." },
        { status: 400 }
      );
    }

    // Transactional save for data integrity
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create Medical Record
      const medicalRecord = await tx.medicalRecord.create({
        data: {
          hospitalId,
          patientId,
          doctorId,
          appointmentId: appointmentId || null,
          visitDate: new Date(),
          chiefComplaint,
          vitalSigns: typeof vitalSigns === "object" ? JSON.stringify(vitalSigns) : vitalSigns,
          doctorNotes,
          treatmentPlan: treatmentPlan || null,
          followUpDate: followUpDate ? new Date(followUpDate) : null,
        },
      });

      // 2. Create Diagnoses
      if (Array.isArray(diagnoses) && diagnoses.length > 0) {
        for (const d of diagnoses) {
          if (d.condition) {
            await tx.diagnosis.create({
              data: {
                medicalRecordId: medicalRecord.id,
                condition: d.condition,
                icdCode: d.icdCode || null,
                type: d.type || "PRIMARY",
                severity: d.severity || "MODERATE",
                notes: d.notes || null,
              },
            });
          }
        }
      }

      // 3. Create Prescription if items are present
      let prescription = null;
      if (Array.isArray(prescriptionItems) && prescriptionItems.length > 0) {
        const prescriptionNumber = generatePrescriptionNumber();
        prescription = await tx.prescription.create({
          data: {
            hospitalId,
            medicalRecordId: medicalRecord.id,
            patientId,
            doctorId,
            prescriptionNumber,
            notes: treatmentPlan || "Follow dosage strictly",
            status: "ACTIVE",
          },
        });

        for (const item of prescriptionItems) {
          await tx.prescriptionItem.create({
            data: {
              prescriptionId: prescription.id,
              medicineId: item.medicineId || null,
              medicineName: item.medicineName,
              dosage: item.dosage || "1 tablet",
              frequency: item.frequency || "Twice daily",
              durationDays: item.durationDays || 5,
              instructions: item.instructions || "After meals",
              quantity: item.quantity || 10,
            },
          });
        }
      }

      // 4. Update appointment if linked
      if (appointmentId) {
        await tx.appointment.update({
          where: { id: appointmentId },
          data: { status: "COMPLETED" },
        });
      }

      return { medicalRecord, prescription };
    });

    // Audit Log
    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "CLINICAL_CONSULTATION_COMPLETED",
      entityType: "MedicalRecord",
      entityId: result.medicalRecord.id,
      details: {
        patientId,
        doctorId,
        hasPrescription: !!result.prescription,
      },
    });

    // Notify Pharmacy
    if (result.prescription) {
      await sendNotification({
        hospitalId,
        recipientRole: "PHARMACIST",
        title: "New Digital Prescription Issued",
        message: `Prescription ${result.prescription.prescriptionNumber} awaiting dispensing.`,
        type: "PHARMACY_ALERT",
        link: `/pharmacy`,
      });
    }

    return NextResponse.json({ success: true, ...result }, { status: 201 });
  } catch (error: any) {
    console.error("EMR POST error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
