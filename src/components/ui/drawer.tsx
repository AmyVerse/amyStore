"use client";

import { useCart } from "@/contexts/CartContext";
import {
  ChevronUp,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ConfettiButton from "./confetti";

export default function CartDrawer() {
  const {
    items,
    total,
    isOpen,
    loadingItems,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  const handleRemoveItem = (id: string) => {
    removeItem(id);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 z-50" onClick={closeCart} />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-sm sm:max-w-md bg-white shadow-xl z-50 flex flex-col transform transition-transform">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Shopping Cart ({items.length})
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 px-6 py-4 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
              <p className="text-gray-500 mb-2">Your cart is empty</p>
              <p className="text-sm text-gray-400">
                Add some products to get started
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="p-6 bg-gray-50 rounded-lg">
                  {/* First Row: Image, Name, Category/Color */}
                  <div className="flex items-center space-x-4 mb-4">
                    <Image
                      src={item.image}
                      alt={item.productName}
                      width={80}
                      height={80}
                      className="w-20 h-20 object-cover rounded-md"
                      onError={(e) =>
                        (e.currentTarget.src = "/products/placeholder.jpg")
                      }
                    />

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 text-base break-words break-all whitespace-normal">
                        {item.productName}
                      </h3>
                      <p className="text-sm mt-2 text-gray-900 whitespace-normal break-words">
                        Color:{" "}
                        <span className="text-gray-500">{item.colorName}</span>
                      </p>
                      <p className="text-sm text-gray-900 whitespace-normal break-words">
                        Size:{" "}
                        <span className="text-gray-500">{item.sizeName}</span>
                      </p>
                    </div>
                  </div>

                  {/* Second Row: Price and Quantity Controls */}
                  <div className="flex items-center justify-between">
                    <div className="p-2">
                      <div className="flex items-center gap-2">
                        {/* Base Price (strikethrough if there's a sale) */}
                        {item.basePrice && item.basePrice > item.price && (
                          <span className="text-base text-gray-500 line-through">
                            ₹{item.basePrice.toLocaleString()}
                          </span>
                        )}

                        {/* Current Price (sale price or base price) */}
                        <span className="text-lg font-semibold text-gray-900">
                          ₹{item.price.toLocaleString()}
                        </span>
                      </div>

                      {/* Show savings amount */}
                      {item.basePrice && item.basePrice > item.price && (
                        <div className="text-xs text-green-600 font-medium">
                          Save ₹{(item.basePrice - item.price).toLocaleString()}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="border border-black flex-row flex items-center">
                        <button
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                          className="p-2 hover:bg-gray-200 rounded-md transition-colors"
                          disabled={loadingItems[item.id]}
                        >
                          <Minus className="w-4 h-4" />
                        </button>

                        <div className="w-8 text-center text-sm font-medium relative">
                          {loadingItems[item.id] ? (
                            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin mx-auto"></div>
                          ) : (
                            item.quantity
                          )}
                        </div>

                        <button
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                          className="p-2 hover:bg-gray-200 rounded-md transition-colors"
                          disabled={loadingItems[item.id]}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-2 hover:bg-red-100 rounded-md text-red-600 transition-colors"
                        disabled={loadingItems[item.id]}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-white">
            {/* Coupon Section */}
            <CouponSection />

            <div className="flex justify-between items-center mt-4">
              <span className="text-lg font-semibold text-gray-900">
                Total:
              </span>
              <span className="text-lg font-bold text-gray-900">
                ₹{total.toFixed(2)}
              </span>
            </div>

            <div className="mt-4 space-y-2">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full bg-black text-white py-3 px-4 rounded-md font-medium text-center block hover:bg-gray-800 transition-colors"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-md font-medium text-center block hover:bg-gray-50 transition-colors"
              >
                View Cart
              </Link>

              <button
                onClick={clearCart}
                className="w-full text-sm text-red-600 hover:text-red-800 py-2 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// Coupon Section Component
function CouponSection() {
  const [couponCode, setCouponCode] = useState("SAVE50"); // Auto-filled with first coupon
  const [showOffers, setShowOffers] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  // Sample coupon data - in real app, fetch from API
  const availableOffers = [
    {
      code: "SAVE50",
      title: "Flat ₹50 Off",
      description: "Save INR 50 on cart value above 999/-",
      discount: "50",
      minOrder: 999,
    },
    {
      code: "GIFT300",
      title: "Gift Voucher",
      description: "300 Flat off.",
      discount: "300",
      minOrder: 5000,
    },
    {
      code: "FAB450",
      title: "Fabulous Deal",
      description: "Flat 450 Off.",
      discount: "450",
      minOrder: 7000,
    },
  ];

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;

    setIsApplying(true);

    // Simulate API call
    setTimeout(() => {
      const isValid = availableOffers.some(
        (offer) => offer.code === couponCode
      );
      if (isValid) {
        setAppliedCoupon(couponCode);
      } else {
        alert("Invalid coupon code");
      }
      setIsApplying(false);
    }, 500);
  };

  const handleSelectOffer = (code: string) => {
    setCouponCode(code);
    setShowOffers(false);
  };

  return (
    <div className="border-b border-gray-200 pb-4 mb-4">
      {/* Coupon Input Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-3">
          <Tag className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-900">
            Apply Coupon
          </span>
        </div>

        {/* Coupon Code Input with Apply Button - Always Visible */}
        <div className="flex gap-2">
          <input
            type="text"
            value={
              appliedCoupon
                ? `${couponCode} applied - Saved ₹${
                    availableOffers.find(
                      (offer) => offer.code === appliedCoupon
                    )?.discount || "0"
                  }`
                : couponCode
            }
            onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
            placeholder="Enter coupon code"
            className={`flex-1 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 ${
              appliedCoupon
                ? "border-green-500 bg-green-50 text-green-800 focus:ring-green-500 focus:border-green-500"
                : "border-gray-300 focus:ring-black focus:border-transparent"
            }`}
            disabled={!!appliedCoupon}
          />
          <ConfettiButton
            onClick={handleApplyCoupon}
            disabled={isApplying || !couponCode.trim()}
            drawerScoped={true}
            className={`!px-4 !py-2 !text-sm ${
              appliedCoupon
                ? "!bg-white !text-red-600"
                : "!bg-black hover:!bg-gray-800"
            } disabled:!bg-gray-300 disabled:!cursor-not-allowed`}
          >
            {appliedCoupon ? "Remove" : isApplying ? "..." : "Apply"}
          </ConfettiButton>
        </div>

        {/* Offers Dropdown */}
        {showOffers && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Available Offers
              </h3>
              <div className="space-y-3">
                {availableOffers.map((offer) => {
                  const isAvailable = offer.minOrder <= 2000; // You can adjust this logic based on actual cart value
                  return (
                    <div
                      key={offer.code}
                      className="border-b border-gray-100 pb-3 last:border-b-0"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <div
                                className={`w-7 h-7 rounded-full flex items-center justify-center ${
                                  isAvailable ? "bg-green-100" : "bg-gray-100"
                                }`}
                              >
                                <Tag
                                  className={`w-4 h-4 ${
                                    isAvailable
                                      ? "text-green-600"
                                      : "text-gray-400"
                                  }`}
                                />
                              </div>
                              <span
                                className={`px-2 py-1 rounded text-sm font-mono font-medium border border-dashed ${
                                  isAvailable
                                    ? "bg-gray-100 text-gray-700 border-gray-300"
                                    : "bg-gray-200 text-gray-500 border-gray-400"
                                }`}
                              >
                                {offer.code}
                              </span>
                            </div>
                            {isAvailable ? (
                              <p className="text-sm font-medium text-green-600 mb-1">
                                You save ₹{offer.discount}
                              </p>
                            ) : (
                              <p className="text-sm text-red-500 font-medium mb-1">
                                Add item worth ₹
                                {(offer.minOrder - 1500).toLocaleString()}{" "}
                              </p>
                            )}
                            <p className="text-sm text-gray-600">
                              {offer.description}
                            </p>
                          </div>
                        </div>
                        {isAvailable ? (
                          <button
                            onClick={() => handleSelectOffer(offer.code)}
                            className="text-sm font-medium text-purple-600 hover:text-purple-800 transition-colors"
                          >
                            Apply
                          </button>
                        ) : (
                          <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1">
                            <Plus className="w-4 h-4" />
                            Add Item(s)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* View All Offers Button */}
        <div className="text-center mt-3">
          <button
            onClick={() => setShowOffers(!showOffers)}
            className="text-blue-600 hover:text-blue-800 transition-colors font-medium text-sm flex items-center justify-center gap-1 mx-auto"
          >
            View All Offers
            <ChevronUp
              className={`w-4 h-4 transition-transform ${
                showOffers ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
