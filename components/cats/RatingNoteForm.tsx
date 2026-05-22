'use client';

import { useCollectionStore } from '@/stores/useCollectionStore';
import { useHydrated } from '@/hooks/useHydrated';

export default function RatingNoteForm({ id }: { id: string }) {
  const hydrated = useHydrated();
  const favorite = useCollectionStore((s) => s.favorites[id]);
  const setRating = useCollectionStore((s) => s.setRating);
  const setNote = useCollectionStore((s) => s.setNote);

  if (!hydrated || !favorite) {
    return (
      <p data-testid="rating-form-hint" className="text-sm text-gray-500">
        First 💖 if you save it, you can give it a rating and notes.
      </p>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div>
        <label className="block text-sm">Rating</label>
        <div data-testid="rating-buttons" className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              data-testid={`rate-${n}`}
              onClick={() => setRating(id, n)}
              className={'text-3xl ' + (n <= favorite.rating ? 'text-yellow-400' : 'text-gray-300')}
            >
              ★
            </button>
          ))}
        </div>
        <p data-testid="rating-value" className="text-xs text-gray-500">
          Current Rating: {favorite.rating} stars
        </p>
      </div>

      <div>
        <label htmlFor="note" className="block text-sm">
          Memo
        </label>
        <textarea
          id="note"
          data-testid="note-input"
          className="block w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-100"
          rows={3}
          value={favorite.note}
          onChange={(e) => setNote(id, e.target.value)}
          placeholder="Memo for this cat"
        />
      </div>
    </div>
  );
}
