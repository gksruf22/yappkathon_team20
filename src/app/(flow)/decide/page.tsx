import { ComingSoon } from "@/components/ComingSoon";
import { StepPage } from "@/components/StepPage";
import { ROUTES } from "@/lib/constants";

export default function DecidePage() {
  return (
    <StepPage
      title="어떻게 할까요?"
      description="하나씩 이어가기, 보관하기, 내려놓기 중에서 골라보세요."
      prev={{ href: ROUTES.empty, label: "이전" }}
      next={{ href: ROUTES.gift, label: "다음" }}
    >
      <ComingSoon
        items={[
          "항목별 이어가기 / 보관하기 / 내려놓기",
          "이어가기: 내년의 작은 첫걸음 입력",
          "보관하기·내려놓기 연출",
        ]}
      />
    </StepPage>
  );
}
