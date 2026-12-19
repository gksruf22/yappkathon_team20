// 음수 delay로 이미 내리고 있던 것처럼 시작한다
const FLAKES = [
  { left: "7%", size: 12, duration: 12, delay: -2 },
  { left: "18%", size: 9, duration: 10, delay: -7 },
  { left: "31%", size: 8, duration: 13, delay: -11 },
  { left: "44%", size: 11, duration: 11, delay: -4 },
  { left: "58%", size: 8, duration: 14, delay: -9 },
  { left: "69%", size: 13, duration: 12, delay: -6 },
  { left: "82%", size: 9, duration: 10, delay: -1 },
  { left: "92%", size: 12, duration: 13, delay: -8 },
];

export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {FLAKES.map(({ left, size, duration, delay }) => (
        <span
          key={left}
          className="flake top-0"
          style={{
            left,
            width: size,
            height: size,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
