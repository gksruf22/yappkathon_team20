import { INK, BOX_PALETTES, box, type Cell, type Sprite } from "@/lib/pixelart";
import type { WrapColor } from "@/types";
import { PixelSprite } from "./PixelSprite";

export const WRAP_STYLES: Record<WrapColor, { label: string; swatch: string; knot: string }> = {
  evergreen: { label: "올리브 그린", swatch: BOX_PALETTES.evergreen.body, knot: BOX_PALETTES.evergreen.ribbon },
  knit: { label: "니트 레드", swatch: BOX_PALETTES.knit.body, knot: BOX_PALETTES.knit.ribbon },
  gold: { label: "베이지", swatch: BOX_PALETTES.gold.body, knot: BOX_PALETTES.gold.ribbon },
  cream: { label: "크림", swatch: BOX_PALETTES.cream.body, knot: BOX_PALETTES.cream.ribbon },
};

const BOXES = Object.fromEntries(
  Object.entries(BOX_PALETTES).map(([k, p]) => [k, box(p)]),
) as Record<WrapColor, Sprite>;

/** 열릴 때 위(뚜껑·리본)와 아래(몸통)로 나눈다. 잘린 면에는 윤곽선을 긋는다. */
function split(s: Sprite) {
  const seam = s.seam ?? Math.floor(s.h / 2);
  const line = (y: number, x0: number, x1: number): Cell[] =>
    Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, y, INK]);
  return {
    top: { ...s, cells: [...s.cells.filter((c) => c[1] < seam), ...line(seam - 1, 1, s.w - 2)] },
    bottom: { ...s, cells: [...s.cells.filter((c) => c[1] >= seam), ...line(seam, 3, s.w - 4)] },
  };
}

const PX = 8;
const WIDTH = 220;
const HEIGHT = 210;

/** 픽셀 선물 상자. 220×210 자리에 넣고 scale로 줄인다. */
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
  const sprite = BOXES[color] ?? BOXES.evergreen;
  const parts = opening ? split(sprite) : null;
  const w = sprite.w * PX;
  const h = sprite.h * PX;

  return (
    <div aria-hidden="true" className="relative" style={{ width: WIDTH * scale, height: HEIGHT * scale }}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})` }}
      >
        <div className="absolute" style={{ left: (WIDTH - w) / 2, top: HEIGHT - h, width: w, height: h }}>
          {parts ? (
            <>
              <PixelSprite sprite={parts.bottom} px={PX} className="absolute inset-0" />
              <PixelSprite sprite={parts.top} px={PX} className="lid-open absolute inset-0" />
            </>
          ) : (
            <PixelSprite sprite={sprite} px={PX} />
          )}
        </div>
      </div>
    </div>
  );
}
