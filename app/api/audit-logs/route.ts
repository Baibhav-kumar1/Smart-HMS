import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const { searchParams } = new URL(req.url);
    const entityType = searchParams.get("entityType");
    const action = searchParams.get("action");

    const where: any = { hospitalId };
    if (entityType && entityType !== "ALL") where.entityType = entityType;
    if (action && action !== "ALL") where.action = { contains: action };

    const logs = await prisma.auditLog.findMany({
      where,
      include: { user: true },
      orderBy: { timestamp: "desc" },
      take: 50,
    });

    return NextResponse.json({ success: true, count: logs.length, logs });
  } catch (error: any) {
    console.error("Audit logs GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
