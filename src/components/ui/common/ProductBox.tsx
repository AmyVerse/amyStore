"use client";
import { useCart } from "@/contexts/CartContext";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import ProductVariantModal from "./ProductVariantModal";

interface ProductBoxProps {
  id: number; // Numeric product ID for cart and identification
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  isTrending?: boolean;
  slug: string; // URL slug for navigation
}

export default function ProductBox({
  id,
  name,
  brand,
  price,
  originalPrice,
  image,
  category,
  isNew = false,
  isTrending = false,
  slug,
}: ProductBoxProps) {
  const { addItem, openCart } = useCart();
  const [modalOpen, setModalOpen] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Open the variant selection modal instead of directly adding to cart
    setModalOpen(true);
  };

  const handleAddToCartWithVariant = (
    colorId: number,
    colorName: string,
    sizeId: number,
    sizeName: string,
    variantPrice: number
  ) => {
    const cartItem = {
      id: `${id}-${colorId}-${sizeId}`, // Unique cart item ID with variant info
      productId: id,
      productName: `${brand} ${name}`,
      colorId: colorId,
      colorName: colorName,
      sizeId: sizeId,
      sizeName: sizeName,
      price: variantPrice, // Current price (what user pays)
      basePrice: originalPrice || variantPrice, // Base price (original price)
      salePrice: originalPrice && originalPrice > variantPrice ? variantPrice : null, // Sale price if discounted
      quantity: 1,
      image: image,
    };

    addItem(cartItem);
    openCart(); // Open the cart drawer
    setModalOpen(false); // Close the modal
  };

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Add to wishlist logic here
    // Wishlist functionality would be implemented here
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Quick view logic here
    // Quick view functionality would be implemented here
  };

  return (
    <>
      <a href={`/product/${slug}`} className="block">
        <motion.div className="group relative bg-white rounded-xl overflow-hidden transition-all duration-300 border border-gray-200 cursor-pointer">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gray-50">
            <Image
              src={image}
              alt={`${brand} ${name}`}
              width={200}
              height={200}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              quality={85}
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-row gap-1">
              {isNew && (
                <span className="bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                  NEW
                </span>
              )}
              {isTrending && (
                <span className="bg-black text-white text-xs font-semibold px-2 py-1 rounded-full">
                  TRENDING
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="p-3">
            <div className="mb-2">
              <h3 className="font-[manrope] font-medium text-gray-900 text-md leading-tight line-clamp-2">
                {name}
              </h3>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {originalPrice !== undefined && (
                  <span className="text-md text-gray-500 line-through">
                    ₹{originalPrice.toLocaleString()}
                  </span>
                )}{" "}
                <span className=" font-bold text-xl text-gray-900">
                  ₹{price.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons - Fixed position */}
          <div className="flex p-2 items-center gap-3">
            <button
              onClick={handleAddToWishlist}
              className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <Heart size={16} className="text-gray-600" />
            </button>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 text-sm font-medium"
            >
              Add to cart
            </button>
          </div>
        </motion.div>
      </a>

      {/* Product Variant Modal */}
      {modalOpen && (
        <ProductVariantModal
          isOpen={modalOpen}
          onCloseAction={() => setModalOpen(false)}
          onConfirmAction={handleAddToCartWithVariant}
          productId={id}
          productName={`${brand} ${name}`}
          productImage={image}
          productSlug={slug}
          defaultPrice={price}
        />
      )}
    </>
  );
}
