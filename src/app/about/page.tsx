import Link from "next/link";
import { ClientOnly } from "@/components/ClientOnly";
import { GiftBox } from "@/components/GiftBox";
import { KnitScreen } from "@/components/KnitScreen";
import { StartButton } from "@/components/StartButton";
import { ROUTES } from "@/lib/constants";

export const metadata = { title: "TO. MYSELF — 왜 만들었나요" };

const STEPS = [
  ["못 끝낸 목표 적기", "연초에 세운 목표 중 아직 끝내지 못한 것만 적어요."],
  ["하나씩 정하기", "이어가기, 보관하기, 내려놓기 중 하나를 골라요."],
  ["상자에 포장하기", "포장지를 고르고, 열어볼 나에게 편지를 써요. 상자는 12/25에 열려요."],
] as const;

export default function AboutPage() {
  return (
    <KnitScreen>
      <main id="main" className="flex flex-col items-center gap-6 px-[22px] pb-10 pt-11">
        <span className="chip">TO. MYSELF</span>
        <h1 className="tag text-center font-title text-[22px] leading-[1.4]">
          못 끝낸 목표를
          <br />
          끝났다고 하지 않아도 돼요
        </h1>
        <div className="bob">
          <GiftBox color="evergreen" scale={0.8} />
        </div>

        <section className="tag flex flex-col gap-2 leading-[1.7]">
          <h2 className="font-title text-lg">12월이면 떠오르는 것</h2>
          <p>
            연초에 세운 목표는 연말이 되면 몇 개쯤 남아 있어요. 실패라고 부르기 싫어서
            그냥 덮어 두게 돼요.
          </p>
          <p>
            크리스마스엔 다들 선물을 주고받아요. 혼자 있으면 그 사이에서 나만 빈손인
            것 같고, 못 끝낸 일만 눈에 들어와요.
          </p>
        </section>

        <section className="tag flex flex-col gap-2 leading-[1.7]">
          <h2 className="font-title text-lg">그래서 나한테 선물을 줘요</h2>
          <p>
            이 선물은 물건이 아니라 용기예요. 이어갈 용기, 내려놓을 용기요. 못 끝낸
            목표는 끝난 게 아니라 다음으로 넘어가는 거예요.
          </p>
        </section>

        <section className="tag flex flex-col gap-3 leading-[1.6]">
          <h2 className="font-title text-lg">이렇게 해요</h2>
          <ol className="flex flex-col gap-3">
            {STEPS.map(([title, desc], i) => (
              <li key={title}>
                <b className="font-title">
                  {i + 1}. {title}
                </b>
                <br />
                <span className="text-cocoa-soft">{desc}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="tag flex flex-col gap-2 leading-[1.7]">
          <h2 className="font-title text-lg">혼자지만 혼자가 아니에요</h2>
          <p>
            구글로 로그인하면 내 트리가 생겨요. 다른 사람의 트리를 둘러보고, 그 사람이
            적어 둔 이야기를 읽은 뒤 익명으로 선물을 놓을 수 있어요. 내 트리 아래에도
            선물이 쌓여요.
          </p>
          <p className="text-sm text-cocoa-soft">
            목표 목록은 공개되지 않아요. 직접 쓴 한 줄만 보이고, 이름과 이메일은 보이지
            않아요.
          </p>
        </section>

        <div className="flex w-full flex-col gap-3">
          <ClientOnly>
            <StartButton />
          </ClientOnly>
          <Link href={ROUTES.home} className="link-on-knit justify-center self-center flex items-center">
            홈으로
          </Link>
        </div>
      </main>
    </KnitScreen>
  );
}
