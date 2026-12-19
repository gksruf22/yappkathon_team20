import type { ReactNode } from "react";
import { ClientOnly } from "@/components/ClientOnly";
import { SideScenery } from "@/components/SideScenery";
import { UnpackedOnly } from "./UnpackedOnly";

/** 비우기 · 정하기 · 포장하기 (밤하늘 위에 바로) */
export default function InputLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-knit-page min-h-dvh">
      <SideScenery />
      <main id="main" className="knit-flat relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col gap-6 px-5 pb-9 pt-6">
        <ClientOnly>
          <UnpackedOnly>{children}</UnpackedOnly>
        </ClientOnly>
      </main>
    </div>
  );
}
