// Lucian UX/UI Prompt #219 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#219
import { Moon, Sun } from 'lucide-react';

interface Props {
  dark: boolean;
  onToggle: (next: boolean) => void;
}

type DocWithVT = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

export function LucianThemeToggle({ dark, onToggle }: Props) {
  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    const next = !dark;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as DocWithVT;
    const apply = () => {
      document.documentElement.classList.toggle('dark', next);
      onToggle(next);
    };
    if (!doc.startViewTransition || reduced) {
      apply();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(apply);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 520, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => {});
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="u219-tg apple-btn-secondary flex h-9 w-9 items-center justify-center p-0"
      aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
      aria-pressed={dark}
      title={dark ? 'Giao diện sáng' : 'Giao diện tối'}
    >
      {dark ? <Moon className="h-4 w-4" strokeWidth={1.9} /> : <Sun className="h-4 w-4" strokeWidth={1.9} />}
    </button>
  );
}
