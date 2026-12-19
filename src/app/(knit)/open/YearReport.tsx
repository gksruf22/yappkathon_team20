"use client";

import { useState } from "react";
import { LoadingDots } from "@/components/LoadingDots";
import { getYearReport } from "@/lib/api";
import type { Item } from "@/types";

/**
 * 선택 기능: 동의해야만 항목과 리본 문구를 서버로 보낸다.
 * 내려놓은 일은 다시 보여주지 않기로 했으므로 items에 넣지 않는다.
 */
export function YearReport({
  items,
  ribbon,
}: {
  items: Item[];
  ribbon: string;
}) {
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [report, setReport] = useState("");

  const loadReport = async () => {
    setStatus("loading");
    try {
      setReport((await getYearReport(items, ribbon)).report);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="panel flex flex-col gap-3">
      <h2 className="font-title text-[19px]">한 단락으로 읽는 나의 올해</h2>
      {report ? (
        <p role="status" className="leading-[1.7]">
          {report}
        </p>
      ) : (
        <>
          <label className="flex min-h-11 items-start gap-2.5 text-sm leading-[1.6] text-cocoa-soft">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-0.5 size-5 shrink-0 accent-evergreen"
            />
            이어가기·보관하기 항목과 리본 문구를 서버와 AI로 보내는 데 동의해요.
            서버에 저장하지 않아요.
          </label>
          <button
            type="button"
            onClick={loadReport}
            disabled={!agreed || status === "loading"}
            className="btn-secondary"
          >
            {status === "loading" ? (
              <>
                정리하는 중
                <LoadingDots />
              </>
            ) : (
              "읽어보기"
            )}
          </button>
          {status === "error" && (
            <p role="status" className="text-sm text-berry">
              지금은 가져오지 못했어요. 잠시 뒤 다시 눌러주세요.
            </p>
          )}
        </>
      )}
    </section>
  );
}
