import { getOpenDatePresets } from "@/lib/date";
import type { Gift, Item, Letter } from "@/types";

export function createSeed(today: string): {
  items: Item[];
  gift: Gift;
  letter: Letter;
} {
  return {
    items: [
      {
        id: "seed-1",
        title: "영어 공부",
        decision: "CONTINUE",
        firstStep: "좋아하는 영화 한 장면 따라 말해보기",
      },
      {
        id: "seed-2",
        title: "기타 배우기",
        reason: "바쁜 날이 많았어",
        decision: "KEEP",
      },
      { id: "seed-3", title: "매일 운동하기", decision: "LET_GO" },
    ],
    gift: { text: "아무것도 하지 않아도 되는 하루", wrapColor: "berry" },
    letter: {
      toThisYear: "올해도 여기까지 오느라 정말 수고했어.",
      wishNextYear: "한 달에 한 번은 나를 위한 저녁 보내기",
      toFuture: "지금의 너는 어떤 계절을 지나고 있어? 여전히 응원하고 있어.",
      openDate: getOpenDatePresets(today)[0].date,
    },
  };
}
