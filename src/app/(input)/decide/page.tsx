"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { StepHeader } from "@/components/StepHeader";
import { ROUTES } from "@/lib/constants";
import { useToMyselfStore } from "@/store/useToMyselfStore";
import { DecideCard, decideCardId } from "./DecideCard";

export default function DecidePage() {
  const items = useToMyselfStore((state) => state.items);
  if (items.length === 0) redirect(ROUTES.empty);

  const undecided = items.filter((item) => !item.decision);

  // 아직 정하지 않은 항목으로 데려가고, 첫 선택 버튼에 포커스를 둔다
  const goToUndecided = () => {
    const card = document.getElementById(decideCardId(undecided[0].id));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    card?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    card?.querySelector("button")?.focus({ preventScroll: true });
  };

  return (
    <>
      <StepHeader
        step={2}
        label="정하기"
        backHref={ROUTES.empty}
        title={
          <>
            하나씩, 어떻게 할지
            <br />
            정해볼까요
          </>
        }
      >
        <div className="flex flex-col gap-2 text-[15px] leading-[1.6] text-cream">
          <p>못 이룬 목표마다, 나에게 줄 용기를 하나 골라요.</p>
          <ul className="flex flex-col gap-1">
            <li>
              <span className="text-butter">이어가기</span> 다시 해볼 용기.
              내년의 작은 첫걸음이 돼요
            </li>
            <li>
              <span className="text-butter">보관하기</span> 잠시 둘 용기. 그대로
              상자에 들어가요
            </li>
            <li>
              <span className="text-butter">내려놓기</span> 놓아줄 용기. 눈처럼
              사라지고 상자에 넣지 않아요
            </li>
          </ul>
        </div>
      </StepHeader>

      {items.map((item) => (
        <DecideCard key={item.id} item={item} />
      ))}

      <div className="cta-dock mt-auto">
        {undecided.length > 0 ? (
          <button
            type="button"
            data-pending=""
            onClick={goToUndecided}
            className="btn-primary"
          >
            {undecided.length}개만 더 정하면 돼요
          </button>
        ) : (
          <Link href={ROUTES.wrap} className="btn-primary">
            이제 포장하러 가기
          </Link>
        )}
      </div>
    </>
  );
}
