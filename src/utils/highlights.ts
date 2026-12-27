import type { BlueprintData, HighlightColor, HighlightEntry, LessonData } from '../types/curriculum';

export interface TextSegment {
  text: string;
  highlight?: HighlightEntry;
}

export const COLOR_LABELS: Record<HighlightColor, string> = {
  yellow: 'Vàng',
  blue: 'Xanh',
  pink: 'Hồng',
};

/** Split plain text into alternating plain and highlighted segments without innerHTML. */
export function splitTextByHighlights(text: string, entries: HighlightEntry[]): TextSegment[] {
  if (!entries.length || !text) return [{ text }];
  const matches: Array<{ start: number; end: number; entry: HighlightEntry }> = [];
  for (const entry of entries) {
    const needle = entry.quote.trim();
    if (!needle) continue;
    const start = text.indexOf(needle);
    if (start >= 0) matches.push({ start, end: start + needle.length, entry });
  }
  if (!matches.length) return [{ text }];
  matches.sort((a, b) => a.start - b.start);

  const out: TextSegment[] = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.start < cursor) continue;
    if (m.start > cursor) out.push({ text: text.slice(cursor, m.start) });
    out.push({ text: text.slice(m.start, m.end), highlight: m.entry });
    cursor = m.end;
  }
  if (cursor < text.length) out.push({ text: text.slice(cursor) });
  return out;
}

export function exportHighlightsMarkdown(
  entries: HighlightEntry[],
  lessonLookup: Record<string, LessonData>,
): string {
  const lines = ['# Sổ tay đánh dấu và ghi chú — Tư Duy Studio', ''];
  if (!entries.length) {
    lines.push('Chưa có ghi chú nào được lưu.');
    return lines.join('\n');
  }
  const sorted = [...entries].sort((a, b) => b.createdAt - a.createdAt);
  for (const item of sorted) {
    const lesson = lessonLookup[item.lessonId];
    const title = lesson ? `${lesson.code}: ${lesson.shortTitle}` : item.lessonId;
    lines.push(`## ${title} · Màu ${COLOR_LABELS[item.color]}`);
    lines.push(`> ${item.quote}`);
    if (item.note.trim()) lines.push(`\n**Ghi chú:** ${item.note.trim()}`);
    lines.push('');
  }
  return lines.join('\n');
}

export function exportBlueprintMarkdown(data: BlueprintData): string {
  const sections: Array<[string, string]> = [
    ['1. Bối cảnh và hình thức', data.context],
    ['2. Ba nhóm người nghe', data.audience],
    ['3. Thông điệp chính 1 câu', data.coreMessage],
    ['4. Sự thật và giả định', data.evidence],
    ['5. Thân bài tối đa 3 ý', data.points],
    ['6. Câu chuyện 60 giây', data.story],
    ['7. Đánh đổi và rủi ro', data.tradeoffs],
    ['8. Vận động trước họp', data.prewire],
    ['9. Đề nghị và dự phòng hỏi đáp', data.ctaQa],
  ];
  const lines = ['# Bản chuẩn bị trình bày 1 trang gồm 9 mục', ''];
  for (const [label, val] of sections) {
    lines.push(`## ${label}`);
    lines.push(val.trim() || '_chưa điền_');
    lines.push('');
  }
  return lines.join('\n');
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
