import { Check, ChevronDown, Wallet } from 'lucide-react';
import { useState } from 'react';
import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';
import type { MoneyBookPayload } from '../../types/library';

type TabId = 'salary' | 'sleep' | 'traps' | 'quizzes';

interface Props {
  tab: TabId;
  onTabChange: (tab: TabId) => void;
  data: MoneyBookPayload | null;
  sleepChecked: number[];
  onToggleSleep: (idx: number) => void;
  revealedQuizzes: string[];
  onToggleReveal: (id: string) => void;
}

const fmtTrieu = (n: number) => `${(n / 1_000_000).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} tr`;

export function MoneyToolsView({
  tab,
  onTabChange,
  data,
  sleepChecked,
  onToggleSleep,
  revealedQuizzes,
  onToggleReveal,
}: Props) {
  const [income, setIncome] = useState(15_000_000);
  const [splits, setSplits] = useState([50, 20, 20, 10]);

  if (!data) {
    return <div className="py-14 text-center text-[14px] text-[var(--apple-secondary)]">Đang tải sách Tâm lý học về tiền...</div>;
  }

  const labels = [
    { name: 'Thiết yếu (nhà, ăn, đi lại)', color: '#0071e3' },
    { name: 'Dự phòng khẩn cấp', color: '#1e8e3e' },
    { name: 'Đầu tư dài hạn', color: '#b86700' },
    { name: 'Tự thưởng nhẹ nhàng', color: '#7e22ce' },
  ];
  const score = sleepChecked.length;
  const diag = score <= 4
    ? 'Đang có nhiều điểm hỏng đơn lẻ, hãy ưu tiên lập quỹ dự phòng trước.'
    : score <= 7
      ? 'Nền ổn định, chỉ cần dọn thêm vài bẫy tiêu tiền cảm xúc.'
      : 'Rất vững vàng và ổn định tài chính ngay cả khi thị trường biến động.';

  return (
    <div className="mx-auto max-w-[920px] px-4 py-6 pb-28 md:px-8 md:pb-14">
      <div className="mb-4">
        <span className="block text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--apple-accent)]">
          Tâm lý học về tiền · Morgan Housel
        </span>
        <h1 className="text-[24px] font-bold tracking-tight">Chia lương, tự chấm và 6 bẫy cảm xúc</h1>
      </div>

      <div className="mb-5 overflow-x-auto">
        <LucianSlidingTabs<TabId>
          ariaLabel="Công cụ Tâm lý tiền"
          value={tab}
          onChange={onTabChange}
          options={[
            { id: 'salary', label: 'Chia lương' },
            { id: 'sleep', label: `10 dấu hiệu (${score}/10)` },
            { id: 'traps', label: '6 bẫy & Quy tắc' },
            { id: 'quizzes', label: 'Tình huống A/B/C' },
          ]}
        />
      </div>

      {tab === 'salary' && (
        <div className="mx-auto max-w-[560px] space-y-4">
          <div className="rounded-[20px] bg-gradient-to-br from-[#1d1d1f] to-[#2c2c2e] p-5 text-white">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.05em] text-white/70">
              <Wallet className="h-3.5 w-3.5" />
              <span>Thu nhập giả định mỗi tháng</span>
            </div>
            <div className="mt-1 text-[30px] font-bold tabular-nums">
              {income.toLocaleString('vi-VN')} đ
            </div>
            <input
              type="number"
              min={1_000_000}
              step={1_000_000}
              aria-label="Nhập mức lương hàng tháng"
              className="mt-3 w-full rounded-[12px] bg-white/15 px-3.5 py-2 text-[14px] text-white tabular-nums outline-none placeholder:text-white/50 focus:ring-2 focus:ring-[#0a84ff]"
              value={income}
              onChange={(e) => setIncome(Math.max(0, Number(e.target.value) || 0))}
            />
            <div className="mt-4 flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-white/10">
              {splits.map((pct, i) => (
                <span key={i} style={{ width: `${pct}%`, background: labels[i].color }} />
              ))}
            </div>
          </div>

          <div className="apple-card divide-y divide-[var(--apple-line)] px-4 py-1">
            {labels.map((lb, i) => (
              <div key={lb.name} className="flex items-center justify-between gap-3 py-3 text-[13.5px]">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: lb.color }} />
                  <span>{lb.name} ({splits[i]}%)</span>
                </span>
                <strong className="shrink-0 tabular-nums">{fmtTrieu((income * splits[i]) / 100)}</strong>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: 'Cân bằng 50/20/20/10', vals: [50, 20, 20, 10] },
              { label: 'Tích lũy 45/20/30/5', vals: [45, 20, 30, 5] },
              { label: 'Mới đi làm 60/20/10/10', vals: [60, 20, 10, 10] },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setSplits(p.vals)}
                className="apple-btn-secondary min-h-[36px] px-3 text-[12px]"
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="text-center text-[12px] text-[var(--apple-tertiary)]">
            Minh họa học tập cá nhân, không phải tư vấn đầu tư tài chính.
          </p>
        </div>
      )}

      {tab === 'sleep' && (
        <div className="space-y-4">
          <div className="apple-card flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <div className="text-[13px] font-bold text-[var(--apple-accent)] tabular-nums">
                Điểm ổn định tài chính: {score}/10
              </div>
              <p className="mt-0.5 text-[13.5px] text-[var(--apple-secondary)]">{diag}</p>
            </div>
          </div>
          <div className="apple-card divide-y divide-[var(--apple-line)] overflow-hidden">
            {data.sleepSigns.map((sign, idx) => {
              const checked = sleepChecked.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleSleep(idx)}
                  className="flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--apple-muted)]/60"
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                      checked ? 'border-[#34c759] bg-[#34c759] text-white' : 'border-[var(--apple-line-strong)]'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span className={`text-[14px] leading-snug ${checked ? 'font-semibold' : ''}`}>{sign}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'traps' && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {data.traps.map((t, i) => (
              <div key={i} className="apple-card p-4">
                <h2 className="text-[14.5px] font-bold text-[var(--apple-red-ink)]">{t.name}</h2>
                <p className="mt-1 text-[13px] text-[var(--apple-secondary)]">{t.sign}</p>
                <div className="mt-2.5 rounded-[12px] bg-[var(--apple-green-soft)] px-3 py-2 text-[12.5px] font-semibold text-[#166534] dark:text-[#5eead4]">
                  Tự chặn: {t.blocker}
                </div>
              </div>
            ))}
          </div>
          <div className="apple-card p-5">
            <h2 className="mb-3 text-[16px] font-bold">10 quy tắc cơ bản từ sách gốc</h2>
            <div className="divide-y divide-[var(--apple-line)] text-[13.5px]">
              {data.tenRules.map((r, i) => (
                <div key={i} className="grid gap-1 py-2.5 sm:grid-cols-[200px_1fr]">
                  <strong>{r.rule}</strong>
                  <span className="text-[var(--apple-secondary)]">{r.action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'quizzes' && (
        <div className="space-y-3">
          {data.quizPacks.map((qp) => {
            const open = revealedQuizzes.includes(qp.id);
            return (
              <div key={qp.id} className="apple-card p-4 sm:p-5">
                <h2 className="mb-2 text-[14.5px] font-bold text-[var(--apple-accent)]">{qp.title}</h2>
                <p className="whitespace-pre-line text-[13.5px] leading-relaxed">{qp.body}</p>
                {qp.answerKey && (
                  <>
                    <button
                      type="button"
                      onClick={() => onToggleReveal(qp.id)}
                      className="apple-btn-secondary mt-3 inline-flex min-h-[38px] items-center gap-1.5 px-3.5 text-[12.5px]"
                    >
                      <span>{open ? 'Ẩn đáp án và phân tích' : 'Xem đáp án và phân tích'}</span>
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <div className="mt-3 rounded-[14px] border-l-[3px] border-[#b45309] bg-[var(--apple-amber-soft)] p-3.5 text-[13px] leading-relaxed">
                        {qp.answerKey}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
