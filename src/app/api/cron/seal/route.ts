import { configured, getSeal, listDue, removeSeal, sendMail, todayKST } from '@/lib/seal'

// Vercel Cron이 매일 호출(vercel.json). CRON_SECRET이 맞을 때만 동작한다.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}` || !configured())
    return new Response('unauthorized', { status: 401 })

  const today = todayKST()
  let sent = 0, failed = 0
  // 오늘과 지난 3일치를 훑는다. 발송에 실패한 건이 다음 날 재시도되도록.
  for (const date of [todayKST(-3), todayKST(-2), todayKST(-1), today]) {
    for (const id of await listDue(date)) {
      const s = await getSeal(id)
      if (!s) continue
      if (!s.confirmed || s.openDate > today) continue
      try {
        await sendMail(s.email, '[TO. MYSELF] 미래의 내가 보낸 편지가 도착했어요', `${s.openDate}, 과거의 내가 미래의 나에게 쓴 편지야.\n\n${s.text}\n\n— TO. MYSELF`)
        await removeSeal(id, s) // 발송하면 서버에서 바로 지운다
        sent++
      } catch {
        failed++
      }
    }
  }
  return Response.json({ sent, failed })
}
