import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "GASLYGO — Gas. Delivered.",
  description:
    "Fast. Safe. Reliable LPG refills delivered to your door. Customers, riders, stations and admins on one intelligent platform.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`}>
      <body className="bg-[#071a0f] text-slate-900 antialiased">{children}</body>
    </html>
  );
}
