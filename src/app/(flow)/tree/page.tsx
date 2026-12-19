"use client";

import Link from "next/link";
import { StepPage } from "@/components/StepPage";
import { ROUTES, WRAP_COLORS } from "@/lib/constants";
import { daysUntil, formatDday, getChristmas, getToday } from "@/lib/date";
import { canOpenGift, useToMyselfStore } from "@/store/useToMyselfStore";

export default function TreePage() {
  const gift = useToMyselfStore((state) => state.gift);
  const placedAt = useToMyselfStore((state) => state.placedAt);
  const placeGift = useToMyselfStore((state) => state.placeGift);
  const today = getToday();
  const canOpen = useToMyselfStore((state) => canOpenGift(state, today));
  const dday = daysUntil(getChristmas(placedAt ?? today), today);

  return (
    <StepPage
      title="트리 아래"
      description="선물은 크리스마스까지 여기에서 기다려요."
      prev={{ href: ROUTES.letter, label: "이전" }}
      next={canOpen ? { href: ROUTES.open, label: "선물 열기" } : undefined}
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        {gift ? (
          <>
            {/* TODO: 트리와 포장된 선물 그래픽 */}
            <div
              role="img"
              aria-label={`${WRAP_COLORS[gift.wrapColor].label} 색으로 포장한 선물`}
              className="size-32 rounded-2xl"
              style={{ backgroundColor: WRAP_COLORS[gift.wrapColor].hex }}
            />
            {placedAt ? (
              <p className="text-xl font-bold">
                {canOpen ? "이제 열어볼 수 있어요" : formatDday(dday)}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => placeGift(today)}
                className="rounded-full bg-forest px-8 py-4 font-semibold text-white"
              >
                트리 아래에 놓아두기
              </button>
            )}
          </>
        ) : (
          <Link href={ROUTES.gift} className="underline underline-offset-4">
            먼저 나에게 줄 선물을 골라주세요
          </Link>
        )}
      </div>
    </StepPage>
  );
}
