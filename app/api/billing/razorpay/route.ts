import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { invoiceId, amount } = await req.json();

    if (!invoiceId || !amount) {
      return NextResponse.json({ success: false, error: "Missing invoiceId or amount" }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder";
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "placeholder_secret";

    // If real keys are present, create actual Razorpay Order via REST API
    if (keyId && !keyId.includes("placeholder") && keySecret && !keySecret.includes("placeholder")) {
      const authHeader = "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      
      const response = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify({
          amount: Math.round(amount * 100), // in paise
          currency: "INR",
          receipt: `rcpt_${invoiceId.slice(-8)}`,
          notes: {
            invoiceId,
            hospitalId: user.hospitalId,
            userName: user.name,
          },
        }),
      });

      const orderData = await response.json();
      if (!response.ok) {
        throw new Error(orderData.error?.description || "Failed to create Razorpay order");
      }

      return NextResponse.json({
        success: true,
        orderId: orderData.id,
        amount: orderData.amount,
        currency: orderData.currency,
        keyId,
      });
    }

    // Evaluation mode fallback order
    const mockOrderId = `order_${Math.random().toString(36).substring(2, 12)}`;
    return NextResponse.json({
      success: true,
      orderId: mockOrderId,
      amount: Math.round(amount * 100),
      currency: "INR",
      keyId: "rzp_test_demo",
      isDemo: true,
    });
  } catch (error: any) {
    console.error("Razorpay order creation error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
