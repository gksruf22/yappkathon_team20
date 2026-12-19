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
  const ball = "sticker absolute rounded-full [--sticker-border:3px]";
  return (
    <div aria-hidden="true">
      <span className={`${ball} right-[54px] top-[60px] size-9 bg-butter`} />
      <span className={`${ball} left-[26px] top-[300px] size-8 bg-berry`} />
      <span className={`${ball} left-[46px] top-[286px] size-6 bg-berry`} />
      <span
        className={`${ball} right-8 top-[350px] h-[34px] w-10 rotate-12`}
        style={{
          borderRadius: 12,
          background:
            "linear-gradient(90deg, transparent 40%, var(--gold-light) 40% 60%, transparent 60%), var(--evergreen)",
        }}
      />
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--snow)"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="absolute left-10 top-[200px]"
      >
        <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
      </svg>
    </div>
  );
}
