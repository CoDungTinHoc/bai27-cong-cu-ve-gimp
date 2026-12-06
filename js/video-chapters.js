(function () {
  'use strict';
  window.Bai27 = window.Bai27 || {};
  window.Bai27.VIDEO_DURATION = 205.14;
  window.Bai27.VIDEO_CHAPTERS = [
  {
    "id": "ch1",
    "title": "1. Giới thiệu & Mục tiêu Bài 27",
    "summary": "Mục tiêu bài học, câu hỏi khởi động và ý nghĩa của phông nền xanh (Hoạt động 1).",
    "start": 0.0,
    "end": 28.44
  },
  {
    "id": "ch2",
    "title": "2. Giới thiệu về lớp ảnh (Layer)",
    "summary": "Khái niệm lớp ảnh, thứ tự xếp chồng từ dưới lên, Opacity và hộp thoại Layers (Hình 27.2).",
    "start": 28.44,
    "end": 54.74
  },
  {
    "id": "ch3",
    "title": "3. Các công cụ vẽ trong GIMP",
    "summary": "Tools → Paint Tools, 3 nhóm công cụ vẽ, Bảng 27.1 và phân biệt Clone với Healing.",
    "start": 54.74,
    "end": 80.07
  },
  {
    "id": "ch4",
    "title": "4. Thiết lập màu sắc & Kênh Alpha",
    "summary": "Màu nổi (Foreground), màu nền (Background), kênh Alpha và bài toán 3 lớp.",
    "start": 80.07,
    "end": 110.91
  },
  {
    "id": "ch5",
    "title": "5. Thực hành NV1: Xoá dây điện & Vạch đen",
    "summary": "Healing cọ lớn xoá dây điện; Clone cọ nhỏ (10) xoá vạch đen sát lá cây tránh lem màu.",
    "start": 110.91,
    "end": 140.7
  },
  {
    "id": "ch6",
    "title": "6. Thực hành NV2: Thay nền trời cánh đồng hoa",
    "summary": "9 bước chuẩn SGK: Duplicate phong_canh, Add Alpha, Free Select, Edit→Clear, bau_troi, #4b9dde → #c1e6fb.",
    "start": 140.7,
    "end": 175.95
  },
  {
    "id": "ch7",
    "title": "7. Tổng kết & Luyện tập nhanh",
    "summary": "Giải nhanh Luyện tập 1, 2, 3 và gợi ý bài tập Vận dụng phục chế chân dung.",
    "start": 175.95,
    "end": 205.14
  }
];
  window.Bai27.VIDEO_SUBTITLES = [
  {
    "chapterId": "ch1",
    "start": 0.0,
    "end": 10.2,
    "text": "Chào mừng các em đến với bài giảng Tin học 11 cùng cô Dung, Bài 27: Công cụ vẽ và một số ứng dụng trong phần mềm GIMP."
  },
  {
    "chapterId": "ch1",
    "start": 10.2,
    "end": 20.01,
    "text": "Sau bài học này, các em sẽ hiểu khái niệm lớp ảnh, biết dùng các công cụ vẽ cơ bản và thực hiện được các thao tác tẩy xoá, phục chế ảnh."
  },
  {
    "chapterId": "ch1",
    "start": 20.01,
    "end": 28.44,
    "text": "Trong quay phim kĩ xảo ở Hoạt động 1, phông nền xanh đồng nhất giúp dễ dàng tách bỏ nền để ghép nhân vật sang một bối cảnh khác."
  },
  {
    "chapterId": "ch2",
    "start": 28.44,
    "end": 36.09,
    "text": "Lớp ảnh hay Layer giúp chứa riêng từng đối tượng của bức ảnh để chỉnh sửa độc lập mà không làm ảnh hưởng tới phần khác."
  },
  {
    "chapterId": "ch2",
    "start": 36.09,
    "end": 44.68,
    "text": "Các lớp được hiển thị xếp chồng từ dưới lên trên; thứ tự sắp xếp và độ trong suốt Opacity quyết định bức ảnh cuối cùng."
  },
  {
    "chapterId": "ch2",
    "start": 44.68,
    "end": 54.74,
    "text": "Trong hộp thoại Layers ở Hình 27.2, biểu tượng con mắt cho biết lớp LSC và SK đang hiển thị, còn lớp Org đang bị ẩn."
  },
  {
    "chapterId": "ch3",
    "start": 54.74,
    "end": 63.22,
    "text": "Các công cụ vẽ nằm trong bảng chọn Tools, Paint Tools, gồm ba nhóm: vẽ thêm, tẩy xoá và vẽ bằng vùng chọn."
  },
  {
    "chapterId": "ch3",
    "start": 63.22,
    "end": 71.54,
    "text": "Nhóm vẽ thêm có Paint Brush để vẽ nét, Bucket Fill để tô vùng kín và Gradient để tô màu chuyển sắc mượt mà."
  },
  {
    "chapterId": "ch3",
    "start": 71.54,
    "end": 80.07,
    "text": "Nhóm sao chép gồm Clone sao chép chính xác điểm ảnh nguồn, còn Healing kết hợp hoà trộn vùng nguồn với vùng cần sửa."
  },
  {
    "chapterId": "ch4",
    "start": 80.07,
    "end": 87.55,
    "text": "Trong GIMP, màu nổi là màu của nét cọ, còn màu nền đóng vai trò như màu của tờ giấy vẽ."
  },
  {
    "chapterId": "ch4",
    "start": 87.55,
    "end": 99.51,
    "text": "Ngoài ba kênh R, G, B, kênh Alpha quy định độ trong suốt. Dùng Eraser trên lớp có Alpha sẽ thành trong suốt, còn không có Alpha sẽ hiện màu nền."
  },
  {
    "chapterId": "ch4",
    "start": 99.51,
    "end": 110.91,
    "text": "Với câu hỏi 3 lớp hoa, táo, bàn có độ mờ 100 phần trăm, ta chỉ thấy bông hoa ở Lớp 1 vì lớp trên cùng không có kênh Alpha đã che kín các lớp dưới."
  },
  {
    "chapterId": "ch5",
    "start": 110.91,
    "end": 124.39,
    "text": "Ở Nhiệm vụ 1, để xoá dây điện trên nền trời, ta chọn công cụ Healing với cọ đầu tròn cỡ lớn khoảng 300, giữ phím Ctrl nháy chuột lấy vùng nguồn trời xanh rồi tô lên dây điện."
  },
  {
    "chapterId": "ch5",
    "start": 124.39,
    "end": 132.17,
    "text": "Khi xoá vạch đen nằm sát tán lá cây, ta phải chuyển sang công cụ Clone và giảm cỡ cọ nhỏ xuống khoảng 10."
  },
  {
    "chapterId": "ch5",
    "start": 132.17,
    "end": 140.7,
    "text": "Lý do là Healing sẽ hoà trộn với màu lá cây đậm bên cạnh làm viền bị nhoè và lem màu, còn Clone giữ đường biên sắc nét."
  },
  {
    "chapterId": "ch6",
    "start": 140.7,
    "end": 150.19,
    "text": "Ở Nhiệm vụ 2, trước tiên ta nhân bản lớp gốc thành lớp phong_canh để bảo toàn ảnh gốc, rồi chọn Add Alpha Channel cho lớp này."
  },
  {
    "chapterId": "ch6",
    "start": 150.19,
    "end": 160.76,
    "text": "Tiếp theo dùng công cụ Free Select khoanh vùng bầu trời xám, chọn Edit rồi Clear để biến vùng trời thành lưới trong suốt, và tỉa lại bằng Eraser."
  },
  {
    "chapterId": "ch6",
    "start": 160.76,
    "end": 175.95,
    "text": "Cuối cùng tạo lớp mới bau_troi nằm dưới phong_canh, nhập hai mã màu xanh 4b9dde và c1e6fb, kéo Gradient thẳng đứng từ trên xuống rồi bật lại mắt lớp phong_canh."
  },
  {
    "chapterId": "ch7",
    "start": 175.95,
    "end": 185.4,
    "text": "Ghi nhớ nhanh phần Luyện tập: nếu vẽ bầu trời trước khi cắt lớp trên thì ảnh hiển thị vẫn là ảnh cũ vì lớp trên chưa trong suốt đã che kín."
  },
  {
    "chapterId": "ch7",
    "start": 185.4,
    "end": 196.16,
    "text": "Nếu xoá trực tiếp trên lớp gốc chưa có Alpha khi màu nền là vàng 225, 225, 0 thì vùng trời bị xoá sẽ biến thành màu vàng."
  },
  {
    "chapterId": "ch7",
    "start": 196.16,
    "end": 205.14,
    "text": "Và để sao chép phủ lên vùng ảnh hình chữ nhật bằng Clone, ta nên chọn đầu cọ hình vuông hoặc chữ nhật. Chúc các em thực hành thành công!"
  }
];
})();
