"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * 고정 크기(width × height)로 그린 장면을 화면 폭이 모자랄 때만 비율대로 줄인다.
 * 360px 화면에서 트리 장면, 공유 카드가 잘리지 않게 한다. 더 넓으면 원래 크기 그대로.
 */
export function ScaleToFit({
  width,
  height,
  children,
  className = "",
}: {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) =>
      setScale(Math.min(1, entry.contentRect.width / width)),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={`w-full ${className}`}>
      <div className="mx-auto" style={{ width: width * scale, height: height * scale }}>
        <div
          className="relative origin-top-left"
          style={{ width, height, transform: scale < 1 ? `scale(${scale})` : undefined }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
