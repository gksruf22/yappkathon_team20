import type { Viewport } from "next";
import type { ReactNode } from "react";
import { ClientOnly } from "@/components/ClientOnly";
import { UnpackedOnly } from "./UnpackedOnly";

export const viewport: Viewport = {
  themeColor: "#F7F0E1",
};

/** 비우기 · 정하기 · 포장하기 (오트밀) */
export default function InputLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-oatmeal min-h-dvh">
      <main className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col gap-[22px] px-5 pb-9 pt-10">
        <ClientOnly>
          <UnpackedOnly>{children}</UnpackedOnly>
        </ClientOnly>
      </main>
    </div>
  );
}
