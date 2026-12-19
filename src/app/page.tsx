import { ClientOnly } from "@/components/ClientOnly";
import { Dday } from "@/components/Dday";
import { GiftBox } from "@/components/GiftBox";
import { KnitScreen } from "@/components/KnitScreen";
import { SkipToChristmas } from "@/components/SkipToChristmas";
import { StartButton } from "@/components/StartButton";

export default function HomePage() {
  return (
    <KnitScreen>
      <Decorations />
      <main className="relative flex flex-1 flex-col items-center px-[22px] pb-[30px] pt-11">
        <span className="chip">올해의 마지막 선물</span>
        <h1 className="logo mt-4 -rotate-4">TO. MYSELF</h1>

        <div className="relative mt-[30px]">
          <div className="bob">
            <GiftBox color="evergreen" />
          </div>
          <span className="dday absolute left-[173px] top-[72px]">
            <ClientOnly>
              <Dday />
            </ClientOnly>
          </span>
        </div>

        <div className="min-h-12 flex-1" />

        <div className="tag mb-7 flex w-[300px] flex-col items-center gap-1.5 text-center">
          <span
            aria-hidden="true"
            className="absolute -top-[30px] left-1/2 h-10 w-0.5 -translate-x-1/2 bg-gold-light"
          />
          <span className="font-title text-[13px] text-berry">
            TO. 나 · FROM. 나
          </span>
          <p className="font-title text-[22px] leading-[1.35]">
            이번 크리스마스 선물은
            <br />
            나한테 받기로 했다.
          </p>
          <p className="text-sm leading-[1.6] text-cocoa-soft">
            올해 끝내지 못한 일들을 정리해
            <br />
            상자에 포장하고, 크리스마스에 열어봐요.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3">
          <StartButton />
          <SkipToChristmas />
        </div>
      </main>
    </KnitScreen>
  );
}

function Decorations() {
  const base = "absolute";
  return (
    <div aria-hidden="true">
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src="/img/snowflake.webp"
        alt=""
        className={`${base} right-[26px] top-[104px] w-10`}
      />
      <img
        src="/img/reindeer.webp"
        alt=""
        className={`${base} sticker-img left-2 top-[210px] w-[72px] -rotate-6`}
      />
      <img
        src="/img/stocking.webp"
        alt=""
        className={`${base} sticker-img left-[14px] top-[320px] w-[52px] rotate-6`}
      />
      <img
        src="/img/gingerbread.webp"
        alt=""
        className={`${base} sticker-img right-2 top-[352px] w-[64px] rotate-6`}
      />
      {/* eslint-enable @next/next/no-img-element */}
    </div>
  );
}
