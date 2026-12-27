import type { LessonData, PromptItem } from '../types/curriculum';

export interface SearchHit {
  key: string;
  kind: 'lesson' | 'prompt';
  id: string;
  code: string;
  title: string;
  snippet: string;
}

export function normalizeVi(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function collectLessonText(lesson: LessonData): string {
  const parts = [lesson.code, lesson.title, lesson.summary];
  for (const b of lesson.blocks) {
    if (b.type === 'heading' || b.type === 'paragraph' || b.type === 'formula') parts.push(b.text);
    if (b.type === 'diagram') parts.push(`${b.alt} ${b.caption}`);
    if (b.type === 'bullets' || b.type === 'callout' || b.type === 'examples') {
      for (const it of b.items) parts.push(`${it.lead ?? ''} ${it.text}`);
    }
    if (b.type === 'table') {
      for (const row of b.rows) parts.push(row.join(' '));
    }
  }
  return parts.join(' ');
}

export function searchCurriculum(
  query: string,
  lessons: LessonData[],
  prompts: PromptItem[],
): SearchHit[] {
  const q = normalizeVi(query.trim());
  if (!q) {
    return lessons.slice(0, 6).map((l) => ({
      key: `l-${l.id}`,
      kind: 'lesson',
      id: l.id,
      code: l.code,
      title: l.shortTitle,
      snippet: l.summary,
    }));
  }
  const hits: SearchHit[] = [];
  for (const lesson of lessons) {
    const full = normalizeVi(collectLessonText(lesson));
    if (full.includes(q)) {
      hits.push({
        key: `l-${lesson.id}`,
        kind: 'lesson',
        id: lesson.id,
        code: lesson.code,
        title: lesson.shortTitle,
        snippet: lesson.summary,
      });
    }
  }
  for (const pr of prompts) {
    const full = normalizeVi(`${pr.code} ${pr.title} ${pr.body}`);
    if (full.includes(q)) {
      hits.push({
        key: `p-${pr.id}`,
        kind: 'prompt',
        id: pr.id,
        code: pr.code,
        title: pr.title,
        snippet: pr.body.slice(0, 90) + '...',
      });
    }
  }
  return hits.slice(0, 12);
}
