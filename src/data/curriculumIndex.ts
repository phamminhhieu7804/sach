import type { LessonData } from '../types/curriculum';
import { LESSONS_M1 } from './lessonsM1';
import { LESSONS_M2 } from './lessonsM2';
import { LESSONS_M3 } from './lessonsM3';
import { LESSONS_M4A } from './lessonsM4a';
import { LESSONS_M4B } from './lessonsM4b';

export const ALL_LESSONS: LessonData[] = [
  ...LESSONS_M1,
  ...LESSONS_M2,
  ...LESSONS_M3,
  ...LESSONS_M4A,
  ...LESSONS_M4B,
];

export const LESSON_MAP: Record<string, LessonData> = Object.fromEntries(
  ALL_LESSONS.map((l) => [l.id, l]),
);

export function getLessonsByModule(moduleId: string): LessonData[] {
  return ALL_LESSONS.filter((l) => l.moduleId === moduleId);
}
