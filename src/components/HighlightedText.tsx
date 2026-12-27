// Lucian UX/UI Prompt #139 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#139
import type { HighlightEntry } from '../types/curriculum';
import { splitTextByHighlights } from '../utils/highlights';

interface Props {
  text: string;
  highlights: HighlightEntry[];
  onEditHighlight: (entry: HighlightEntry) => void;
}

export function HighlightedText({ text, highlights, onEditHighlight }: Props) {
  const segments = splitTextByHighlights(text, highlights);
  return (
    <>
      {segments.map((seg, i) => {
        if (!seg.highlight) return <span key={i}>{seg.text}</span>;
        const entry = seg.highlight;
        return (
          <mark
            key={`${entry.id}-${i}`}
            data-hl-id={entry.id}
            data-color={entry.color}
            className="hl-mark"
            title={entry.note ? `Ghi chú: ${entry.note}` : 'Bấm để sửa/thêm ghi chú'}
            onClick={(e) => {
              e.stopPropagation();
              onEditHighlight(entry);
            }}
          >
            {seg.text}
          </mark>
        );
      })}
    </>
  );
}
