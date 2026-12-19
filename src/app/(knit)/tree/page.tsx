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

      <div className="relative mt-5 h-[370px] w-[340px]">
        <Tree />
        <div className="bob absolute bottom-0 left-[82px]">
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

function Tree() {
  return (
    <div aria-hidden="true">
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src="/img/tree.webp"
        alt=""
        className="sticker-img absolute left-1/2 top-0 h-[370px] -translate-x-1/2"
      />
      <img
        src="/img/reindeer.webp"
        alt=""
        className="sticker-img absolute bottom-1 left-0 w-[74px] -rotate-6"
      />
      <img
        src="/img/gingerbread.webp"
        alt=""
        className="sticker-img absolute bottom-1 right-0 w-[72px] rotate-6"
      />
      {/* eslint-enable @next/next/no-img-element */}
    </div>
  );
}
