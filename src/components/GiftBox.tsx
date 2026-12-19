import type { CSSProperties } from "react";
import type { WrapColor } from "@/types";

interface WrapStyle {
  label: string;
  /** 포장지 고르는 동그라미 색 */
  swatch: string;
  src: string;
  /** 이미지 원본 비율 */
  w: number;
  h: number;
  /** 뚜껑 아랫단 위치 (0~1). 열리는 연출에서 여기서 위아래로 나눈다 */
  seam: number;
}

export const WRAP_STYLES: Record<WrapColor, WrapStyle> = {
  evergreen: {
    label: "올리브 그린",
    swatch: "#76933a",
    src: "/img/box-evergreen.webp",
    w: 660,
    h: 761,
    seam: 0.54,
  },
  knit: {
    label: "니트 레드",
    swatch: "#e03333",
    src: "/img/box-knit.webp",
    w: 660,
    h: 696,
    seam: 0.52,
  },
  gold: {
    label: "베이지",
    swatch: "#f0c88c",
    src: "/img/box-gold.webp",
    w: 660,
    h: 727,
    seam: 0.545,
  },
  cream: {
    label: "크림",
    swatch: "#f8f0e0",
    src: "/img/box-cream.webp",
    w: 660,
    h: 749,
    seam: 0.535,
  },
};

const WIDTH = 220;
const HEIGHT = 210;

/** 크로셰 선물 상자. 220×210 자리에 넣고 scale로 줄인다. */
export function GiftBox({
  color,
  scale = 1,
  opening = false,
}: {
  color: WrapColor;
  scale?: number;
  opening?: boolean;
}) {
  // 저장된 값이 예전 색이어도 깨지지 않게
  const box = WRAP_STYLES[color] ?? WRAP_STYLES.evergreen;
  const width = (HEIGHT * box.w) / box.h;
  const cut = box.seam * 100;

  const piece = (clip: string, className?: string, style?: CSSProperties) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={box.src}
      alt=""
      draggable={false}
      className={`sticker-img absolute inset-0 size-full ${className ?? ""}`}
      style={{ clipPath: clip, ...style }}
    />
  );

  return (
    <div
      aria-hidden="true"
      className="relative"
      style={{ width: WIDTH * scale, height: HEIGHT * scale }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})` }}
      >
        <div
          className="absolute top-0"
          style={{ left: (WIDTH - width) / 2, width, height: HEIGHT }}
        >
          {opening ? (
            <>
              {piece(`inset(${cut}% 0 0 0)`)}
              {piece(`inset(0 0 ${100 - cut}% 0)`, "lid-open", {
                transformOrigin: `20% ${cut}%`,
              })}
            </>
          ) : (
            piece("none")
          )}
        </div>
      </div>
    </div>
  );
}
