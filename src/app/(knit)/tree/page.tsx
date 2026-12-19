"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { Dday } from "@/components/Dday";
import { GiftBox } from "@/components/GiftBox";
import { LockIcon } from "@/components/icons";
import { SkipToChristmas } from "@/components/SkipToChristmas";
import { ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { canOpenBox, useToMyselfStore } from "@/store/useToMyselfStore";

export default function TreePage() {
  const packedAt = useToMyselfStore((state) => state.packedAt);
  const wrapColor = useToMyselfStore((state) => state.wrapColor);
  const canOpen = useToMyselfStore((state) => canOpenBox(state, getToday()));

  if (!packedAt) redirect(ROUTES.home);

  return (
    <main className="flex flex-1 flex-col items-center px-[22px] pb-[30px] pt-11">
      <Link href={ROUTES.home} className="chip">
        TO. MYSELF
      </Link>
      <h1 className="tag mt-5 text-center font-title text-[26px] leading-[1.3]">
        포장 완료!
        <br />
        트리 아래에 두었어요
      </h1>

      <div className="relative mt-5 h-[370px] w-[300px]">
        <Tree />
        <div className="bob absolute bottom-0 left-[62px]">
          <GiftBox color={wrapColor} scale={0.8} />
        </div>
      </div>

      <div className="relative mt-6 flex items-center gap-2 rounded-[20px] bg-snow px-[18px] py-3 shadow-[var(--drop)]">
        <LockIcon />
        <span className="text-[15px]">상자 안은 비밀이에요</span>
        <span className="rounded-full bg-butter px-3 py-1 font-title text-berry">
          <Dday />
        </span>
      </div>

      <div className="min-h-7 flex-1" />

      <div className="flex w-full flex-col gap-3">
        {canOpen ? (
          <Link href={ROUTES.open} className="btn-primary">
            선물 열어보기
          </Link>
        ) : (
          <>
            <button
              type="button"
              disabled
              className="h-14 rounded-full bg-cream font-title text-lg text-cocoa-soft"
            >
              12월 25일에 열 수 있어요
            </button>
            <SkipToChristmas />
          </>
        )}
      </div>
    </main>
  );
}

const ORNAMENTS = [
  { left: 120, top: 58, color: "bg-strawberry" },
  { left: 176, top: 104, color: "bg-butter" },
  { left: 88, top: 176,color: "bg-gold-light" },
  { left: 204, top: 168, color: "bg-strawberry" },
];

function Tree() {
  return (
    <div aria-hidden="true">
      <div className="absolute left-[138px] top-[200px] h-10 w-6 rounded-lg bg-gold-dark" />
      <div className="sticker absolute left-[42px] top-[120px] h-[100px] w-[216px] rounded-full bg-evergreen" />
      <div className="sticker absolute left-[70px] top-[70px] h-[88px] w-[160px] rounded-full bg-evergreen" />
      <div className="sticker absolute left-[98px] top-[26px] h-[74px] w-[104px] rounded-full bg-evergreen-light" />
      <svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="var(--butter)"
        stroke="var(--snow)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        className="absolute left-[128px] top-0"
      >
        <path d="M12 2.8l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z" />
      </svg>
      {ORNAMENTS.map(({ left, top, color }) => (
        <span
          key={left}
          className={`absolute size-3 rounded-full ${color}`}
          style={{ left, top }}
        />
      ))}
    </div>
  );
}
