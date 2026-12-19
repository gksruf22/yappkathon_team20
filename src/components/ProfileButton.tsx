"use client";

import Link from "next/link";
import { UserIcon } from "@/components/icons";
import { ROUTES } from "@/lib/constants";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";

/** 로그인했을 때만 왼쪽 위에 보이는 프로필 버튼 */
export function ProfileButton() {
  const user = useUser();
  if (!supabase || !user) return null;
  return (
    <Link href={ROUTES.profile} aria-label="내 프로필" className="btn-icon absolute left-5 top-6 bg-cream text-berry">
      <UserIcon />
    </Link>
  );
}
