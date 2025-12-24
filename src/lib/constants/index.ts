// Navigation items used in both header and footer
export const NAVIGATION_ITEMS = [
  { label: "Shop All", href: "/shop" },
  { label: "Electronics", href: "/electronics" },
  { label: "Clothing", href: "/clothing" },
  { label: "Accessories", href: "/accessories" },
];

// Brand information
export const BRAND_INFO = {
  name: "Amy's Store",
  tagline: "Quality Products, Best Prices",
  contact: {
    address: "India",
  },
};

export const SCATTERED_BRANDS = {
  sony: "So ny",
  samsung: "Sam sung",
  apple: "App le",
  dell: "De ll",
  hp: "H P",
  canon: "Can on",
  nikon: "Ni kon",
  adidas: "Ad idas",
  tommy: "Tom my",
  puma: "Pu ma",
};

// Footer links
export const FOOTER_LINKS = {
  categories: NAVIGATION_ITEMS,
  navigate: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Shipping Info", href: "/shipping" },
    { label: "Returns", href: "/returns" },
  ],
  brands: [
    { label: "So ny", href: "/collections/sony" },
    { label: "Sam sung", href: "/collections/samsung" },
    { label: "App le", href: "/collections/apple" },
    { label: "De ll", href: "/collections/dell" },
    { label: "Ad idas", href: "/collections/adidas" },
    { label: "Can on", href: "/collections/canon" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Return Policy", href: "/returns" },
    { label: "Shipping Policy", href: "/shipping" },
  ],
};
