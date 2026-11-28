import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generateAdmissionNumber } from "@/lib/utils";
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
    const wardId = searchParams.get("wardId");
    const status = searchParams.get("status");

    const where: any = { hospitalId };
    if (wardId && wardId !== "ALL") where.wardId = wardId;
    if (status && status !== "ALL") where.status = status;

    const [wards, beds] = await Promise.all([
      prisma.ward.findMany({
        where: { hospitalId },
        include: {
          rooms: true,
          beds: true,
        },
        orderBy: { name: "asc" },
      }),
      prisma.bed.findMany({
        where,
        include: {
          ward: true,
          room: true,
          admissions: {
            where: { status: "ADMITTED" },
            include: {
              patient: true,
              doctor: { include: { user: true } },
            },
          },
        },
        orderBy: { bedNumber: "asc" },
      }),
    ]);

    const stats = {
      total: beds.length,
      available: beds.filter((b) => b.status === "AVAILABLE").length,
      occupied: beds.filter((b) => b.status === "OCCUPIED").length,
      reserved: beds.filter((b) => b.status === "RESERVED").length,
      maintenance: beds.filter((b) => b.status === "UNDER_MAINTENANCE").length,
    };

    return NextResponse.json({ success: true, stats, wards, beds });
  } catch (error: any) {
    console.error("Beds GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Inpatient Admission (Allocates Bed) OR Create New Bed
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { action } = body;

    // Action: CREATE NEW BED
    if (action === "CREATE_BED") {
      const { wardId, bedNumber, roomId, bedType, dailyCharge } = body;

      if (!wardId || !bedNumber) {
        return NextResponse.json(
          { success: false, error: "Ward and Bed Number are required." },
          { status: 400 }
        );
      }

      const formattedBedNumber = bedNumber.trim().toUpperCase();

      const existingBed = await prisma.bed.findUnique({
        where: {
          hospitalId_bedNumber: {
            hospitalId,
            bedNumber: formattedBedNumber,
          },
        },
      });

      if (existingBed) {
        return NextResponse.json(
          { success: false, error: `Bed ${formattedBedNumber} already exists in this hospital.` },
          { status: 409 }
        );
      }

      let targetRoomId = roomId;
      if (!targetRoomId) {
        const room = await prisma.room.findFirst({ where: { wardId } });
        if (room) {
          targetRoomId = room.id;
        } else {
          const newRoom = await prisma.room.create({
            data: {
              hospitalId,
              wardId,
              roomNumber: `Room-${formattedBedNumber}`,
              type: bedType || "GENERAL",
              dailyRate: Number(dailyCharge) || 1200.0,
            },
          });
          targetRoomId = newRoom.id;
        }
      }

      const newBed = await prisma.bed.create({
        data: {
          hospitalId,
          wardId,
          roomId: targetRoomId,
          bedNumber: formattedBedNumber,
          type: bedType || "STANDARD",
          dailyCharge: Number(dailyCharge) || 1200.0,
          status: "AVAILABLE",
        },
        include: { ward: true, room: true },
      });

      await logAuditEvent({
        hospitalId,
        userId: user?.id,
        action: "BED_CREATED",
        entityType: "Bed",
        entityId: newBed.id,
        details: { bedNumber: newBed.bedNumber, wardId: newBed.wardId, type: newBed.type },
      });

      return NextResponse.json({ success: true, bed: newBed }, { status: 201 });
    }

    // Default Action: INPATIENT ADMISSION
    const { patientId, doctorId, bedId, admittingDiagnosis, emergencyAdmission } = body;

    if (!patientId || !doctorId || !bedId || !admittingDiagnosis) {
      return NextResponse.json(
        { success: false, error: "Patient, Doctor, Bed, and Admitting Diagnosis are required." },
        { status: 400 }
      );
    }

    // Automation: Verify Bed is currently Available (Section 8 requirement)
    const targetBed = await prisma.bed.findUnique({
      where: { id: bedId },
      include: { ward: true, room: true },
    });

    if (!targetBed) {
      return NextResponse.json({ success: false, error: "Selected bed does not exist." }, { status: 404 });
    }

    if (targetBed.status !== "AVAILABLE") {
      return NextResponse.json(
        {
          success: false,
          error: `Bed ${targetBed.bedNumber} is currently ${targetBed.status}. Please select an AVAILABLE bed.`,
        },
        { status: 409 }
      );
    }

    const admissionNumber = generateAdmissionNumber();

    // Transactional admission & bed state transition
    const admission = await prisma.$transaction(async (tx) => {
      // 1. Mark bed as OCCUPIED
      await tx.bed.update({
        where: { id: bedId },
        data: { status: "OCCUPIED" },
      });

      // 2. Mark patient as ADMITTED
      await tx.patient.update({
        where: { id: patientId },
        data: { status: "ADMITTED" },
      });

      // 3. Create Admission Record
      return await tx.admission.create({
        data: {
          hospitalId,
          patientId,
          doctorId,
          bedId,
          admissionNumber,
          admissionDate: new Date(),
          admittingDiagnosis,
          emergencyAdmission: Boolean(emergencyAdmission),
          status: "ADMITTED",
        },
        include: {
          patient: true,
          doctor: { include: { user: true } },
          bed: { include: { ward: true, room: true } },
        },
      });
    });

    // Notify Nurse & On-duty staff
    await sendNotification({
      hospitalId,
      recipientRole: "NURSE",
      title: "New Inpatient Admitted",
      message: `${admission.patient.firstName} ${admission.patient.lastName} admitted to Bed ${targetBed.bedNumber} (${targetBed.ward.name}).`,
      type: "ADMISSION",
      link: `/beds`,
    });

    // Audit Log
    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "PATIENT_ADMITTED",
      entityType: "Admission",
      entityId: admission.id,
      details: {
        admissionNumber,
        bedNumber: targetBed.bedNumber,
        patient: `${admission.patient.firstName} ${admission.patient.lastName}`,
      },
    });

    return NextResponse.json({ success: true, admission }, { status: 201 });
  } catch (error: any) {
    console.error("Bed admission error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Inpatient Discharge (Releases Bed)
export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { admissionId, dischargeType, summaryNotes, followUpInstructions } = body;

    if (!admissionId || !summaryNotes) {
      return NextResponse.json(
        { success: false, error: "Admission ID and Clinical discharge summary notes are required." },
        { status: 400 }
      );
    }

    const existingAdmission = await prisma.admission.findUnique({
      where: { id: admissionId },
      include: { patient: true, bed: true },
    });

    if (!existingAdmission) {
      return NextResponse.json({ success: false, error: "Admission not found." }, { status: 404 });
    }

    const dischargeResult = await prisma.$transaction(async (tx) => {
      // 1. Release Bed to AVAILABLE
      await tx.bed.update({
        where: { id: existingAdmission.bedId },
        data: { status: "AVAILABLE" },
      });

      // 2. Update patient status to DISCHARGED
      await tx.patient.update({
        where: { id: existingAdmission.patientId },
        data: { status: "DISCHARGED" },
      });

      // 3. Mark admission DISCHARGED
      const updatedAdmission = await tx.admission.update({
        where: { id: admissionId },
        data: {
          status: "DISCHARGED",
          dischargeDate: new Date(),
          dischargeSummary: summaryNotes,
        },
      });

      // 4. Create formal Discharge Record
      const discharge = await tx.discharge.create({
        data: {
          admissionId,
          dischargeDate: new Date(),
          dischargeType: dischargeType || "NORMAL",
          summaryNotes,
          followUpInstructions: followUpInstructions || null,
          dischargeApprovedById: user?.id,
        },
      });

      return { updatedAdmission, discharge };
    });

    // Notify Billing and Admin
    await sendNotification({
      hospitalId,
      recipientRole: "ACCOUNTANT",
      title: "Patient Discharged",
      message: `${existingAdmission.patient.firstName} ${existingAdmission.patient.lastName} discharged from Bed ${existingAdmission.bed.bedNumber}. Please reconcile invoice.`,
      type: "BILLING",
      link: `/billing`,
    });

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "PATIENT_DISCHARGED",
      entityType: "Admission",
      entityId: admissionId,
      details: {
        admissionNumber: existingAdmission.admissionNumber,
        bedNumber: existingAdmission.bed.bedNumber,
      },
    });

    return NextResponse.json({ success: true, ...dischargeResult });
  } catch (error: any) {
    console.error("Bed discharge error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
