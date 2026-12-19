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
export function getYearReport(items: Item[]) {
  return postJson<{ report: string; fallback: boolean }>(
    "/api/year-report",
    {
      consent: true,
      items: items.map(({ title, decision }) => ({ title, decision })),
    },
    10_000,
  );
}
