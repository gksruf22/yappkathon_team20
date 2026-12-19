"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { StepHeader } from "@/components/StepHeader";
import { ROUTES } from "@/lib/constants";
import { useToMyselfStore } from "@/store/useToMyselfStore";
import { DecideCard } from "./DecideCard";

export default function DecidePage() {
  const items = useToMyselfStore((state) => state.items);
  if (items.length === 0) redirect(ROUTES.empty);

  const undecided = items.filter((item) => !item.decision).length;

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
        <p className="text-[15px] leading-[1.6] text-cocoa-soft">
          이어가는 건 시작 카드로, 보관하는 건 그대로 상자에 들어가요. 내려놓은
          건 두고 가요.
        </p>
      </StepHeader>

      {items.map((item) => (
        <DecideCard key={item.id} item={item} />
      ))}

      <div className="mt-auto">
        {undecided > 0 ? (
          <button type="button" disabled className="btn-primary">
            {undecided}개만 더 정하면 돼요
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
