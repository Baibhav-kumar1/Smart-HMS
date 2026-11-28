import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const departments = await prisma.department.findMany({
      where: { hospitalId },
      include: {
        doctors: {
          include: { user: true },
        },
        nurses: {
          include: { user: true },
        },
        appointments: {
          take: 5,
          orderBy: { appointmentDate: "desc" },
        },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ success: true, count: departments.length, departments });
  } catch (error: any) {
    console.error("Departments GET error:", error);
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
    const { name, code, description, floor, icon } = body;

    if (!name || !code) {
      return NextResponse.json(
        { success: false, error: "Department Name and Department Code are required." },
        { status: 400 }
      );
    }

    const upperCode = code.trim().toUpperCase();

    // Check code uniqueness within hospital
    const existing = await prisma.department.findUnique({
      where: {
        hospitalId_code: {
          hospitalId,
          code: upperCode,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: `A department with code ${upperCode} already exists.` },
        { status: 409 }
      );
    }

    const newDepartment = await prisma.department.create({
      data: {
        hospitalId,
        name: name.trim(),
        code: upperCode,
        description: description?.trim() || null,
        floor: floor?.trim() || "1st Floor",
        icon: icon?.trim() || "Building2",
        status: "ACTIVE",
      },
    });

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "DEPARTMENT_CREATED",
      entityType: "Department",
      entityId: newDepartment.id,
      details: { name: newDepartment.name, code: newDepartment.code },
    });

    return NextResponse.json({ success: true, department: newDepartment }, { status: 201 });
  } catch (error: any) {
    console.error("Departments POST error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

