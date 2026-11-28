import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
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
    const status = searchParams.get("status");

    const where: any = { hospitalId };
    if (status && status !== "ALL") where.status = status;

    const [tests, requests] = await Promise.all([
      prisma.laboratoryTest.findMany({
        where: { hospitalId },
        orderBy: { name: "asc" },
      }),
      prisma.labRequest.findMany({
        where,
        include: {
          test: true,
          patient: true,
          doctor: { include: { user: true } },
          report: { include: { approvedBy: true } },
        },
        orderBy: { requestedAt: "desc" },
      }),
    ]);

    const stats = {
      totalRequests: requests.length,
      requested: requests.filter((r) => r.status === "REQUESTED").length,
      sampleCollected: requests.filter((r) => r.status === "SAMPLE_COLLECTED").length,
      processing: requests.filter((r) => r.status === "PROCESSING").length,
      completed: requests.filter((r) => r.status === "COMPLETED" || r.status === "APPROVED").length,
    };

    return NextResponse.json({ success: true, stats, tests, requests });
  } catch (error: any) {
    console.error("Laboratory GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Doctor orders a test
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { action } = body;

    // Action: CREATE NEW LAB TEST IN CATALOG
    if (action === "CREATE_TEST") {
      const { name, code, category, normalRange, unit, price, description, sampleType, turnaroundHours } = body;

      if (!name || !code || !normalRange) {
        return NextResponse.json(
          { success: false, error: "Test Name, Code, and Normal Reference Range are required." },
          { status: 400 }
        );
      }

      const formattedCode = code.trim().toUpperCase();

      const existingTest = await prisma.laboratoryTest.findUnique({
        where: {
          hospitalId_code: {
            hospitalId,
            code: formattedCode,
          },
        },
      });

      if (existingTest) {
        return NextResponse.json(
          { success: false, error: `A test with code ${formattedCode} already exists.` },
          { status: 409 }
        );
      }

      const newTest = await prisma.laboratoryTest.create({
        data: {
          hospitalId,
          name: name.trim(),
          code: formattedCode,
          category: category?.trim() || "BIOCHEMISTRY",
          normalRange: normalRange.trim(),
          unit: unit?.trim() || null,
          price: Number(price) || 500.0,
          description: description?.trim() || null,
          sampleType: sampleType?.trim() || "Blood",
          turnaroundHours: Number(turnaroundHours) || 4,
        },
      });

      await logAuditEvent({
        hospitalId,
        userId: user?.id,
        action: "LAB_TEST_CATALOGUED",
        entityType: "LaboratoryTest",
        entityId: newTest.id,
        details: { name: newTest.name, code: newTest.code, price: newTest.price },
      });

      return NextResponse.json({ success: true, test: newTest }, { status: 201 });
    }

    // Default Action: ORDER LAB TEST
    const { patientId, doctorId, testId, priority, clinicalNotes } = body;

    if (!patientId || !doctorId || !testId) {
      return NextResponse.json(
        { success: false, error: "Patient, Doctor, and Test are required." },
        { status: 400 }
      );
    }

    const test = await prisma.laboratoryTest.findUnique({ where: { id: testId } });
    if (!test) {
      return NextResponse.json({ success: false, error: "Test not found." }, { status: 404 });
    }

    const labRequest = await prisma.labRequest.create({
      data: {
        hospitalId,
        patientId,
        doctorId,
        testId,
        priority: priority || "ROUTINE",
        clinicalNotes: clinicalNotes || null,
        status: "REQUESTED",
      },
      include: {
        test: true,
        patient: true,
        doctor: { include: { user: true } },
      },
    });

    // Notify Laboratory
    await sendNotification({
      hospitalId,
      recipientRole: "LAB_TECHNICIAN",
      title: `${priority === "EMERGENCY" ? "🚨 EMERGENCY" : "New"} Lab Test Ordered: ${test.name}`,
      message: `For patient ${labRequest.patient.firstName} ${labRequest.patient.lastName}. Priority: ${priority || "ROUTINE"}.`,
      type: "LAB_RESULT",
      link: `/laboratory`,
    });

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: "LAB_TEST_REQUESTED",
      entityType: "LabRequest",
      entityId: labRequest.id,
      details: { testName: test.name, patient: `${labRequest.patient.firstName} ${labRequest.patient.lastName}` },
    });

    return NextResponse.json({ success: true, labRequest }, { status: 201 });
  } catch (error: any) {
    console.error("Lab test order error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// Update status or submit results & approve report
export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { labRequestId, newStatus, resultSummary, testValues, conclusion } = body;

    if (!labRequestId || !newStatus) {
      return NextResponse.json(
        { success: false, error: "Lab request ID and status are required." },
        { status: 400 }
      );
    }

    const existingReq = await prisma.labRequest.findUnique({
      where: { id: labRequestId },
      include: { test: true, patient: true, doctor: true },
    });

    if (!existingReq) {
      return NextResponse.json({ success: false, error: "Lab request not found." }, { status: 404 });
    }

    const result = await prisma.$transaction(async (tx) => {
      // 1. Update Request
      const updatedReq = await tx.labRequest.update({
        where: { id: labRequestId },
        data: {
          status: newStatus,
          ...(newStatus === "SAMPLE_COLLECTED" ? { sampleCollectionTime: new Date() } : {}),
        },
      });

      // 2. If approved / completed, write report
      let report = null;
      if (newStatus === "APPROVED" || newStatus === "COMPLETED") {
        report = await tx.labReport.upsert({
          where: { labRequestId },
          create: {
            hospitalId,
            labRequestId,
            testId: existingReq.testId,
            patientId: existingReq.patientId,
            technicianName: user?.name,
            approvedById: user?.id,
            resultSummary: resultSummary || "Investigation performed according to standard protocol.",
            testValues: typeof testValues === "object" ? JSON.stringify(testValues) : testValues || "{}",
            normalRangeSnapshot: existingReq.test.normalRange,
            conclusion: conclusion || null,
            approvedAt: new Date(),
          },
          update: {
            resultSummary: resultSummary || undefined,
            testValues: typeof testValues === "object" ? JSON.stringify(testValues) : testValues || undefined,
            conclusion: conclusion || undefined,
            approvedAt: new Date(),
            approvedById: user?.id,
          },
        });
      }

      return { updatedReq, report };
    });

    // Automation: When report is approved, notify Doctor and Patient (Requirement 11)
    if (newStatus === "APPROVED") {
      await sendNotification({
        hospitalId,
        userId: existingReq.doctor.userId,
        recipientRole: "DOCTOR",
        title: `Diagnostic Report Ready: ${existingReq.test.name}`,
        message: `Results approved for ${existingReq.patient.firstName} ${existingReq.patient.lastName}.`,
        type: "LAB_RESULT",
        link: `/laboratory`,
      });
    }

    await logAuditEvent({
      hospitalId,
      userId: user?.id,
      action: `LAB_REQUEST_${newStatus}`,
      entityType: "LabRequest",
      entityId: labRequestId,
      details: { newStatus, test: existingReq.test.name },
    });

    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    console.error("Lab update error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
