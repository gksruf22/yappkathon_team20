"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PixelSprite } from "@/components/PixelSprite";
import { openGiftRemote } from "@/lib/cloud";
import { ROUTES } from "@/lib/constants";
import { BOX_PALETTES, box } from "@/lib/pixelart";
import { useToMyselfStore } from "@/store/useToMyselfStore";
import type { ReceivedGift, WrapColor } from "@/types";

const BOXES = Object.fromEntries(
  (Object.keys(BOX_PALETTES) as WrapColor[]).map((c) => [c, box(BOX_PALETTES[c])]),
) as Record<WrapColor, ReturnType<typeof box>>;

const ROW = 4; // 한 줄에 놓는 상자 수
const MAX_SHOWN = 11;

/** 트리 아래에 쌓인 상자: 내 상자 하나와 받은 선물들. 받은 선물은 눌러서 연다. */
export function GiftPile({ myColor, canOpen }: { myColor: WrapColor; canOpen: boolean }) {
  const gifts = useToMyselfStore((s) => s.gifts);
  const markOpened = useToMyselfStore((s) => s.markGiftOpened);
  const [current, setCurrent] = useState<ReceivedGift | null>(null);
  const [hint, setHint] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!current) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setCurrent(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [current]);

  const shown = gifts.slice(0, MAX_SHOWN);
  const hidden = gifts.length - shown.length;
  // 아래 줄부터 채운다: 내 상자가 맨 아래 왼쪽
  const cells: ({ mine: true } | ReceivedGift)[] = [{ mine: true }, ...shown];
  const rows: (typeof cells)[] = [];
  for (let i = 0; i < cells.length; i += ROW) rows.push(cells.slice(i, i + ROW));

  const open = (g: ReceivedGift) => {
    if (!canOpen) {
      setHint("12월 25일에 열 수 있어요");
      return;
    }
    setHint("");
    setCurrent(g);
    if (!g.openedAt) {
      markOpened(g.id);
      void openGiftRemote(g.id);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex flex-col-reverse items-center gap-1">
        {rows.map((row, r) => (
          <div key={r} className="flex items-end justify-center gap-1">
            {row.map((c) =>
              "mine" in c ? (
                <button
                  key="mine"
                  type="button"
                  aria-label="내 상자 열어보기"
                  onClick={() =>
                    canOpen ? router.push(ROUTES.open) : setHint("12월 25일에 열 수 있어요")
                  }
                  className={`min-h-11 min-w-11 ${canOpen ? "bob" : ""}`}
                >
                  <PixelSprite sprite={BOXES[myColor]} px={3} />
                </button>
              ) : (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`받은 선물 ${c.openedAt ? "(열어 봤어요)" : ""}`}
                  onClick={() => open(c)}
                  className={`relative min-h-11 min-w-11 ${canOpen && !c.openedAt ? "bob" : ""} ${c.openedAt ? "opacity-60" : ""}`}
                >
                  <PixelSprite sprite={BOXES[c.wrapColor]} px={3} />
                </button>
              ),
            )}
          </div>
        ))}
      </div>
      <p className="text-sm text-cream" aria-live="polite">
        {hint || `내 상자 1개와 받은 선물 ${gifts.length}개${hidden > 0 ? ` (${hidden}개는 위에 가려졌어요)` : ""}`}
      </p>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-[22px]"
          onClick={() => setCurrent(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-from"
            className="tag flex w-full max-w-[340px] flex-col items-center gap-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <PixelSprite sprite={BOXES[current.wrapColor]} px={4} className="pop" />
            <h2 id="gift-from" className="font-title text-lg">
              {current.from}에게서 온 선물
            </h2>
            <p className="leading-[1.7]">{current.line}</p>
            <button type="button" onClick={() => setCurrent(null)} className="btn-secondary">
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
