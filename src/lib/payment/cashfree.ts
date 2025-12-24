import { load } from "@cashfreepayments/cashfree-js";

// Keep singleton reference to cashfree SDK
let cashfreeSDK: any = null;

// Initialize the Cashfree SDK only once
export const initializeCashfreeSDK = async () => {
  if (!cashfreeSDK) {
    try {
      cashfreeSDK = await load({
        mode: process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT as
          | "sandbox"
          | "production",
      });
      return cashfreeSDK;
    } catch (error) {
      console.error("Failed to initialize Cashfree SDK:", error);
      throw new Error("Payment system initialization failed");
    }
  }
  return cashfreeSDK;
};

// Interface for order creation params
export interface CreateOrderParams {
  amount: number;
  customerId: string;
  customerEmail: string;
  customerPhone: string;
  orderNote?: string;
  dbOrderId?: number; // Database order ID for reference
}

// Create order with Cashfree
export const createCashfreeOrder = async (params: CreateOrderParams) => {
  try {
    const response = await fetch("/api/payment/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to create payment order");
    }

    return await response.json();
  } catch (error) {
    console.error("Payment order creation error:", error);
    throw error;
  }
};

// Process payment using redirect method
export const processRedirectPayment = async (
  orderData: CreateOrderParams,
  options?: { redirectTarget?: string }
) => {
  try {
    // Create order first
    const data = await createCashfreeOrder(orderData);

    if (!data?.payment_session_id) {
      throw new Error("Invalid payment session data received");
    }

    // Initialize SDK
    const cashfree = await initializeCashfreeSDK();

    // Use blank target to allow Cashfree to handle the redirect properly
    cashfree.checkout({
      paymentSessionId: data.payment_session_id,
      redirectTarget: options?.redirectTarget || "_blank", // Let Cashfree handle redirect
    });

    return data;
  } catch (error) {
    console.error("Payment redirect error:", error);
    throw error;
  }
};

// Process payment using modal method
export const processModalPayment = async (orderData: CreateOrderParams) => {
  try {
    // Create order first
    const data = await createCashfreeOrder(orderData);

    if (!data?.payment_session_id) {
      throw new Error("Invalid payment session data received");
    }

    // Initialize SDK
    const cashfree = await initializeCashfreeSDK();

    // Open payment modal
    const result = await cashfree.checkout({
      paymentSessionId: data.payment_session_id,
      redirectTarget: "_modal", // use modal
    });

    return result;
  } catch (error) {
    console.error("Payment modal error:", error);
    throw error;
  }
};

// Verify payment status
export const verifyPaymentStatus = async (orderId: string) => {
  try {
    const response = await fetch(`/api/payment/verify?order_id=${orderId}`);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to verify payment status");
    }

    return await response.json();
  } catch (error) {
    console.error("Payment verification error:", error);
    throw error;
  }
};
