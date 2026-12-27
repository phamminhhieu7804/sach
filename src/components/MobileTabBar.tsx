import { BookMarked, BookOpen, LayoutGrid, PenLine } from 'lucide-react';
import type { ViewRoute } from '../types/curriculum';
import type { BookId } from '../types/library';

interface Props {
  route: ViewRoute;
  activeBookId: BookId;
  lastLessonId: string;
  onNavigate: (next: ViewRoute) => void;
}

export function MobileTabBar({ route, activeBookId, lastLessonId, onNavigate }: Props) {
  const tabs: Array<{
    key: string;
    label: string;
    active: boolean;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    target: ViewRoute;
  }> = [
    { key: 'shelf', label: 'Sách', active: route.kind === 'overview', icon: LayoutGrid, target: { kind: 'overview' } },
    {
      key: 'read',
      label: 'Đọc',
      active: route.kind === 'lesson' || route.kind === 'practice' || route.kind === 'econ-tools' || route.kind === 'prompts',
      icon: BookOpen,
      target: { kind: 'lesson', bookId: activeBookId, lessonId: lastLessonId },
    },
    { key: 'notes', label: 'Sổ tay', active: route.kind === 'notes', icon: PenLine, target: { kind: 'notes' } },
    { key: 'dict', label: 'Từ điển', active: route.kind === 'glossary', icon: BookMarked, target: { kind: 'glossary' } },
  ];

  return (
    <nav
      aria-label="Điều hướng di động"
      className="apple-glass-bar pb-safe fixed bottom-3 left-3 right-3 z-40 mx-auto flex max-w-[440px] items-center justify-around rounded-full px-1.5 py-1.5 md:hidden"
    >
      {tabs.map((t) => {
        const Icon = t.icon;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => onNavigate(t.target)}
            className={`flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[10.5px] font-semibold transition-colors ${
              t.active ? 'bg-[var(--apple-accent)] text-white' : 'text-[var(--apple-secondary)]'
            }`}
          >
            <Icon className="h-[17px] w-[17px]" strokeWidth={1.9} />
            <span>{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
