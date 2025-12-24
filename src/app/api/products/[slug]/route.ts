import { db } from "@/db";
import {
  productColorImages,
  productColors,
  productColorSizes,
  products,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    // Fetch product with all its details
    const productData = await db
      .select({
        // Product details
        id: products.id,
        name: products.name,
        slug: products.slug,
        description: products.description,
        brand: products.brand,
        basePrice: products.basePrice,
        salePrice: products.salePrice,

        // Color details
        colorId: productColors.id,
        colorName: productColors.colorName,
        colorHex: productColors.colorHex,
        mainImageUrl: productColors.mainImageUrl,

        // Size details
        sizeId: productColorSizes.id,
        size: productColorSizes.size,
        stock: productColorSizes.stock,
        priceOverride: productColorSizes.priceOverride,

        // Additional images
        imageId: productColorImages.id,
        imageUrl: productColorImages.imageUrl,
        sortOrder: productColorImages.sortOrder,
      })
      .from(products)
      .leftJoin(productColors, eq(products.id, productColors.productId))
      .leftJoin(
        productColorSizes,
        eq(productColors.id, productColorSizes.productColorId)
      )
      .leftJoin(
        productColorImages,
        eq(productColors.id, productColorImages.productColorId)
      )
      .where(eq(products.slug, slug));

    if (productData.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Transform the data into a structured format
    const product = {
      id: productData[0].id,
      name: productData[0].name,
      slug: productData[0].slug,
      description: productData[0].description,
      brand: productData[0].brand,
      basePrice: productData[0].basePrice,
      salePrice: productData[0].salePrice,
      colors: [] as any[],
    };

    // Group by colors
    const colorsMap = new Map();

    productData.forEach((row) => {
      if (!row.colorId) return;

      if (!colorsMap.has(row.colorId)) {
        colorsMap.set(row.colorId, {
          id: row.colorId,
          colorName: row.colorName,
          colorHex: row.colorHex,
          mainImageUrl: row.mainImageUrl,
          sizes: [],
          images: [],
        });
      }

      const color = colorsMap.get(row.colorId);

      // Add size if not already added
      if (row.sizeId && !color.sizes.find((s: any) => s.id === row.sizeId)) {
        color.sizes.push({
          id: row.sizeId,
          size: row.size,
          stock: row.stock,
          priceOverride: row.priceOverride,
        });
      }

      // Add image if not already added
      if (row.imageId && !color.images.find((i: any) => i.id === row.imageId)) {
        color.images.push({
          id: row.imageId,
          imageUrl: row.imageUrl,
          sortOrder: row.sortOrder,
        });
      }
    });

    // Sort images by sortOrder
    colorsMap.forEach((color) => {
      color.images.sort((a: any, b: any) => a.sortOrder - b.sortOrder);
    });

    product.colors = Array.from(colorsMap.values());

    return NextResponse.json({
      success: true,
      product,
    });
  } catch (error) {
    console.error(`GET /api/products/${(await params).slug} error:`, error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
