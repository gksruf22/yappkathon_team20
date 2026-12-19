"use client";

import { useEffect } from "react";
import { loadMyBox, loadMyGifts, saveMyBox } from "@/lib/cloud";
import { useUser } from "@/lib/useUser";
import { useToMyselfStore } from "@/store/useToMyselfStore";

/**
 * 로그인하면 내 상자를 맞춘다. 이 기기에 포장한 상자가 없으면 서버 것을 가져오고,
 * 있는데 서버에 없으면 올린다. 루트 레이아웃에 한 번만 둔다.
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
      if (!state.packedAt && remote) state.hydrate(remote);
      else if (state.packedAt && !remote) void saveMyBox(state, user.id);

      // 받은 선물은 서버가 기준이다
      const gifts = await loadMyGifts();
      if (!cancelled && gifts) useToMyselfStore.getState().setGifts(gifts);

    })();

    return () => {
      cancelled = true;
    };
  }, [user]);

  return null;
}
