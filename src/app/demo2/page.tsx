"use client";

import { ConfettiButton } from "@/components/ui/confetti";
import { signUp, useSession } from "@/lib/auth-client";
import { load } from "@cashfreepayments/cashfree-js";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [redirectLoading, setRedirectLoading] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [userEmail, setUserEmail] = useState("test@mail.in");
  let cashfree: any;

  // Initialize SDK once
  const initializeSDK = async () => {
    if (!cashfree) {
      cashfree = await load({
        mode: process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT as
          | "sandbox"
          | "production",
      });
    }
  };

  // Load user session on component mount
  useEffect(() => {
    if (session?.user?.email) {
      setUserEmail(session.user.email);
    } else if (!isPending && !session) {
      setUserEmail("test@mail.in"); // fallback for unauthenticated users
    }
  }, [session, isPending]);

  // Extract form data from the form submission
  const extractFormData = (formElement: HTMLFormElement) => {
    const formData = new FormData(formElement);
    return {
      amount: Number(formData.get("amount")) || 100,
      customerId: (formData.get("customerId") as string) || "amysstore_owner",
      customerEmail: (formData.get("customerEmail") as string) || userEmail,
      customerPhone: (formData.get("customerPhone") as string) || "9123456789",
    };
  };

  // Call backend to create an order with form data
  const createOrder = async (formData: {
    amount: number;
    customerId: string;
    customerEmail: string;
    customerPhone: string;
  }) => {
    const res = await fetch("/api/payment/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: formData.amount,
        customerId: formData.customerId,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
      }),
    });
    return res.json();
  };

  // Redirect checkout flow
  const handleRedirectPay = async (formElement: HTMLFormElement) => {
    setRedirectLoading(true);

    try {
      const formData = extractFormData(formElement);
      const data = await createOrder(formData);

      if (data?.payment_session_id) {
        await initializeSDK();
        cashfree.checkout({
          paymentSessionId: data.payment_session_id,
          redirectTarget: "_self", // redirect in same tab
        });
      } else {
        alert("Failed to create order");
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
    } finally {
      setRedirectLoading(false);
    }
  };

  // Modal checkout flow
  const handleModalPay = async (formElement: HTMLFormElement) => {
    setModalLoading(true);

    try {
      const formData = extractFormData(formElement);
      const data = await createOrder(formData);

      if (data?.payment_session_id) {
        await initializeSDK();
        cashfree
          .checkout({
            paymentSessionId: data.payment_session_id,
            redirectTarget: "_modal", // popup modal
          })
          .then((result: any) => {
            if (result.error) {
              console.log("Popup closed or error:", result.error);
            }
            if (result.paymentDetails) {
              console.log("Payment completed:", result.paymentDetails);
            }
          });
      } else {
        alert("Failed to create order");
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
    } finally {
      setModalLoading(false);
    }
  };

  const signingup = async (formElement: HTMLFormElement) => {
    const formData = new FormData(formElement);

    const result = await signUp.email({
      name: formData.get("names") as string, // required
      email: (formData.get("emails") as string) || "email", // required
      password: formData.get("passs") as string,
      image: "https://example.com/image.png",
    });
    console.log(result);
    if (result.error) {
      console.log(result.error.message || "Login failed");
    } else {
      router.push("/my-account");
    }
  };

  return (
    <main className="p-8 max-w-md flex flex-col gap-4">
      <form className="flex flex-col gap-1">
        <label>Enter the Amount: </label>
        <input
          className="border"
          name="amount"
          type="number"
          defaultValue={1}
          required
        ></input>
        <br />
        <label>Enter id: </label>
        <input
          className="border"
          name="customerId"
          type="text"
          defaultValue={"amysstore_owner"}
        ></input>
        <br />
        <label>Enter your Email: </label>
        <input
          className="border"
          name="customerEmail"
          type="email"
          defaultValue={userEmail}
        ></input>
        <br />
        <label>Enter your Contact No: </label>
        <input
          className="border"
          name="customerPhone"
          type="tel"
          defaultValue="9234567891"
        ></input>
        <br />

        <button
          type="button"
          onClick={(e) => handleRedirectPay(e.currentTarget.form!)}
          disabled={redirectLoading}
          className="px-6 py-3 mb-4 bg-blue-600 text-white rounded-lg disabled:opacity-50"
        >
          {redirectLoading ? "Processing..." : "Pay Now (Redirect)"}
        </button>

        <button
          type="button"
          onClick={(e) => handleModalPay(e.currentTarget.form!)}
          disabled={modalLoading}
          className="px-6 py-3 bg-green-600 text-white rounded-lg disabled:opacity-50"
        >
          {modalLoading ? "Processing..." : "Pay Now (Modal)"}
        </button>
      </form>
      <form className="mt-20 border-rose-200 flex flex-col gap-3">
        <label>Name</label>
        <input type="text" name="names" className="border" />
        <label>Email</label>
        <input type="email" name="emails" className="border" />
        <label>Password</label>
        <input type="password" name="passs" className="border" />
        <button
          type="button"
          onClick={(e) => signingup(e.currentTarget.form!)}
          className="cursor-pointer bg-amber-300 border w-32"
        >
          SignUp
        </button>
      </form>

      <div className="mt-8">
        <ConfettiButton>� Click for Confetti!</ConfettiButton>
      </div>
    </main>
  );
}
