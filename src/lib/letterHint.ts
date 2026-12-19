// letter-hint API용 프리셋 id, 폴백 문장, 출력 필터. Item/Gift/Letter 타입은 src/types에 있다.
import { RIBBON_PRESETS } from '@/lib/constants'

export const PRESET_IDS = ['fresh-start', 'rest-day', 'no-self-blame', 'small-challenge', 'recognition'] as const
export type PresetId = (typeof PRESET_IDS)[number]

// 프론트의 RIBBON_PRESETS 문구. 순서가 달라서 id별로 직접 짚는다.
export const PRESET_TEXT: Record<PresetId, string> = {
  'rest-day': RIBBON_PRESETS[0],
  'no-self-blame': RIBBON_PRESETS[1],
  'fresh-start': RIBBON_PRESETS[2],
  'small-challenge': RIBBON_PRESETS[3],
  recognition: RIBBON_PRESETS[4],
}

export const FALLBACK: Record<PresetId | 'custom', [string, string]> = {
  'fresh-start': ['다시 시작해도 괜찮아. 언제든 처음처럼 시작할 수 있어.', '여기까지 온 네가 다시 걸음을 뗄 수 있도록, 이 선물을 건네.'],
  'rest-day': ['오늘 하루는 아무것도 안 해도 돼. 쉬는 것도 네 몫이야.', '해야 할 일은 잠시 내려놓고, 오늘은 그냥 쉬어.'],
  'no-self-blame': ['이제 스스로를 탓하지 않아도 돼. 그 마음을 내려놓을 자유를 줄게.', '올해의 나에게, 자책 대신 다정한 말을 건넬게.'],
  'small-challenge': ['크지 않아도 괜찮아. 나를 위한 작은 도전 하나면 충분해.', '내년의 첫걸음은 작게, 내가 편한 만큼만 떼어 보자.'],
  recognition: ['올해도 여기까지 왔어. 그것만으로도 충분히 잘 버텨왔어.', '버텨온 하루하루를 이 선물로 인정해 줄게.'],
  custom: ['이 선물은 올해의 내가 나에게 보내는 마음이야.', '나를 가장 잘 아는 내가 고른 선물이야. 기쁘게 열어봐.'],
}

// 응답에 나오면 안 되는 표현 (PLAN.md §6)
export const FORBIDDEN = /실패|미달성|못\s*했|못\s*한|부족|반성|해야\s*(해|한다|돼)|대견|훌륭|대단|멋지|장하|해\s*봐[.!]?$|해\s*보자|하자[.!]?$/
// 글말 문체(~한다/~이다)로 끝나는 줄은 편지 첫 문장으로 어색해서 거른다
export const FORMAL = /[가-힣]다[.!]?$/

export type LetterHintRes = { suggestions: [string, string]; fallback: boolean }
