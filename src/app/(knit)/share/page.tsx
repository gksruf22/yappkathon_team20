"use client";

import { toBlob } from "html-to-image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DownloadIcon } from "@/components/icons";
import { LoadingDots } from "@/components/LoadingDots";
import { ScaleToFit } from "@/components/ScaleToFit";
import { HASHTAG, ROUTES } from "@/lib/constants";
import { getToday } from "@/lib/date";
import { canOpenBox, useToMyselfStore } from "@/store/useToMyselfStore";
import { ShareCard } from "./ShareCard";

const FILE_NAME = "to-myself.png";

export default function SharePage() {
  const canOpen = useToMyselfStore((state) => canOpenBox(state, getToday()));
  const cardRef = useRef<HTMLDivElement>(null);
  const prepared = useRef<Promise<Blob | null> | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  const renderCard = () =>
    cardRef.current
      ? toBlob(cardRef.current, { pixelRatio: 3 }).catch(() => null)
      : Promise.resolve(null);

  // 휴대폰 공유창은 누른 직후에만 열린다. 누른 뒤에 이미지를 만들면 늦으므로 미리 만들어 둔다
  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) prepared.current = renderCard();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!canOpen) redirect(ROUTES.tree);

  const saveImage = async () => {
    setIsSaving(true);
    setMessage("");
    try {
      const blob = (await prepared.current) ?? (await renderCard());
      if (!blob) throw new Error("card render failed");
      const file = new File([blob], FILE_NAME, { type: "image/png" });

      // 휴대폰: 공유창에서 "이미지 저장"이나 메신저로 바로 보낸다 (iOS는 다운로드 링크가 잘 안 된다)
      const isTouch = matchMedia("(pointer: coarse)").matches;
      if (isTouch && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file] });
          return;
        } catch (error) {
          if ((error as Error).name === "AbortError") return;
          // 공유가 막히면 아래 다운로드로 넘어간다
        }
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = FILE_NAME;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("카드를 저장했어요");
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
    <main id="main" className="flex flex-1 flex-col items-center gap-6 px-[22px] pb-9 pt-20">
      <div className="tag flex flex-col items-center gap-1 text-center">
        <h1 className="font-title text-2xl">선물 카드가 완성됐어요</h1>
        <p className="text-sm text-cocoa-soft">
          끝내지 못한 일 목록은 카드에 들어가지 않아요
        </p>
      </div>

      {/* 360px 화면에서는 카드를 비율대로 줄여 보여준다. 저장되는 이미지는 언제나 360×640 */}
      <ScaleToFit width={368} height={654}>
        <div className="p-1">
          <div className="shadow-[0_0_0_4px_var(--snow),0_6px_0_4px_rgba(0,0,0,.22)]">
            <ShareCard ref={cardRef} />
          </div>
        </div>
      </ScaleToFit>

      <div className="flex w-full flex-col gap-3">
        <button
          type="button"
          onClick={saveImage}
          disabled={isSaving}
          className="btn-primary"
        >
          <DownloadIcon />
          {isSaving ? (
            <>
              카드 만드는 중
              <LoadingDots />
            </>
          ) : (
            "이미지로 저장하기"
          )}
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
