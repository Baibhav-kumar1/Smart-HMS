import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const patient = await prisma.patient.findFirst({
      where: {
        id,
        hospitalId,
        ...(user?.role === "PATIENT" ? { userId: user.id } : {}),
      },
      include: {
        appointments: {
          include: {
            doctor: { include: { user: true } },
            department: true,
          },
          orderBy: { appointmentDate: "desc" },
        },
        medicalRecords: {
          include: {
            doctor: { include: { user: true } },
            diagnoses: true,
            prescriptions: {
              include: { items: true },
            },
          },
          orderBy: { visitDate: "desc" },
        },
        prescriptions: {
          include: {
            doctor: { include: { user: true } },
            items: true,
          },
          orderBy: { createdAt: "desc" },
        },
        labRequests: {
          include: {
            test: true,
            doctor: { include: { user: true } },
            report: true,
          },
          orderBy: { requestedAt: "desc" },
        },
        admissions: {
          include: {
            doctor: { include: { user: true } },
            bed: {
              include: {
                room: true,
                ward: true,
              },
            },
            discharge: true,
          },
          orderBy: { admissionDate: "desc" },
        },
        invoices: {
          include: {
            items: true,
            payments: true,
          },
          orderBy: { issueDate: "desc" },
        },
      },
    });

    if (!patient) {
      return NextResponse.json({ success: false, error: "Patient record not found or access restricted" }, { status: 404 });
    }

    return NextResponse.json({ success: true, patient });
  } catch (error: any) {
    console.error("Patient GET by ID error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();

    const updated = await prisma.patient.update({
      where: { id },
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        dateOfBirth: body.dateOfBirth ? new Date(body.dateOfBirth) : undefined,
        gender: body.gender,
        bloodGroup: body.bloodGroup,
        phone: body.phone,
        email: body.email,
        address: body.address,
        city: body.city,
        state: body.state,
        postalCode: body.postalCode,
        emergencyContactName: body.emergencyContactName,
        emergencyContactPhone: body.emergencyContactPhone,
        emergencyRelation: body.emergencyRelation,
        allergies: body.allergies,
        chronicConditions: body.chronicConditions,
      },
    });

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "PATIENT_PROFILE_UPDATED",
      entityType: "Patient",
      entityId: id,
      details: { patientNumber: updated.patientNumber },
    });

    return NextResponse.json({ success: true, patient: updated });
  } catch (error: any) {
    console.error("Patient PUT error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
