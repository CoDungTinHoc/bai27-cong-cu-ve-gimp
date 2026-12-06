import asyncio
import json
import math
import os
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import edge_tts
from gtts import gTTS
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR = Path(__file__).resolve().parent.parent
OUT_VIDEO = ROOT_DIR / "assets" / "video_bai_27.mp4"
OUT_CHAPTERS_JS = ROOT_DIR / "js" / "video-chapters.js"

WIDTH = 1280
HEIGHT = 720
FPS = 20
VOICE = "vi-VN-HoaiMyNeural"

FONT_BOLD = "C:/Windows/Fonts/segoeuib.ttf"
FONT_REG = "C:/Windows/Fonts/segoeui.ttf"
FONT_MONO = "C:/Windows/Fonts/consola.ttf"

CHAPTERS = [
    {
        "id": "ch1",
        "title": "1. Giới thiệu & Mục tiêu Bài 27",
        "summary": "Mục tiêu bài học, câu hỏi khởi động và ý nghĩa của phông nền xanh (Hoạt động 1).",
        "segments": [
            "Chào mừng các em đến với bài giảng Tin học 11 cùng cô Dung, Bài 27: Công cụ vẽ và một số ứng dụng trong phần mềm GIMP.",
            "Sau bài học này, các em sẽ hiểu khái niệm lớp ảnh, biết dùng các công cụ vẽ cơ bản và thực hiện được các thao tác tẩy xoá, phục chế ảnh.",
            "Trong quay phim kĩ xảo ở Hoạt động 1, phông nền xanh đồng nhất giúp dễ dàng tách bỏ nền để ghép nhân vật sang một bối cảnh khác."
        ]
    },
    {
        "id": "ch2",
        "title": "2. Giới thiệu về lớp ảnh (Layer)",
        "summary": "Khái niệm lớp ảnh, thứ tự xếp chồng từ dưới lên, Opacity và hộp thoại Layers (Hình 27.2).",
        "segments": [
            "Lớp ảnh hay Layer giúp chứa riêng từng đối tượng của bức ảnh để chỉnh sửa độc lập mà không làm ảnh hưởng tới phần khác.",
            "Các lớp được hiển thị xếp chồng từ dưới lên trên; thứ tự sắp xếp và độ trong suốt Opacity quyết định bức ảnh cuối cùng.",
            "Trong hộp thoại Layers ở Hình 27.2, biểu tượng con mắt cho biết lớp LSC và SK đang hiển thị, còn lớp Org đang bị ẩn."
        ]
    },
    {
        "id": "ch3",
        "title": "3. Các công cụ vẽ trong GIMP",
        "summary": "Tools → Paint Tools, 3 nhóm công cụ vẽ, Bảng 27.1 và phân biệt Clone với Healing.",
        "segments": [
            "Các công cụ vẽ nằm trong bảng chọn Tools, Paint Tools, gồm ba nhóm: vẽ thêm, tẩy xoá và vẽ bằng vùng chọn.",
            "Nhóm vẽ thêm có Paint Brush để vẽ nét, Bucket Fill để tô vùng kín và Gradient để tô màu chuyển sắc mượt mà.",
            "Nhóm sao chép gồm Clone sao chép chính xác điểm ảnh nguồn, còn Healing kết hợp hoà trộn vùng nguồn với vùng cần sửa."
        ]
    },
    {
        "id": "ch4",
        "title": "4. Thiết lập màu sắc & Kênh Alpha",
        "summary": "Màu nổi (Foreground), màu nền (Background), kênh Alpha và bài toán 3 lớp.",
        "segments": [
            "Trong GIMP, màu nổi là màu của nét cọ, còn màu nền đóng vai trò như màu của tờ giấy vẽ.",
            "Ngoài ba kênh R, G, B, kênh Alpha quy định độ trong suốt. Dùng Eraser trên lớp có Alpha sẽ thành trong suốt, còn không có Alpha sẽ hiện màu nền.",
            "Với câu hỏi 3 lớp hoa, táo, bàn có độ mờ 100 phần trăm, ta chỉ thấy bông hoa ở Lớp 1 vì lớp trên cùng không có kênh Alpha đã che kín các lớp dưới."
        ]
    },
    {
        "id": "ch5",
        "title": "5. Thực hành NV1: Xoá dây điện & Vạch đen",
        "summary": "Healing cọ lớn xoá dây điện; Clone cọ nhỏ (10) xoá vạch đen sát lá cây tránh lem màu.",
        "segments": [
            "Ở Nhiệm vụ 1, để xoá dây điện trên nền trời, ta chọn công cụ Healing với cọ đầu tròn cỡ lớn khoảng 300, giữ phím Ctrl nháy chuột lấy vùng nguồn trời xanh rồi tô lên dây điện.",
            "Khi xoá vạch đen nằm sát tán lá cây, ta phải chuyển sang công cụ Clone và giảm cỡ cọ nhỏ xuống khoảng 10.",
            "Lý do là Healing sẽ hoà trộn với màu lá cây đậm bên cạnh làm viền bị nhoè và lem màu, còn Clone giữ đường biên sắc nét."
        ]
    },
    {
        "id": "ch6",
        "title": "6. Thực hành NV2: Thay nền trời cánh đồng hoa",
        "summary": "9 bước chuẩn SGK: Duplicate phong_canh, Add Alpha, Free Select, Edit→Clear, bau_troi, #4b9dde → #c1e6fb.",
        "segments": [
            "Ở Nhiệm vụ 2, trước tiên ta nhân bản lớp gốc thành lớp phong_canh để bảo toàn ảnh gốc, rồi chọn Add Alpha Channel cho lớp này.",
            "Tiếp theo dùng công cụ Free Select khoanh vùng bầu trời xám, chọn Edit rồi Clear để biến vùng trời thành lưới trong suốt, và tỉa lại bằng Eraser.",
            "Cuối cùng tạo lớp mới bau_troi nằm dưới phong_canh, nhập hai mã màu xanh 4b9dde và c1e6fb, kéo Gradient thẳng đứng từ trên xuống rồi bật lại mắt lớp phong_canh."
        ]
    },
    {
        "id": "ch7",
        "title": "7. Tổng kết & Luyện tập nhanh",
        "summary": "Giải nhanh Luyện tập 1, 2, 3 và gợi ý bài tập Vận dụng phục chế chân dung.",
        "segments": [
            "Ghi nhớ nhanh phần Luyện tập: nếu vẽ bầu trời trước khi cắt lớp trên thì ảnh hiển thị vẫn là ảnh cũ vì lớp trên chưa trong suốt đã che kín.",
            "Nếu xoá trực tiếp trên lớp gốc chưa có Alpha khi màu nền là vàng 225, 225, 0 thì vùng trời bị xoá sẽ biến thành màu vàng.",
            "Và để sao chép phủ lên vùng ảnh hình chữ nhật bằng Clone, ta nên chọn đầu cọ hình vuông hoặc chữ nhật. Chúc các em thực hành thành công!"
        ]
    }
]


