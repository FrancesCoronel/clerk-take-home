import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clerk App",
  description: "Made with love by Frances Coronel"
};

const satoshi = localFont({
  src: "../public/fonts/Satoshi/Satoshi-Bold.woff2",
  weight: "500",
  display: "swap",
  variable: "--font-satoshi"
});

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${satoshi.variable} font-sans`}>
      <body>{children}</body>
    </html>
  );
}
