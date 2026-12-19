// 픽셀 스프라이트: 외부 이미지 없이 코드로 그린다.
// 격자에 도형을 채우고, 마지막에 바깥 윤곽선(INK)을 자동으로 두른다.

export type Cell = readonly [x: number, y: number, color: string];
export interface Sprite {
  w: number;
  h: number;
  cells: Cell[];
  /** 상자 뚜껑과 몸통을 나누는 줄 */
  seam?: number;
}

type Grid = (string | null)[][];

export const INK = "#14183a";
const WHITE = "#fff1e8";
const RED = "#e8383d";
const RED_DARK = "#a1232f";
const GREEN = "#2f9e4f";
const GREEN_DARK = "#1d6b3a";
const GOLD = "#ffcf40";
const BROWN = "#a8683c";
const BROWN_DARK = "#6b3f26";
const CREAM = "#f4dcb8";
const PEACH = "#ffd2b0";
const PINK = "#ff8fa3";
const ORANGE = "#f08a24";
const SHADE = "#d8c4b8";

const grid = (w: number, h: number): Grid =>
  Array.from({ length: h }, () => Array<string | null>(w).fill(null));

function rect(g: Grid, x: number, y: number, w: number, h: number, c: string | null) {
  for (let j = y; j < y + h; j++)
    for (let i = x; i < x + w; i++) if (g[j]?.[i] !== undefined) g[j][i] = c;
}

const dot = (g: Grid, x: number, y: number, c: string | null) => rect(g, x, y, 1, 1, c);

/** cx, cy는 칸 모서리 기준 좌표 */
function ellipse(g: Grid, cx: number, cy: number, rx: number, ry: number, c: string | null) {
  for (let y = 0; y < g.length; y++)
    for (let x = 0; x < g[0].length; x++)
      if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) g[y][x] = c;
}

/** 왼쪽 절반을 오른쪽에 거울처럼 복사한다 */
function mirror(g: Grid) {
  const w = g[0].length;
  for (const row of g)
    for (let x = 0; x < w / 2; x++) if (row[x]) row[w - 1 - x] = row[x];
}

/** 색이 있는 칸의 4방향 바깥에 윤곽선을 두른 새 격자 */
function outline(g: Grid, color = INK): Grid {
  const h = g.length;
  const w = g[0].length;
  const out = grid(w + 2, h + 2);
  const filled = (x: number, y: number) => Boolean(g[y]?.[x]);
  for (let y = -1; y <= h; y++)
    for (let x = -1; x <= w; x++) {
      if (filled(x, y)) out[y + 1][x + 1] = g[y][x];
      else if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1))
        out[y + 1][x + 1] = color;
    }
  return out;
}

function toSprite(g: Grid, seam?: number): Sprite {
  const cells: Cell[] = [];
  g.forEach((row, y) => row.forEach((c, x) => c && cells.push([x, y, c])));
  return { w: g[0].length, h: g.length, cells, seam };
}

// ---------- 선물 상자 ----------
export interface BoxPalette {
  body: string;
  bodyShade: string;
  lid: string;
  lidShade: string;
  ribbon: string;
  ribbonShade: string;
}

export function box(p: BoxPalette): Sprite {
  const g = grid(24, 24);
  const HI = "#ffffff66";
  // 몸통 (y 13~23)
  rect(g, 2, 13, 20, 11, p.body);
  rect(g, 19, 13, 3, 11, p.bodyShade);
  rect(g, 2, 23, 20, 1, p.bodyShade);
  for (const [x, y] of [[2, 23], [21, 23]]) dot(g, x, y, null);
  rect(g, 3, 14, 1, 2, HI);
  // 뚜껑 (y 6~12)
  rect(g, 0, 6, 24, 7, p.lid);
  rect(g, 21, 6, 3, 7, p.lidShade);
  rect(g, 0, 12, 24, 1, p.lidShade);
  for (const [x, y] of [[0, 6], [23, 6], [0, 12], [23, 12]]) dot(g, x, y, null);
  rect(g, 2, 8, 5, 1, HI);
  // 리본 세로
  rect(g, 10, 6, 4, 18, p.ribbon);
  rect(g, 13, 6, 1, 18, p.ribbonShade);
  rect(g, 10, 12, 4, 1, p.ribbonShade);
  // 리본 고리 두 개: 속이 빈 타원
  for (const cx of [6.5, 17.5]) {
    ellipse(g, cx, 3.5, 5.2, 3.5, p.ribbon);
    ellipse(g, cx, 3.5, 2.6, 1.5, null);
  }
  rect(g, 10, 2, 4, 5, p.ribbon);
  rect(g, 13, 2, 1, 5, p.ribbonShade);
  rect(g, 10, 6, 4, 1, p.ribbonShade);
  // 얼굴
  rect(g, 5, 16, 2, 3, INK);
  rect(g, 17, 16, 2, 3, INK);
  dot(g, 5, 16, WHITE);
  dot(g, 17, 16, WHITE);
  rect(g, 3, 19, 3, 1, PINK);
  rect(g, 18, 19, 3, 1, PINK);
  for (const [x, y] of [[10, 20], [13, 20], [11, 21], [12, 21]]) dot(g, x, y, INK);
  // 뚜껑 아랫단까지(윤곽선 포함)가 위쪽 조각
  return toSprite(outline(g), 14);
}

