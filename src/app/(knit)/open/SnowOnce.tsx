"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const FLAKE_COUNT = 28;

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
      {visible &&
        // pop 애니메이션의 transform 안에서는 fixed가 화면 기준이 아니게 된다
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden"
          >
            {Array.from({ length: FLAKE_COUNT }, (_, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src="/img/snowflake.webp"
                alt=""
                className="snow-once"
                style={{
                  left: `${(i * 37) % 100}%`,
                  width: 14 + (i % 4) * 5,
                  animationDuration: `${2.6 + (i % 5) * 0.5}s`,
                  animationDelay: `${(i % 7) * 0.18}s`,
                }}
              />
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
