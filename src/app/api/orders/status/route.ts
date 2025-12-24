// Simple API endpoint to get order status directly from database
import { auth } from "@/auth";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });

    // Check if user is authenticated
    if (!session?.user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Get the user ID from the session
    const userId = session.user.id;

    if (!userId) {
      return NextResponse.json(
        { error: "Invalid user account. Please log out and log in again." },
        { status: 400 }
      );
    }

    // Get the order ID from the URL
    const { searchParams } = new URL(req.url);
    const orderIdParam = searchParams.get("order_id");

    if (!orderIdParam) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 }
      );
    }

    // Simple direct query to avoid relation issues
    const results = await db
      .select()
      .from(orders)
      .where(eq(orders.orderId, orderIdParam))
      .limit(1);

    if (!results || results.length === 0) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const order = results[0];

    // Verify the order belongs to the current user
    if (order.userId !== userId) {
      return NextResponse.json(
        { error: "Unauthorized access to order" },
        { status: 403 }
      );
    }

    // Return a simplified response
    return NextResponse.json({
      order: {
        id: order.id,
        status: order.status,
        paymentStatus: order.paymentStatus,
        totalAmount: order.totalAmount,
        orderId: order.orderId || `ORD-${order.id}`,
      },
    });
  } catch (error: any) {
    console.error("Get order error:", error);
    return NextResponse.json(
      {
        error: error.message || "Failed to retrieve order",
        details:
          process.env.NODE_ENV === "development" ? error.toString() : undefined,
      },
      { status: 500 }
    );
  }
}
