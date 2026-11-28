import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    // Return notifications for this hospital and relevant to user's role or user specifically
    const notifications = await prisma.notification.findMany({
      where: {
        hospitalId,
        OR: [
          { userId: user?.id },
          { recipientRole: user?.role },
          { recipientRole: "ALL" },
          { recipientRole: null },
        ],
      },
      orderBy: { createdAt: "desc" },
      take: 25,
    });

    const unreadCount = notifications.filter((n) => !n.isRead).length;

    return NextResponse.json({ success: true, unreadCount, notifications });
  } catch (error: any) {
    console.error("Notifications GET error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const hospitalId = user?.hospitalId;

    if (!hospitalId) {
      return NextResponse.json({ success: false, error: "Hospital not found" }, { status: 404 });
    }

    const body = await req.json();
    const { notificationId, markAllAsRead } = body;

    if (markAllAsRead) {
      await prisma.notification.updateMany({
        where: { hospitalId, isRead: false },
        data: { isRead: true },
      });
      return NextResponse.json({ success: true, message: "All notifications marked as read." });
    }

    if (notificationId) {
      const updated = await prisma.notification.update({
        where: { id: notificationId },
        data: { isRead: true },
      });
      return NextResponse.json({ success: true, notification: updated });
    }

    return NextResponse.json({ success: false, error: "Missing notificationId or markAllAsRead flag" }, { status: 400 });
  } catch (error: any) {
    console.error("Notification PATCH error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
