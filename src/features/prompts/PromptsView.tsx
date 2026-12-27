import { useState } from 'react';
import { Mic, ShieldAlert } from 'lucide-react';
import { AI_PROMPTS } from '../../data/toolsData';
import { LucianCopyButton } from '../../lucian/LucianCopyButton';
import { LucianSlidingTabs } from '../../lucian/LucianSlidingTabs';

interface Props {
  onToast: (msg: string) => void;
}

type ModFilter = 'all' | 'm1' | 'm2' | 'm3' | 'm4' | 'm5';

export function PromptsView({ onToast }: Props) {
  const [filter, setFilter] = useState<ModFilter>('all');
  const list = filter === 'all' ? AI_PROMPTS : AI_PROMPTS.filter((p) => p.moduleId === filter);

  return (
    <div className="mx-auto max-w-[900px] px-4 py-6 pb-28 md:px-8 md:pb-14">
      <div className="mb-4">
        <h1 className="text-[24px] font-bold tracking-tight">{AI_PROMPTS.length} câu lệnh luyện nói cùng AI</h1>
        <p className="mt-1 text-[13.5px] text-[var(--apple-secondary)]">
          Đã khóa yêu cầu góp ý thẳng, không khen xã giao. Bấm Sao chép rồi thay phần trong ngoặc vuông bằng bài của bạn.
        </p>
      </div>

      <div className="mb-3.5 rounded-[16px] border-l-[3px] border-[#0071e3] bg-[var(--apple-accent-soft)] p-4 text-[13px] leading-relaxed">
        <div className="mb-1.5 flex items-center gap-2 font-bold text-[var(--apple-accent)]">
          <Mic className="h-4 w-4 shrink-0" />
          <span>Biến AI thành người luyện tập bằng giọng nói cho người ngại đọc</span>
        </div>
        <ol className="space-y-1 text-[var(--apple-ink)]">
          <li><strong>Bước 1, dán câu lệnh trước:</strong> Mở ứng dụng AI trên điện thoại, sao chép 1 câu lệnh bên dưới và điền bối cảnh của bạn.</li>
          <li><strong>Bước 2, bật ghi âm hoặc chế độ thoại:</strong> Nhấn nút micro nói trực tiếp thay vì gõ chữ để quen phản xạ khi bị hỏi vặn.</li>
          <li><strong>Bước 3, chốt 2 lỗi cuối buổi:</strong> Hết 5 đến 10 phút, bảo AI chỉ đúng 2 lỗi lớn nhất để buổi sau sửa tiếp.</li>
        </ol>
      </div>

      <div className="mb-4 flex gap-2.5 rounded-[16px] border-l-[3px] border-[#d93025] bg-[var(--apple-red-soft)] p-3.5 text-[13px] leading-relaxed">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--apple-red-ink)]" />
        <div>
          <strong className="text-[var(--apple-red-ink)]">An toàn và giới hạn thật: </strong>
          Không đọc tên công ty, khách hàng hay số tiền nội bộ thật. Vẫn cần người thật góp ý ở tuần 4, 8 và 12 vì AI không thấy ánh mắt và không khí cả phòng.
        </div>
      </div>

      <div className="mb-4">
        <LucianSlidingTabs<ModFilter>
          ariaLabel="Lọc câu lệnh theo phần"
          value={filter}
          onChange={setFilter}
          options={[
            { id: 'all', label: `Tất cả · ${AI_PROMPTS.length}` },
            { id: 'm1', label: 'Phần 1' },
            { id: 'm2', label: 'Phần 2' },
            { id: 'm3', label: 'Phần 3' },
            { id: 'm4', label: 'Phần 4' },
            { id: 'm5', label: 'Phần 5' },
          ]}
        />
      </div>

      <div className="space-y-3">
        {list.map((pr) => (
          <div key={pr.id} className="apple-card p-4 sm:p-5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.04em] text-[var(--apple-accent)]">
                  {pr.code}
                </span>
                <h2 className="text-[15.5px] font-bold">{pr.title}</h2>
              </div>
              <LucianCopyButton
                text={pr.body}
                ariaLabel={`Sao chép ${pr.code}`}
                onCopied={() => onToast(`Đã sao chép ${pr.code}`)}
              />
            </div>
            <pre className="whitespace-pre-wrap rounded-[14px] bg-[var(--apple-muted)] p-3.5 font-sans text-[13px] leading-[1.6] text-[var(--apple-ink)]">
              {pr.body}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}
