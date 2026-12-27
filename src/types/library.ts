import type { LessonData, ModuleMeta } from './curriculum';

export type BookId = 'tuduy' | 'econ' | 'mba' | 'money' | 'mkt';
export type BookCategory = 'all' | 'tuduy' | 'business' | 'money';
export type ReadMode = 'skim' | 'full';
export type FontScale = 'sm' | 'md' | 'lg';

export interface BookMeta {
  id: BookId;
  title: string;
  shortTitle: string;
  author: string;
  tag: string;
  category: Exclude<BookCategory, 'all'>;
  status: 'ready' | 'coming_soon';
  totalLessons: number;
  diagramsCount: number;
  glossaryCount: number;
  highlightFeature: string;
  spineColor: string;
  coverImg?: string;
  coverBg: string;
  coverLightBg?: boolean;
  firstLessonId?: string;
}

export interface BookGlossaryItem {
  term: string;
  meaning: string;
  bookId: BookId;
  bookLabel: string;
}

export interface EconBookPayload {
  bookId: 'econ';
  title: string;
  author: string;
  modules: ModuleMeta[];
  lessons: LessonData[];
  goldenRules: Array<{ rule: string; summary: string }>;
  newsQuestions: Array<{ question: string; how: string }>;
  newsOneLiner: string;
  glossary: BookGlossaryItem[];
  quizzes: Array<{ id: string; source: string; question: string; answer: string }>;
}

export interface MbaBookPayload {
  bookId: 'mba';
  title: string;
  author: string;
  modules: ModuleMeta[];
  lessons: LessonData[];
  formulas: Array<{ area: string; name: string; formula: string; note: string }>;
  glossary: BookGlossaryItem[];
  caseCafe: Array<{ part: string; detail: string }>;
  caseEcom: Array<{ part: string; detail: string }>;
  checklist7: string;
  corrections: Array<{ num: string; page: string; old: string; fixed: string }>;
  booksRec: Array<{ topic: string; title: string; why: string }>;
}

export interface MoneyBookPayload {
  bookId: 'money';
  title: string;
  author: string;
  modules: ModuleMeta[];
  lessons: LessonData[];
  glossary: BookGlossaryItem[];
  traps: Array<{ name: string; sign: string; blocker: string }>;
  sleepSigns: string[];
  tenRules: Array<{ rule: string; action: string }>;
  quizPacks: Array<{ id: string; title: string; body: string; answerKey?: string }>;
}

export interface MktBookPayload {
  bookId: 'mkt';
  title: string;
  author: string;
  modules: ModuleMeta[];
  lessons: LessonData[];
  glossary: BookGlossaryItem[];
  cafeCase: Array<{ step: string; choice: string; action: string }>;
  cheatRows: Array<{ chapter: string; framework: string; punchline: string }>;
  rescue5: string;
}

export interface AllBooksData {
  econ: EconBookPayload | null;
  mba: MbaBookPayload | null;
  money: MoneyBookPayload | null;
  mkt: MktBookPayload | null;
}
