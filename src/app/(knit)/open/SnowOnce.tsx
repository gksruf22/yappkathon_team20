"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PixelSprite, SPRITES } from "@/components/PixelSprite";

/** 화면 전체에 눈이 한 번 쏟아진다 */
export function SnowShower({ count, delay = 0 }: { count: number; delay?: number }) {
  // pop 애니메이션의 transform 안에서는 fixed가 화면 기준이 아니게 되므로 body에 그린다
  return createPortal(
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <PixelSprite
          key={i}
          sprite={SPRITES.snowflake}
          px={i % 3 === 0 ? 3 : 2}
          className="snow-once"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDuration: `${2.6 + (i % 5) * 0.5}s`,
            animationDelay: `${delay + (i % 7) * 0.18}s`,
          }}
        />
      ))}
    </div>,
    document.body,
  );
}

/** 이 자리가 화면에 들어오면 눈이 한 번 더 내린다 */
export function SnowOnce() {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="size-px" />
      {visible && <SnowShower count={28} />}
    </>
  );
}
