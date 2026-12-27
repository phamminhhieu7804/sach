import { Coffee, FileCheck } from 'lucide-react';
import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';
import type { MktBookPayload } from '../../types/library';

type TabId = 'cafe' | 'cheat';

interface Props {
  tab: TabId;
  onTabChange: (tab: TabId) => void;
  data: MktBookPayload | null;
}

export function MktToolsView({ tab, onTabChange, data }: Props) {
  if (!data) {
    return <div className="py-14 text-center text-[14px] text-[var(--apple-secondary)]">Đang tải sách Marketing...</div>;
  }

  return (
    <div className="mx-auto max-w-[920px] px-4 py-6 pb-28 md:px-8 md:pb-14">
      <div className="mb-4">
        <span className="block text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--apple-accent)]">
          Nguyên lý Marketing Bơm Muối · Kotler &amp; Armstrong 2026
        </span>
        <h1 className="text-[24px] font-bold tracking-tight">Case xe cà phê muối và tờ dán bàn 1 trang</h1>
      </div>

      <div className="mb-5">
        <LucianSlidingTabs<TabId>
          ariaLabel="Tài nguyên Marketing"
          value={tab}
          onChange={onTabChange}
          options={[
            { id: 'cafe', label: 'Case cà phê muối 25k' },
            { id: 'cheat', label: 'Tờ dán bàn 8 chương' },
          ]}
        />
      </div>

      {tab === 'cafe' && (
        <div className="apple-card p-5">
          <div className="mb-3 flex items-center gap-2 text-[16px] font-bold">
            <Coffee className="h-4 w-4 text-[#b45309]" />
            <span>Ráp cả 8 chương vào xe cà phê muối mang đi 25k</span>
          </div>
          <div className="divide-y divide-[var(--apple-line)] text-[13.5px]">
            {data.cafeCase.map((c, i) => (
              <div key={i} className="grid gap-1.5 py-3 sm:grid-cols-[150px_1fr_1.3fr] sm:gap-3">
                <strong className="text-[var(--apple-accent)]">{c.step}</strong>
                <span className="font-semibold">{c.choice}</span>
                <span className="text-[var(--apple-secondary)]">{c.action}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'cheat' && (
        <div className="space-y-4">
          <div className="apple-card overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-[13px]">
              <thead className="bg-[var(--apple-muted)] text-[11.5px] font-bold text-[var(--apple-secondary)]">
                <tr>
                  <th className="px-3.5 py-2.5">Chương</th>
                  <th className="px-3.5 py-2.5">Khung cốt lõi</th>
                  <th className="px-3.5 py-2.5">Câu chốt nhói tim</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--apple-line)]">
                {data.cheatRows.map((r, i) => (
                  <tr key={i}>
                    <td className="px-3.5 py-2.5 font-bold text-[var(--apple-accent)]">{r.chapter}</td>
                    <td className="px-3.5 py-2.5 font-medium">{r.framework}</td>
                    <td className="px-3.5 py-2.5 text-[var(--apple-secondary)]">{r.punchline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.rescue5 && (
            <div className="rounded-[16px] border-l-[4px] border-[#0f766e] bg-[var(--apple-green-soft)] p-4 text-[13.5px] leading-relaxed whitespace-pre-line text-[#0f2d4a] dark:text-[#f5f5f7]">
              <div className="mb-1 flex items-center gap-1.5 font-bold text-[#0f766e] dark:text-[#5eead4]">
                <FileCheck className="h-4 w-4" />
                <span>5 câu tự cứu trước khi đổ tiền bán hàng</span>
              </div>
              {data.rescue5}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
