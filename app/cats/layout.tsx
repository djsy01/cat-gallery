import Header from '@/components/cats/Header';
import { ViewModeProvider } from '@/contexts/ViewModeContext';

export default function CatsLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewModeProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="mx-auto max-w-3xl">{children}</div>
      </div>
    </ViewModeProvider>
  );
}
