import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { hospitalId } = body;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "hospitalId is required" }, { status: 400 });
    }

    const hospital = await prisma.hospital.findFirst({
      where: {
        OR: [{ id: hospitalId }, { code: hospitalId }],
      },
    });

    if (!hospital) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const response = NextResponse.json({ success: true, hospital });

    // Set active hospital cookie
    response.cookies.set("hms_active_hospital", hospital.id, {
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
      sameSite: "lax",
    });

    return response;
  } catch (error: any) {
    console.error("Auth hospital switch error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
