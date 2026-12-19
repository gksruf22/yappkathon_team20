// 예약 이메일(seal) 공용: Upstash Redis REST 저장소 + Resend 발송. SDK 없이 fetch만 쓴다.
const URL_ = process.env.UPSTASH_REDIS_REST_URL
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN
const RESEND = process.env.RESEND_API_KEY
const FROM = process.env.MAIL_FROM // 예: "TO. MYSELF <hello@도메인>" (Resend에서 도메인 인증 필요)

export const configured = () => !!(URL_ && TOKEN && RESEND && FROM)

export type Seal = { email: string; openDate: string; text: string; token: string; confirmed: boolean }

async function kv(...cmd: (string | number)[]) {
  const res = await fetch(URL_!, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify(cmd),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error('kv')
  return (await res.json()).result
}

const TTL = 60 * 60 * 24 * 400 // 안전장치: 발송·삭제가 안 돼도 400일 뒤 사라진다
export const dueKey = (date: string) => `seal:due:${date}`

export const putSeal = (id: string, s: Seal) => kv('SET', `seal:${id}`, JSON.stringify(s), 'EX', TTL)
export async function getSeal(id: string): Promise<Seal | null> {
  const v = await kv('GET', `seal:${id}`)
  return v ? JSON.parse(v) : null
}
export const addDue = (date: string, id: string) => kv('SADD', dueKey(date), id).then(() => kv('EXPIRE', dueKey(date), TTL))
export const listDue = (date: string): Promise<string[]> => kv('SMEMBERS', dueKey(date))
export async function removeSeal(id: string, s: Seal) {
  await kv('DEL', `seal:${id}`)
  await kv('SREM', dueKey(s.openDate), id)
}

export async function sendMail(to: string, subject: string, text: string) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: FROM, to, subject, text }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error('mail')
}

/** 한국 날짜 YYYY-MM-DD (Cron은 UTC로 돌기 때문에 +9h) */
export const todayKST = (offsetDays = 0) => new Date(Date.now() + 9 * 3600e3 + offsetDays * 86400e3).toISOString().slice(0, 10)

export const page = (msg: string) =>
  new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;padding:2rem;text-align:center"><p>${msg}</p>`, {
    headers: { 'content-type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  })
