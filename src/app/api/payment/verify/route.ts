import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("order_id");

  if (!orderId) {
    return NextResponse.json(
      {
        success: false,
        error: "Order ID is required",
        status: "INVALID_REQUEST",
      },
      { status: 400 }
    );
  }

  try {
    console.log("Verifying order:", orderId);

    // Direct API call to Cashfree to fetch order using environment variable
    const response = await fetch(
      `${process.env.CASHFREE_BASE_URL}/orders/${orderId}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          "x-api-version": "2023-08-01",
          "x-client-id": process.env.CASHFREE_APP_ID!,
          "x-client-secret": process.env.CASHFREE_SECRET_KEY!,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Cashfree verify API error:", data);

      // Handle different API error scenarios
      if (response.status === 404) {
        return NextResponse.json(
          {
            success: false,
            error: "Order not found or invalid order ID",
            status: "ORDER_NOT_FOUND",
            order_id: orderId,
          },
          { status: 404 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          error: data.message || "Failed to verify order",
          status: "VERIFICATION_FAILED",
          order_id: orderId,
        },
        { status: response.status }
      );
    }

    // Enhanced response with detailed status handling
    const orderStatus = data.order_status;
    const paymentDetails = data.payment_details || [];

    console.log("Cashfree verify success:", data);

    // Determine success based on order status
    const isSuccessful = orderStatus === "PAID";
    const isFailed = ["CANCELLED", "FAILED", "TERMINATED"].includes(
      orderStatus
    );
    const isPending = ["ACTIVE", "PARTIALLY_PAID"].includes(orderStatus);

    return NextResponse.json(
      {
        success: isSuccessful,
        order_status: orderStatus,
        order_id: orderId,
        order_amount: data.order_amount,
        order_currency: data.order_currency,
        payment_details: paymentDetails,
        customer_details: data.customer_details,
        status_category: isSuccessful
          ? "SUCCESS"
          : isFailed
          ? "FAILED"
          : isPending
          ? "PENDING"
          : "UNKNOWN",
        message: getStatusMessage(orderStatus),
        created_at: data.created_at,
        // Additional fields for debugging
        raw_response: process.env.NODE_ENV === "development" ? data : undefined,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Cashfree verify error:", error.message);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        status: "SYSTEM_ERROR",
        order_id: orderId,
      },
      { status: 500 }
    );
  }
}

// POST method for webhook verification (optional)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { order_id, order_status, payment_id } = body;

    if (!order_id) {
      return NextResponse.json(
        {
          success: false,
          error: "Order ID is required in webhook payload",
        },
        { status: 400 }
      );
    }

    console.log(
      "Webhook received for order:",
      order_id,
      "Status:",
      order_status
    );

    // Here you can add database updates, email notifications, etc.
    // For now, we'll just log and return success

    return NextResponse.json(
      {
        success: true,
        message: "Webhook processed successfully",
        order_id,
        order_status,
        payment_id,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Webhook processing error:", error.message);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process webhook",
      },
      { status: 500 }
    );
  }
}

// Helper function to get user-friendly status messages
function getStatusMessage(orderStatus: string): string {
  switch (orderStatus) {
    case "PAID":
      return "Payment completed successfully";
    case "ACTIVE":
      return "Payment is in progress";
    case "CANCELLED":
      return "Payment was cancelled by user";
    case "FAILED":
      return "Payment failed due to technical error";
    case "TERMINATED":
      return "Payment was terminated";
    case "PARTIALLY_PAID":
      return "Payment partially completed";
    case "EXPIRED":
      return "Payment session expired";
    default:
      return `Payment status: ${orderStatus}`;
  }
}
