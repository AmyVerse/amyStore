import { db } from "@/db";
import { orders } from "@/db/schema";
import crypto from "crypto";
import { eq, like } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

// Add a GET handler for simple browser testing
export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      message: "Cashfree webhook endpoint is active",
      note: "This endpoint requires a POST request with proper signature and payload",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}

export async function POST(req: NextRequest) {
  try {
    console.log("=== WEBHOOK RECEIVED ===");
    console.log(
      "Headers:",
      JSON.stringify(Object.fromEntries([...req.headers.entries()]))
    );

    // Get the raw request body for signature verification
    const rawBody = await req.text();
    console.log("Raw body length:", rawBody.length);
    console.log(
      "Body preview:",
      rawBody.substring(0, 200) + (rawBody.length > 200 ? "..." : "")
    );

    const body = JSON.parse(rawBody);
    console.log("Parsed body - type:", body.type);

    // Get Cashfree signature from headers
    // Cashfree might send the signature in different header formats
    const cashfreeSignature =
      req.headers.get("x-webhook-signature") ||
      req.headers.get("x-cashfree-signature") ||
      req.headers.get("x-signature") ||
      "";

    console.log("Cashfree signature:", cashfreeSignature);
    console.log(
      "Webhook secret configured:",
      process.env.CASHFREE_WEBHOOK_SECRET ? "YES" : "NO"
    );

    // Verify the webhook signature
    const isValid = verifyWebhookSignature(
      rawBody,
      cashfreeSignature,
      process.env.CASHFREE_WEBHOOK_SECRET || ""
    );

    if (!isValid) {
      console.error("Invalid webhook signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    console.log("✅ Signature verification successful");

    // Extract order details from webhook payload
    const { data } = body;

    // Ensure we have the required data
    if (!data || !data.order || !data.order.order_id) {
      console.error("Invalid webhook payload structure:", JSON.stringify(body));
      return NextResponse.json(
        { error: "Invalid webhook payload" },
        { status: 400 }
      );
    }

    const { order } = data;
    const cashfreeOrderId = order.order_id;
    const orderStatus = order.order_status;
    const paymentDetails = order.payment_details || [];

    console.log(`Processing webhook for order ID: ${cashfreeOrderId}`);
    console.log(`Order status from Cashfree: ${orderStatus}`);
    console.log(`Payment details:`, JSON.stringify(paymentDetails));

    // Find the order in our database by payment transaction ID
    console.log(`Looking for order with orderId: ${cashfreeOrderId}`);

    // Try to find the order
    const [dbOrder] = await db
      .select()
      .from(orders)
      .where(eq(orders.orderId, cashfreeOrderId))
      .limit(1);

    if (!dbOrder) {
      console.error(
        `Order with payment ID ${cashfreeOrderId} not found in database. Attempting fuzzy search...`
      );

      const allOrders = await db
        .select()
        .from(orders)
        .where(like(orders.orderId, `%${cashfreeOrderId}%`))
        .limit(5);

      if (allOrders.length > 0) {
        console.log(
          `Found ${allOrders.length} potential matching orders:`,
          allOrders.map((o) => ({ id: o.id, orderId: o.orderId }))
        );

        // For debugging purposes, log all found orders
        return NextResponse.json(
          {
            error: "Order not found with exact match",
            potentialMatches: allOrders.map((o) => ({
              id: o.id,
              orderId: o.orderId,
            })),
          },
          { status: 404 }
        );
      }

      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    console.log(
      `Found order in database with ID: ${dbOrder.id}, orderId: ${dbOrder.orderId}`
    );

    // Map Cashfree status to our database status
    let dbPaymentStatus = "pending";
    let dbOrderStatus = "pending";

    switch (orderStatus) {
      case "PAID":
        dbPaymentStatus = "successful";
        dbOrderStatus = "paid";
        break;
      case "FAILED":
        dbPaymentStatus = "failed";
        dbOrderStatus = "payment_failed";
        break;
      case "CANCELLED":
        dbPaymentStatus = "cancelled";
        dbOrderStatus = "cancelled";
        break;
      case "EXPIRED":
        dbPaymentStatus = "expired";
        dbOrderStatus = "cancelled";
        break;
      case "ACTIVE":
      case "PARTIALLY_PAID":
        dbPaymentStatus = "pending";
        dbOrderStatus = "pending";
        break;
      default:
        dbPaymentStatus = "unknown";
        dbOrderStatus = "pending";
    }

    // Update the order in our database
    const paymentId =
      paymentDetails.length > 0 ? paymentDetails[0].payment_id : null;

    await db
      .update(orders)
      .set({
        paymentStatus: dbPaymentStatus,
        status: dbOrderStatus,
        updatedAt: new Date(),
        // Store additional payment information if available
        ...(paymentId && {
          orderId: `${cashfreeOrderId}:${paymentId}`,
        }),
      })
      .where(eq(orders.id, dbOrder.id));

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Webhook processed successfully",
      order_id: cashfreeOrderId,
      db_order_id: dbOrder.id,
      status: dbOrderStatus,
    });
  } catch (error: any) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process webhook" },
      { status: 500 }
    );
  }
}

// Function to verify Cashfree webhook signature
function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  try {
    // If we're in development mode, skip verification for easier testing
    if (process.env.NODE_ENV === "development" && !secret) {
      return true;
    }

    if (!signature || !secret) {
      return false;
    }

    // Some payment gateways include algorithm info in signature format like "sha256=abc123"
    // Extract the actual signature if needed
    const actualSignature = signature.includes("=")
      ? signature.split("=")[1]
      : signature;

    // Create HMAC using the secret
    const hmac = crypto.createHmac("sha256", secret);
    hmac.update(payload);
    const generatedSignature = hmac.digest("hex");

    // Try direct string comparison first
    if (actualSignature === generatedSignature) {
      return true;
    }

    // Try timing-safe comparison (more secure)
    try {
      return crypto.timingSafeEqual(
        Buffer.from(generatedSignature),
        Buffer.from(actualSignature)
      );
    } catch (error) {
      // If buffers are different lengths, fall back to insecure comparison
      return actualSignature === generatedSignature;
    }
  } catch (error) {
    console.error("Signature verification error");
    return false;
  }
}
