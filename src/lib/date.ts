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

/** 12/25까지 남은 날. 당일부터는 D-DAY */
export function formatDday(target: string, today: string): string {
  const days = Math.round((Date.parse(target) - Date.parse(today)) / 86_400_000);
  return days > 0 ? `D-${days}` : "D-DAY";
}

/** "2026-12-19" → "12월 19일" */
export function formatMonthDay(dateKey: string): string {
  const [, month, day] = dateKey.split("-").map(Number);
  return `${month}월 ${day}일`;
}
