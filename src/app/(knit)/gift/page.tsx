"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GoogleButton } from "@/components/GoogleButton";
import { WRAP_STYLES } from "@/components/GiftBox";
import { PixelSprite } from "@/components/PixelSprite";
import { browseTrees, sendGift, type SendResult, type TreeCard } from "@/lib/cloud";
import { GIFT_LINES, ROUTES } from "@/lib/constants";
import { BOX_PALETTES, box } from "@/lib/pixelart";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import type { WrapColor } from "@/types";

const COLORS = Object.keys(WRAP_STYLES) as WrapColor[];
const BOXES = Object.fromEntries(COLORS.map((c) => [c, box(BOX_PALETTES[c])])) as Record<WrapColor, ReturnType<typeof box>>;

const MESSAGES: Record<Exclude<SendResult, "ok">, string> = {
  limit: "오늘은 5개까지 보낼 수 있어요. 내일 또 보내요",
  dup: "이미 선물을 보낸 트리예요",
  bad: "이 문구는 보낼 수 없어요. 다른 말로 써 주세요",
  error: "보내지 못했어요. 잠시 뒤에 다시 해 주세요",
};

export default function GiftPage() {
  const user = useUser();
  const [trees, setTrees] = useState<TreeCard[] | null | undefined>(undefined);
  const [target, setTarget] = useState<TreeCard | null>(null);
  const [color, setColor] = useState<WrapColor>("knit");
  const [line, setLine] = useState<string>(GIFT_LINES[0]);
  const [custom, setCustom] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  useEffect(() => {
    if (user) browseTrees().then(setTrees);
  }, [user]);

  useEffect(() => {
    if (!target) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setTarget(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [target]);

  const send = async () => {
    if (!target || busy) return;
    setBusy(true);
    setError("");
    const result = await sendGift(target.userId, color, custom.trim() || line);
    setBusy(false);
    if (result === "ok") {
      setSent(`${target.nickname}의 트리에 선물을 놓았어요`);
      setTrees((list) => list?.filter((t) => t.userId !== target.userId));
      setTarget(null);
      setCustom("");
    } else setError(MESSAGES[result]);
  };

  return (
    <main id="main" className="flex flex-1 flex-col items-center gap-5 px-[22px] pb-[30px] pt-11">
      <Link href={ROUTES.tree} className="chip">
        내 트리로
      </Link>
      <h1 className="tag text-center font-title text-[22px] leading-[1.4]">
        다른 사람의 트리에
        <br />
        선물을 놓아요
      </h1>
      <p className="text-center text-[15px] leading-[1.7] text-cream">
        누가 보냈는지는 알려지지 않아요.
        <br />
        받은 선물이 적은 트리가 먼저 보여요.
      </p>

      {sent && (
        <p role="status" className="tag text-center text-sm">
          {sent}. 누가 보냈는지는 알려지지 않아요
        </p>
      )}

      {!supabase ? (
        <p className="tag text-center text-sm">로그인이 설정되지 않아 이 기능을 쓸 수 없어요</p>
      ) : user === undefined ? null : user === null ? (
        <div className="flex w-full flex-col items-center gap-3">
          <p className="text-center text-cream">로그인하면 다른 사람의 트리를 볼 수 있어요</p>
          <GoogleButton next={ROUTES.gift} />
        </div>
      ) : trees === undefined ? (
        <p className="text-cream">트리를 찾는 중이에요</p>
      ) : trees === null ? (
        <p className="tag text-center text-sm">트리를 불러오지 못했어요</p>
      ) : trees.length === 0 ? (
        <p className="tag text-center text-sm leading-[1.6]">
          지금은 선물을 놓을 트리가 없어요.
          <br />
          다른 사람이 상자를 포장하면 여기에 나타나요
        </p>
      ) : (
        <ul className="flex w-full flex-col gap-3">
          {trees.map((t) => (
            <li key={t.userId} className="tag flex items-center gap-3">
              <PixelSprite sprite={BOXES[t.wrapColor]} px={2} />
              <div className="min-w-0 flex-1">
                <p className="font-title">{t.nickname}</p>
                <p className="text-sm text-cocoa-soft">받은 선물 {t.received}개</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTarget(t);
                  setError("");
                  setSent("");
                }}
                className="btn-secondary !w-auto !min-w-0 px-4"
              >
                선물 놓기
              </button>
            </li>
          ))}
        </ul>
      )}

      {target && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center" onClick={() => setTarget(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="send-title"
            className="tag flex max-h-[92dvh] w-full max-w-[430px] flex-col gap-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="send-title" className="font-title text-lg">
              {target.nickname}에게 보내는 선물
            </h2>

            <div role="radiogroup" aria-label="포장 색" className="flex gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={color === c}
                  aria-label={WRAP_STYLES[c].label}
                  onClick={() => setColor(c)}
                  className={`flex size-14 items-center justify-center border-[3px] border-ink ${color === c ? "bg-butter" : "bg-snow"}`}
                >
                  <PixelSprite sprite={BOXES[c]} px={2} />
                </button>
              ))}
            </div>

            <div role="radiogroup" aria-label="한 줄" className="flex flex-col gap-2">
              {GIFT_LINES.map((l) => (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={!custom && line === l}
                  onClick={() => {
                    setLine(l);
                    setCustom("");
                  }}
                  className={`min-h-11 border-[3px] border-ink px-3 text-left text-sm ${!custom && line === l ? "bg-butter" : "bg-snow"}`}
                >
                  {l}
                </button>
              ))}
            </div>

            <label className="flex flex-col gap-1 text-sm">
              직접 쓰기 (40자까지)
              <input
                value={custom}
                maxLength={40}
                onChange={(e) => setCustom(e.target.value)}
                className="min-h-11 border-[3px] border-ink bg-snow px-3"
              />
            </label>

            {error && (
              <p role="alert" className="text-sm text-berry">
                {error}
              </p>
            )}

            <div className="flex gap-2">
              <button type="button" onClick={() => setTarget(null)} className="btn-secondary">
                닫기
              </button>
              <button type="button" onClick={send} disabled={busy} className="btn-primary">
                {busy ? "보내는 중" : "보내기"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
