'use client';

import Link from 'next/link';
import type { Cat } from '@/types/cat';
import type { ViewMode } from '@/contexts/ViewModeContext';
import FavoriteButton from './FavoriteButton';

export default function CatCard({ cat, viewMode }: { cat: Cat; viewMode: ViewMode }) {
  if (viewMode === 'list') {
    return (
      <Link href={`/cats/${cat.id}`} data-testid={`cat-card-${cat.id}`} className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md">
        <span className="text-4xl">{cat.emoji}</span>
        <div className="flex-1">
          <p className="font-bold text-gray-800">{cat.name}</p>
          <p className="text-sm text-gray-400">
            {cat.breed} · {cat.age}살
          </p>
        </div>
        <FavoriteButton id={cat.id} />
      </Link>
    );
  }

  return (
    <Link href={`/cats/${cat.id}`} data-testid={`cat-card-${cat.id}`} className="block rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="text-6xl">{cat.emoji}</div>
      <div className="mt-2 font-bold text-gray-800">{cat.name}</div>
      <div className="text-sm text-gray-400">{cat.breed}</div>
      <FavoriteButton id={cat.id} />
    </Link>
  );
}
