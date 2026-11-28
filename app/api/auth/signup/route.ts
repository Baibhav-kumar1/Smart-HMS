import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generatePatientId } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { hospitalId, role, name, email, phone, gender, dateOfBirth, bloodGroup, specialization, qualification } = body;

    if (!hospitalId || !name || !email || !role) {
      return NextResponse.json(
        { success: false, error: "Hospital, Name, Email, and Account Role are required." },
        { status: 400 }
      );
    }

    const targetHospital = await prisma.hospital.findUnique({ where: { id: hospitalId } });
    if (!targetHospital) {
      return NextResponse.json({ success: false, error: "Selected hospital does not exist." }, { status: 404 });
    }

    const existingUser = await prisma.user.findUnique({ where: { email: email.trim() } });
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: `A user with email ${email} already exists.` },
        { status: 409 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      // 1. Create Base User
      const user = await tx.user.create({
        data: {
          hospitalId,
          email: email.trim(),
          name: name.trim(),
          phone: phone?.trim() || null,
          role: role.toUpperCase(),
          status: "ACTIVE",
        },
      });

      // 2. Create Role-Specific Profile
      if (role.toUpperCase() === "PATIENT") {
        const patientNumber = generatePatientId();
        const patient = await tx.patient.create({
          data: {
            hospitalId,
            userId: user.id,
            patientNumber,
            firstName: name.split(" ")[0] || name,
            lastName: name.split(" ").slice(1).join(" ") || "Patient",
            phone: phone?.trim() || "+91 90000 00000",
            email: email.trim(),
            gender: gender || "MALE",
            dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : new Date("1995-01-01"),
            bloodGroup: bloodGroup || "O+",
            status: "ACTIVE",
          },
        });
        return { user, patient };
      } else if (role.toUpperCase() === "DOCTOR") {
        const firstDept = await tx.department.findFirst({ where: { hospitalId } });
        const doc = await tx.doctor.create({
          data: {
            hospitalId,
            userId: user.id,
            departmentId: firstDept?.id || "",
            licenseNumber: `MCI-${Math.floor(1000 + Math.random() * 9000)}`,
            specialization: specialization?.trim() || "General Medicine Specialist",
            qualifications: qualification?.trim() || "MBBS, MD",
            experienceYears: 5,
            consultationFee: 600,
          },
        });
        return { user, doctor: doc };
      } else if (role.toUpperCase() === "NURSE") {
        const firstDept = await tx.department.findFirst({ where: { hospitalId } });
        const nurse = await tx.nurse.create({
          data: {
            hospitalId,
            userId: user.id,
            departmentId: firstDept?.id || "",
            licenseNumber: `NUR-${Math.floor(1000 + Math.random() * 9000)}`,
            qualification: qualification?.trim() || "B.Sc Nursing, RN",
            shiftSchedule: "MORNING",
          },
        });
        return { user, nurse };
      } else {
        const staff = await tx.staff.create({
          data: {
            hospitalId,
            userId: user.id,
            staffNumber: `STF-${Math.floor(1000 + Math.random() * 9000)}`,
            designation: role.replace("_", " "),
            employmentStatus: "FULL_TIME",
            joiningDate: new Date(),
          },
        });
        return { user, staff };
      }
    });

    const response = NextResponse.json({ success: true, user: result.user }, { status: 201 });

    // Set active hospital and active role cookies
    response.cookies.set("hms_active_hospital", hospitalId, {
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
      sameSite: "lax",
    });

    response.cookies.set("hms_active_role", role.toUpperCase(), {
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
      sameSite: "lax",
    });

    return response;
  } catch (error: any) {
    console.error("Auth signup error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
