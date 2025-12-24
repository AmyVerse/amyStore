import { Inter, Manrope, Poppins } from "next/font/google";
import localFont from "next/font/local";

// Local font configuration
export const funnel = localFont({
  src: "../../public/font/FunnelSans[wght].woff2",
  variable: "--font-funnel",
  weight: "300 800",
  display: "swap",
});

// Google Fonts configuration
export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  style: ["normal"],
});

export const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Combined font variables for className
export const fontVariables = `${funnel.variable} ${poppins.variable} ${inter.variable} ${manrope.variable}`;

// Font class names for reference
export const fontClasses = {
  funnel: "font-funnel",
  manrope: "font-manrope",
  poppins: "font-poppins",
  inter: "font-inter",
};
