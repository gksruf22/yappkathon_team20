import { RIBBON_PRESETS } from "@/lib/constants";
import { FALLBACK, PRESET_IDS, type LetterHintRes } from "@/lib/letterHint";
import { FALLBACK_QUESTIONS, type DecideQuestionRes } from "@/lib/decideQuestion";
import type { Item } from "@/types";

async function postJson<T>(
  url: string,
  body: unknown,
  timeoutMs: number,
): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`${url} ${res.status}`);
  return res.json();
}

/**
 * 편지 첫 문장 제안. 프리셋 id만 보내고, 직접 쓴 리본 문구는 서버로 보내지 않는다.
 * 실패하거나 5초를 넘기면 준비된 문장을 돌려주므로 throw하지 않는다.
 */
export async function getLetterHint(ribbon: string): Promise<LetterHintRes> {
  const presetId = PRESET_IDS[RIBBON_PRESETS.indexOf(ribbon)];
  if (!presetId) return { suggestions: FALLBACK.custom, fallback: true };
  try {
    return await postJson<LetterHintRes>(
      "/api/letter-hint",
      { giftPresetId: presetId },
      5000,
    );
  } catch {
    return { suggestions: FALLBACK[presetId], fallback: true };
  }
}

/**
 * 이어갈지 정하는 데 도움이 되는 질문 2개. 사용자가 버튼을 눌렀을 때만 호출하고, 항목 제목이 서버로 간다.
 * 실패해도 throw하지 않고 준비된 질문을 돌려준다.
 */
export async function getDecideQuestions(title: string): Promise<DecideQuestionRes> {
  try {
    return await postJson<DecideQuestionRes>("/api/decide-question", { title }, 8000);
  } catch {
    return { questions: FALLBACK_QUESTIONS, fallback: true };
  }
}

/** 한 해 리포트. 사용자가 전송에 동의한 뒤에만 호출한다. */
export function getYearReport(items: Item[], ribbon: string) {
  return postJson<{ report: string; fallback: boolean }>(
    "/api/year-report",
    {
      consent: true,
      items: items.map(({ title, decision }) => ({ title, decision })),
      giftText: ribbon,
    },
    10_000,
  );
}
