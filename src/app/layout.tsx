// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "OnChain Olympics - 글로벌 실시간 경쟁 플랫폼",
  description:
    "매 60초마다 새로운 경쟁이 시작되는 블록체인 기반 글로벌 경쟁 플랫폼",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-charcoal">{children}</body>
    </html>
  );
}
