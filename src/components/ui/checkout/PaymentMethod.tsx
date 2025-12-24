"use client";
import { Shield } from "lucide-react";

interface PaymentMethodProps {
  onProceedToPaymentAction: (paymentMethod: string) => Promise<void>;
  isLoading: boolean;
}

export default function PaymentMethod({
  onProceedToPaymentAction,
  isLoading,
}: PaymentMethodProps) {
  const handleProceed = () => {
    // Always proceed with the default payment method 'all'
    onProceedToPaymentAction("all");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Payment</h3>
      </div>

      <div className="p-4">
        {/* Payment methods info */}
        <div className="mb-6">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">We Accept</h4>

            <div className="space-y-4">
              {/* Cards */}
              <div>
                <p className="text-sm text-gray-600 mb-2">
                  Credit & Debit Cards
                </p>

                {/* UPI */}

                <p className="text-sm text-gray-600 mb-2">UPI Apps</p>

                {/* Net Banking & Wallets */}

                <p className="text-sm text-gray-600 mb-2">
                  Net Banking & Wallets
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-4">
              You'll be redirected to our secure payment gateway where you can
              choose your preferred payment method.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={handleProceed}
            disabled={isLoading}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:bg-gray-400 transition-colors"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Processing...
              </span>
            ) : (
              "Proceed to Payment"
            )}
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center text-xs text-gray-500">
          <Shield className="h-3 w-3 mr-1" />
          <span>Secure payment processing by Cashfree</span>
        </div>
      </div>
    </div>
  );
}
