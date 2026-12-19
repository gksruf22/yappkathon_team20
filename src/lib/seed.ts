import { RIBBON_PRESETS } from "@/lib/constants";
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
    ribbon: RIBBON_PRESETS[0],
    wrapColor: "evergreen",
    letter:
      "다 끝내지 못했지만, 그래도 올해 꽤 잘 버텼어.\n오늘 하루는 아무것도 안 해도 돼.\n그냥 따뜻하게 있어.",
    packedAt: today,
  };
}
