export function calcRubricTotal(scores: Record<string, number>, ids: string[]): number {
  return ids.reduce((sum, id) => sum + (Number.isFinite(scores[id]) ? scores[id] : 0), 0);
}

export function getRubricDiagnosis(total: number): { label: string; detail: string; tone: 'warn' | 'amber' | 'green' } {
  if (total < 55) {
    return {
      label: 'Cần củng cố nền',
      detail: 'Chỉnh lại cấu trúc ý, tách rõ sự thật với giả định và tập nói chậm rõ hơn.',
      tone: 'warn',
    };
  }
  if (total < 75) {
    return {
      label: 'Nền tảng ổn',
      detail: 'Bố cục rõ ràng; tập trung tăng độ chắc của bằng chứng và xử lý hỏi đáp khó.',
      tone: 'amber',
    };
  }
  if (total < 85) {
    return {
      label: 'Vững việc hằng ngày',
      detail: 'Trình bày mạch lạc, tự tin và ứng phó tốt khi họp nhóm hoặc báo cáo.',
      tone: 'green',
    };
  }
  return {
    label: 'Sẵn sàng buổi áp lực cao',
    detail: 'Đủ vững để giới thiệu sản phẩm, bảo vệ dự án hoặc trình bày trước cấp cao.',
    tone: 'green',
  };
}

export function calcPercent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((done / total) * 100);
}
