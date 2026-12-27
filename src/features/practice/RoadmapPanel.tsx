// Lucian UX/UI Prompt #014 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#014
import { Check } from 'lucide-react';
import { ROADMAP_WEEKS } from '../../data/modulesMeta';
import { LucianProgressRing } from '../../lucian/LucianProgressRing';
import type { SudsRecord, WeekLog } from '../../types/curriculum';
import { calcPercent } from '../../utils/scoring';

interface Props {
  weekLogs: Record<number, WeekLog>;
  onUpdateWeek: (week: number, patch: Partial<WeekLog>) => void;
  suds: SudsRecord[];
  onUpdateSuds: (rung: number, patch: Partial<SudsRecord>) => void;
}

export function RoadmapPanel({ weekLogs, onUpdateWeek, suds, onUpdateSuds }: Props) {
  const doneCount = ROADMAP_WEEKS.filter((w) => weekLogs[w.week]?.done).length;
  const pct = calcPercent(doneCount, ROADMAP_WEEKS.length);

  return (
    <div className="space-y-5">
      <div className="apple-card p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-bold">Lộ trình 12 tuần tập song song, 25 đến 30 phút mỗi ngày</h2>
            <p className="text-[13px] text-[var(--apple-secondary)]">
              Ngày bận làm bản tối thiểu 5 phút để giữ mạch. Dữ liệu tự lưu trên máy.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <LucianProgressRing percent={pct} size={38} label="Tiến độ 12 tuần" />
            <span className="text-[13px] font-bold tabular-nums">{doneCount}/12</span>
          </div>
        </div>

        <div className="space-y-2.5">
          {ROADMAP_WEEKS.map((w) => {
            const log = weekLogs[w.week] ?? { done: false, suds: '', fillersPerMin: '', nextFix: '' };
            return (
              <div
                key={w.week}
                className={`rounded-[16px] border p-3.5 transition-colors ${
                  log.done
                    ? 'border-[#34c759]/30 bg-[var(--apple-green-soft)]/60'
                    : 'border-[var(--apple-line)] bg-[var(--apple-muted)]/60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    aria-pressed={log.done}
                    aria-label={`Đánh dấu Tuần ${w.week}`}
                    onClick={() => onUpdateWeek(w.week, { done: !log.done })}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      log.done
                        ? 'border-[#34c759] bg-[#34c759] text-white'
                        : 'border-[var(--apple-line-strong)] bg-[var(--apple-surface)]'
                    }`}
                  >
                    {log.done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[14px] font-bold ${log.done ? 'line-through opacity-65' : ''}`}>
                        Tuần {w.week} · {w.focus}
                      </span>
                      <span className="rounded-full bg-[var(--apple-accent-soft)] px-2 py-0.5 text-[10.5px] font-bold text-[var(--apple-accent)]">
                        {w.rung}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] leading-snug text-[var(--apple-secondary)]">{w.activities}</p>
                    <p className="mt-0.5 text-[12px] font-medium">Đầu ra: {w.deliverable}</p>

                    <div className="mt-2.5 grid gap-2 sm:grid-cols-[90px_110px_1fr]">
                      <input
                        className="apple-input py-1.5 text-[12.5px] tabular-nums"
                        placeholder="Lo âu /10"
                        value={log.suds}
                        onChange={(e) => onUpdateWeek(w.week, { suds: e.target.value })}
                        aria-label={`Điểm lo âu tuần ${w.week}`}
                      />
                      <input
                        className="apple-input py-1.5 text-[12.5px] tabular-nums"
                        placeholder="Từ thừa/phút"
                        value={log.fillersPerMin}
                        onChange={(e) => onUpdateWeek(w.week, { fillersPerMin: e.target.value })}
                        aria-label={`Từ thừa mỗi phút Tuần ${w.week}`}
                      />
                      <input
                        className="apple-input py-1.5 text-[12.5px]"
                        placeholder="1 điểm cần sửa tuần kế..."
                        value={log.nextFix}
                        onChange={(e) => onUpdateWeek(w.week, { nextFix: e.target.value })}
                        aria-label={`Ghi chú sửa Tuần ${w.week}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="apple-card p-4 sm:p-6">
        <h3 className="mb-1 text-[16px] font-bold">Phiếu tự ghi điểm lo âu 6 bậc từ 0 đến 10</h3>
        <p className="mb-3 text-[12.5px] text-[var(--apple-secondary)]">
          Chỉ lên bậc mới khi điểm lo âu giảm còn khoảng 3 đến 4 qua 2 hoặc 3 lần tập. Nếu vẫn kẹt mức 8 đến 10 trên 10 nhiều tuần liền kèm khó thở hoặc hoảng loạn, hãy dừng tự ép tập và gặp bác sĩ hoặc chuyên gia tâm lý.
        </p>
        <div className="overflow-x-auto rounded-[14px] border border-[var(--apple-line)]">
          <table className="w-full min-w-[540px] text-left text-[12.5px]">
            <thead className="bg-[var(--apple-muted)] text-[11.5px] text-[var(--apple-secondary)]">
              <tr>
                <th className="px-3 py-2">Bậc</th>
                <th className="w-24 px-2 py-2">Ngày</th>
                <th className="w-20 px-2 py-2">Trước</th>
                <th className="w-20 px-2 py-2">Sau</th>
                <th className="px-2 py-2">Điểm làm tốt / cần sửa</th>
              </tr>
            </thead>
            <tbody>
              {suds.map((row) => (
                <tr key={row.rung} className="border-t border-[var(--apple-line)]">
                  <td className="px-3 py-2 font-semibold">{row.label}</td>
                  <td className="px-2 py-1.5">
                    <input
                      className="apple-input py-1 text-[12px] tabular-nums"
                      placeholder="dd/mm"
                      value={row.date}
                      onChange={(e) => onUpdateSuds(row.rung, { date: e.target.value })}
                    />
                  </td>
                  <td className="px-2 py-1.5">
                    <input
                      className="apple-input py-1 text-[12px] tabular-nums"
                      placeholder="/10"
                      value={row.before}
                      onChange={(e) => onUpdateSuds(row.rung, { before: e.target.value })}
                    />
                  </td>
                  <td className="px-2 py-1.5">
                    <input
                      className="apple-input py-1 text-[12px] tabular-nums"
                      placeholder="/10"
                      value={row.after}
                      onChange={(e) => onUpdateSuds(row.rung, { after: e.target.value })}
                    />
                  </td>
                  <td className="px-2 py-1.5">
                    <input
                      className="apple-input py-1 text-[12px]"
                      placeholder="Ghi ngắn..."
                      value={row.note}
                      onChange={(e) => onUpdateSuds(row.rung, { note: e.target.value })}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
