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
    const status = searchParams.get("status");
    const doctorId = searchParams.get("doctorId");
    const departmentId = searchParams.get("departmentId");

    let where: any = { hospitalId };

    if (user?.role === "PATIENT") {
      // Find patient record linked to this user
      const patient = await prisma.patient.findFirst({
        where: { hospitalId, userId: user.id },
      });
      if (patient) {
        where.patientId = patient.id;
      }
    } else if (user?.role === "DOCTOR") {
      const doctor = await prisma.doctor.findFirst({
        where: { hospitalId, userId: user.id },
      });
      if (doctor) {
        where.doctorId = doctor.id;
      }
    }

    if (status && status !== "ALL") {
      where.status = status;
    }
    if (doctorId && doctorId !== "ALL") {
      where.doctorId = doctorId;
    }
    if (departmentId && departmentId !== "ALL") {
      where.departmentId = departmentId;
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        patient: true,
        doctor: { include: { user: true } },
        department: true,
        medicalRecord: true,
      },
      orderBy: { appointmentDate: "desc" },
    });

    return NextResponse.json({ success: true, count: appointments.length, appointments });
  } catch (error: any) {
    console.error("Appointments GET error:", error);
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

    const body = await req.json();
    const { patientId, doctorId, departmentId, appointmentDate, timeSlot, reason, type } = body;

    if (!patientId || !doctorId || !departmentId || !appointmentDate || !timeSlot) {
      return NextResponse.json(
        { success: false, error: "Patient, Doctor, Department, Date, and Time slot are required." },
        { status: 400 }
      );
    }

    const targetDate = new Date(appointmentDate);
    // Normalize date to start of day for comparison
    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);

    // Automation: Double-booking prevention algorithm (Requirement 6)
    const existingConflict = await prisma.appointment.findFirst({
      where: {
        hospitalId,
        doctorId,
        appointmentDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
        timeSlot,
        status: { notIn: ["CANCELLED", "NO_SHOW"] },
      },
    });

    if (existingConflict) {
      return NextResponse.json(
        {
          success: false,
          error: `Dr. is already booked for ${timeSlot} on this date. Please select another time slot.`,
        },
        { status: 409 }
      );
    }

    // Fetch doctor fee
    const doctor = await prisma.doctor.findUnique({
      where: { id: doctorId },
      include: { user: true },
    });

    // Count today's tokens for this doctor
    const tokenCount = await prisma.appointment.count({
      where: {
        hospitalId,
        doctorId,
        appointmentDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    const appointment = await prisma.appointment.create({
      data: {
        hospitalId,
        patientId,
        doctorId,
        departmentId,
        appointmentDate: targetDate,
        timeSlot,
        type: type || "CONSULTATION",
        reason: reason || "General Consultation",
        consultationFee: doctor?.consultationFee || 500,
        tokenNumber: tokenCount + 1,
        status: "CONFIRMED",
      },
      include: {
        patient: true,
        doctor: { include: { user: true } },
        department: true,
      },
    });

    // Automated notifications (Requirement 6)
    // 1. Notify Doctor
    await sendNotification({
      hospitalId,
      userId: doctor?.userId,
      recipientRole: "DOCTOR",
      title: "New Appointment Booked",
      message: `${appointment.patient.firstName} ${appointment.patient.lastName} booked for ${timeSlot}.`,
      type: "APPOINTMENT",
      link: `/appointments`,
    });

    // 2. Audit Log
    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "APPOINTMENT_BOOKED",
      entityType: "Appointment",
      entityId: appointment.id,
      details: {
        patient: `${appointment.patient.firstName} ${appointment.patient.lastName}`,
        doctor: doctor?.user.name,
        timeSlot,
      },
    });

    return NextResponse.json({ success: true, appointment }, { status: 201 });
  } catch (error: any) {
    console.error("Appointment POST error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { appointmentId, status, notes } = body;

    if (!appointmentId || !status) {
      return NextResponse.json({ success: false, error: "Appointment ID and new status are required" }, { status: 400 });
    }

    const appointment = await prisma.appointment.update({
      where: { id: appointmentId },
      data: {
        status,
        ...(notes ? { notes } : {}),
      },
      include: {
        patient: true,
        doctor: { include: { user: true } },
      },
    });

    // Notify doctor if patient checked in
    if (status === "CHECKED_IN") {
      await sendNotification({
        hospitalId,
        userId: appointment.doctor.userId,
        recipientRole: "DOCTOR",
        title: "Patient Arrived (Checked In)",
        message: `${appointment.patient.firstName} ${appointment.patient.lastName} is waiting at reception.`,
        type: "APPOINTMENT",
        link: `/appointments`,
      });
    }

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: `APPOINTMENT_${status}`,
      entityType: "Appointment",
      entityId: appointment.id,
      details: { newStatus: status },
    });

    return NextResponse.json({ success: true, appointment });
  } catch (error: any) {
    console.error("Appointment PATCH error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
