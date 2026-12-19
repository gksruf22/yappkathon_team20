"use client";

import { useRouter } from "next/navigation";
import { ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { useToMyselfStore } from "@/store/useToMyselfStore";

export function DemoControls() {
  const router = useRouter();
  const skipToChristmas = useToMyselfStore((state) => state.skipToChristmas);
  const reset = useToMyselfStore((state) => state.reset);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          skipToChristmas(getToday());
          router.push(ROUTES.tree);
        }}
        className="rounded-full border border-line py-4 font-semibold"
      >
        12/25로 건너뛰기 (데모)
      </button>
      <button
        type="button"
        onClick={reset}
        className="py-2 text-sm text-muted underline underline-offset-4"
      >
        데모 기록 비우기
      </button>
    </>
  );
}
