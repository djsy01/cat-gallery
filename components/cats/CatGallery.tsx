'use client';

import { useEffect, useState } from 'react';
import type { Cat } from '@/types/cat';
import { useViewMode } from '@/contexts/ViewModeContext';
import CatCard from './CatCard';

export default function CatGallery() {
  const { viewMode } = useViewMode();
  const [cats, setCats] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await fetch('/api/cats');
        if (!res.ok) throw new Error();
        const data: Cat[] = await res.json();
        if (!ignore) setCats(data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  if (loading)
    return (
      <p className="p-4" data-testid="gallery-loading">
        불러오는 중…
      </p>
    );
  if (error) return <p className="p-4 text-red-600">불러오기에 실패했습니다.</p>;

  return (
    <div
      data-testid="cat-gallery"
      data-view-mode={viewMode}
      className={viewMode === 'grid' ? 'grid grid-cols-2 gap-4 p-4 md:grid-cols-3' : 'space-y-3 p-4'}
    >
      {cats.map((cat) => (
        <CatCard key={cat.id} cat={cat} viewMode={viewMode} />
      ))}
    </div>
  );
}
