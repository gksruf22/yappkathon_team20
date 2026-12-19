"use client";

import { redirect } from "next/navigation";
import { useState } from "react";
import { GiftBox, WRAP_STYLES } from "@/components/GiftBox";
import { MailIcon } from "@/components/icons";
import { StepHeader } from "@/components/StepHeader";
import { RIBBON_PRESETS, ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { useToMyselfStore } from "@/store/useToMyselfStore";
import type { WrapColor } from "@/types";
import { LetterHint } from "./LetterHint";

const WRAP_COLORS = Object.keys(WRAP_STYLES) as WrapColor[];

export default function WrapPage() {
  const { items, ribbon, wrapColor, letter, updateWrapping, pack } =
    useToMyselfStore();
  const [isCustomRibbon, setIsCustomRibbon] = useState(
    !RIBBON_PRESETS.includes(ribbon),
  );

  if (items.some((item) => !item.decision)) redirect(ROUTES.decide);

  const packedCount = items.filter((i) => i.decision !== "LET_GO").length;
  const ribbonClass = (selected: boolean) =>
    `min-h-11 rounded-full border-2 px-3.5 text-sm ${
      selected ? "border-gold bg-butter" : "border-cream bg-white"
    }`;

  return (
    <>
      <StepHeader
        step={3}
        label="포장하기"
        backHref={items.length > 0 ? ROUTES.decide : ROUTES.empty}
        title={
          <>
            {packedCount > 0
              ? `상자에 ${packedCount}개가 담겼어요.`
              : "리본과 편지를 담을게요."}
            <br />
            예쁘게 포장해줄까요?
          </>
        }
      />

      <div className="self-center">
        <GiftBox color={wrapColor} scale={0.82} />
      </div>

      <section className="flex flex-col gap-2.5">
        <h2 className="font-title text-lg">포장지</h2>
        <div className="flex gap-3">
          {WRAP_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={WRAP_STYLES[color].label}
              aria-pressed={wrapColor === color}
              onClick={() => updateWrapping({ wrapColor: color })}
              className="sticker size-12 rounded-full"
              style={{
                background: WRAP_STYLES[color].body,
                boxShadow:
                  wrapColor === color ? "0 0 0 3px var(--cocoa)" : undefined,
              }}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2.5">
        <h2 id="ribbon-title" className="font-title text-lg">
          리본에 달 한 줄
        </h2>
        <div className="flex flex-wrap gap-2">
          {RIBBON_PRESETS.map((preset) => {
            const selected = !isCustomRibbon && ribbon === preset;
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setIsCustomRibbon(false);
                  updateWrapping({ ribbon: preset });
                }}
                className={ribbonClass(selected)}
              >
                {preset}
                {selected && " ✓"}
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={isCustomRibbon}
            onClick={() => {
              if (isCustomRibbon) return;
              setIsCustomRibbon(true);
              updateWrapping({ ribbon: "" });
            }}
            className={`${ribbonClass(isCustomRibbon)} border-dashed`}
          >
            직접 쓰기
          </button>
        </div>
        {isCustomRibbon && (
          <input
            autoFocus
            aria-labelledby="ribbon-title"
            value={ribbon}
            onChange={(event) => updateWrapping({ ribbon: event.target.value })}
            maxLength={30}
            placeholder="나에게 주고 싶은 것"
            className="h-[52px] rounded-[18px] border-2 border-cream bg-white px-4 placeholder:text-cocoa-soft/70"
          />
        )}
      </section>

      <section className="card flex flex-col gap-2.5">
        <label
          htmlFor="letter"
          className="flex items-center gap-2 font-title text-lg"
        >
          <span className="text-berry">
            <MailIcon />
          </span>
          편지 · 올해의 나에게
        </label>
        <textarea
          id="letter"
          rows={4}
          value={letter}
          onChange={(event) => updateWrapping({ letter: event.target.value })}
          maxLength={300}
          placeholder="올해의 나에게 하고 싶은 말"
          className="resize-none rounded-[18px] border-2 border-cream bg-oatmeal p-3.5 leading-[1.7] placeholder:text-cocoa-soft/70"
        />
        <LetterHint
          key={isCustomRibbon ? "custom" : ribbon}
          ribbon={ribbon}
          onSelect={(sentence) => {
            if (letter.startsWith(sentence)) return;
            updateWrapping({
              letter: letter ? `${sentence}\n${letter}` : sentence,
            });
          }}
        />
        <span className="text-[13px] text-cocoa-soft">
          12월 25일에 상자와 함께 열려요
        </span>
      </section>

      <div className="mt-auto">
        <button
          type="button"
          disabled={!ribbon.trim()}
          onClick={() => pack(getToday())}
          className="btn-primary"
        >
          포장하고 트리 아래 두기
        </button>
      </div>
    </>
  );
}
