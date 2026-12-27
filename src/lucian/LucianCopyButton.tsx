// Lucian UX/UI Prompt #008 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#008
import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface Props {
  text: string;
  label?: string;
  copiedLabel?: string;
  ariaLabel?: string;
  onCopied?: () => void;
}

export function LucianCopyButton({
  text,
  label = 'Sao chép',
  copiedLabel = 'Đã sao chép',
  ariaLabel,
  onCopied,
}: Props) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.style.cssText = 'position:fixed;opacity:0;top:0';
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    window.clearTimeout(timerRef.current);
    setCopied(true);
    onCopied?.();
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      className={`u008-btn ${copied ? 'is-copied' : ''}`}
      onClick={handleCopy}
      aria-label={ariaLabel ?? label}
    >
      <span className="u008-icon" aria-hidden="true">
        <Copy className="u008-cp h-3.5 w-3.5" strokeWidth={2} />
        <Check className="u008-ok h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
