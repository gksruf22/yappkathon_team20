let bgm: HTMLAudioElement | null = null;

/** 배경 음악. 다른 곡으로 바꾸려면 public/bgm.mp3만 교체한다 */
export function playBgm() {
  if (!bgm) {
    bgm = new Audio("/bgm.mp3");
    bgm.loop = true;
    // 8비트 칩튠은 사각파라 같은 볼륨에서도 크게 들려서 조금 낮춘다
    bgm.volume = 0.5;
  }
  // 아직 화면을 누르지 않았으면 거절된다. 다음 터치에서 다시 시도한다
  bgm.play().catch(() => {});
}

export function pauseBgm() {
  bgm?.pause();
}

// 방울 소리는 음원 파일 없이 Web Audio로 만든다
let context: AudioContext | null = null;

/** 브라우저는 사용자가 누른 순간에만 소리를 허용하므로, 터치할 때마다 부른다 */
export function unlockSound() {
  try {
    context ??= new AudioContext();
    void context.resume();
  } catch {
    // 소리를 낼 수 없는 환경이면 조용히 넘어간다
  }
}

function ring(frequency: number, delay: number, volume: number, length: number) {
  if (!context || context.state !== "running") return;
  const start = context.currentTime + delay;
  // 배음을 살짝 어긋나게 섞으면 종소리처럼 들린다
  for (const [ratio, level] of [
    [1, 1],
    [2.76, 0.35],
    [5.4, 0.12],
  ]) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = frequency * ratio;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume * level, start + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length / ratio);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + length / ratio);
  }
}

/** 리본이 조금씩 풀릴 때 */
export function playTick(step: number) {
  ring(1568 + step * 196, 0, 0.05, 0.25);
}

/** 리본이 풀리고(짤랑) 이어서 뚜껑이 열릴 때(도미솔도) */
export function playOpening() {
  [2093, 2637, 2349].forEach((f, i) => ring(f, i * 0.07, 0.07, 0.35));
  [1047, 1319, 1568, 2093].forEach((f, i) =>
    ring(f, 0.4 + i * 0.11, 0.12, 1.6),
  );
}
