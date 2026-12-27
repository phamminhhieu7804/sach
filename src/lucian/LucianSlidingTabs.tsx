// Lucian UX/UI Prompt #039 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#039
import { useEffect, useLayoutEffect, useRef } from 'react';

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface Props<T extends string> {
  options: Array<TabOption<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}

export function LucianSlidingTabs<T extends string>({ options, value, onChange, ariaLabel }: Props<T>) {
  const pillRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mountedRef = useRef(false);

  const syncPill = (animate: boolean) => {
    const idx = options.findIndex((o) => o.id === value);
    const btn = btnRefs.current[idx];
    const pill = pillRef.current;
    if (!btn || !pill) return;
    if (!animate) pill.style.transition = 'none';
    pill.style.transform = `translateX(${btn.offsetLeft}px)`;
    pill.style.width = `${btn.offsetWidth}px`;
    if (!animate) {
      void pill.offsetWidth;
      pill.style.transition = '';
    }
  };

  useLayoutEffect(() => {
    syncPill(mountedRef.current);
    mountedRef.current = true;
  });

  useEffect(() => {
    const onResize = () => syncPill(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  function onKey(e: React.KeyboardEvent, idx: number) {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const nextIdx = (idx + delta + options.length) % options.length;
    onChange(options[nextIdx].id);
    btnRefs.current[nextIdx]?.focus();
  }

  return (
    <div className="u039-tabs" role="tablist" aria-label={ariaLabel}>
      <span ref={pillRef} className="u039-pill" aria-hidden="true" />
      {options.map((opt, i) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(el) => { btnRefs.current[i] = el; }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            className="u039-tab"
            onClick={() => onChange(opt.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
