import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generatePatientId } from "@/lib/utils";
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
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status");
    const gender = searchParams.get("gender");
    const bloodGroup = searchParams.get("bloodGroup");

    // If active user is PATIENT, only return their own record! (Requirement 4 & 19)
    let whereCondition: any = { hospitalId };

    if (user?.role === "PATIENT") {
      whereCondition.userId = user.id;
    } else {
      if (status && status !== "ALL") {
        whereCondition.status = status;
      }
      if (gender && gender !== "ALL") {
        whereCondition.gender = gender;
      }
      if (bloodGroup && bloodGroup !== "ALL") {
        whereCondition.bloodGroup = bloodGroup;
      }
      if (search) {
        whereCondition.OR = [
          { firstName: { contains: search } },
          { lastName: { contains: search } },
          { patientNumber: { contains: search } },
          { phone: { contains: search } },
          { email: { contains: search } },
        ];
      }
    }

    const patients = await prisma.patient.findMany({
      where: whereCondition,
      include: {
        admissions: {
          where: { status: "ADMITTED" },
          include: { bed: { include: { room: true, ward: true } } },
        },
        appointments: {
          take: 1,
          orderBy: { appointmentDate: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, count: patients.length, patients });
  } catch (error: any) {
    console.error("Patients GET error:", error);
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
    const {
      firstName,
      lastName,
      dateOfBirth,
      gender,
      bloodGroup,
      phone,
      email,
      address,
      city,
      state,
      postalCode,
      emergencyContactName,
      emergencyContactPhone,
      emergencyRelation,
      allergies,
      chronicConditions,
    } = body;

    if (!firstName || !lastName || !dateOfBirth || !gender || !phone) {
      return NextResponse.json(
        { success: false, error: "First name, last name, date of birth, gender, and phone are required." },
        { status: 400 }
      );
    }

    const patientNumber = generatePatientId();

    const patient = await prisma.patient.create({
      data: {
        hospitalId,
        patientNumber,
        firstName,
        lastName,
        dateOfBirth: new Date(dateOfBirth),
        gender,
        bloodGroup: bloodGroup || null,
        phone,
        email: email || null,
        address: address || null,
        city: city || null,
        state: state || null,
        postalCode: postalCode || null,
        emergencyContactName: emergencyContactName || null,
        emergencyContactPhone: emergencyContactPhone || null,
        emergencyRelation: emergencyRelation || null,
        allergies: allergies || null,
        chronicConditions: chronicConditions || null,
        status: "ACTIVE",
      },
    });

    // Audit log
    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "PATIENT_REGISTERED",
      entityType: "Patient",
      entityId: patient.id,
      details: { patientNumber, name: `${firstName} ${lastName}` },
    });

    // Notify staff
    await sendNotification({
      hospitalId,
      recipientRole: "RECEPTIONIST",
      title: "New Patient Registered",
      message: `${firstName} ${lastName} (${patientNumber}) registered successfully.`,
      type: "SYSTEM",
      link: `/patients/${patient.id}`,
    });

    return NextResponse.json({ success: true, patient }, { status: 201 });
  } catch (error: any) {
    console.error("Patient POST error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
