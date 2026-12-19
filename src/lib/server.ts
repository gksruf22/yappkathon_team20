// API 라우트 공용: 호출 제한, Gemini 호출, JSON 응답
import { NextResponse } from 'next/server'

// ponytail: 인스턴스별 메모리 카운터. 서버리스에서 느슨하다. 남용이 보이면 Upstash로 교체.
const hits = new Map<string, { n: number; reset: number }>()
export function limited(req: Request, max = 10) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'local'
  const now = Date.now()
  const h = hits.get(ip)
  if (!h || h.reset < now) { hits.set(ip, { n: 1, reset: now + 60_000 }); return false }
  return ++h.n > max
}

export const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

const KEY = process.env.GEMINI_API_KEY
const MODEL = process.env.GEMINI_MODEL ?? 'gemini-3.5-flash-lite'

/** 키가 없거나 실패하면 null. 요청 내용은 로그에 남기지 않는다. */
export async function gemini(system: string, user: string, maxOutputTokens = 600): Promise<string | null> {
  if (!KEY) return null
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: user }] }],
        // 3.x는 thinkingBudget을 받지 않는다(400). 생각 토큰 여유를 위해 한도를 넉넉히 둔다
        generationConfig: { maxOutputTokens, temperature: 0.8 },
      }),
    })
    if (!res.ok) return null
    const data = await res.json()
    return (data.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? '').join('')
  } catch {
    return null
  }
}
