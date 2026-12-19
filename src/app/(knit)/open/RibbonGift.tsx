"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { GiftBox, WRAP_STYLES } from "@/components/GiftBox";
import { playTick } from "@/lib/sound";
import type { WrapColor } from "@/types";

/** 이만큼(px) 당기면 매듭이 풀린다 */
const PULL_DISTANCE = 130;
/** 당기기 전 리본 끈 길이. globals.css의 --tail-length 기본값과 같다 */
const TAIL_LENGTH = 78;
const TICKS = 4;

const BURST_COLORS = [
  "var(--snow)",
  "var(--butter)",
  "var(--snow)",
  "var(--strawberry)",
  "var(--snow)",
  "var(--gold-light)",
];

/** 리본 끈을 잡아당기면 매듭이 풀리고 상자가 열린다 */
export function RibbonGift({
  color,
  isOpen,
  soundOn,
  onOpen,
}: {
  color: WrapColor;
  isOpen: boolean;
  soundOn: boolean;
  onOpen: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; tick: number } | null>(null);

  // 손가락을 따라가는 동안에는 리렌더링 없이 CSS 변수만 바꾼다
  const setPull = (dx: number, dy: number) => {
    const style = rootRef.current?.style;
    const x = dx;
    const y = TAIL_LENGTH + dy;
    const progress = Math.min(Math.hypot(dx, dy) / PULL_DISTANCE, 1);
    style?.setProperty("--pull", String(progress));
    style?.setProperty("--tail-length", `${Math.hypot(x, y)}px`);
    style?.setProperty("--tail-angle", `${Math.atan2(-x, y)}rad`);
    return progress;
  };

  const handleDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isOpen || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "";
    drag.current = { x: event.clientX, y: event.clientY, tick: 0 };
  };

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    const progress = setPull(event.clientX - start.x, event.clientY - start.y);

    const tick = Math.floor(progress * TICKS);
    if (tick > start.tick && tick < TICKS) {
      start.tick = tick;
      navigator.vibrate?.(8);
      if (soundOn) playTick(tick);
    }
    if (progress === 1) {
      drag.current = null;
      navigator.vibrate?.([20, 40, 60]);
      onOpen();
    }
  };

  // 끝까지 당기지 않고 놓으면 제자리로 돌아간다
  const handleRelease = () => {
    if (!drag.current) return;
    drag.current = null;
    delete rootRef.current?.dataset.dragging;
    setPull(0, 0);
  };

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`ribbon-gift relative ${isOpen ? "" : "is-closed"}`}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleRelease}
      onPointerCancel={handleRelease}
    >
      {isOpen && <span className="open-glow" />}
      <GiftBox color={color} opening={isOpen} />
      <div
        className={`ribbon-tail ${isOpen ? "tail-off" : ""}`}
        style={{ background: WRAP_STYLES[color].knot }}
      >
        <span className="ribbon-bead">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </span>
      </div>
      {isOpen && <Burst />}
    </div>
  );
}

function Burst() {
  return (
    <>
      {Array.from({ length: 30 }, (_, i) => {
        // 위쪽으로 부채꼴(-160°~-20°)로 터진다
        const angle = ((-160 + (i * 140) / 29) * Math.PI) / 180;
        const distance = 130 + ((i * 53) % 110);
        const size = 8 + (i % 4) * 4;
        return (
          <span
            key={i}
            className="burst"
            style={
              {
                width: size,
                height: size,
                background: BURST_COLORS[i % BURST_COLORS.length],
                "--dx": `${Math.cos(angle) * distance}px`,
                "--dy": `${Math.sin(angle) * distance}px`,
              } as CSSProperties
            }
          />
        );
      })}
    </>
  );
}
