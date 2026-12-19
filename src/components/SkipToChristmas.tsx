"use client";

import { useRouter } from "next/navigation";
import { DEMO_MODE, ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { useToMyselfStore } from "@/store/useToMyselfStore";

export function SkipToChristmas() {
  const router = useRouter();
  const skipToChristmas = useToMyselfStore((state) => state.skipToChristmas);

  if (!DEMO_MODE) return null;

  return (
    <button
      type="button"
      onClick={() => {
        skipToChristmas(getToday());
        router.push(ROUTES.open);
      }}
      className="link-on-knit self-center"
    >
      12/25로 건너뛰기 (데모)
    </button>
  );
}
