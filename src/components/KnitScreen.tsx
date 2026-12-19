import type { ReactNode } from "react";
import { SideScenery } from "@/components/SideScenery";
import { Snowfall } from "@/components/Snowfall";

/** 홈 · 트리 아래 · 개봉 · 공유 화면의 니트 배경 */
export function KnitScreen({ children }: { children: ReactNode }) {
  return (
    <div className="bg-knit-page min-h-dvh overflow-x-clip">
      <SideScenery />
      <Snowfall />
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col">
        {children}
      </div>
    </div>
  );
}
