'use client';

import { createContext, useContext, useState } from 'react';

export type ViewMode = 'grid' | 'list';

type ViewModeContextValue = {
  viewMode: ViewMode;
  setViewMode: (next: ViewMode) => void;
};

const ViewModeContext = createContext<ViewModeContextValue | null>(null);

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  return <ViewModeContext.Provider value={{ viewMode, setViewMode }}>{children}</ViewModeContext.Provider>;
}

export function useViewMode() {
  const ctx = useContext(ViewModeContext);
  if (ctx === null) {
    throw new Error('useViewMode는 <ViewModeProvider> 안에서만 사용할 수 있습니다.');
  }
  return ctx;
}
