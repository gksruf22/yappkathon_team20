import type { CSSProperties } from "react";
import {
  gingerbread,
  moon,
  reindeer,
  santa,
  snowflake,
  snowman,
  stocking,
  tree,
  type Cell,
  type Sprite,
} from "@/lib/pixelart";

/** 스프라이트는 한 번만 만든다 */
export const SPRITES = {
  tree: tree(),
  santa: santa(),
  reindeer: reindeer(),
  gingerbread: gingerbread(),
  stocking: stocking(),
  snowflake: snowflake(),
  snowman: snowman(),
  moon: moon(),
};

/** 같은 줄에서 이어진 같은 색 칸은 사각형 하나로 합친다 */
function runs(cells: Cell[]) {
  const out: { x: number; y: number; w: number; c: string }[] = [];
  for (const [x, y, c] of cells) {
    const last = out[out.length - 1];
    if (last && last.y === y && last.c === c && last.x + last.w === x) last.w++;
    else out.push({ x, y, w: 1, c });
  }
  return out;
}

/** 칸 하나를 px 화면 픽셀로 그린다. 정수 px에서 가장 선명하다. */
export function PixelSprite({
  sprite,
  px = 4,
  className,
  style,
}: {
  sprite: Sprite;
  px?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      width={sprite.w * px}
      height={sprite.h * px}
      viewBox={`0 0 ${sprite.w} ${sprite.h}`}
      shapeRendering="crispEdges"
      className={className}
      style={{ display: "block", ...style }}
    >
      {runs(sprite.cells).map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.c} />
      ))}
    </svg>
  );
}
