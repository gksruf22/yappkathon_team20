"use client";

import Link from "next/link";
import { Dday } from "@/components/Dday";
import { GiftPile } from "@/components/GiftPile";
import { LockIcon, UserIcon } from "@/components/icons";
import { PixelSprite, SPRITES } from "@/components/PixelSprite";
import { ScaleToFit } from "@/components/ScaleToFit";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { SkipToChristmas } from "@/components/SkipToChristmas";
import { ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { canOpenBox, useToMyselfStore } from "@/store/useToMyselfStore";

export function TreeHome() {
  const wrapColor = useToMyselfStore((state) => state.wrapColor);
  const user = useUser();
  const canOpen = useToMyselfStore((state) => canOpenBox(state, getToday()));

  return (
    <main id="main" className="relative flex flex-1 flex-col items-center px-[22px] pb-[30px] pt-11">
      {supabase && user && (
        <Link href={ROUTES.profile} aria-label="내 프로필" className="btn-icon absolute left-5 top-6 bg-cream text-berry">
          <UserIcon />
        </Link>
      )}
      <span className="chip">TO. MYSELF</span>
      <h1 className="tag mt-5 text-center font-title text-[22px] leading-[1.3]">
        {canOpen ? (
          <>
            메리 크리스마스!
            <br />
            선물이 도착했어요
          </>
        ) : (
          <>
            상자를 트리 아래에
            <br />
            두었어요
          </>
        )}
      </h1>

      <ScaleToFit width={340} height={300} className="mt-5 overflow-hidden">
        <Tree />
      </ScaleToFit>
      <div className="-mt-8 w-full">
        <GiftPile myColor={wrapColor} canOpen={canOpen} />
      </div>

      <Link href={ROUTES.gift} className="link-on-knit mt-4 flex items-center">
        다른 트리에 선물 놓으러 가기
      </Link>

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
            내 상자 열어보기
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
