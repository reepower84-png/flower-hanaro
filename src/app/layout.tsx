import type { Metadata, Viewport } from "next";
import { Gothic_A1, Nanum_Myeongjo } from "next/font/google";
import "./globals.css";
import { SITE } from "@/site.config";

const sans = Gothic_A1({
  weight: ["400", "600", "800"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-sans",
});

/* 리본 글씨 전용 */
const ribbon = Nanum_Myeongjo({
  weight: ["800"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-ribbon",
});

export const metadata: Metadata = {
  title: `${SITE.name} | 화환·꽃다발·화분 전국 당일배송`,
  description: `받는 자리와 예산만 고르면 어울리는 꽃을 찾아드립니다. 축하화환, 근조화환, 꽃다발, 꽃바구니, 화분, 난 전국 당일배송. ${SITE.name} 전화 주문 ${SITE.phone}`,
};

export const viewport: Viewport = { themeColor: "#294719" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${sans.variable} ${ribbon.variable}`}>
      <body>{children}</body>
    </html>
  );
}
