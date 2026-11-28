import prisma from "@/lib/prisma";

export interface SendNotificationParams {
  hospitalId: string;
  userId?: string | null;
  recipientRole?: string | null;
  title: string;
  message: string;
  type: "APPOINTMENT" | "ADMISSION" | "LAB_RESULT" | "PHARMACY_ALERT" | "BILLING" | "EMERGENCY" | "SYSTEM";
  link?: string;
}

export async function sendNotification(params: SendNotificationParams) {
  try {
    const notification = await prisma.notification.create({
      data: {
        hospitalId: params.hospitalId,
        userId: params.userId || null,
        recipientRole: params.recipientRole || null,
        title: params.title,
        message: params.message,
        type: params.type,
        link: params.link || null,
        isRead: false,
      },
    });

    // In a production deployment with configured SMTP / Twilio / WhatsApp:
    // Here we dispatch external SMS/Email asynchronously.
    console.log(`🔔 [Notification Dispatched] ${params.type}: ${params.title}`);
    return notification;
  } catch (error) {
    console.error("Failed to send notification:", error);
    return null;
  }
}
