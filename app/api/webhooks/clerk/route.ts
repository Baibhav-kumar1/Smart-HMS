import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { logAuditEvent } from "@/lib/audit";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const svixId = req.headers.get("svix-id");
    const svixTimestamp = req.headers.get("svix-timestamp");
    const svixSignature = req.headers.get("svix-signature");
    const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

    // Verify webhook signature if real secret is configured
    if (webhookSecret && !webhookSecret.includes("placeholder") && svixSignature && svixId && svixTimestamp) {
      const signedContent = `${svixId}.${svixTimestamp}.${rawBody}`;
      const secret = webhookSecret.startsWith("whsec_") ? webhookSecret.substring(6) : webhookSecret;
      const expectedSignature = crypto
        .createHmac("sha256", Buffer.from(secret, "base64"))
        .update(signedContent)
        .digest("base64");

      const passedSignatures = svixSignature.split(" ").map((s) => (s.startsWith("v1,") ? s.substring(3) : s));
      if (!passedSignatures.includes(expectedSignature)) {
        return NextResponse.json({ success: false, error: "Invalid Clerk webhook signature" }, { status: 400 });
      }
    }

    const event = JSON.parse(rawBody);
    const { type, data } = event;

    if (type === "user.created") {
      const clerkId = data.id;
      const primaryEmail = data.email_addresses?.[0]?.email_address || `${clerkId}@clerk.user`;
      const firstName = data.first_name || "";
      const lastName = data.last_name || "";
      const fullName = `${firstName} ${lastName}`.trim() || "Hospital User";
      const avatarUrl = data.image_url || null;
      const phone = data.phone_numbers?.[0]?.phone_number || null;

      // Extract metadata if assigned during signup
      const publicMetadata = data.public_metadata || {};
      const targetRole = publicMetadata.role || "PATIENT";
      let hospitalId = publicMetadata.hospitalId;

      // Fallback to primary hospital if none specified
      if (!hospitalId) {
        const defaultHospital = await prisma.hospital.findFirst({ orderBy: { createdAt: "asc" } });
        hospitalId = defaultHospital?.id || "hosp_apex_main";
      }

      // Check if user already exists
      const existing = await prisma.user.findFirst({
        where: { OR: [{ clerkId }, { email: primaryEmail }] },
      });

      if (!existing) {
        const newUser = await prisma.user.create({
          data: {
            clerkId,
            email: primaryEmail,
            name: fullName,
            phone,
            avatarUrl,
            role: targetRole,
            hospitalId,
            status: "ACTIVE",
          },
        });

        // If registered as Patient, auto-create Patient record
        if (targetRole === "PATIENT") {
          await prisma.patient.create({
            data: {
              hospitalId,
              userId: newUser.id,
              patientNumber: `MRN-${Math.floor(100000 + Math.random() * 900000)}`,
              firstName: firstName || "Patient",
              lastName: lastName || "User",
              email: primaryEmail,
              phone: phone || "+91 98000 00000",
              gender: "OTHER",
              dateOfBirth: new Date("1995-01-01"),
              address: "Registered via Clerk Portal",
            },
          });
        }

        await logAuditEvent({
          hospitalId,
          userId: newUser.id,
          action: "CLERK_USER_PROVISIONED",
          entityType: "User",
          entityId: newUser.id,
          details: `Provisioned Clerk user ${primaryEmail} with role ${targetRole}`,
        });
      }
    } else if (type === "user.updated") {
      const clerkId = data.id;
      const primaryEmail = data.email_addresses?.[0]?.email_address;
      const firstName = data.first_name || "";
      const lastName = data.last_name || "";
      const fullName = `${firstName} ${lastName}`.trim();

      await prisma.user.updateMany({
        where: { clerkId },
        data: {
          ...(primaryEmail && { email: primaryEmail }),
          ...(fullName && { name: fullName }),
          avatarUrl: data.image_url || null,
        },
      });
    }

    return NextResponse.json({ success: true, processed: true });
  } catch (error: any) {
    console.error("Clerk webhook error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
