import { Download, Printer } from 'lucide-react';
import { LucianCopyButton } from '../../lucian/LucianCopyButton';
import type { BlueprintData } from '../../types/curriculum';
import { downloadTextFile, exportBlueprintMarkdown } from '../../utils/highlights';

interface Props {
  data: BlueprintData;
  onChange: (next: BlueprintData) => void;
  onToast: (msg: string) => void;
}

const FIELDS: Array<{ key: keyof BlueprintData; title: string; hint: string }> = [
  { key: 'context', title: '1. Bối cảnh và hình thức', hint: 'Trực tiếp hay trực tuyến? Thời lượng bao nhiêu phút? Chia sẻ, thuyết phục hay xin quyết định?' },
  { key: 'audience', title: '2. Ba nhóm người nghe', hint: 'Ủng hộ, trung lập hay phản biện giữ tiền? Lo ngại lớn nhất của họ là gì?' },
  { key: 'coreMessage', title: '3. Thông điệp chính 1 câu', hint: 'Ngày mai họ chỉ nhớ đúng 1 câu, câu đó là gì? Mở thẳng, dẫn dắt hay câu thu hút?' },
  { key: 'evidence', title: '4. Sự thật và giả định', hint: 'Sự thật đã đo kèm nguồn, ngày và giả định còn cần kiểm tra.' },
  { key: 'points', title: '5. Thân bài tối đa 3 ý', hint: 'Ý 1 kèm bằng chứng | Ý 2 kèm bằng chứng | Ý 3 kèm bằng chứng' },
  { key: 'story', title: '6. Câu chuyện 60 giây', hint: 'Bối cảnh, Trở ngại, Bước ngoặt, Bài học nối sang đề xuất.' },
  { key: 'tradeoffs', title: '7. Đánh đổi và rủi ro', hint: 'Phương án đã loại, kể cả không làm gì, cùng rủi ro lớn nhất và cách giảm.' },
  { key: 'prewire', title: '8. Vận động trước họp', hint: 'Đã hỏi riêng ai 1 đến 2 ngày trước? Nỗi lo cần trả lời sẵn là gì?' },
  { key: 'ctaQa', title: '9. Đề nghị và dự phòng hỏi đáp', hint: 'Cần ai duyệt gì, hạn khi nào và 3 câu khó dễ bị ngắt lời hoặc hỏi vặn nhất.' },
];

export function BlueprintPanel({ data, onChange, onToast }: Props) {
  const md = exportBlueprintMarkdown(data);

  return (
    <div className="apple-card p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold">Bản chuẩn bị trình bày 1 trang gồm 9 mục</h2>
          <p className="text-[13px] text-[var(--apple-secondary)]">
            Điền gọn trước khi làm trang chiếu. Tự lưu trên máy; sao chép dán thẳng vào Câu lệnh 5.1 để AI góp ý.
          </p>
        </div>
        <div className="no-print flex flex-wrap items-center gap-2">
          <LucianCopyButton text={md} label="Sao chép" onCopied={() => onToast('Đã sao chép bản chuẩn bị')} />
          <button
            type="button"
            onClick={() => {
              downloadTextFile('ban-chuan-bi-1-trang.md', md);
              onToast('Đã tải tệp bản chuẩn bị về máy');
            }}
            className="apple-btn-primary inline-flex h-8 items-center gap-1.5 px-3 text-[12px]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Tải tệp</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="apple-btn-secondary inline-flex h-8 items-center gap-1.5 px-3 text-[12px]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>In</span>
          </button>
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f.key} className={`block ${f.key === 'ctaQa' ? 'sm:col-span-2' : ''}`}>
            <span className="mb-1 block text-[12.5px] font-bold">{f.title}</span>
            <textarea
              className="apple-input min-h-[92px] resize-y text-[13.5px] leading-relaxed"
              placeholder={f.hint}
              value={data[f.key]}
              onChange={(e) => onChange({ ...data, [f.key]: e.target.value })}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
