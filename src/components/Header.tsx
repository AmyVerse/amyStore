"use client";
import { useCart } from "@/contexts/CartContext";
import { useSession } from "@/lib/auth-client";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import NavigationMenu from "./NavigationMenu";

export default function Header() {
  const { data: session } = useSession();
  const { toggleCart, items } = useCart();
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Track if we're at the top
      setIsAtTop(scrollY < 50);

      if (scrollY < 100) {
        // Always show when at the top
        setShowHeader(true);
      } else {
        // Show if scrolling up, hide if scrolling down
        setShowHeader(scrollY < lastScrollY);
      }

      setLastScrollY(scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      // Don't close if clicking on the search button or search container
      if (searchRef.current && !searchRef.current.contains(target)) {
        // Also check if the click was on the search button itself
        const searchButton = target.closest("button[data-search-toggle]");
        if (!searchButton) {
          setShowSearch(false);
        }
      }
    };

    if (showSearch) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSearch]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        const hamburgerButton = target.closest("button[data-mobile-toggle]");
        if (!hamburgerButton) {
          setShowMobileMenu(false);
        }
      }
    };

    if (showMobileMenu) {
      document.addEventListener("mousedown", handleClickOutside);
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [showMobileMenu]);

  const handleSearchToggle = () => {
    setShowSearch((prev) => !prev);
  };

  const handleMobileMenuToggle = () => {
    setShowMobileMenu((prev) => !prev);
  };

  return (
    <>
      <header
        className={`fixed left-1/2 transform -translate-x-1/2 top-2 rounded-xl bg-white w-[92%] md:w-[90%] z-50 
        transition-all duration-300 px-1 md:px-6.5 py-2.5 ${
          showHeader ? "translate-y-0" : "-translate-y-[200%]"
        } ${isAtTop ? "" : "outline-gray-200 outline-1 shadow-lg"}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {/* Mobile hamburger menu - left side */}
            <button
              onClick={handleMobileMenuToggle}
              data-mobile-toggle
              className="md:hidden p-2 text-black hover:bg-[#ededed] cursor-pointer rounded-md transition-all duration-200 mr-2"
            >
              <div className="w-6 h-5 flex flex-col justify-center items-center relative">
                <motion.span
                  className="absolute block h-[0.115rem] w-4.5 bg-black rounded-sm"
                  initial={false}
                  animate={
                    showMobileMenu ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }
                  }
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
                <motion.span
                  className="absolute block h-[0.115rem] w-4.5 bg-black rounded-sm"
                  initial={false}
                  animate={showMobileMenu ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
                <motion.span
                  className="absolute block h-[0.115rem] w-4.5 bg-black rounded-sm"
                  initial={false}
                  animate={
                    showMobileMenu ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }
                  }
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
              </div>
            </button>
            <Link
              href="/"
              className="hover:opacity-80 transition-opacity duration-200"
            >
              <h1 className="text-2xl font-semibold font-[manrope] text-gray-900">
                Amy<span className="text-red-700">'s Store</span>
              </h1>
            </Link>
          </div>
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu />
          </div>

          <div className="flex items-center">
            <button
              onClick={handleSearchToggle}
              data-search-toggle
              className="p-2 text-black hover:bg-[#ededed] cursor-pointer rounded-md transition-all duration-200"
            >
              <Search size={20} strokeWidth={1} />
            </button>
            <a
              href={session ? "/my-account" : "/login"}
              className="p-2 text-black hover:bg-[#ededed] cursor-pointer rounded-md transition-all duration-200"
            >
              <User size={20} strokeWidth={1} />
            </a>
            <button
              onClick={toggleCart}
              className="relative p-2 text-black hover:bg-[#ededed] cursor-pointer rounded-md transition-all duration-200"
            >
              <ShoppingBag size={20} strokeWidth={1} />
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-700 text-white text-xs rounded-full h-4.5 w-4.5 flex items-center justify-center">
                  {items.reduce(
                    (sum, it) =>
                      sum +
                      (typeof (it as any).quantity === "number"
                        ? (it as any).quantity
                        : 1),
                    0
                  )}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Search Tile */}
      <AnimatePresence mode="wait">
        {showSearch && (
          <motion.div
            key="search-tile"
            ref={searchRef}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`fixed left-1/2 transform font-[manrope] -translate-x-1/2 top-16 mt-3 rounded-xl bg-white w-[90%] z-40 
            px-6 py-4 shadow-lg`}
          >
            <div className="flex items-center space-x-4">
              <Search
                size={18}
                strokeWidth={1}
                className="text-gray-400 hidden"
              />
              <input
                type="text"
                placeholder="Search products, categories, brands..."
                className="flex-1 text-gray-700 placeholder-gray-400 font-semibold bg-transparent border-none outline-none sm:text-lg"
                autoFocus
              />
              <button
                onClick={() => setShowSearch(false)}
                className="p-1 text-gray-400 cursor-pointer hover:text-gray-600 transition-colors duration-200"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence mode="wait">
        {showMobileMenu && (
          <motion.div
            key="mobile-menu"
            ref={mobileMenuRef}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`fixed left-1/2 transform -translate-x-1/2 top-16 mt-3 rounded-xl bg-white w-[90%] z-40 
            px-6 py-6 outline-gray-200 outline-1 shadow-lg md:hidden`}
          >
            <nav className="flex flex-col space-y-4">
              <Link
                href="/shop"
                className="text-black font-[inter] text-base hover:bg-[#ededed] p-3 rounded-xl transition-all duration-200 font-medium"
                onClick={() => setShowMobileMenu(false)}
              >
                Shop All
              </Link>
              <Link
                href="/electronics"
                className="text-black font-[inter] text-base hover:bg-[#ededed] p-3 rounded-xl transition-all duration-200 font-medium"
                onClick={() => setShowMobileMenu(false)}
              >
                Electronics
              </Link>
              <Link
                href="/clothing"
                className="text-black font-[inter] text-base hover:bg-[#ededed] p-3 rounded-xl transition-all duration-200 font-medium"
                onClick={() => setShowMobileMenu(false)}
              >
                Clothing
              </Link>
              <Link
                href="/accessories"
                className="text-black font-[inter] text-base hover:bg-[#ededed] p-3 rounded-xl transition-all duration-200 font-medium"
                onClick={() => setShowMobileMenu(false)}
              >
                Accessories
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
