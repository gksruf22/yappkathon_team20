import { ClientOnly } from "@/components/ClientOnly";
import { Dday } from "@/components/Dday";
import { HomeSwitch } from "@/components/HomeSwitch";
import { GiftBox } from "@/components/GiftBox";
import { KnitScreen } from "@/components/KnitScreen";
import { SkipToChristmas } from "@/components/SkipToChristmas";
import { StartButton } from "@/components/StartButton";

export default function HomePage() {
  return (
    <KnitScreen>
      <ClientOnly>
      <HomeSwitch>
      <main id="main" className="relative flex flex-1 flex-col items-center px-[22px] pb-[30px] pt-11">
        <span className="chip">올해의 마지막 선물</span>
        <h1 className="logo mt-4">TO. MYSELF</h1>

        <div className="relative mt-[30px]">
          <div className="bob">
            <GiftBox color="evergreen" scale={1} />
          </div>
          <span className="dday absolute left-[173px] top-[72px]">
            <ClientOnly>
              <Dday />
            </ClientOnly>
          </span>
        </div>

        <div className="min-h-12 flex-1" />

        <div className="tag mb-7 flex w-full max-w-[330px] flex-col px-4 items-center gap-1.5 text-center">
          <span
            aria-hidden="true"
            className="absolute -top-[30px] left-1/2 h-10 w-0.5 -translate-x-1/2 bg-gold-light"
          />
          <span className="font-title text-sm text-berry">
            TO. 나 / FROM. 나
          </span>
          <p className="font-title text-[22px] leading-[1.35]">
            이번 크리스마스 선물은
            <br />
            나한테 받기로 했다.
          </p>
          <p className="text-sm leading-[1.6] text-cocoa-soft">
            다들 선물을 주고받는 날, 나는 나에게 용기를 줘요.
            <br />
            못 이룬 목표를 이어갈 용기, 놓아줄 용기.
          </p>
          <ol className="mt-1 flex flex-wrap items-center justify-center gap-2 font-title text-sm">
            {["적기", "정하기", "포장하기"].map((step, i) => (
              <li key={step} className="border-2 border-ink bg-butter px-2 py-0.5">
                {i + 1} {step}
              </li>
            ))}
          </ol>
          <p className="text-sm text-cocoa-soft">포장한 상자는 12/25에 열려요.</p>
        </div>

        <div className="flex w-full flex-col gap-3">
          <StartButton />
          <SkipToChristmas />
        </div>
      </main>
      </HomeSwitch>
      </ClientOnly>
    </KnitScreen>
  );
}