export const BOX_PALETTES = {
  evergreen: {
    body: GREEN, bodyShade: GREEN_DARK, lid: "#46b865", lidShade: GREEN,
    ribbon: RED, ribbonShade: RED_DARK,
  },
  knit: {
    body: RED, bodyShade: RED_DARK, lid: "#f2555a", lidShade: RED,
    ribbon: WHITE, ribbonShade: "#d8c4b8",
  },
  gold: {
    body: "#f1c98c", bodyShade: "#d49a5a", lid: "#ffe0ac", lidShade: "#f1c98c",
    ribbon: GREEN, ribbonShade: GREEN_DARK,
  },
  cream: {
    body: WHITE, bodyShade: "#d8c4b8", lid: "#ffffff", lidShade: WHITE,
    ribbon: RED, ribbonShade: RED_DARK,
  },
} satisfies Record<string, BoxPalette>;

// ---------- 트리 ----------
export function tree(): Sprite {
  const g = grid(22, 28);
  // 별
  const star = ["...Y...", "...Y...", "YYYYYYY", ".YYYYY.", "..YYY..", ".YY.YY."];
  star.forEach((row, j) => [...row].forEach((ch, i) => ch === "Y" && dot(g, 7 + i, j, GOLD)));
  const tier = (y0: number, y1: number, hw0: number, hw1: number) => {
    for (let y = y0; y <= y1; y++) {
      const hw = hw0 + Math.round(((y - y0) * (hw1 - hw0)) / (y1 - y0));
      rect(g, 11 - hw, y, hw * 2, 1, GREEN);
    }
  };
  tier(6, 11, 2, 5);
  tier(10, 17, 4, 7);
  tier(16, 24, 6, 10);
  rect(g, 9, 25, 4, 3, BROWN);
  // 오른쪽 절반은 어둡게
  for (let y = 0; y < 25; y++)
    for (let x = 11; x < 22; x++) if (g[y][x] === GREEN) g[y][x] = GREEN_DARK;
  // 가랜드와 장식
  for (const [x, y] of [[7, 13], [8, 13], [9, 14], [10, 14], [12, 18], [13, 18], [14, 19], [15, 19], [6, 21], [7, 21], [8, 22], [9, 22]])
    dot(g, x, y, WHITE);
  for (const [x, y] of [[8, 8], [13, 12], [6, 16], [15, 22], [10, 20]]) {
    rect(g, x, y, 2, 2, RED);
    dot(g, x, y, PINK);
  }
  return toSprite(outline(g));
}

// ---------- 산타 ----------
export function santa(): Sprite {
  const g = grid(18, 19);
  ellipse(g, 9, 14, 8, 5, WHITE); // 수염
  // 모자
  for (let y = 1; y <= 7; y++) {
    const hw = Math.round(Math.sqrt(1 - ((y + 0.5 - 8) / 7) ** 2) * 7);
    rect(g, 9 - hw, y, hw * 2, 1, RED);
  }
  rect(g, 11, 2, 6, 3, RED);
  rect(g, 1, 7, 16, 3, WHITE); // 모자 테두리 털
  dot(g, 1, 7, null);
  dot(g, 16, 7, null);
  ellipse(g, 15.5, 2.5, 2.5, 2.5, WHITE); // 방울
  rect(g, 4, 10, 10, 4, PEACH); // 얼굴
  ellipse(g, 9, 14, 4, 1.8, WHITE); // 콧수염
  rect(g, 8, 11, 2, 2, PINK); // 코
  rect(g, 6, 10, 1, 2, INK);
  rect(g, 11, 10, 1, 2, INK);
  rect(g, 4, 12, 2, 1, PINK);
  rect(g, 12, 12, 2, 1, PINK);
  // 수염 아랫부분 그늘
  for (let x = 2; x < 16; x++) if (g[17]?.[x] === WHITE) g[17][x] = "#d8c4b8";
  return toSprite(outline(g));
}

