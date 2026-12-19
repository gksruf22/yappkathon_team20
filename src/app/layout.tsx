import type { Metadata, Viewport } from "next";
import { Gowun_Dodum, Jua } from "next/font/google";
import { SoundToggle } from "@/components/SoundToggle";
import "./globals.css";

const jua = Jua({ weight: "400", subsets: ["latin"], variable: "--font-jua" });
const gowunDodum = Gowun_Dodum({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-gowun",
});

export const metadata: Metadata = {
  title: "TO. MYSELF",
  description:
    "이번 크리스마스 선물은 나한테 받기로 했다. 올해 끝내지 못한 일들을 정리해 상자에 포장하고, 크리스마스에 열어봐요.",
};

export const viewport: Viewport = {
  themeColor: "#C8352F",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${jua.variable} ${gowunDodum.variable} antialiased`}
    >
      <body className="relative">
        {children}
        <SoundToggle />
      </body>
    </html>
  );
}
