"use client";

import type { CSSProperties } from "react";
import { BoxIcon, SproutIcon } from "@/components/icons";
import { DECISIONS } from "@/lib/constants";
import { getTemplateFirstSteps } from "@/lib/firstSteps";
import { useToMyselfStore } from "@/store/useToMyselfStore";
import type { Item } from "@/types";

export function DecideCard({ item }: { item: Item }) {
  const updateItem = useToMyselfStore((state) => state.updateItem);
  const { id, title, decision } = item;

  return (
    <section className="card relative flex flex-col gap-3">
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
            className={`pill flex-1 ${decision === value ? pill : "pill-off"}`}
            style={{ height: 44, padding: 0 }}
          >
            {label}
          </button>
        ))}
      </div>

      {decision === "CONTINUE" && <FirstStep item={item} />}
      {decision === "KEEP" && (
        <p className="flex items-center gap-2.5 rounded-2xl bg-oatmeal px-3.5 py-3 text-[15px]">
          <span className="relative text-gold-dark">
            <span
              aria-hidden="true"
              className="drop-in absolute left-1 top-0 size-2.5 rounded-sm bg-gold"
            />
            <BoxIcon />
          </span>
          상자에 쏙 넣었어요
        </p>
      )}
      {decision === "LET_GO" && (
        <>
          <MeltingSnow />
          <p className="rounded-2xl bg-oatmeal px-3.5 py-3 text-[15px]">
            눈처럼 사라졌어요. 상자에 넣지 않아요
          </p>
        </>
      )}
    </section>
  );
}

function FirstStep({ item }: { item: Item }) {
  const updateItem = useToMyselfStore((state) => state.updateItem);
  const inputId = `first-step-${item.id}`;
  const setFirstStep = (firstStep: string) =>
    updateItem(item.id, { firstStep });

  return (
    <div className="flex flex-col gap-2 rounded-[20px] bg-oatmeal p-3.5">
      {/* TODO: /api/first-step 연결 후 "· AI 제안, 고쳐 써도 돼요"로 변경 */}
      <label
        htmlFor={inputId}
        className="flex items-center gap-1.5 text-[13px] text-evergreen"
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
            className={`min-h-11 rounded-[14px] border-2 bg-white px-3.5 text-left text-[15px] ${
              selected ? "border-evergreen" : "border-cream"
            }`}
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
        className="h-12 rounded-[14px] border-2 border-dashed border-cream-stitch bg-white px-3.5 placeholder:text-cocoa-soft/70"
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
          className="scatter absolute size-2 rounded-full border border-cream-stitch bg-snow"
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
