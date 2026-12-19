"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { Dday } from "@/components/Dday";
import { GiftBox } from "@/components/GiftBox";
import { LockIcon } from "@/components/icons";
import { PixelSprite, SPRITES } from "@/components/PixelSprite";
import { ScaleToFit } from "@/components/ScaleToFit";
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
    <main id="main" className="flex flex-1 flex-col items-center px-[22px] pb-[30px] pt-11">
      <Link href={ROUTES.home} className="chip">
        TO. MYSELF
      </Link>
      <h1 className="tag mt-5 text-center font-title text-[22px] leading-[1.3]">
        포장 완료!
        <br />
        트리 아래에 두었어요
      </h1>

      <ScaleToFit width={340} height={370} className="mt-5">
        <Tree />
        <div className="bob absolute bottom-0 left-[102px]">
          <GiftBox color={wrapColor} scale={0.62} />
        </div>
      </ScaleToFit>

      <div className="panel mt-6 flex items-center gap-2 px-[18px] py-3">
        <LockIcon />
        <span className="text-[15px]">상자 안은 비밀이에요</span>
        <span className="border-2 border-ink bg-butter px-2.5 py-0.5 font-title text-berry">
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
            <button type="button" disabled className="btn-primary">
              12월 25일에 열려요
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
      <PixelSprite sprite={SPRITES.tree} px={12} className="absolute left-1/2 top-0 -translate-x-1/2" />
      <PixelSprite sprite={SPRITES.reindeer} px={4} className="absolute bottom-1 left-0" />
      <PixelSprite sprite={SPRITES.gingerbread} px={4} className="absolute bottom-1 right-0" />
    </div>
  );
}
