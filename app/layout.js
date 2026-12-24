import { Playfair_Display, DM_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL("https://www.solomonhomeservices.com"),
  title: {
    default: "Mark Solomon, REALTOR® | Longmont & Colorado Front Range Real Estate",
    template: "%s | Mark Solomon, REALTOR®",
  },
  description:
    "Mark Solomon is a Longmont REALTOR® with Real Broker, LLC and 20+ years of experience helping people sell their house or buy a home across the Colorado Front Range. Navy veteran and Parkes at Stonebridge resident.",
  openGraph: {
    title: "Mark Solomon, REALTOR® | Longmont & Colorado Front Range Real Estate",
    description:
      "Longmont REALTOR® with Real Broker, LLC and 20+ years of experience. Sell your house or buy a home across the Colorado Front Range.",
    url: "https://www.solomonhomeservices.com",
    siteName: "Solomon Home Services",
    type: "website",
    locale: "en_US",
    images: [{ url: "/mark-solomon-headshot-640.jpg", width: 640, height: 661, alt: "Mark Solomon, REALTOR®" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-stone-50 text-slate-800 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        
        {/* Vercel Analytics */}
        <Analytics />

        {/* GoHighLevel Chat Widget */}
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69ed3dc6cbb9f4525936f30f"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
