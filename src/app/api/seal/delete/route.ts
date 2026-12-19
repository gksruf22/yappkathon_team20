import { configured, getSeal, page, removeSeal } from '@/lib/seal'

// 메일 링크로 들어오는 GET. ponytail: 메일 보안 스캐너가 링크를 미리 열 수 있다. 문제되면 확인 버튼(POST) 페이지로 바꾼다.
export async function GET(req: Request) {
  const u = new URL(req.url)
  const id = u.searchParams.get('id') ?? ''
  const token = u.searchParams.get('token') ?? ''
  if (!configured()) return page('지금은 사용할 수 없어요.')
  const s = await getSeal(id).catch(() => null)
  if (!s || s.token !== token) return page('유효하지 않거나 이미 처리된 링크예요.')
  await removeSeal(id, s)
  return page("편지를 삭제했어요. 서버에 남은 내용이 없어요.")
}
