"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const brands = [
  {
    id: 1,
    name: "Electronics",
    description: "Gadgets, Tech, Devices",
    image: "/brands/electronics.jpg",
    href: "/brands/electronics",
    color: "from-gray-900 to-black",
  },
  {
    id: 2,
    name: "Clothing",
    description: "Fashion, Clothing, Wear",
    image: "/brands/clothing.jpg",
    href: "/brands/clothing",
    color: "from-blue-800 to-blue-900",
  },
  {
    id: 3,
    name: "Accessories",
    description: "Bags, Watches, Essentials",
    image: "/brands/accessories.jpg",
    href: "/brands/accessories",
    color: "from-red-700 to-red-800",
  },
  {
    id: 4,
    name: "Designer Collab",
    description: "Limited Edition Pieces",
    image: "/brands/off-white-style.jpg",
    href: "/brands/designer-collab",
    color: "from-orange-600 to-orange-700",
  },
  {
    id: 5,
    name: "Basketball Collection",
    description: "Retro Style, High-Top, Classic",
    image: "/brands/jordan-style.jpg",
    href: "/brands/jordan-collection",
    color: "from-red-600 to-red-700",
  },
  {
    id: 6,
    name: "Comfort Series",
    description: "Boost Tech, Comfort, Casual",
    image: "/brands/yeezy-style.jpg",
    href: "/brands/boost-series",
    color: "from-amber-700 to-orange-800",
  },
];

export default function ShopByBrandSection() {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const displayBrands = isMobile && !showAll ? brands.slice(0, 4) : brands;

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[manrope] text-gray-900 mb-4">
            Shop by Collection
          </h2>
          <p className="text-gray-600 font-[inter] text-lg max-w-2xl mx-auto">
            Explore our curated collections of quality products from top brands
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mb-8">
          {displayBrands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${brand.color}`}
                >
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold font-[manrope] text-lg mb-2 group-hover:scale-105 transition-transform duration-300">
                    {brand.name}
                  </h3>
                  <p className="text-white/90 font-[inter] text-sm mb-4">
                    {brand.description}
                  </p>
                  <div className="flex items-center text-white group-hover:translate-x-2 transition-transform duration-300">
                    <span className="font-[inter] text-sm font-semibold">
                      Shop Now
                    </span>
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View More Button */}
        {isMobile && !showAll && (
          <div className="text-center">
            <button
              onClick={() => setShowAll(true)}
              className="bg-black hover:bg-gray-900 text-white font-semibold font-[inter] px-8 py-3 rounded-full transition-all duration-200 hover:scale-105"
            >
              View More Brands
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
