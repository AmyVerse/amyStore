import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_CASHFREE_ENVIRONMENT:
      process.env.NEXT_PUBLIC_CASHFREE_ENVIRONMENT,
  },
  // Security headers for brand protection and anti-crawling
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://sdk.cashfree.com https://sandbox.cashfree.com;",
          },
          {
            key: "X-Robots-Tag",
            value: "index, follow, noarchive, nosnippet, notranslate, noimageindex",
          },
          {
            key: "X-Content-Type-Options", 
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Brand-Protection",
            value: "active",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },

      {
        source: "/collections/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet, notranslate, noimageindex",
          },
          {
            key: "Cache-Control",
            value: "private, no-cache, no-store, must-revalidate",
          },
        ],
      },
      
      {
        source: "/(src|components|lib|types)/:path*",
        headers: [
          {
            key: "X-Robots-Tag", 
            value: "noindex, nofollow, noarchive, nosnippet",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff", 
          },
        ],
      },
    ];
  },
};

export default nextConfig;
