"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GoogleButton } from "@/components/GoogleButton";
import { KnitScreen } from "@/components/KnitScreen";
import { saveMyBox } from "@/lib/cloud";
import { BLOCKED_WORDS, ROUTES } from "@/lib/constants";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { useToMyselfStore } from "@/store/useToMyselfStore";

const field = "min-h-11 border-[3px] border-ink bg-snow px-3 leading-[1.6]";

export default function ProfilePage() {
  const router = useRouter();
  const user = useUser();
  const packed = useToMyselfStore((s) => !!s.packedAt);
  const savedStory = useToMyselfStore((s) => s.story ?? "");
  const [nickname, setNickname] = useState("");
  const [story, setStory] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user || !supabase) return;
    supabase
      .from("profiles")
      .select("nickname")
      .maybeSingle<{ nickname: string }>()
      .then(({ data }) => data && setNickname(data.nickname));
  }, [user]);

  const storyValue = story ?? savedStory;
  const nickBad = nickname.trim().length < 2 || BLOCKED_WORDS.test(nickname);
  const storyBad = BLOCKED_WORDS.test(storyValue);

  const save = async () => {
    if (!supabase || !user || busy || nickBad || storyBad) return;
    setBusy(true);
    setMsg("");
    const { error } = await supabase.from("profiles").update({ nickname: nickname.trim() }).eq("id", user.id);
    let ok = !error;
    if (ok && packed && storyValue !== savedStory) {
      useToMyselfStore.getState().updateWrapping({ story: storyValue });
      ok = await saveMyBox(useToMyselfStore.getState(), user.id);
    }
    setBusy(false);
    setMsg(ok ? "저장했어요" : "저장하지 못했어요. 잠시 뒤에 다시 해 주세요");
  };

  // 이 기기에 남은 상자는 지운다. 남겨 두면 다음에 로그인하는 계정으로 올라갈 수 있다.
  const logout = async () => {
    await supabase?.auth.signOut();
    useToMyselfStore.getState().reset();
    router.push(ROUTES.home);
  };

  return (
    <KnitScreen>
      <main id="main" className="flex flex-1 flex-col items-center gap-5 px-[22px] pb-[30px] pt-11">
        <Link href={ROUTES.home} className="chip self-start">
          내 트리로
        </Link>
        <h1 className="tag text-center font-title text-[22px]">내 프로필</h1>

        {!supabase ? (
          <p className="tag text-center text-sm">로그인이 설정되지 않았어요</p>
        ) : user === undefined ? null : user === null ? (
          <div className="flex w-full flex-col items-center gap-3">
            <p className="text-cream">로그인하면 프로필을 볼 수 있어요</p>
            <GoogleButton next={ROUTES.profile} />
          </div>
        ) : (
          <div className="flex w-full flex-col gap-4">
            <label className="flex flex-col gap-1 text-sm text-cream">
              별명 (다른 사람에게 보이는 이름이에요)
              <input
                value={nickname}
                maxLength={16}
                onChange={(e) => setNickname(e.target.value)}
                className={`${field} text-base text-cocoa`}
              />
            </label>
            {nickBad && nickname !== "" && (
              <p role="alert" className="text-sm text-butter">
                {BLOCKED_WORDS.test(nickname) ? "이 표현은 쓸 수 없어요" : "별명은 2자 이상이에요"}
              </p>
            )}

            {packed && (
              <label className="flex flex-col gap-1 text-sm text-cream">
                다른 사람에게 보여 줄 내 이야기 (비우면 공개되지 않아요)
                <textarea
                  value={storyValue}
                  rows={3}
                  maxLength={100}
                  onChange={(e) => setStory(e.target.value)}
                  className={`${field} resize-none py-3 text-base text-cocoa`}
                />
              </label>
            )}
            {storyBad && (
              <p role="alert" className="text-sm text-butter">
                이 표현은 공개할 수 없어요
              </p>
            )}

            <p role="status" className="min-h-5 text-sm text-cream">
              {msg}
            </p>
            <button type="button" onClick={save} disabled={busy || nickBad || storyBad} className="btn-primary">
              {busy ? "저장하는 중" : "저장하기"}
            </button>
            <button type="button" onClick={logout} className="link-on-knit self-center">
              로그아웃
            </button>
          </div>
        )}
      </main>
    </KnitScreen>
  );
}
