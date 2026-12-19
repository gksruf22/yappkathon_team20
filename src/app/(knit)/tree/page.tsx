"use client";

import { redirect } from "next/navigation";
import { TreeHome } from "@/components/TreeHome";
import { ROUTES } from "@/lib/constants";
import { useToMyselfStore } from "@/store/useToMyselfStore";

/** 포장한 뒤의 홈과 같은 화면. 포장 전이면 홈으로 보낸다. */
export default function TreePage() {
  const packedAt = useToMyselfStore((state) => state.packedAt);
  if (!packedAt) redirect(ROUTES.home);
  return <TreeHome />;
}
