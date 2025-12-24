export default function ShippingPolicy() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12 bg-white font-[funnel] leading-relaxed">
      <h1 className="text-4xl font-[manrope] font-semibold text-gray-900 mb-2">
        Shipping <span className="text-red-600">Policy</span>
      </h1>
      <p className="text-sm text-gray-500 mb-8">
        Last updated September 10, 2025
      </p>

      <p className="mb-6 text-gray-700">
        Please carefully review our Shipping & Delivery Policy when purchasing
        our products. This policy will apply to any order you place with us.
      </p>

      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-10 mb-4">
        Overview
      </h2>
      <p className="mb-6 text-gray-700">
        Thank you for visiting{" "}
        <span className="font-[inter] font-semibold">Amy's Store</span>! We are
        committed to providing you with a seamless shopping experience,
        including timely and efficient shipping of your orders.
      </p>

      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-10 mb-4">
        How Can I Track My Order?
      </h2>
      <p className="mb-6 text-gray-700">
        To track your order, please visit:{" "}
        <a
          href="https://store.amyverse.in/orders"
          className="text-red-600 font-[inter] underline"
        >
          https://store.amyverse.in/orders
        </a>
      </p>

      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-10 mb-4">
        Shipping Methods
      </h2>
      <p className="mb-6 text-gray-700">
        We currently only offer <strong>standard shipping</strong>.
      </p>
      <ul className="list-disc pl-6 mb-6 text-gray-700">
        <li>
          <strong className="font-[inter]">
            Standard Shipping (Delivery Time: 5–7 days):
          </strong>{" "}
          Free on all prepaid orders.
        </li>
      </ul>

      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-10 mb-4">
        Advance Payment
      </h2>
      <p className="mb-6 text-gray-700">
        For cash on delivery (COD) orders, shipping charges must be paid in
        advance. This ensures that you only pay the remaining balance at the
        time of delivery.
      </p>
      <p className="mb-6 text-gray-700">
        ⚠️ Please note: If your order is{" "}
        <span className="font-[inter] font-medium">RTO (return to origin)</span>
        , your advance payment will not be refunded.
      </p>

      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-10 mb-4">
        Delivery Of Your Order May Be Canceled Or Delayed Due To:
      </h2>
      <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
        <li>Incorrect or incomplete shipping address</li>
        <li>Shipping not available in your pincode</li>
        <li>Lack of courier partner in your area</li>
        <li>Bad weather conditions in your area</li>
        <li>Product being out of stock</li>
        <li>If you don’t respond to our confirmation call</li>
      </ul>
      <p className="mb-6 text-gray-700">
        We will always confirm your address details with you at the time of
        order confirmation.
      </p>

      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-10 mb-4">
        Lost Or Damaged Orders
      </h2>
      <p className="mb-6 text-gray-700">
        If your order is lost or damaged in transit, please contact us at{" "}
        <a
          href="mailto:support@amyverse.in"
          className="text-red-600 font-[inter] underline"
        >
          support@amyverse.in
        </a>{" "}
        within 3 days of receiving your shipment. We will assist you in
        resolving the issue promptly.
      </p>

      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-10 mb-4">
        Questions About Returns?
      </h2>
      <p className="mb-6 text-gray-700">
        If you have questions about returns, please review our Return Policy:{" "}
        <a
          href="https://store.amyverse.in/returns"
          className="text-red-600 font-[inter] underline"
        >
          https://store.amyverse.in/returns
        </a>
      </p>

      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-10 mb-4">
        How Can You Contact Us About This Policy?
      </h2>
      <p className="text-gray-700">
        If you have any further questions or comments, please contact us by:{" "}
        <br />
        <span className="block mt-2">
          📧 Email:{" "}
          <a
            href="mailto:support@amyverse.in"
            className="text-red-600 font-[inter] underline"
          >
            support@amyverse.in
          </a>
        </span>
      </p>
    </section>
  );
}
