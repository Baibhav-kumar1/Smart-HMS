import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  const hospitalId = user?.hospitalId || "all";

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      // Send initial connection handshake
      controller.enqueue(
        encoder.encode(`event: connected\ndata: ${JSON.stringify({ status: "active", hospitalId, time: new Date() })}\n\n`)
      );

      // Keepalive heartbeat every 20 seconds
      const interval = setInterval(() => {
        try {
          controller.enqueue(
            encoder.encode(`event: ping\ndata: ${JSON.stringify({ timestamp: Date.now() })}\n\n`)
          );
        } catch (err) {
          clearInterval(interval);
        }
      }, 20000);

      req.signal.addEventListener("abort", () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

// Broadcast endpoint: POST /api/realtime
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const { type, priority, message, wardName, bedNumber } = body;

    // Simulated broadcast packet for client-side subscribers
    return NextResponse.json({
      success: true,
      broadcasted: {
        id: `alert_${Date.now()}`,
        type: type || "CODE_BLUE",
        priority: priority || "CRITICAL",
        message: message || "Immediate clinical response requested",
        wardName,
        bedNumber,
        sender: user?.name || "Staff",
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
