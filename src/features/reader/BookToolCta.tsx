import { Calculator, Coffee, HelpCircle, Wallet } from 'lucide-react';
import type { ViewRoute } from '../../types/curriculum';
import type { BookId } from '../../types/library';

interface Props {
  bookId: BookId;
  onNavigate: (next: ViewRoute) => void;
}

export function BookToolCta({ bookId, onNavigate }: Props) {
  if (bookId === 'econ') {
    return (
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-[var(--apple-muted)] p-4">
        <div className="text-[13px]">
          <strong className="block">Luyện nhớ sâu hơn sau chương này</strong>
          <span className="text-[var(--apple-secondary)]">10 quy luật cơ bản, 7 câu hỏi kiểm tra tin tức và 16 tình huống có đáp án.</span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ kind: 'econ-tools', tab: 'quizzes' })}
          className="apple-btn-primary inline-flex min-h-[38px] items-center gap-1.5 px-4 text-[12.5px]"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>Mở tình huống</span>
        </button>
      </div>
    );
  }
  if (bookId === 'mba') {
    return (
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-[var(--apple-muted)] p-4">
        <div className="text-[13px]">
          <strong className="block">Thử số thực tế bằng công cụ MBA</strong>
          <span className="text-[var(--apple-secondary)]">Máy tính điểm hòa vốn BEP, biên lợi nhuận, ROAS và 28 công thức.</span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ kind: 'mba-tools', tab: 'calc' })}
          className="apple-btn-primary inline-flex min-h-[38px] items-center gap-1.5 px-4 text-[12.5px]"
        >
          <Calculator className="h-3.5 w-3.5" />
          <span>Mở máy tính</span>
        </button>
      </div>
    );
  }
  if (bookId === 'money') {
    return (
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-[var(--apple-muted)] p-4">
        <div className="text-[13px]">
          <strong className="block">Áp dụng thẳng vào ví tiền cá nhân</strong>
          <span className="text-[var(--apple-secondary)]">Máy chia lương, bài tự chấm 10 dấu hiệu ổn định và 6 bẫy cảm xúc.</span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ kind: 'money-tools', tab: 'salary' })}
          className="apple-btn-primary inline-flex min-h-[38px] items-center gap-1.5 px-4 text-[12.5px]"
        >
          <Wallet className="h-3.5 w-3.5" />
          <span>Chia lương</span>
        </button>
      </div>
    );
  }
  if (bookId === 'mkt') {
    return (
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-[var(--apple-muted)] p-4">
        <div className="text-[13px]">
          <strong className="block">Xem cả 8 chương ghép lại thành 1 quán</strong>
          <span className="text-[var(--apple-secondary)]">Case xe cà phê muối 25k và bảng tóm tắt 8 chương kèm 5 câu kiểm tra.</span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ kind: 'mkt-tools', tab: 'cafe' })}
          className="apple-btn-primary inline-flex min-h-[38px] items-center gap-1.5 px-4 text-[12.5px]"
        >
          <Coffee className="h-3.5 w-3.5" />
          <span>Xem case 25k</span>
        </button>
      </div>
    );
  }
  return null;
}
