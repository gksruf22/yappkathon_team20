import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { DEMO_MODE } from "@/lib/constants";
import { getChristmas } from "@/lib/date";
import { createSeed } from "@/lib/seed";
import type { Gift, Item, Letter } from "@/types";

interface ToMyselfData {
  items: Item[];
  gift: Gift | null;
  letter: Letter | null;
  /** 트리 아래에 선물을 놓아둔 날짜 (YYYY-MM-DD) */
  placedAt: string | null;
  /** 데모: "12/25로 건너뛰기"를 눌렀는지 */
  demoUnlocked: boolean;
}

interface ToMyselfActions {
  addItem: (title: string, reason?: string) => void;
  updateItem: (id: string, patch: Partial<Omit<Item, "id">>) => void;
  removeItem: (id: string) => void;
  setGift: (gift: Gift) => void;
  setLetter: (letter: Letter) => void;
  placeGift: (today: string) => void;
  skipToChristmas: (today: string) => void;
  reset: () => void;
}

const initialData: ToMyselfData = {
  items: [],
  gift: null,
  letter: null,
  placedAt: null,
  demoUnlocked: false,
};

export const useToMyselfStore = create<ToMyselfData & ToMyselfActions>()(
  persist(
    (set) => ({
      ...initialData,
      addItem: (title, reason) =>
        set((state) => ({
          items: [
            ...state.items,
            { id: crypto.randomUUID(), title, reason, decision: null },
          ],
        })),
      updateItem: (id, patch) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, ...patch } : item,
          ),
        })),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      setGift: (gift) => set({ gift }),
      setLetter: (letter) => set({ letter }),
      placeGift: (today) => set({ placedAt: today }),
      // 직접 작성한 내용이 있으면 그대로 두고, 빈 곳만 시드로 채운다
      skipToChristmas: (today) =>
        set((state) => {
          if (!DEMO_MODE) return state;
          const seed = createSeed(today);
          const isUntouched =
            state.items.length === 0 && !state.gift && !state.letter;
          return {
            items: isUntouched ? seed.items : state.items,
            gift: state.gift ?? seed.gift,
            letter: state.letter ?? seed.letter,
            placedAt: state.placedAt ?? today,
            demoUnlocked: true,
          };
        }),
      reset: () => set(initialData),
    }),
    {
      name: "to-myself",
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

/** 선물을 열 수 있는지: 놓아둔 뒤 맞이하는 첫 크리스마스부터 */
export function canOpenGift(
  state: Pick<ToMyselfData, "placedAt" | "demoUnlocked">,
  today: string,
): boolean {
  if (!state.placedAt) return false;
  if (DEMO_MODE && state.demoUnlocked) return true;
  return today >= getChristmas(state.placedAt);
}
