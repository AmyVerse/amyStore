import { db, productColors, products } from "@/db";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// ✅ Run on Edge
export const runtime = "edge";

// ✅ Cache for 60 seconds on Vercel CDN
export const revalidate = 60;

export async function GET() {
  const start = performance.now();
  try {
    // ✅ Only select fields needed for listing
    const rows = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        brand: products.brand,
        basePrice: products.basePrice,
        salePrice: products.salePrice,
        colorId: productColors.id,
        colorName: productColors.colorName,
        colorHex: productColors.colorHex,
        mainImageUrl: productColors.mainImageUrl,
      })
      .from(products)
      .leftJoin(productColors, eq(products.id, productColors.productId))
      .limit(50); // ✅ limit for pagination

    // ✅ Grouping (O(n) but fine for 50–100 rows)
    const grouped = new Map();
    for (const r of rows) {
      if (!grouped.has(r.id)) {
        grouped.set(r.id, {
          id: r.id,
          name: r.name,
          slug: r.slug,
          brand: r.brand,
          basePrice: r.basePrice,
          salePrice: r.salePrice,
          colors: [],
        });
      }
      if (r.colorId)
        grouped.get(r.id).colors.push({
          id: r.colorId,
          colorName: r.colorName,
          colorHex: r.colorHex,
          mainImageUrl: r.mainImageUrl,
        });
    }

    console.log(
      `/api/products time: ${Math.round(performance.now() - start)}ms`
    );

    const response = NextResponse.json({
      success: true,
      products: Array.from(grouped.values()),
    });

    // Add cache headers for browser caching
    response.headers.set("Cache-Control", "public, max-age=300, s-maxage=60"); // 5 min browser, 1 min CDN
    response.headers.set("CDN-Cache-Control", "max-age=60"); // 1 minute CDN cache

    return response;
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
