import type { Viewport } from "next";
import type { ReactNode } from "react";
import { ClientOnly } from "@/components/ClientOnly";
import { UnpackedOnly } from "./UnpackedOnly";

export const viewport: Viewport = {
  themeColor: "#C8352F",
};

/** 비우기 · 정하기 · 포장하기 (오트밀) */
export default function InputLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-knit-page min-h-dvh">
      <main id="main" className="knit-flat mx-auto flex min-h-dvh w-full max-w-[430px] flex-col gap-6 px-5 pb-9 pt-6">
        <ClientOnly>
          <UnpackedOnly>{children}</UnpackedOnly>
        </ClientOnly>
      </main>
    </div>
  );
}
