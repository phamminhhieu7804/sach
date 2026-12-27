// Lucian UX/UI Prompt #435 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#435
import { Check, X } from 'lucide-react';
import type { ToastItem } from '../types/curriculum';

interface Props {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

export function LucianToastStack({ toasts, onDismiss }: Props) {
  if (!toasts.length) return null;
  return (
    <div className="u435-stack" role="status" aria-live="polite">
      {toasts.slice(-3).map((t) => (
        <div key={t.id} className="u435-toast">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34c759] text-white">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="whitespace-nowrap">{t.message}</span>
          {t.onUndo && (
            <button
              type="button"
              onClick={() => {
                t.onUndo?.();
                onDismiss(t.id);
              }}
              className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold hover:bg-white/25"
            >
              {t.undoLabel ?? 'Hoàn tác'}
            </button>
          )}
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Đóng thông báo"
            className="rounded-full p-0.5 opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
