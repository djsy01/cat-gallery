'use client';

import { useViewMode, type ViewMode } from '@/contexts/ViewModeContext';

const OPTIONS: { value: ViewMode; label: string }[] = [
  { value: 'grid', label: '🔲 Grid' },
  { value: 'list', label: '📋 List' },
];

export default function ViewModeToggle() {
  const { viewMode, setViewMode } = useViewMode();
  return (
    <div data-testid="view-mode-toggle" className="flex justify-end gap-2 px-6 pt-4">
      {OPTIONS.map((opt) => {
        const active = viewMode === opt.value;
        return (
          <button
            key={opt.value}
            data-testid={`view-${opt.value}`}
            aria-pressed={active}
            onClick={() => setViewMode(opt.value)}
            className={
              'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ' +
              (active ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200')
            }
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
