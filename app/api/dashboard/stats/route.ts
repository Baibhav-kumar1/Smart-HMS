import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    // Parallel aggregate queries
    const [
      totalPatients,
      totalDoctors,
      totalNurses,
      totalStaff,
      availableBeds,
      occupiedBeds,
      reservedBeds,
      maintenanceBeds,
      payments,
      invoices,
      emergencyAdmissions,
      pendingLabRequests,
      todayAppointments,
      recentAuditLogs,
      wards,
      recentNotifications,
    ] = await Promise.all([
      prisma.patient.count({ where: { hospitalId } }),
      prisma.doctor.count({ where: { hospitalId } }),
      prisma.nurse.count({ where: { hospitalId } }),
      prisma.staff.count({ where: { hospitalId } }),
      prisma.bed.count({ where: { hospitalId, status: "AVAILABLE" } }),
      prisma.bed.count({ where: { hospitalId, status: "OCCUPIED" } }),
      prisma.bed.count({ where: { hospitalId, status: "RESERVED" } }),
      prisma.bed.count({ where: { hospitalId, status: "UNDER_MAINTENANCE" } }),
      prisma.payment.findMany({
        where: { hospitalId },
        select: { amount: true, paymentDate: true },
      }),
      prisma.invoice.findMany({
        where: { hospitalId },
        select: { totalAmount: true, paidAmount: true, status: true },
      }),
      prisma.admission.count({
        where: { hospitalId, emergencyAdmission: true, status: "ADMITTED" },
      }),
      prisma.labRequest.count({
        where: {
          hospitalId,
          status: { in: ["REQUESTED", "SAMPLE_COLLECTED", "PROCESSING"] },
        },
      }),
      prisma.appointment.findMany({
        where: { hospitalId },
        include: {
          patient: true,
          doctor: { include: { user: true } },
          department: true,
        },
        orderBy: { appointmentDate: "desc" },
        take: 10,
      }),
      prisma.auditLog.findMany({
        where: { hospitalId },
        include: { user: true },
        orderBy: { timestamp: "desc" },
        take: 8,
      }),
      prisma.ward.findMany({
        where: { hospitalId },
        include: { beds: true },
      }),
      prisma.notification.findMany({
        where: { hospitalId },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

    // Financial calculations
    const totalRevenue = payments.reduce((acc, p) => acc + p.amount, 0);
    const pendingPayments = invoices
      .filter((i) => i.status !== "PAID" && i.status !== "CANCELLED")
      .reduce((acc, i) => acc + Math.max(0, i.totalAmount - i.paidAmount), 0);

    // Bed distribution by Ward
    const bedOccupancyByWard = wards.map((w) => {
      const occupied = w.beds.filter((b) => b.status === "OCCUPIED").length;
      const available = w.beds.filter((b) => b.status === "AVAILABLE").length;
      const total = w.beds.length;
      const rate = total > 0 ? Math.round((occupied / total) * 100) : 0;
      return {
        wardName: w.name,
        code: w.code,
        total,
        occupied,
        available,
        occupancyRate: rate,
      };
    });

    // Sample registration & revenue monthly trends for Recharts
    const monthlyTrends = [
      { month: "Jun", patients: 120, revenue: 420000, appointments: 180 },
      { month: "Jul", patients: 145, revenue: 510000, appointments: 210 },
      { month: "Aug", patients: 190, revenue: 640000, appointments: 290 },
      { month: "Sep", patients: 230, revenue: 780000, appointments: 340 },
      { month: "Oct", patients: 280, revenue: 910000, appointments: 410 },
      { month: "Nov", patients: 340, revenue: 1050000, appointments: 480 },
    ];

    return NextResponse.json({
      success: true,
      stats: {
        totalPatients,
        totalDoctors,
        totalStaff: totalStaff + totalNurses,
        availableBeds,
        occupiedBeds,
        reservedBeds,
        maintenanceBeds,
        totalBeds: availableBeds + occupiedBeds + reservedBeds + maintenanceBeds,
        totalRevenue,
        pendingPayments,
        emergencyAdmissions,
        pendingLabReports: pendingLabRequests,
        bedOccupancyRate: Math.round(
          (occupiedBeds / (availableBeds + occupiedBeds + reservedBeds + maintenanceBeds || 1)) * 100
        ),
      },
      bedOccupancyByWard,
      monthlyTrends,
      todaySchedule: todayAppointments,
      recentActivities: recentAuditLogs,
      recentNotifications,
      userRole: user?.role,
    });
  } catch (error: any) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
