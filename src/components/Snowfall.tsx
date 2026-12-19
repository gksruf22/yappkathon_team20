// 음수 delay로 이미 내리고 있던 것처럼 시작한다
const FLAKES = [
  { left: "7%", size: 24, duration: 12, delay: -2 },
  { left: "18%", size: 17, duration: 10, delay: -7 },
  { left: "31%", size: 15, duration: 13, delay: -11 },
  { left: "44%", size: 22, duration: 11, delay: -4 },
  { left: "58%", size: 16, duration: 14, delay: -9 },
  { left: "69%", size: 26, duration: 12, delay: -6 },
  { left: "82%", size: 17, duration: 10, delay: -1 },
  { left: "92%", size: 23, duration: 13, delay: -8 },
];

export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {FLAKES.map(({ left, size, duration, delay }) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={left}
          src="/img/snowflake.webp"
          alt=""
          className="flake top-0"
          style={{
            left,
            width: size,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
