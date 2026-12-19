import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TO. MYSELF",
  description:
    "올해를 완성하지 못했어도, 나에게 선물할 자격은 충분하니까. 크리스마스에 나에게 도착하는 선물과 편지.",
};

export const viewport: Viewport = {
  themeColor: "#fbf6ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full">
        <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 py-8">
          {children}
        </div>
      </body>
    </html>
  );
}
