"use client";

import { toPng } from "html-to-image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useRef, useState } from "react";
import { DownloadIcon } from "@/components/icons";
import { HASHTAG, ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { canOpenBox, useToMyselfStore } from "@/store/useToMyselfStore";
import { ShareCard } from "./ShareCard";

export default function SharePage() {
  const canOpen = useToMyselfStore((state) => canOpenBox(state, getToday()));
  const cardRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  if (!canOpen) redirect(ROUTES.tree);

  const saveImage = async () => {
    if (!cardRef.current) return;
    setIsSaving(true);
    setMessage("");
    try {
      const link = document.createElement("a");
      link.href = await toPng(cardRef.current, { pixelRatio: 3 });
      link.download = "to-myself.png";
      link.click();
    } catch (error) {
      console.error(error);
      setMessage("이미지를 만들지 못했어요. 화면을 캡처해 주세요.");
    } finally {
      setIsSaving(false);
    }
  };

  const copyHashtag = async () => {
    try {
      await navigator.clipboard.writeText(HASHTAG);
      setMessage(`${HASHTAG} 복사했어요`);
    } catch {
      setMessage(`복사하지 못했어요. ${HASHTAG}를 직접 적어 주세요.`);
    }
  };

  return (
    <main id="main" className="flex flex-1 flex-col items-center gap-6 pb-9 pt-11">
      <div className="tag flex flex-col items-center gap-1 text-center">
        <h1 className="font-title text-2xl">선물 카드가 완성됐어요</h1>
        <p className="text-sm text-cocoa-soft">
          끝내지 못한 일 목록은 카드에 들어가지 않아요
        </p>
      </div>

      <div className="overflow-hidden rounded-[28px] shadow-[0_0_0_4px_var(--snow),0_6px_0_4px_rgba(0,0,0,.22)]">
        <ShareCard ref={cardRef} />
      </div>

      <div className="flex w-full flex-col gap-3 px-[22px]">
        <button
          type="button"
          onClick={saveImage}
          disabled={isSaving}
          className="btn-primary"
        >
          <DownloadIcon />
          {isSaving ? "카드 만드는 중" : "이미지로 저장하기"}
        </button>
        <div className="mt-1 flex justify-center gap-4">
          <button type="button" onClick={copyHashtag} className="link-on-knit">
            {HASHTAG} 복사
          </button>
          <Link href={ROUTES.home} className="link-on-knit flex items-center">
            처음으로
          </Link>
        </div>
        <p role="status" className="self-center">
          {message && <span className="chip">{message}</span>}
        </p>
      </div>
    </main>
  );
}
