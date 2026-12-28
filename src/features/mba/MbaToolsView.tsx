import { Calculator } from 'lucide-react';
import { useState } from 'react';
import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';
import type { MbaBookPayload } from '../../types/library';

type TabId = 'calc' | 'formulas' | 'cases' | 'more';
type CalcMode = 'bep' | 'margin' | 'roas';

interface Props {
  tab: TabId;
  onTabChange: (tab: TabId) => void;
  data: MbaBookPayload | null;
}

const fmtVnd = (n: number) => `${Math.round(n).toLocaleString('vi-VN')} đ`;

export function MbaToolsView({ tab, onTabChange, data }: Props) {
  const [calcMode, setCalcMode] = useState<CalcMode>('bep');
  const [fixedCost, setFixedCost] = useState(120_000_000);
  const [price, setPrice] = useState(45_000);
  const [unitCost, setUnitCost] = useState(18_000);
  const [adFeePct, setAdFeePct] = useState(15);

  if (!data) {
    return <div className="py-14 text-center text-[14px] text-[var(--apple-secondary)]">Đang tải sách MBA cơ bản...</div>;
  }

  const contrib = Math.max(1, price - unitCost);
  const bepUnits = fixedCost > 0 && price > unitCost ? Math.ceil(fixedCost / contrib) : 0;
  const bepRev = bepUnits * price;
  const marginPct = price > 0 ? ((price - unitCost) / price) * 100 : 0;
  const effMargin = Math.max(0.01, (price - unitCost - (price * adFeePct) / 100) / Math.max(1, price));
  const bepRoas = 1 / effMargin;

  return (
    <div className="mx-auto max-w-[960px] px-4 py-6 pb-28 md:px-8 md:pb-14">
      <div className="mb-4">
        <span className="block text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--apple-accent)]">
          MBA cơ bản ứng dụng · Tom Gorman
        </span>
        <h1 className="text-[24px] font-bold tracking-tight">Máy tính nhanh, công thức và case study</h1>
      </div>

      <div className="mb-5 overflow-x-auto">
        <LucianSlidingTabs<TabId>
          ariaLabel="Công cụ MBA"
          value={tab}
          onChange={onTabChange}
          options={[
            { id: 'calc', label: 'Máy tính' },
            { id: 'formulas', label: `${data.formulas.length} công thức` },
            { id: 'cases', label: 'Case Cà phê Xanh' },
            { id: 'more', label: 'Hiệu đính & Sách' },
          ]}
        />
      </div>

      {tab === 'calc' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] text-[var(--apple-secondary)]">
              Minh họa gắn với case quán <strong>Cà phê Xanh vốn 400 triệu</strong>. Dữ liệu tự tính ngay trên máy.
            </p>
            <LucianSlidingTabs<CalcMode>
              ariaLabel="Chọn phép tính MBA"
              value={calcMode}
              onChange={setCalcMode}
              options={[
                { id: 'bep', label: 'Điểm hòa vốn' },
                { id: 'margin', label: 'Biên LN' },
                { id: 'roas', label: 'ROAS' },
              ]}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="apple-card space-y-4 p-5">
              <div className="flex items-center gap-2 text-[14px] font-bold">
                <Calculator className="h-4 w-4 text-[var(--apple-accent)]" />
                <span>Thông số giả định</span>
              </div>
              {calcMode === 'bep' && (
                <label className="block text-[12.5px]">
                  <span className="mb-1 flex justify-between font-semibold">
                    <span>Chi phí cố định mỗi tháng</span>
                    <span className="tabular-nums text-[var(--apple-accent)]">{fmtVnd(fixedCost)}</span>
                  </span>
                  <input type="number" min={0} step={1000000} className="apple-input tabular-nums" value={fixedCost} onChange={(e) => setFixedCost(Number(e.target.value) || 0)} />
                </label>
              )}
              <label className="block text-[12.5px]">
                <span className="mb-1 flex justify-between font-semibold">
                  <span>Giá bán 1 sản phẩm</span>
                  <span className="tabular-nums text-[var(--apple-accent)]">{fmtVnd(price)}</span>
                </span>
                <input type="number" min={1000} step={1000} className="apple-input tabular-nums" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} />
              </label>
              <label className="block text-[12.5px]">
                <span className="mb-1 flex justify-between font-semibold">
                  <span>Chi phí biến đổi 1 sản phẩm</span>
                  <span className="tabular-nums text-[var(--apple-accent)]">{fmtVnd(unitCost)}</span>
                </span>
                <input type="number" min={0} step={1000} className="apple-input tabular-nums" value={unitCost} onChange={(e) => setUnitCost(Number(e.target.value) || 0)} />
              </label>
              {calcMode === 'roas' && (
                <label className="block text-[12.5px]">
                  <span className="mb-1 flex justify-between font-semibold">
                    <span>Phí sàn, đóng gói và hoàn hàng</span>
                    <span className="tabular-nums text-[var(--apple-accent)]">{adFeePct}%</span>
                  </span>
                  <input type="number" min={0} max={70} className="apple-input tabular-nums" value={adFeePct} onChange={(e) => setAdFeePct(Number(e.target.value) || 0)} />
                </label>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <div className="rounded-[20px] bg-gradient-to-br from-[#0f2d4a] to-[#0071e3] p-6 text-white shadow-lg">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-white/80">
                  {calcMode === 'bep' ? 'Số sản phẩm cần bán để hòa vốn' : calcMode === 'margin' ? 'Biên lợi nhuận gộp' : 'ROAS hòa vốn tối thiểu'}
                </div>
                <div className="mt-1 text-[38px] font-bold leading-tight tracking-[-0.03em] tabular-nums">
                  {calcMode === 'bep' ? `${bepUnits.toLocaleString('vi-VN')} đơn` : calcMode === 'margin' ? `${marginPct.toFixed(1)}%` : `${bepRoas.toFixed(2)}x`}
                </div>
                <p className="mt-2 text-[13px] text-white/85 tabular-nums">
                  {calcMode === 'bep'
                    ? `Khoảng ${Math.ceil(bepUnits / 30).toLocaleString('vi-VN')} đơn mỗi ngày · Doanh thu ${fmtVnd(bepRev)}`
                    : calcMode === 'margin'
                      ? `Lãi gộp mỗi đơn: ${fmtVnd(price - unitCost)}`
                      : `Quảng cáo phải mang về tối thiểu ${bepRoas.toFixed(2)} đồng doanh thu trên mỗi 1 đồng chạy ads.`}
                </p>
              </div>
              <div className="apple-card p-4 text-[13px] leading-relaxed text-[var(--apple-secondary)]">
                {calcMode === 'bep'
                  ? 'Công thức: Chi phí cố định chia (Giá bán trừ Biến phí). Mức an toàn nên cộng thêm 20% dự phòng.'
                  : calcMode === 'margin'
                    ? 'Lãi gộp dưới 40% trong F&B hoặc bán lẻ trực tuyến rất dễ bị phí mặt bằng và quảng cáo ăn hết.'
                    : 'Đừng khoe ROAS = 3 khi biên lãi sau phí sàn chỉ còn 25%, vì hòa vốn đã cần ROAS tối thiểu 4.0x.'}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'formulas' && (
        <div className="apple-card overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-[13px]">
            <thead className="bg-[var(--apple-muted)] text-[11.5px] font-bold text-[var(--apple-secondary)]">
              <tr>
                <th className="px-3.5 py-2.5">Mảng</th>
                <th className="px-3.5 py-2.5">Chỉ tiêu</th>
                <th className="px-3.5 py-2.5">Công thức</th>
                <th className="px-3.5 py-2.5">Giải thích ngắn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--apple-line)]">
              {data.formulas.map((f, i) => (
                <tr key={i}>
                  <td className="px-3.5 py-2.5 text-[12px] font-semibold text-[var(--apple-accent)]">{f.area}</td>
                  <td className="px-3.5 py-2.5 font-semibold">{f.name}</td>
                  <td className="px-3.5 py-2.5 font-mono text-[12px]">{f.formula}</td>
                  <td className="px-3.5 py-2.5 text-[var(--apple-secondary)]">{f.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'cases' && (
        <div className="space-y-4">
          <div className="apple-card p-5">
            <h2 className="mb-3 text-[16px] font-bold">Case quán Cà phê Xanh vốn 400 triệu</h2>
            <div className="divide-y divide-[var(--apple-line)] text-[13.5px]">
              {data.caseCafe.map((c, i) => (
                <div key={i} className="grid gap-1 py-2.5 sm:grid-cols-[170px_1fr]">
                  <strong className="text-[var(--apple-accent)]">{c.part}</strong>
                  <span>{c.detail}</span>
                </div>
              ))}
            </div>
          </div>
          {data.caseEcom.length > 0 && (
            <div className="apple-card p-5">
              <h2 className="mb-3 text-[16px] font-bold">Áp dụng cho shop TMĐT vốn nhỏ</h2>
              <div className="divide-y divide-[var(--apple-line)] text-[13.5px]">
                {data.caseEcom.map((c, i) => (
                  <div key={i} className="grid gap-1 py-2.5 sm:grid-cols-[170px_1fr]">
                    <strong className="text-[var(--apple-accent)]">{c.part}</strong>
                    <span>{c.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {data.checklist7 && (
            <div className="rounded-[16px] border-l-[4px] border-[#b45309] bg-[var(--apple-amber-soft)] p-4 text-[13.5px] leading-relaxed whitespace-pre-line">
              <strong className="mb-1 block text-[var(--apple-amber-ink)]">Checklist 7 ngày hành động</strong>
              {data.checklist7}
            </div>
          )}
        </div>
      )}

      {tab === 'more' && (
        <div className="space-y-4">
          <div className="apple-card p-5">
            <h2 className="mb-3 text-[16px] font-bold">10 cuốn sách gối đầu giường nên đọc tiếp</h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {data.booksRec.map((b, i) => (
                <div key={i} className="rounded-[14px] bg-[var(--apple-muted)] p-3.5 text-[13px]">
                  <div className="text-[11px] font-bold text-[var(--apple-accent)]">{b.topic}</div>
                  <div className="font-bold">{b.title}</div>
                  <p className="mt-0.5 text-[var(--apple-secondary)]">{b.why}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="apple-card overflow-x-auto p-4">
            <h2 className="mb-3 text-[16px] font-bold">{data.corrections.length} điểm hiệu đính từ bản dịch 2009</h2>
            <table className="w-full min-w-[500px] text-left text-[12.5px]">
              <thead className="bg-[var(--apple-muted)] text-[11px] text-[var(--apple-secondary)]">
                <tr>
                  <th className="px-2.5 py-2">Tr.</th>
                  <th className="px-2.5 py-2">Lỗi bản gốc</th>
                  <th className="px-2.5 py-2">Đã sửa chuẩn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--apple-line)]">
                {data.corrections.map((c, i) => (
                  <tr key={i}>
                    <td className="px-2.5 py-2 font-semibold tabular-nums">{c.page}</td>
                    <td className="px-2.5 py-2 text-[var(--apple-secondary)]">{c.old}</td>
                    <td className="px-2.5 py-2">{c.fixed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
