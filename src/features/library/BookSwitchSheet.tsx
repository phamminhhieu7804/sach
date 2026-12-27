import { X } from 'lucide-react';
import { useEffect } from 'react';
import { LIBRARY_BOOKS } from '../../data/libraryCatalog';
import type { BookId, BookMeta, ReadMode } from '../../types/library';

interface Props {
  activeBookId: BookId;
  readMode: ReadMode;
  onToggleReadMode: (mode: ReadMode) => void;
  onSelectBook: (book: BookMeta) => void;
  onClose: () => void;
}

export function BookSwitchSheet({
  activeBookId,
  readMode,
  onToggleReadMode,
  onSelectBook,
  onClose,
}: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-black/35 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chuyển nhanh sách"
        className="pb-safe relative z-10 w-full max-w-[460px] rounded-t-[30px] bg-[var(--apple-surface)] px-5 pt-3 pb-7 shadow-2xl sm:rounded-[28px] sm:pb-6"
      >
        <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-black/15 dark:bg-white/20 sm:hidden" />
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-[17px] font-bold">Chuyển nhanh sách</h2>
            <p className="text-[12px] text-[var(--apple-secondary)]">5 giáo trình trong thư viện của bạn</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng chọn sách"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--apple-muted)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="divide-y divide-[var(--apple-line)]">
          {LIBRARY_BOOKS.map((book) => {
            const isActive = book.id === activeBookId;
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => {
                  onSelectBook(book);
                  onClose();
                }}
                className="flex w-full items-center justify-between gap-3 py-3 text-left transition-opacity active:opacity-75"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: book.spineColor }} />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-bold">{book.shortTitle}</div>
                    <div className="truncate text-[11.5px] text-[var(--apple-secondary)] tabular-nums">
                      {book.totalLessons} bài · {book.diagramsCount} sơ đồ
                    </div>
                  </div>
                </div>
                {isActive ? (
                  <span className="shrink-0 rounded-full bg-[var(--apple-accent-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--apple-accent)]">
                    Đang đọc
                  </span>
                ) : (
                  <span className="shrink-0 text-[12px] font-semibold text-[var(--apple-accent)]">Mở</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-[16px] bg-[var(--apple-muted)] px-3.5 py-3">
          <div>
            <div className="text-[13px] font-bold">Chế độ Lướt nhanh</div>
            <div className="text-[11.5px] text-[var(--apple-secondary)]">Chỉ hiện câu chốt, hình và ví dụ vui</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={readMode === 'skim'}
            aria-label="Bật tắt chế độ Lướt nhanh"
            onClick={() => onToggleReadMode(readMode === 'skim' ? 'full' : 'skim')}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              readMode === 'skim' ? 'bg-[#34c759]' : 'bg-black/20 dark:bg-white/25'
            }`}
          >
            <span
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                readMode === 'skim' ? 'left-[22px]' : 'left-0.5'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
