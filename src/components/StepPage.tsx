import Link from "next/link";
import type { ReactNode } from "react";

interface StepLink {
  href: string;
  label: string;
}

/** 비우기~공유 화면의 공통 골격: 제목, 본문, 이전/다음 이동 */
export function StepPage({
  title,
  description,
  prev,
  next,
  children,
}: {
  title: string;
  description: string;
  prev?: StepLink;
  next?: StepLink;
  children: ReactNode;
}) {
  return (
    <main className="flex flex-1 flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="leading-7 text-muted">{description}</p>
      </div>
      <div className="flex flex-1 flex-col">{children}</div>
      <nav className="flex gap-3">
        {prev && (
          <Link
            href={prev.href}
            className="flex-1 rounded-full border border-line py-4 text-center font-semibold"
          >
            {prev.label}
          </Link>
        )}
        {next && (
          <Link
            href={next.href}
            className="flex-1 rounded-full bg-berry py-4 text-center font-semibold text-white"
          >
            {next.label}
          </Link>
        )}
      </nav>
    </main>
  );
}
