// Lucian UX/UI Prompt #058 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#058
import { Check } from 'lucide-react';

interface Props {
  percent: number;
  size?: number;
  label?: string;
}

export function LucianProgressRing({ percent, size = 28, label }: Props) {
  const clamped = Math.max(0, Math.min(100, percent));
  const done = clamped >= 99;
  const r = 10;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - clamped / 100);

  return (
    <span
      className="u058-ring relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'Tiến độ'}
    >
      <svg viewBox="0 0 26 26" className="-rotate-90" width={size} height={size} aria-hidden="true">
        <circle cx="13" cy="13" r={r} fill="none" stroke="var(--ux-surface-3)" strokeWidth="2.8" />
        <circle
          className="fg"
          cx="13"
          cy="13"
          r={r}
          fill="none"
          stroke={done ? '#34c759' : 'var(--apple-accent)'}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      {done && (
        <Check
          className="absolute h-3 w-3 text-[#1e8e3e] dark:text-[#5eead4]"
          strokeWidth={3}
          aria-hidden="true"
        />
      )}
    </span>
  );
}
