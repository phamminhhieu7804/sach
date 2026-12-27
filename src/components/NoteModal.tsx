import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import type { HighlightColor } from '../types/curriculum';
import { COLOR_LABELS } from '../utils/highlights';

interface Props {
  quote: string;
  initialColor: HighlightColor;
  initialNote: string;
  isEdit: boolean;
  onSave: (color: HighlightColor, note: string) => void;
  onDelete?: () => void;
  onClose: () => void;
}

const COLOR_STYLES: Record<HighlightColor, string> = {
  yellow: 'bg-[#fef08a] text-[#1d1d1f] border-[#ca8a04]',
  blue: 'bg-[#bfdbfe] text-[#1d1d1f] border-[#2563eb]',
  pink: 'bg-[#fbcfe8] text-[#1d1d1f] border-[#db2777]',
};

export function NoteModal({
  quote,
  initialColor,
  initialNote,
  isEdit,
  onSave,
  onDelete,
  onClose,
}: Props) {
  const [color, setColor] = useState<HighlightColor>(initialColor);
  const [note, setNote] = useState(initialNote);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 backdrop-blur-md sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? 'Chỉnh sửa ghi chú' : 'Thêm ghi chú mới'}
    >
      <div
        className="pb-safe max-h-[90dvh] w-full overflow-y-auto rounded-t-[28px] bg-[var(--apple-surface)] p-5 shadow-2xl sm:max-w-[460px] sm:rounded-[26px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-black/15 dark:bg-white/20 sm:hidden" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[17px] font-bold">{isEdit ? 'Sửa đánh dấu và ghi chú' : 'Thêm ghi chú nhanh'}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="apple-btn-secondary flex h-9 w-9 items-center justify-center p-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <blockquote className="mb-3.5 rounded-[12px] border-l-[3px] border-[var(--apple-accent)] bg-[var(--apple-accent-soft)] px-3.5 py-2.5 text-[13px] leading-relaxed">
          &ldquo;{quote}&rdquo;
        </blockquote>

        <div className="mb-3 grid grid-cols-3 gap-2">
          {(['yellow', 'blue', 'pink'] as HighlightColor[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`min-h-[40px] rounded-full border-2 text-[12.5px] font-semibold transition-transform active:scale-95 ${
                COLOR_STYLES[c]
              } ${color === c ? 'opacity-100 ring-2 ring-[var(--apple-accent)]/35' : 'border-transparent opacity-65'}`}
            >
              {COLOR_LABELS[c]} {color === c ? '✓' : ''}
            </button>
          ))}
        </div>

        <label className="mb-1.5 block text-[12px] font-semibold text-[var(--apple-secondary)]" htmlFor="tds-note-ta">
          Ghi chú cá nhân để dễ nhớ và áp dụng
        </label>
        <textarea
          id="tds-note-ta"
          className="apple-input min-h-[110px] resize-none"
          placeholder="Ví dụ: Dùng ý này cho buổi trình bày sản phẩm thứ Sáu..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          autoFocus
        />

        <div className="mt-4 flex items-center gap-2 pb-2 sm:pb-0">
          {isEdit && onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[var(--apple-red-soft)] px-4 text-[13.5px] font-semibold text-[var(--apple-red-ink)]"
            >
              <Trash2 className="h-4 w-4" />
              <span>Xóa</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onSave(color, note)}
            className="apple-btn-primary min-h-[44px] flex-1 px-5 text-[14px]"
          >
            {isEdit ? 'Lưu thay đổi' : 'Lưu đánh dấu và ghi chú'}
          </button>
        </div>
      </div>
    </div>
  );
}
