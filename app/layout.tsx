import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lenco's Handyman & Home Repair — Elk Grove, CA",
  description:
    "Five-star handyman and home repair in Elk Grove, CA. Open seven days a week. Eleven five-star reviews and counting.",
  openGraph: {
    title: "Lenco's Handyman & Home Repair — Elk Grove, CA",
    description:
      "Elk Grove's quiet five-star handyman. Open seven days. (916) 668-9272.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
