import type { GlossaryItem } from '../types/curriculum';

export const GLOSSARY_TERMS: GlossaryItem[] = [
  { term: 'Giả định', meaning: 'Điều bạn tạm đoán là đúng nhưng chưa kiểm tra thật. Ví dụ đoán khách bỏ đi vì giá đắt dù chưa hỏi khách.' },
  { term: 'Kết luận đoán tiếp', meaning: 'Kết luận bạn rút ra bằng cách ghép sự thật đã đo với giả định đang đoán.' },
  { term: 'Cơ sở liên kết', meaning: 'Câu giải thích vì sao bằng chứng bạn đưa ra thực sự chứng minh cho đề xuất của bạn.' },
  { term: 'Tỷ lệ chung', meaning: 'Bức tranh lớn của số đông thay vì chỉ nhìn 1 đến 2 trường hợp may mắn hoặc xui xẻo.' },
  { term: 'Thiên kiến', meaning: 'Lối tắt quen tay của bộ não khiến ta tự nghiêng về ý mình thích mà không để ý.' },
  { term: 'Mỏ neo', meaning: 'Con số nghe thấy đầu tiên vô tình kéo lệch mọi ước lượng phía sau, như giá gốc gạch ngang.' },
  { term: 'Nguyên lý gốc', meaning: 'Tách một việc xuống những điều nền tảng không thể bỏ bớt và kiểm chứng được bằng bằng chứng.' },
  { term: 'Bằng chứng đại diện', meaning: 'Số liệu đủ rộng để phản ánh đúng tình hình chung, khác với 1 câu chuyện kể lẻ tẻ.' },
  { term: 'Đánh đổi', meaning: 'Điều bạn chấp nhận bỏ bớt hoặc tốn thêm để lấy được lợi ích chính, ví dụ giao nhanh hơn nhưng giá cao hơn.' },
  { term: 'Xoay trục', meaning: 'Chuyển hướng câu trả lời ngay sang đúng điều người nghe quan tâm thay vì cố đọc hết bài soạn sẵn.' },
  { term: 'Đọc vị phòng họp', meaning: 'Quan sát ánh mắt, điện thoại, nét mặt và đồng hồ để điều chỉnh nhịp nói ngay tại chỗ.' },
  { term: 'Vận động trước họp', meaning: 'Ghé trao đổi ngắn 1 đến 2 ngày trước buổi duyệt để nghe trước nỗi lo và chuẩn bị đủ bằng chứng.' },
  { term: 'Cổng kết nối phần mềm', meaning: 'Phần trung gian chuyển yêu cầu và trả dữ liệu chuẩn giữa hai ứng dụng khác nhau.' },
  { term: 'Bộ nhớ đệm', meaning: 'Ngăn chứa tạm gần tay để lấy lại thông tin hay dùng cho nhanh, có giới hạn chỗ và tự dọn đồ cũ.' },
  { term: 'Trục tung biểu đồ', meaning: 'Trục dọc đo con số trên biểu đồ cột hay đường; cắt bỏ gốc 0 dễ làm chênh lệch nhỏ trông phóng đại.' },
];

export const V2_CHANGELOG: Array<[string, string, string]> = [
  ['Thứ tự đọc mỗi bài', 'Đi từ lý thuyết dài xuống ví dụ, dễ gây nản', 'Đảo ngược toàn bộ 17 bài: ví dụ vui màu xanh trước, chốt nhanh 1 câu, hình sơ đồ rồi mới tới bảng chi tiết'],
  ['Hình ảnh trực quan', 'Hoàn toàn bằng chữ và bảng, khó hình dung', 'Thêm 7 sơ đồ tiếng Việt nét cao: thang 6 bậc, cây doanh thu, 5 câu Tại sao, lập luận 4 bước, kim tự tháp, 5 phần và kể chuyện 60 giây'],
  ['Ngôn ngữ và từ khó', 'Còn từ tiếng Anh và lối nói hơi hàn lâm', 'Gọt sạch từ ngoại và từ nặng tính sách vở; giữ 15 mục từ điển dễ hiểu'],
  ['Mục suy luận Bài 2.3', 'Nhắc lướt vài dòng cuối, thiếu ví dụ dùng', 'Mở rộng bảng 4 dòng kèm ví dụ đời thường và cảnh báo cho 3 kiểu suy luận cộng tỷ lệ chung'],
  ['An toàn tâm lý Phần 1', 'Chưa nêu giới hạn cho mức lo âu kéo dài', 'Thêm khung đỏ ranh giới an toàn và vạch cảnh báo trên hình thang 6 bậc nếu lo âu kẹt 8 đến 10 trên 10 nhiều tuần'],
  ['Phòng họp và AI giọng', 'Thiếu ngắt lời, đọc vị, kể chuyện và thoại AI', 'Bổ sung Bài 4.3, 4.6, 4.7 và hướng dẫn luyện nói bằng giọng kèm 17 câu lệnh AI'],
  ['Bản chuẩn bị và đo lường', 'Mới có 8 mục, thiếu vận động trước họp', 'Mở rộng bản chuẩn bị lên 9 mục, giữ đủ lộ trình 12 tuần và bảng chấm 100 điểm'],
];
