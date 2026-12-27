import type { ModuleMeta, SudsRecord, WeekEntry } from '../types/curriculum';

export const MODULES: ModuleMeta[] = [
  {
    id: 'm1',
    label: 'Phần 1 · Tâm lý',
    shortLabel: 'Tâm lý',
    title: 'Vượt qua nỗi sợ và xây sự tự tin thật sự',
    subtitle: 'Hiểu vì sao mình run, hạ nhanh hồi hộp trong 90 giây và rèn bản lĩnh qua Thang 6 bậc an toàn.',
    weeks: 'Tập suốt 12 tuần',
    icon: 'brain',
  },
  {
    id: 'm2',
    label: 'Phần 2 · Phân tích',
    shortLabel: 'Phân tích',
    title: 'Tư duy phân tích, bằng chứng và phản biện',
    subtitle: 'Nhìn sơ đồ chia không trùng sót, hỏi Tại sao rẽ nhánh, phân biệt 3 kiểu suy luận và tránh bẫy tranh luận.',
    weeks: 'Tuần 3 đến 5',
    icon: 'compass',
  },
  {
    id: 'm3',
    label: 'Phần 3 · Diễn giải',
    shortLabel: 'Diễn giải',
    title: 'Nói đúng trọng tâm và biến chuyện khó thành đơn giản',
    subtitle: 'Nhìn hình kim tự tháp chọn thứ tự nói, nắm chắc 3 công thức ngắn và chỉnh độ sâu đúng người nghe.',
    weeks: 'Tuần 6 đến 8',
    icon: 'layers',
  },
  {
    id: 'm4',
    label: 'Phần 4 · Trình bày',
    shortLabel: 'Trình bày',
    title: 'Thuyết trình thực chiến và làm chủ phòng họp',
    subtitle: 'Khung 5 phần giới thiệu ý tưởng, kể chuyện 60 giây, đọc vị không khí phòng họp, ngắt lời và ứng biến 30 giây.',
    weeks: 'Tuần 7 đến 11',
    icon: 'mic',
  },
];

export const ROADMAP_WEEKS: WeekEntry[] = [
  { week: 1, focus: 'Ổn định tâm lý, lập mốc đo', activities: 'Bản đồ nỗi sợ; thở hai nhịp sâu và đứng vững; quay 5 đoạn 60 giây chủ đề quen.', rung: 'Bậc 1', deliverable: '5 đoạn quay; ghi từ thừa mỗi phút và lo âu 0 đến 10.' },
  { week: 2, focus: 'Nói 1 kèm 1 và góp ý có ích', activities: 'Kể ý tưởng 90 giây với 1 người tin cậy; mỗi ngày góp 1 ý giúp cuộc họp tiến lên.', rung: 'Bậc 2 sang 3', deliverable: '2 lần nói 1 kèm 1; ít nhất 4 lần phát biểu ngắn.' },
  { week: 3, focus: 'Chia sạch, tách sự thật và giả định', activities: 'Vẽ 3 sơ đồ 2 tầng gắn công việc; tách điều đã đo với điều đang đoán; quay 2 đoạn 90 giây.', rung: 'Bậc 1 đến 2', deliverable: '3 sơ đồ sạch; 2 đoạn giải thích gọn.' },
  { week: 4, focus: 'Hỏi Tại sao rẽ nhánh và nguyên lý gốc', activities: 'Phân tích 2 sự cố rẽ nhánh; bóc 1 ý tưởng về điều cốt lõi; Mốc góp ý 1 nhờ người xem đoạn 2 phút.', rung: 'Bậc 2 đến 3', deliverable: '2 bản phân tích gốc và nhận xét người ngoài.' },
  { week: 5, focus: 'Lập luận 4 bước và ý đối lập', activities: 'Soi 3 tranh luận thật; nhắc lại đúng ý đối phương rồi mới phản biện; nói phản biện 2 phút.', rung: 'Bậc 3', deliverable: '2 lập luận đủ 4 bước; 1 lần áp dụng thật.' },
  { week: 6, focus: 'Nói thẳng và dẫn dắt đồng thuận', activities: 'Viết lại 3 thư điện tử dài theo 2 cách dưới 150 chữ; đọc thành bản nói 60 giây.', rung: 'Bậc 2 đến 3', deliverable: '3 cặp bản viết và lời nói sắc gọn.' },
  { week: 7, focus: '3 công thức và 3 độ sâu', activities: 'Soạn và nói 1 ý tưởng thật theo 3 bản dài 30 giây, 3 phút, 5 phút; tập ứng biến 30 giây bằng thoại AI.', rung: 'Bậc 4', deliverable: 'Bộ 3 kịch bản; 1 đoạn nói 5 phút không đọc giấy.' },
  { week: 8, focus: 'Giải thích đơn giản, kể chuyện 60 giây', activities: 'Soạn bài 5 phần kèm 1 câu chuyện 60 giây và giới hạn so sánh; Mốc góp ý 2 với người ngoài ngành.', rung: 'Bậc 3 đến 4', deliverable: 'Người nghe nhắc lại đúng 1 câu cốt lõi.' },
  { week: 9, focus: 'Trang chiếu, vận động trước họp', activities: 'Điền bản chuẩn bị 1 trang 9 mục; làm 6 đến 8 trang chiếu đủ nguồn; hỏi trước nỗi lo người duyệt.', rung: 'Chuẩn bị 5', deliverable: 'Bản chuẩn bị, bộ trang chiếu, video dự phòng 45 giây.' },
  { week: 10, focus: 'Giọng nói, đọc vị phòng họp', activities: 'Quay bài 5 đến 7 phút cả trực tiếp lẫn qua màn hình; xem 3 lượt; tập đọc vị khi phòng chùng xuống.', rung: 'Bậc 5', deliverable: 'Từ thừa mỗi phút giảm 60 đến 70% so với tuần 1.' },
  { week: 11, focus: 'Ngắt lời và hỏi đáp áp lực cao', activities: 'Soạn 10 câu khó; luyện bằng thoại AI để bị cắt ngang phút thứ 2 và ép cam kết chỉ tiêu.', rung: 'Bậc 6', deliverable: 'Đáp trọn 10 câu bình tĩnh, không bịa số.' },
  { week: 12, focus: 'Tổng duyệt thực chiến', activities: 'Trình bày ý tưởng thật 7 đến 10 phút kèm hỏi đáp; Mốc góp ý 3 nhờ người nghe chấm bảng 100 điểm.', rung: 'Bậc 5 đến 6', deliverable: 'Đạt từ 75 trên 100 điểm; so lại tuần 12 với tuần 1.' },
];

