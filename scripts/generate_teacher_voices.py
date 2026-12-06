import asyncio
import sys
from pathlib import Path
import edge_tts

VOICE = "vi-VN-HoaiMyNeural"
OUT_DIR = Path(__file__).resolve().parent.parent / "assets" / "voice"

CLIPS = {
    "welcome": "Chào em! Cô là Dung, sẽ đồng hành cùng em học Bài 27 môn Tin học 11. Hãy bấm vào từng phần hoặc hỏi cô bất kì lúc nào nhé!",

    # 6 Quick FAQs
    "faq_0": "Clone sao chép chính xác từng điểm ảnh vùng nguồn nên giữ viền sắc nét, dùng khi sát lá cây. Healing kết hợp hoà trộn với điểm ảnh xung quanh nên rất mượt trên nền trời rộng hoặc vùng da đều màu.",
    "faq_1": "Ngoài ba kênh R, G, B, kênh Alpha quy định độ trong suốt. Lớp có Alpha giống tấm kính trong, tẩy bằng Eraser sẽ nhìn xuyên xuống lớp dưới; lớp không có Alpha giống tờ giấy đục, tẩy ra màu nền.",
    "faq_2": "Bước 1 Nhiệm vụ 2 chọn Duplicate Layer thành phong cảnh để giữ nguyên ảnh gốc ở lớp dưới cùng, tránh lỡ tay làm hỏng dữ liệu ban đầu.",
    "faq_3": "Khi lớp gốc chưa có Alpha mà dùng Eraser hoặc Edit rồi Clear, vùng xoá sẽ được lấp bằng Màu nền Background, ví dụ màu vàng RGB 225, 225, 0 trong Luyện tập 2!",
    "faq_4": "Với Clone và Healing, em đưa chuột tới vùng mẫu sạch rồi giữ phím Ctrl cộng Nháy chuột, hoặc bấm nút Đặt vùng nguồn trong Phòng Lab trước khi kéo tẩy.",
    "faq_5": "Ba ghi nhớ cốt lõi: Một, thứ tự lớp từ dưới lên trên và Opacity quyết định ảnh cuối; Hai, công cụ vẽ giúp vẽ thêm hoặc bỏ khuyết điểm; Ba, màu nổi cho nét vẽ, màu nền là màu giấy vẽ.",

    # 7 Video Chapter Coach Comments
    "ch1": "Chào em! Ở phần mở đầu này, hãy chú ý vì sao quay phim kĩ xảo cần phông xanh đồng nhất nhé, đó chính là tiền đề để hiểu về tách lớp ảnh Layer.",
    "ch2": "Trong GIMP, em hãy nhớ quy tắc: các lớp hiển thị xếp chồng từ dưới lên trên, còn biểu tượng con mắt quyết định lớp nào được nhìn thấy.",
    "ch3": "Đây là phần trọng tâm về Bảng 27 chấm 1! Hãy phân biệt thật rõ hai công cụ dễ nhầm là Clone và Healing nhé.",
    "ch4": "Hãy nhớ ví von của cô: lớp có kênh Alpha giống tấm kính trong suốt, còn lớp không Alpha giống tờ giấy đục!",
    "ch5": "Ở Nhiệm vụ 1, khi xoá vạch đen sát tán lá cây thông, nếu dùng nhầm Healing thì viền trời sẽ bị lem màu xanh lá đấy!",
    "ch6": "Nhiệm vụ 2 là bài tổng hợp cả Layer, Alpha, Free Select và Gradient! Nhớ đặt lớp bầu trời nằm dưới lớp phong cảnh nhé.",
    "ch7": "Chúng ta đã đi hết 7 chương! Em hãy thử trả lời câu hỏi tổng kết nhanh bên dưới trước khi qua mục Trò chơi ôn tập nhé.",

    # Tab changes
    "tab_theory": "Ở mục Lý thuyết, em nhớ kéo thử thanh Opacity ở Hình 27 chấm 2 và tẩy thử trên Hình 27 chấm 4 để thấy ngay kênh Alpha nhé!",
    "tab_practice": "Chào mừng em tới Phòng Lab GIMP! Hãy làm lần lượt theo danh sách nhiệm vụ ở góc phải nhé.",
    "tab_games": "Cùng thử sức với 5 trò chơi ôn tập! Nếu quên công cụ nào, bấm vào nút hỏi cô ngay bên dưới nhé.",

    # Theory sections
    "sec_goals": "Hãy ghi lại mục tiêu hoặc ý kiến khởi động để bắt đầu bài học thật hứng khởi nhé!",
    "sec_layers": "Mục 1: Nhớ quy tắc thứ tự lớp xếp chồng từ dưới lên trên và biểu tượng con mắt bật tắt lớp.",
    "sec_tools": "Mục 2: Chú ý 3 nhóm công cụ vẽ trong Paint Tools và sự khác nhau giữa Clone với Healing!",
    "sec_color": "Mục 3: Kênh Alpha giúp điểm tẩy thành trong suốt; không có Alpha thì điểm tẩy hiện màu nền.",
    "sec_practice_guide": "Mục 4: Em có thể bấm nút chuyển thẳng sang Phòng Thực hành để làm thử Nhiệm vụ 1 và 2 ngay!",
    "sec_exercises": "Tuyệt lắm! Đọc xong Luyện tập và Vận dụng thì mình sang Tab 2 và Tab 3 thực hành nhé.",

    # Practice scenarios & events
    "prac_layers": "Thử nghiệm 3 lớp: Em hãy tắt con mắt Lớp 1 Bông hoa hoặc thêm Alpha rồi tẩy để kiểm chứng câu hỏi trang 130 nhé!",
    "prac_tools": "Thử nghiệm 6 công cụ: Hãy trải nghiệm đủ Paint Brush, Bucket Fill, Gradient, Eraser, Clone và Healing trên tranh mẫu.",
    "prac_nv1": "Nhiệm vụ 1: Bấm Đặt vùng nguồn hoặc giữ Ctrl cộng nháy chuột lên trời xanh, dùng Healing tẩy dây điện, rồi giảm cọ nhỏ và đổi sang Clone tẩy vạch đen sát lá!",
    "prac_nv2": "Nhiệm vụ 2: Bước 1 bấm Duplicate thành phong cảnh, thêm Alpha, dùng Free Select khoanh trời, chọn Edit rồi Clear, rồi tạo lớp bầu trời bên dưới!",
    "prac_portrait": "Bài tập Vận dụng: Lấy vùng da sạch làm nguồn rồi so sánh dùng Healing trên má với Clone ở sát chân tóc nhé!",
    "prac_need_source": "Khoan đã! Trước khi vẽ bằng Clone hoặc Healing, em cần giữ Ctrl cộng nháy chuột hoặc bấm Đặt vùng nguồn vào vùng ảnh sạch đã nhé!",
    "prac_milestone": "Hoan hô! Em đã hoàn thành xong kịch bản thực hành này rồi đấy!",

    # Games
    "game_quiz": "Trắc nghiệm 12 câu tình huống: đọc kĩ từng ngữ cảnh trong sách giáo khoa để chọn đáp án chuẩn xác nhé!",
    "game_memory": "Lật hình trí nhớ: lật ít lượt nhất để giành 3 sao nào!",
    "game_crossword": "Ô chữ Tin học: các từ tiếng Anh không dấu, chú ý cột vàng dọc ghép thành từ khoá 8 chữ cái!",
    "game_matching": "Nối ô ghép cặp: có 2 vòng nối công cụ và tình huống thực tế đấy!",
    "game_arcade": "Xưởng phục chế 60 giây: phản xạ thật nhanh để tích chuỗi Combo nhân đôi, nhân ba nhé!",
    "game_done": "Xuất sắc quá! Em vừa hoàn thành thêm một thử thách ôn tập Bài 27 rồi!"
}


