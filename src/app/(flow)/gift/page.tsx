import { ComingSoon } from "@/components/ComingSoon";
import { StepPage } from "@/components/StepPage";
import { ROUTES } from "@/lib/constants";

export default function GiftPage() {
  return (
    <StepPage
      title="나에게 줄 선물"
      description="올해의 나에게 어떤 선물을 건네고 싶나요?"
      prev={{ href: ROUTES.decide, label: "이전" }}
      next={{ href: ROUTES.letter, label: "다음" }}
    >
      <ComingSoon
        items={[
          "선물 프리셋 + 직접 쓰기",
          "포장지 색 선택",
        ]}
      />
    </StepPage>
  );
}
