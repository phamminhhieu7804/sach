import { BookMarked, BookOpen, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AI_PROMPTS } from '../data/toolsData';
import type { ViewRoute } from '../types/curriculum';
import type { AllBooksData } from '../types/library';
import { searchAllBooks } from '../utils/libraryHelpers';

interface Props {
  books: AllBooksData;
  onNavigate: (next: ViewRoute) => void;
  onClose: () => void;
}

export function SearchModal({ books, onNavigate, onClose }: Props) {
  const [query, setQuery] = useState('');
  const hits = searchAllBooks(query, books, AI_PROMPTS);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 p-4 pt-[12vh] backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm toàn thư viện"
    >
      <div className="w-full max-w-[560px] overflow-hidden rounded-[22px] bg-[var(--apple-surface)] shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2.5 border-b border-[var(--apple-line)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--apple-secondary)]" />
          <input
            type="search"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-[var(--apple-tertiary)]"
            placeholder="Tìm trong cả 5 sách, câu lệnh AI, từ điển..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button type="button" onClick={onClose} aria-label="Đóng tìm kiếm" className="rounded-full p-1 text-[var(--apple-secondary)] hover:bg-[var(--apple-muted)]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {!hits.length ? (
            <p className="py-10 text-center text-[13.5px] text-[var(--apple-secondary)]">
              Không tìm thấy kết quả phù hợp. Thử gõ từ khóa ngắn hơn.
            </p>
          ) : (
            hits.map((h) => (
              <button
                key={h.key}
                type="button"
                onClick={() => {
                  if (h.kind === 'lesson') onNavigate({ kind: 'lesson', bookId: h.bookId, lessonId: h.id });
                  else if (h.kind === 'prompt') onNavigate({ kind: 'prompts' });
                  else onNavigate({ kind: 'glossary' });
                  onClose();
                }}
                className="flex w-full items-start gap-3 rounded-[14px] px-3 py-2.5 text-left transition-colors hover:bg-[var(--apple-muted)]"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--apple-accent-soft)] text-[var(--apple-accent)]">
                  {h.kind === 'lesson' ? <BookOpen className="h-3.5 w-3.5" /> : h.kind === 'prompt' ? <Sparkles className="h-3.5 w-3.5" /> : <BookMarked className="h-3.5 w-3.5" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-semibold">{h.code} · {h.title}</span>
                  <span className="block truncate text-[12px] text-[var(--apple-secondary)]">{h.snippet}</span>
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
