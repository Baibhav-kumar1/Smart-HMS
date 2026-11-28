import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const { searchParams } = new URL(req.url);
    const departmentId = searchParams.get("departmentId");

    const where: any = { hospitalId };
    if (departmentId && departmentId !== "ALL") {
      where.departmentId = departmentId;
    }

    const doctors = await prisma.doctor.findMany({
      where,
      include: {
        user: true,
        department: true,
        schedules: true,
        appointments: {
          where: {
            status: { in: ["CONFIRMED", "CHECKED_IN", "IN_CONSULTATION"] },
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({ success: true, count: doctors.length, doctors });
  } catch (error: any) {
    console.error("Doctors GET error:", error);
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
      name,
      email,
      phone,
      departmentId,
      specialization,
      qualifications,
      licenseNumber,
      experienceYears,
      consultationFee,
      roomNumber,
      bio,
    } = body;

    if (!name || !email || !departmentId || !specialization || !licenseNumber) {
      return NextResponse.json(
        { success: false, error: "Name, email, department, specialization, and license number are required." },
        { status: 400 }
      );
    }

    // Check email uniqueness
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: `A user with email ${email} already exists.` },
        { status: 409 }
      );
    }

    // Check license uniqueness
    const existingDoctor = await prisma.doctor.findUnique({ where: { licenseNumber } });
    if (existingDoctor) {
      return NextResponse.json(
        { success: false, error: `A doctor with license number ${licenseNumber} already exists.` },
        { status: 409 }
      );
    }

    const newDoctor = await prisma.$transaction(async (tx) => {
      const createdUser = await tx.user.create({
        data: {
          hospitalId,
          email,
          name,
          phone: phone || null,
          role: "DOCTOR",
          status: "ACTIVE",
        },
      });

      const doc = await tx.doctor.create({
        data: {
          userId: createdUser.id,
          hospitalId,
          departmentId,
          licenseNumber,
          specialization,
          qualifications: qualifications || "MBBS, MD",
          experienceYears: Number(experienceYears) || 5,
          consultationFee: Number(consultationFee) || 500.0,
          roomNumber: roomNumber || null,
          bio: bio || null,
          isAvailable: true,
        },
        include: {
          user: true,
          department: true,
        },
      });

      // Seed standard Mon-Fri OPD schedules (09:00 - 17:00)
      for (let day = 1; day <= 5; day++) {
        await tx.doctorSchedule.create({
          data: {
            doctorId: doc.id,
            dayOfWeek: day,
            startTime: "09:00",
            endTime: "17:00",
            slotDurationMinutes: 30,
            isAvailable: true,
          },
        });
      }

      return doc;
    });

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "DOCTOR_REGISTERED",
      entityType: "Doctor",
      entityId: newDoctor.id,
      details: {
        name,
        specialization,
        licenseNumber,
        departmentId,
      },
    });

    return NextResponse.json({ success: true, doctor: newDoctor }, { status: 201 });
  } catch (error: any) {
    console.error("Doctor POST error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

