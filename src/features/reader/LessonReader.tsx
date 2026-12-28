import { ArrowLeft, ArrowRight, Check, Eye, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { SelectionToolbar } from '../../components/SelectionToolbar';
import { AI_PROMPTS } from '../../data/toolsData';
import { useReadingProgress } from '../../hooks/useReadingProgress';
import { useTextSelection } from '../../hooks/useTextSelection';
import { LucianCopyButton } from '../../lucian/LucianCopyButton';
import { LucianProgressRing } from '../../lucian/LucianProgressRing';
import type { HighlightColor, HighlightEntry, LessonData, ViewRoute } from '../../types/curriculum';
import type { BookId, FontScale, ReadMode } from '../../types/library';
import { filterBlocksByReadMode } from '../../utils/libraryHelpers';
import { BlockRenderer } from './BlockRenderer';
import { BookToolCta } from './BookToolCta';

interface Props {
  bookId: BookId;
  bookTitle: string;
  bookLessons: LessonData[];
  lesson: LessonData;
  isDone: boolean;
  readMode: ReadMode;
  fontScale: FontScale;
  highlightMode: boolean;
  highlights: HighlightEntry[];
  onSetReadMode: (mode: ReadMode) => void;
  onToggleDone: () => void;
  onAddHighlight: (quote: string, blockId: string, color: HighlightColor, note: string) => void;
  onOpenNoteDraft: (quote: string, blockId: string) => void;
  onEditHighlight: (entry: HighlightEntry) => void;
  onNavigate: (next: ViewRoute) => void;
  onToast: (msg: string) => void;
}

const FONT_CLASS: Record<FontScale, string> = {
  sm: 'text-[93%]',
  md: 'text-[100%]',
  lg: 'text-[109%]',
};

export function LessonReader({
  bookId,
  bookTitle,
  bookLessons,
  lesson,
  isDone,
  readMode,
  fontScale,
  highlightMode,
  highlights,
  onSetReadMode,
  onToggleDone,
  onAddHighlight,
  onOpenNoteDraft,
  onEditHighlight,
  onNavigate,
  onToast,
}: Props) {
  const articleRef = useRef<HTMLElement>(null);
  const { percent, activeHeadingId } = useReadingProgress(lesson.id);
  const { selection, clearSelection } = useTextSelection(articleRef, highlightMode);

  const idx = bookLessons.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? bookLessons[idx - 1] : null;
  const next = idx < bookLessons.length - 1 ? bookLessons[idx + 1] : null;
  const shownBlocks = filterBlocksByReadMode(lesson.blocks, readMode);
  const hiddenCount = lesson.blocks.length - shownBlocks.length;
  const headings = shownBlocks.filter((b) => b.type === 'heading');
  const lessonPrompts = AI_PROMPTS.filter((p) => lesson.promptIds.includes(p.id));
  const lessonHls = highlights.filter((h) => h.lessonId === lesson.id);

  function applyQuickHighlight(color: HighlightColor) {
    if (!selection) return;
    onAddHighlight(selection.quote, selection.blockId, color, '');
    window.getSelection()?.removeAllRanges();
    clearSelection();
  }

  function openNoteFromSelection() {
    if (!selection) return;
    onOpenNoteDraft(selection.quote, selection.blockId);
    window.getSelection()?.removeAllRanges();
    clearSelection();
  }

  return (
    <>
      <div
        className="u058-bar"
        style={{ transform: `scaleX(${(percent / 100).toFixed(4)})` }}
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-[1060px] items-start justify-center gap-7 px-4 py-6 pb-28 md:px-7 md:pb-14">
        <article ref={articleRef} className={`apple-card w-full max-w-[68ch] p-5 sm:p-8 ${FONT_CLASS[fontScale]}`}>
          <div className="mb-3 flex flex-wrap items-center gap-2 text-[12px] font-semibold">
            <LucianProgressRing percent={percent} size={26} label="Tiến độ đọc bài" />
            <span className="uppercase tracking-[0.04em] text-[var(--apple-accent)]">
              {bookTitle} · {lesson.code}
            </span>
            <span className="text-[var(--apple-secondary)] tabular-nums">
              · {readMode === 'skim' ? Math.max(1, lesson.readMinutes - 1) : lesson.readMinutes} phút {readMode === 'skim' ? 'tóm tắt' : 'đọc'}
            </span>
          </div>

          <h1 className="mb-2 text-[24px] font-bold leading-[1.2] tracking-[-0.025em] sm:text-[28px]">
            {lesson.title}
          </h1>
          <p className="mb-5 text-[14.5px] leading-relaxed text-[var(--apple-secondary)]">
            {lesson.summary}
          </p>

          {readMode === 'skim' && hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => onSetReadMode('full')}
              className="mb-4 flex w-full items-center justify-between gap-2 rounded-[12px] bg-[var(--apple-accent-soft)] px-3.5 py-2.5 text-left text-[12.5px] font-semibold text-[var(--apple-accent)]"
            >
              <span className="flex items-center gap-2">
                <Eye className="h-4 w-4 shrink-0" />
                <span>Đang ẩn {hiddenCount} mục chi tiết · Bấm để mở bản đọc đủ</span>
              </span>
            </button>
          )}

          {shownBlocks.map((block) => (
            <BlockRenderer
              key={block.id}
              block={block}
              highlights={lessonHls}
              onEditHighlight={onEditHighlight}
            />
          ))}

          <BookToolCta bookId={bookId} onNavigate={onNavigate} />

          {lessonPrompts.length > 0 && (
            <section className="mt-6 rounded-[16px] border border-[var(--apple-line-strong)] bg-[var(--apple-muted)] p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.03em] text-[var(--apple-accent)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Câu lệnh AI đi kèm bài này</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'prompts' })}
                  className="text-[12px] font-semibold text-[var(--apple-accent)] hover:underline"
                >
                  Xem đủ {AI_PROMPTS.length} câu lệnh
                </button>
              </div>
              {lessonPrompts.map((pr) => (
                <div key={pr.id} className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-[12px] bg-[var(--apple-surface)] p-3">
                  <div className="min-w-0 flex-1 text-[12.5px] font-semibold">
                    {pr.code} · {pr.title}
                  </div>
                  <LucianCopyButton
                    text={pr.body}
                    ariaLabel={`Sao chép ${pr.code}`}
                    onCopied={() => onToast(`Đã sao chép ${pr.code}`)}
                  />
                </div>
              ))}
            </section>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--apple-line)] pt-5">
            <div className="flex items-center gap-2">
              {prev && (
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'lesson', bookId, lessonId: prev.id })}
                  className="apple-btn-secondary inline-flex min-h-[40px] items-center gap-1.5 px-3.5 text-[13px]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{prev.code}</span>
                </button>
              )}
              {next && (
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'lesson', bookId, lessonId: next.id })}
                  className="apple-btn-secondary inline-flex min-h-[40px] items-center gap-1.5 px-3.5 text-[13px]"
                >
                  <span>Tiếp: {next.code}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleDone}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-colors ${
                isDone
                  ? 'bg-[var(--apple-green-soft)] text-[var(--apple-green-ink)] ring-1 ring-[#34c759]/40'
                  : 'apple-btn-primary'
              }`}
            >
              <Check className="h-4 w-4" strokeWidth={2.4} />
              <span>{isDone ? 'Đã học xong' : 'Đánh dấu đã học'}</span>
            </button>
          </div>
        </article>

        {headings.length > 0 && (
          <aside className="sticky top-20 hidden w-[196px] shrink-0 xl:block" aria-label="Trong bài này">
            <h4 className="mb-2 px-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--apple-tertiary)]">
              Trong bài này
            </h4>
            <div className="space-y-0.5">
              {headings.map((h) => {
                const active = activeHeadingId === h.id;
                return (
                  <a
                    key={h.id}
                    href={`#${h.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(`[data-toc-heading="${h.id}"]`)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`block border-l-2 px-3 py-1.5 text-[12.5px] leading-snug transition-colors ${
                      active
                        ? 'rounded-r-lg border-[var(--apple-accent)] bg-[var(--apple-accent-soft)] font-semibold text-[var(--apple-accent)]'
                        : 'border-[var(--apple-line-strong)] text-[var(--apple-secondary)] hover:text-[var(--apple-ink)]'
                    }`}
                  >
                    {h.type === 'heading' ? h.text : ''}
                  </a>
                );
              })}
            </div>
          </aside>
        )}
      </div>

      {selection && (
        <SelectionToolbar
          selection={selection}
          onHighlight={applyQuickHighlight}
          onAddNote={openNoteFromSelection}
          onCopied={() => onToast('Đã sao chép đoạn đã chọn')}
        />
      )}
    </>
  );
}
