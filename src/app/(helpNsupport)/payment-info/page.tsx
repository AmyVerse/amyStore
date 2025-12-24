export default function PaymentPolicy() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 bg-white font-[funnel] leading-relaxed">
      {/* Title */}
      <h1 className="text-4xl font-[manrope] font-bold text-gray-900 mb-2">
        Payment Policy
      </h1>
      <p className="text-sm text-gray-500 mb-8">Last updated April 12, 2025</p>

      {/* Accepted Payment Methods */}
      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-8 mb-4">
        Accepted Payment Methods
      </h2>
      <p className="mb-4 text-gray-700">
        We offer a variety of convenient and secure payment methods to suit your
        needs:
      </p>
      <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-3">
        <li>
          <strong className="font-[inter]">Cash On Delivery (COD):</strong>{" "}
          Available across India (except certain pincodes) for your convenience.
          <span className="italic">
            {" "}
            For COD orders, shipping charges must be paid in advance.
          </span>
        </li>
        <li>
          <strong className="font-[inter]">Credit and Debit Cards:</strong> We
          accept Visa, MasterCard, Rupay, and other major cards.
        </li>
        <li>
          <strong className="font-[inter]">Digital Wallets:</strong> Payments
          can be made using Amazon Pay, Paytm, Bajaj Pay, Mobikwik, Freecharge,
          Airtel Payments Bank, Jio Money, and more.
        </li>
        <li>
          <strong className="font-[inter]">UPI / QR Codes:</strong> We accept
          Google Pay, PhonePe, Paytm, and other UPI-based payments for a
          seamless experience.
        </li>
        <li>
          <strong className="font-[inter]">Net Banking:</strong> Supported
          across a wide range of Indian banks.
        </li>
      </ul>

      {/* Payment Processing */}
      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-8 mb-4">
        Payment Processing
      </h2>
      <p className="mb-6 text-gray-700">
        All payments are processed securely through our trusted payment gateway,
        <span className="font-[inter] font-semibold"> Razorpay</span>. Your
        financial information is encrypted and protected with the latest
        industry-standard security measures, ensuring your peace of mind.
      </p>

      {/* Order Confirmation */}
      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-8 mb-4">
        Order Confirmation
      </h2>
      <p className="mb-6 text-gray-700">
        Once you successfully place your order and complete payment, you will
        receive an order confirmation message. Please review this carefully to
        ensure accuracy. We will also place a confirmation call to verify your
        order and address details.
      </p>

      {/* Order Cancellation */}
      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-8 mb-4">
        Order Cancellation
      </h2>
      <p className="mb-6 text-gray-700">
        You can cancel your order before the confirmation call and before
        shipping begins. To cancel, please contact our customer service team at{" "}
        <a
          href="mailto:support@amyverse.in"
          className="text-red-600 font-[inter] underline"
        >
          support@amyverse.in
        </a>
        .
      </p>

      {/* Payment Security */}
      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-8 mb-4">
        Payment Security
      </h2>
      <p className="mb-6 text-gray-700">
        We understand the importance of protecting your financial information
        and take data security very seriously. We use advanced security
        measures, including encryption and secure protocols, to safeguard your
        sensitive information against unauthorized access or breaches.
      </p>

      {/* Contact */}
      <h2 className="text-2xl font-[manrope] font-semibold text-gray-900 mt-8 mb-4">
        Contact Us
      </h2>
      <p className="text-gray-700">
        If you have any questions or concerns about our Payment Policy, feel
        free to reach out to us:
        <br />
        📧 Email:{" "}
        <a
          href="mailto:support@amyverse.in"
          className="text-red-600 font-[inter] underline"
        >
          support@amyverse.in
        </a>
      </p>
    </section>
  );
}
