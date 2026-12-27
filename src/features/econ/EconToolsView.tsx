import { Check, ChevronDown, HelpCircle, Lightbulb, Newspaper } from 'lucide-react';
import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';
import type { EconBookPayload } from '../../types/library';

type TabId = 'rules' | 'news' | 'quizzes';

interface Props {
  tab: TabId;
  onTabChange: (tab: TabId) => void;
  econData: EconBookPayload | null;
  revealedQuizzes: string[];
  onToggleReveal: (id: string) => void;
}

export function EconToolsView({
  tab,
  onTabChange,
  econData,
  revealedQuizzes,
  onToggleReveal,
}: Props) {
  if (!econData) {
    return (
      <div className="mx-auto max-w-[900px] px-4 py-12 text-center text-[14px] text-[var(--apple-secondary)]">
        Đang tải dữ liệu Kinh tế học cơ bản...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[960px] px-4 py-6 pb-28 md:px-8 md:pb-14">
      <div className="mb-4">
        <span className="block text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--apple-accent)]">
          Kinh tế học cơ bản · Thomas Sowell
        </span>
        <h1 className="text-[24px] font-bold tracking-tight">Quy luật, tin tức và 16 tình huống</h1>
        <p className="mt-1 text-[13.5px] text-[var(--apple-secondary)]">
          Ôn nhanh trước khi họp hoặc đọc tin kinh tế mỗi sáng.
        </p>
      </div>

      <div className="mb-5 overflow-x-auto">
        <LucianSlidingTabs<TabId>
          ariaLabel="Công cụ sách Kinh tế học"
          value={tab}
          onChange={onTabChange}
          options={[
            { id: 'rules', label: `10 quy luật vàng` },
            { id: 'news', label: `7 câu bắt bài tin` },
            { id: 'quizzes', label: `16 tình huống (${revealedQuizzes.length}/16)` },
          ]}
        />
      </div>

      {tab === 'rules' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {econData.goldenRules.map((item, idx) => (
            <div key={idx} className="apple-card flex gap-3 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--apple-accent-soft)] text-[13px] font-bold text-[var(--apple-accent)] tabular-nums">
                {idx + 1}
              </span>
              <div>
                <h2 className="text-[14.5px] font-bold leading-snug">{item.rule}</h2>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--apple-secondary)]">{item.summary}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'news' && (
        <div className="space-y-3">
          {econData.newsOneLiner && (
            <div className="rounded-[16px] border-l-[4px] border-[#0f766e] bg-[var(--apple-green-soft)] p-4 text-[14px] font-semibold leading-relaxed text-[#0f2d4a] dark:text-[#f5f5f7]">
              <div className="mb-1 flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.03em] text-[#0f766e] dark:text-[#5eead4]">
                <Lightbulb className="h-4 w-4" />
                <span>Công thức nhớ nhanh 1 dòng</span>
              </div>
              {econData.newsOneLiner}
            </div>
          )}
          <div className="apple-card divide-y divide-[var(--apple-line)] overflow-hidden">
            {econData.newsQuestions.map((q, idx) => (
              <div key={idx} className="flex gap-3 p-4">
                <Newspaper className="mt-0.5 h-4 w-4 shrink-0 text-[var(--apple-accent)]" />
                <div>
                  <h3 className="text-[14.5px] font-bold leading-snug">{q.question}</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--apple-secondary)]">{q.how}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'quizzes' && (
        <div className="space-y-3">
          {econData.quizzes.map((qz, idx) => {
            const open = revealedQuizzes.includes(qz.id);
            return (
              <div key={qz.id} className="apple-card p-4 sm:p-5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-accent-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--apple-accent)]">
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>Tình huống {idx + 1}/16 · {qz.source}</span>
                  </span>
                  {open && (
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--apple-green-ink)]">
                      <Check className="h-3.5 w-3.5" />
                      <span>Đã xem</span>
                    </span>
                  )}
                </div>
                <p className="text-[14.5px] font-semibold leading-relaxed">{qz.question}</p>
                <button
                  type="button"
                  onClick={() => onToggleReveal(qz.id)}
                  className="apple-btn-secondary mt-3 inline-flex min-h-[38px] items-center gap-1.5 px-3.5 text-[12.5px]"
                >
                  <span>{open ? 'Ẩn đáp án' : 'Xem đáp án giải thích'}</span>
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <div className="mt-3 rounded-[14px] border-l-[3px] border-[#b45309] bg-[var(--apple-amber-soft)] p-3.5 text-[13.5px] leading-relaxed">
                    <strong className="text-[var(--apple-amber-ink)]">Gợi ý đáp án: </strong>
                    {qz.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