async def gen_all():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    ok_count = 0
    failed = []
    for key, text in CLIPS.items():
        out_path = OUT_DIR / f"{key}.mp3"
        if out_path.exists() and out_path.stat().st_size > 500:
            ok_count += 1
            print(f"CACHED {key}.mp3 ({out_path.stat().st_size}B)", flush=True)
            continue
        success = False
        for attempt in range(8):
            try:
                comm = edge_tts.Communicate(text, VOICE, rate="+4%")
                await comm.save(str(out_path))
                if out_path.exists() and out_path.stat().st_size > 500:
                    success = True
                    ok_count += 1
                    print(f"OK {key}.mp3 ({out_path.stat().st_size}B)", flush=True)
                    break
            except Exception as exc:
                wait_s = min(8.0, 1.5 * (attempt + 1))
                print(f"Retry {attempt + 1}/8 for {key}: {exc}", flush=True)
                await asyncio.sleep(wait_s)
        if not success:
            failed.append(key)
            print(f"FAILED {key}", file=sys.stderr, flush=True)
        await asyncio.sleep(0.8)

    print(f"EDGE_FEMALE_OK={ok_count}/{len(CLIPS)} FAILED={len(failed)}", flush=True)
    if failed:
        print("FAILED_KEYS:", ",".join(failed), file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(gen_all())
