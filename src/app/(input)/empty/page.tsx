"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CloseIcon, PlusIcon } from "@/components/icons";
import { StepHeader } from "@/components/StepHeader";
import { ROUTES, SUGGESTED_ITEMS } from "@/lib/constants";
import { useToMyselfStore } from "@/store/useToMyselfStore";

export default function EmptyPage() {
  const items = useToMyselfStore((state) => state.items);
  const addItem = useToMyselfStore((state) => state.addItem);
  const removeItem = useToMyselfStore((state) => state.removeItem);
  const [draft, setDraft] = useState("");
  const isDuplicate = items.some((item) => item.title === draft.trim());

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const title = draft.trim();
    // 같은 항목은 스토어가 무시하므로, 입력을 지우지 않고 알려준다
    if (!title || isDuplicate) return;
    addItem(title);
    setDraft("");
  };

  return (
    <>
      <StepHeader
        step={1}
        label="비우기"
        backHref={ROUTES.home}
        title={
          <>
            연초에 세운 목표 중
            <br />
            아직 끝내지 못한 걸 적어요
          </>
        }
      >
        <p className="text-[15px] text-cream">떠오르는 만큼만 적어요. 하나도 없어도 돼요.</p>
      </StepHeader>

      <section className="flex flex-col gap-2.5">
        <h2 className="text-sm text-cream">이런 거 있지 않아요?</h2>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_ITEMS.map((title) => {
            const added = items.find((item) => item.title === title);
            return (
              <button
                key={title}
                type="button"
                aria-pressed={Boolean(added)}
                onClick={() => (added ? removeItem(added.id) : addItem(title))}
                className="choice"
              >
                {title}
                {added && " ✓"}
              </button>
            );
          })}
        </div>
      </section>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <label htmlFor="own-item" className="text-sm text-cream">
          직접 적기
        </label>
        <div className="flex gap-2">
          <input
            id="own-item"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={30}
            placeholder="예: 블로그 꾸준히 쓰기"
            className="field flex-1"
          />
          <button
            type="submit"
            aria-label="추가하기"
            disabled={!draft.trim() || isDuplicate}
            className="btn-icon size-[52px] bg-butter disabled:bg-cream disabled:text-cocoa-soft"
          >
            <PlusIcon />
          </button>
        </div>
        {isDuplicate && (
          <p role="status" className="text-sm text-butter">
            이미 적은 항목이에요
          </p>
        )}
      </form>

      {items.length > 0 && (
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-lg">아직 끝내지 못한 일</h2>
            <span className="chip px-2.5 py-0.5">{items.length}</span>
          </div>
          <ul className="flex flex-col gap-2.5">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex min-h-12 items-center justify-between gap-2 border-b-2 border-dashed border-snow/30"
              >
                {item.title}
                <button
                  type="button"
                  aria-label={`${item.title} 지우기`}
                  onClick={() => removeItem(item.id)}
                  className="flex size-11 shrink-0 items-center justify-center text-cream hover:text-butter"
                >
                  <CloseIcon />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="cta-dock mt-auto">
        {items.length > 0 ? (
          <Link href={ROUTES.decide} className="btn-primary">
            하나씩 정하러 가기
          </Link>
        ) : (
          <Link href={ROUTES.wrap} className="btn-secondary">
            없어요, 바로 포장할래요
          </Link>
        )}
      </div>
    </>
  );
}
