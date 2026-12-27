// Lucian UX/UI Prompt #139 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#139
import { MessageSquare, Smile, Zap } from 'lucide-react';
import { HighlightedText } from '../../components/HighlightedText';
import type { CalloutTone, HighlightEntry, LessonBlock } from '../../types/curriculum';

interface Props {
  block: LessonBlock;
  highlights: HighlightEntry[];
  onEditHighlight: (entry: HighlightEntry) => void;
}

const CALLOUT_STYLES: Record<CalloutTone, { wrap: string; title: string }> = {
  teal: {
    wrap: 'bg-[var(--apple-green-soft)] border-l-[3px] border-[#15803d] dark:border-[#34c759]',
    title: 'text-[#166534] dark:text-[#5eead4]',
  },
  slate: {
    wrap: 'bg-[var(--apple-muted)] border-l-[3px] border-[#0f2d4a] dark:border-[#94a3b8]',
    title: 'text-[#0f2d4a] dark:text-[#e2e8f0]',
  },
  amber: {
    wrap: 'bg-[var(--apple-amber-soft)] border-l-[3px] border-[#b45309] dark:border-[#ff9500]',
    title: 'text-[var(--apple-amber-ink)]',
  },
  warn: {
    wrap: 'bg-[var(--apple-red-soft)] border-l-[3px] border-[#d93025] dark:border-[#ff453a]',
    title: 'text-[var(--apple-red-ink)]',
  },
};

function PinnedNotes({
  entries,
  onEdit,
}: {
  entries: HighlightEntry[];
  onEdit: (e: HighlightEntry) => void;
}) {
  const noted = entries.filter((h) => h.note.trim());
  if (!noted.length) return null;
  return (
    <div className="mt-2.5 space-y-2">
      {noted.map((n) => (
        <button
          key={n.id}
          type="button"
          onClick={() => onEdit(n)}
          className="u139-note block w-full text-left transition-transform active:scale-[0.99]"
        >
          <span className="mb-0.5 flex items-center gap-1.5 text-[11px] font-bold text-[var(--apple-amber-ink)]">
            <MessageSquare className="h-3 w-3 shrink-0" />
            <span>Ghi chú đã ghim</span>
          </span>
          <span className="block text-[13px] leading-snug text-[var(--apple-ink)]">{n.note}</span>
        </button>
      ))}
    </div>
  );
}

