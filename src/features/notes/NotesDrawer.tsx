import { ArrowUpRight, Download, Highlighter, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { LucianCopyButton } from '../../lucian/LucianCopyButton';
import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';
import type { HighlightColor, HighlightEntry, ViewRoute } from '../../types/curriculum';
import type { AllBooksData, BookId } from '../../types/library';
import { COLOR_LABELS, downloadTextFile, exportHighlightsMarkdown } from '../../utils/highlights';
import { buildLessonLookup, getBookLabel, resolveHighlightBookId } from '../../utils/libraryHelpers';

interface Props {
  highlights: HighlightEntry[];
  books: AllBooksData;
  onEdit: (entry: HighlightEntry) => void;
  onRemove: (id: string) => void;
  onJump: (entry: HighlightEntry) => void;
  onNavigate: (next: ViewRoute) => void;
  onToast: (msg: string) => void;
}

type BookFilter = 'all' | BookId;
type ColorFilter = 'all' | HighlightColor;

const BORDER_COLOR: Record<HighlightColor, string> = {
  yellow: 'border-[#eab308]',
  blue: 'border-[#3b82f6]',
  pink: 'border-[#ec4899]',
};

export function NotesDrawer({ highlights, books, onEdit, onRemove, onJump, onNavigate, onToast }: Props) {
  const [bookFilter, setBookFilter] = useState<BookFilter>('all');
  const [colorFilter, setColorFilter] = useState<ColorFilter>('all');

  const fullLookup = buildLessonLookup(books);
  const filtered = highlights.filter((h) => {
    const bOk = bookFilter === 'all' || resolveHighlightBookId(h) === bookFilter;
    const cOk = colorFilter === 'all' || h.color === colorFilter;
    return bOk && cOk;
  });
  const md = exportHighlightsMarkdown(filtered, fullLookup);

  return (
    <div className="mx-auto max-w-[900px] px-4 py-6 pb-28 md:px-8 md:pb-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight">Sổ tay đánh dấu và ghi chú</h1>
          <p className="mt-1 text-[13.5px] text-[var(--apple-secondary)] tabular-nums">
            {highlights.length} đoạn đã lưu liên thông 5 cuốn · bấm để sửa hoặc nhảy về đúng bài gốc.
          </p>
        </div>
        {highlights.length > 0 && (
          <div className="flex items-center gap-2">
            <LucianCopyButton text={md} label="Sao chép" onCopied={() => onToast('Đã sao chép toàn bộ ghi chú')} />
            <button
              type="button"
              onClick={() => {
                downloadTextFile('so-tay-thu-vien.md', md);
                onToast('Đã tải tệp ghi chú về máy');
              }}
              className="apple-btn-primary inline-flex h-8 items-center gap-1.5 px-3.5 text-[12.5px]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Tải tệp</span>
            </button>
          </div>
        )}
      </div>

      <div className="mb-4 flex flex-wrap gap-2 overflow-x-auto">
        <LucianSlidingTabs<BookFilter>
          ariaLabel="Lọc ghi chú theo sách"
          value={bookFilter}
          onChange={setBookFilter}
          options={[
            { id: 'all', label: `Tất cả · ${highlights.length}` },
            { id: 'tuduy', label: 'Tư duy' },
            { id: 'econ', label: 'Kinh tế' },
            { id: 'mba', label: 'MBA' },
            { id: 'money', label: 'Tiền' },
            { id: 'mkt', label: 'Marketing' },
          ]}
        />
        <LucianSlidingTabs<ColorFilter>
          ariaLabel="Lọc màu đánh dấu"
          value={colorFilter}
          onChange={setColorFilter}
          options={[
            { id: 'all', label: 'Mọi màu' },
            { id: 'yellow', label: 'Vàng' },
            { id: 'blue', label: 'Xanh' },
            { id: 'pink', label: 'Hồng' },
          ]}
        />
      </div>

      {!filtered.length ? (
        <div className="apple-card flex flex-col items-center px-6 py-14 text-center">
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--apple-muted)] text-[var(--apple-secondary)]">
            <Highlighter className="h-5 w-5" />
          </span>
          <p className="text-[14.5px] font-semibold">Chưa có đoạn đánh dấu nào ở mục này</p>
          <p className="mt-1 max-w-[360px] text-[13px] text-[var(--apple-secondary)]">
            Mở bất kỳ bài nào trong 5 cuốn sách, bôi đen câu hay để đánh dấu và ghi chú.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'overview' })}
            className="apple-btn-primary mt-4 min-h-[40px] px-5 text-[13px]"
          >
            Về kệ sách
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const lesson = fullLookup[item.lessonId];
            const bid = resolveHighlightBookId(item);
            return (
              <div key={item.id} className="apple-card p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--apple-accent-soft)] px-2.5 py-0.5 text-[10.5px] font-bold text-[var(--apple-accent)]">
                    {getBookLabel(bid)} · {lesson ? lesson.code : item.lessonId}
                  </span>
                  <span className="text-[11px] font-medium text-[var(--apple-secondary)]">
                    Màu {COLOR_LABELS[item.color]}
                  </span>
                </div>
                <blockquote className={`border-l-[3px] pl-3 text-[14px] leading-relaxed ${BORDER_COLOR[item.color]}`}>
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                {item.note.trim() && (
                  <p className="mt-2.5 rounded-[12px] bg-[var(--apple-amber-soft)] px-3 py-2 text-[13px] leading-relaxed">
                    <strong>Ghi chú:</strong> {item.note}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap items-center justify-end gap-1.5 text-[12px]">
                  <button type="button" onClick={() => onEdit(item)} className="rounded-full px-2.5 py-1 font-semibold hover:bg-[var(--apple-muted)]">
                    {item.note.trim() ? 'Sửa' : 'Thêm ghi chú'}
                  </button>
                  <button type="button" onClick={() => onRemove(item.id)} aria-label="Xóa ghi chú" className="rounded-full p-1.5 text-[var(--apple-red-ink)] hover:bg-[var(--apple-red-soft)]">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" onClick={() => onJump(item)} className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-accent-soft)] px-2.5 py-1 font-semibold text-[var(--apple-accent)]">
                    <span>Tới bài</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
