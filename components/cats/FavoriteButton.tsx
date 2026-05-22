'use client';

import { useCollectionStore } from '@/stores/useCollectionStore';
import { useHydrated } from '@/hooks/useHydrated';

export default function FavoriteButton({ id }: { id: string }) {
  const hydrated = useHydrated();
  const isFavorite = useCollectionStore((s) => s.favorites[id] !== undefined);
  const toggleFavorite = useCollectionStore((s) => s.toggleFavorite);

  const active = hydrated && isFavorite;

  return (
    <button
      data-testid={`fav-btn-${id}`}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault(); // 카드의 Link 가 같이 클릭되지 않도록
        e.stopPropagation();
        toggleFavorite(id);
      }}
      className={
        'mt-2 rounded-full px-3 py-1 text-sm font-medium transition-colors ' +
        (active ? 'bg-pink-500 text-white hover:bg-pink-600' : 'bg-gray-100 text-gray-500 hover:bg-gray-200')
      }
    >
      {active ? '💖 Saved' : '🤍 Save'}
    </button>
  );
}
