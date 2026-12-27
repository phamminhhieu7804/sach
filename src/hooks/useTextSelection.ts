// Lucian UX/UI Prompt #220 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#220
import { useCallback, useEffect, useState } from 'react';

export interface ActiveSelection {
  quote: string;
  blockId: string;
  x: number;
  y: number;
}

export function useTextSelection(containerRef: React.RefObject<HTMLElement | null>, enabled: boolean) {
  const [selection, setSelection] = useState<ActiveSelection | null>(null);

  const clearSelection = useCallback(() => {
    setSelection(null);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setSelection(null);
      return;
    }

    const inspect = () => {
      const root = containerRef.current;
      const sel = window.getSelection();
      if (!root || !sel || sel.isCollapsed) {
        setSelection(null);
        return;
      }
      const quote = sel.toString().trim();
      if (quote.length < 3 || quote.length > 500) {
        setSelection(null);
        return;
      }
      const anchorEl =
        sel.anchorNode?.nodeType === Node.ELEMENT_NODE
          ? (sel.anchorNode as HTMLElement)
          : sel.anchorNode?.parentElement;
      if (!anchorEl || !root.contains(anchorEl)) {
        setSelection(null);
        return;
      }
      const blockEl = anchorEl.closest<HTMLElement>('[data-block-id]');
      if (!blockEl) {
        setSelection(null);
        return;
      }
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (!rect.width && !rect.height) return;
      const x = Math.max(116, Math.min(window.innerWidth - 116, rect.left + rect.width / 2));
      const y = Math.max(66, rect.top - 10);
      setSelection({ quote, blockId: blockEl.dataset.blockId ?? '', x, y });
    };

    const onUp = () => window.setTimeout(inspect, 10);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelection(null);
    };

    document.addEventListener('mouseup', onUp);
    document.addEventListener('touchend', onUp);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('touchend', onUp);
      document.removeEventListener('keydown', onKey);
    };
  }, [containerRef, enabled]);

  return { selection, clearSelection };
}
