import type { Decision } from "@/types";

/** 데모 모드. false로 바꾸면 "12/25로 건너뛰기"가 사라지고 날짜 잠금만 남는다. */
export const DEMO_MODE: boolean = true;

export const OPEN_DATE = "2026-12-25";

export const HASHTAG = "#ToMyself";

export const ROUTES = {
  home: "/",
  empty: "/empty",
  decide: "/decide",
  wrap: "/wrap",
  tree: "/tree",
  open: "/open",
  share: "/share",
  login: "/login",
  gift: "/gift",
} as const;

export const SUGGESTED_ITEMS = [
  "영어 공부",
  "운동",
  "자주 연락하기",
  "악기 배우기",
  "방 정리",
  "책 읽기",
];

export const DECISIONS: { value: Decision; label: string; pill: string }[] = [
  { value: "CONTINUE", label: "이어가기", pill: "pill-continue" },
  { value: "KEEP", label: "보관하기", pill: "pill-keep" },
  { value: "LET_GO", label: "내려놓기", pill: "pill-letgo" },
];

export const RIBBON_PRESETS = [
  "아무것도 하지 않아도 되는 하루",
  "더 이상 자책하지 않을 자유",
  "다시 시작할 수 있는 기회",
  "나를 위한 작은 도전",
  "올해도 꽤 잘 버텼다는 인정",
];

/** 익명으로 보내는 선물의 한 줄 */
export const GIFT_LINES = [
  "이어갈 용기 한 줌을 보내요",
  "놓아주는 것도 용기예요",
  "천천히 이어가도 돼요",
  "올해도 여기까지 왔어요",
  "내년의 작은 첫걸음을 응원해요",
] as const;
