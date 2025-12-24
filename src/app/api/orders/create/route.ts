import { auth } from "@/auth";
import { db } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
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
      console.error("Invalid user ID format:", userId);
      return NextResponse.json(
        { error: "Invalid user account. Please log out and log in again." },
        { status: 400 }
      );
    }

    // Parse the request body
    const body = await req.json();
    const {
      cartItems,
      totalAmount,
      shippingAddress,
      billingAddress = shippingAddress, // Default to shipping address if not provided
      paymentMethod = "cashfree",
    } = body;

    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json(
        { error: "Cart items are required" },
        { status: 400 }
      );
    }

    if (!totalAmount || totalAmount <= 0) {
      return NextResponse.json(
        { error: "Valid total amount is required" },
        { status: 400 }
      );
    }

    if (!shippingAddress) {
      return NextResponse.json(
        { error: "Shipping address is required" },
        { status: 400 }
      );
    }

    // Create the order in the database
    const [orderResult] = await db
      .insert(orders)
      .values({
        userId,
        status: "pending", // Initial status
        totalAmount,
        paymentMethod,
        paymentStatus: "pending",
        shippingAddress: JSON.stringify(shippingAddress),
        billingAddress: JSON.stringify(billingAddress),
      })
      .returning({ id: orders.id });

    if (!orderResult?.id) {
      throw new Error("Failed to create order");
    }

    // Insert order items
    const orderItemsToInsert = cartItems.map((item: any) => ({
      orderId: orderResult.id,
      productId: item.productId,
      productColorId: item.productColorId,
      productColorSizeId: item.productColorSizeId,
      quantity: item.quantity,
      price: item.price,
      colorNameSnapshot: item.colorName,
      sizeSnapshot: item.size,
    }));

    await db.insert(orderItems).values(orderItemsToInsert);

    // Return the database ID of the created order
    return NextResponse.json({
      success: true,
      dbOrderId: orderResult.id,
    });
  } catch (error: any) {
    console.error("Create order error:", error.message);
    return NextResponse.json(
      { error: error.message || "Failed to create order" },
      { status: 500 }
    );
  }
}

// Get order by ID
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
    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get("id");

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 }
      );
    }

    // Query the order with its items
    const order = await db.query.orders.findFirst({
      where: eq(orders.id, parseInt(orderId)),
      with: {
        items: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Verify the order belongs to the current user
    if (order.userId !== userId) {
      return NextResponse.json(
        { error: "Unauthorized access to order" },
        { status: 403 }
      );
    }

    return NextResponse.json({ order });
  } catch (error: any) {
    console.error("Get order error:", error.message);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve order" },
      { status: 500 }
    );
  }
}
