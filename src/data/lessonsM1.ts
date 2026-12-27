import type { LessonData } from '../types/curriculum';

export const LESSONS_M1: LessonData[] = [
  {
    id: 'l-1-1',
    moduleId: 'm1',
    code: 'Bài 1.1',
    title: 'Hiểu rõ nỗi sợ và nhìn đúng về người nghe',
    shortTitle: 'Nỗi sợ và người nghe',
    readMinutes: 4,
    summary: 'Nhìn đúng mức độ để ý của người nghe và đổi góc nhìn trước khi mở lời.',
    promptIds: ['p1-1'],
    blocks: [
      {
        id: 'b11-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Giám khảo hoa hậu tưởng tượng: ', text: 'Bạn lỡ vấp chữ quy trình, tưởng cả phòng cười cả tuần. Sự thật: anh kế toán đang nhẩm trưa nay ăn phở hay cơm tấm, chị nhân sự đang canh giờ đón con. Thứ duy nhất kéo họ chú ý lại là ý bạn nói có giúp họ đỡ việc không.' },
          { lead: '2. Sếp nhíu mày không phải vì ghét bạn: ', text: 'Xin mua ghế đỡ đau lưng, sếp hỏi ghế này đắt gấp đôi ghế cũ thì lợi gì. Sếp chỉ đang giữ ngân sách quý. Mang chi phí chia đều cho 3 năm dùng là dễ nói chuyện ngay.' },
          { lead: '3. Đổi nhãn cảm giác: ', text: 'Tim đập như trống hội trước lúc nói, đừng rủa thôi xong hỏng rồi. Nghĩ vui một chút: cơ thể đang bơm năng lượng để mình nói rõ và nhanh nhạy hơn, miễn đừng đạp ga quá lố.' },
        ],
      },
      { id: 'b11-f', type: 'formula', text: 'Người nghe ít soi khuyết điểm nhỏ của bạn hơn bạn tưởng; hãy nhìn cơn hồi hộp như nguồn năng lượng chuẩn bị nói.' },
      { id: 'b11-h1', type: 'heading', level: 2, text: 'Xem kỹ hơn khi cần áp dụng' },
      { id: 'b11-p1', type: 'paragraph', text: 'Sợ nói trước đám đông không có nghĩa bạn kém năng lực. Khi đứng trước ánh mắt đánh giá, cơ thể bật chế độ cảnh giác: tim đập nhanh, tay run, miệng khô, đầu óc căng thẳng nên khó sắp xếp câu chữ trôi chảy. Điều này rất bình thường.' },
      {
        id: 'b11-b1',
        type: 'bullets',
        items: [
          { lead: 'Người khác không soi kỹ như bạn nghĩ: ', text: 'Nghiên cứu của Gilovich năm 2000 cho thấy người nói thường tưởng người khác để ý lỗi nhỏ của mình nhiều hơn thực tế khoảng hai lần. Họ quan tâm ý bạn nói có giúp ích cho họ không hơn là một chỗ vấp nhỏ.' },
          { lead: 'Nỗi lo bên trong ít lộ ra ngoài hơn bạn tưởng: ', text: 'Nghiên cứu của Gilovich, Savitsky và Medvec năm 1998 chỉ ra bạn thường nghĩ người nghe thấy hết nỗi lo bên trong mình. Dù vậy, nếu hoảng quá thì né mắt, thở gấp hoặc tay cầm giấy mỏng run vẫn dễ lộ, nên vẫn cần mẹo hạ hồi hộp ở Bài 1.2.' },
        ],
      },
      { id: 'b11-h2', type: 'heading', level: 3, text: 'Ba nhóm người nghe và cách đổi suy nghĩ trước khi nói' },
      {
        id: 'b11-t1',
        type: 'table',
        headers: ['Nhóm người nghe', 'Ví dụ đời thường', 'Tâm thế cần chuẩn bị'],
        rows: [
          ['Ủng hộ', 'Lớp học, đồng đội thân', 'Thoải mái thử nghiệm, tập nhìn mắt người nghe tự nhiên.'],
          ['Trung lập', 'Phòng ban liên quan, khách mới', 'Nói nhanh điều này giúp ích gì cho công việc của họ.'],
          ['Phản biện hoặc giữ tiền', 'Sếp duyệt tiền, hội đồng đánh giá', 'Hiểu sự hoài nghi là để tránh rủi ro; mang đủ bằng chứng và mặt được mất.'],
        ],
      },
      { id: 'b11-p2', type: 'paragraph', text: 'Nghiên cứu của Alison Wood Brooks năm 2014 cho thấy xem cơn hồi hộp như cảm giác háo hức sẵn sàng giúp bạn nói tốt hơn là ép mình bình tĩnh ngay lập tức.' },
      {
        id: 'b11-t2',
        type: 'table',
        headers: ['Suy nghĩ gây sợ, chỉ nhìn cái tôi', 'Suy nghĩ vững vàng, nhìn vào giá trị'],
        rows: [
          ['"Mọi người đang chấm xem mình có giỏi không."', '"Mình mang thông tin giúp họ xử lý một việc cụ thể."'],
          ['"Không được phép nói vấp hay quên ý nào."', '"Nói tự nhiên như trao đổi; vấp thì dừng 1 giây nói tiếp."'],
          ['"Tim đập nhanh quá, chắc hỏng mất."', '"Cơ thể đang nạp năng lượng để mình tập trung hơn."'],
          ['"Bị hỏi câu chưa biết thì xấu hổ chết."', '"Nắm chắc ý chính; số liệu chưa có thì hẹn kiểm tra lại."'],
        ],
      },
    ],
  },
  {
    id: 'l-1-2',
    moduleId: 'm1',
    code: 'Bài 1.2',
    title: 'Ba bước hạ nhanh hồi hộp trong 90 giây trước lúc nói',
    shortTitle: 'Hạ hồi hộp 90 giây',
    readMinutes: 3,
    summary: 'Hạ nhịp căng thẳng bằng hơi thở hai nhịp sâu, dáng đứng vững và 2 câu mở đầu chắc chắn.',
    promptIds: ['p1-2'],
    blocks: [
      {
        id: 'b12-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Thả vai khỏi tai trước phỏng vấn: ', text: 'Rất nhiều người ngồi chờ phỏng vấn căng cứng như đang đeo hai vai làm bông tai. Thở 3 nhịp kép, hạ vai xuống một chút, thả lỏng hàm rồi nhẩm 2 câu chào đầu hiệu quả hơn câu thần chú đừng run nữa.' },
          { lead: '2. Bẫy học thuộc kiểu máy phát băng: ', text: 'Thuộc nguyên trang giấy từng chữ, lên nói quên đúng chữ tuy nhiên là đầu đứng hình như mất mạng. Chỉ nhớ chắc 2 câu mở đầu và 3 từ khóa Vấn đề, Minh họa, Rủi ro trên thẻ nhỏ.' },
          { lead: '3. Đừng nạp năng lượng sai cách ngay giờ lên nói: ', text: 'Một ly cà phê sữa đá đậm đặc 15 phút trước khi nói dễ làm tay rung thêm và cổ họng dính. Một ngụm nước ấm giúp giọng sáng và êm hơn nhiều.' },
        ],
      },
      { id: 'b12-f', type: 'formula', text: 'Đừng ép miệng bảo đừng run; hãy thở hai nhịp sâu 3 lần, đứng vững hai chân và thuộc chắc 2 câu mở đầu.' },
      { id: 'b12-h1', type: 'heading', level: 2, text: 'Làm theo đúng 3 bước này' },
      {
        id: 'b12-b1',
        type: 'bullets',
        items: [
          { num: '1.', lead: 'Thở hai nhịp sâu trong 30 giây: ', text: 'Hít sâu bằng mũi gần đầy phổi, hít thêm 1 nhịp ngắn bằng mũi cho phổi mở rộng hẳn, rồi thở chậm và dài bằng miệng gấp đôi lúc hít. Lặp lại 3 lần trong khoảng 30 giây. Dựa trên nghiên cứu năm 2023 của Balban và cộng sự; trước khi mở lời, thở nhịp tự nhiên lại để tránh chóng mặt.' },
          { num: '2.', lead: 'Đứng vững hai chân trong 20 giây: ', text: 'Mở chân bằng vai, dồn đều sức nặng xuống lòng bàn chân, không nhún nhảy hay bắt chéo chân. Hạ hai vai xuống, mở ngực vừa phải và thả lỏng hàm.' },
          { num: '3.', lead: 'Nhớ chắc 2 câu mở đầu trong 40 giây: ', text: 'Đừng học thuộc từng chữ cả bài. Chỉ nhớ chắc 2 câu mở đầu ngắn và câu dẫn sang ý 1, kèm thẻ từ khóa làm lưới an toàn. Qua 15 giây đầu, cơn hoảng dịu dần vì bạn đã bắt tay vào nói thật.' },
        ],
      },
    ],
  },
  {
    id: 'l-1-3',
    moduleId: 'm1',
    code: 'Bài 1.3',
    title: 'Xây tự tin bền vững qua Thang 6 bậc và cách cứu nguy',
    shortTitle: 'Thang 6 bậc an toàn',
    readMinutes: 4,
    summary: 'Leo từng bậc vừa sức từ dễ đến khó, biết rõ ranh giới an toàn tâm lý và mẹo cứu nguy khi quên ý.',
    promptIds: ['p1-3'],
    blocks: [
      {
        id: 'b13-ex',
        type: 'examples',
        title: 'Ví dụ dễ nhớ và vui thực tế',
        items: [
          { lead: '1. Leo thang vừa sức, đừng nhảy vọt: ', text: 'Mới tập bơi mà nhảy thẳng xuống biển sâu thì chỉ có uống nước. Tuần 1 tự quay 60 giây khen quán bún bò gần nhà ở bậc 1, tuần 2 kể ý tưởng cho bạn thân ở bậc 2, tuần 3 góp 1 câu gọn trong họp nhóm ở bậc 3.' },
          { lead: '2. Tờ giấy mỏng như máy đo rung: ', text: 'Tay hơi run mà cầm tờ giấy mỏng thì người ngồi trước tưởng động đất. Đổi sang thẻ bìa cứng cỡ lòng bàn tay trông bạn bình tĩnh hơn hẳn.' },
          { lead: '3. Chiêu mua 5 giây lấy lại nhịp khi quên ý: ', text: 'Cười nhẹ, dừng 2 giây liếc thẻ từ khóa, hoặc hỏi người nghe: phần vừa rồi có điểm nào anh chị muốn tôi nói rõ thêm trước khi sang ý tiếp không. Vừa lịch sự vừa kịp nhớ lại kịch bản.' },
        ],
      },
      { id: 'b13-f', type: 'formula', text: 'Tự tin chỉ tăng khi tập vừa sức từng bậc từ dễ đến khó; nhớ chấm điểm lo âu 0 đến 10 sau mỗi lượt tập.' },
      {
        id: 'b13-d1',
        type: 'diagram',
        src: '/diagrams/diag_1_2_steps.png',
        alt: 'Thang 6 bậc tự tin từ dễ đến khó kèm vạch cảnh báo an toàn tâm lý',
        caption: 'Hình 1: Thang 6 bậc tự tin từ dễ đến khó kèm vạch cảnh báo an toàn tâm lý.',
      },
      {
        id: 'b13-w1',
        type: 'callout',
        tone: 'warn',
        title: 'Ranh giới an toàn tâm lý, đọc kỹ trước khi luyện',
        items: [
          { lead: 'Phạm vi áp dụng: ', text: 'Kỹ thuật thở hai nhịp sâu và thang 6 bậc phù hợp với sự hồi hộp thuyết trình thông thường. Nếu điểm lo âu của bạn luôn kẹt ở mức 8 đến 10 trên 10 kéo dài nhiều tuần kèm tim đập dồn, khó thở, chóng mặt hoặc hoảng loạn khiến bạn né tránh cả sinh hoạt hằng ngày, đừng tự ép mình leo thang tiếp xúc. Hãy tìm bác sĩ hoặc chuyên gia tâm lý để được hỗ trợ an toàn.' },
        ],
      },
      { id: 'b13-h1', type: 'heading', level: 3, text: 'Mẹo cứu nguy nhanh ngay khi gặp sự cố' },
      {
        id: 'b13-b1',
        type: 'bullets',
        items: [
          { lead: 'Quên ý: ', text: 'Dừng 2 giây liếc thẻ từ khóa rồi đi tiếp, đừng xin lỗi liên tục. Nếu kẹt hẳn, hỏi ngược: phần vừa rồi có điểm nào anh chị muốn tôi nói rõ thêm trước khi sang ý tiếp không, để lấy vài giây nhớ lại.' },
          { lead: 'Nói vấp hoặc tay run: ', text: 'Sửa lại từ đúng một cách bình thản rồi nói tiếp. Tay run thì đổi giấy mỏng sang thẻ bìa cứng nhỏ, uống nước ấm trước khi nói.' },
        ],
      },
      {
        id: 'b13-hw',
        type: 'callout',
        tone: 'amber',
        title: 'Bài tập thực hành Phần 1, làm trong tuần 1 đến 2',
        items: [
          { lead: 'Bài 1.1 Bản đồ nỗi sợ: ', text: 'Viết 3 tình huống lo nhất, ước lượng khả năng xảy ra thật và cách xử lý trong 10 giây.' },
          { lead: 'Bài 1.2 Tự quay 60 giây trong 5 ngày: ', text: 'Thở hai nhịp sâu và đứng vững trước khi quay; tính số từ thừa mỗi phút làm mốc tuần 1.' },
          { lead: 'Bài 1.3 Một đóng góp có ích mỗi ngày: ', text: 'Câu nói ra phải làm rõ giả định hoặc đẩy cuộc họp tiến lên, không hỏi cho đủ lượt.' },
        ],
      },
    ],
  },
];
