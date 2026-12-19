"use client";

import Link from "next/link";
import { useEffect, type CSSProperties } from "react";
import {
  BoxIcon,
  DownloadIcon,
  MailIcon,
  SproutIcon,
} from "@/components/icons";
import { PixelSprite } from "@/components/PixelSprite";
import { openGiftRemote } from "@/lib/cloud";
import { ROUTES } from "@/lib/constants";
import { formatMonthDay } from "@/lib/date";
import { BOX_PALETTES, box as boxSprite } from "@/lib/pixelart";
import { useToMyselfStore } from "@/store/useToMyselfStore";
import type { Box, WrapColor } from "@/types";
import { SnowOnce } from "./SnowOnce";
import { YearReport } from "./YearReport";

const GIFT_BOXES = Object.fromEntries(
  (Object.keys(BOX_PALETTES) as WrapColor[]).map((c) => [c, boxSprite(BOX_PALETTES[c])]),
) as Record<WrapColor, ReturnType<typeof boxSprite>>;

/** 상자가 열린 뒤(1.2s)부터 0.15s 간격으로 등장 */
const popAt = (order: number): CSSProperties => ({
  animationDelay: `${1.2 + order * 0.15}s`,
});

/** 상자에서 나온 것들: 리본 문구 → 편지 → 이어가기 → 보관하기 → 내려놓은 개수 */
export function Contents({
  box: { items, ribbon, letter },
  packedAt,
}: {
  box: Pick<Box, "items" | "ribbon" | "letter">;
  packedAt: string;
}) {
  const continued = items.filter((item) => item.decision === "CONTINUE");
  const kept = items.filter((item) => item.decision === "KEEP");
  const gifts = useToMyselfStore((s) => s.gifts);
  const markOpened = useToMyselfStore((s) => s.markGiftOpened);

  // 이 화면에서 보여 주면 모두 열어 본 것이다
  useEffect(() => {
    for (const g of useToMyselfStore.getState().gifts)
      if (!g.openedAt) {
        markOpened(g.id);
        void openGiftRemote(g.id);
      }
  }, [markOpened]);

  const letGoCount = items.filter((i) => i.decision === "LET_GO").length;

  return (
    <>
      <div className="pop" style={popAt(-1)}>
        <p className="tag text-center font-title text-lg leading-[1.5]">
          올해 나에게 준 선물은
          <br />
          {[
            continued.length > 0 && `이어갈 용기 ${continued.length}개`,
            kept.length > 0 && `잠시 둘 용기 ${kept.length}개`,
            letGoCount > 0 && `놓아줄 용기 ${letGoCount}개`,
          ]
            .filter(Boolean)
            .join(", ")}
        </p>
      </div>

      <div className="pop" style={popAt(0)}>
        <p className="sticker bg-butter px-5 py-2.5 text-center font-title text-lg text-berry">
          {ribbon}
        </p>
      </div>

      {letter.trim() && (
        <div className="pop w-full" style={popAt(1)}>
          <section
            className="tag flex flex-col gap-3"
            
          >
            <h2 className="flex items-center gap-2 font-title text-[22px]">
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
                  <span className="text-sm text-cream">{item.title}</span>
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
          <div className="flex flex-col items-center gap-1.5 rounded-[28px] border-[3px] border-ink bg-snow px-5 py-6 text-center shadow-[var(--drop)]">
            <p className="font-title text-[22px]">
              그리고 {letGoCount}개는 두고 왔어
            </p>
            <p className="text-sm text-cocoa-soft">
              내려놓은 건 상자에 넣지 않았어요
            </p>
            <SnowOnce />
          </div>
        </div>
      )}

      {continued.length + kept.length > 0 && (
        <div className="pop w-full" style={popAt(5)}>
          <YearReport items={[...continued, ...kept]} ribbon={ribbon} />
        </div>
      )}

      {gifts.length > 0 && (
        <section className="pop flex w-full flex-col gap-3" style={popAt(6)}>
          <h2 className="chip self-start">누군가 놓고 간 선물 {gifts.length}개</h2>
          {gifts.map((g) => (
            <div key={g.id} className="tag flex items-center gap-3">
              <PixelSprite sprite={GIFT_BOXES[g.wrapColor]} px={2} />
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm text-cocoa-soft">{g.from}에게서 온 선물</span>
                <span className="leading-[1.5]">{g.line}</span>
              </div>
            </div>
          ))}
        </section>
      )}

      <div className="pop mt-auto w-full pt-2" style={popAt(7)}>
        <Link href={ROUTES.share} className="btn-primary">
          <DownloadIcon />
          선물 카드 저장하기
        </Link>
      </div>
    </>
  );
}
