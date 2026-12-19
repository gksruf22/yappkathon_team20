import type { Box } from "@/types";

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
