"use client";

import { useCart } from "@/contexts/CartContext";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Share2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Size {
  id: number;
  size: string;
  stock: number;
  priceOverride?: string;
}

interface Color {
  id: number;
  colorName: string;
  colorHex?: string;
  mainImageUrl?: string;
  sizes: Size[];
  images: { id: number; imageUrl: string; sortOrder: number }[];
}

interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  brand?: string;
  basePrice: string;
  salePrice?: string;
  colors: Color[];
}

export default function ProductPageClient({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const router = useRouter();
  const { addItem, openCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${slug}`);

        if (!res.ok) {
          if (res.status === 404) {
            setError("Product not found");
          } else {
            setError("Failed to load product");
          }
          return;
        }

        const data = await res.json();

        if (data.success && data.product) {
          setProduct(data.product);
          if (data.product.colors.length > 0) {
            setSelectedColor(data.product.colors[0]);
          }
        } else {
          setError("Product not found");
        }
      } catch (err) {
        setError("Failed to load product");
        // Silent error handling
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gray-200 animate-pulse rounded-2xl h-96"></div>
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-6 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {error || "Product not found"}
          </h1>
          <button
            onClick={() => router.push("/")}
            className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!product || !selectedColor || !selectedSize) {
      alert("Please select a size and color");
      return;
    }

    const price = selectedSize.priceOverride
      ? parseFloat(selectedSize.priceOverride)
      : parseFloat(product.basePrice);

    const cartItem = {
      id: `${product.id}-${selectedColor.id}-${selectedSize.id}`,
      productId: product.id,
      productName: product.name,
      colorId: selectedColor.id,
      colorName: selectedColor.colorName,
      sizeId: selectedSize.id,
      sizeName: selectedSize.size,
      price: price,
      basePrice: parseFloat(product.basePrice),
      quantity: 1,
      image: selectedColor.mainImageUrl || "/products/placeholder.jpg",
    };

    addItem(cartItem);
    openCart(); // Open the cart drawer to show the item was added
  };

  const getCurrentImages = () => {
    if (!selectedColor) return [];

    const images = [];

    // Add main image first
    if (selectedColor.mainImageUrl) {
      images.push(selectedColor.mainImageUrl);
    }

    // Add additional images
    if (selectedColor.images && Array.isArray(selectedColor.images)) {
      selectedColor.images
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .forEach((img) => images.push(img.imageUrl));
    }

    return images;
  };

  const nextImage = () => {
    const images = getCurrentImages();
    if (images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = () => {
    const images = getCurrentImages();
    if (images.length > 0) {
      setCurrentImageIndex(
        (prev) => (prev - 1 + images.length) % images.length
      );
    }
  };

  const getDisplayPrice = () => {
    if (selectedSize?.priceOverride) {
      return parseFloat(selectedSize.priceOverride);
    }
    return product.salePrice
      ? parseFloat(product.salePrice)
      : parseFloat(product.basePrice);
  };

  const getOriginalPrice = () => {
    if (selectedSize?.priceOverride) {
      return null; // Don't show original price for size overrides
    }
    return product.salePrice ? parseFloat(product.basePrice) : null;
  };

  const currentImages = getCurrentImages();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <span>Home</span>
          <ChevronRight className="w-4 h-4" />
          <span>Shop</span>
          <ChevronRight className="w-4 h-4" />
          <span>{product.brand}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-2xl overflow-hidden">
              {currentImages.length > 0 ? (
                <Image
                  src={currentImages[currentImageIndex]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full bg-gray-200">
                  <span className="text-gray-400">No image available</span>
                </div>
              )}

              {currentImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {currentImages.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {currentImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden ${
                      index === currentImageIndex
                        ? "ring-2 ring-black"
                        : "ring-1 ring-gray-200"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-gray-600 font-medium">{product.brand}</p>
              <h1 className="text-3xl font-bold text-gray-900 mt-1">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mt-2">
                <p className="text-2xl font-bold text-gray-900">
                  ₹{getDisplayPrice().toLocaleString()}
                </p>
                {getOriginalPrice() && (
                  <p className="text-lg text-gray-500 line-through">
                    ₹{getOriginalPrice()!.toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            {product.description && (
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">
                  Color: {selectedColor?.colorName}
                </h3>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => {
                        setSelectedColor(color);
                        setSelectedSize(null);
                        setCurrentImageIndex(0);
                      }}
                      className={`w-10 h-10 rounded-full border-2 ${
                        selectedColor?.id === color.id
                          ? "border-black"
                          : "border-gray-300"
                      }`}
                      style={{
                        backgroundColor: color.colorHex || "#ccc",
                      }}
                      title={color.colorName}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {selectedColor &&
              selectedColor.sizes &&
              selectedColor.sizes.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Size</h3>
                  <div className="grid grid-cols-6 gap-2">
                    {selectedColor.sizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size)}
                        disabled={size.stock === 0}
                        className={`py-3 px-2 text-sm border rounded-lg transition-all ${
                          selectedSize?.id === size.id
                            ? "border-black bg-black text-white"
                            : size.stock > 0
                            ? "border-gray-300 hover:border-gray-400"
                            : "border-gray-200 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        {size.size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={
                  !selectedColor || !selectedSize || selectedSize?.stock === 0
                }
                className="flex-1 bg-black text-white py-4 rounded-full font-semibold transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Add to Cart
              </motion.button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 rounded-full border transition-all ${
                  isWishlisted
                    ? "bg-red-50 border-red-200 text-red-600"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <Heart
                  className={`w-6 h-6 ${isWishlisted ? "fill-current" : ""}`}
                />
              </button>
              <button className="p-4 rounded-full border border-gray-300 hover:border-gray-400 transition-all">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            {/* Stock Info */}
            {selectedSize && (
              <div className="text-sm text-gray-600">
                {selectedSize.stock > 0 ? (
                  <span className="text-green-600">
                    ✓ In Stock ({selectedSize.stock} available)
                  </span>
                ) : (
                  <span className="text-red-600">✗ Out of Stock</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
