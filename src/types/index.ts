// docs/FE/SCREENS.md "데이터"

export type Decision = "CONTINUE" | "KEEP" | "LET_GO";

export interface Item {
  id: string;
  title: string;
  decision?: Decision;
  /** 이어가기일 때만: 내년의 작은 첫걸음 */
  firstStep?: string;
}

export type WrapColor =
  | "evergreen"
  | "knit"
  | "gold"
  | "cream";

export interface Box {
  items: Item[];
  ribbon: string;
  wrapColor: WrapColor;
  letter: string;
  /** 다른 사람에게 보여 주는, 내가 직접 쓴 한 줄 이야기(선택) */
  story: string;
  /** 포장한 날 (로컬 YYYY-MM-DD). 포장 전이면 null */
  packedAt: string | null;
}

/** 다른 사람(또는 서비스)이 보낸 선물. 보낸 사람은 별명만 안다. */
export interface ReceivedGift {
  id: string;
  wrapColor: WrapColor;
  line: string;
  from: string;
  openedAt: string | null;
}
