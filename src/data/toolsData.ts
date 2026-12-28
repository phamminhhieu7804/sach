import type { PromptItem, RubricCriterion } from '../types/curriculum';

export const RUBRIC_CRITERIA: RubricCriterion[] = [
  { id: 'mindset', title: '1. Tâm lý và kết nối', max: 15, weak: '0 đến 6: Cứng đờ, né ánh mắt, xin lỗi liên tục.', pass: '7 đến 11: Hơi căng đầu nhưng nhịp nói ổn.', good: '12 đến 15: Bình tĩnh, xử lý vấp và đọc vị phòng họp tốt.' },
  { id: 'structure', title: '2. Cấu trúc và hoàn cảnh', max: 20, weak: '0 đến 8: Lan man, ý trùng, mở bài lệch bối cảnh.', pass: '9 đến 15: Rõ 3 phần nhưng chuyển ý còn cứng.', good: '16 đến 20: Mở bài đúng lúc, ý sạch, có câu chuyện gọn và chốt việc.' },
  { id: 'evidence', title: '3. Bằng chứng và đánh đổi', max: 20, weak: '0 đến 8: Cảm tính, lẫn đoán với thật, giấu rủi ro.', pass: '9 đến 15: Có ví dụ nhưng thiếu nguồn hoặc phương án loại.', good: '16 đến 20: Rõ sự thật và giả định, đủ nguồn ngày, rõ rủi ro.' },
  { id: 'clarity', title: '4. Diễn giải đúng độ sâu', max: 15, weak: '0 đến 6: Quá nhiều từ khó hoặc quá sơ sài.', pass: '7 đến 11: Nắm được ý chính, còn 1 đến 2 chỗ rối.', good: '12 đến 15: Đúng đối tượng, ví dụ so sánh rõ giới hạn.' },
  { id: 'delivery', title: '5. Giọng nói và cử chỉ', max: 15, weak: '0 đến 6: Đều đều hoặc nhanh, quá 6 từ thừa mỗi phút.', pass: '7 đến 11: 3 đến 6 từ thừa mỗi phút, biết ngắt nghỉ.', good: '12 đến 15: Dưới 3 từ thừa mỗi phút, nhấn nhá và tay tự nhiên.' },
  { id: 'qa', title: '6. Hỏi đáp và ngắt lời', max: 15, weak: '0 đến 6: Ngắt lời, cãi tay đôi, bịa số.', pass: '7 đến 11: Nghe hết câu nhưng còn lúng túng khi bị cắt ngang.', good: '12 đến 15: Xoay trục bình tĩnh, sửa giả định sai, ứng biến gọn.' },
];

export const SLIDE_CHECKS = [
  'Chọn đúng bản chiếu gọn ít chữ để nói trực tiếp hay bản đủ chi tiết để gửi đọc trước?',
  'Tiêu đề mỗi trang đã là một câu kết luận và giữ đúng 1 thông điệp chính chưa?',
  'Mọi biểu đồ đã ghi đủ đơn vị, nguồn, mốc thời gian và giữ trục tung trung thực chưa?',
];

export const OUTCOME_QUESTIONS = [
  'Nếu tóm gọn bài vừa rồi trong 1 câu, anh hoặc chị nhớ điều gì?',
  'Anh hoặc chị thấy rủi ro hoặc điểm cần cân nhắc lớn nhất là gì?',
  'Theo anh hoặc chị, bước tiếp theo cần làm là gì?',
];

export const CURATED_SOURCES = [
  { title: 'Nguyên lý Kim tự tháp', author: 'Barbara Minto', note: 'Cách sắp ý kim tự tháp, chia không trùng sót và chọn nói thẳng hay dẫn dắt.' },
  { title: 'Sổ tay dựng lập luận', author: 'Anthony Weston', note: 'Cách dựng lý lẽ chặt, chọn bằng chứng và nhận ra lỗi suy luận.' },
  { title: 'Tư duy nhanh và chậm', author: 'Daniel Kahneman', note: 'Hiểu các thiên kiến thường làm ta quyết định sai.' },
  { title: 'Giải quyết vấn đề vững chắc', author: 'Charles Conn và Robert McLean', note: 'Vẽ cây vấn đề, đặt giả thuyết và ưu tiên việc lớn.' },
  { title: 'Kể chuyện bằng dữ liệu', author: 'Cole Nussbaumer Knaflic', note: 'Thiết kế biểu đồ và trang chiếu rõ ràng để dễ ra quyết định.' },
  { title: 'Đối thoại then chốt và Đàm phán thực tế', author: 'Kerry Patterson hoặc Chris Voss', note: 'Giữ bình tĩnh khi trao đổi căng thẳng và khác lợi ích.' },
  { title: 'Siêu dự báo', author: 'Philip Tetlock', note: 'Nghĩ theo khả năng xảy ra và sửa nhận định khi có dữ liệu mới.' },
];

