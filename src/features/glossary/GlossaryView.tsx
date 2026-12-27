import { BookMarked, Search } from 'lucide-react';
import { useState } from 'react';
import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';
import type { AllBooksData, BookId } from '../../types/library';
import { buildUnifiedGlossary } from '../../utils/libraryHelpers';
import { normalizeVi } from '../../utils/search';

interface Props {
  books: AllBooksData;
}

type BookFilter = 'all' | BookId;

export function GlossaryView({ books }: Props) {
  const [query, setQuery] = useState('');
  const [bookFilter, setBookFilter] = useState<BookFilter>('all');

  const allTerms = buildUnifiedGlossary(books);
  const byBook = bookFilter === 'all' ? allTerms : allTerms.filter((g) => g.bookId === bookFilter);
  const q = normalizeVi(query.trim());
  const list = q
    ? byBook.filter((g) => normalizeVi(`${g.term} ${g.meaning}`).includes(q))
    : byBook;

  return (
    <div className="mx-auto max-w-[960px] px-4 py-6 pb-28 md:px-8 md:pb-14">
      <div className="mb-4">
        <div className="mb-1 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.04em] text-[var(--apple-accent)]">
          <BookMarked className="h-4 w-4" />
          <span>Từ điển hợp nhất</span>
        </div>
        <h1 className="text-[24px] font-bold tracking-tight tabular-nums">
          {allTerms.length} thuật ngữ tra nhanh cả 5 cuốn
        </h1>
        <p className="mt-1 text-[13.5px] text-[var(--apple-secondary)]">
          Gõ không dấu để tra chéo toàn thư viện.
        </p>
      </div>

      <div className="mb-3 overflow-x-auto">
        <LucianSlidingTabs<BookFilter>
          ariaLabel="Lọc từ điển theo sách"
          value={bookFilter}
          onChange={setBookFilter}
          options={[
            { id: 'all', label: `Tất cả · ${allTerms.length}` },
            { id: 'tuduy', label: 'Tư duy' },
            { id: 'econ', label: 'Kinh tế' },
            { id: 'mba', label: 'MBA' },
            { id: 'money', label: 'Tiền' },
            { id: 'mkt', label: 'Marketing' },
          ]}
        />
      </div>

      <div className="relative mb-4">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--apple-tertiary)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Gõ từ cần tra, không cần dấu..."
          aria-label="Tìm trong từ điển"
          className="apple-input pl-10"
        />
      </div>

      <div className="apple-card overflow-hidden">
        {list.length === 0 ? (
          <p className="p-6 text-center text-[13.5px] text-[var(--apple-secondary)]">
            Chưa thấy mục nào khớp từ khóa này.
          </p>
        ) : (
          <div className="divide-y divide-[var(--apple-line)]">
            {list.map((item, idx) => (
              <div
                key={`${item.bookId}-${item.term}-${idx}`}
                className="grid gap-1 px-4 py-3.5 sm:grid-cols-[230px_1fr] sm:gap-4 sm:px-5"
              >
                <div>
                  <div className="text-[14px] font-bold text-[var(--apple-ink)]">{item.term}</div>
                  <span className="mt-1 inline-block rounded-full bg-[var(--apple-muted)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--apple-secondary)]">
                    {item.bookLabel}
                  </span>
                </div>
                <div className="text-[13.5px] leading-relaxed text-[var(--apple-secondary)]">
                  {item.meaning}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
