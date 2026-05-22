'use client';

import { useEffect, useState } from 'react';
import type { Cat } from '@/types/cat';
import FavoriteButton from './FavoriteButton';
import RatingNoteForm from './RatingNoteForm';

export default function CatDetail({ id }: { id: string }) {
  const [cat, setCat] = useState<Cat | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const res = await fetch(`/api/cats/${id}`);
        if (!res.ok) throw new Error();
        const data: Cat = await res.json();
        if (!ignore) setCat(data);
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
  }, [id]);

  if (loading) return <p className="p-4">불러오는 중…</p>;
  if (error || !cat) return <p className="p-4 text-red-600">고양이를 찾을 수 없어요.</p>;

  return (
    <article className="space-y-4 p-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
        <div className="text-8xl">{cat.emoji}</div>
        <h1 data-testid="cat-name" className="mt-3 text-3xl font-bold text-gray-900">
          {cat.name}
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          {cat.breed} · {cat.age}살
        </p>
        <p className="mt-3 text-gray-600">{cat.description}</p>
        <div className="mt-4 flex justify-center">
          <FavoriteButton id={cat.id} />
        </div>
      </div>
      <RatingNoteForm id={cat.id} />
    </article>
  );
}
