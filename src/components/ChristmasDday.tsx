"use client";

import { daysUntil, formatDday, getChristmas, getToday } from "@/lib/date";

/** ClientOnly 안에서 사용한다 */
export function ChristmasDday() {
  const today = getToday();
  return <>크리스마스 {formatDday(daysUntil(getChristmas(today), today))}</>;
}
