# Changelog

## 3.1.0 - 2026-12-28

- Đưa toàn bộ 5 giáo trình (106 bài trên cả file Word và web) về thứ tự Lý thuyết trước, sơ đồ minh họa, ví dụ thực tế rồi ý chính và bài tập.
- Viết lại toàn bộ ví dụ sách Tư duy thành tình huống công việc và đời sống cụ thể, bỏ các ví dụ ẩn dụ gây khó hiểu.
- Biên tập lại văn phong trên cả 5 file Word và giao diện web theo hướng trực tiếp, tự nhiên: bỏ các nhãn rập khuôn (chốt nhanh, drama, góc tự thú, bóc phốt, tiếng người, bơm muối, đọc ngược), bỏ từ phóng đại và dấu gạch dài.
- Đổi chế độ đọc thành Tóm tắt | Đầy đủ, nhãn hộp tóm tắt thành Ý chính, tên sách Marketing thành Nguyên lý Marketing và cập nhật bài kiểm tra tự động kiểm chứng thứ tự bài học trên cả 5 cuốn.

## 3.0.0 - 2026-12-27

- Nâng cấp thành **Thư Viện Tư Duy** đa sách tối ưu cho Điện thoại và Tablet 12 inch (màu nhấn Apple Blue `#0071e3`, thanh đáy Liquid Glass 4 nút, Bottom Sheet chuyển nhanh sách, nút gạt **Lướt | Đủ**, đổi cỡ chữ `Aa` và mục lục trái thu gọn được).
- Tích hợp trọn bộ 5/5 giáo trình (106 bài học, 56 sơ đồ WebP trong bài và 215 thuật ngữ hợp nhất): Tư duy & Bản lĩnh bản 2.2, Kinh tế học cơ bản (32 bài, 10 biểu đồ, 10 quy luật vàng, 7 câu bắt bài tin, 16 tình huống), MBA cơ bản ứng dụng (27 chương, 16 sơ đồ, máy tính BEP/Biên LN/ROAS, 28 công thức, case Cà phê Xanh, 20 hiệu đính, 10 sách đọc tiếp), Tâm lý học về tiền (22 bài, 6 sơ đồ, máy chia lương, bài chấm 10 dấu hiệu, 6 bẫy, 10 quy tắc, 4 cụm tình huống A/B/C), và Nguyên lý Marketing Bơm Muối (8 chương, 17 sơ đồ, case cà phê muối 25k, tờ dán bàn 8 chương).
- Hợp nhất Sổ tay đánh dấu lọc theo từng cuốn sách, Từ điển hợp nhất 215 thuật ngữ và tìm kiếm không dấu toàn thư viện.
- Sửa lỗi `@custom-variant dark` Tailwind v4 trên thanh Chốt nhanh 1 câu ở chế độ sáng và lỗi tách tiêu đề chương của sách Tâm lý học về tiền và Marketing.

## 2.2.0 — 2026-12-27

- Đồng bộ nội dung **Tư duy & Bản lĩnh bản 2.2** lên web: 17 bài đọc ngược (ví dụ vui, thanh Chốt nhanh 1 câu, 7 sơ đồ hình ảnh), ranh giới an toàn tâm lý ở Phần 1, mở rộng 3 kiểu suy luận ở Bài 2.3, kỹ năng phòng họp thật (Bài 4.3, 4.6, 4.7), Bản chuẩn bị 9 mục, 17 câu lệnh AI thoại và Từ điển 15 từ khó.

## 2.0.0 — 2026-12-27

- Khởi tạo ứng dụng web học tập **Tư Duy Studio** bằng React 19, TypeScript, Vite và Tailwind CSS v4.
- Tích hợp toàn bộ nội dung giáo trình V2.0 (15 bài học, 43 ví dụ vui, 14 prompt AI, lộ trình 12 tuần, Phiếu SUDs 6 bậc, Blueprint 8 mục, Rubric 100 điểm, Thẻ 3 khung).
- Xây dựng tính năng Highlight 3 màu + ghi chú ghim câu + Sổ tay lọc/xuất Markdown lưu cục bộ qua `localStorage`.
- Tích hợp thiết kế Apple Blue `#0071e3` (Light/Dark) và 8 phần tử Lucian UX/UI (`#008`, `#014`, `#039`, `#058`, `#139`, `#219`, `#220`, `#435`).
- Thêm bộ test Vitest kiểm tra dữ liệu giáo trình, phân đoạn Highlight, xuất Markdown, tính điểm Rubric và tìm kiếm tiếng Việt không dấu.
