import type { Box, ReceivedGift, WrapColor } from "@/types";

export function createSeed(today: string): Box {
  return {
    items: [
      {
        id: "seed-1",
        title: "영어 공부",
        decision: "CONTINUE",
        firstStep: "매일 단어 5개만 보기",
      },
      {
        id: "seed-2",
        title: "운동",
        decision: "CONTINUE",
        firstStep: "일요일마다 동네 한 바퀴",
      },
      { id: "seed-3", title: "기타 배우기", decision: "KEEP" },
      { id: "seed-4", title: "블로그 꾸준히 쓰기", decision: "LET_GO" },
    ],
    wrapColor: "evergreen",
    story: "",
    letter:
      "올해 다 못 끝냈어. 그래도 여기까지 왔네.\n오늘은 일 얘기 말고 따뜻한 거 먹자.",
    packedAt: today,
  };
}

/** 서버가 없을 때 보여 주는, 서비스가 보낸 선물 */
export const createSeedGifts = (): ReceivedGift[] =>
  [
    ["knit", "연말엔 다들 한두 개쯤 남겨 둬요"],
    ["gold", "놓은 목표도 한 해의 일부예요"],
    ["cream", "내년 일은 내년의 내가 이어서 해요"],
  ].map(([wrapColor, line], i) => ({
    id: `seed-gift-${i}`,
    wrapColor: wrapColor as WrapColor,
    line,
    from: "이 서비스",
    openedAt: null,
  }));
