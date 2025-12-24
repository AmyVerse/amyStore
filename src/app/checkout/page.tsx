"use client";
import AddressDisplay from "@/components/ui/checkout/AddressDisplay";
import AddressForm from "@/components/ui/checkout/AddressForm";
import OrderSummary from "@/components/ui/checkout/OrderSummary";
import PaymentMethod from "@/components/ui/checkout/PaymentMethod";
import { useCart } from "@/contexts/CartContext";
import { useSession } from "@/lib/auth-client";
import { processRedirectPayment } from "@/lib/payment/cashfree";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Address {
  name?: string;
  phone?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
}

export default function CheckoutPage() {
  const { data: session, isPending } = useSession();
  const { items, total, updateQuantity, removeItem } = useCart();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [userAddress, setUserAddress] = useState<Address | null>(null);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressError, setAddressError] = useState<string | null>(null);

  // Check if user is authenticated
  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login?redirect=/checkout");
    }
  }, [isPending, session, router]);

  // Fetch user profile if authenticated
  useEffect(() => {
    if (session?.user) {
      fetchUserProfile();
    }
  }, [session]);

  // Check if cart is empty
  useEffect(() => {
    if (items.length === 0 && !isPending) {
      router.push("/cart");
    }
  }, [items, router, isPending]);

  const fetchUserProfile = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/user");

      if (response.ok) {
        const data = await response.json();
        const user = data.user;

        // Check if user has address info
        if (user.addressLine1) {
          setUserAddress({
            name: user.name,
            phone: user.phone,
            addressLine1: user.addressLine1,
            addressLine2: user.addressLine2,
            city: user.city,
            state: user.state,
            country: user.country,
            postalCode: user.postalCode,
          });
          setIsEditingAddress(false);
        } else {
          setIsEditingAddress(true);
        }
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveAddress = async (address: Address) => {
    try {
      setIsLoading(true);
      setAddressError(null);

      const response = await fetch("/api/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(address),
      });

      if (response.ok) {
        const data = await response.json();
        const user = data.user;

        setUserAddress({
          name: user.name,
          phone: user.phone,
          addressLine1: user.addressLine1,
          addressLine2: user.addressLine2,
          city: user.city,
          state: user.state,
          country: user.country,
          postalCode: user.postalCode,
        });

        setIsEditingAddress(false);
      } else {
        const error = await response.json();
        setAddressError(error.message || "Failed to save address");
      }
    } catch (error) {
      console.error("Error saving address:", error);
      setAddressError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleProceedToPayment = async (paymentMethod: string) => {
    if (!userAddress) {
      setAddressError("Please add a shipping address");
      return;
    }

    try {
      setPaymentLoading(true);

      // Calculate order total with taxes
      const subtotal = total;
      const shipping = 0;
      const taxes = Math.round(subtotal * 0.18);
      const orderTotal = subtotal + shipping + taxes;

      // Prepare cart items for the order
      const cartItemsFormatted = items.map((item) => ({
        productId: item.productId,
        productColorId: item.colorId,
        productColorSizeId: item.sizeId,
        quantity: item.quantity,
        price: item.price,
        colorName: item.colorName,
        size: item.sizeName,
      }));

      // Create order in the database first
      const orderResponse = await fetch("/api/orders/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartItems: cartItemsFormatted,
          totalAmount: orderTotal,
          shippingAddress: userAddress,
          paymentMethod: "cashfree",
        }),
      });

      if (!orderResponse.ok) {
        const error = await orderResponse.json();
        throw new Error(error.error || "Failed to create order");
      }

      const orderData = await orderResponse.json();
      const { dbOrderId } = orderData;

      console.log(`Created database order ID: ${dbOrderId}`);

      // Process payment using Cashfree with our database order ID
      const paymentResponse = await processRedirectPayment(
        {
          amount: orderTotal,
          customerId: session?.user?.id || "guest",
          customerEmail: session?.user?.email || "",
          customerPhone: userAddress.phone || "",
          orderNote: `Amy's Store Order`,
          dbOrderId: dbOrderId, // Pass the database order ID
        },
        {
          redirectTarget: "_self", // Use redirect payment flow
        }
      );

      // Note: We don't need to handle success here as we'll be redirected to the return URL
    } catch (error: any) {
      console.error("Error proceeding to payment:", error);
      setAddressError(error.message || "An unexpected error occurred");
      setPaymentLoading(false);
    }
  };

  // Show loading state while checking auth
  if (
    isPending ||
    (session && isLoading && !userAddress && !isEditingAddress)
  ) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Preparing checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <Link
            href="/cart"
            className="inline-flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Cart
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
            Checkout
          </h1>
        </div>

        {addressError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg">
            {addressError}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Address and Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Address Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Shipping Address
                </h3>
              </div>

              <div className="p-4">
                {isEditingAddress ? (
                  <AddressForm
                    initialAddress={userAddress || undefined}
                    onSaveAction={handleSaveAddress}
                    isLoading={isLoading}
                  />
                ) : userAddress ? (
                  <AddressDisplay
                    address={userAddress}
                    onEditAction={() => setIsEditingAddress(true)}
                  />
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-500 mb-4">
                      No shipping address found
                    </p>
                    <button
                      onClick={() => setIsEditingAddress(true)}
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
                    >
                      Add Address
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Method Section - Only show if address is entered */}
            {userAddress && !isEditingAddress && (
              <PaymentMethod
                onProceedToPaymentAction={handleProceedToPayment}
                isLoading={paymentLoading}
              />
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary
              items={items}
              total={total}
              updateQuantityAction={updateQuantity}
              removeItemAction={removeItem}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
