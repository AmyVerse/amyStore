import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      amount,
      customerId,
      customerEmail,
      customerPhone,
      orderNote = "Amy's Store Order",
      dbOrderId,
    } = body;

    if (!dbOrderId) {
      return NextResponse.json(
        { error: "Database order ID is required" },
        { status: 400 }
      );
    }

    // Generate a formatted order ID with pattern KRXyy-mmhhdd-6randomnumbers
    const now = new Date();
    const year = now.getFullYear().toString().slice(2); // Last 2 digits of year
    const month = String(now.getMonth() + 1).padStart(2, "0"); // Month (01-12)
    const day = String(now.getDate()).padStart(2, "0"); // Day (01-31)
    const hour = String(now.getHours()).padStart(2, "0"); // Hour (00-23)
    const randomPart = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, "0"); // 6-digit random number

    // This is the single source of truth for order ID
    const orderRef = `KRX${year}-${month}${hour}${day}-${randomPart}`;

    // Use direct API call approach as SDK v5.0.8 might have compatibility issues
    const orderRequest = {
      order_id: orderRef,
      order_amount: amount,
      order_currency: "INR",
      customer_details: {
        customer_id: customerId,
        customer_email: customerEmail,
        customer_phone: customerPhone,
      },
      order_meta: {
        return_url: `${process.env.BETTER_AUTH_URL}/payment/return?order_id={order_id}`,
        notify_url: `${process.env.BETTER_AUTH_URL}/api/payment/verify/webhook`, // Optional webhook URL
      },
      order_note: orderNote,
    };

    // Direct API call to Cashfree using environment variable
    const response = await fetch(`${process.env.CASHFREE_BASE_URL}/orders`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "x-api-version": "2023-08-01",
        "x-client-id": process.env.CASHFREE_APP_ID!,
        "x-client-secret": process.env.CASHFREE_SECRET_KEY!,
      },
      body: JSON.stringify(orderRequest),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Cashfree API error:", data);
      throw new Error(data.message || "Failed to create payment order");
    }

    // If dbOrderId is provided, update the order with payment reference
    try {
      await db
        .update(orders)
        .set({
          orderId: orderRef,
          paymentStatus: "pending",
        })
        .where(eq(orders.id, dbOrderId));

      console.log(`Updated order ${dbOrderId} with payment ID: ${orderRef}`);
    } catch (dbError) {
      console.error("Failed to update order with payment reference:", dbError);
      // Continue anyway as payment is already initiated
    }

    console.log("Cashfree API success:", data);
    return NextResponse.json(
      {
        ...data,
        amysstore_order_id: orderRef,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Cashfree create order error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
