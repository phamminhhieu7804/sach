export type HighlightColor = 'yellow' | 'blue' | 'pink';

export type ViewRoute =
  | { kind: 'overview' }
  | { kind: 'lesson'; bookId: string; lessonId: string }
  | { kind: 'practice'; tab: 'roadmap' | 'blueprint' | 'rubric' | 'frames' }
  | { kind: 'econ-tools'; tab: 'rules' | 'news' | 'quizzes' }
  | { kind: 'mba-tools'; tab: 'calc' | 'formulas' | 'cases' | 'more' }
  | { kind: 'money-tools'; tab: 'salary' | 'sleep' | 'traps' | 'quizzes' }
  | { kind: 'mkt-tools'; tab: 'cafe' | 'cheat' }
  | { kind: 'prompts' }
  | { kind: 'glossary' }
  | { kind: 'notes' };

export type CalloutTone = 'teal' | 'slate' | 'amber' | 'warn';

export type LessonBlock =
  | { id: string; type: 'heading'; level: 2 | 3; text: string }
  | { id: string; type: 'paragraph'; lead?: string; text: string }
  | { id: string; type: 'formula'; text: string }
  | { id: string; type: 'diagram'; src: string; alt: string; caption: string }
  | { id: string; type: 'bullets'; items: Array<{ lead?: string; text: string; num?: string }> }
  | { id: string; type: 'table'; headers: string[]; rows: string[][] }
  | { id: string; type: 'callout'; tone: CalloutTone; title: string; items: Array<{ lead?: string; text: string }> }
  | { id: string; type: 'examples'; title: string; items: Array<{ lead: string; text: string }> };

export interface LessonData {
  id: string;
  moduleId: string;
  code: string;
  title: string;
  shortTitle: string;
  readMinutes: number;
  summary: string;
  promptIds: string[];
  blocks: LessonBlock[];
}

export interface ModuleMeta {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  weeks: string;
  icon: 'brain' | 'compass' | 'layers' | 'mic' | 'calendar';
}

export interface HighlightEntry {
  id: string;
  bookId?: string;
  lessonId: string;
  blockId: string;
  quote: string;
  color: HighlightColor;
  note: string;
  createdAt: number;
}

export interface WeekEntry {
  week: number;
  focus: string;
  activities: string;
  rung: string;
  deliverable: string;
}

export interface SudsRecord {
  rung: number;
  label: string;
  date: string;
  before: string;
  after: string;
  note: string;
}

export interface WeekLog {
  done: boolean;
  suds: string;
  fillersPerMin: string;
  nextFix: string;
}

export interface BlueprintData {
  context: string;
  audience: string;
  coreMessage: string;
  evidence: string;
  points: string;
  story: string;
  tradeoffs: string;
  prewire: string;
  ctaQa: string;
}

export interface RubricCriterion {
  id: string;
  title: string;
  max: number;
  weak: string;
  pass: string;
  good: string;
}

export interface PromptItem {
  id: string;
  code: string;
  moduleId: string;
  title: string;
  body: string;
}

export interface GlossaryItem {
  term: string;
  meaning: string;
}

export interface ToastItem {
  id: number;
  message: string;
  undoLabel?: string;
  onUndo?: () => void;
}
