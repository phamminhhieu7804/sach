import { useCallback, useEffect, useState } from 'react';
import type {
  AllBooksData,
  BookId,
  EconBookPayload,
  FontScale,
  MbaBookPayload,
  MktBookPayload,
  MoneyBookPayload,
  ReadMode,
} from '../types/library';
import { loadJson, saveJson } from '../utils/storage';

const KEYS = {
  activeBook: 'tds_lib_active_book_v1',
  lastLessons: 'tds_lib_last_lessons_v1',
  readMode: 'tds_lib_read_mode_v1',
  fontScale: 'tds_lib_font_scale_v1',
  revealedQuizzes: 'tds_lib_revealed_quizzes_v1',
  sleepChecked: 'tds_lib_sleep_checked_v1',
};

const DEFAULT_LAST: Record<BookId, string> = {
  tuduy: 'l-1-1',
  econ: 'ec-ch-1',
  mba: 'mba-ch-1',
  money: 'mny-intro',
  mkt: 'mkt-ch-1',
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

export function useLibraryState() {
  const [activeBookId, setActiveBookId] = useState<BookId>(() =>
    loadJson<BookId>(KEYS.activeBook, 'tuduy'),
  );
  const [lastByBook, setLastByBook] = useState<Record<BookId, string>>(() => ({
    ...DEFAULT_LAST,
    ...loadJson<Partial<Record<BookId, string>>>(KEYS.lastLessons, DEFAULT_LAST),
  }));
  const [readMode, setReadMode] = useState<ReadMode>(() => loadJson<ReadMode>(KEYS.readMode, 'full'));
  const [fontScale, setFontScale] = useState<FontScale>(() => loadJson<FontScale>(KEYS.fontScale, 'md'));
  const [revealedQuizzes, setRevealedQuizzes] = useState<string[]>(() =>
    loadJson<string[]>(KEYS.revealedQuizzes, []),
  );
  const [sleepChecked, setSleepChecked] = useState<number[]>(() =>
    loadJson<number[]>(KEYS.sleepChecked, []),
  );
  const [books, setBooks] = useState<AllBooksData>({ econ: null, mba: null, money: null, mkt: null });
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => saveJson(KEYS.activeBook, activeBookId), [activeBookId]);
  useEffect(() => saveJson(KEYS.lastLessons, lastByBook), [lastByBook]);
  useEffect(() => saveJson(KEYS.readMode, readMode), [readMode]);
  useEffect(() => saveJson(KEYS.fontScale, fontScale), [fontScale]);
  useEffect(() => saveJson(KEYS.revealedQuizzes, revealedQuizzes), [revealedQuizzes]);
  useEffect(() => saveJson(KEYS.sleepChecked, sleepChecked), [sleepChecked]);

  useEffect(() => {
    let alive = true;
    Promise.all([
      fetchJson<EconBookPayload>('/books/econ/econ-book.json'),
      fetchJson<MbaBookPayload>('/books/mba/mba-book.json'),
      fetchJson<MoneyBookPayload>('/books/money/money-book.json'),
      fetchJson<MktBookPayload>('/books/mkt/mkt-book.json'),
    ])
      .then(([econ, mba, money, mkt]) => {
        if (alive) setBooks({ econ, mba, money, mkt });
      })
      .catch((err) => {
        if (alive) setLoadError(err instanceof Error ? err.message : 'Không tải được sách');
      });
    return () => {
      alive = false;
    };
  }, []);

  const recordLessonVisit = useCallback((bookId: BookId, lessonId: string) => {
    setActiveBookId(bookId);
    setLastByBook((prev) => ({ ...prev, [bookId]: lessonId }));
  }, []);

  const toggleQuizReveal = useCallback((quizId: string) => {
    setRevealedQuizzes((prev) =>
      prev.includes(quizId) ? prev.filter((id) => id !== quizId) : [...prev, quizId],
    );
  }, []);

  const toggleSleep = useCallback((idx: number) => {
    setSleepChecked((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  }, []);

  const cycleFontScale = useCallback(() => {
    setFontScale((prev) => (prev === 'sm' ? 'md' : prev === 'md' ? 'lg' : 'sm'));
  }, []);

  return {
    activeBookId, setActiveBookId,
    lastByBook, recordLessonVisit,
    readMode, setReadMode,
    fontScale, cycleFontScale,
    revealedQuizzes, toggleQuizReveal,
    sleepChecked, toggleSleep,
    books, loadError,
  };
}
