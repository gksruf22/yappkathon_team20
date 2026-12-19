import { supabase } from "@/lib/supabase";
import type { Box, ReceivedGift, WrapColor } from "@/types";

type Row = { items: Box["items"]; wrap_color: string; letter: string; story: string; packed_at: string };

/** 내 상자를 서버에 저장한다(사용자당 하나). 실패하면 false: 로컬에는 이미 있으므로 화면은 계속 동작한다. */
export async function saveMyBox(box: Box, userId: string): Promise<boolean> {
  if (!supabase || !box.packedAt) return false;
  const { error } = await supabase.from("boxes").upsert({
    user_id: userId,
    items: box.items,
    ribbon: "", // 예전 칸(not null). 더는 쓰지 않는다
    wrap_color: box.wrapColor,
    letter: box.letter,
    story: box.story,
    packed_at: box.packedAt,
    updated_at: new Date().toISOString(),
  });
  return !error;
}

/** 서버에 없으면 null, 읽기에 실패하면 undefined. */
export async function loadMyBox(): Promise<Box | null | undefined> {
  if (!supabase) return undefined;
  const { data, error } = await supabase
    .from("boxes")
    .select("items, wrap_color, letter, story, packed_at")
    .maybeSingle<Row>();
  if (error) return undefined;
  if (!data) return null;
  return {
    items: data.items,
    wrapColor: data.wrap_color as Box["wrapColor"],
    letter: data.letter,
    story: data.story ?? "",
    packedAt: data.packed_at,
  };
}

type GiftRow = { id: string; wrap_color: string; line: string; from_label: string; opened_at: string | null };

/** 내가 받은 선물. 하나도 없으면 서비스가 보내는 선물을 받고 다시 읽는다. */
export async function loadMyGifts(): Promise<ReceivedGift[] | null> {
  if (!supabase) return null;
  const read = async () => {
    const { data, error } = await supabase!.rpc("my_gifts");
    return error ? null : (data as GiftRow[]);
  };
  let rows = await read();
  if (rows && rows.length === 0) {
    await supabase.rpc("seed_my_gifts");
    rows = await read();
  }
  return (
    rows?.map((r) => ({
      id: r.id,
      wrapColor: r.wrap_color as WrapColor,
      line: r.line,
      from: r.from_label,
      openedAt: r.opened_at,
    })) ?? null
  );
}

export const openGiftRemote = (id: string) => supabase?.rpc("open_gift", { gift_id: id });

export interface TreeCard {
  userId: string;
  nickname: string;
  story: string;
  received: number;
  wrapColor: WrapColor;
}

/** 선물을 받을 수 있는 다른 사람의 트리들(별명만 보인다) */
export async function browseTrees(): Promise<TreeCard[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc("browse_trees");
  if (error) return null;
  return (data as { user_id: string; nickname: string; story: string; received: number; wrap_color: string }[]).map((r) => ({
    userId: r.user_id,
    nickname: r.nickname,
    story: r.story,
    received: r.received,
    wrapColor: r.wrap_color as WrapColor,
  }));
}

export type SendResult = "ok" | "limit" | "dup" | "bad" | "error";

export async function sendGift(toId: string, color: WrapColor, line: string): Promise<SendResult> {
  if (!supabase) return "error";
  const { error } = await supabase.rpc("send_gift", { to_id: toId, color, msg: line });
  if (!error) return "ok";
  return (["limit", "dup", "bad"] as const).find((k) => error.message.includes(k)) ?? "error";
}