// ---------- 순록 ----------
export function reindeer(): Sprite {
  const g = grid(18, 20);
  // 뿔 (왼쪽만 그리고 복사)
  rect(g, 4, 1, 2, 5, BROWN_DARK);
  rect(g, 2, 2, 2, 2, BROWN_DARK);
  rect(g, 6, 1, 1, 2, BROWN_DARK);
  // 귀
  ellipse(g, 2.5, 8, 2.5, 2, BROWN);
  dot(g, 2, 8, PINK);
  dot(g, 3, 8, PINK);
  ellipse(g, 9, 10.5, 6.5, 5.5, BROWN);
  ellipse(g, 9, 13, 3.6, 2.6, CREAM);
  mirror(g);
  rect(g, 8, 11, 2, 2, RED);
  rect(g, 5, 9, 2, 2, INK);
  rect(g, 11, 9, 2, 2, INK);
  dot(g, 5, 9, WHITE);
  dot(g, 11, 9, WHITE);
  rect(g, 3, 12, 2, 1, PINK);
  rect(g, 13, 12, 2, 1, PINK);
  // 리본
  rect(g, 4, 16, 10, 3, RED);
  rect(g, 8, 16, 2, 3, RED_DARK);
  rect(g, 4, 18, 10, 1, RED_DARK);
  return toSprite(outline(g));
}

// ---------- 진저브레드 ----------
export function gingerbread(): Sprite {
  const g = grid(16, 18);
  ellipse(g, 8, 4.5, 4.6, 4.2, BROWN);
  rect(g, 1, 9, 14, 3, BROWN);
  rect(g, 4, 9, 8, 6, BROWN);
  rect(g, 4, 14, 3, 4, BROWN);
  rect(g, 9, 14, 3, 4, BROWN);
  for (const [x, y] of [[1, 9], [14, 9]]) dot(g, x, y, null);
  // 아이싱
  rect(g, 1, 10, 1, 2, WHITE);
  rect(g, 14, 10, 1, 2, WHITE);
  rect(g, 4, 17, 3, 1, WHITE);
  rect(g, 9, 17, 3, 1, WHITE);
  // 얼굴
  rect(g, 6, 3, 1, 2, INK);
  rect(g, 9, 3, 1, 2, INK);
  rect(g, 4, 5, 2, 1, PINK);
  rect(g, 10, 5, 2, 1, PINK);
  for (const [x, y] of [[6, 6], [7, 7], [8, 7], [9, 6]]) dot(g, x, y, INK);
  // 나비넥타이와 단추
  rect(g, 5, 9, 2, 2, RED);
  rect(g, 9, 9, 2, 2, RED);
  rect(g, 7, 9, 2, 2, RED_DARK);
  rect(g, 7, 12, 2, 1, GOLD);
  rect(g, 7, 14, 2, 1, GOLD);
  return toSprite(outline(g));
}

// ---------- 양말 ----------
export function stocking(): Sprite {
  const g = grid(13, 15);
  rect(g, 3, 3, 6, 7, RED);
  rect(g, 3, 8, 10, 5, RED);
  dot(g, 12, 12, null);
  dot(g, 3, 12, null);
  rect(g, 8, 3, 1, 6, RED_DARK);
  rect(g, 4, 12, 8, 1, RED_DARK);
  rect(g, 2, 1, 8, 3, WHITE);
  rect(g, 2, 3, 8, 1, "#d8c4b8");
  rect(g, 8, 0, 2, 1, RED);
  for (const [x, y] of [[5, 5], [5, 6], [5, 7], [4, 6], [6, 6]]) dot(g, x, y, WHITE);
  return toSprite(outline(g));
}

