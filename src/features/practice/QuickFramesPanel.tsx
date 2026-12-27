import { QUICK_FRAMES } from '../../data/modulesMeta';
import { LucianCopyButton } from '../../lucian/LucianCopyButton';

interface Props {
  values: Record<string, string>;
  onChange: (next: Record<string, string>) => void;
  onToast: (msg: string) => void;
}

export function QuickFramesPanel({ values, onChange, onToast }: Props) {
  return (
    <div className="space-y-4">
      {QUICK_FRAMES.map((frame) => {
        const compiled = frame.fields
          .map((f) => `${f.label}: ${values[`${frame.id}.${f.key}`] || 'chưa điền'}`)
          .join('\n');
        return (
          <div key={frame.id} className="apple-card p-4 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[16.5px] font-bold">{frame.title}</h2>
                <p className="text-[12.5px] text-[var(--apple-secondary)]">{frame.hint}</p>
              </div>
              <LucianCopyButton
                text={compiled}
                ariaLabel={`Sao chép mẫu ${frame.title}`}
                onCopied={() => onToast(`Đã sao chép bản nháp ${frame.title}`)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {frame.fields.map((f) => {
                const k = `${frame.id}.${f.key}`;
                return (
                  <label key={k} className="block">
                    <span className="mb-1 block text-[12px] font-semibold text-[var(--apple-secondary)]">
                      {f.label}
                    </span>
                    <input
                      className="apple-input text-[13.5px]"
                      placeholder={f.placeholder}
                      value={values[k] ?? ''}
                      onChange={(e) => onChange({ ...values, [k]: e.target.value })}
                    />
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
