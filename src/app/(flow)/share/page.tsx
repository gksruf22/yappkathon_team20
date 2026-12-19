import { ComingSoon } from "@/components/ComingSoon";
import { StepPage } from "@/components/StepPage";
import { ROUTES } from "@/lib/constants";

export default function SharePage() {
  return (
    <StepPage
      title="선물 카드"
      description="선물 문구와 편지 한 줄만 담겨요. 끝내지 못한 일은 담기지 않아요."
      prev={{ href: ROUTES.open, label: "이전" }}
    >
      <ComingSoon
        items={[
          "선물 카드 미리보기",
          "PNG 이미지 저장 (html-to-image)",
          "해시태그 복사",
        ]}
      />
    </StepPage>
  );
}
