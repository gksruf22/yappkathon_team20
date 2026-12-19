"use client";

import { useEffect } from "react";
import { loadMyBox, loadMyGifts } from "@/lib/cloud";
import { useUser } from "@/lib/useUser";
import { useToMyselfStore } from "@/store/useToMyselfStore";

/**
 * 로그인한 동안은 서버가 기준이다. 서버에 상자가 있으면 그걸 가져오고, 없으면 이 기기에
 * 남은 포장 상자는 옛 데이터이므로 비운다(다시 올리지 않는다). 루트 레이아웃에 한 번만 둔다.
 */
export function CloudSync() {
  const user = useUser();

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const remote = await loadMyBox();
      if (cancelled) return;
      const state = useToMyselfStore.getState();
      if (remote) state.hydrate(remote);
      else if (remote === null && state.packedAt && !state.demoUnlocked) state.reset();

      // 받은 선물은 서버가 기준이다
      const gifts = await loadMyGifts();
      if (!cancelled && gifts && !useToMyselfStore.getState().demoUnlocked) useToMyselfStore.getState().setGifts(gifts);

    })();

    return () => {
      cancelled = true;
    };
  }, [user]);

  return null;
}
