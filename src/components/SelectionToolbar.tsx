// Lucian UX/UI Prompt #220 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#220
import { Check, Copy, PenLine } from 'lucide-react';
import { useState } from 'react';
import type { ActiveSelection } from '../hooks/useTextSelection';
import type { HighlightColor } from '../types/curriculum';

interface Props {
  selection: ActiveSelection;
  onHighlight: (color: HighlightColor) => void;
  onAddNote: () => void;
  onCopied: () => void;
}

const SWATCHES: Array<{ color: HighlightColor; bg: string; label: string }> = [
  { color: 'yellow', bg: '#fef08a', label: 'Đánh dấu màu vàng' },
  { color: 'blue', bg: '#bfdbfe', label: 'Đánh dấu màu xanh' },
  { color: 'pink', bg: '#fbcfe8', label: 'Đánh dấu màu hồng' },
];

export function SelectionToolbar({ selection, onHighlight, onAddNote, onCopied }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyQuote() {
    try {
      await navigator.clipboard.writeText(`"${selection.quote}"`);
    } catch {
      // Ignore permission rejection.
    }
    setCopied(true);
    onCopied();
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div
      className="u220-tip"
      style={{ left: selection.x, top: selection.y }}
      role="toolbar"
      aria-label="Công cụ đánh dấu và ghi chú"
      onMouseDown={(e) => e.preventDefault()}
    >
      <div className="flex items-center gap-1 px-1">
        {SWATCHES.map((s) => (
          <button
            key={s.color}
            type="button"
            aria-label={s.label}
            title={s.label}
            onClick={() => onHighlight(s.color)}
            className="h-5 w-5 rounded-full border border-white/40 transition-transform hover:scale-110"
            style={{ backgroundColor: s.bg }}
          />
        ))}
      </div>
      <span className="h-4 w-px bg-white/20" aria-hidden="true" />
      <button
        type="button"
        onClick={onAddNote}
        className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-[12px] font-semibold hover:bg-white/15"
      >
        <PenLine className="h-3.5 w-3.5" />
        <span>Ghi chú</span>
      </button>
      <button
        type="button"
        onClick={copyQuote}
        aria-label="Sao chép đoạn đã chọn"
        className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-[12px] font-semibold hover:bg-white/15"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#4ade80]" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
