"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useDialog } from "@/lib/useDialog";

const SEEN = "to-myself-intro";

const SLIDES: { title: string; body: ReactNode }[] = [
  {
    title: "12월이면 떠오르는 것",
    body: (
      <>
        <p>
          연초에 세운 목표는 연말이 되면 몇 개쯤 남아 있어요. 실패라고 부르기 싫어서 그냥
          덮어 두게 돼요.
        </p>
        <p>
          크리스마스엔 다들 선물을 주고받아요. 혼자 있으면 나만 빈손인 것 같고, 못 끝낸
          일만 눈에 들어와요.
        </p>
      </>
    ),
  },
  {
    title: "그래서 나한테 선물을 줘요",
    body: (
      <p>
        이 선물은 물건이 아니라 용기예요. 이어갈 용기, 내려놓을 용기요. 못 끝낸 목표는
        끝난 게 아니라 다음으로 넘어가는 거예요.
      </p>
    ),
  },
  {
    title: "이렇게 해요",
    body: (
      <ol className="flex flex-col gap-2">
        <li>
          <b className="font-title">1. 못 끝낸 목표 적기</b>
          <br />
          <span className="text-cocoa-soft">아직 끝내지 못한 것만 적어요.</span>
        </li>
        <li>
          <b className="font-title">2. 하나씩 정하기</b>
          <br />
          <span className="text-cocoa-soft">이어가기, 보관하기, 내려놓기 중에 골라요.</span>
        </li>
        <li>
          <b className="font-title">3. 상자에 포장하기</b>
          <br />
          <span className="text-cocoa-soft">나에게 편지를 쓰고, 12/25에 열어요.</span>
        </li>
      </ol>
    ),
  },
  {
    title: "혼자지만 혼자가 아니에요",
    body: (
      <>
        <p>
          구글로 로그인하면 내 트리가 생겨요. 다른 사람이 적어 둔 이야기를 읽고 익명으로
          선물을 놓을 수 있고, 내 트리 아래에도 선물이 쌓여요.
        </p>
        <p className="text-sm text-cocoa-soft">
          목표 목록은 공개되지 않아요. 직접 쓴 한 줄만 보여요.
        </p>
      </>
    ),
  },
];

/** 첫 방문에 자동으로 뜨는 소개. 넘겨서 보고, 홈의 링크로 다시 볼 수 있다. */
export function IntroModal() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 저장된 값은 마운트 뒤에만 읽을 수 있다
    if (!localStorage.getItem(SEEN)) setOpen(true);
  }, []);

  const close = () => {
    localStorage.setItem(SEEN, "1");
    setOpen(false);
    setI(0);
  };
  const ref = useDialog<HTMLDivElement>(open, close);
  const last = i === SLIDES.length - 1;
  const go = (n: number) => setI(Math.min(SLIDES.length - 1, Math.max(0, n)));

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="link-on-knit flex items-center justify-center">
        왜 이런 서비스를 만들었나요?
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-[22px]" onClick={close}>
          <div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-roledescription="carousel"
            aria-labelledby="intro-title"
            className="tag flex w-full max-w-[340px] flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(i + 1);
              if (e.key === "ArrowLeft") go(i - 1);
            }}
          >
            <button
              type="button"
              onClick={close}
              aria-label="소개 닫기"
              className="absolute right-2 top-2 min-h-11 min-w-11 font-title text-lg"
            >
              ✕
            </button>
            <div className="flex min-h-[250px] flex-col gap-3 pt-3 leading-[1.7]" aria-live="polite">
              <p className="text-sm text-berry">
                {i + 1} / {SLIDES.length}
              </p>
              <h2 id="intro-title" className="font-title text-xl leading-[1.35]">
                {SLIDES[i].title}
              </h2>
              {SLIDES[i].body}
            </div>
            <div className="flex items-center justify-between gap-2">
              <button type="button" onClick={() => go(i - 1)} disabled={i === 0} className="min-h-11 min-w-16 text-sm underline underline-offset-4 disabled:opacity-0">
                이전
              </button>
              <div className="flex gap-2" aria-hidden="true">
                {SLIDES.map((_, n) => (
                  <span key={n} className={`h-2 w-2 border-2 border-ink ${n === i ? "bg-ink" : "bg-transparent"}`} />
                ))}
              </div>
              <button type="button" onClick={() => (last ? close() : go(i + 1))} className="min-h-11 min-w-16 text-right font-title text-sm underline underline-offset-4">
                {last ? "시작하기" : "다음"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
