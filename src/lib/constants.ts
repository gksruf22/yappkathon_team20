import type { Decision, WrapColor } from "@/types";

/** 데모 모드. false로 바꾸면 12/25 잠금이 정식 규칙대로 동작한다. */
export const DEMO_MODE: boolean = true;

export const HASHTAG = "#ToMyself";

export const ROUTES = {
  home: "/",
  empty: "/empty",
  decide: "/decide",
  gift: "/gift",
  letter: "/letter",
  tree: "/tree",
  open: "/open",
  share: "/share",
} as const;

export const SUGGESTED_ITEMS = [
  "영어 공부",
  "운동",
  "연락",
  "악기",
  "정리",
] as const;

export const DECISION_LABELS: Record<Decision, string> = {
  CONTINUE: "이어가기",
  KEEP: "보관하기",
  LET_GO: "내려놓기",
};

// 기획안의 "프리셋 6개"는 아래 5개 + 직접 쓰기
export const GIFT_PRESETS = [
  "다시 시작할 수 있는 기회",
  "아무것도 하지 않아도 되는 하루",
  "더 이상 자책하지 않을 자유",
  "나를 위한 작은 도전",
  "지금까지 잘 버텨왔다는 인정",
] as const;

export const WRAP_COLORS: Record<WrapColor, { label: string; hex: string }> = {
  berry: { label: "베리", hex: "#b3394a" },
  forest: { label: "포레스트", hex: "#2f5d4a" },
  gold: { label: "골드", hex: "#d9a441" },
  night: { label: "나이트", hex: "#27375c" },
};
