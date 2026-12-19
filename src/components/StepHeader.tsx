import Link from "next/link";
import type { ReactNode } from "react";
import { BackIcon } from "@/components/icons";

/** 비우기 · 정하기 · 포장하기 상단: 뒤로, 진행 점, 제목 */
export function StepHeader({
  step,
  label,
  title,
  backHref,
  children,
}: {
  step: 1 | 2 | 3;
  /** 없으면 "1. 제목"처럼 번호를 제목 앞에 붙인다 */
  label?: string;
  title: ReactNode;
  backHref: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <Link
          href={backHref}
          aria-label="뒤로"
          className="btn-icon"
        >
          <BackIcon />
        </Link>
        <div role="img" aria-label={`3단계 중 ${step}단계`} className="flex gap-1.5">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`h-2 ${n === step ? "w-7" : "w-2"} ${
                n <= step ? "bg-butter" : "bg-snow/40"
              }`}
            />
          ))}
        </div>
        <span className="w-11" />
      </div>
      <div className="flex flex-col gap-2">
        {label && (
          <span className="font-title text-[15px] text-butter">
            {step}. {label}
          </span>
        )}
        <h1 className="font-title text-[22px] leading-[1.35]">
          {!label && `${step}. `}
          {title}
        </h1>
        {children}
      </div>
    </header>
  );
}
