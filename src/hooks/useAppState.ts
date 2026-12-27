import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_SUDS } from '../data/modulesMeta';
import type {
  BlueprintData,
  HighlightColor,
  HighlightEntry,
  SudsRecord,
  ToastItem,
  WeekLog,
} from '../types/curriculum';
import { loadJson, saveJson } from '../utils/storage';

const KEYS = {
  done: 'tds_done_lessons_v2',
  highlights: 'tds_highlights_v2',
  weekLogs: 'tds_week_logs_v2',
  suds: 'tds_suds_v2',
  blueprint: 'tds_blueprint_v2',
  rubric: 'tds_rubric_v2',
  slideChecks: 'tds_slide_checks_v2',
  frames: 'tds_frames_v2',
  dark: 'tds_dark_v2',
};

const EMPTY_BP: BlueprintData = {
  context: '',
  audience: '',
  coreMessage: '',
  evidence: '',
  points: '',
  story: '',
  tradeoffs: '',
  prewire: '',
  ctaQa: '',
};

export function useAppState() {
  const [dark, setDark] = useState<boolean>(() => loadJson(KEYS.dark, false));
  const [doneLessons, setDoneLessons] = useState<string[]>(() => loadJson(KEYS.done, []));
  const [highlights, setHighlights] = useState<HighlightEntry[]>(() => loadJson(KEYS.highlights, []));
  const [weekLogs, setWeekLogs] = useState<Record<number, WeekLog>>(() => loadJson(KEYS.weekLogs, {}));
  const [suds, setSuds] = useState<SudsRecord[]>(() => loadJson(KEYS.suds, DEFAULT_SUDS));
  const [blueprint, setBlueprint] = useState<BlueprintData>(() => ({
    ...EMPTY_BP,
    ...loadJson<Partial<BlueprintData>>(KEYS.blueprint, EMPTY_BP),
  }));
  const [rubricScores, setRubricScores] = useState<Record<string, number>>(() => loadJson(KEYS.rubric, {}));
  const [slideChecks, setSlideChecks] = useState<Record<number, boolean>>(() => loadJson(KEYS.slideChecks, {}));
  const [frames, setFrames] = useState<Record<string, string>>(() => loadJson(KEYS.frames, {}));
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(1);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    saveJson(KEYS.dark, dark);
  }, [dark]);
  useEffect(() => saveJson(KEYS.done, doneLessons), [doneLessons]);
  useEffect(() => saveJson(KEYS.highlights, highlights), [highlights]);
  useEffect(() => saveJson(KEYS.weekLogs, weekLogs), [weekLogs]);
  useEffect(() => saveJson(KEYS.suds, suds), [suds]);
  useEffect(() => saveJson(KEYS.blueprint, blueprint), [blueprint]);
  useEffect(() => saveJson(KEYS.rubric, rubricScores), [rubricScores]);
  useEffect(() => saveJson(KEYS.slideChecks, slideChecks), [slideChecks]);
  useEffect(() => saveJson(KEYS.frames, frames), [frames]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, opts?: { undoLabel?: string; onUndo?: () => void }) => {
      const id = toastIdRef.current++;
      setToasts((prev) => [...prev.slice(-2), { id, message, ...opts }]);
      window.setTimeout(() => dismissToast(id), 3600);
    },
    [dismissToast],
  );

  const toggleLessonDone = useCallback(
    (lessonId: string) => {
      setDoneLessons((prev) => {
        const has = prev.includes(lessonId);
        pushToast(has ? 'Đã bỏ đánh dấu hoàn thành' : 'Đã đánh dấu hoàn thành bài');
        return has ? prev.filter((x) => x !== lessonId) : [...prev, lessonId];
      });
    },
    [pushToast],
  );

  const addHighlight = useCallback(
    (entry: Omit<HighlightEntry, 'id' | 'createdAt'>) => {
      const created: HighlightEntry = {
        ...entry,
        id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
      };
      setHighlights((prev) => [created, ...prev]);
      pushToast(entry.note.trim() ? 'Đã lưu đánh dấu và ghi chú' : 'Đã lưu đánh dấu');
      return created;
    },
    [pushToast],
  );

  const updateHighlight = useCallback(
    (id: string, patch: { color?: HighlightColor; note?: string }) => {
      setHighlights((prev) => prev.map((h) => (h.id === id ? { ...h, ...patch } : h)));
      pushToast('Đã cập nhật ghi chú');
    },
    [pushToast],
  );

  const removeHighlight = useCallback(
    (id: string) => {
      setHighlights((prev) => {
        const target = prev.find((h) => h.id === id);
        if (!target) return prev;
        pushToast('Đã xóa đánh dấu', {
          undoLabel: 'Hoàn tác',
          onUndo: () => setHighlights((cur) => [target, ...cur]),
        });
        return prev.filter((h) => h.id !== id);
      });
    },
    [pushToast],
  );

  const updateWeekLog = useCallback((week: number, patch: Partial<WeekLog>) => {
    setWeekLogs((prev) => {
      const base = prev[week] ?? { done: false, suds: '', fillersPerMin: '', nextFix: '' };
      return { ...prev, [week]: { ...base, ...patch } };
    });
  }, []);

  const updateSuds = useCallback((rung: number, patch: Partial<SudsRecord>) => {
    setSuds((prev) => prev.map((r) => (r.rung === rung ? { ...r, ...patch } : r)));
  }, []);

  return {
    dark, setDark,
    doneLessons, toggleLessonDone,
    highlights, addHighlight, updateHighlight, removeHighlight,
    weekLogs, updateWeekLog,
    suds, updateSuds,
    blueprint, setBlueprint,
    rubricScores, setRubricScores,
    slideChecks, setSlideChecks,
    frames, setFrames,
    toasts, pushToast, dismissToast,
  };
}
