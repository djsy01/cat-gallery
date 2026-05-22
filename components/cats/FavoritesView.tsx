'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Cat } from '@/types/cat';
import { useCollectionStore } from '@/stores/useCollectionStore';
import { useHydrated } from '@/hooks/useHydrated';

export default function FavoritesView() {
  const hydrated = useHydrated();
  const favorites = useCollectionStore((s) => s.favorites);
  const clearAll = useCollectionStore((s) => s.clearAll);

  const [allCats, setAllCats] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    fetch('/api/cats')
      .then((r) => r.json())
      .then((data: Cat[]) => {
        if (!ignore) {
          setAllCats(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  if (!hydrated || loading) {
    return <p className="p-4">불러오는 중…</p>;
  }

  const favoriteCats = allCats.filter((c) => favorites[c.id]);

  if (favoriteCats.length === 0) {
    return (
      <div className="p-4 space-y-2">
        <p data-testid="no-favorites">I don&apos;t have any favorite cats yet.</p>
        <Link href="/cats" className="text-blue-600 underline">
          Go to gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">💖 My Favorites ({favoriteCats.length})</h2>
        <button
          data-testid="clear-favorites"
          onClick={clearAll}
          className="rounded-full px-3 py-1 text-sm text-red-400 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          Clear All
        </button>
      </div>
      <ul className="space-y-3">
        {favoriteCats.map((cat) => {
          const fav = favorites[cat.id];
          return (
            <li key={cat.id} data-testid={`fav-item-${cat.id}`} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{cat.emoji}</span>
                <div className="flex-1">
                  <Link href={`/cats/${cat.id}`} className="font-bold text-gray-800 hover:text-pink-500 transition-colors">
                    {cat.name}
                  </Link>
                  <p className="text-sm text-gray-400">{cat.breed}</p>
                  <p data-testid={`fav-rating-${cat.id}`} className="text-sm text-yellow-400">
                    {'★'.repeat(fav.rating)}
                    <span className="text-gray-200">{'★'.repeat(5 - fav.rating)}</span>
                  </p>
                  {fav.note && (
                    <p data-testid={`fav-note-${cat.id}`} className="mt-1 text-sm text-gray-500">
                      {fav.note}
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
