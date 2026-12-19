import Link from "next/link";
import type { ReactNode } from "react";
import { ClientOnly } from "@/components/ClientOnly";
import { ROUTES } from "@/lib/constants";

export default function FlowLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="pb-8">
        <Link href={ROUTES.home} className="text-sm font-bold tracking-wide">
          TO. MYSELF
        </Link>
      </header>
      <ClientOnly>{children}</ClientOnly>
    </>
  );
}
