import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CloudSync } from "@/components/CloudSync";
import { SoundToggle } from "@/components/SoundToggle";
import "./globals.css";

// 한글 픽셀 폰트 갈무리 11 (OFL)
const body = localFont({ src: "./fonts/Galmuri11.woff2", variable: "--font-gm" });
const display = localFont({ src: "./fonts/Galmuri11-Bold.woff2", variable: "--font-gm-bold" });

export const metadata: Metadata = {
  title: "TO. MYSELF",
  description:
    "이번 크리스마스 선물은 나한테 받기로 했다. 올해 끝내지 못한 일들을 정리해 상자에 포장하고, 크리스마스에 열어봐요.",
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
