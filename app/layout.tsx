import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stackstore for Shopify — Build Custom Shopify Storefronts Without Code",
  description:
    "Design your storefront in a visual studio, connect your Shopify catalog, and launch sub-second, custom-branded pages on your own subdomain.",
  keywords: [
    "Stackstore",
    "Shopify storefront builder",
    "headless Shopify",
    "custom Shopify storefronts",
    "visual storefront builder",
    "fast Shopify pages",
  ],
  openGraph: {
    title: "Stackstore for Shopify — Build Custom Shopify Storefronts Without Code",
    description:
      "Design your storefront in a visual studio, connect your Shopify catalog, and launch sub-second, custom-branded pages on your own subdomain.",
    type: "website",
    siteName: "Stackstore",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stackstore for Shopify — Custom Storefronts at Edge Speed",
    description:
      "Build custom Shopify storefronts—without touching theme code. Launch sub-second, custom-branded pages on your own subdomain.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-50 selection:text-emerald-600">
        {children}
      </body>
    </html>
  );
}
