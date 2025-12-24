import { auth } from "@/auth";
import { db } from "@/db";
import {
  cartItems,
  productColors,
  productColorSizes,
  products,
} from "@/db/schema";
import { and, eq, sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";
export const revalidate = 0;

// ---------- GET ----------
export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user?.id) {
      return NextResponse.json(
        { items: [] },
        { headers: { "Cache-Control": "public, max-age=300" } }
      );
    }

    // ✅ use single joined query (already fine)
    const userCartItems = await db
      .select({
        id: cartItems.id,
        quantity: cartItems.quantity,
        productId: products.id,
        name: products.name,
        basePrice: products.basePrice,
        salePrice: products.salePrice,
        colorId: productColors.id,
        colorName: productColors.colorName,
        mainImageUrl: productColors.mainImageUrl,
        sizeId: productColorSizes.id,
        size: productColorSizes.size,
        priceOverride: productColorSizes.priceOverride,
      })
      .from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id))
      .innerJoin(productColors, eq(cartItems.productColorId, productColors.id))
      .innerJoin(
        productColorSizes,
        eq(cartItems.productColorSizeId, productColorSizes.id)
      )
      .where(eq(cartItems.userId, session.user.id));

    const items = userCartItems.map((item) => ({
      id: `${item.productId}-${item.colorId}-${item.sizeId}`,
      productId: item.productId,
      productName: item.name,
      colorId: item.colorId,
      colorName: item.colorName,
      sizeId: item.sizeId,
      sizeName: item.size,
      price: parseFloat(item.priceOverride || item.salePrice || item.basePrice), // Use salePrice if available, otherwise basePrice
      basePrice: parseFloat(item.basePrice),
      salePrice: item.salePrice ? parseFloat(item.salePrice) : null,
      quantity: item.quantity,
      image: item.mainImageUrl || "/products/placeholder.jpg",
    }));

    return NextResponse.json(
      { items },
      { headers: { "Cache-Control": "private, max-age=120" } }
    );
  } catch {
    return NextResponse.json({ items: [] });
  }
}

// ---------- POST ----------
export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user?.id)
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );

    const {
      productId,
      colorId,
      sizeId,
      quantity = 1,
      replace = false,
    } = await request.json();
    if (!productId || !colorId || !sizeId)
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );

    const userId = session.user.id;

    // ✅ Use atomic upsert (faster, 1 round trip)
    await db.execute(sql`
      INSERT INTO ${cartItems} ("user_id", "product_id", "product_color_id", "product_color_size_id", "quantity")
      VALUES (${userId}, ${productId}, ${colorId}, ${sizeId}, ${quantity})
      ON CONFLICT ("user_id", "product_id", "product_color_id", "product_color_size_id")
      DO UPDATE SET "quantity" = 
        ${
          replace ? sql`${quantity}` : sql`${cartItems.quantity} + ${quantity}`
        };
    `);

    return NextResponse.json({ message: "Cart updated" });
  } catch (error) {
    console.error("POST /cart error:", error);
    return NextResponse.json({ error: "Failed to add item" }, { status: 500 });
  }
}

// ---------- DELETE ----------
export async function DELETE(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user?.id)
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );

    const userId = session.user.id;

    let body = null;
    try {
      body = await request.json();
    } catch {}

    if (body?.productId && body?.colorId && body?.sizeId) {
      await db
        .delete(cartItems)
        .where(
          and(
            eq(cartItems.userId, userId),
            eq(cartItems.productId, body.productId),
            eq(cartItems.productColorId, body.colorId),
            eq(cartItems.productColorSizeId, body.sizeId)
          )
        );
      return NextResponse.json({ message: "Item removed from cart" });
    }

    await db.delete(cartItems).where(eq(cartItems.userId, userId));
    return NextResponse.json({ message: "Cart cleared" });
  } catch {
    return NextResponse.json(
      { error: "Failed to clear cart" },
      { status: 500 }
    );
  }
}
