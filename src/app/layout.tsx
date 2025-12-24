import Footer from "@/components/Footer";
import Header from "@/components/Header";
import CartDrawer from "@/components/ui/drawer";
import { CartProvider } from "@/contexts/CartContext";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata = {
  title: "Amy's Store",
  description: "Quality products at the best prices",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontVariables} antialiased`}>
        <CartProvider>
          {/* Fixed Header */}
          <div className="h-[4.5rem] bg-white">
            <Header />{" "}
          </div>
          {/* <div className="w-full bg-black text-center py-2 text-md font-medium text-white">
            🚧 This website is in development. Please ignore any irrelevant or
            inaccurate content displayed.
          </div> */}
          {/* Main Content with Header Spacing */}
          <main>{children}</main>
          <Footer />

          {/* Cart Drawer */}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
