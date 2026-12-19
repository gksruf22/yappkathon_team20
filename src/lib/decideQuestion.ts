// decide-question API용 폴백과 출력 필터. 규칙은 letter-hint와 같다: 판단·조언 없이 질문만.
import { FORBIDDEN } from '@/lib/letterHint'

export const FALLBACK_QUESTIONS: [string, string] = [
  '이 일, 지금도 내가 하고 싶은 건가요?',
  '이어간다면, 이번 주에 할 수 있는 가장 작은 일은 뭘까요?',
]

export type DecideQuestionRes = { questions: [string, string]; fallback: boolean }

export const validQuestions = (lines: string[]) =>
  lines.length === 2 && lines.every((l) => l.endsWith('?') && l.length <= 45 && !FORBIDDEN.test(l))
