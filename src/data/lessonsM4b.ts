import type { LessonData } from '../types/curriculum';

export const LESSONS_M4B: LessonData[] = [
  {
    id: 'l-4-5',
    moduleId: 'm4',
    code: 'Bài 4.5',
    title: 'Giọng nói, khoảng lặng, cử chỉ và họp qua màn hình',
    shortTitle: 'Giọng nói và cử chỉ',
    readMinutes: 3,
    summary: 'Làm chủ tốc độ nói, khoảng lặng 1 giây, dáng đứng và cách giữ tương tác khi gọi hình.',
    promptIds: ['p4-2'],
    blocks: [
      {
        id: 'b45-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Bệnh lên giọng cuối câu: ', text: 'Nói doanh thu tháng này tăng ạ nghe như chính bạn cũng chưa chắc. Hạ giọng dứt khoát: Doanh thu tháng này tăng.' },
          { lead: '2. Một giây im lặng rất giá trị: ', text: 'Đừng kéo dài tiếng ờ. Khép miệng im 1 giây: bạn thấy lâu nhưng người nghe lại thấy bạn điềm tĩnh.' },
          { lead: '3. Đừng ngắm tóc mình khi gọi hình: ', text: 'Kéo khung hình người nghe lên sát mép trên gần ống kính, hoặc dán chấm màu nhỏ cạnh máy quay để nhớ hướng nhìn.' },
        ],
      },
      { id: 'b45-f', type: 'formula', text: 'Nói chậm hơn lúc run 10 đến 15%, hạ giọng dứt khoát cuối câu và khép miệng im 1 giây thay vì kéo tiếng ờ, à.' },
      {
        id: 'b45-b1',
        type: 'bullets',
        items: [
          { lead: 'Khoảng lặng đúng lúc: ', text: 'Hết câu hoặc trước ý chính, khép miệng im 1 đến 2 giây thay vì kéo ờ, à. Trong họp đông dễ bị cắt lời thì dùng câu nối ngắn.' },
          { lead: 'Giọng, tay, ánh mắt và trực tuyến: ', text: 'Hạ giọng cuối câu khẳng định nhưng xen nhấn nhá cao thấp. Tay đặt vùng thắt lưng đến ngực; nhìn 1 người trọn 1 câu 3 đến 5 giây. Họp qua màn hình: nhìn ống kính khi mở và chốt, hỏi tương tác mỗi 3 đến 4 phút, quay sẵn video minh họa 30 đến 60 giây dự phòng.' },
        ],
      },
    ],
  },
  {
    id: 'l-4-6',
    moduleId: 'm4',
    code: 'Bài 4.6',
    title: 'Bị ngắt lời, đọc vị phòng họp và vận động trước giờ họp',
    shortTitle: 'Ngắt lời và phòng họp',
    readMinutes: 4,
    summary: 'Ba mẫu câu giữ mạch khi sếp cắt ngang phút thứ 2, đọc tín hiệu người nghe và gỡ lo sớm trước giờ họp.',
    promptIds: ['p4-4'],
    blocks: [
      {
        id: 'b46-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Sếp ngắt lời ở phút thứ 2 đòi biết giá luôn: ', text: 'Đừng cố đọc cho xong trang 2, trang 3. Xoay trục ngay: Dạ chi phí dự kiến là 30 triệu chạy thử 1 tháng; lợi ích và rủi ro em xin gói gọn trong 2 ý ngay sau đây.' },
          { lead: '2. Cả phòng cúi bấm điện thoại khi bạn đọc quy trình: ', text: 'Dừng lại 1 giây, hạ giọng rồi hỏi ngắn: Em thấy đoạn quy trình này hơi dài, cả phòng muốn em đi thẳng sang phần chi phí và người phụ trách luôn không ạ. Không khí tỉnh táo trở lại ngay.' },
          { lead: '3. Hỏi trước 5 phút thắng cả buổi họp: ', text: 'Hôm trước khi họp duyệt, bạn ghé hỏi anh kế toán xem phần chi phí nào làm anh lăn tăn nhất. Anh chỉ ra khoản phí bảo trì năm 2. Sáng hôm sau vào họp bạn đã có sẵn bảng tính rõ ràng, buổi họp chốt xong sớm 15 phút.' },
        ],
      },
      { id: 'b46-f', type: 'formula', text: 'Đừng cố đọc hết bài soạn sẵn khi sếp hỏi cắt ngang hoặc cả phòng chùng xuống; hỏi riêng trước họp 1 ngày để gỡ nỗi lo sớm.' },
      { id: 'b46-h1', type: 'heading', level: 3, text: '1. Khi bị ngắt lời ngay phút thứ 2' },
      {
        id: 'b46-t1',
        type: 'table',
        headers: ['Tình huống', 'Mẫu câu giữ mạch hoặc xoay trục bình tĩnh'],
        rows: [
          ['Cần chốt ý đang nói dang dở', '"Dạ em xin đúng 20 giây chốt nốt ý rủi ro này, rồi em trả lời thẳng câu hỏi của anh ngay ạ."'],
          ['Sếp hỏi trúng phần trọng tâm', '"Dạ em trả lời thẳng luôn phần anh hỏi: chi phí là X và hoàn vốn dự kiến là Y. Phần nền em gửi tài liệu sau."'],
          ['Câu hỏi quá chi tiết hoặc lệch mục tiêu', '"Điểm này đáng kiểm tra kỹ; em xin ghi lại xong mạch quyết định chính rồi quay lại ngay hoặc trao đổi cuối buổi ạ."'],
        ],
      },
      { id: 'b46-h2', type: 'heading', level: 3, text: '2. Đọc vị phòng họp ngay trong lúc nói' },
      {
        id: 'b46-t2',
        type: 'table',
        headers: ['Dấu hiệu nhìn thấy', 'Điều có thể đang xảy ra', 'Cách xoay ngay tại chỗ'],
        rows: [
          ['Cắm mặt điện thoại, ngáp', 'Phần nói dài hoặc chưa sát lợi ích họ.', 'Cắt chi tiết phụ, nhảy thẳng sang tiền, thời gian hoặc quyết định.'],
          ['Nhíu mày im lặng', 'Họ ngờ vực 1 con số hoặc thấy khó làm.', 'Dừng 1 giây rồi hỏi: "Đoạn này có điểm nào chưa khớp thực tế không ạ?"'],
          ['Liếc đồng hồ, gõ tay bàn', 'Áp lực hết giờ hoặc họ đã đủ thông tin.', 'Rút ngắn ngay: "Em xin chốt luôn 2 việc cần quyết hôm nay trong 1 phút."'],
        ],
      },
      { id: 'b46-p1', type: 'paragraph', lead: '3. Vận động trước giờ họp: ', text: 'Trước buổi họp duyệt 1 đến 2 ngày, ghé hỏi riêng 5 đến 10 phút người giữ tiền hoặc nắm số liệu gốc: "Nếu xem đề xuất này, điểm nào làm anh chị lăn tăn nhất?" Lưu ý đạo đức: việc này giúp bổ sung bằng chứng và tránh bất ngờ cho cả nhóm, tuyệt đối không nói xấu sau lưng hay ép phe cánh.' },
    ],
  },
  {
    id: 'l-4-7',
    moduleId: 'm4',
    code: 'Bài 4.7',
    title: 'Hỏi đáp áp lực cao và ứng biến 30 giây khi bị gọi tên bất ngờ',
    shortTitle: 'Hỏi đáp và ứng biến 30 giây',
    readMinutes: 4,
    summary: 'Đối đáp 5 dạng câu hỏi khó và dùng khung kéo 5 giây khi bị gọi tên đột ngột.',
    promptIds: ['p4-5', 'p4-6'],
    blocks: [
      {
        id: 'b47-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Câu gài giả định sai, giả định: ', text: 'Sao công cụ này tốn tiền chẳng ai dùng? Đáp: em làm rõ số liệu trước, chi phí đúng dự toán và 140 trên 200 người mở dùng mỗi tuần; 60 người chưa dùng nằm ở khối kho, em xin nêu kế hoạch hỗ trợ riêng.' },
          { lead: '2. Câu ép cam kết 100%: ', text: 'Không kế hoạch mới nào chắc chắn tuyệt đối. Nếu tỷ lệ giữ quanh mức giả định X thì dự kiến tăng từ A đến B; sau 2 tuần dưới ngưỡng C ta dừng ngay.' },
          { lead: '3. Bị sếp réo tên lúc đang ngẩn người: ', text: 'Hỏi ngược làm rõ trong 5 giây: Dạ anh đang muốn em góp ý cho bản chạy tuần này hay kế hoạch cả quý ạ. Nghe xong bạn có thêm vài giây ghép ngay vào Kết luận, Lý do, Bằng chứng rồi đáp gọn.' },
        ],
      },
      { id: 'b47-f', type: 'formula', text: 'Bị gọi tên bất ngờ lúc đầu trống thì kéo 5 giây bằng câu nhắc lại hoặc hỏi ngược làm rõ, rồi ghép vào Kết luận, Lý do, Bằng chứng.' },
      { id: 'b47-p1', type: 'paragraph', text: 'Hỏi đáp 4 bước linh hoạt: nghe hết câu không ngắt lời; nhắc lại khi câu dài hoặc gay gắt; đáp ngắn theo kết luận, lý do, bằng chứng; chốt chuyển tiếp gọn.' },
      {
        id: 'b47-t1',
        type: 'table',
        headers: ['Tình huống khó', 'Sai lầm hay mắc', 'Cách đáp vững vàng'],
        rows: [
          ['Không biết số liệu', 'Bịa số hoặc hẹn bừa mốc giờ.', 'Nhận thẳng chưa có số lúc này; hẹn gửi vào mốc bạn làm kịp.'],
          ['Công kích, gay gắt', 'Cãi tay đôi, cắt lời, phòng thủ.', 'Cảm ơn góc nhìn thẳng, tách cảm xúc giữ lõi vấn đề rồi đưa dữ liệu.'],
          ['Gài giả định sai', 'Nhận lỗi oan theo khung sai.', 'Bình tĩnh đính chính số liệu trước rồi mới bàn câu hỏi thật.'],
          ['Ép cam kết 100%', 'Hứa chắc chắn để yên thân.', 'Nêu kết quả ước tính theo giả định và ngưỡng dừng nếu thử nghiệm kém.'],
          ['Lạc đề, dài nhiều ý', 'Sa đà làm cháy giờ, đáp rối.', 'Ghi mục lạc đề lại; tách câu dài thành từng ý A, B rồi đáp gọn.'],
        ],
      },
      {
        id: 'b47-b1',
        type: 'bullets',
        items: [
          { lead: 'Ba kiểu câu kéo 5 giây khi bị gọi tên bất ngờ: ', text: 'Một là nhắc lại chủ đề ngắn gọn; hai là thu hẹp phạm vi mình nắm rõ; ba là hỏi ngược 1 câu làm rõ mục tiêu hoặc mốc thời gian. Có thêm 5 giây suy nghĩ là đủ ghép vào Kết luận, Lý do, Bằng chứng.' },
        ],
      },
      {
        id: 'b47-hw',
        type: 'callout',
        tone: 'amber',
        title: 'Bài tập Phần 4 và phiếu 5 phút cuối trước lúc nói',
        items: [
          { lead: 'Bài 4.1 Sửa trang chiếu: ', text: 'Đổi tiêu đề thành câu kết luận, cắt 70% chữ thừa, bổ sung đơn vị, nguồn và ngày.' },
          { lead: 'Bài 4.2 Kể chuyện và video 3 lượt: ', text: 'Quay 1 câu chuyện 60 giây đúng 4 nhịp cộng bài giới thiệu 5 phút; xem lại lượt tắt tiếng, chỉ nghe và bố cục.' },
          { lead: 'Bài 4.3 Luyện ngắt lời và hỏi đáp: ', text: 'Soạn 10 câu khó gồm câu gài sai, ép chỉ tiêu; nhờ bạn hoặc AI thoại ngắt lời ngay phút thứ 2.' },
          { lead: '5 phút cuối trước giờ nói: ', text: 'Nhẩm 2 câu mở đầu, chắc 3 con số kèm nguồn, thở hai nhịp sâu 3 lần, uống nước ấm; họp màn hình thì kiểm mic, ánh sáng và video dự phòng.' },
        ],
      },
    ],
  },
];
