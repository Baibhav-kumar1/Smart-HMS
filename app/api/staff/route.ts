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

    const [staffList, nurses, doctors, attendances, leaves] = await Promise.all([
      prisma.staff.findMany({
        where: { hospitalId, ...(departmentId ? { departmentId } : {}) },
        include: { user: true, department: true },
        orderBy: { designation: "asc" },
      }),
      prisma.nurse.findMany({
        where: { hospitalId, ...(departmentId ? { departmentId } : {}) },
        include: { user: true, department: true },
        orderBy: { createdAt: "asc" },
      }),
      prisma.doctor.findMany({
        where: { hospitalId, ...(departmentId ? { departmentId } : {}) },
        include: { user: true, department: true },
        orderBy: { createdAt: "asc" },
      }),
      prisma.attendance.findMany({
        where: { hospitalId },
        include: { user: true },
        orderBy: { date: "desc" },
        take: 30,
      }),
      prisma.leave.findMany({
        where: { hospitalId },
        include: { user: true },
        orderBy: { startDate: "desc" },
        take: 15,
      }),
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        totalStaff: staffList.length + nurses.length + doctors.length,
        doctorsCount: doctors.length,
        nursesCount: nurses.length,
        supportStaffCount: staffList.length,
      },
      staffList,
      nurses,
      doctors,
      attendances,
      leaves,
    });
  } catch (error: any) {
    console.error("Staff GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Mark Attendance or Submit Leave
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { action } = body;

    // Action: CREATE NEW STAFF MEMBER OR NURSE
    if (action === "CREATE_STAFF") {
      const { name, email, phone, role, departmentId, designation, qualification, salary } = body;

      if (!name || !email || !role) {
        return NextResponse.json(
          { success: false, error: "Name, email, and role are required." },
          { status: 400 }
        );
      }

      const existingUser = await prisma.user.findUnique({ where: { email: email.trim() } });
      if (existingUser) {
        return NextResponse.json(
          { success: false, error: `A user with email ${email} already exists.` },
          { status: 409 }
        );
      }

      const newMember = await prisma.$transaction(async (tx) => {
        const createdUser = await tx.user.create({
          data: {
            hospitalId,
            email: email.trim(),
            name: name.trim(),
            phone: phone?.trim() || null,
            role: role.trim().toUpperCase(),
            status: "ACTIVE",
          },
        });

        if (role.trim().toUpperCase() === "NURSE") {
          let targetDeptId = departmentId;
          if (!targetDeptId) {
            const firstDept = await tx.department.findFirst({ where: { hospitalId } });
            targetDeptId = firstDept?.id || "";
          }

          const nurse = await tx.nurse.create({
            data: {
              userId: createdUser.id,
              hospitalId,
              departmentId: targetDeptId,
              licenseNumber: `NUR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
              qualification: qualification?.trim() || "B.Sc Nursing, RN",
              shiftSchedule: "MORNING",
            },
            include: { user: true, department: true },
          });
          return { type: "NURSE", profile: nurse };
        } else {
          const staffNum = `STF-${Math.floor(1000 + Math.random() * 9000)}`;
          const staff = await tx.staff.create({
            data: {
              userId: createdUser.id,
              hospitalId,
              departmentId: departmentId || null,
              staffNumber: staffNum,
              designation: designation?.trim() || role.replace("_", " "),
              employmentStatus: "FULL_TIME",
              joiningDate: new Date(),
              salary: salary ? Number(salary) : 35000,
            },
            include: { user: true, department: true },
          });
          return { type: "STAFF", profile: staff };
        }
      });

      await logAuditEvent({
        hospitalId,
        userId: user?.id,
        action: "STAFF_REGISTERED",
        entityType: "User",
        entityId: newMember.profile.userId,
        details: { name, email, role, designation },
      });

      return NextResponse.json({ success: true, member: newMember }, { status: 201 });
    }

    if (action === "LEAVE_REQUEST") {
      const { userId, leaveType, startDate, endDate, reason } = body;

      const leave = await prisma.leave.create({
        data: {
          hospitalId,
          userId: userId || user?.id,
          leaveType: leaveType || "CASUAL",
          startDate: new Date(startDate),
          endDate: new Date(endDate),
          reason,
          status: "PENDING",
        },
      });

      return NextResponse.json({ success: true, leave }, { status: 201 });
    }

    // Default: MARK ATTENDANCE
    const { userId, status, checkInTime, checkOutTime, notes } = body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await prisma.attendance.upsert({
      where: {
        userId_date: {
          userId: userId || user?.id,
          date: today,
        },
      },
      create: {
        hospitalId,
        userId: userId || user?.id,
        date: today,
        status: status || "PRESENT",
        checkInTime: checkInTime || "09:00 AM",
        checkOutTime: checkOutTime || null,
        notes: notes || null,
      },
      update: {
        status: status || undefined,
        checkInTime: checkInTime || undefined,
        checkOutTime: checkOutTime || undefined,
        notes: notes || undefined,
      },
    });

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "ATTENDANCE_MARKED",
      entityType: "Attendance",
      entityId: attendance.id,
      details: { status: attendance.status },
    });

    return NextResponse.json({ success: true, attendance });
  } catch (error: any) {
    console.error("Staff POST error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