export const AI_PROMPTS: PromptItem[] = [
  {
    id: 'p1-1', code: 'CÂU LỆNH 1.1', moduleId: 'm1', title: 'Bản đồ nỗi sợ và cách xử lý trong 10 giây',
    body: 'Hãy đóng vai chuyên gia rèn tâm lý khi trình bày. Không an ủi sáo rỗng, hãy phản biện thực tế 3 nỗi lo của tôi:\n[Dán 3 tình huống và điều bạn sợ nhất]\nVới từng tình huống, hãy làm 4 việc: tách rủi ro có thật khỏi phần tôi tự phóng đại; ước lượng khả năng xảy ra ở mức thấp, vừa hay cao kèm lý do; viết 1 câu xử lý ngắn trong 10 giây nếu sự cố xảy ra thật; gợi ý 1 bài tập dễ hơn để tôi tập trước.',
  },
  {
    id: 'p1-2', code: 'CÂU LỆNH 1.2', moduleId: 'm1', title: 'Soi lời nói 60 giây và đếm từ thừa mỗi phút',
    body: 'Đây là bản chép lời từ đoạn quay nói 60 giây của tôi, đã ghi đủ các tiếng ờ, à, thì là, kiểu như:\n[Dán bản chép lời kèm số giây thực tế]\nKhông khen xã giao, hãy làm đúng 4 việc: tính số từ thừa trung bình mỗi phút; chỉ ra 2 câu dài dòng hoặc lặp ý nhất và cách cắt gọn; nhận xét câu mở đầu đã vào thẳng ý chưa; chọn đúng 1 lỗi quan trọng nhất để tôi sửa ngày mai.',
  },
  {
    id: 'p1-3', code: 'CÂU LỆNH 1.3', moduleId: 'm1', title: 'Chỉnh câu định phát biểu trước khi vào họp',
    body: 'Sắp tới tôi họp về chủ đề [mô tả ngắn bối cảnh và người nghe]. Tôi định góp ý hoặc hỏi: "[dán câu bạn định nói]".\nHãy nhận xét thẳng: câu này có giúp cuộc họp tiến lên hay chỉ hỏi cho có? Chỉ ra chỗ mơ hồ nếu có, rồi viết lại 2 bản dưới 25 chữ: một bản đi thẳng cho sếp bận và một bản nhẹ nhàng cho hoàn cảnh nhạy cảm.',
  },
  {
    id: 'p2-1', code: 'CÂU LỆNH 2.1', moduleId: 'm2', title: 'Bắt lỗi sơ đồ chia ý và tách sự thật với giả định',
    body: 'Hãy đóng vai giảng viên phân tích khó tính. Kiểm tra sơ đồ 2 tầng của tôi:\nCâu hỏi gốc, ghi rõ Tại sao hay Làm thế nào: [dán câu hỏi]\nSơ đồ của tôi: [dán các nhánh]\nHãy chỉ thẳng nhánh nào đang trùng lặp và yếu tố nào quan trọng bị bỏ sót; gắn nhãn từng ý là sự thật đã đo, giả định chưa kiểm chứng hay ý kiến cá nhân; chọn 2 nhánh ưu tiên nhất cần kiểm tra trước. Đừng viết lại hộ tôi toàn bộ.',
  },
  {
    id: 'p2-2', code: 'CÂU LỆNH 2.2', moduleId: 'm2', title: 'Kiểm tra chuỗi 5 câu hỏi Tại sao có rẽ nhánh',
    body: 'Đây là phần phân tích 5 câu hỏi Tại sao của tôi về sự cố [tên sự cố]: [dán các bước và giải pháp].\nHãy soi 4 điểm: tôi có bị kẹt vào 1 chuỗi duy nhất đổ lỗi cho 1 nguyên nhân không, gợi ý thêm 2 nhánh song song dễ bỏ sót; đã chạm đến lỗi quy trình sửa được chưa; giải pháp có chặn được cả 2 nhánh không; cần tìm thêm dữ liệu nào để xác nhận.',
  },
  {
    id: 'p2-3', code: 'CÂU LỆNH 2.3', moduleId: 'm2', title: 'Chấm lập luận 4 bước và diễn giải ý đối lập',
    body: 'Hãy đóng vai giáo sư logic. Đây là đoạn lập luận bảo vệ ý ngược lại của tôi: [dán đoạn văn khoảng 150 chữ].\nHãy chấm thẳng 4 mục: tách đề xuất chính, lý do, bằng chứng và cơ sở liên kết rồi chỉ ra mắt xích yếu nhất; nêu mọi thiên kiến hoặc lỗi suy luận xuất hiện; viết lại bản mạnh nhất của phía đối lập nếu tôi còn nói hơi yếu cho họ; đặt 2 câu hỏi buộc tôi phải trả lời trước khi trình bày.',
  },
  {
    id: 'p3-1', code: 'CÂU LỆNH 3.1', moduleId: 'm3', title: 'Gọt thư điện tử gọn theo kiểu nói thẳng và dẫn dắt',
    body: 'Dưới đây là bản nháp gốc khoảng 500 chữ và 2 bản viết lại tối đa 150 chữ: Bản gốc [dán]; Bản nói kết luận trước [dán]; Bản dẫn dắt đồng thuận [dán].\nHãy chấm nghiêm khắc: các ý chính có trùng nhau không; tôi có tự bịa hay làm lệch thông tin gốc không; kết luận đã rõ ở 2 câu đầu của bản nói thẳng chưa và bản dẫn dắt đã giảm căng thẳng chưa; gọt giúp 1 bản xuống dưới 120 chữ mà giữ đủ ý.',
  },
  {
    id: 'p3-2', code: 'CÂU LỆNH 3.2', moduleId: 'm3', title: 'Luyện trả lời nhanh 90 giây từng lượt bằng giọng',
    body: 'Hãy đóng vai người điều phối khó tính. Đưa cho tôi 1 câu hỏi mở liên quan công việc [ngành hoặc vai trò], không ép chọn giữa 2 cực đoan. Chờ tôi nói hoặc dán bản trả lời 90 giây gồm kết luận, lý do, bằng chứng và hành động. Sau đó xem tôi có vòng vo trước kết luận không, bằng chứng có đại diện không rồi hỏi vặn đúng 1 câu khó nhất. Đừng khen chung chung.',
  },
  {
    id: 'p3-3', code: 'CÂU LỆNH 3.3', moduleId: 'm3', title: 'Kiểm tra giải thích đơn giản bằng 2 vai',
    body: 'Tôi muốn giải thích khái niệm "[tên khái niệm]" dưới 100 chữ: [dán lời giải thích, ví dụ so sánh và câu nêu giới hạn].\nNhận xét 2 vai riêng: vai người ngoài ngành tóm lại bạn hiểu trong 1 câu và chỉ từ còn khó hiểu; vai chuyên gia 10 năm chỉ chỗ giải thích giản đơn quá mức thành sai bản chất và giới hạn còn thiếu của ví dụ so sánh.',
  },
  {
    id: 'p4-1', code: 'CÂU LỆNH 4.1', moduleId: 'm4', title: 'Sửa trang chiếu và kiểm tra biểu đồ',
    body: 'Đây là nội dung 3 trang chiếu hiện tại: [dán tiêu đề, chữ, số liệu và mô tả biểu đồ]. Hoàn cảnh: [nói trực tiếp 10 phút hay gửi đọc trước].\nĐổi tiêu đề chung chung thành câu kết luận; tách phần giữ trên bản chiếu gọn và phần đẩy sang bản gửi đọc kèm; kiểm tra có thiếu đơn vị, nguồn, ngày hay bị cắt trục tung không; chỉ ra câu nào vượt quá dữ liệu gốc.',
  },
  {
    id: 'p4-2', code: 'CÂU LỆNH 4.2', moduleId: 'm4', title: 'Soi bài giới thiệu sản phẩm hoặc ý tưởng 5 phút',
    body: 'Đây là bản chép lời bài nói 5 phút theo khung 5 phần giới thiệu [sản phẩm hoặc ý tưởng] cho [người nghe]: [dán bản chép lời và số phút].\nĐánh giá thẳng: mở bài hợp hoàn cảnh chưa; có đang khoe tính năng thay vì lợi ích và bằng chứng không; đã tách sự thật với giả định và nêu trước rủi ro chưa; tính số từ thừa mỗi phút; chỉ 2 điểm sửa đáng giá nhất trước khi quay lại.',
  },
  {
    id: 'p4-3', code: 'CÂU LỆNH 4.3', moduleId: 'm4', title: 'Luyện kể chuyện 60 giây đúng 4 nhịp',
    body: 'Hãy nghe câu chuyện công việc 60 giây tôi định kể trước khi đề xuất [tên đề xuất]: [nói bằng giọng hoặc dán bản chép lời].\nChấm thẳng 4 nhịp Bối cảnh, Trở ngại, Bước ngoặt, Bài học nối đề xuất: nhịp nào đang dài dòng hoặc mờ nhạt; câu chuyện có khơi được cảm xúc thật mà không phóng đại hay thay thế số liệu không; giúp gọt lại 1 bản gọn 120 chữ.',
  },
  {
    id: 'p4-4', code: 'CÂU LỆNH 4.4', moduleId: 'm4', title: 'Tập bị ngắt lời giữa chừng và xoay trục tại chỗ',
    body: 'Đóng vai sếp Việt Nam bận rộn và sốt ruột. Tôi sẽ bắt đầu trình bày đề xuất [tóm tắt 4 dòng]. Hãy chủ động ngắt lời tôi ngay sau đoạn mở bằng câu hỏi thẳng về tiền, rủi ro hoặc tiến độ. Chờ tôi giữ mạch hoặc xoay trục đáp lại; nhận xét ngắn xem tôi có bị cuống, cố đọc cho hết bài cũ hay mất bình tĩnh không rồi tiếp tục ngắt lời thêm 2 lần khác.',
  },
  {
    id: 'p4-5', code: 'CÂU LỆNH 4.5', moduleId: 'm4', title: 'Luyện ứng biến 30 giây khi bị gọi tên bất ngờ bằng thoại',
    body: 'Chúng ta đang họp về [chủ đề công việc của bạn]. Đừng báo trước câu hỏi; hãy gọi tên tôi bất ngờ và hỏi 1 câu khó kiểu ý em thế nào. Tôi sẽ dùng 1 câu kéo 5 giây rồi đáp nhanh 30 giây theo kết luận, lý do, bằng chứng. Sau mỗi lượt chấm xem tôi có lắp bắp hay vòng vo không rồi chuyển tình huống khác.',
  },
  {
    id: 'p4-6', code: 'CÂU LỆNH 4.6', moduleId: 'm4', title: 'Đóng vai người nghe khó tính luyện hỏi đáp cuối bài',
    body: 'Đóng vai [sếp duyệt tiền hoặc khách dè dặt] nghe tôi trình bày: [tóm tắt 5 đến 7 dòng và số liệu]. Hỏi từng câu một tối đa 10 câu, trộn lẫn gài giả định sai, ép cam kết chỉ tiêu chắc chắn, rủi ro chi phí, lạc đề và câu dài 2 ý. Sau mỗi câu tôi đáp, chấm ngắn xem có phòng thủ, bịa số hay dài dòng không rồi hỏi câu tiếp.',
  },
  {
    id: 'p5-1', code: 'CÂU LỆNH 5.1', moduleId: 'm5', title: 'Rà soát bản chuẩn bị 1 trang gồm 9 mục',
    body: 'Tôi đang chuẩn bị theo bản 1 trang 9 mục sau: [dán 9 mục đã điền]. Đóng vai cố vấn phản biện, không khen xã giao: chỉ chỗ lệch giữa nhóm người nghe và kiểu mở bài; ý mục 4 còn là giả định nhưng viết như sự thật; ý mục 5 trùng nhau hoặc thiếu bằng chứng; kiểm tra mục 8 đã lường trước nỗi lo người giữ tiền chưa; gọt lại 1 câu thông điệp chính nếu còn mơ hồ.',
  },
  {
    id: 'p5-2', code: 'CÂU LỆNH 5.2', moduleId: 'm5', title: 'Chấm tổng duyệt theo bảng 100 điểm bản 3.0',
    body: 'Chấm bài trình bày theo bảng 100 điểm: [dán bản chép lời, ghi chú dáng đứng, trang chiếu và hỏi đáp]. Điểm tối đa: Tâm lý và kết nối 15; Cấu trúc và hoàn cảnh 20; Bằng chứng và đánh đổi 20; Diễn giải đúng độ sâu 15; Giọng nói và cử chỉ 15; Hỏi đáp và ngắt lời 15. Thiếu dữ liệu hình hoặc âm thanh thì ghi chưa đủ dữ liệu ở mục tương ứng, tuyệt đối không đoán mò. Trả bảng điểm kèm dẫn chứng và 2 ưu tiên luyện tiếp.',
  },
];
