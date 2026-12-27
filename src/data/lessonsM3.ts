import type { LessonData } from '../types/curriculum';

export const LESSONS_M3: LessonData[] = [
  {
    id: 'l-3-1',
    moduleId: 'm3',
    code: 'Bài 3.1',
    title: 'Mô hình kim tự tháp, nói kết luận trước hay dẫn dắt trước',
    shortTitle: 'Mô hình kim tự tháp',
    readMinutes: 4,
    summary: 'Chọn đúng thứ tự nói cho sếp bận hoặc khi báo tin khó dựa trên hình kim tự tháp.',
    promptIds: ['p3-1'],
    blocks: [
      {
        id: 'b31-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Xin nghỉ phép kiểu nói thẳng: ', text: 'Anh ơi, em xin nghỉ ngày mai đi khám răng. Việc gấp em đã bàn giao cho Minh xong trước 17 giờ hôm nay. Đừng mở màn từ chuyện miếng sườn nướng sáng hôm qua.' },
          { lead: '2. Báo tin khó nghe, kịch bản giả định: ', text: 'Thay vì bảo chiến dịch anh thích lỗ rồi tắt đi, hãy mở đồng thuận: mục tiêu là 100.000đ mỗi khách; sau 2 tuần đang ở 210.000đ do khách thoát ở biểu mẫu 8 ô. Em đề xuất tạm dừng mở rộng 2 ngày để rút xuống 3 ô rồi đo lại.' },
          { lead: '3. Rủ ăn trưa đúng kim tự tháp: ', text: '12 giờ đi cơm tấm nhé: đi bộ 3 phút, đủ bàn 8 người và có món chay cho Linh. Không kể sử ký 4 quán đã đóng cửa.' },
        ],
      },
      { id: 'b31-f', type: 'formula', text: 'Sếp bận thì chốt kết luận ngay câu đầu; tin xấu hoặc người còn dè dặt thì dẫn từ bối cảnh chung lên đề xuất.' },
      {
        id: 'b31-d1',
        type: 'diagram',
        src: '/diagrams/diag_3_1_pyramid.png',
        alt: 'Mô hình kim tự tháp so sánh cách nói từ đỉnh xuống và dẫn từ đáy lên',
        caption: 'Hình 5: Đỉnh 1 câu kết luận, giữa là 2 đến 3 lý do tách bạch, đáy là bằng chứng có nguồn.',
      },
      { id: 'b31-h1', type: 'heading', level: 3, text: 'Xem kỹ hơn: ví dụ chọn nhà cung cấp bao bì C, không bịa thông tin gốc' },
      {
        id: 'b31-c1',
        type: 'callout',
        tone: 'slate',
        title: 'Ví dụ thực tế: đặt lô thử nhỏ với bên C',
        items: [
          { lead: 'Thông tin gốc: ', text: 'Bên A rẻ hơn 5%, giao 10 ngày; bên B giao 2 ngày, giấy mỏng; bên C giá ngang cũ, miễn phí in nhãn, giao 3 ngày. Chưa có thông tin độ dày giấy của C.' },
          { lead: 'Nói chuẩn kim tự tháp: ', text: 'Em đề xuất đặt lô thử nhỏ với bên C vì 3 điểm. Một là tổng chi phí: đơn giá ngang cũ nhưng miễn phí in nhãn; cần cộng phí in của bên cũ và A để so tổng cuối. Hai là tốc độ: giao 3 ngày, nhanh hơn 7 ngày so với A và chậm hơn B đúng 1 ngày. Ba là rủi ro: chưa rõ giấy C có chịu nóng tốt không. Em xin đặt mẫu thử đồ nóng và gửi bảng so trước thứ Sáu.' },
        ],
      },
    ],
  },
  {
    id: 'l-3-2',
    moduleId: 'm3',
    code: 'Bài 3.2',
    title: 'Ba công thức nói gọn cho phần lớn việc hằng ngày',
    shortTitle: '3 công thức nói gọn',
    readMinutes: 3,
    summary: 'Áp dụng nhanh 3 khung nói cho họp nhóm, mở đề xuất ý tưởng và báo cáo số liệu.',
    promptIds: ['p3-2'],
    blocks: [
      {
        id: 'b32-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Trả lời phỏng vấn câu điểm mạnh: ', text: 'Điểm mạnh của em là biến yêu cầu rối thành danh sách gọn. Nhờ vậy cả đội đỡ hiểu nhầm và làm lại. Dự án trước nhờ bản mô tả 1 trang đã giảm rõ lỗi sai giao diện. Em muốn mang thói quen này vào đội mới.' },
          { lead: '2. Đề xuất thuê máy lọc nước: ', text: 'Hiện công ty gọi 15 bình mỗi tuần cho 20 người. Góc để bình chật và hay hết nước chiều thứ Sáu. Làm sao gọn và luôn có nước? Thuê máy lọc gắn trực tiếp, dùng thử 3 tháng.' },
          { lead: '3. Chuyện hóa đơn điện, giả định: ', text: 'Tiền điện tháng 5 tăng 42% đúng đợt nắng nóng khi máy lạnh chạy 14 giờ mỗi ngày ở 20 độ. Cuối tuần này vệ sinh lưới lọc, đặt 26 độ kèm quạt nhỏ rồi so lại tháng 6.' },
        ],
      },
      { id: 'b32-f', type: 'formula', text: 'Họp nhanh dùng Nói thẳng 4 bước; mở ý tưởng dùng Bối cảnh, Vấn đề, Câu hỏi, Giải pháp; báo số dùng Chuyện gì, Tác động, Làm gì.' },
      { id: 'b32-h1', type: 'heading', level: 3, text: 'Bảng tra nhanh 3 công thức' },
      {
        id: 'b32-t1',
        type: 'table',
        headers: ['Công thức', 'Các bước', 'Dùng khi nào', 'Ví dụ ngắn'],
        rows: [
          ['Nói nhanh\n1 đến 2 phút', '1. Kết luận\n2. Lý do\n3. Bằng chứng\n4. Hành động', 'Phát biểu họp, phỏng vấn, đáp bất ngờ', 'Hoãn bản thử 5 ngày để sửa lỗi thanh toán. Sáng nay có 3 trên 20 giao dịch trừ đôi. Khóa bản sửa thứ Năm rồi mới mở cho khách.'],
          ['Mở đề xuất\ný tưởng', '1. Bối cảnh\n2. Vấn đề\n3. Câu hỏi\n4. Giải pháp', 'Mở đầu thuyết trình, đề xuất lên sếp', 'Nhóm hỗ trợ xử lý 120 yêu cầu mỗi ngày. Thời gian chờ tăng từ 4 lên 11 giờ. Làm sao giảm mà chưa tuyển thêm? Tự động phân loại 3 nhóm hỏi lặp.'],
          ['Báo cáo\nsố liệu 3 bước', '1. Chuyện gì\n2. Tác động gì\n3. Làm gì tiếp', 'Đọc biểu đồ, họp giao ban tuần', 'Tỷ lệ bỏ giỏ tăng từ 58% lên 71% ngay sau đổi cổng thanh toán, hụt khoảng 120 đơn mỗi ngày. Nhóm kỹ thuật quay về luồng cũ 24 giờ để kiểm chứng.'],
        ],
      },
    ],
  },
  {
    id: 'l-3-3',
    moduleId: 'm3',
    code: 'Bài 3.3',
    title: 'Giải thích đơn giản và chỉnh 3 độ sâu theo người nghe',
    shortTitle: 'Giải thích đơn giản',
    readMinutes: 3,
    summary: 'Ví von bằng chuyện đời thường nhưng luôn nêu giới hạn và điều chỉnh đúng 3 nhóm người nghe.',
    promptIds: ['p3-3'],
    blocks: [
      {
        id: 'b33-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Giải thích bộ nhớ đệm: ', text: 'Giống ngăn kéo bàn làm việc lấy mất 2 giây, thay vì chạy xuống kho tầng 5 mất 10 phút. Giới hạn: bộ nhớ đệm có dung lượng cố định và tự xóa đồ cũ để tránh đầy hoặc đưa tin lỗi thời.' },
          { lead: '2. Giải thích lãi suất kép: ', text: 'Giống lăn quả cầu tuyết từ đỉnh đồi. Giới hạn: đầu tư thật luôn có lúc lời lúc lỗ, có phí quản lý và lạm phát chứ không tăng đều một đường thẳng.' },
          { lead: '3. Ứng dụng chia tiền phòng trọ qua 3 độ sâu: ', text: 'Người duyệt vốn nghe 30 giây: chốt tiền dưới 2 phút, đỡ ngại nhắc nợ. Bạn cùng phòng nghe 2 phút: chụp hóa đơn, chọn ai ăn chung. Người làm phần mềm nghe 10 phút: đọc chữ từ ảnh, giảm chuyển khoản vòng và lưu lịch sử sửa.' },
        ],
      },
      { id: 'b33-f', type: 'formula', text: 'Nói khó hiểu là chưa nắm chắc ý: ví von bằng chuyện đời thường nhưng luôn chốt thêm 1 câu giới hạn của ví dụ đó.' },
      {
        id: 'b33-c1',
        type: 'callout',
        tone: 'teal',
        title: 'So sánh cổng kết nối phần mềm kèm giới hạn rõ ràng',
        items: [
          { lead: 'Cho người ngoài ngành: ', text: 'Bạn ngồi nhà hàng, bếp là máy chủ. Bạn nhờ người phục vụ chuyển món chứ không tự vào bếp. Cổng kết nối phần mềm giống người phục vụ đó.' },
          { lead: 'Giới hạn khi nói với dân kỹ thuật: ', text: 'Khác người phục vụ ngoài đời, cổng kết nối làm việc theo quy ước chặt gồm kiểm tra quyền, khuôn dạng dữ liệu cố định, giới hạn lượt gọi và mã báo lỗi chuẩn.' },
        ],
      },
      {
        id: 'b33-t1',
        type: 'table',
        headers: ['Người nghe', 'Thời lượng', 'Điều họ cần nghe nhất'],
        rows: [
          ['Cấp trên hoặc người duyệt tiền', '30 giây', 'Vấn đề công việc, đề xuất quyết định, lợi ích chính và rủi ro lớn nhất.'],
          ['Đồng nghiệp phòng khác', '2 đến 3 phút', 'Cách vận hành dễ hình dung và phần ảnh hưởng tới công việc của họ.'],
          ['Chuyên gia cùng ngành', '10 phút', 'Giả định kỹ thuật, dữ liệu kiểm chứng, giới hạn và phương án đã loại.'],
        ],
      },
      {
        id: 'b33-hw',
        type: 'callout',
        tone: 'amber',
        title: 'Bài tập thực hành Phần 3, làm trong tuần 6 đến 8',
        items: [
          { lead: 'Bài 3.1: ', text: 'Viết lại thư điện tử 500 chữ thành 2 bản tối đa 150 chữ theo kiểu nói thẳng và dẫn dắt, rồi chuyển thành bản nói 60 giây.' },
          { lead: 'Bài 3.2: ', text: 'Tập trả lời nhanh 90 giây mỗi tuần 3 lần bằng câu hỏi mở không ép chọn cực đoan.' },
          { lead: 'Bài 3.3: ', text: 'Giải thích 1 khái niệm dưới 100 chữ kèm ví dụ so sánh và giới hạn; nhờ người ngoài ngành tóm lại.' },
        ],
      },
    ],
  },
];
