import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST() {
  try {
    // Return status of database
    const [hospitals, users, patients, beds, medicines] = await Promise.all([
      prisma.hospital.count(),
      prisma.user.count(),
      prisma.patient.count(),
      prisma.bed.count(),
      prisma.medicine.count(),
    ]);

    return NextResponse.json({
      success: true,
      message: "Database is online and verified.",
      counts: { hospitals, users, patients, beds, medicines },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
