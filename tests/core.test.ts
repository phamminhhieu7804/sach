import { describe, expect, it } from 'vitest';
import econRaw from '../public/books/econ/econ-book.json';
import mbaRaw from '../public/books/mba/mba-book.json';
import mktRaw from '../public/books/mkt/mkt-book.json';
import moneyRaw from '../public/books/money/money-book.json';
import { ALL_LESSONS } from '../src/data/curriculumIndex';
import { LIBRARY_BOOKS } from '../src/data/libraryCatalog';
import { AI_PROMPTS } from '../src/data/toolsData';
import type { BlueprintData, HighlightEntry } from '../src/types/curriculum';
import type {
  AllBooksData,
  EconBookPayload,
  MbaBookPayload,
  MktBookPayload,
  MoneyBookPayload,
} from '../src/types/library';
import { exportBlueprintMarkdown, splitTextByHighlights } from '../src/utils/highlights';
import {
  buildUnifiedGlossary,
  filterBlocksByReadMode,
  resolveHighlightBookId,
  searchAllBooks,
} from '../src/utils/libraryHelpers';
import { calcPercent, calcRubricTotal, getRubricDiagnosis } from '../src/utils/scoring';
import { normalizeVi } from '../src/utils/search';

const books: AllBooksData = {
  econ: econRaw as unknown as EconBookPayload,
  mba: mbaRaw as unknown as MbaBookPayload,
  money: moneyRaw as unknown as MoneyBookPayload,
  mkt: mktRaw as unknown as MktBookPayload,
};

describe('complete 5-book library integrity', () => {
  it('marks all 5 books ready with 106 total lessons', () => {
    expect(LIBRARY_BOOKS).toHaveLength(5);
    expect(LIBRARY_BOOKS.every((b) => b.status === 'ready')).toBe(true);
    const totalLessons = [...ALL_LESSONS, ...books.econ!.lessons, ...books.mba!.lessons, ...books.money!.lessons, ...books.mkt!.lessons];
    expect(totalLessons).toHaveLength(106);
    for (const l of totalLessons) {
      expect(l.title.trim().length, `empty title on ${l.id}`).toBeGreaterThan(2);
      expect(l.shortTitle.trim().length, `empty shortTitle on ${l.id}`).toBeGreaterThan(2);
      expect(l.title.toUpperCase()).not.toContain('ĐỌC 30 GIÂY');
    }
    expect(AI_PROMPTS).toHaveLength(17);
  });

  it('verifies all extracted extras for Econ, MBA, Money, and Marketing', () => {
    expect(books.econ!.goldenRules).toHaveLength(10);
    expect(books.econ!.quizzes).toHaveLength(16);
    expect(books.mba!.formulas).toHaveLength(28);
    expect(books.mba!.corrections).toHaveLength(20);
    expect(books.mba!.booksRec).toHaveLength(10);
    expect(books.money!.traps).toHaveLength(6);
    expect(books.money!.sleepSigns).toHaveLength(10);
    expect(books.money!.quizPacks).toHaveLength(4);
    expect(books.mkt!.cafeCase).toHaveLength(8);
    expect(books.mkt!.cheatRows).toHaveLength(8);
  });

  it('merges glossary across all 5 books (15+53+63+42+42 = 215)', () => {
    expect(buildUnifiedGlossary(books)).toHaveLength(215);
  });

  it('keeps Theory before Examples across all 5 books', () => {
    const firstEx = (blocks: { type: string }[]) => blocks.findIndex((b) => b.type === 'examples');
    const firstF = (blocks: { type: string }[]) => blocks.findIndex((b) => b.type === 'formula');
    for (const l of [...ALL_LESSONS, ...books.econ!.lessons, ...books.mba!.lessons, ...books.money!.lessons, ...books.mkt!.lessons]) {
      const ei = firstEx(l.blocks);
      const fi = firstF(l.blocks);
      if (ei > -1) expect(ei, `examples should not lead ${l.id}`).toBeGreaterThan(0);
      if (ei > -1 && fi > -1) expect(fi, `formula should follow examples in ${l.id}`).toBeGreaterThan(ei);
    }
  });

  it('supports skim mode filtering on Economy and MBA chapters', () => {
    const ch2 = books.econ!.lessons.find((l) => l.id === 'ec-ch-2')!;
    const skim = filterBlocksByReadMode(ch2.blocks, 'skim');
    expect(skim.length).toBeLessThan(ch2.blocks.length);
    expect(skim.some((b) => b.type === 'formula')).toBe(true);
  });
});

describe('cross-book highlights and accent-insensitive search', () => {
  it('resolves bookId for legacy and new lessons across all 5 books', () => {
    const mk = (lessonId: string): HighlightEntry => ({ id: 'x', lessonId, blockId: 'b', quote: 'q', color: 'yellow', note: '', createdAt: 1 });
    expect(resolveHighlightBookId(mk('l-1-1'))).toBe('tuduy');
    expect(resolveHighlightBookId(mk('ec-ch-1'))).toBe('econ');
    expect(resolveHighlightBookId(mk('mba-ch-9'))).toBe('mba');
    expect(resolveHighlightBookId(mk('mny-ch-4'))).toBe('money');
    expect(resolveHighlightBookId(mk('mkt-ch-5'))).toBe('mkt');
  });

  it('searches across all 5 books without Vietnamese diacritics', () => {
    expect(normalizeVi('Điểm hòa vốn')).toBe('diem hoa von');
    expect(searchAllBooks('lai kep', books, AI_PROMPTS).some((h) => h.bookId === 'money')).toBe(true);
    expect(searchAllBooks('roas', books, AI_PROMPTS).some((h) => h.bookId === 'mkt')).toBe(true);
    expect(searchAllBooks('can doi ke toan', books, AI_PROMPTS).some((h) => h.bookId === 'mba')).toBe(true);
  });

  it('splits highlight text and exports 9-item blueprint cleanly', () => {
    const hl: HighlightEntry = { id: 'h1', lessonId: 'l-3-1', blockId: 'b', quote: 'kết luận', color: 'yellow', note: '', createdAt: 1 };
    expect(splitTextByHighlights('Nói kết luận trước.', [hl]).map((s) => s.text).join('')).toBe('Nói kết luận trước.');
    const bp: BlueprintData = { context: 'a', audience: 'b', coreMessage: 'c', evidence: 'd', points: 'e', story: 'f', tradeoffs: 'g', prewire: 'h', ctaQa: 'i' };
    expect(exportBlueprintMarkdown(bp)).toContain('6. Câu chuyện 60 giây');
  });
});

describe('scoring utilities', () => {
  it('computes rubric totals and percentages accurately', () => {
    expect(calcRubricTotal({ a: 15, b: 20, c: 20, d: 15, e: 15 }, ['a', 'b', 'c', 'd', 'e'])).toBe(85);
    expect(getRubricDiagnosis(85).label).toBe('Sẵn sàng buổi áp lực cao');
    expect(calcPercent(5, 5)).toBe(100);
  });
});
