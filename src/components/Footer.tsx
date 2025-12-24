import { SCATTERED_BRANDS } from "@/lib/constants";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FaInstagram, FaReddit, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      {/* Newsletter Section */}
      <section className="bg-[#121827] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start md:items-center justify-between gap-8 md:gap-16 md:flex-row">
            <div className="text-left flex-1">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white font-[manrope] mb-2">
                Stay in the Loop
              </h2>
              <p className="text-white text-base md:text-lg font-[funnel]">
                Be the first to know about exclusive offers, new arrivals, and
                insider access to amazing deals
              </p>
            </div>
            <div className="relative w-full md:flex-shrink-0 md:w-[28rem] max-w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pr-12 px-4 py-3 bg-white/90 text-gray-800 placeholder-gray-500 rounded-lg border-none outline-none focus:bg-white transition-colors duration-200 font-[funnel]"
              />
              <span className="absolute inset-y-1 rounded-md right-1.5 cursor-pointer bg-black flex items-center p-4">
                <ArrowRight size={20} strokeWidth={3} className="text-white" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 text-gray-800 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Brand Column */}
            <div className="space-y-3 md:space-y-4 col-span-2 lg:col-span-1 mb-6 sm:mb-6 lg:mb-0">
              <h3 className="text-2xl md:text-3xl font-bold font-[manrope] text-gray-900">
                Amy<span className="text-red-700">'s Store</span>
              </h3>
              <div className="space-y-1 md:space-y-2 font-medium font-[inter]">
                <p className="font-medium text-sm text-gray-600">Contact Us</p>
                <p className="text-black text-md">support@amyverse.in</p>
              </div>
            </div>

            {/* Categories Column */}
            <div className="space-y-3 md:space-y-4 sm:order-1 lg:order-2">
              <h4 className="text-base md:text-lg font-semibold text-gray-900 font-[inter]">
                Categories
              </h4>
              <div className="space-y-1 md:space-y-2">
                <Link
                  href="/shop"
                  className="block text-gray-600 hover:text-red-700 transition-colors w-fit duration-200 font-[inter] text-sm"
                >
                  Shop All
                </Link>
                <Link
                  href="/electronics"
                  className="block text-gray-600 hover:text-red-700 transition-colors w-fit duration-200 font-[inter] text-sm"
                >
                  Electronics
                </Link>
                <Link
                  href="/clothing"
                  className="block text-gray-600 hover:text-red-700 transition-colors w-fit duration-200 font-[inter] text-sm"
                >
                  Clothing
                </Link>
                <Link
                  href="/accessories"
                  className="block text-gray-600 hover:text-red-700 transition-colors w-fit duration-200 font-[inter] text-sm"
                >
                  Accessories
                </Link>
              </div>
            </div>

            {/* Brands Column */}
            <div className="space-y-3 md:space-y-4 sm:order-2 lg:order-4">
              <h4 className="text-base md:text-lg font-semibold text-gray-900 font-[inter]">
                Brands
              </h4>
              <div className="space-y-1 md:space-y-2">
                <Link
                  href="/collections/sony"
                  className="block text-gray-600 hover:text-red-700 transition-colors duration-200 font-[inter] text-sm"
                >
                  {SCATTERED_BRANDS.sony}
                </Link>
                <Link
                  href="/collections/samsung"
                  className="block text-gray-600 hover:text-red-700 transition-colors duration-200 font-[inter] text-sm"
                >
                  {SCATTERED_BRANDS.samsung}
                </Link>
                <Link
                  href="/collections/apple"
                  className="block text-gray-600 hover:text-red-700 transition-colors duration-200 font-[inter] text-sm"
                >
                  {SCATTERED_BRANDS.apple}
                </Link>
              </div>
            </div>

            {/* Navigate Column */}
            <div className="space-y-3 md:space-y-4 sm:order-3 lg:order-3">
              <h4 className="text-base md:text-lg font-semibold text-gray-900 font-[inter]">
                Help & Support
              </h4>
              <div className="space-y-1 md:space-y-2">
                <Link
                  href="/about"
                  className="block text-gray-600 hover:text-red-700 transition-colors duration-200 font-[inter] text-sm"
                >
                  About Us
                </Link>
                <Link
                  href="/shipping"
                  className="block text-gray-600 hover:text-red-700 transition-colors duration-200 font-[inter] text-sm"
                >
                  Shipping Info
                </Link>
                <Link
                  href="/payment-info"
                  className="block text-gray-600 hover:text-red-700 transition-colors duration-200 font-[inter] text-sm"
                >
                  Payment Policy
                </Link>
                <Link
                  href="/returns"
                  className="block text-gray-600 hover:text-red-700 transition-colors duration-200 font-[inter] text-sm"
                >
                  Returns & Refunds
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-200 mt-6 md:mt-8 pt-6 md:pt-8 flex flex-col space-y-4 md:space-y-0 md:flex-row justify-between items-center">
            <p className="text-gray-500 text-xs md:text-sm font-[inter] text-center md:text-left">
              © 2025 Amy's Store
            </p>
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <Link
                href="https://instagram.com/amysstore"
                target="_blank"
                className="text-gray-400 hover:text-red-700/55 transition-colors duration-200"
              >
                <FaInstagram size={18} />
              </Link>
              <Link
                href="https://twitter.com/amysstore"
                target="_blank"
                className="text-gray-400 hover:text-red-700/55 transition-colors duration-200"
              >
                <FaTwitter size={18} />
              </Link>
              <Link
                href="https://facebook.com/amysstore"
                target="_blank"
                className="text-gray-400 hover:text-red-700/55 transition-colors duration-200"
              >
                <FaReddit size={18} />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
