import Link from "next/link";
import { ClientOnly } from "@/components/ClientOnly";
import { ChristmasDday } from "@/components/ChristmasDday";
import { DemoControls } from "@/components/DemoControls";
import { DEMO_MODE, ROUTES } from "@/lib/constants";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
        <p className="h-6 font-semibold text-berry">
          <ClientOnly>
            <ChristmasDday />
          </ClientOnly>
        </p>
        <h1 className="text-4xl font-bold tracking-tight">TO. MYSELF</h1>
        <p className="leading-7 text-muted">
          올해를 완성하지 못했어도,
          <br />
          나에게 선물할 자격은 충분하니까.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <Link
          href={ROUTES.empty}
          className="rounded-full bg-berry py-4 text-center font-semibold text-white"
        >
          시작하기
        </Link>
        {DEMO_MODE && <DemoControls />}
      </div>
    </main>
  );
}
