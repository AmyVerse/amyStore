"use client";
import ProductBox from "@/components/ui/common/ProductBox";
import { useEffect, useState } from "react";

interface Product {
  id: number;
  name: string;
  slug: string;
  brand: string;
  basePrice: string;
  salePrice?: string;
  colors: {
    id: number;
    colorName: string;
    mainImageUrl: string;
  }[];
}

export default function FeaturedSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products");
        if (response.ok) {
          const data = await response.json();
          setProducts(data.products?.slice(0, 4) || []); // Get first 4 products
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-left mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold font-[manrope] text-gray-700 mb-2">
              Featured
            </h2>
            <p className="text-gray-600 font-[manrope] text-md">
              Handpicked essentials that define your style
            </p>
          </div>
          <div className="justify-center grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-200 animate-pulse rounded-2xl h-80"
              ></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-left mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold font-[manrope] text-gray-800 mb-2">
            Featured
          </h2>
          <p className="text-gray-600 font-[manrope] text-md">
            Handpicked essentials that define your style
          </p>
        </div>

        <div className="justify-center grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 mb-8">
          {products.map((product, index) => (
            <div key={product.id}>
              <ProductBox
                id={product.id} // Pass the numeric ID for cart identification
                slug={product.slug} // Pass the slug for URL navigation
                name={product.name}
                brand={product.brand || ""}
                price={
                  product.salePrice
                    ? parseFloat(product.salePrice)
                    : parseFloat(product.basePrice)
                }
                originalPrice={
                  product.salePrice ? parseFloat(product.basePrice) : undefined
                }
                image={
                  product.colors?.[0]?.mainImageUrl ||
                  "/products/placeholder.jpg"
                }
                category="products"
                isNew={index < 2} // First 2 products are "new"
                isTrending={index % 2 === 1} // Every other product is "trending"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
