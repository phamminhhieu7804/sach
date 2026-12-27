import type { LessonData } from '../types/curriculum';

export const LESSONS_M4A: LessonData[] = [
  {
    id: 'l-4-1',
    moduleId: 'm4',
    code: 'Bài 4.1',
    title: 'Cấu trúc bài thuyết trình và chọn mở bài đúng hoàn cảnh',
    shortTitle: 'Cấu trúc và mở bài',
    readMinutes: 3,
    summary: 'Chia tỷ lệ thời gian cộng đúng 100% và chọn kiểu mở bài hợp từng loại cuộc họp.',
    promptIds: ['p4-1'],
    blocks: [
      {
        id: 'b41-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Họp sự cố 10 phút: ', text: 'Đừng mở mọi người ăn sáng chưa, để em kể từ năm 2022. Nói thẳng: trang đặt hàng chậm từ 9 giờ 10 đến 9 giờ 25, đã sửa xong; đây là nguyên nhân và 2 cách chặn lặp lại.' },
          { lead: '2. Giới thiệu ứng dụng chống ngủ nướng: ', text: 'Có ai từng đặt báo thức 6 giờ, tắt ngủ thêm 5 phút rồi chớp mắt đã 7 giờ 15 chưa. Nhóm em làm ứng dụng chỉ xử lý đúng 15 giây nguy hiểm đó.' },
          { lead: '3. Kết bài gọn: ', text: 'Bỏ câu bài em hết rồi ạ. Thay bằng: rút biểu mẫu 8 ô xuống 3 ô giúp khách đỡ bỏ dở; nếu đồng ý, ta thử 2 tuần từ thứ Hai và xem số vào thứ Sáu tuần sau.' },
        ],
      },
      { id: 'b41-f', type: 'formula', text: 'Chia đúng 100% thời lượng gồm mở bài 10 đến 15%, thân 70 đến 80%, kết 10 đến 15%; kết thúc luôn chốt ai làm gì hạn nào.' },
      {
        id: 'b41-t1',
        type: 'table',
        headers: ['Hoàn cảnh', 'Kiểu mở bài nên chọn', 'Sai lầm cần tránh'],
        rows: [
          ['Họp tiến độ, sự cố, xin duyệt nhanh', 'Nói thẳng kết luận trong 15 giây kèm 3 điểm chính.', 'Đừng kể chuyện 45 giây như diễn giả sân khấu.'],
          ['Đề xuất ngược thói quen, tin xấu', 'Mở bằng bối cảnh chung đồng thuận rồi mới nêu vướng mắc.', 'Đừng ép kết luận ngay câu đầu.'],
          ['Giới thiệu sản phẩm, ý tưởng mới', 'Câu thu hút 20 đến 30 giây: nỗi đau, số liệu có nguồn và năm, chuyện thật.', 'Đừng bịa con số trôi nổi không nguồn.'],
        ],
      },
    ],
  },
  {
    id: 'l-4-2',
    moduleId: 'm4',
    code: 'Bài 4.2',
    title: 'Khung 5 phần giới thiệu một sản phẩm hoặc ý tưởng',
    shortTitle: 'Giới thiệu sản phẩm 5 phần',
    readMinutes: 4,
    summary: 'Nhìn thanh thời lượng 5 phút để nói lợi ích trước kỹ thuật, nêu rõ rủi ro và xin thử nhỏ.',
    promptIds: ['p4-2'],
    blocks: [
      {
        id: 'b42-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Cốc giữ nhiệt nhắc uống nước đủ 5 phần: ', text: 'Vấn đề: ngồi máy lạnh quên uống nước, chiều đau đầu; cần khảo sát thêm trước khi làm lớn. Ý tưởng chính: đế đèn sáng dịu mỗi 60 phút nếu nước chưa vơi. Minh họa: cảm biến nhận ra chưa vơi, bật đèn vàng êm thay chuông họp để uống đều. Rủi ro: đắt hơn và phải sạc hàng tuần nên thêm nút tắt tạm 2 giờ và làm thử 20 chiếc. Đề nghị: xin duyệt chạy thử 2 tuần.' },
          { lead: '2. Đừng biến buổi trình bày thành khoe đồ nghề: ', text: 'Khoe công nghệ mới với 12 bảng màu dịu mắt thì người nghe vẫn hỏi tiết kiệm được mấy phút mỗi ngày. Nói lợi ích trước, kỹ thuật để sau.' },
        ],
      },
      { id: 'b42-f', type: 'formula', text: 'Nói lợi ích trước kỹ thuật, đi qua 1 ca dùng thật, chủ động nêu rủi ro rồi xin chạy thử nhỏ 2 tuần cho dễ được duyệt.' },
      {
        id: 'b42-d1',
        type: 'diagram',
        src: '/diagrams/diag_4_2_pitch.png',
        alt: 'Thanh thời lượng 5 phần cho bài giới thiệu sản phẩm hoặc ý tưởng dài 5 phút',
        caption: 'Hình 6: Thanh thời lượng 5 phần cho bài giới thiệu sản phẩm hoặc ý tưởng dài 5 phút.',
      },
      { id: 'b42-p1', type: 'paragraph', lead: 'Xem kỹ hơn: 3 độ dài mang theo: ', text: 'Chuẩn bị sẵn 3 độ dài cho cùng 1 ý tưởng: bản 30 giây khi gặp nhanh, bản 3 phút cho họp nhóm đủ 5 phần gọn, và bản 10 phút chính thức kèm chạy thử, so sánh phương án và hỏi đáp.' },
    ],
  },
  {
    id: 'l-4-3',
    moduleId: 'm4',
    code: 'Bài 4.3',
    title: 'Kể chuyện 60 giây trong công việc, cân bằng lý lẽ và cảm xúc',
    shortTitle: 'Kể chuyện 60 giây',
    readMinutes: 3,
    summary: 'Cân bằng sự trung thực, lý lẽ và cảm xúc kết nối qua đường cong kể chuyện 4 nhịp.',
    promptIds: ['p4-3'],
    blocks: [
      {
        id: 'b43-ex',
        type: 'examples',
        title: 'Ví dụ kể chuyện 60 giây',
        items: [
          { lead: 'Kịch bản giả định khi đề xuất cải thiện trang đặt hàng: ', text: 'Bối cảnh: 9 giờ tối thứ Sáu tuần trước, một khách lớn nhắn hỏi sao đặt xong cứ bị văng ra ngoài. Trở ngại: em mở máy thử đúng thao tác đó và phát hiện biểu mẫu đòi 8 ô bắt buộc, riêng ô mã vùng làm điện thoại mất cả phút gõ lại. Bước ngoặt: em chợt hiểu vì sao biểu đồ báo khách bỏ giỏ cao suốt 2 tuần qua dù chẳng có lỗi máy chủ nào. Bài học nối sang đề xuất: rút xuống 3 ô đơn giản giúp khách đỡ nản; xin nhóm cho chạy thử 2 tuần để đo lại số đơn hoàn tất.' },
          { lead: 'Lưu ý trung thực: ', text: 'Câu chuyện tạo cảm xúc để mọi người chịu nghe, nhưng vẫn phải đính kèm con số thật của 2 tuần đó chứ không chỉ kể đúng 1 khách rồi kết luận cho tất cả.' },
        ],
      },
      { id: 'b43-f', type: 'formula', text: 'Thuyết phục bền luôn đủ 3 chân: trung thực đáng tin, lý lẽ có số liệu và cảm xúc kết nối từ 1 câu chuyện thật 60 giây.' },
      {
        id: 'b43-d1',
        type: 'diagram',
        src: '/diagrams/diag_4_3_story.png',
        alt: 'Đường cong kể chuyện 60 giây nối từ trải nghiệm người thật sang đề xuất kèm số liệu',
        caption: 'Hình 7: Đường cong kể chuyện 60 giây nối từ trải nghiệm người thật sang đề xuất kèm số liệu.',
      },
      { id: 'b43-p1', type: 'paragraph', lead: 'Nguyên tắc giữ uy tín: ', text: 'Câu chuyện giúp minh họa vì sao vấn đề đáng quan tâm chứ không thay thế số liệu đại diện. Không phóng đại hay bịa chuyện khách hàng; luôn nêu phạm vi của ví dụ đi kèm.' },
    ],
  },
  {
    id: 'l-4-4',
    moduleId: 'm4',
    code: 'Bài 4.4',
    title: 'Thiết kế trang chiếu đúng mục đích và biểu đồ trung thực',
    shortTitle: 'Trang chiếu và biểu đồ',
    readMinutes: 3,
    summary: 'Tách rõ bản chiếu gọn với bản gửi đọc, viết tiêu đề là câu kết luận và giữ biểu đồ trung thực.',
    promptIds: ['p4-1'],
    blocks: [
      {
        id: 'b44-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Tiêu đề trang nói thẳng ý: ', text: 'Nhãn Tình hình phản hồi khách hàng nhạt như tên ngăn kéo tủ. Sửa thành: Phản hồi chậm nhất rơi vào 11 giờ đến 13 giờ do thiếu ca trực trưa.' },
          { lead: '2. Bẫy cắt trục biểu đồ, giả định: ', text: 'Cột A đạt 98%, cột B đạt 99%; nếu cắt trục từ 97,5% thì cột B trông cao gấp 3 lần cột A. Cấp trên soi ra đơn vị là mất uy tín cả buổi.' },
          { lead: '3. Tách làm 2 bộ cho ai cũng dễ xem: ', text: 'Chiếu trang dày chữ nhỏ thì người nghe cúi xuống đọc thay vì nghe bạn nói. Chiếu bản gọn, bảng giá đẩy sang tệp gửi đọc riêng.' },
        ],
      },
      { id: 'b44-f', type: 'formula', text: 'Một trang đúng 1 ý chính, tiêu đề là câu kết luận, giữ gốc biểu đồ bằng 0 và tách riêng bản chiếu gọn với bản gửi đọc.' },
      {
        id: 'b44-t1',
        type: 'table',
        headers: ['Tiêu chí', 'Bản làm vội nên tránh', 'Bản chuyên nghiệp nên dùng'],
        rows: [
          ['Loại tài liệu', 'Dùng 1 bản dày chữ cho cả chiếu lẫn gửi đọc.', 'Tách rõ bản chiếu gọn ít chữ cỡ 20 đến 24 và bản gửi đọc đủ bảng số.'],
          ['Tiêu đề trang', 'Ghi nhãn chung: Doanh thu quý 3.', 'Câu kết luận: Doanh thu quý 3 tăng 22% nhờ bán trực tuyến.'],
          ['Số ý và màu sắc', 'Nhồi 3 đến 4 biểu đồ; 4 đến 5 màu sặc sỡ.', '1 ý mỗi trang; trống 30 đến 40%; tối đa 2 màu chủ đạo và 1 màu nhấn.'],
          ['Biểu đồ trung thực', 'Chụp bảng tính nhỏ, thiếu nguồn, cắt trục.', 'Làm xám cột phụ, tô đậm điểm nhấn; đủ đơn vị, nguồn, ngày và gốc bằng 0.'],
        ],
      },
    ],
  },
];
