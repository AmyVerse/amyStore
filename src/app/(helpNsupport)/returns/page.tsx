export default function ReturnRefundPolicy() {
  return (
    <div className="max-w-4xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-2">Return and Refund Policy</h1>
      <p className="text-sm text-gray-500 mb-6">Last updated April 26, 2025</p>

      <p className="mb-4">
        Thank you for shopping with{" "}
        <span className="font-semibold text-red-600">Amy's Store</span>! We hope
        you are delighted with your purchase. If your product is delivered
        damaged or different, you can exchange it. Please review the following
        guidelines for our return and exchange policy.
      </p>

      <h2 className="text-2xl font-semibold mb-2">Return</h2>
      <p className="mb-4">
        We do not allow returns of any kind. However, if you receive a damaged
        or different product, or there is some issue in size, it will be
        exchanged.
      </p>

      <h3 className="text-xl font-semibold mb-2">Exchanges Conditions:</h3>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>Contact us within 24 hours of delivery to request an exchange.</li>
        <li>
          When you receive the parcel, it is necessary to make a
          <span className="font-medium text-red-600">
            {" "}
            parcel opening video
          </span>
          . Without this, we cannot process the exchange.
        </li>
        <li>
          <strong>Damaged or wrong products:</strong> We'll happily exchange
          these items free of charge, including shipping costs.
        </li>
        <li>
          <strong>Size exchanges:</strong>
          <ul className="list-disc pl-6 mt-1 space-y-1">
            <li>
              If the item doesn’t fit due to <strong>our error</strong> (like
              you received the wrong size), we’ll cover the shipping costs for
              both the return and the new item.
            </li>
            <li>
              If the size error is <strong>your fault</strong> (like the correct
              size was delivered but doesn’t fit you), you’ll be responsible for
              both shipping costs.
            </li>
          </ul>
        </li>
        <li>
          All returned items must be in their original condition, with all tags
          and labels attached.
        </li>
        <li>
          <strong>Note:</strong> In all cases, products must be shipped back via{" "}
          <span className="font-medium text-red-600">India Post</span>.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-2">Return Process</h2>
      <p className="mb-4">
        To initiate an exchange, please contact our customer service team via
        Call or WhatsApp at{" "}
        <span className="font-medium text-red-600">+91 96642 05123</span>.
      </p>
      <p className="mb-4">
        After your request is reviewed and approved, you must securely pack your
        item in its original packaging with all materials. The parcel must be
        shipped within 2 days to the address provided by us via
        <span className="font-medium text-red-600"> India Post</span>. You must
        also share the shipping details with us.
      </p>

      <p className="mb-4">The following details are required for exchange:</p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>Registered mobile number on Amy's Store</li>
        <li>Registered name on Amy's Store</li>
        <li>Alternative mobile number</li>
        <li>Parcel opening video</li>
        <li>
          4-5 photos of the product from different angles (clear and fully
          visible)
        </li>
      </ul>

      <p className="mb-4">
        We will cover the return shipping charges if the product is damaged or
        defective.
      </p>

      <h2 className="text-2xl font-semibold mb-2">Exchange</h2>
      <p className="mb-4">
        Once we receive your returned item and inspect its condition, we will
        process your exchange. Please allow up to three (3) business days to
        dispatch your replacement product.
      </p>
      <p className="mb-6">
        You will be notified via WhatsApp or call once your exchange order is
        dispatched.
      </p>

      <h2 className="text-2xl font-semibold mb-2">Exceptions</h2>
      <p className="mb-6">
        For defective or damaged products, please contact us using the details
        below to arrange an exchange.
      </p>
      <p className="mb-6">
        <strong>Email:</strong>{" "}
        <a
          href="mailto:support@amyverse.in"
          className="text-red-600 hover:underline"
        >
          support@amyverse.in
        </a>
      </p>

      <h2 className="text-2xl font-semibold mb-2">Questions</h2>
      <p>
        If you have any questions regarding our return policy, please contact us
        at:{" "}
        <a
          href="mailto:support@amyverse.in"
          className="text-red-600 hover:underline"
        >
          support@amyverse.in
        </a>
      </p>

      <p className="mt-6">
        At <span className="font-semibold text-red-600">Amy's Store</span>, we
        are committed to providing you with an exceptional shopping experience.
        If you have any concerns or suggestions regarding our policy, please
        reach out.
      </p>
    </div>
  );
}
