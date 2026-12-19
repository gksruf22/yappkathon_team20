"use client";

import type { ReactNode } from "react";
import { TreeHome } from "@/components/TreeHome";
import { useToMyselfStore } from "@/store/useToMyselfStore";

/** 홈: 상자를 포장했으면 내 트리, 아니면 소개 화면 */
export function HomeSwitch({ children }: { children: ReactNode }) {
  const packedAt = useToMyselfStore((state) => state.packedAt);
  return packedAt ? <TreeHome /> : children;
}
