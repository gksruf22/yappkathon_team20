import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** 키가 없으면 null: 로그인 없이 지금처럼 이 기기에만 저장한다(게스트 모드). */
export const supabase = url && key ? createClient(url, key, { auth: { flowType: "pkce" } }) : null;
