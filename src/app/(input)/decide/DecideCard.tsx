"use client";

import { useState, type CSSProperties } from "react";
import { BoxIcon, SproutIcon } from "@/components/icons";
import { LoadingDots } from "@/components/LoadingDots";
import { getDecideQuestions } from "@/lib/api";
import { DECISIONS } from "@/lib/constants";
import { getTemplateFirstSteps } from "@/lib/firstSteps";
import { useToMyselfStore } from "@/store/useToMyselfStore";
import type { Item } from "@/types";

export const decideCardId = (id: string) => `decide-${id}`;

export function DecideCard({ item }: { item: Item }) {
  const updateItem = useToMyselfStore((state) => state.updateItem);
  const { id, title, decision } = item;

  return (
    <section
      id={decideCardId(id)}
      className="relative flex scroll-mb-28 flex-col gap-3 border-b-2 border-dashed border-snow/30 pb-6"
    >
      <h2
        className={`w-fit font-title text-[19px] ${decision === "LET_GO" ? "melt" : ""}`}
      >
        {title}
      </h2>

      <div role="group" aria-label={`${title} 정하기`} className="flex gap-1.5">
        {DECISIONS.map(({ value, label, pill }) => (
          <button
            key={value}
            type="button"
            aria-pressed={decision === value}
            onClick={() => updateItem(id, { decision: value })}
            className={`pill flex-1 px-0 ${decision === value ? pill : "pill-off"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <AskQuestions title={title} decided={Boolean(decision)} />

      {decision === "CONTINUE" && <FirstStep item={item} />}
      {decision === "KEEP" && (
        <p className="flex items-center gap-2.5 text-[15px]">
          <span className="relative text-gold-light">
            <span
              aria-hidden="true"
              className="drop-in absolute left-1 top-0 size-2.5 bg-gold"
            />
            <BoxIcon />
          </span>
          상자에 쏙 넣었어요
        </p>
      )}
      {decision === "LET_GO" && (
        <>
          <MeltingSnow />
          <p className="text-[15px] text-cream">
            눈처럼 사라졌어요. 상자에 넣지 않아요
          </p>
        </>
      )}
    </section>
  );
}

/**
 * 누르면 이 항목 제목으로 AI가 질문 2개를 건넨다. 답은 정하지 않고, 정하는 건 나.
 * 이미 정한 항목에는 버튼을 숨긴다(받아둔 질문은 그대로 둔다).
 */
function AskQuestions({ title, decided }: { title: string; decided: boolean }) {
  const [state, setState] = useState<"idle" | "loading" | string[]>("idle");

  const ask = async () => {
    setState("loading");
    const { questions } = await getDecideQuestions(title);
    setState(questions);
  };

  if (Array.isArray(state)) {
    return (
      <div className="flex flex-col gap-1.5 border-2 border-dashed border-snow/60 p-3 text-sm text-cream">
        <p className="text-butter">스스로에게 던져볼 질문 · 정하는 건 나예요</p>
        {state.map((q) => (
          <p key={q}>{q}</p>
        ))}
      </div>
    );
  }

  if (decided && state === "idle") return null;

  return (
    <div className="flex flex-wrap items-center gap-x-2">
      <button
        type="button"
        onClick={ask}
        disabled={state === "loading"}
        className="min-h-11 text-sm text-butter underline underline-offset-4 hover:text-snow disabled:no-underline"
      >
        {state === "loading" ? (
          <>
            질문 만드는 중
            <LoadingDots />
          </>
        ) : (
          "고민되면 질문 받아보기"
        )}
      </button>
      <span className="text-[13px] text-cream/80">항목 제목이 AI에 전달돼요</span>
    </div>
  );
}

function FirstStep({ item }: { item: Item }) {
  const updateItem = useToMyselfStore((state) => state.updateItem);
  const inputId = `first-step-${item.id}`;
  const setFirstStep = (firstStep: string) =>
    updateItem(item.id, { firstStep });

  return (
    <div className="flex flex-col gap-2">
      {/* TODO: /api/first-step 연결 후 "· AI 제안, 고쳐 써도 돼요"로 변경 */}
      <label
        htmlFor={inputId}
        className="flex items-center gap-1.5 text-sm text-butter"
      >
        <SproutIcon />
        내년의 작은 첫걸음 · 고쳐 써도 돼요
      </label>
      {getTemplateFirstSteps(item.title).map((step) => {
        const selected = item.firstStep === step;
        return (
          <button
            key={step}
            type="button"
            aria-pressed={selected}
            onClick={() => setFirstStep(step)}
            className="choice"
          >
            {step}
            {selected && " ✓"}
          </button>
        );
      })}
      <input
        id={inputId}
        value={item.firstStep ?? ""}
        onChange={(event) => setFirstStep(event.target.value)}
        maxLength={30}
        placeholder="직접 적어도 돼요"
        className="field h-12"
      />
    </div>
  );
}

function MeltingSnow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-5 top-6"
    >
      {[0, 18, 36, 54, 72, 90].map((left, index) => (
        <span
          key={left}
          className="scatter absolute size-2 border border-cream-stitch bg-snow"
          style={
            {
              left,
              "--dx": `${index % 2 ? 14 : -10}px`,
              animationDelay: `${index * 0.08}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
