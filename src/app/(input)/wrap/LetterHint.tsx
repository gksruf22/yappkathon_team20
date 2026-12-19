"use client";

import { useState } from "react";
import { LoadingDots } from "@/components/LoadingDots";
import { getLetterHint } from "@/lib/api";
import type { LetterHintRes } from "@/lib/letterHint";

/** 편지 첫 문장 제안. 리본 문구가 바뀌면 key로 초기화한다. */
export function LetterHint({
  ribbon,
  onSelect,
}: {
  ribbon: string;
  onSelect: (sentence: string) => void;
}) {
  const [hint, setHint] = useState<LetterHintRes | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadHint = async () => {
    setIsLoading(true);
    setHint(await getLetterHint(ribbon));
    setIsLoading(false);
  };

  if (!hint) {
    return (
      <button
        type="button"
        onClick={loadHint}
        disabled={isLoading}
        className="min-h-11 self-start text-sm text-butter underline underline-offset-4 hover:text-snow disabled:no-underline"
      >
        {isLoading ? (
          <>
            첫 문장 고르는 중
            <LoadingDots />
          </>
        ) : (
          "첫 문장 제안받기"
        )}
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <p role="status" className="text-[13px] text-butter">
        {hint.fallback ? "이렇게 시작해도 돼요" : "AI 제안"} · 누르면 편지 맨
        앞에 들어가요
      </p>
      {hint.suggestions.map((sentence) => (
        <button
          key={sentence}
          type="button"
          onClick={() => onSelect(sentence)}
          className="choice"
        >
          {sentence}
        </button>
      ))}
    </div>
  );
}
