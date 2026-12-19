import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CloudSync } from "@/components/CloudSync";
import { SoundToggle } from "@/components/SoundToggle";
import "./globals.css";

// 한글 픽셀 폰트 갈무리 11 (OFL)
const body = localFont({ src: "./fonts/Galmuri11.woff2", variable: "--font-gm" });
const display = localFont({ src: "./fonts/Galmuri11-Bold.woff2", variable: "--font-gm-bold" });

const description =
  "다들 선물을 주고받는 크리스마스, 올해 못 끝낸 목표를 상자에 담아 나에게 줘요. 이어갈 용기도, 내려놓을 용기도 선물이에요.";

export const metadata: Metadata = {
  title: "TO. MYSELF",
  description,
  openGraph: { title: "TO. MYSELF — 이번 크리스마스 선물은 나한테", description, type: "website", locale: "ko_KR" },
  twitter: { card: "summary", title: "TO. MYSELF", description },
};

export const viewport: Viewport = {
  themeColor: "#141738",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${display.variable} ${body.variable}`}
    >
      <body className="relative">
        <a href="#main" className="skip-link">
          본문으로 건너뛰기
        </a>
        {children}
        <SoundToggle />
        <CloudSync />
      </body>
    </html>
  );
}
