import type { ReactNode } from "react";
import { ClientOnly } from "@/components/ClientOnly";
import { KnitScreen } from "@/components/KnitScreen";

/** 트리 아래 · 개봉 · 공유 */
export default function KnitLayout({ children }: { children: ReactNode }) {
  return (
    <KnitScreen>
      <ClientOnly>{children}</ClientOnly>
    </KnitScreen>
  );
}
