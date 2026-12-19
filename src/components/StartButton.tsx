"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/lib/constants";
import { useToMyselfStore } from "@/store/useToMyselfStore";

export function StartButton() {
  const router = useRouter();
  const packedAt = useToMyselfStore((state) => state.packedAt);
  const demoUnlocked = useToMyselfStore((state) => state.demoUnlocked);
  const reset = useToMyselfStore((state) => state.reset);

  // 포장해 둔 상자가 있으면 다시 쓰지 않고 상자로 보낸다
  if (packedAt && !demoUnlocked) {
    return (
      <Link href={ROUTES.tree} className="btn-primary">
        내 상자 보러 가기
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        // 데모로 열어본 상자는 비우고 새로 시작한다
        if (packedAt) reset();
        router.push(ROUTES.empty);
      }}
      className="btn-primary"
    >
      상자 포장 시작하기
    </button>
  );
}
