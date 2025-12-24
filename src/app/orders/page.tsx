"use client";
import Link from "next/link";

export default function OrdersPage() {
  return (
    <section className="py-16 px-4 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="font-[poppins] text-4xl font-medium mb-4 text-gray-900">
          Orders Page
        </h1>
        <p className="text-gray-600 mb-8">
          This page is currently under construction.
        </p>
        <Link
          href="/"
          className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
