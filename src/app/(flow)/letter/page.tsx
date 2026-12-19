import { ComingSoon } from "@/components/ComingSoon";
import { StepPage } from "@/components/StepPage";
import { ROUTES } from "@/lib/constants";

export default function LetterPage() {
  return (
    <StepPage
      title="나에게 쓰는 편지"
      description="한 봉투에 카드 두 장을 담아요."
      prev={{ href: ROUTES.gift, label: "이전" }}
      next={{ href: ROUTES.tree, label: "다음" }}
    >
      <ComingSoon
        items={[
          "카드 A: 올해의 나에게",
          "카드 B: 미래의 나에게",
          "카드 B 도착일 선택",
        ]}
      />
    </StepPage>
  );
}