// ---------- 눈사람 ----------
export function snowman(): Sprite {
  const g = grid(18, 24);
  ellipse(g, 9, 17.5, 6.5, 6, WHITE); // 몸
  ellipse(g, 9, 8.5, 4.5, 4.2, WHITE); // 머리
  // 나뭇가지 팔
  for (const [x, y] of [[0, 12], [1, 13], [2, 14], [3, 15]]) {
    dot(g, x, y, BROWN_DARK);
    dot(g, 17 - x, y, BROWN_DARK);
  }
  // 털모자와 방울
  rect(g, 5, 3, 8, 3, RED);
  rect(g, 4, 5, 10, 1, RED_DARK);
  rect(g, 8, 1, 2, 2, WHITE);
  // 얼굴
  dot(g, 7, 8, INK);
  dot(g, 11, 8, INK);
  rect(g, 9, 9, 3, 1, ORANGE);
  dot(g, 6, 10, PINK);
  dot(g, 12, 10, PINK);
  // 목도리
  rect(g, 5, 12, 9, 2, GREEN);
  rect(g, 11, 13, 2, 4, GREEN_DARK);
  // 단추
  dot(g, 9, 16, INK);
  dot(g, 9, 19, INK);
  // 오른쪽 가장자리 그늘
  for (const row of g) {
    const last = row.lastIndexOf(WHITE);
    if (last > 9) row[last] = SHADE;
  }
  return toSprite(outline(g));
}

// ---------- 초승달 ----------
export function moon(): Sprite {
  const g = grid(12, 12);
  ellipse(g, 6, 6, 6, 6, "#fff1c4");
  ellipse(g, 8.6, 4.4, 5, 5, null);
  return toSprite(outline(g));
}

// ---------- 눈송이 / 반짝이 ----------
export function snowflake(color = WHITE): Sprite {
  const g = grid(9, 9);
  for (let i = -4; i <= 4; i++) {
    dot(g, 4 + i, 4, color);
    dot(g, 4, 4 + i, color);
  }
  for (const i of [-3, -2, 2, 3]) {
    dot(g, 4 + i, 4 + i, color);
    dot(g, 4 + i, 4 - i, color);
  }
  return toSprite(g);
}

export function sparkle(color = GOLD): Sprite {
  const g = grid(5, 5);
  rect(g, 2, 0, 1, 5, color);
  rect(g, 0, 2, 5, 1, color);
  return toSprite(g);
}

// ---------- 아이콘 (한 가지 색, 글자색을 따라간다) ----------
function iconFrom(rows: string[]): Sprite {
  const g = grid(Math.max(...rows.map((r) => r.length)), rows.length);
  rows.forEach((row, y) => [...row].forEach((ch, x) => ch === "#" && dot(g, x, y, "currentColor")));
  return toSprite(g);
}

export const ICONS = {
  back: iconFrom(["....#", "...##", "..##.", ".##..", "##...", ".##..", "..##.", "...##", "....#"]),
  plus: iconFrom(["...#...", "...#...", "...#...", "#######", "...#...", "...#...", "...#..."]),
  close: iconFrom(["#.....#", ".#...#.", "..#.#..", "...#...", "..#.#..", ".#...#.", "#.....#"]),
  mail: iconFrom(["##########", "##......##", "#.#....#.#", "#..#..#..#", "#...##...#", "#........#", "##########"]),
  sprout: iconFrom(["##.....##", "###...###", ".###.###.", "..#####..", "....#....", "....#....", "....#...."]),
  box: iconFrom(["#########", "#########", ".###.###.", ".###.###.", ".###.###.", ".#########".slice(0, 9)]),
  lock: iconFrom(["..###..", ".#...#.", ".#...#.", "#######", "#######", "###.###", "###.###", "#######"]),
  soundOn: iconFrom(["...#...#..", "..##....#.", "###..##.#.", "###..##.#.", "###..##.#.", "..##....#.", "...#...#.."]),
  soundOff: iconFrom(["...#......#", "..##.#..#.", "###..#.#..", "###...#...", "###..#.#..", "..##.#..#.", "...#......#"]),
  user: iconFrom(["..###..", ".#####.", ".#####.", "..###..", ".......", "#######", "#######", "#######"]),
  download: iconFrom(["...###...", "...###...", "...###...", "#########", ".#######.", "..#####..", "...###...", "#.......#", "#########"]),
};
