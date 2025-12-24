"use client";

import { X } from "lucide-react";
import Image from "next/image";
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
}

interface ProductVariation {
  colors: Color[];
}

interface ProductVariantModalProps {
  isOpen: boolean;
  onCloseAction: () => void;
  onConfirmAction: (
    colorId: number,
    colorName: string,
    sizeId: number,
    sizeName: string,
    price: number
  ) => void;
  productId: number;
  productName: string;
  productImage: string;
  productSlug: string;
  defaultPrice: number;
}

export default function ProductVariantModal({
  isOpen,
  onCloseAction,
  onConfirmAction,
  productId,
  productName,
  productImage,
  productSlug,
  defaultPrice,
}: ProductVariantModalProps) {
  const [variations, setVariations] = useState<ProductVariation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetchProductVariations();
    }
  }, [isOpen, productSlug]);

  const fetchProductVariations = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/products/${productSlug}`);

      if (!res.ok) {
        setError("Failed to load product variations");
        return;
      }

      const data = await res.json();

      if (data.success && data.product) {
        setVariations({ colors: data.product.colors });

        // Set default selected color if available
        if (data.product.colors && data.product.colors.length > 0) {
          setSelectedColor(data.product.colors[0]);

          // Set default selected size if available
          if (
            data.product.colors[0].sizes &&
            data.product.colors[0].sizes.length > 0
          ) {
            setSelectedSize(data.product.colors[0].sizes[0]);
          }
        }
      } else {
        setError("Product variations not found");
      }
    } catch (err) {
      setError("Failed to load product variations");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (!selectedColor || !selectedSize) {
      alert("Please select both color and size");
      return;
    }

    const price = selectedSize.priceOverride
      ? parseFloat(selectedSize.priceOverride)
      : defaultPrice;

    onConfirmAction(
      selectedColor.id,
      selectedColor.colorName,
      selectedSize.id,
      selectedSize.size,
      price
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
        onClick={onCloseAction}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-xl w-full max-w-md mx-4 shadow-xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="font-semibold text-lg">Select Options</h3>
            <button
              onClick={onCloseAction}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-4">
            {loading ? (
              <div className="py-6 text-center">
                <div className="animate-pulse h-6 bg-gray-200 rounded w-3/4 mx-auto mb-3"></div>
                <div className="animate-pulse h-6 bg-gray-200 rounded w-1/2 mx-auto"></div>
              </div>
            ) : error ? (
              <div className="py-6 text-center text-red-500">{error}</div>
            ) : (
              <>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100">
                        <Image
                          width={300}
                          height={300}
                      src={productImage}
                      alt={productName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{productName}</h4>
                    <p className="text-gray-500 text-sm">
                      Select color and size
                    </p>
                  </div>
                </div>

                {/* Color Selection */}
                {variations?.colors && variations.colors.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-medium text-sm mb-2">Color</h4>
                    <div className="flex flex-wrap gap-2">
                      {variations.colors.map((color) => (
                        <button
                          key={color.id}
                          onClick={() => {
                            setSelectedColor(color);
                            setSelectedSize(color.sizes[0] || null);
                          }}
                          className={`
                            w-10 h-10 rounded-full border-2 transition-all
                            ${
                              selectedColor?.id === color.id
                                ? "border-black scale-110"
                                : "border-gray-200"
                            }
                          `}
                          style={{
                            backgroundColor: color.colorHex || "#ccc",
                          }}
                          title={color.colorName}
                        />
                      ))}
                    </div>
                    {selectedColor && (
                      <p className="text-sm mt-1 text-gray-700">
                        {selectedColor.colorName}
                      </p>
                    )}
                  </div>
                )}

                {/* Size Selection */}
                {selectedColor &&
                  selectedColor.sizes &&
                  selectedColor.sizes.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium text-sm mb-2">Size</h4>
                      <div className="grid grid-cols-4 gap-2">
                        {selectedColor.sizes.map((size) => (
                          <button
                            key={size.id}
                            onClick={() => setSelectedSize(size)}
                            disabled={size.stock === 0}
                            className={`
                            py-2 border rounded-md text-sm transition-all
                            ${
                              selectedSize?.id === size.id
                                ? "border-black bg-black text-white"
                                : size.stock > 0
                                ? "border-gray-200 hover:border-gray-400"
                                : "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50"
                            }
                          `}
                          >
                            {size.size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Stock info */}
                {selectedSize && (
                  <div className="text-sm mb-4">
                    {selectedSize.stock > 0 ? (
                      <span className="text-green-600">
                        In Stock ({selectedSize.stock} available)
                      </span>
                    ) : (
                      <span className="text-red-600">Out of Stock</span>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t">
            <button
              onClick={handleConfirm}
              disabled={
                !selectedColor ||
                !selectedSize ||
                loading ||
                selectedSize?.stock === 0
              }
              className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
