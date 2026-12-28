import { Highlighter, Menu, PanelLeft, Search } from 'lucide-react';
import { LucianThemeToggle } from '../lucian/LucianThemeToggle';
import type { FontScale, ReadMode } from '../types/library';

interface Props {
  breadcrumb: string;
  showReaderControls: boolean;
  readMode: ReadMode;
  onSetReadMode: (mode: ReadMode) => void;
  fontScale: FontScale;
  onCycleFontScale: () => void;
  sidebarCollapsed: boolean;
  onToggleSidebarCollapse: () => void;
  highlightMode: boolean;
  onToggleHighlightMode: () => void;
  highlightCount: number;
  onOpenSearch: () => void;
  onOpenNotes: () => void;
  onOpenMenu: () => void;
  dark: boolean;
  onToggleDark: (next: boolean) => void;
}

export function TopBar({
  breadcrumb,
  showReaderControls,
  readMode,
  onSetReadMode,
  fontScale,
  onCycleFontScale,
  sidebarCollapsed,
  onToggleSidebarCollapse,
  highlightMode,
  onToggleHighlightMode,
  highlightCount,
  onOpenSearch,
  onOpenNotes,
  onOpenMenu,
  dark,
  onToggleDark,
}: Props) {
  return (
    <header className="apple-glass sticky top-0 z-30 flex h-14 w-full max-w-full items-center gap-1.5 border-b px-3 sm:gap-2 md:px-5">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Mở menu mục lục"
        className="apple-btn-secondary flex h-9 w-9 shrink-0 items-center justify-center p-0 md:hidden"
      >
        <Menu className="h-4 w-4" strokeWidth={2} />
      </button>
      <button
        type="button"
        onClick={onToggleSidebarCollapse}
        aria-label={sidebarCollapsed ? 'Mở mục lục bên trái' : 'Thu gọn mục lục bên trái'}
        title={sidebarCollapsed ? 'Mở mục lục' : 'Thu gọn mục lục'}
        className="apple-btn-secondary hidden h-9 w-9 shrink-0 items-center justify-center p-0 md:flex"
      >
        <PanelLeft className="h-4 w-4" strokeWidth={1.9} />
      </button>

      <div className="min-w-0 flex-1 truncate text-[13px] font-semibold text-[var(--apple-ink)]">
        {breadcrumb}
      </div>

      {showReaderControls && (
        <div
          className="flex shrink-0 items-center rounded-full bg-[var(--apple-muted)] p-0.5 text-[11px] font-semibold"
          role="group"
          aria-label="Chế độ đọc"
        >
          <button
            type="button"
            aria-pressed={readMode === 'skim'}
            onClick={() => onSetReadMode('skim')}
            className={`min-h-[30px] rounded-full px-2.5 transition-colors sm:px-3 ${
              readMode === 'skim'
                ? 'bg-[var(--apple-surface)] text-[var(--apple-ink)] shadow-sm'
                : 'text-[var(--apple-secondary)]'
            }`}
          >
            Tóm tắt
          </button>
          <button
            type="button"
            aria-pressed={readMode === 'full'}
            onClick={() => onSetReadMode('full')}
            className={`min-h-[30px] rounded-full px-2.5 transition-colors sm:px-3 ${
              readMode === 'full'
                ? 'bg-[var(--apple-surface)] text-[var(--apple-ink)] shadow-sm'
                : 'text-[var(--apple-secondary)]'
            }`}
          >
            Đầy đủ
          </button>
        </div>
      )}

      {showReaderControls && (
        <button
          type="button"
          onClick={onCycleFontScale}
          aria-label={`Đổi cỡ chữ, hiện tại ${fontScale}`}
          title="Đổi cỡ chữ"
          className="apple-btn-secondary hidden h-9 shrink-0 items-center justify-center px-2.5 text-[12px] font-bold sm:flex"
        >
          Aa
        </button>
      )}

      <button
        type="button"
        onClick={onOpenSearch}
        aria-label="Tìm kiếm toàn thư viện"
        className="apple-btn-secondary flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 p-0 text-[12.5px] text-[var(--apple-secondary)] lg:w-auto lg:px-3"
      >
        <Search className="h-3.5 w-3.5" strokeWidth={2} />
        <span className="hidden lg:inline">Tìm</span>
      </button>

      {showReaderControls && (
        <button
          type="button"
          onClick={onToggleHighlightMode}
          aria-pressed={highlightMode}
          aria-label={highlightMode ? 'Tắt chế độ đánh dấu' : 'Bật chế độ đánh dấu'}
          className={`flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-full p-0 text-[12px] font-semibold transition-colors sm:w-auto sm:px-3 ${
            highlightMode
              ? 'bg-[var(--hl-yellow-bg)] text-[#1d1d1f] ring-1 ring-[#ca8a04]/40'
              : 'apple-btn-secondary text-[var(--apple-secondary)]'
          }`}
        >
          <Highlighter className="h-3.5 w-3.5" strokeWidth={2} />
          <span className="hidden sm:inline">{highlightMode ? 'Đánh dấu' : 'Bút'}</span>
        </button>
      )}

      <button
        type="button"
        onClick={onOpenNotes}
        aria-label={`Mở sổ tay ${highlightCount} mục`}
        className="apple-btn-secondary hidden h-9 shrink-0 items-center gap-1.5 px-2.5 text-[12px] tabular-nums sm:flex"
      >
        <span>Sổ tay</span>
        <span className="rounded-full bg-[var(--apple-accent-soft)] px-1.5 text-[11px] font-bold text-[var(--apple-accent)]">
          {highlightCount}
        </span>
      </button>

      <div className="shrink-0">
        <LucianThemeToggle dark={dark} onToggle={onToggleDark} />
      </div>
    </header>
  );
}
