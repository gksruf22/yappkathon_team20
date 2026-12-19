"use client";

import { OPEN_DATE } from "@/lib/constants";
import { formatDday, getToday } from "@/lib/date";

/** ClientOnly 안에서 사용한다 */
export function Dday() {
  return <>{formatDday(OPEN_DATE, getToday())}</>;
}
