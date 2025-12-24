"use client";
import { CartItem } from "@/contexts/CartContext";
import { ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface OrderSummaryProps {
  items: CartItem[];
  total: number;
  updateQuantityAction: (id: string, quantity: number) => Promise<void>;
  removeItemAction: (id: string) => Promise<void>;
}

export default function OrderSummary({
  items,
  total,
  updateQuantityAction,
  removeItemAction,
}: OrderSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  // Calculate subtotal, shipping, taxes
  const subtotal: number = total;
  const shipping: number = 0; // Free shipping for now
  const taxes: number = Math.round(subtotal * 0.18); // 18% GST (simplified)
  const orderTotal: number = subtotal + shipping + taxes;

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const handleQuantityChange = async (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      await removeItemAction(id);
    } else {
      await updateQuantityAction(id, newQuantity);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <button
          onClick={toggleExpand}
          className="flex items-center justify-between w-full"
        >
          <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
          <span>
            {isExpanded ? (
              <ChevronUp className="h-5 w-5 text-gray-500" />
            ) : (
              <ChevronDown className="h-5 w-5 text-gray-500" />
            )}
          </span>
        </button>
      </div>

      <div className={`${isExpanded ? "block" : "hidden"}`}>
        {/* Cart Items */}
        <div className="px-4 py-3 max-h-80 overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Your cart is empty</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {items.map((item) => (
                <li key={item.id} className="py-3 flex items-start">
                  <div className="h-16 w-16 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.productName}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {item.productName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.colorName} • {item.sizeName}
                    </p>
                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{item.price.toLocaleString()}
                      </p>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                          className="p-1 text-gray-500 hover:text-gray-700"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm text-gray-700 w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                          className="p-1 text-gray-500 hover:text-gray-700"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Order Summary Calculations */}
        <div className="border-t border-gray-200 px-4 py-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? "Free" : `₹${shipping.toLocaleString()}`}
              </span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Taxes (18% GST)</span>
              <span>₹{taxes.toLocaleString()}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>₹{orderTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
