// 모든 날짜는 기기의 로컬 시간대 기준 YYYY-MM-DD 문자열로 다룬다.
// (toISOString은 UTC라서 한국 시간 오전 9시 전에는 하루 밀린다)

export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** 기기 기준 오늘. 브라우저에서만 호출한다 (ClientOnly 안 또는 이벤트 핸들러) */
export function getToday(): string {
  return toDateKey(new Date());
}

/** 기준일 당일을 포함해 다가오는 크리스마스 */
export function getChristmas(from: string): string {
  const year = Number(from.slice(0, 4));
  const christmas = `${year}-12-25`;
  return from <= christmas ? christmas : `${year + 1}-12-25`;
}

/** 남은 일수. 당일은 0, 지났으면 음수 */
export function daysUntil(target: string, today: string): number {
  return Math.round((Date.parse(target) - Date.parse(today)) / 86_400_000);
}

export function formatDday(days: number): string {
  if (days === 0) return "D-DAY";
  return days > 0 ? `D-${days}` : `D+${-days}`;
}

function addMonths(from: string, months: number): string {
  const [year, month, day] = from.split("-").map(Number);
  // 8/31 + 6개월처럼 해당 일이 없는 달은 말일로 맞춘다
  const lastDay = new Date(year, month - 1 + months + 1, 0).getDate();
  return toDateKey(new Date(year, month - 1 + months, Math.min(day, lastDay)));
}

/** 카드 B 도착일 프리셋 */
export function getOpenDatePresets(today: string) {
  const nextYear = Number(getChristmas(today).slice(0, 4)) + 1;
  return [
    { label: "새해 첫날", date: `${nextYear}-01-01` },
    { label: "6개월 뒤", date: addMonths(today, 6) },
    { label: "내년 크리스마스", date: `${nextYear}-12-25` },
  ];
}
