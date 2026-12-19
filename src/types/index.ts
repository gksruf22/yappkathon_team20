// PLAN.md 9장 데이터 모델

export type Decision = "CONTINUE" | "KEEP" | "LET_GO";

export interface Item {
  id: string;
  title: string;
  reason?: string;
  /** 비우기 단계에서는 아직 정하지 않았으므로 null */
  decision: Decision | null;
  /** 이어가기(CONTINUE)일 때만: 내년의 작은 첫걸음 */
  firstStep?: string;
}

export type WrapColor = "berry" | "forest" | "gold" | "night";

export interface Gift {
  text: string;
  wrapColor: WrapColor;
}

export interface Letter {
  /** 카드 A. 올해의 나에게: 크리스마스에 개봉 */
  toThisYear: string;
  /** 내년에 이루고 싶은 작은 소망 */
  wishNextYear?: string;
  /** 카드 B. 미래의 나에게: openDate에 개봉 */
  toFuture: string;
  /** 카드 B 도착일, 로컬 날짜 YYYY-MM-DD */
  openDate: string;
}
