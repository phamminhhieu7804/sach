import { Check, RotateCcw } from 'lucide-react';
import { OUTCOME_QUESTIONS, RUBRIC_CRITERIA, SLIDE_CHECKS } from '../../data/toolsData';
import { LucianProgressRing } from '../../lucian/LucianProgressRing';
import { calcRubricTotal, getRubricDiagnosis } from '../../utils/scoring';

interface Props {
  scores: Record<string, number>;
  onChangeScores: (next: Record<string, number>) => void;
  slideChecks: Record<number, boolean>;
  onChangeSlideChecks: (next: Record<number, boolean>) => void;
}

export function RubricPanel({ scores, onChangeScores, slideChecks, onChangeSlideChecks }: Props) {
  const total = calcRubricTotal(scores, RUBRIC_CRITERIA.map((c) => c.id));
  const diag = getRubricDiagnosis(total);

  const badgeTone =
    diag.tone === 'green'
      ? 'bg-[var(--apple-green-soft)] text-[var(--apple-green-ink)]'
      : diag.tone === 'amber'
        ? 'bg-[var(--apple-amber-soft)] text-[var(--apple-amber-ink)]'
        : 'bg-[var(--apple-red-soft)] text-[var(--apple-red-ink)]';

  return (
    <div className="space-y-5">
      <div className="apple-card p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <LucianProgressRing percent={total} size={52} label="Tổng điểm chấm" />
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-[28px] font-bold leading-none tabular-nums">{total}</span>
                <span className="text-[14px] font-semibold text-[var(--apple-secondary)]">/ 100 điểm</span>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeTone}`}>
                  {diag.label}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[var(--apple-secondary)]">{diag.detail}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChangeScores({})}
            className="apple-btn-secondary inline-flex h-9 items-center gap-1.5 px-3.5 text-[12.5px]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Đặt lại</span>
          </button>
        </div>

        <div className="space-y-3.5">
          {RUBRIC_CRITERIA.map((c) => {
            const val = scores[c.id] ?? 0;
            return (
              <div key={c.id} className="rounded-[16px] bg-[var(--apple-muted)] p-3.5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label htmlFor={`rub-${c.id}`} className="text-[14px] font-bold">
                    {c.title}
                  </label>
                  <span className="text-[13.5px] font-bold text-[var(--apple-accent)] tabular-nums">
                    {val} / {c.max}
                  </span>
                </div>
                <input
                  id={`rub-${c.id}`}
                  type="range"
                  min={0}
                  max={c.max}
                  step={1}
                  value={val}
                  onChange={(e) => onChangeScores({ ...scores, [c.id]: Number(e.target.value) })}
                  className="mb-2.5 w-full accent-[var(--apple-accent)]"
                />
                <div className="grid gap-1.5 text-[11.5px] text-[var(--apple-secondary)] sm:grid-cols-3">
                  <p><b className="text-[var(--apple-red-ink)]">Yếu:</b> {c.weak}</p>
                  <p><b className="text-[var(--apple-amber-ink)]">Đạt:</b> {c.pass}</p>
                  <p><b className="text-[var(--apple-green-ink)]">Tốt:</b> {c.good}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="apple-card p-5">
          <h3 className="mb-3 text-[15.5px] font-bold">Kiểm tra phụ cho trang chiếu khi có dùng</h3>
          <div className="space-y-2.5">
            {SLIDE_CHECKS.map((txt, i) => {
              const checked = Boolean(slideChecks[i]);
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => onChangeSlideChecks({ ...slideChecks, [i]: !checked })}
                  className="flex w-full items-start gap-2.5 rounded-[12px] bg-[var(--apple-muted)] p-3 text-left text-[13px] leading-snug"
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                      checked ? 'border-[#34c759] bg-[#34c759] text-white' : 'border-[var(--apple-line-strong)] bg-[var(--apple-surface)]'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span>{txt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="apple-card p-5">
          <h3 className="mb-3 text-[15.5px] font-bold">3 câu hỏi kiểm tra kết quả đầu ra</h3>
          <ol className="space-y-2.5">
            {OUTCOME_QUESTIONS.map((q, i) => (
              <li key={i} className="rounded-[12px] bg-[var(--apple-muted)] p-3 text-[13px] leading-relaxed">
                <span className="font-bold text-[var(--apple-accent)]">{i + 1}. </span>
                &ldquo;{q}&rdquo;
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
