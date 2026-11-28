import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generatePatientId, generateAdmissionNumber } from "@/lib/utils";
import { logAuditEvent } from "@/lib/audit";
import { sendNotification } from "@/lib/notifications";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    // Fetch active emergency admissions
    const emergencyAdmissions = await prisma.admission.findMany({
      where: {
        hospitalId,
        emergencyAdmission: true,
        status: "ADMITTED",
      },
      include: {
        patient: true,
        doctor: { include: { user: true } },
        bed: { include: { room: true, ward: true } },
      },
      orderBy: { admissionDate: "desc" },
    });

    // Available emergency beds
    const emergencyBeds = await prisma.bed.findMany({
      where: {
        hospitalId,
        status: "AVAILABLE",
        room: { type: "EMERGENCY" },
      },
      include: { room: true, ward: true },
    });

    // Available on-duty trauma / emergency doctors
    const emergencyDoctors = await prisma.doctor.findMany({
      where: {
        hospitalId,
        isAvailable: true,
      },
      include: { user: true, department: true },
    });

    return NextResponse.json({
      success: true,
      stats: {
        activeEmergencyCount: emergencyAdmissions.length,
        availableEmergencyBeds: emergencyBeds.length,
      },
      emergencyAdmissions,
      emergencyBeds,
      emergencyDoctors,
    });
  } catch (error: any) {
    console.error("Emergency GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Rapid Emergency Patient Intake & Triage Bed Allocation
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const {
      patientId,
      // If walk-in unknown or new patient:
      isNewPatient,
      firstName,
      lastName,
      gender,
      dateOfBirth,
      phone,
      // Triage clinical parameters assessed by healthcare professional (Section 14)
      triageLevel, // RED, YELLOW, GREEN
      chiefComplaint,
      admittingDiagnosis,
      doctorId,
      bedId,
      triageClinicianName,
    } = body;

    if (!triageLevel || !chiefComplaint || !doctorId) {
      return NextResponse.json(
        { success: false, error: "Triage priority level, Chief complaint, and Assigned Doctor are required." },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      let finalPatientId = patientId;

      // 1. Create Patient if quick walk-in
      if (isNewPatient || !patientId) {
        const patientNumber = generatePatientId();
        const createdPatient = await tx.patient.create({
          data: {
            hospitalId,
            patientNumber,
            firstName: firstName || "Emergency",
            lastName: lastName || `Patient-${Math.floor(100 + Math.random() * 900)}`,
            gender: gender || "MALE",
            dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : new Date("1990-01-01"),
            phone: phone || "+91 99999 00000",
            status: "ADMITTED",
          },
        });
        finalPatientId = createdPatient.id;
      } else {
        await tx.patient.update({
          where: { id: patientId },
          data: { status: "ADMITTED" },
        });
      }

      // 2. Pick or allocate bed
      let allocatedBedId = bedId;
      if (!allocatedBedId) {
        // Auto-select first available emergency bed
        const firstAvail = await tx.bed.findFirst({
          where: { hospitalId, status: "AVAILABLE", room: { type: "EMERGENCY" } },
        });
        if (firstAvail) allocatedBedId = firstAvail.id;
      }

      if (allocatedBedId) {
        await tx.bed.update({
          where: { id: allocatedBedId },
          data: { status: "OCCUPIED" },
        });
      }

      // 3. Create Emergency Admission
      const admissionNumber = generateAdmissionNumber();
      const admission = await tx.admission.create({
        data: {
          hospitalId,
          patientId: finalPatientId,
          doctorId,
          bedId: allocatedBedId,
          admissionNumber,
          admissionDate: new Date(),
          admittingDiagnosis: `[TRIAGE ${triageLevel}] ${admittingDiagnosis || chiefComplaint}`,
          emergencyAdmission: true,
          status: "ADMITTED",
        },
        include: {
          patient: true,
          doctor: { include: { user: true } },
          bed: { include: { room: true, ward: true } },
        },
      });

      return admission;
    });

    // Alert Trauma Team
    await sendNotification({
      hospitalId,
      title: `🚨 EMERGENCY CASE: Priority [${triageLevel}]`,
      message: `${result.patient.firstName} ${result.patient.lastName} admitted under Dr. ${result.doctor.user.name}. Bed: ${result.bed?.bedNumber || "Pending"}.`,
      type: "EMERGENCY",
      link: `/emergency`,
    });

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "EMERGENCY_TRIAGE_INTAKE",
      entityType: "Admission",
      entityId: result.id,
      details: {
        triageLevel,
        triageClinician: triageClinicianName || user?.name,
        patient: `${result.patient.firstName} ${result.patient.lastName}`,
      },
    });

    return NextResponse.json({ success: true, admission: result }, { status: 201 });
  } catch (error: any) {
    console.error("Emergency triage error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
