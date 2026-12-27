import { ArrowRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { LIBRARY_BOOKS } from '../../data/libraryCatalog';
import { LucianProgressRing } from '../../lucian/LucianProgressRing';
import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';
import type { ViewRoute } from '../../types/curriculum';
import type { AllBooksData, BookCategory, BookId, BookMeta } from '../../types/library';
import { getBookLessons } from '../../utils/libraryHelpers';
import { calcPercent } from '../../utils/scoring';

interface Props {
  activeBookId: BookId;
  lastByBook: Record<BookId, string>;
  doneLessons: string[];
  highlightCount: number;
  books: AllBooksData;
  onNavigate: (next: ViewRoute) => void;
}

export function BookshelfView({
  activeBookId,
  lastByBook,
  doneLessons,
  highlightCount,
  books,
  onNavigate,
}: Props) {
  const [cat, setCat] = useState<BookCategory>('all');
  const filtered = cat === 'all' ? LIBRARY_BOOKS : LIBRARY_BOOKS.filter((b) => b.category === cat);

  const countDoneFor = (book: BookMeta): number =>
    getBookLessons(book.id, books).filter((l) => doneLessons.includes(l.id)).length;

  const totalLessonsAll = LIBRARY_BOOKS.reduce((sum, b) => sum + b.totalLessons, 0);
  const heroBook = LIBRARY_BOOKS.find((b) => b.id === activeBookId) ?? LIBRARY_BOOKS[0];
  const heroLessons = getBookLessons(heroBook.id, books);
  const heroLessonId = lastByBook[heroBook.id] || heroBook.firstLessonId || 'l-1-1';
  const heroLesson = heroLessons.find((l) => l.id === heroLessonId) ?? heroLessons[0];
  const heroDone = countDoneFor(heroBook);
  const heroPct = calcPercent(heroDone, heroBook.totalLessons);

  const openBook = (book: BookMeta) => {
    const lid = lastByBook[book.id] || book.firstLessonId!;
    onNavigate({ kind: 'lesson', bookId: book.id, lessonId: lid });
  };

  return (
    <div className="mx-auto max-w-[1080px] px-4 py-4 pb-28 md:px-7 md:py-5 md:pb-12">
      <div className="mb-3.5">
        <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--apple-accent)]">
          Thư viện cá nhân
        </span>
        <h1 className="text-[24px] font-bold tracking-[-0.025em] sm:text-[26px]">
          Kệ sách · {LIBRARY_BOOKS.length} cuốn
        </h1>
      </div>

      <section className="apple-card mb-4 bg-gradient-to-br from-[#1d1d1f] to-[#2c2c2e] p-5 text-white sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#93c5fd]">
              Đang đọc dở · {heroBook.shortTitle}
            </span>
            <h2 className="mt-1.5 text-[21px] font-bold leading-snug tracking-[-0.02em] sm:text-[25px]">
              {heroLesson ? `${heroLesson.code}: ${heroLesson.shortTitle}` : heroBook.title}
            </h2>
            <p className="mt-1.5 max-w-[54ch] text-[13.5px] leading-relaxed text-white/75">
              {heroBook.highlightFeature} · Đã xong{' '}
              <span className="tabular-nums text-white">{heroDone}/{heroBook.totalLessons}</span> bài
            </p>
            <div className="mt-3 h-1.5 max-w-[300px] overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-[#0a84ff] transition-[width]" style={{ width: `${heroPct}%` }} />
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-2.5 sm:items-end">
            <button
              type="button"
              onClick={() => openBook(heroBook)}
              className="apple-btn-primary inline-flex min-h-[44px] items-center gap-2 px-5 text-[13.5px]"
            >
              <span>Đọc tiếp ngay</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <div className="flex flex-wrap gap-3.5 text-[12px] text-white/75 tabular-nums">
              <span><b className="text-white">5/5</b> cuốn sẵn sàng</span>
              <span><b className="text-white">{totalLessonsAll}</b> bài</span>
              <span><b className="text-white">{highlightCount}</b> ghi chú</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mb-4 overflow-x-auto">
        <LucianSlidingTabs<BookCategory>
          ariaLabel="Lọc sách theo chủ đề"
          value={cat}
          onChange={setCat}
          options={[
            { id: 'all', label: 'Tất cả · 5' },
            { id: 'tuduy', label: 'Tư duy' },
            { id: 'business', label: 'Kinh doanh' },
            { id: 'money', label: 'Tiền' },
          ]}
        />
      </div>

      {/* Phone compact list */}
      <div className="space-y-2.5 sm:hidden">
        {filtered.map((book) => {
          const pct = calcPercent(countDoneFor(book), book.totalLessons);
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => openBook(book)}
              className="apple-card flex w-full items-center gap-3 p-3.5 text-left transition-transform active:scale-[0.99]"
            >
              <span className="h-11 w-2.5 shrink-0 rounded-full" style={{ background: book.spineColor }} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[14.5px] font-bold">{book.shortTitle}</div>
                <div className="mt-0.5 truncate text-[12px] text-[var(--apple-secondary)] tabular-nums">
                  {book.totalLessons} bài · {book.diagramsCount} sơ đồ · {book.author}
                </div>
              </div>
              <LucianProgressRing percent={pct} size={36} label={`Tiến độ ${book.shortTitle}`} />
            </button>
          );
        })}
      </div>

      {/* Tablet 12-inch & Desktop Bento grid */}
      <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((book) => {
          const pct = calcPercent(countDoneFor(book), book.totalLessons);
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => openBook(book)}
              className="apple-card group flex flex-col overflow-hidden text-left transition-transform hover:-translate-y-0.5 active:scale-[0.99]"
            >
              <div
                className="relative flex h-[96px] w-full items-center justify-center overflow-hidden border-b border-[var(--apple-line)]"
                style={{ background: book.coverBg }}
              >
                {book.coverImg ? (
                  <img
                    src={book.coverImg}
                    alt={`Bìa sơ đồ ${book.title}`}
                    className={`h-full w-full ${book.coverLightBg ? 'object-contain p-2' : 'object-contain p-1.5'}`}
                  />
                ) : (
                  <div className="flex items-center gap-2 text-[14px] font-bold text-white">
                    <BookOpen className="h-4 w-4" />
                    <span>17 bài đọc ngược · 7 sơ đồ</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-1 truncate text-[11px] font-bold text-[var(--apple-accent)]">
                    {book.tag}
                  </div>
                  <h3 className="text-[14.5px] font-bold leading-snug tracking-tight">{book.title}</h3>
                  <p className="mt-0.5 text-[12px] text-[var(--apple-secondary)] tabular-nums">
                    {book.totalLessons} bài · {book.diagramsCount} sơ đồ · {book.glossaryCount} từ
                  </p>
                </div>
                <LucianProgressRing percent={pct} size={40} label={`Tiến độ ${book.shortTitle}`} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
