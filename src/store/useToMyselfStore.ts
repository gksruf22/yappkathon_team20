import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { DEMO_MODE, OPEN_DATE, RIBBON_PRESETS } from "@/lib/constants";
import { createSeed, createSeedGifts } from "@/lib/seed";
import type { Box, Item, ReceivedGift } from "@/types";

interface ToMyselfState extends Box {
  /** 데모: "12/25로 건너뛰기"를 눌렀는지 */
  demoUnlocked: boolean;
  soundOn: boolean;
  gifts: ReceivedGift[];
}

interface ToMyselfActions {
  addItem: (title: string) => void;
  updateItem: (id: string, patch: Partial<Omit<Item, "id">>) => void;
  removeItem: (id: string) => void;
  updateWrapping: (
    patch: Partial<Pick<Box, "ribbon" | "wrapColor" | "letter" | "story">>,
  ) => void;
  pack: (today: string) => void;
  /** 서버에 저장된 내 상자를 이 기기로 가져온다 */
  hydrate: (box: Box) => void;
  skipToChristmas: (today: string) => void;
  toggleSound: () => void;
  setGifts: (gifts: ReceivedGift[]) => void;
  markGiftOpened: (id: string) => void;
  reset: () => void;
}

const initialState: ToMyselfState = {
  items: [],
  ribbon: RIBBON_PRESETS[0],
  wrapColor: "evergreen",
  letter: "",
  story: "",
  packedAt: null,
  demoUnlocked: false,
  soundOn: true,
  gifts: [],
};

// crypto.randomUUID는 http로 여는 휴대폰 테스트(LAN IP)에서 쓸 수 없다
const createId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const useToMyselfStore = create<ToMyselfState & ToMyselfActions>()(
  persist(
    (set) => ({
      ...initialState,
      addItem: (title) =>
        set((state) =>
          state.items.some((item) => item.title === title)
            ? state
            : { items: [...state.items, { id: createId(), title }] },
        ),
      updateItem: (id, patch) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, ...patch } : item,
          ),
        })),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      updateWrapping: (patch) => set(patch),
      // 서버가 없을 때도 쌓인 상자를 볼 수 있게, 비어 있으면 서비스가 보낸 선물을 둔다
      pack: (today) =>
        set((state) => ({ packedAt: today, gifts: state.gifts.length ? state.gifts : createSeedGifts() })),
      hydrate: (box) => set(box),
      // 이미 포장한 상자가 있으면 그 상자를 열고, 없으면 시드 상자를 연다
      skipToChristmas: (today) =>
        set((state) => ({
          ...(state.packedAt ? {} : createSeed(today)),
          gifts: state.gifts.length ? state.gifts : createSeedGifts(),
          demoUnlocked: true,
        })),
      setGifts: (gifts) => set({ gifts }),
      markGiftOpened: (id) =>
        set((state) => ({
          gifts: state.gifts.map((g) => (g.id === id ? { ...g, openedAt: g.openedAt ?? new Date().toISOString() } : g)),
        })),
      toggleSound: () => set((state) => ({ soundOn: !state.soundOn })),
      reset: () => set(({ soundOn }) => ({ ...initialState, soundOn })),
    }),
    {
      name: "to-myself",
      version: 2,
      // v1은 화면 명세 이전의 개발용 구조라 버린다
      migrate: () => initialState as ToMyselfState & ToMyselfActions,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export function canOpenBox(
  state: Pick<ToMyselfState, "packedAt" | "demoUnlocked">,
  today: string,
): boolean {
  if (!state.packedAt) return false;
  return (DEMO_MODE && state.demoUnlocked) || today >= OPEN_DATE;
}
