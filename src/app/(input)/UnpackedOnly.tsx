"use client";

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { ROUTES } from "@/lib/constants";
import { useToMyselfStore } from "@/store/useToMyselfStore";

/** 포장한 뒤에는 상자 안을 다시 볼 수 없다. 포장을 마치는 순간의 이동도 여기서 일어난다. */
export function UnpackedOnly({ children }: { children: ReactNode }) {
  const packedAt = useToMyselfStore((state) => state.packedAt);
  if (packedAt) redirect(ROUTES.tree);
  return children;
}
