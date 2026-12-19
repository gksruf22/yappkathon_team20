"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import type { CSSProperties } from "react";
import { GiftBox } from "@/components/GiftBox";
import {
  BoxIcon,
  DownloadIcon,
  MailIcon,
  SproutIcon,
} from "@/components/icons";
import { ROUTES } from "@/lib/constants";
import { formatMonthDay, getToday } from "@/lib/date";
import { canOpenBox, useToMyselfStore } from "@/store/useToMyselfStore";
import { SnowOnce } from "./SnowOnce";

/** 상자가 열린 뒤(1.3s)부터 0.15s 간격으로 등장 */
const popAt = (order: number): CSSProperties => ({
  animationDelay: `${1.3 + order * 0.15}s`,
});

export default function OpenPage() {
  const { items, ribbon, wrapColor, letter, packedAt } = useToMyselfStore();
  const canOpen = useToMyselfStore((state) => canOpenBox(state, getToday()));

  if (!canOpen || !packedAt) redirect(ROUTES.tree);

  const continued = items.filter((item) => item.decision === "CONTINUE");
  const kept = items.filter((item) => item.decision === "KEEP");
  const letGoCount = items.filter((i) => i.decision === "LET_GO").length;

  return (
    <main className="flex flex-1 flex-col items-center gap-6 px-[22px] pb-9 pt-11">
      <div className="relative">
        <h1 className="tag text-center font-title text-[24px] leading-[1.35]">
          메리 크리스마스!
          <br />
          나에게서 선물이 왔어요
        </h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/santa.webp"
          alt=""
          aria-hidden="true"
          className="sticker-img absolute -right-12 -top-5 w-[58px] rotate-12"
        />
      </div>

      {/* 뚜껑이 위로 열릴 자리 */}
      <div className="mt-10">
        <GiftBox color={wrapColor} opening />
      </div>

      <div className="pop" style={popAt(0)}>
        <p className="sticker -rotate-2 rounded-full bg-butter px-5 py-2.5 text-center font-title text-lg text-berry">
          {ribbon}
        </p>
      </div>

      {letter.trim() && (
        <div className="pop w-full" style={popAt(1)}>
          <section
            className="tag flex flex-col gap-3"
            style={{ transform: "rotate(-1deg)" }}
          >
            <h2 className="flex items-center gap-2 font-title text-[19px]">
              <span className="text-berry">
                <MailIcon />
              </span>
              올해의 나에게
            </h2>
            <p className="whitespace-pre-line leading-[1.7]">{letter}</p>
            <span className="self-end text-sm text-cocoa-soft">
              {formatMonthDay(packedAt)}의 내가
            </span>
          </section>
        </div>
      )}

      {continued.length > 0 && (
        <section className="pop flex w-full flex-col gap-3" style={popAt(2)}>
          <h2 className="chip self-start">내년의 나에게 건네는 시작</h2>
          {continued.map((item) => (
            <div
              key={item.id}
              className="sticker flex items-center gap-3 rounded-[22px] bg-evergreen px-[18px] py-4 text-snow"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-snow text-evergreen">
                <SproutIcon />
              </span>
              {item.firstStep?.trim() ? (
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13px] text-cream">{item.title}</span>
                  <span>{item.firstStep}</span>
                </div>
              ) : (
                <span>{item.title}</span>
              )}
            </div>
          ))}
        </section>
      )}

      {kept.length > 0 && (
        <section className="pop flex w-full flex-col gap-3" style={popAt(3)}>
          <h2 className="chip self-start">아직 네 것, 언젠가 다시 꺼내 봐</h2>
          {kept.map((item) => (
            <div
              key={item.id}
              className="sticker flex items-center gap-3 rounded-[22px] bg-gold-light px-[18px] py-4"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-snow text-gold-dark">
                <BoxIcon />
              </span>
              {item.title}
            </div>
          ))}
        </section>
      )}

      {letGoCount > 0 && (
        <div className="pop w-full" style={popAt(4)}>
          <div className="flex flex-col items-center gap-1.5 rounded-[28px] border-2 border-cream-stitch bg-snow px-5 py-6 text-center shadow-[var(--drop)]">
            <p className="font-title text-[21px]">
              그리고 {letGoCount}개는 두고 왔어
            </p>
            <p className="text-sm text-cocoa-soft">
              내려놓은 건 상자에 넣지 않았어요
            </p>
            <SnowOnce />
          </div>
        </div>
      )}

      <div className="pop mt-auto w-full pt-2" style={popAt(5)}>
        <Link href={ROUTES.share} className="btn-primary">
          <DownloadIcon />
          선물 카드 저장하기
        </Link>
      </div>
    </main>
  );
}
