import { json, limited } from '@/lib/server'
import { configured, putSeal, sendMail, todayKST } from '@/lib/seal'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// 미래의 나에게 쓴 편지를 openDate에 이메일로 보낸다. 더블 옵트인(확인 메일)을 거쳐야 예약된다.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null)
  const email = typeof b?.email === 'string' ? b.email.trim().toLowerCase() : ''
  const text = typeof b?.text === 'string' ? b.text.trim() : ''
  const openDate = b?.openDate
  // 편지 본문과 이메일을 서버에 맡기는 요청이라서 명시적 동의가 필요하다.
  if (b?.consent !== true) return json({ error: 'consent required' }, 400)
  if (!EMAIL.test(email) || email.length > 120) return json({ error: 'invalid email' }, 400)
  if (!text || text.length > 2000) return json({ error: 'invalid text' }, 400)
  if (typeof openDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(openDate) || openDate <= todayKST() || openDate > todayKST(800))
    return json({ error: 'invalid openDate' }, 400)
  if (!configured()) return json({ error: 'not configured' }, 503)
  if (limited(req, 3)) return json({ error: 'too many requests' }, 429)

  const id = crypto.randomUUID()
  const token = crypto.randomUUID()
  const origin = new URL(req.url).origin
  try {
    await putSeal(id, { email, openDate, text, token, confirmed: false })
    await sendMail(
      email,
      '[TO. MYSELF] 미래의 나에게 보내는 편지, 예약을 확인해 주세요',
      `${openDate}에 미래의 나에게 쓴 편지를 이 주소로 보내 드릴게요.\n\n본인이 요청한 게 맞다면 아래 링크를 눌러 예약을 확정해 주세요.\n${origin}/api/seal/confirm?id=${id}&token=${token}\n\n원하지 않으면 아래 링크로 편지를 바로 삭제할 수 있어요.\n${origin}/api/seal/delete?id=${id}&token=${token}\n\n확정하지 않으면 편지는 발송되지 않아요.`,
    )
    return json({ ok: true })
  } catch {
    return json({ error: 'failed' }, 502)
  }
}