def fnt(path, size):
    return ImageFont.truetype(path, size)


FONT_TITLE = fnt(FONT_BOLD, 34)
FONT_SUBTITLE_HDR = fnt(FONT_REG, 20)
FONT_H2 = fnt(FONT_BOLD, 28)
FONT_BODY = fnt(FONT_REG, 22)
FONT_BODY_B = fnt(FONT_BOLD, 22)
FONT_SMALL = fnt(FONT_REG, 18)
FONT_CODE = fnt(FONT_MONO, 20)
FONT_CAP = fnt(FONT_BOLD, 24)


def wrap_text(draw, text, font, max_width):
    words = text.split()
    lines = []
    cur = []
    for w in words:
        trial = " ".join(cur + [w])
        bbox = draw.textbbox((0, 0), trial, font=font)
        if bbox[2] - bbox[0] <= max_width or not cur:
            cur.append(w)
        else:
            lines.append(" ".join(cur))
            cur = [w]
    if cur:
        lines.append(" ".join(cur))
    return lines


def draw_base_frame(chapter_idx, chapter_title, total_progress, sub_text):
    img = Image.new("RGB", (WIDTH, HEIGHT), (20, 27, 32))
    draw = ImageDraw.Draw(img)

    # Top bar
    draw.rectangle([0, 0, WIDTH, 78], fill=(11, 122, 117))
    draw.rounded_rectangle([24, 17, 132, 61], radius=8, fill=(217, 119, 6))
    draw.text((40, 26), "BÀI 27", font=fnt(FONT_BOLD, 22), fill=(255, 255, 255))
    draw.text((152, 16), chapter_title, font=fnt(FONT_BOLD, 26), fill=(255, 255, 255))
    draw.text((152, 47), "Tin học 11 • Cô Dung • Công cụ vẽ và một số ứng dụng trong GIMP", font=fnt(FONT_REG, 16), fill=(218, 244, 242))

    # Chapter indicator pills on top-right
    for i in range(len(CHAPTERS)):
        px = WIDTH - 210 + i * 26
        col = (254, 243, 199) if i == chapter_idx else (8, 88, 84)
        draw.ellipse([px, 31, px + 16, 47], fill=col)

    # Main content card background
    draw.rounded_rectangle([32, 98, WIDTH - 32, HEIGHT - 122], radius=16, fill=(246, 248, 249))

    # Bottom subtitle bar
    draw.rectangle([0, HEIGHT - 106, WIDTH, HEIGHT], fill=(15, 21, 26))
    # Overall progress line
    draw.rectangle([0, HEIGHT - 106, WIDTH, HEIGHT - 100], fill=(42, 54, 64))
    draw.rectangle([0, HEIGHT - 106, int(WIDTH * total_progress), HEIGHT - 100], fill=(20, 184, 166))

    sub_lines = wrap_text(draw, sub_text, FONT_CAP, WIDTH - 100)
    y_sub = HEIGHT - 92 if len(sub_lines) >= 2 else HEIGHT - 74
    for line in sub_lines[:2]:
        bbox = draw.textbbox((0, 0), line, font=FONT_CAP)
        lw = bbox[2] - bbox[0]
        draw.text(((WIDTH - lw) // 2, y_sub), line, font=FONT_CAP, fill=(248, 250, 252))
        y_sub += 36

    return img, draw


def draw_checkerboard_rect(draw, x0, y0, x1, y1, cell=14):
    for y in range(y0, y1, cell):
        for x in range(x0, x1, cell):
            c = (218, 226, 232) if ((x // cell + y // cell) % 2 == 0) else (182, 194, 204)
            draw.rectangle([x, y, min(x + cell, x1), min(y + cell, y1)], fill=c)


def render_chapter_visual(img, draw, ch_idx, p):
    # p in [0.0, 1.0] within chapter
    if ch_idx == 0:
        # Left: 3 goals; Right: Green screen studio animation
        draw.text((64, 124), "Mục tiêu bài học & Hoạt động 1: Nền xanh", font=FONT_H2, fill=(7, 89, 85))
        goals = [
            "1. Hiểu khái niệm lớp ảnh (Layer) và thứ tự lớp",
            "2. Sử dụng 6 công cụ vẽ trong Paint Tools",
            "3. Ứng dụng tẩy xoá chi tiết & thay nền trời"
        ]
        for idx, g in enumerate(goals):
            alpha_on = p >= idx * 0.16
            fill_bg = (230, 244, 243) if alpha_on else (238, 242, 246)
            border = (11, 122, 117) if alpha_on else (203, 213, 225)
            y = 185 + idx * 96
            draw.rounded_rectangle([64, y, 640, y + 76], radius=12, fill=fill_bg, outline=border, width=2)
            draw.text((84, y + 23), g, font=FONT_BODY_B, fill=(16, 32, 39))

        # Right: green screen -> replaced scenic backdrop
        gx0, gy0, gx1, gy1 = 685, 175, 1205, 520
        split = min(1.0, max(0.0, (p - 0.45) * 2.2))
        if split < 0.5:
            draw.rounded_rectangle([gx0, gy0, gx1, gy1], radius=14, fill=(22, 163, 74))
            draw.text((gx0 + 22, gy0 + 18), "Phông nền xanh (Chroma Key)", font=FONT_BODY_B, fill=(255, 255, 255))
        else:
            draw.rounded_rectangle([gx0, gy0, gx1, gy1], radius=14, fill=(56, 189, 248))
            draw.rectangle([gx0, gy0 + 220, gx1, gy1], fill=(34, 197, 94))
            draw.text((gx0 + 22, gy0 + 18), "Ghép lên lớp bối cảnh mới!", font=FONT_BODY_B, fill=(15, 23, 42))
        # Cute bear subject in front
        cx, cy = 945, 360
        draw.ellipse([cx - 65, cy - 60, cx + 65, cy + 75], fill=(245, 158, 11))
        draw.ellipse([cx - 50, cy - 115, cx + 50, cy - 20], fill=(245, 158, 11))
        draw.ellipse([cx - 56, cy - 125, cx - 26, cy - 95], fill=(217, 119, 6))
        draw.ellipse([cx + 26, cy - 125, cx + 56, cy - 95], fill=(217, 119, 6))
        draw.ellipse([cx - 18, cy - 82, cx - 8, cy - 72], fill=(15, 23, 42))
        draw.ellipse([cx + 8, cy - 82, cx + 18, cy - 72], fill=(15, 23, 42))

    elif ch_idx == 1:
        draw.text((64, 124), "1. Lớp ảnh (Layer) & Hộp thoại Layers (Hình 27.2)", font=FONT_H2, fill=(7, 89, 85))
        # Left: Dark GIMP Layers panel
        draw.rounded_rectangle([64, 182, 570, 540], radius=14, fill=(44, 52, 59), outline=(71, 85, 105), width=2)
        draw.text((88, 200), "Layers (Thứ tự hiển thị: Dưới → Trên)", font=FONT_BODY_B, fill=(237, 242, 244))
        opacity_pct = int(100 - 30 * max(0.0, math.sin(p * math.pi)))
        draw.text((88, 238), f"Opacity: {opacity_pct}%", font=FONT_SMALL, fill=(157, 176, 186))
        draw.rounded_rectangle([220, 244, 540, 258], radius=6, fill=(27, 33, 38))
        draw.rounded_rectangle([220, 244, 220 + int(3.2 * opacity_pct), 258], radius=6, fill=(20, 184, 166))

        rows = [
            ("LSC (Trên cùng)", True, False),
            ("SK (Đang chọn)", True, True),
            ("Org (Ảnh gốc)", False, False)
        ]
        for i, (nm, vis, sel) in enumerate(rows):
            ry = 285 + i * 76
            bg = (23, 73, 79) if sel else (35, 42, 48)
            bd = (38, 184, 176) if sel else (68, 82, 94)
            draw.rounded_rectangle([88, ry, 544, ry + 60], radius=10, fill=bg, outline=bd, width=2)
            eye_col = (134, 239, 172) if vis else (100, 116, 139)
            draw.rounded_rectangle([102, ry + 14, 152, ry + 46], radius=6, fill=(27, 33, 38), outline=eye_col, width=2)
            draw.text((112, ry + 18), "HIỆN" if vis else "ẨN", font=fnt(FONT_BOLD, 14), fill=eye_col)
            draw.text((170, ry + 16), nm, font=FONT_BODY_B, fill=(255, 255, 255))

        # Right: Animated 3D isometric stacked layers
        draw.text((630, 182), "Minh hoạ xếp chồng từ dưới lên:", font=FONT_BODY_B, fill=(16, 32, 39))
        spread = 1.0 - min(1.0, max(0.0, (p - 0.5) * 1.6)) * 0.45
        cards = [
            (390, (148, 163, 184), "Org (Đang ẩn - không hiển thị)"),
            (390 - int(95 * spread), (11, 122, 117), "SK (Lớp giữa - đang chỉnh sửa)"),
            (390 - int(190 * spread), (217, 119, 6), "LSC (Lớp trên cùng)")
        ]
        for cy, col, label in cards:
            draw.rounded_rectangle([650, cy, 1180, cy + 88], radius=12, fill=col, outline=(255, 255, 255), width=2)
            draw.text((675, cy + 28), label, font=FONT_BODY_B, fill=(255, 255, 255))

    elif ch_idx == 2:
        draw.text((64, 124), "2. Các công cụ vẽ trong GIMP (Tools → Paint Tools)", font=FONT_H2, fill=(7, 89, 85))
        tools = [
            ("Paint Brush", "Vẽ thêm nét (chọn cọ ở Brushes)", "Vẽ thêm"),
            ("Bucket Fill", "Tô màu vùng chọn (mặc định màu nổi)", "Vẽ thêm"),
            ("Gradient", "Tô màu chuyển sắc (FG → BG)", "Vẽ thêm"),
            ("Eraser", "Xoá điểm ảnh (trong suốt / màu nền)", "Tẩy xoá"),
            ("Clone", "Sao chép chính xác vùng nguồn", "Vùng chọn"),
            ("Healing", "Sao chép kết hợp hoà trộn vùng sửa", "Vùng chọn")
        ]
        active_idx = int(p * 6) % 6
        for i, (name, desc, grp) in enumerate(tools):
            col_i = i % 2
            row_i = i // 2
            x0 = 64 + col_i * 585
            y0 = 185 + row_i * 118
            hi = (i == active_idx)
            bg = (230, 244, 243) if hi else (255, 255, 255)
            bd = (11, 122, 117) if hi else (203, 213, 225)
            draw.rounded_rectangle([x0, y0, x0 + 555, y0 + 98], radius=12, fill=bg, outline=bd, width=3 if hi else 1)
            draw.rounded_rectangle([x0 + 18, y0 + 16, x0 + 130, y0 + 46], radius=6, fill=(217, 119, 6) if hi else (11, 122, 117))
            draw.text((x0 + 28, y0 + 20), grp, font=fnt(FONT_BOLD, 15), fill=(255, 255, 255))
            draw.text((x0 + 148, y0 + 16), name, font=FONT_BODY_B, fill=(7, 89, 85))
            draw.text((x0 + 18, y0 + 56), desc, font=FONT_SMALL, fill=(51, 65, 85))

    elif ch_idx == 3:
        draw.text((64, 124), "3. Thiết lập màu sắc & Kênh Alpha (Hình 27.4)", font=FONT_H2, fill=(7, 89, 85))
        # Left: Alpha vs No-Alpha Eraser comparison
        wipe = min(1.0, max(0.0, p * 1.4))
        # Box 1: Has Alpha
        draw.text((64, 180), "Lớp CÓ kênh Alpha → Xoá thành trong suốt", font=FONT_BODY_B, fill=(7, 89, 85))
        draw.rounded_rectangle([64, 215, 610, 355], radius=10, fill=(236, 72, 153))
        draw_checkerboard_rect(draw, 84, 235, 84 + int(480 * wipe), 335, 14)

        # Box 2: No Alpha
        draw.text((64, 380), "Lớp KHÔNG kênh Alpha → Xoá thành màu nền", font=FONT_BODY_B, fill=(146, 64, 14))
        draw.rounded_rectangle([64, 412, 610, 550], radius=10, fill=(236, 72, 153))
        draw.rectangle([84, 432, 84 + int(480 * wipe), 530], fill=(37, 99, 235))

        # Right: 3-layer puzzle (Hoa / Tao / Ban)
        draw.rounded_rectangle([655, 180, 1210, 550], radius=14, fill=(255, 255, 255), outline=(203, 213, 225), width=2)
        draw.text((680, 200), "Bài toán 3 lớp (Trang 130):", font=FONT_BODY_B, fill=(7, 89, 85))
        layers_info = [
            ("Lớp 1: Bông hoa (Không Alpha, 100%)", (236, 72, 153), "CHE KÍN"),
            ("Lớp 2: Quả táo (Có Alpha, 100%)", (220, 38, 38), "BỊ CHE"),
            ("Lớp 3: Chiếc bàn (Không Alpha, 100%)", (146, 64, 14), "BỊ CHE")
        ]
        for idx, (lbl, col, tag) in enumerate(layers_info):
            ly = 250 + idx * 72
            draw.rounded_rectangle([680, ly, 1185, ly + 56], radius=8, fill=(241, 245, 249), outline=col, width=2)
            draw.text((696, ly + 15), lbl, font=FONT_SMALL, fill=(15, 23, 42))
            draw.text((1085, ly + 15), tag, font=fnt(FONT_BOLD, 16), fill=col)
        draw.text((680, 486), "→ Kết quả: Chỉ nhìn thấy BÔNG HOA ở Lớp 1!", font=FONT_BODY_B, fill=(11, 122, 117))

    elif ch_idx == 4:
        draw.text((64, 124), "4. Thực hành NV1: Xoá dây điện & Vạch đen (Hình 27.5–27.7)", font=FONT_H2, fill=(7, 89, 85))
        # Left canvas simulation
        sx0, sy0, sx1, sy1 = 64, 180, 740, 550
        draw.rounded_rectangle([sx0, sy0, sx1, sy1], radius=12, fill=(78, 162, 226))
        # Pine tree on right
        draw.polygon([(590, 205), (500, 380), (680, 380)], fill=(24, 74, 44))
        draw.polygon([(590, 275), (470, 495), (710, 495)], fill=(20, 62, 36))

        # Power lines being erased by Healing in first half
        wire_erase_x = sx0 + int((520 - sx0) * min(1.0, p * 2.1))
        draw.line([(wire_erase_x, 230), (540, 215)], fill=(25, 30, 35), width=4)
        draw.line([(wire_erase_x, 265), (520, 250)], fill=(25, 30, 35), width=4)
        if p < 0.55:
            draw.ellipse([wire_erase_x - 24, 222, wire_erase_x + 24, 270], outline=(254, 243, 199), width=3)

        # Black bar near pine leaves erased by Clone in second half
        bar_erase = max(0.0, (p - 0.5) * 2.0)
        bx_start = 370 + int(145 * min(1.0, bar_erase))
        if bx_start < 515:
            draw.rectangle([bx_start, 342, 515, 356], fill=(15, 20, 25))
        if p >= 0.5:
            draw.ellipse([bx_start - 10, 336, bx_start + 10, 358], outline=(250, 204, 21), width=3)

        # Right explanation cards
        draw.rounded_rectangle([770, 180, 1215, 345], radius=12, fill=(230, 244, 243), outline=(11, 122, 117), width=2)
        draw.text((792, 198), "Xoá dây điện → Dùng Healing", font=FONT_BODY_B, fill=(7, 89, 85))
        draw.text((792, 236), "• Cọ đầu tròn, kích thước lớn (~300)", font=FONT_SMALL, fill=(15, 23, 42))
        draw.text((792, 268), "• Giữ Ctrl + Click trời xanh lấy nguồn", font=FONT_SMALL, fill=(15, 23, 42))
        draw.text((792, 300), "• Hoà trộn mịn trên nền trời rộng", font=FONT_SMALL, fill=(15, 23, 42))

        draw.rounded_rectangle([770, 368, 1215, 550], radius=12, fill=(254, 243, 199), outline=(217, 119, 6), width=2)
        draw.text((792, 386), "Xoá vạch đen sát lá → Dùng Clone", font=FONT_BODY_B, fill=(146, 64, 14))
        draw.text((792, 424), "• Giảm kích thước cọ nhỏ (~10)", font=FONT_SMALL, fill=(15, 23, 42))
        draw.text((792, 456), "• Tránh Healing gây nhoè/lem màu lá", font=FONT_SMALL, fill=(15, 23, 42))
        draw.text((792, 488), "• Sao chép chính xác, giữ viền sắc nét", font=FONT_SMALL, fill=(15, 23, 42))

    elif ch_idx == 5:
        draw.text((64, 124), "5. Thực hành NV2: Thay nền trời cánh đồng hoa (9 bước)", font=FONT_H2, fill=(7, 89, 85))
        # Left animated meadow canvas
        mx0, my0, mx1, my1 = 64, 180, 740, 550
        if p < 0.34:
            # Step 1: Grey sky
            draw.rectangle([mx0, my0, mx1, 355], fill=(165, 174, 184))
            badge_txt = "Bước 1–2: Duplicate phong_canh + Add Alpha"
        elif p < 0.67:
            # Step 2: Transparent checkerboard sky
            draw_checkerboard_rect(draw, mx0, my0, mx1, 355, 16)
            badge_txt = "Bước 3–4: Free Select + Edit → Clear"
        else:
            # Step 3: Blue gradient sky (#4b9dde -> #c1e6fb)
            for row_y in range(my0, 355):
                t = (row_y - my0) / (355 - my0)
                r = int(0x4b + (0xc1 - 0x4b) * t)
                g = int(0x9d + (0xe6 - 0x9d) * t)
                b = int(0xde + (0xfb - 0xde) * t)
                draw.line([(mx0, row_y), (mx1, row_y)], fill=(r, g, b))
            badge_txt = "Bước 5–9: bau_troi Gradient #4b9dde → #c1e6fb"

        # Distant trees & flower meadow
        draw.rectangle([mx0, 338, mx1, 365], fill=(55, 92, 62))
        draw.rectangle([mx0, 365, mx1, my1], fill=(42, 98, 44))
        for i in range(42):
            fx = mx0 + 18 + (i * 47) % (mx1 - mx0 - 36)
            fy = 382 + (i * 29) % 150
            draw.ellipse([fx - 9, fy - 9, fx + 9, fy + 9], fill=(219, 39, 119) if i % 2 == 0 else (192, 38, 211))

        draw.rounded_rectangle([mx0 + 16, my0 + 16, mx0 + 520, my0 + 56], radius=8, fill=(15, 23, 42))
        draw.text((mx0 + 28, my0 + 24), badge_txt, font=FONT_SMALL, fill=(254, 243, 199))

        # Right: 3-layer stack diagram for NV2
        draw.text((770, 180), "Thứ tự 3 lớp chuẩn NV2:", font=FONT_BODY_B, fill=(7, 89, 85))
        nv2_layers = [
            ("1. phong_canh (Có Alpha, đã cắt trời)", (11, 122, 117)),
            ("2. bau_troi (Gradient #4b9dde → #c1e6fb)", (75, 157, 222)),
            ("3. anh_goc (Giữ nguyên dự phòng)", (100, 116, 139))
        ]
        for idx, (nm, col) in enumerate(nv2_layers):
            ly = 228 + idx * 82
            draw.rounded_rectangle([770, ly, 1215, ly + 64], radius=10, fill=col)
            draw.text((790, ly + 20), nm, font=FONT_SMALL, fill=(255, 255, 255))

        draw.rounded_rectangle([770, 482, 1215, 550], radius=10, fill=(230, 244, 243), outline=(11, 122, 117), width=2)
        draw.text((790, 502), "Mã màu HTML: 4b9dde  &  c1e6fb", font=FONT_CODE, fill=(7, 89, 85))

    else:
        draw.text((64, 124), "Tổng kết & Giải nhanh Luyện tập (Trang 132)", font=FONT_H2, fill=(7, 89, 85))
        items = [
            ("Luyện tập 1", "Vẽ nền trời trước khi tách lớp trên → Ảnh vẫn bị lớp trên che kín, giữ nguyên ảnh cũ."),
            ("Luyện tập 2", "Xoá trực tiếp lớp gốc không Alpha (BG vàng 225,225,0) → Vùng trời biến thành màu vàng."),
            ("Luyện tập 3", "Dùng Clone trên vùng hình chữ nhật → Chọn đầu cọ hình vuông hoặc hình chữ nhật."),
            ("Vận dụng", "Phục chế chân dung: dùng Healing cho vùng da đều màu, Clone khi sát ranh giới sắc nét.")
        ]
        for idx, (tag, txt) in enumerate(items):
            y0 = 182 + idx * 94
            active = int(p * 4) == idx
            draw.rounded_rectangle([64, y0, WIDTH - 64, y0 + 78], radius=12,
                                   fill=(230, 244, 243) if active else (255, 255, 255),
                                   outline=(11, 122, 117) if active else (203, 213, 225), width=2)
            draw.rounded_rectangle([82, y0 + 20, 225, y0 + 56], radius=8, fill=(217, 119, 6) if active else (11, 122, 117))
            draw.text((96, y0 + 26), tag, font=fnt(FONT_BOLD, 18), fill=(255, 255, 255))
            draw.text((246, y0 + 26), txt, font=FONT_SMALL, fill=(15, 23, 42))


async def synthesize_segments(tmp_dir: Path, ffmpeg_exe: str):
    seg_records = []
    edge_ok_count = 0
    fallback_count = 0
    for ch_idx, ch in enumerate(CHAPTERS):
        for s_idx, text in enumerate(ch["segments"]):
            mp3_path = tmp_dir / f"seg_{ch_idx}_{s_idx}.mp3"
            wav_path = tmp_dir / f"seg_{ch_idx}_{s_idx}.wav"
            ok = False
            for attempt in range(6):
                try:
                    communicate = edge_tts.Communicate(text, VOICE, rate="+4%")
                    await communicate.save(str(mp3_path))
                    if mp3_path.exists() and mp3_path.stat().st_size > 500:
                        ok = True
                        break
                except Exception as exc:
                    wait_s = min(10.0, 2.0 * (attempt + 1))
                    print(f"edge_tts retry {attempt + 1}/6 for {ch['id']} seg {s_idx}: {exc}", flush=True)
                    await asyncio.sleep(wait_s)
            if ok:
                edge_ok_count += 1
                subprocess.run(
                    [ffmpeg_exe, "-y", "-i", str(mp3_path), "-ar", "44100", "-ac", "1", str(wav_path)],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    check=True
                )
            else:
                fallback_count += 1
                print(f"Fallback female-pitched gTTS for {ch['id']} seg {s_idx}", flush=True)
                gTTS(text, lang="vi").save(str(mp3_path))
                subprocess.run(
                    [
                        ffmpeg_exe, "-y", "-i", str(mp3_path),
                        "-filter:a", "asetrate=44100*1.12,aresample=44100,atempo=0.96",
                        "-ar", "44100", "-ac", "1", str(wav_path)
                    ],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    check=True
                )
            with wave.open(str(wav_path), "rb") as wf:
                dur = wf.getnframes() / float(wf.getframerate())
            seg_records.append({
                "ch_idx": ch_idx,
                "s_idx": s_idx,
                "text": text,
                "wav": wav_path,
                "duration": dur
            })
            print(f"Synthesized {ch['id']} seg {s_idx}: {dur:.2f}s", flush=True)
            await asyncio.sleep(1.5)
    print(f"VOICE_SUMMARY: EDGE_FEMALE_OK={edge_ok_count}/21 FALLBACK={fallback_count}/21", flush=True)
    return seg_records


def concat_wavs(seg_records, out_wav: Path):
    with wave.open(str(out_wav), "wb") as out_wf:
        out_wf.setnchannels(1)
        out_wf.setsampwidth(2)
        out_wf.setframerate(44100)
        for rec in seg_records:
            with wave.open(str(rec["wav"]), "rb") as in_wf:
                out_wf.writeframes(in_wf.readframes(in_wf.getnframes()))


def main():
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        seg_records = asyncio.run(synthesize_segments(tmp_dir, ffmpeg_exe))
        combined_wav = tmp_dir / "lecture_audio.wav"
        concat_wavs(seg_records, combined_wav)

        # Compute exact timestamps for chapters and subtitles
        t_cursor = 0.0
        subtitles_js = []
        chapter_ranges = [{"start": None, "end": 0.0} for _ in CHAPTERS]
        for rec in seg_records:
            start = t_cursor
            end = t_cursor + rec["duration"]
            t_cursor = end
            ci = rec["ch_idx"]
            if chapter_ranges[ci]["start"] is None:
                chapter_ranges[ci]["start"] = start
            chapter_ranges[ci]["end"] = end
            subtitles_js.append({
                "chapterId": CHAPTERS[ci]["id"],
                "start": round(start, 2),
                "end": round(end, 2),
                "text": rec["text"]
            })

        total_duration = t_cursor
        total_frames = int(math.ceil(total_duration * FPS))
        print(f"Total audio duration: {total_duration:.2f}s ({total_frames} frames @ {FPS}fps)", flush=True)

        chapters_js = []
        for idx, ch in enumerate(CHAPTERS):
            chapters_js.append({
                "id": ch["id"],
                "title": ch["title"],
                "summary": ch["summary"],
                "start": round(chapter_ranges[idx]["start"] or 0.0, 2),
                "end": round(chapter_ranges[idx]["end"], 2)
            })

        js_content = (
            "(function () {\n"
            "  'use strict';\n"
            "  window.Bai27 = window.Bai27 || {};\n"
            f"  window.Bai27.VIDEO_DURATION = {round(total_duration, 2)};\n"
            f"  window.Bai27.VIDEO_CHAPTERS = {json.dumps(chapters_js, ensure_ascii=False, indent=2)};\n"
            f"  window.Bai27.VIDEO_SUBTITLES = {json.dumps(subtitles_js, ensure_ascii=False, indent=2)};\n"
            "})();\n"
        )
        OUT_CHAPTERS_JS.write_text(js_content, encoding="utf-8")
        print(f"Wrote {OUT_CHAPTERS_JS}", flush=True)

        # Stream frames to ffmpeg
        cmd = [
            ffmpeg_exe, "-y",
            "-f", "rawvideo",
            "-vcodec", "rawvideo",
            "-pix_fmt", "rgb24",
            "-s", f"{WIDTH}x{HEIGHT}",
            "-r", str(FPS),
            "-i", "-",
            "-i", str(combined_wav),
            "-c:v", "libx264",
            "-preset", "fast",
            "-crf", "23",
            "-pix_fmt", "yuv420p",
            "-c:a", "aac",
            "-b:a", "128k",
            "-shortest",
            "-movflags", "+faststart",
            str(OUT_VIDEO)
        ]

        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
        seg_idx = 0
        for f_idx in range(total_frames):
            t = f_idx / float(FPS)
            while seg_idx + 1 < len(subtitles_js) and t >= subtitles_js[seg_idx]["end"]:
                seg_idx += 1
            sub = subtitles_js[seg_idx]
            ch_idx = int(sub["chapterId"].replace("ch", "")) - 1
            ch_start = chapter_ranges[ch_idx]["start"]
            ch_end = max(ch_start + 0.1, chapter_ranges[ch_idx]["end"])
            ch_p = min(1.0, max(0.0, (t - ch_start) / (ch_end - ch_start)))

            img, draw = draw_base_frame(
                ch_idx,
                CHAPTERS[ch_idx]["title"],
                min(1.0, t / max(0.1, total_duration)),
                sub["text"]
            )
            render_chapter_visual(img, draw, ch_idx, ch_p)
            proc.stdin.write(img.tobytes())

        proc.stdin.close()
        stderr_out = proc.stderr.read().decode("utf-8", errors="ignore")
        ret = proc.wait()
        if ret != 0:
            print("FFMPEG ERROR:", stderr_out, file=sys.stderr)
            sys.exit(ret)

        print(f"SUCCESS: Generated {OUT_VIDEO} ({OUT_VIDEO.stat().st_size} bytes)", flush=True)


if __name__ == "__main__":
    main()
