"use client";

import { redirect } from "next/navigation";
import { useState } from "react";
import { PixelSprite, SPRITES } from "@/components/PixelSprite";
import { ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { playOpening } from "@/lib/sound";
import { canOpenBox, useToMyselfStore } from "@/store/useToMyselfStore";
import { Contents } from "./Contents";
import { RibbonGift } from "./RibbonGift";
import { SnowShower } from "./SnowOnce";

export default function OpenPage() {
  const box = useToMyselfStore();
  const { wrapColor, packedAt, soundOn } = box;
  const [isOpen, setIsOpen] = useState(false);

  if (!packedAt || !canOpenBox(box, getToday())) redirect(ROUTES.tree);

  const openBox = () => {
    if (soundOn) playOpening();
    setIsOpen(true);
  };

  return (
    <main id="main" className="flex flex-1 flex-col items-center gap-6 px-[22px] pb-9 pt-11">
      <div className="relative">
        <h1 className="tag text-center font-title text-[22px] leading-[1.35]">
          메리 크리스마스!
          <br />
          나에게서 선물이 왔어요
        </h1>
        <PixelSprite sprite={SPRITES.santa} px={3} className="absolute -right-12 -top-6" />
      </div>

      {/* 뚜껑이 위로 열릴 자리 */}
      <div className="mt-10">
        <RibbonGift
          color={wrapColor}
          isOpen={isOpen}
          soundOn={soundOn}
          onOpen={openBox}
        />
      </div>

      {isOpen ? (
        <>
          <SnowShower count={44} delay={0.6} />
          <Contents box={box} packedAt={packedAt} />
        </>
      ) : (
        <div className="mt-6 flex flex-1 flex-col items-center justify-between gap-6">
          <p className="chip">리본을 쭉 당겨보세요</p>
          <button type="button" onClick={openBox} className="link-on-knit">
            버튼으로 열기
          </button>
        </div>
      )}
    </main>
  );
}
