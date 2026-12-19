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

/** 이야기와 응원의 말에서 막는 말. 서버(supabase/story.sql)와 같은 목록이다. */
export const BLOCKED_WORDS = /씨발|시발|병신|지랄|꺼져|죽어|죽고|자살|쓰레기/;
