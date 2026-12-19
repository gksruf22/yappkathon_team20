"use client";

import { useEffect } from "react";
import { KnitScreen } from "@/components/KnitScreen";
import { ROUTES } from "@/lib/constants";
import { useUser } from "@/lib/useUser";

/** OAuth가 돌아오는 곳. supabase-js가 주소의 code를 세션으로 바꾸면 원래 가려던 곳으로 보낸다. */
export default function AuthCallbackPage() {
  const user = useUser();

  useEffect(() => {
    if (!user) return;
    const next = new URLSearchParams(window.location.search).get("next");
    window.location.replace(next && next.startsWith("/") && !next.startsWith("//") ? next : ROUTES.empty);
  }, [user]);

  return (
    <KnitScreen>
      <main id="main" className="flex flex-1 items-center justify-center">
        <p className="tag font-title">로그인 중이에요</p>
      </main>
    </KnitScreen>
  );
}