export const DEFAULT_SUDS: SudsRecord[] = [
  { rung: 1, label: 'Bậc 1: Tự quay trước máy ảnh 60 đến 120 giây', date: '', before: '', after: '', note: '' },
  { rung: 2, label: 'Bậc 2: Nói riêng với 1 người tin cậy', date: '', before: '', after: '', note: '' },
  { rung: 3, label: 'Bậc 3: Phát biểu ngắn trong nhóm nhỏ', date: '', before: '', after: '', note: '' },
  { rung: 4, label: 'Bậc 4: Nói 5 phút trước nhóm quen', date: '', before: '', after: '', note: '' },
  { rung: 5, label: 'Bậc 5: Nói 7 đến 10 phút trước cấp trên hoặc người lạ', date: '', before: '', after: '', note: '' },
  { rung: 6, label: 'Bậc 6: Phản biện và bảo vệ ý tưởng trực tiếp', date: '', before: '', after: '', note: '' },
];

export const QUICK_FRAMES = [
  {
    id: 'prep',
    title: 'Khung nói nhanh 1 đến 2 phút',
    hint: 'Hợp khi phát biểu trong họp, phỏng vấn hoặc trả lời câu hỏi bất ngờ.',
    fields: [
      { key: 'p1', label: 'Kết luận chính', placeholder: 'Theo tôi, chúng ta nên...' },
      { key: 'r', label: 'Lý do cốt lõi', placeholder: 'Lý do chính là...' },
      { key: 'e', label: 'Bằng chứng hoặc ví dụ', placeholder: 'Số liệu hoặc tình huống thực tế...' },
      { key: 'p2', label: 'Bước hành động', placeholder: 'Vì vậy bước gọn nhất là...' },
    ],
  },
  {
    id: 'scqa',
    title: 'Khung mở đề xuất ý tưởng',
    hint: 'Hợp khi thuyết phục cấp trên hoặc đề xuất thay đổi cách làm cũ.',
    fields: [
      { key: 's', label: 'Bối cảnh chung', placeholder: 'Hiện tại nhóm đang...' },
      { key: 'c', label: 'Vấn đề nảy sinh', placeholder: 'Tuy nhiên đang phát sinh...' },
      { key: 'q', label: 'Câu hỏi trọng tâm', placeholder: 'Làm sao để...?' },
      { key: 'a', label: 'Giải pháp đề xuất', placeholder: 'Đề xuất của tôi gồm...' },
    ],
  },
  {
    id: 'wsn',
    title: 'Khung báo cáo số liệu 3 bước',
    hint: 'Hợp khi trình bày biểu đồ, báo cáo tuần hoặc họp giao ban.',
    fields: [
      { key: 'w', label: 'Chuyện gì đang xảy ra, kèm nguồn và ngày', placeholder: 'Con số cho thấy...' },
      { key: 'sw', label: 'Điều đó có tác động gì', placeholder: 'Điều này ảnh hưởng tới...' },
      { key: 'nw', label: 'Bước tiếp theo, ai làm và hạn khi nào', placeholder: 'Ai phụ trách việc gì trước ngày nào...' },
    ],
  },
];
