import { ALL_LESSONS } from '../data/curriculumIndex';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { BOOK_MAP } from '../data/libraryCatalog';
import { MODULES } from '../data/modulesMeta';
import type { HighlightEntry, LessonBlock, LessonData, ModuleMeta, PromptItem } from '../types/curriculum';
import type { AllBooksData, BookGlossaryItem, BookId, ReadMode } from '../types/library';
import { normalizeVi } from './search';

export function resolveHighlightBookId(entry: HighlightEntry): BookId {
  if (entry.bookId && entry.bookId in BOOK_MAP) return entry.bookId as BookId;
  if (entry.lessonId.startsWith('ec-')) return 'econ';
  if (entry.lessonId.startsWith('mba-')) return 'mba';
  if (entry.lessonId.startsWith('mny-')) return 'money';
  if (entry.lessonId.startsWith('mkt-')) return 'mkt';
  return 'tuduy';
}

export function getBookLabel(bookId: BookId): string {
  return BOOK_MAP[bookId]?.shortTitle ?? 'Tư duy & Bản lĩnh';
}

export function getBookModules(bookId: BookId, books: AllBooksData): ModuleMeta[] {
  if (bookId === 'tuduy') return MODULES;
  return books[bookId]?.modules ?? [];
}

export function getBookLessons(bookId: BookId, books: AllBooksData): LessonData[] {
  if (bookId === 'tuduy') return ALL_LESSONS;
  return books[bookId]?.lessons ?? [];
}

export function buildLessonLookup(books: AllBooksData): Record<string, LessonData> {
  const all = [
    ...ALL_LESSONS,
    ...(books.econ?.lessons ?? []),
    ...(books.mba?.lessons ?? []),
    ...(books.money?.lessons ?? []),
    ...(books.mkt?.lessons ?? []),
  ];
  return Object.fromEntries(all.map((l) => [l.id, l]));
}

export function filterBlocksByReadMode(blocks: LessonBlock[], mode: ReadMode): LessonBlock[] {
  if (mode === 'full') return blocks;
  const kept = blocks.filter((b) => {
    if (b.type === 'formula' || b.type === 'diagram' || b.type === 'examples') return true;
    if (b.type === 'callout' && (b.tone === 'amber' || b.tone === 'warn' || b.tone === 'teal')) return true;
    if (b.type === 'table' && b.headers.some((h) => normalizeVi(h).includes('lam tuong'))) return true;
    return false;
  });
  return kept.length > 0 ? kept : blocks.slice(0, 3);
}

export function buildUnifiedGlossary(books: AllBooksData): BookGlossaryItem[] {
  const tuduyItems: BookGlossaryItem[] = GLOSSARY_TERMS.map((g) => ({
    term: g.term, meaning: g.meaning, bookId: 'tuduy', bookLabel: 'Tư duy & Bản lĩnh',
  }));
  return [
    ...tuduyItems,
    ...(books.econ?.glossary ?? []),
    ...(books.mba?.glossary ?? []),
    ...(books.money?.glossary ?? []),
    ...(books.mkt?.glossary ?? []),
  ];
}

export interface LibrarySearchHit {
  key: string;
  kind: 'lesson' | 'prompt' | 'glossary';
  bookId: BookId;
  id: string;
  code: string;
  title: string;
  snippet: string;
}

function lessonSearchBlob(l: LessonData): string {
  const parts = [l.code, l.title, l.summary];
  for (const b of l.blocks) {
    if (b.type === 'heading' || b.type === 'paragraph' || b.type === 'formula') parts.push(b.text);
    if (b.type === 'diagram') parts.push(`${b.alt} ${b.caption}`);
    if (b.type === 'bullets' || b.type === 'callout' || b.type === 'examples') {
      for (const it of b.items) parts.push(`${it.lead ?? ''} ${it.text}`);
    }
    if (b.type === 'table') for (const row of b.rows) parts.push(row.join(' '));
  }
  return parts.join(' ');
}

export function searchAllBooks(
  query: string,
  books: AllBooksData,
  prompts: PromptItem[],
): LibrarySearchHit[] {
  const q = normalizeVi(query.trim());
  const pairs: Array<{ bookId: BookId; lesson: LessonData }> = (['tuduy', 'econ', 'mba', 'money', 'mkt'] as BookId[])
    .flatMap((bid) => getBookLessons(bid, books).map((lesson) => ({ bookId: bid, lesson })));

  if (!q) {
    return (['tuduy', 'econ', 'mba', 'money', 'mkt'] as BookId[]).flatMap((bid) => {
      const first = getBookLessons(bid, books)[0];
      return first ? [{
        key: `${bid}-${first.id}`, kind: 'lesson' as const, bookId: bid, id: first.id,
        code: `${getBookLabel(bid)} · ${first.code}`, title: first.shortTitle, snippet: first.summary,
      }] : [];
    });
  }

  const hits: LibrarySearchHit[] = [];
  for (const { bookId, lesson } of pairs) {
    if (normalizeVi(lessonSearchBlob(lesson)).includes(q)) {
      hits.push({
        key: `${bookId}-${lesson.id}`, kind: 'lesson', bookId, id: lesson.id,
        code: `${getBookLabel(bookId)} · ${lesson.code}`, title: lesson.shortTitle, snippet: lesson.summary,
      });
    }
  }
  for (const pr of prompts) {
    if (normalizeVi(`${pr.code} ${pr.title} ${pr.body}`).includes(q)) {
      hits.push({
        key: `p-${pr.id}`, kind: 'prompt', bookId: 'tuduy', id: pr.id,
        code: pr.code, title: pr.title, snippet: pr.body.slice(0, 90) + '...',
      });
    }
  }
  for (const g of buildUnifiedGlossary(books)) {
    if (normalizeVi(`${g.term} ${g.meaning}`).includes(q)) {
      hits.push({
        key: `g-${g.bookId}-${g.term}`, kind: 'glossary', bookId: g.bookId, id: g.term,
        code: `Từ điển · ${g.bookLabel}`, title: g.term, snippet: g.meaning,
      });
    }
  }
  return hits.slice(0, 16);
}
