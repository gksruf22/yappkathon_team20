"use client";

import Link from "next/link";
import { useEffect } from "react";
import { GoogleButton } from "@/components/GoogleButton";
import { KnitScreen } from "@/components/KnitScreen";
import { ROUTES } from "@/lib/constants";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";

/** ?next= 로 돌아갈 곳. 이 사이트 안의 경로만 받는다. */
const nextPath = () => {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : ROUTES.empty;
};

export default function LoginPage() {
  const user = useUser();

  useEffect(() => {
    if (user) window.location.replace(nextPath());
  }, [user]);

  return (
    <KnitScreen>
      <main id="main" className="flex flex-1 flex-col items-center gap-6 px-[22px] pb-9 pt-16">
        <h1 className="tag text-center font-title text-[22px] leading-[1.4]">
          내 트리를 만들어요
        </h1>
        <p className="text-center leading-[1.7] text-cream">
          로그인하면 내 상자와 트리가 저장돼요.
          <br />
          다른 기기에서도 그대로 열 수 있어요.
          <br />
          이름과 이메일은 다른 사람에게 보이지 않아요.
        </p>

        {supabase ? (
          <GoogleButton next={nextPath()} />
        ) : (
          <p className="tag text-center text-sm leading-[1.6]">
            로그인이 아직 설정되지 않았어요.
            <br />
            지금은 이 기기에만 저장돼요.
          </p>
        )}

        <Link href={supabase ? ROUTES.home : ROUTES.empty} className="link-on-knit flex items-center">
          {supabase ? "처음으로" : "로그인 없이 시작하기"}
        </Link>
      </main>
    </KnitScreen>
  );
}
