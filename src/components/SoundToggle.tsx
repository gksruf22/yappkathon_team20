"use client";

import { useEffect } from "react";
import { SoundIcon } from "@/components/icons";
import { pauseBgm, playBgm, unlockSound } from "@/lib/sound";
import { useToMyselfStore } from "@/store/useToMyselfStore";

// 브라우저는 사용자가 화면을 한 번 누르기 전에는 소리를 막는다
const GESTURES = ["pointerup", "click", "keydown"] as const;

/** 배경 음악과 방울 소리를 함께 켜고 끈다. 루트 레이아웃에 있어 화면을 옮겨도 음악이 이어진다. */
export function SoundToggle() {
  const soundOn = useToMyselfStore((state) => state.soundOn);
  const toggleSound = useToMyselfStore((state) => state.toggleSound);

  useEffect(() => {
    if (!soundOn) return;
    const start = () => {
      unlockSound();
      playBgm();
    };
    const handleVisibility = () => (document.hidden ? pauseBgm() : playBgm());

    start();
    GESTURES.forEach((type) => document.addEventListener(type, start));
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      GESTURES.forEach((type) => document.removeEventListener(type, start));
      document.removeEventListener("visibilitychange", handleVisibility);
      pauseBgm();
    };
  }, [soundOn]);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto w-full max-w-[430px]">
      <button
        type="button"
        aria-label="소리"
        aria-pressed={soundOn}
        onClick={toggleSound}
        className="pointer-events-auto absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-cream text-berry shadow-[0_3px_0_rgba(0,0,0,.2)]"
      >
        <SoundIcon on={soundOn} />
      </button>
    </div>
  );
}
