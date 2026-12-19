"use client";

import { redirect, useRouter } from "next/navigation";
import { GiftBox, WRAP_STYLES } from "@/components/GiftBox";
import { MailIcon } from "@/components/icons";
import { StepHeader } from "@/components/StepHeader";
import { saveMyBox } from "@/lib/cloud";
import { BLOCKED_WORDS, ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { useToMyselfStore } from "@/store/useToMyselfStore";
import type { WrapColor } from "@/types";

const WRAP_COLORS = Object.keys(WRAP_STYLES) as WrapColor[];

export default function WrapPage() {
  const router = useRouter();
  const user = useUser();
  const { items, wrapColor, letter, story = "", updateWrapping, pack } =
    useToMyselfStore();
  const storyBlocked = BLOCKED_WORDS.test(story);

  // 포장 직전에 로그인한다. 로그인이 설정되지 않은 환경에서는 이 기기에만 저장한다.
  const packAndSave = () => {
    if (storyBlocked) return;
    if (supabase && user === undefined) return;
    if (supabase && user === null) {
      router.push(`${ROUTES.login}?next=${ROUTES.wrap}`);
      return;
    }
    const today = getToday();
    pack(today);
    if (user) void saveMyBox({ items, wrapColor, letter, story, packedAt: today }, user.id);
  };

  if (items.some((item) => !item.decision)) redirect(ROUTES.decide);

  const packedCount = items.filter((i) => i.decision !== "LET_GO").length;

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
              : "편지를 담을게요."}
            <br />
            예쁘게 포장해줄까요?
          </>
        }
      />

      <div className="self-center">
        <GiftBox color={wrapColor} scale={0.82} />
      </div>

      <section className="flex flex-col gap-2.5">
        <h2 className="font-title text-lg">
          포장지
          <span className="ml-2 text-[15px] text-butter">
            {WRAP_STYLES[wrapColor]?.label}
          </span>
        </h2>
        <div className="flex gap-4 pl-1 pt-1">
          {WRAP_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={WRAP_STYLES[color].label}
              aria-pressed={wrapColor === color}
              onClick={() => updateWrapping({ wrapColor: color })}
              className="swatch"
              style={{ background: WRAP_STYLES[color].swatch }}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2.5">
        <label
          htmlFor="letter"
          className="flex items-center gap-2 font-title text-lg"
        >
          <span className="text-butter">
            <MailIcon />
          </span>
          열어볼 나에게 쓰는 편지
        </label>
        <textarea
          id="letter"
          rows={4}
          value={letter}
          onChange={(event) => updateWrapping({ letter: event.target.value })}
          maxLength={300}
          placeholder="12월 25일의 나에게 하고 싶은 말"
          className="field bg-oatmeal"
        />
        <span className="-mt-1 self-end text-[13px] text-cream/80">
          {letter.length}/300
        </span>
      </section>

      <section className="flex flex-col gap-2.5">
        <label htmlFor="story" className="font-title text-lg">
          다른 사람에게 보여 줄 내 이야기 (선택)
        </label>
        <textarea
          id="story"
          rows={3}
          value={story}
          onChange={(event) => updateWrapping({ story: event.target.value })}
          maxLength={100}
          placeholder="예: 기타를 올해도 못 쳤어요. 다시 잡아볼지 고민 중이에요"
          className="resize-none border-2 border-ink bg-oatmeal p-3.5 leading-[1.7] placeholder:text-cocoa-soft"
        />
        <span className="text-sm text-cream">
          적으면 다른 사람이 읽고 응원을 보내요. 이름은 보이지 않고, 목표 목록은 공개되지 않아요. 비워
          두면 아무것도 공개되지 않아요
        </span>
        {storyBlocked && (
          <span role="alert" className="text-sm text-butter">
            이 표현은 공개할 수 없어요. 다른 말로 써 주세요
          </span>
        )}
      </section>

      <div className="cta-dock mt-auto flex flex-col gap-2">
        <button
          type="button"
          disabled={storyBlocked}
          onClick={packAndSave}
          className="btn-primary"
        >
          포장하고 트리 아래 두기
        </button>
      </div>
    </>
  );
}