export function BlockRenderer({ block, highlights, onEditHighlight }: Props) {
  const blockHls = highlights.filter((h) => h.blockId === block.id);

  if (block.type === 'heading') {
    const Tag = block.level === 2 ? 'h2' : 'h3';
    return (
      <Tag
        data-toc-heading={block.id}
        data-block-id={block.id}
        className={
          block.level === 2
            ? 'mt-6 mb-2.5 text-[18.5px] font-bold tracking-tight scroll-mt-20'
            : 'mt-5 mb-2 text-[15px] font-bold tracking-tight scroll-mt-20'
        }
      >
        {block.text}
      </Tag>
    );
  }

  if (block.type === 'formula') {
    return (
      <div
        data-block-id={block.id}
        className="mb-4 rounded-[14px] border border-[#0f766e]/25 bg-[var(--apple-green-soft)] px-4 py-3 border-l-[4px] border-l-[#0f766e] dark:border-[#34c759]/35 dark:border-l-[#34c759]"
      >
        <div className="flex items-start gap-2 text-[14px] leading-snug font-semibold text-[#0f2d4a] dark:text-[#f5f5f7]">
          <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e] dark:text-[#5eead4]" strokeWidth={2.2} />
          <span>
            <span className="mr-1.5 text-[11.5px] font-bold uppercase tracking-[0.03em] text-[#0f766e] dark:text-[#5eead4]">
              Chốt nhanh 1 câu:
            </span>
            <HighlightedText text={block.text} highlights={blockHls} onEditHighlight={onEditHighlight} />
          </span>
        </div>
        <PinnedNotes entries={blockHls} onEdit={onEditHighlight} />
      </div>
    );
  }

  if (block.type === 'diagram') {
    return (
      <figure data-block-id={block.id} className="mb-5">
        <div className="overflow-hidden rounded-[18px] border border-[var(--apple-line-strong)] bg-white p-1.5 shadow-sm">
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            className="block h-auto w-full rounded-[12px]"
          />
        </div>
        <figcaption className="mt-2 text-center text-[12px] italic text-[var(--apple-secondary)]">
          {block.caption}
        </figcaption>
      </figure>
    );
  }

  if (block.type === 'paragraph') {
    return (
      <div data-block-id={block.id} className="mb-3.5">
        <p className="text-[15px] leading-[1.7] text-[var(--apple-ink)]">
          {block.lead && <strong className="font-semibold">{block.lead}</strong>}
          <HighlightedText text={block.text} highlights={blockHls} onEditHighlight={onEditHighlight} />
        </p>
        <PinnedNotes entries={blockHls} onEdit={onEditHighlight} />
      </div>
    );
  }

  if (block.type === 'bullets') {
    return (
      <div data-block-id={block.id} className="mb-4">
        <ul className="space-y-2.5 pl-1">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-2.5 text-[14.5px] leading-[1.65]">
              <span className="mt-0.5 shrink-0 font-bold text-[var(--apple-accent)]">
                {it.num ?? '•'}
              </span>
              <span>
                {it.lead && <strong className="font-semibold">{it.lead}</strong>}
                <HighlightedText text={it.text} highlights={blockHls} onEditHighlight={onEditHighlight} />
              </span>
            </li>
          ))}
        </ul>
        <PinnedNotes entries={blockHls} onEdit={onEditHighlight} />
      </div>
    );
  }

  if (block.type === 'table') {
    return (
      <div data-block-id={block.id} className="mb-4 overflow-x-auto rounded-[16px] border border-[var(--apple-line-strong)]">
        <table className="w-full min-w-[460px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="bg-[var(--apple-muted)] text-[12px] font-semibold text-[var(--apple-secondary)]">
              {block.headers.map((h, i) => (
                <th key={i} className="border-b border-[var(--apple-line)] px-3.5 py-2.5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, ri) => (
              <tr key={ri} className="border-b border-[var(--apple-line)] last:border-b-0">
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`px-3.5 py-2.5 align-top leading-relaxed whitespace-pre-line ${
                      ci === 0 ? 'font-semibold text-[var(--apple-ink)]' : 'text-[var(--apple-ink)]'
                    }`}
                  >
                    <HighlightedText text={cell} highlights={blockHls} onEditHighlight={onEditHighlight} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === 'examples') {
    return (
      <div
        data-block-id={block.id}
        className="mb-4 rounded-[18px] border border-[var(--example-border)] bg-[var(--example-bg)] p-4"
      >
        <div className="mb-2.5 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.03em] text-[var(--example-accent)]">
          <Smile className="h-4 w-4 shrink-0" strokeWidth={2} />
          <span>{block.title}</span>
        </div>
        <div className="space-y-2">
          {block.items.map((it, i) => (
            <p key={i} className="text-[13.5px] leading-[1.6] text-[var(--apple-ink)]">
              <strong className="font-semibold">{it.lead}</strong>
              <HighlightedText text={it.text} highlights={blockHls} onEditHighlight={onEditHighlight} />
            </p>
          ))}
        </div>
        <PinnedNotes entries={blockHls} onEdit={onEditHighlight} />
      </div>
    );
  }

  const tone = CALLOUT_STYLES[block.tone];
  return (
    <div data-block-id={block.id} className={`mb-4 rounded-[14px] p-4 ${tone.wrap}`}>
      <div className={`mb-2 text-[12px] font-bold uppercase tracking-[0.03em] ${tone.title}`}>
        {block.title}
      </div>
      <div className="space-y-1.5">
        {block.items.map((it, i) => (
          <p key={i} className="text-[13.5px] leading-[1.6] text-[var(--apple-ink)]">
            {it.lead && <strong className="font-semibold">{it.lead}</strong>}
            <HighlightedText text={it.text} highlights={blockHls} onEditHighlight={onEditHighlight} />
          </p>
        ))}
      </div>
      <PinnedNotes entries={blockHls} onEdit={onEditHighlight} />
    </div>
  );
}
