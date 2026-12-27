import {
  BookMarked,
  BookOpen,
  Calculator,
  CalendarDays,
  ChevronDown,
  Coffee,
  HelpCircle,
  LayoutGrid,
  PenLine,
  Sparkles,
  Wallet,
  X,
} from 'lucide-react';
import { BOOK_MAP } from '../data/libraryCatalog';
import { AI_PROMPTS } from '../data/toolsData';
import type { ViewRoute } from '../types/curriculum';
import type { AllBooksData, BookId } from '../types/library';
import { buildUnifiedGlossary, getBookLessons, getBookModules } from '../utils/libraryHelpers';
import { calcPercent } from '../utils/scoring';

interface Props {
  route: ViewRoute;
  activeBookId: BookId;
  books: AllBooksData;
  doneLessons: string[];
  highlightCount: number;
  collapsed: boolean;
  mobileOpen: boolean;
  onNavigate: (next: ViewRoute) => void;
  onOpenBookSwitcher: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  route,
  activeBookId,
  books,
  doneLessons,
  highlightCount,
  collapsed,
  mobileOpen,
  onNavigate,
  onOpenBookSwitcher,
  onCloseMobile,
}: Props) {
  const book = BOOK_MAP[activeBookId] ?? BOOK_MAP.tuduy;
  const mods = getBookModules(activeBookId, books);
  const bookLessons = getBookLessons(activeBookId, books);
  const doneCount = bookLessons.filter((l) => doneLessons.includes(l.id)).length;
  const pct = calcPercent(doneCount, bookLessons.length || book.totalLessons);
  const glossaryCount = buildUnifiedGlossary(books).length;

  const go = (r: ViewRoute) => {
    onNavigate(r);
    onCloseMobile();
  };

  const navClass = (active: boolean) =>
    `flex w-full items-center gap-2.5 rounded-[11px] px-2.5 py-2 text-left text-[13px] transition-colors ${
      active
        ? 'bg-[var(--apple-accent)] font-semibold text-white shadow-[0_4px_12px_rgba(0,113,227,0.2)]'
        : 'font-medium text-[var(--apple-ink)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
    }`;

  const badgeClass = (active: boolean) =>
    `ml-auto shrink-0 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold tabular-nums ${
      active ? 'bg-white/25 text-white' : 'bg-black/[0.06] text-[var(--apple-secondary)] dark:bg-white/10'
    }`;

  const renderBookTools = () => {
    if (activeBookId === 'econ') {
      return (
        <button type="button" onClick={() => go({ kind: 'econ-tools', tab: 'rules' })} className={navClass(route.kind === 'econ-tools')}>
          <HelpCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          <span className="truncate">Quy luật &amp; Tình huống</span>
          <span className={badgeClass(route.kind === 'econ-tools')}>16</span>
        </button>
      );
    }
    if (activeBookId === 'mba') {
      return (
        <button type="button" onClick={() => go({ kind: 'mba-tools', tab: 'calc' })} className={navClass(route.kind === 'mba-tools')}>
          <Calculator className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          <span className="truncate">Máy tính &amp; Công thức</span>
          <span className={badgeClass(route.kind === 'mba-tools')}>28</span>
        </button>
      );
    }
    if (activeBookId === 'money') {
      return (
        <button type="button" onClick={() => go({ kind: 'money-tools', tab: 'salary' })} className={navClass(route.kind === 'money-tools')}>
          <Wallet className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          <span className="truncate">Chia lương &amp; Bài test</span>
          <span className={badgeClass(route.kind === 'money-tools')}>10</span>
        </button>
      );
    }
    if (activeBookId === 'mkt') {
      return (
        <button type="button" onClick={() => go({ kind: 'mkt-tools', tab: 'cafe' })} className={navClass(route.kind === 'mkt-tools')}>
          <Coffee className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          <span className="truncate">Case 25k &amp; Tờ dán bàn</span>
        </button>
      );
    }
    return (
      <>
        <button type="button" onClick={() => go({ kind: 'practice', tab: 'roadmap' })} className={navClass(route.kind === 'practice')}>
          <CalendarDays className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          <span className="truncate">Lộ trình &amp; Công cụ</span>
          <span className={badgeClass(route.kind === 'practice')}>12T</span>
        </button>
        <button type="button" onClick={() => go({ kind: 'prompts' })} className={navClass(route.kind === 'prompts')}>
          <Sparkles className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          <span className="truncate">{AI_PROMPTS.length} câu lệnh AI</span>
        </button>
      </>
    );
  };

  const content = (
    <div className="flex h-full flex-col p-3">
      <div className="mb-3 flex items-center gap-2 px-1 pt-1">
        <button type="button" onClick={() => go({ kind: 'overview' })} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#1d1d1f] text-white dark:bg-white dark:text-[#1d1d1f]">
            <BookOpen className="h-4 w-4" strokeWidth={1.9} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[13.5px] font-bold tracking-tight">Thư Viện Tư Duy</span>
            <span className="block truncate text-[11px] text-[var(--apple-secondary)]">5/5 sách · 106 bài</span>
          </span>
        </button>
        <button type="button" onClick={onCloseMobile} aria-label="Đóng menu" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--apple-muted)] md:hidden">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-3 space-y-1">
        <button type="button" onClick={() => go({ kind: 'overview' })} className={navClass(route.kind === 'overview')}>
          <LayoutGrid className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          <span className="truncate">Kệ sách · 5 cuốn</span>
        </button>
        <button
          type="button"
          onClick={() => { onCloseMobile(); onOpenBookSwitcher(); }}
          className="flex w-full items-center justify-between gap-2 rounded-[11px] border border-[var(--apple-line-strong)] bg-[var(--apple-muted)] px-2.5 py-2 text-left text-[12px] font-bold"
        >
          <span className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: book.spineColor }} />
            <span className="truncate">{book.shortTitle}</span>
          </span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--apple-secondary)]" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto pr-0.5" aria-label="Mục lục sách">
        <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--apple-tertiary)]">
          Chương bài
        </div>
        <div className="space-y-0.5">
          {mods.map((m) => {
            const lessons = bookLessons.filter((l) => l.moduleId === m.id);
            const activeMod = route.kind === 'lesson' && lessons.some((l) => l.id === route.lessonId);
            const mDone = lessons.filter((l) => doneLessons.includes(l.id)).length;
            return (
              <div key={m.id}>
                <button
                  type="button"
                  onClick={() => lessons[0] && go({ kind: 'lesson', bookId: activeBookId, lessonId: lessons[0].id })}
                  className={`flex w-full items-center gap-2 rounded-[10px] px-2 py-1.5 text-left text-[12.5px] transition-colors ${
                    activeMod
                      ? 'bg-[var(--apple-accent-soft)] font-bold text-[var(--apple-accent)]'
                      : 'font-medium text-[var(--apple-ink)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="truncate">{m.label}</span>
                  <span className="ml-auto shrink-0 text-[10.5px] font-semibold text-[var(--apple-secondary)] tabular-nums">
                    {mDone}/{lessons.length}
                  </span>
                </button>
                {activeMod && (
                  <div className="mt-0.5 space-y-0.5 pl-3 pb-1">
                    {lessons.map((l) => {
                      const cur = route.kind === 'lesson' && route.lessonId === l.id;
                      const done = doneLessons.includes(l.id);
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => go({ kind: 'lesson', bookId: activeBookId, lessonId: l.id })}
                          className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] ${
                            cur ? 'bg-[var(--apple-accent)] font-semibold text-white' : 'text-[var(--apple-secondary)] hover:text-[var(--apple-ink)]'
                          }`}
                        >
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${cur ? 'bg-white' : done ? 'bg-[#34c759]' : 'bg-[var(--apple-tertiary)]/40'}`} />
                          <span className="truncate">{l.code}: {l.shortTitle}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="px-2 pb-1 pt-4 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--apple-tertiary)]">
          Thực hành và chung
        </div>
        <div className="space-y-0.5">
          {renderBookTools()}
          <button type="button" onClick={() => go({ kind: 'notes' })} className={navClass(route.kind === 'notes')}>
            <PenLine className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span className="truncate">Sổ tay đánh dấu</span>
            <span className={badgeClass(route.kind === 'notes')}>{highlightCount}</span>
          </button>
          <button type="button" onClick={() => go({ kind: 'glossary' })} className={navClass(route.kind === 'glossary')}>
            <BookMarked className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span className="truncate">Từ điển hợp nhất</span>
            <span className={badgeClass(route.kind === 'glossary')}>{glossaryCount}</span>
          </button>
        </div>
      </nav>

      <div className="apple-card mt-3 p-3">
        <div className="mb-1.5 flex items-center justify-between text-[11.5px] font-semibold tabular-nums">
          <span className="truncate">{book.shortTitle}</span>
          <span className="text-[var(--apple-accent)]">{pct}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--apple-muted)]">
          <div className="h-full rounded-full bg-[var(--apple-accent)] transition-[width]" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-1.5 text-[11px] text-[var(--apple-secondary)] tabular-nums">
          {doneCount}/{bookLessons.length || book.totalLessons} bài đã đọc
        </p>
      </div>
    </div>
  );

  return (
    <>
      {!collapsed && (
        <aside className="apple-glass hidden h-dvh w-[252px] shrink-0 border-r md:sticky md:top-0 md:block">
          {content}
        </aside>
      )}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] flex md:hidden">
          <div className="absolute inset-0 bg-black/35 backdrop-blur-sm" onClick={onCloseMobile} />
          <aside className="relative z-10 h-full w-[280px] max-w-[85vw] bg-[var(--apple-surface)] shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
