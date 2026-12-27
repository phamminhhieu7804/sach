// Lucian UX/UI Prompt #058 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#058
import { useEffect, useState } from 'react';

export function useReadingProgress(lessonId: string) {
  const [percent, setPercent] = useState(0);
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');

  useEffect(() => {
    const sync = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 40 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 100;
      setPercent(p);

      const headings = Array.from(document.querySelectorAll<HTMLElement>('[data-toc-heading]'));
      if (!headings.length) return;
      let current = headings[0].dataset.tocHeading ?? '';
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= 120) {
          current = h.dataset.tocHeading ?? current;
        }
      }
      setActiveHeadingId(current);
    };

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [lessonId]);

  return { percent, activeHeadingId };
}
