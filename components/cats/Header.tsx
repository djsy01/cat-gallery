'use client';

import Link from 'next/link';
import { useCollectionStore, selectFavoriteCount } from '@/stores/useCollectionStore';
import { useHydrated } from '@/hooks/useHydrated';

export default function Header() {
  const hydrated = useHydrated();
  const count = useCollectionStore(selectFavoriteCount);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white/90 px-6 py-4 shadow-sm backdrop-blur">
      <Link href="/cats" className="text-2xl font-bold tracking-tight text-gray-900 transition-colors hover:text-pink-500">
        🐱 Cat Gallery
      </Link>
      <nav className="flex items-center gap-6 text-sm font-medium">
        <Link href="/cats" className="text-gray-500 transition-colors hover:text-gray-900">
          Gallery
        </Link>
        <Link
          href="/cats/favorites"
          data-testid="nav-favorites"
          className="flex items-center gap-1.5 text-gray-500 transition-colors hover:text-pink-500"
        >
          💖 Favorites
          <span data-testid="favorite-badge" className="rounded-full bg-pink-100 px-2 py-0.5 text-xs font-bold text-pink-600">
            {hydrated ? count : 0}
          </span>
        </Link>
      </nav>
    </header>
  );
}
