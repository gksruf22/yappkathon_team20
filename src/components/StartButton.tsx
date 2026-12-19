"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GoogleButton } from "@/components/GoogleButton";
import { ROUTES } from "@/lib/constants";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { useToMyselfStore } from "@/store/useToMyselfStore";

export function StartButton() {
  const router = useRouter();
  const user = useUser();
  const [askLogin, setAskLogin] = useState(false);

  useEffect(() => {
    if (!askLogin) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setAskLogin(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [askLogin]);
  const packedAt = useToMyselfStore((state) => state.packedAt);
  const demoUnlocked = useToMyselfStore((state) => state.demoUnlocked);
  const reset = useToMyselfStore((state) => state.reset);

  // 포장해 둔 상자가 있으면 다시 쓰지 않고 상자로 보낸다
  if (packedAt && !demoUnlocked) {
    return (
      <Link href={ROUTES.tree} className="btn-primary">
        내 상자 보러 가기
      </Link>
    );
  }

  return (
    <>
    <button
      type="button"
      onClick={() => {
        // 데모로 열어본 상자는 비우고 새로 시작한다
        if (packedAt) reset();
        // 로그인이 설정돼 있으면 시작할 때 로그인한다
        if (supabase && user === undefined) return;
        if (supabase && !user) setAskLogin(true);
        else router.push(ROUTES.empty);
      }}
      className="btn-primary"
    >
      상자 포장 시작하기
    </button>
    {askLogin && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-[22px]"
        onClick={() => setAskLogin(false)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-title"
          className="tag flex w-full max-w-[340px] flex-col items-center gap-4 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <h2 id="login-title" className="font-title text-xl">
            로그인하고 시작해요
          </h2>
          <p className="text-sm leading-[1.6] text-cocoa-soft">
            내 상자와 트리가 저장돼요.
            <br />
            이름과 이메일은 다른 사람에게 보이지 않아요.
          </p>
          <GoogleButton next={ROUTES.empty} />
          <button type="button" onClick={() => setAskLogin(false)} className="min-h-11 text-sm underline underline-offset-4">
            닫기
          </button>
        </div>
      </div>
    )}
    </>
  );
}
