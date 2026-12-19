import type { CSSProperties } from "react";
import type { WrapColor } from "@/types";

interface WrapStyle {
  label: string;
  body: string;
  lid: string;
  ribbon: string;
  knot: string;
  cheek: string;
}

// tokens.css의 색만 조합한다
export const WRAP_STYLES: Record<WrapColor, WrapStyle> = {
  evergreen: {
    label: "에버그린",
    body: "var(--evergreen)",
    lid: "var(--evergreen-light)",
    ribbon: "var(--gold-light)",
    knot: "var(--gold)",
    cheek: "var(--strawberry)",
  },
  knit: {
    label: "니트 레드",
    body: "var(--knit-red)",
    lid: "var(--knit-red-stitch)",
    ribbon: "var(--gold-light)",
    knot: "var(--gold)",
    cheek: "var(--strawberry)",
  },
  gold: {
    label: "골드",
    body: "var(--gold)",
    lid: "var(--gold-light)",
    ribbon: "var(--knit-red)",
    knot: "var(--berry)",
    cheek: "var(--strawberry)",
  },
  cream: {
    label: "크림",
    body: "var(--cream)",
    lid: "var(--snow)",
    ribbon: "var(--knit-red)",
    knot: "var(--berry)",
    cheek: "var(--strawberry)",
  },
  strawberry: {
    label: "딸기우유",
    body: "var(--strawberry)",
    lid: "var(--strawberry)",
    ribbon: "var(--butter)",
    knot: "var(--gold-light)",
    cheek: "var(--snow)",
  },
};

/** 개봉 화면에서 리본을 당기는 만큼(--pull 0~1) 고리가 처지고 작아진다 */
const bowTransform = (side: 1 | -1) =>
  `rotate(calc(${side * 24}deg + ${side * 34}deg * var(--pull, 0))) scale(calc(1 - .3 * var(--pull, 0)))`;

const SNOW = "var(--snow)";
const WIDTH = 220;
const HEIGHT = 210;

/** KnitHome.html의 선물 상자. 220×210 기준으로 그리고 scale로 줄인다. */
export function GiftBox({
  color,
  scale = 1,
  opening = false,
}: {
  color: WrapColor;
  scale?: number;
  opening?: boolean;
}) {
  const { body, lid, ribbon, knot, cheek } = WRAP_STYLES[color];
  const part = (style: CSSProperties): CSSProperties => ({
    position: "absolute",
    ...style,
  });
  const bow: CSSProperties = {
    top: 8,
    width: 66,
    height: 58,
    borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
    background: ribbon,
    border: `4px solid ${SNOW}`,
  };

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
          style={part({
            left: 8,
            top: 72,
            width: 204,
            height: 138,
            borderRadius: 34,
            background: body,
            border: `5px solid ${SNOW}`,
            boxShadow: "0 6px 0 rgba(0,0,0,.25)",
          })}
        />
        <div
          className={opening ? "lid-open" : undefined}
          style={part({
            left: 0,
            top: 50,
            width: 220,
            height: 46,
            borderRadius: 24,
            background: lid,
            border: `5px solid ${SNOW}`,
          })}
        />
        <div
          className={opening ? "ribbon-off" : undefined}
          style={part({
            left: 93,
            top: 50,
            width: 34,
            height: 160,
            borderRadius: 12,
            background: ribbon,
          })}
        />
        <div
          className={opening ? "bow-left" : undefined}
          style={part({ ...bow, left: 48, transform: bowTransform(-1) })}
        />
        <div
          className={opening ? "bow-right" : undefined}
          style={part({ ...bow, left: 106, transform: bowTransform(1) })}
        />
        <div
          className={opening ? "ribbon-off" : undefined}
          style={part({
            left: 94,
            top: 32,
            width: 32,
            height: 28,
            borderRadius: 999,
            background: knot,
            border: `4px solid ${SNOW}`,
          })}
        />
        {[36, 164].map((left) => (
          <span
            key={left}
            style={part({
              left,
              top: 148,
              width: 20,
              height: 12,
              borderRadius: 999,
              background: cheek,
              opacity: 0.9,
            })}
          />
        ))}
        <span
          style={part({
            left: 30,
            top: 104,
            width: 10,
            height: 10,
            borderRadius: 999,
            background: SNOW,
            opacity: 0.5,
          })}
        />
      </div>
    </div>
  );
}
