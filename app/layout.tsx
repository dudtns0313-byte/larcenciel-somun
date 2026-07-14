import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "라르크앙씨엘 소문설계 1~4주차",
  description:
    "작품보다 관계, 상품보다 기억. 라르크앙씨엘의 소문설계 1~4주차 과제 모음입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
