import { ComingSoon } from "@/components/ComingSoon";
import { StepPage } from "@/components/StepPage";
import { ROUTES } from "@/lib/constants";

export default function EmptyPage() {
  return (
    <StepPage
      title="아직 끝내지 못한 일"
      description="마음에 남아 있는 일을 편하게 적어보세요. 비워두어도 괜찮아요."
      prev={{ href: ROUTES.home, label: "이전" }}
      next={{ href: ROUTES.decide, label: "다음" }}
    >
      <ComingSoon
        items={[
          "추천 카드로 추가",
          "직접 입력 + 이유 한 줄(선택)",
          "항목 목록 수정·삭제",
        ]}
      />
    </StepPage>
  );
}
