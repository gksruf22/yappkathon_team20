"use client";

import type { Ref } from "react";
import { GiftBox } from "@/components/GiftBox";
import { HASHTAG, OPEN_DATE } from "@/lib/constants";
import { getFirstSentence } from "@/lib/letter";
import { useToMyselfStore } from "@/store/useToMyselfStore";

const FLAKES = [
  { left: 30, top: 118, size: 26 },
  { left: 292, top: 78, size: 34 },
  { left: 312, top: 236, size: 22 },
  { left: 18, top: 250, size: 30 },
];

/** PNG로 저장되는 360×640 카드. 끝내지 못한 일의 목록은 절대 넣지 않는다. */
export function ShareCard({ ref }: { ref: Ref<HTMLDivElement> }) {
  const { items, ribbon, wrapColor, letter } = useToMyselfStore();
  const letGoCount = items.filter((i) => i.decision === "LET_GO").length;
  const firstSentence = getFirstSentence(letter);

  return (
    <div
      ref={ref}
      className="bg-knit relative flex h-[640px] w-[360px] flex-col items-center overflow-hidden px-6 pb-6 pt-9"
    >
      <div aria-hidden="true">
        {FLAKES.map(({ left, top, size }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={left}
            src="/img/snowflake.webp"
            alt=""
            className="absolute"
            style={{ left, top, width: size }}
          />
        ))}
      </div>

      {/* nowrap: PNG로 그릴 때 글자 폭이 미세하게 달라져 줄이 바뀌는 것을 막는다 */}
      <span className="chip whitespace-nowrap">
        {OPEN_DATE.replaceAll("-", ".")} · 나에게서 도착
      </span>

      <div className="mt-5">
        <GiftBox color={wrapColor} scale={0.68} />
      </div>

      <div
        className="tag mt-6 flex w-full flex-col items-center gap-2 text-center"
        style={{ transform: "rotate(-1deg)" }}
      >
        <p className="text-sm text-cocoa-soft">올해 나에게 준 선물</p>
        <p className="text-balance font-title text-[28px] leading-[1.3]">
          {ribbon}
        </p>
        {firstSentence && (
          <p className="line-clamp-3 text-balance text-[15px] leading-[1.6]">
            “{firstSentence}”
          </p>
        )}
      </div>

      {letGoCount > 0 && (
        <p className="mt-4 whitespace-nowrap rounded-full bg-cream px-4 py-1.5 font-title text-[15px] text-cocoa">
          올해 {letGoCount}개는 내려놓고 왔다
        </p>
      )}

      <div className="mt-auto flex w-full items-center justify-between rounded-full bg-evergreen px-4 py-2 text-snow">
        <span className="font-title">TO. MYSELF</span>
        <span className="text-sm">{HASHTAG}</span>
      </div>
    </div>
  );
}
