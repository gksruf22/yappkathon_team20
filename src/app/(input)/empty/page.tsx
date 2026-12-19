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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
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
            올해 아직 끝내지 못한 일,
            <br />
            떠오르는 만큼만 적어요
          </>
        }
      >
        <p className="text-[15px] text-cocoa-soft">하나도 없어도 괜찮아요.</p>
      </StepHeader>

      <section className="flex flex-col gap-2.5">
        <h2 className="text-sm text-cocoa-soft">이런 거 있지 않아요?</h2>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_ITEMS.map((title) => {
            const added = items.find((item) => item.title === title);
            return (
              <button
                key={title}
                type="button"
                aria-pressed={Boolean(added)}
                onClick={() => (added ? removeItem(added.id) : addItem(title))}
                className={`min-h-11 rounded-full border-2 px-4 text-[15px] ${
                  added ? "border-gold bg-butter" : "border-cream bg-white"
                }`}
              >
                {title}
                {added && " ✓"}
              </button>
            );
          })}
        </div>
      </section>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <label htmlFor="own-item" className="text-sm text-cocoa-soft">
          직접 적기
        </label>
        <div className="flex gap-2">
          <input
            id="own-item"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={30}
            placeholder="예: 블로그 꾸준히 쓰기"
            className="h-[52px] min-w-0 flex-1 rounded-[18px] border-2 border-cream bg-white px-4 placeholder:text-cocoa-soft/70"
          />
          <button
            type="submit"
            aria-label="추가하기"
            className="flex size-[52px] shrink-0 items-center justify-center rounded-[18px] bg-butter"
          >
            <PlusIcon />
          </button>
        </div>
      </form>

      {items.length > 0 && (
        <section className="card flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-lg">아직 끝내지 못한 일</h2>
            <span className="rounded-full bg-cream px-2.5 py-0.5 font-title text-[15px] text-berry">
              {items.length}
            </span>
          </div>
          <ul className="flex flex-col gap-2.5">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex min-h-12 items-center justify-between rounded-2xl bg-oatmeal pl-3.5 pr-1"
              >
                {item.title}
                <button
                  type="button"
                  aria-label={`${item.title} 지우기`}
                  onClick={() => removeItem(item.id)}
                  className="flex size-11 shrink-0 items-center justify-center text-cocoa-soft"
                >
                  <CloseIcon />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-auto flex flex-col gap-3">
        {items.length > 0 ? (
          <Link href={ROUTES.decide} className="btn-primary">
            하나씩 정하러 가기
          </Link>
        ) : (
          <Link
            href={ROUTES.wrap}
            className="btn-secondary flex items-center justify-center"
          >
            없어요, 바로 포장할래요
          </Link>
        )}
      </div>
    </>
  );
}
