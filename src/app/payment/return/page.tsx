// app/payment/return/page.tsx
"use client";

import { useCart } from "@/contexts/CartContext";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Order {
  id: number;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  orderId?: string;
}

export default function ReturnPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { clearCart } = useCart();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is authenticated
    if (!isPending && !session) {
      router.push("/login?redirect=/payment/return");
      return;
    }

    if (isPending) {
      return;
    }

    // Get order ID from URL
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("order_id");

    if (!orderId) {
      setError("Missing order ID in return URL");
      setIsLoading(false);
      return;
    }

    console.log(`Checking order status for order ID: ${orderId}`);

    // Simple direct API call to get order details
    fetch(`/api/orders/status?order_id=${orderId}`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Failed to retrieve order: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (data.order) {
          setOrder(data.order);
          // Clear cart on successful order lookup
          clearCart();
        } else {
          setError("Order not found");
        }
      })
      .catch((err) => {
        console.error("Order lookup error:", err);
        setError(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [isPending, session, router, clearCart]);

  // Simple UI handlers
  const handleGoHome = () => router.push("/");
  const handleGoToOrders = () => router.push("/orders");
  const handleRetryPayment = () => router.push("/checkout");

  // Loading state
  if (isLoading) {
    return (
      <main className="p-8 text-center">
        <div className="flex items-center justify-center gap-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <p>⏳ Checking order status...</p>
        </div>
      </main>
    );
  }

  // Error state
  if (error) {
    return (
      <main className="p-8 text-center max-w-md mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            ❌ Order Status Error
          </h1>
          <p className="text-red-700 mb-6">{error}</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleGoToOrders}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              View My Orders
            </button>
            <button
              onClick={handleGoHome}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Go Home
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Order found - show status
  if (order) {
    const isPaid = order.paymentStatus === "successful";

    return (
      <main className="p-8 text-center max-w-md mx-auto">
        <div
          className={`border rounded-lg p-6 ${
            isPaid ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
          }`}
        >
          <h1
            className={`text-2xl font-bold mb-4 ${
              isPaid ? "text-green-600" : "text-red-600"
            }`}
          >
            {isPaid ? "✅ Order Confirmed!" : "❌ Payment Issue"}
          </h1>

          <div className="text-left space-y-2 mb-6">
            <p>
              <strong>Order #:</strong> {order.orderId || `ORD-${order.id}`}
            </p>
            <p>
              <strong>Status:</strong> {order.status}
            </p>
            <p>
              <strong>Payment Status:</strong> {order.paymentStatus}
            </p>
            <p>
              <strong>Amount:</strong> ₹
              {typeof order.totalAmount === "number"
                ? order.totalAmount.toFixed(2)
                : order.totalAmount}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push(`/orders/${order.id}`)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              View Order Details
            </button>

            <button
              onClick={handleGoHome}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Continue Shopping
            </button>

            {!isPaid && (
              <button
                onClick={handleRetryPayment}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Try Payment Again
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  // Fallback - shouldn't typically reach here
  return (
    <main className="p-8 text-center">
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h1 className="text-xl font-semibold text-yellow-600">
          No order information available
        </h1>
        <div className="mt-4">
          <button
            onClick={handleGoHome}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Go Home
          </button>
        </div>
      </div>
    </main>
  );
}
