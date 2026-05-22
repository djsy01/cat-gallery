import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Favorite = {
  id: string;
  rating: number; // 0~5 — 0이면 아직 별점 안 매김
  note: string;
};

type CollectionState = {
  favorites: Record<string, Favorite>; // id → Favorite, 즉시 조회용
};

type CollectionActions = {
  toggleFavorite: (id: string) => void;
  setRating: (id: string, rating: number) => void;
  setNote: (id: string, note: string) => void;
  clearAll: () => void;
};

export const useCollectionStore = create<CollectionState & CollectionActions>()(
  persist(
    (set) => ({
      favorites: {},

      toggleFavorite: (id) =>
        set((state) => {
          const next = { ...state.favorites };
          if (next[id]) {
            delete next[id]; // 이미 있으면 빼고
          } else {
            next[id] = { id, rating: 0, note: '' }; // 없으면 추가
          }
          return { favorites: next };
        }),

      setRating: (id, rating) =>
        set((state) => {
          if (!state.favorites[id]) return state; // 즐겨찾기 안 한 건 무시
          return {
            favorites: { ...state.favorites, [id]: { ...state.favorites[id], rating } },
          };
        }),

      setNote: (id, note) =>
        set((state) => {
          if (!state.favorites[id]) return state;
          return {
            favorites: { ...state.favorites, [id]: { ...state.favorites[id], note } },
          };
        }),

      clearAll: () => set({ favorites: {} }),
    }),
    {
      name: 'cat-collection',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

// ── selectors ───────────────────────────────────────────
export const selectFavoriteCount = (state: CollectionState) => Object.keys(state.favorites).length;

export const selectFavoriteIds = (state: CollectionState) => Object.keys(state.favorites);
