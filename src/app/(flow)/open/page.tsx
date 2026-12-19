"use client";

import { ComingSoon } from "@/components/ComingSoon";
import { StepPage } from "@/components/StepPage";
import { ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { canOpenGift, useToMyselfStore } from "@/store/useToMyselfStore";

export default function OpenPage() {
  const canOpen = useToMyselfStore((state) => canOpenGift(state, getToday()));

  if (!canOpen) {
    return (
      <StepPage
        title="아직 열 수 없어요"
        description="선물은 크리스마스에 열어볼 수 있어요."
        prev={{ href: ROUTES.tree, label: "트리 아래로" }}
      >
        {null}
      </StepPage>
    );
  }

  return (
    <StepPage
      title="나에게 도착한 선물"
      description="올해의 내가 포장해 둔 선물이에요."
      prev={{ href: ROUTES.tree, label: "이전" }}
      next={{ href: ROUTES.share, label: "선물 카드 만들기" }}
    >
      <ComingSoon
        items={[
          "상자 열기 연출",
          "카드 A 펼치기",
          "내려놓은 것들이 사라지는 요약",
          "카드 B 봉인 중, D-N 표시",
        ]}
      />
    </StepPage>
  );
}
