import React, { Suspense } from "react";
import { Lato, Geist, Red_Hat_Display,comic } from "next/font/google";
import "./globals.css";
import ModeToggle from "@/components/ModeToggle";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollToTopButton from "@/components/ScrollToTopButton";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});
const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

export const metadata = {
  title: "Fast Fashion Delivery | Affordable Outfits Delivered in 30 Minutes",
  description:
    "Zuget delivers trendy mens, womens, and kids fashion in just minutes. Shop instant outfits, daily new arrivals, affordable styles, and fast delivery across your city.",
  metadataBase: new URL("https://www.zuget.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/android-icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon-57x57.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} antialiased`}>
        <Suspense fallback={<div className="min-h-screen" />}>
          <SmoothScroll>
            {children}
            <ScrollToTopButton />
            <ModeToggle/>
          </SmoothScroll>
        </Suspense>
      </body>
    </html>
  );
}
