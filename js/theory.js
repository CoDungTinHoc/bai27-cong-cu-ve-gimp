(function () {
  'use strict';

  window.Bai27 = window.Bai27 || {};

  function getToolSvg(tool) {
    const icons = {
      brush: '<svg viewBox="0 0 24 24"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>',
      bucket: '<svg viewBox="0 0 24 24"><path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"/><path d="m5 2 5 5"/><path d="M2 13h15"/><path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z"/></svg>',
      gradient: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 17 17 7"/></svg>',
      eraser: '<svg viewBox="0 0 24 24"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>',
      clone: '<svg viewBox="0 0 24 24"><rect x="5" y="13" width="14" height="5" rx="1.5"/><path d="M9 13V9a3 3 0 0 1 6 0v4"/><path d="M4 20h16"/></svg>',
      healing: '<svg viewBox="0 0 24 24"><rect x="8.5" y="2.5" width="7" height="19" rx="3.5" transform="rotate(45 12 12)"/><rect x="8.5" y="2.5" width="7" height="19" rx="3.5" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1"/></svg>'
    };
    return icons[tool] || '';
  }

  function buildTheoryHtml() {
    return `
      <!-- MỤC TIÊU & KHỞI ĐỘNG -->
      <section id="sec-goals" class="theory-section hero-banner" data-sec="sec-goals">
        <span class="section-kicker">Tin học 11 • Kết nối tri thức với cuộc sống • Thực hành chỉnh sửa ảnh với GIMP</span>
        <h2>Bài 27: Công cụ vẽ và một số ứng dụng</h2>
        <p>Hệ thống kiến thức đầy đủ, trực quan giúp em làm chủ lớp ảnh, thiết lập màu sắc, kênh alpha và các công cụ phục chế ảnh trong GIMP.</p>
        <div class="goals-box">
          <h3>Mục tiêu cần đạt sau bài học</h3>
          <ul>
            <li>Hiểu được khái niệm lớp ảnh (Layer) và vai trò của thứ tự sắp xếp lớp.</li>
            <li>Nhận biết và sử dụng thành thạo nhóm công cụ vẽ đơn giản trong GIMP.</li>
            <li>Ứng dụng được công cụ vẽ và lớp ảnh để tẩy xoá chi tiết thừa, làm sạch vết xước và thay nền ảnh.</li>
          </ul>
        </div>
        <div style="margin-top: 16px; background: rgba(255,255,255,0.14); border-radius: 10px; padding: 14px 16px;">
          <strong>Câu hỏi khởi động:</strong> Khi chỉnh sửa một bức ảnh, em thường muốn thực hiện những thao tác nào (làm sáng, xoá vật thừa, ghép nền...)? Em đã từng dùng phần mềm chỉnh sửa ảnh nào trước đây?
          <div style="margin-top: 8px; display: flex; gap: 8px; flex-wrap: wrap;">
            <input type="text" id="warmup-note-input" placeholder="Ghi nhanh ý kiến của em (ví dụ: GIMP, Canva, Paint...)" style="flex: 1; min-width: 220px; padding: 7px 10px; border-radius: 6px; border: 0; font-family: inherit;" />
            <button type="button" class="btn btn-amber btn-sm" id="warmup-save-btn">Lưu ghi chú</button>
          </div>
          <div id="warmup-save-feedback" style="font-size: 13px; margin-top: 6px; color: #FEF3C7;"></div>
        </div>
      </section>

      <!-- MỤC 1: GIỚI THIỆU VỀ LỚP ẢNH -->
      <section id="sec-layers" class="theory-section" data-sec="sec-layers">
        <div class="section-title-bar">
          <span class="section-num">1</span>
          <h2>Giới thiệu về lớp ảnh (Layer)</h2>
          <span class="page-ref">Trang 128</span>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <span class="activity-badge">Hoạt động 1</span>
            <span>Nền xanh dùng để làm gì? (Hình 27.1)</span>
          </div>
          <div class="figure-grid" style="margin: 10px 0 6px;">
            <div class="figure-card" style="background: #fff;">
              <svg viewBox="0 0 320 155" width="100%" aria-label="Minh hoạ phông nền xanh trong quay phim và chụp ảnh">
                <rect width="320" height="155" rx="8" fill="#17A34A"/>
                <polygon points="0,120 320,120 320,155 0,155" fill="#15803D"/>
                <!-- Thú bông gấu -->
                <circle cx="95" cy="68" r="14" fill="#D97706"/>
                <circle cx="135" cy="68" r="14" fill="#D97706"/>
                <circle cx="115" cy="86" r="28" fill="#F59E0B"/>
                <ellipse cx="115" cy="118" rx="30" ry="24" fill="#F59E0B"/>
                <ellipse cx="115" cy="95" rx="12" ry="9" fill="#FDE68A"/>
                <circle cx="105" cy="81" r="3" fill="#1F2937"/>
                <circle cx="125" cy="81" r="3" fill="#1F2937"/>
                <circle cx="115" cy="92" r="4" fill="#78350F"/>
                <!-- Thú bông mèo xám -->
                <ellipse cx="215" cy="112" rx="34" ry="26" fill="#94A3B8"/>
                <circle cx="205" cy="96" r="22" fill="#CBD5E1"/>
                <polygon points="187,82 195,62 206,77" fill="#94A3B8"/>
                <polygon points="208,77 219,62 226,82" fill="#94A3B8"/>
                <circle cx="198" cy="94" r="2.8" fill="#0F172A"/>
                <circle cx="212" cy="94" r="2.8" fill="#0F172A"/>
                <text x="16" y="24" fill="#ECFDF5" font-size="12" font-weight="700">Phông nền xanh (Chroma Key)</text>
              </svg>
              <div class="figure-caption">Hình 27.1. Ảnh chụp nhân vật đặt trước phông nền xanh</div>
            </div>
            <div>
              <p style="margin-top: 0;">Trong các cảnh quay phim hoặc chụp ảnh kĩ xảo, người ta thường đặt nhân vật trước phông nền xanh lá hoặc xanh dương. Theo em, lớp phông xanh đó có tác dụng gì?</p>
              <button type="button" class="btn btn-sm btn-outline" data-toggle-target="ans-hd1">Xem gợi ý đáp án</button>
              <div id="ans-hd1" class="reveal-answer" hidden>
                <strong>Gợi ý:</strong> Phông nền xanh đồng nhất giúp phần mềm dễ dàng tách riêng vùng nền để loại bỏ (làm trong suốt), từ đó ghép nhân vật lên một <strong>lớp ảnh bối cảnh khác</strong> phía dưới mà không ảnh hưởng tới nhân vật.
              </div>
            </div>
          </div>
        </div>

        <p><strong>Khái niệm lớp ảnh (Layer):</strong> Lớp ảnh giữ vai trò cốt lõi khi chỉnh sửa ảnh trong GIMP. Mỗi lớp chứa một nhóm đối tượng hoặc chi tiết riêng biệt, cho phép chỉnh sửa, ẩn/hiện hay tái sử dụng độc lập mà không làm hỏng các phần còn lại của bức ảnh.</p>
        <p>Tương tự như trong Inkscape, bức ảnh hoàn chỉnh là kết quả chồng ghép của nhiều lớp ảnh. <strong>Thứ tự sắp xếp</strong> các lớp (hiển thị từ dưới lên trên) và <strong>độ trong suốt (Opacity)</strong> của từng lớp sẽ quyết định hình ảnh cuối cùng.</p>
        <p>Ta có thể thêm mới, nhân bản, xoá hoặc kéo thả để đổi thứ tự các lớp trong hộp thoại <strong>Layers</strong> ở góc dưới bên phải giao diện GIMP. Biểu tượng <strong>con mắt</strong> bên cạnh tên lớp cho biết lớp đó đang hiển thị hay bị ẩn.</p>

        <!-- MÔ PHỎNG HÌNH 27.2 -->
        <div class="figure-grid">
          <div class="figure-card">
            <div style="font-weight: 700; margin-bottom: 8px; color: var(--teal-dark);">Tương tác Hình 27.2: Hộp thoại Layer</div>
            <div class="mini-layer-dialog" id="fig272-dialog">
              <div class="mini-layer-header">
                <span>Layers</span>
                <span style="font-size: 11.5px; color: #9DB0BA;">Thứ tự hiển thị: Dưới → Trên</span>
              </div>
              <div class="option-row" style="margin-bottom: 10px;">
                <div class="option-label" style="color: #CBD5E1;">
                  <span>Opacity (Độ trong suốt của lớp chọn)</span>
                  <strong id="fig272-opacity-val">100%</strong>
                </div>
                <input type="range" id="fig272-opacity-slider" min="0" max="100" value="100" style="width: 100%;" />
              </div>
              <div id="fig272-rows"></div>
            </div>
            <div class="figure-caption">Thử nháy biểu tượng con mắt hoặc kéo thanh Opacity để quan sát kết quả bên cạnh</div>
          </div>

          <div class="figure-card">
            <div style="font-weight: 700; margin-bottom: 8px; color: var(--teal-dark);">Kết quả hiển thị xếp chồng các lớp</div>
            <div class="mini-preview-stage" id="fig272-stage"></div>
            <div class="quick-check-box" style="margin-top: 12px;">
              <strong>Câu hỏi (Trang 128):</strong> Quan sát trạng thái mặc định của Hình 27.2 (<code>LSC</code> và <code>SK</code> bật mắt, <code>Org</code> tắt mắt): lớp nào được hiển thị, lớp nào không?
              <div style="margin-top: 8px;">
                <button type="button" class="btn btn-sm btn-teal" data-toggle-target="ans-272">Kiểm tra đáp án</button>
              </div>
              <div id="ans-272" class="reveal-answer" hidden>
                Lớp <strong>LSC</strong> và lớp <strong>SK</strong> có biểu tượng con mắt nên <strong>được hiển thị</strong> (trong đó lớp <code>SK</code> đang được chọn để chỉnh sửa). Lớp <strong>Org</strong> không có biểu tượng con mắt nên <strong>bị ẩn</strong>.
              </div>
            </div>
          </div>
        </div>

        <div class="callout-remember">
          Ghi nhớ: Mỗi lớp ảnh chứa một số đối tượng riêng để dễ xử lí độc lập; thứ tự sắp xếp và độ mờ của các lớp quyết định bức ảnh thành phẩm.
        </div>
      </section>

      <!-- MỤC 2: MỘT SỐ CÔNG CỤ VẼ -->
      <section id="sec-tools" class="theory-section" data-sec="sec-tools">
        <div class="section-title-bar">
          <span class="section-num">2</span>
          <h2>Giới thiệu một số công cụ vẽ</h2>
          <span class="page-ref">Trang 129</span>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <span class="activity-badge">Hoạt động 2</span>
            <span>Chỉnh sửa ảnh thời xưa (Hình 27.3)</span>
          </div>
          <p style="margin-bottom: 8px;">Trong bức ảnh lịch sử chụp vào thập niên 1870 của nhiếp ảnh gia Kusakabe Kimbei (<em>Người phụ nữ cầm ô dưới mưa</em>), để có được những hạt mưa rơi và sắc màu mềm mại trên ảnh đen trắng thời xưa, tác giả đã làm gì thêm lên ảnh gốc?</p>
          <button type="button" class="btn btn-sm btn-outline" data-toggle-target="ans-hd2">Xem gợi ý đáp án</button>
          <div id="ans-hd2" class="reveal-answer" hidden>
            <strong>Gợi ý:</strong> Thời kì đầu chưa có phần mềm đồ hoạ, người nghệ sĩ phải <strong>tô màu thủ công và vẽ thêm các nét mưa</strong> trực tiếp lên bản ảnh. Ngày nay trong GIMP, ta thực hiện việc vẽ thêm và phục chế ảnh bằng các công cụ vẽ số.
          </div>
        </div>

        <p>Các công cụ vẽ trong GIMP nằm tại bảng chọn <span class="code-chip">Tools → Paint Tools</span> (hoặc hộp công cụ bên trái), chia thành <strong>3 nhóm chính</strong>:</p>
        <ul>
          <li><strong>Nhóm vẽ thêm:</strong> <span class="code-chip">Paint Brush</span>, <span class="code-chip">Bucket Fill</span>, <span class="code-chip">Gradient</span>.</li>
          <li><strong>Nhóm tẩy xoá:</strong> <span class="code-chip">Eraser</span>.</li>
          <li><strong>Nhóm vẽ bằng vùng chọn (sao chép vùng ảnh):</strong> <span class="code-chip">Clone</span>, <span class="code-chip">Healing</span> (thường dùng sửa khuyết điểm, lấp vùng ảnh bị cắt).</li>
        </ul>

        <div class="tools-table-wrap">
          <table class="tools-table">
            <thead>
              <tr>
                <th>Công cụ</th>
                <th>Chức năng chính</th>
                <th>Lưu ý khi sử dụng</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><div class="tool-cell"><span class="tool-icon-badge">${getToolSvg('brush')}</span>Paint Brush</div></td>
                <td>Vẽ thêm nét lên lớp ảnh đang chọn.</td>
                <td>Chọn kiểu đầu cọ và kích thước trong hộp thoại <strong>Brushes</strong> hoặc tuỳ chọn công cụ.</td>
              </tr>
              <tr>
                <td><div class="tool-cell"><span class="tool-icon-badge">${getToolSvg('bucket')}</span>Bucket Fill</div></td>
                <td>Tô màu đồng nhất cho vùng chọn hoặc vùng cùng màu.</td>
                <td>Mặc định dùng màu nổi (Foreground); có thể chỉnh mục <strong>Fill Type</strong> và <strong>Affected Area</strong>.</td>
              </tr>
              <tr>
                <td><div class="tool-cell"><span class="tool-icon-badge">${getToolSvg('gradient')}</span>Gradient</div></td>
                <td>Tô màu chuyển sắc mượt giữa hai hay nhiều màu.</td>
                <td>Mặc định chuyển từ màu nổi sang màu nền (FG to BG), có thể đổi kiểu chuyển trong tuỳ chọn.</td>
              </tr>
              <tr>
                <td><div class="tool-cell"><span class="tool-icon-badge">${getToolSvg('eraser')}</span>Eraser</div></td>
                <td>Xoá điểm ảnh trên lớp đang chọn hoặc vùng chọn.</td>
                <td>Nếu lớp <strong>không có kênh alpha</strong>, chỗ xoá hiện <strong>màu nền</strong>; nếu <strong>có kênh alpha</strong>, chỗ xoá trở nên <strong>trong suốt</strong> (lưới ô vuông xám – đen).</td>
              </tr>
              <tr>
                <td><div class="tool-cell"><span class="tool-icon-badge">${getToolSvg('clone')}</span>Clone</div></td>
                <td>Vẽ bằng cách sao chép <strong>chính xác</strong> điểm ảnh từ một vùng nguồn.</td>
                <td>Giữ <span class="kbd">Ctrl</span> + nháy chuột chọn vùng nguồn; chỉnh kích thước và độ nhoè (Hardness) phù hợp.</td>
              </tr>
              <tr>
                <td><div class="tool-cell"><span class="tool-icon-badge">${getToolSvg('healing')}</span>Healing</div></td>
                <td>Vẽ bằng cách sao chép vùng nguồn nhưng có xử lí hoà trộn.</td>
                <td>Tương tự Clone nhưng <strong>kết hợp</strong> điểm ảnh ở vùng nguồn với màu sắc vùng cần sửa để chuyển sắc mượt hơn.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout-remember">
          Ghi nhớ: Các công cụ vẽ là phương tiện để vẽ thêm chi tiết mới hoặc loại bỏ khuyết điểm trên bức ảnh.
        </div>

        <div class="quick-check-box">
          <strong>Câu hỏi (Trang 129):</strong> Nêu điểm khác biệt cốt lõi giữa công cụ <strong>Clone</strong> và <strong>Healing</strong>.
          <div style="margin-top: 8px; display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="btn btn-sm btn-teal" data-toggle-target="ans-clone-heal">Xem giải thích</button>
            <button type="button" class="btn btn-sm btn-outline" data-jump-tab="practice" data-scenario="tools">Thử cả 6 công cụ ở Phòng Lab</button>
          </div>
          <div id="ans-clone-heal" class="reveal-answer" hidden>
            <strong>Clone</strong> sao chép <em>nguyên vẹn, chính xác</em> điểm ảnh từ vùng nguồn sang vùng đích. Trong khi đó, <strong>Healing</strong> <em>kết hợp (hoà trộn)</em> thông tin vùng nguồn với điểm ảnh xung quanh vùng đích, giúp mịn màng ở vùng nền chuyển màu nhưng dễ bị lem màu nếu đặt sát cạnh vùng tương phản mạnh (như tán lá cây).
          </div>
        </div>
      </section>

      <!-- MỤC 3: THIẾT LẬP MÀU SẮC -->
      <section id="sec-color" class="theory-section" data-sec="sec-color">
        <div class="section-title-bar">
          <span class="section-num">3</span>
          <h2>Thiết lập màu sắc và kênh Alpha</h2>
          <span class="page-ref">Trang 130</span>
        </div>

        <div class="activity-box">
          <div class="activity-header">
            <span class="activity-badge">Hoạt động 3</span>
            <span>Phấn trắng và mực viết</span>
          </div>
          <p style="margin-bottom: 8px;">Vì sao khi viết bảng đen/xanh thầy cô dùng phấn trắng, còn học sinh viết vào vở giấy trắng lại dùng mực xanh/tím mà không dùng bút mực trắng?</p>
          <button type="button" class="btn btn-sm btn-outline" data-toggle-target="ans-hd3">Xem gợi ý đáp án</button>
          <div id="ans-hd3" class="reveal-answer" hidden>
            <strong>Gợi ý:</strong> Màu nét vẽ (<strong>màu nổi</strong>) cần tương phản với màu bề mặt viết (<strong>màu nền</strong>). Nếu viết mực trắng lên giấy trắng thì nét chữ sẽ hoà lẫn và không đọc được.
          </div>
        </div>

        <p><strong>Kênh Alpha (Alpha Channel):</strong> Ngoài 3 kênh màu cơ bản <strong>R (Đỏ), G (Xanh lục), B (Xanh lam)</strong>, mỗi điểm ảnh có thể có thêm kênh <strong>Alpha</strong> quy định độ trong suốt. Lớp có kênh alpha giống như tấm kính trong suốt — chỗ nào bị xoá sẽ nhìn xuyên xuống được lớp bên dưới. Lớp không có kênh alpha giống như tờ giấy đục, che khuất hoàn toàn các lớp nằm dưới.</p>
        <p>Mặc định, lớp ảnh gốc dưới cùng khi mới mở tệp ảnh thường <strong>không có kênh alpha</strong>. Ta nháy chuột phải vào tên lớp trong hộp thoại Layers rồi chọn <span class="code-chip">Add Alpha Channel</span> để thêm kênh trong suốt hoặc <span class="code-chip">Remove Alpha Channel</span> để gỡ bỏ.</p>
        <p><strong>Màu nổi (Foreground) &amp; Màu nền (Background):</strong> Màu nổi là màu của nét cọ, bút vẽ; màu nền đóng vai trò màu giấy vẽ. Khi dùng <span class="code-chip">Eraser</span> để tẩy: nếu lớp có kênh alpha, điểm tẩy thành trong suốt; nếu lớp không có kênh alpha, điểm tẩy sẽ hiện ra đúng màu nền.</p>
        <p>Để đổi màu, ta nháy vào ô màu nổi/màu nền, chọn trên dải màu hoặc nhập mã thập lục phân vào ô <strong>HTML notation</strong>; hoặc dùng công cụ <strong>Color Picker</strong> (ống hút màu) để lấy mẫu trực tiếp từ điểm ảnh.</p>

        <!-- THÍ NGHIỆM TƯƠNG TÁC HÌNH 27.4 -->
        <div class="figure-card" style="margin: 16px 0;">
          <div style="font-weight: 700; margin-bottom: 10px; color: var(--teal-dark);">Thí nghiệm Hình 27.4: Thử tẩy Eraser khi có / không có kênh Alpha</div>
          <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-bottom: 10px;">
            <label style="font-size: 13.5px; font-weight: 600;">
              <input type="radio" name="h274-mode" value="alpha" checked /> Lớp có kênh Alpha
            </label>
            <label style="font-size: 13.5px; font-weight: 600;">
              <input type="radio" name="h274-mode" value="noalpha" /> Lớp KHÔNG có kênh Alpha
            </label>
            <label style="font-size: 13.5px; display: inline-flex; align-items: center; gap: 6px;">
              Màu nền (Background):
              <input type="color" id="h274-bg-color" value="#2563EB" />
            </label>
            <button type="button" class="btn btn-sm" id="h274-reset">Vẽ lại ô hồng</button>
          </div>
          <canvas id="h274-canvas" width="520" height="150" style="width: 100%; max-width: 520px; border-radius: 8px; border: 1px solid var(--border); cursor: crosshair; display: block;"></canvas>
          <div class="figure-caption" style="text-align: left;">Kéo chuột trực tiếp lên hình hồng phía trên để quan sát sự khác biệt giữa lưới trong suốt (khi có Alpha) và màu nền (khi không có Alpha).</div>
        </div>

        <div class="callout-remember">
          Ghi nhớ: Màu nổi là màu dùng cho các công cụ vẽ; màu nền được coi là màu của giấy vẽ.
        </div>

        <div class="quick-check-box">
          <strong>Câu hỏi tư duy (Trang 130):</strong> Có 3 lớp ảnh xếp theo thứ tự từ trên xuống dưới là Lớp 1, Lớp 2, Lớp 3. Lớp 1 vẽ bông hoa, Lớp 2 vẽ quả táo, Lớp 3 vẽ chiếc bàn. Biết chỉ riêng Lớp 2 có kênh Alpha và độ mờ (Opacity) cả 3 lớp đều là 100%. Khi hiển thị cả 3 lớp, em nhìn thấy hình gì?
          <div style="margin-top: 8px; display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="btn btn-sm btn-teal" data-toggle-target="ans-3layers">Xem giải thích</button>
            <button type="button" class="btn btn-sm btn-outline" data-jump-tab="practice" data-scenario="layers">Kiểm chứng ngay ở Phòng Lab</button>
          </div>
          <div id="ans-3layers" class="reveal-answer" hidden>
            <strong>Đáp án:</strong> Em chỉ nhìn thấy <strong>bông hoa của Lớp 1</strong>! Vì Lớp 1 nằm trên cùng, có độ mờ 100% và <strong>không có kênh alpha</strong> nên nó hoạt động như tờ giấy đục che kín hoàn toàn Lớp 2 và Lớp 3 bên dưới.
          </div>
        </div>
      </section>

      <!-- MỤC 4: THỰC HÀNH (NV1 & NV2) -->
      <section id="sec-practice-guide" class="theory-section" data-sec="sec-practice-guide">
        <div class="section-title-bar">
          <span class="section-num">4</span>
          <h2>Hướng dẫn Thực hành trên GIMP</h2>
          <span class="page-ref">Trang 130–132</span>
        </div>

        <div class="exercise-card">
          <h3>Nhiệm vụ 1: Xoá chi tiết thừa bằng Clone và Healing</h3>
          <ol class="steps-list">
            <li><strong>Xoá dây điện trên nền trời (Hình 27.5 &amp; 27.6):</strong> Chọn công cụ <span class="code-chip">Healing</span>, đặt cọ đầu tròn kích thước lớn (khoảng 300). Đưa chuột vào vùng trời xanh sạch, giữ <span class="kbd">Ctrl</span> và nháy chuột để lấy <strong>vùng nguồn</strong>, rồi rê chuột dọc theo dây điện để xoá.</li>
            <li><strong>Xoá vạch đen sát tán lá cây (Hình 27.7):</strong> Chuyển sang công cụ <span class="code-chip">Clone</span>, giảm cỡ cọ nhỏ (khoảng 10) để tránh chạm vào lá cây. Lấy mẫu trời xanh và sao chép che vạch đen.</li>
            <li><strong>Vì sao không dùng Healing sát lá cây?</strong> Do Healing hoà trộn điểm ảnh xung quanh vùng sửa nên khi gặp ranh giới lá cây sẫm màu và nền trời xanh, viền sửa sẽ bị <strong>nhoè và lem màu xanh lá</strong> (Hình 27.7b). Dùng Clone giữ đường biên sắc nét hơn (Hình 27.7c).</li>
          </ol>
          <button type="button" class="btn btn-teal btn-sm" data-jump-tab="practice" data-scenario="nv1">Thực hành ngay Nhiệm vụ 1</button>
        </div>

        <div class="exercise-card">
          <h3>Nhiệm vụ 2: Thay nền trời trong ảnh cánh đồng hoa</h3>
          <p><strong>Phần A — Tách phần phong cảnh (Bước 1 đến 5):</strong></p>
          <ol class="steps-list">
            <li><strong>Bước 1:</strong> Nháy phải chuột vào lớp gốc duy nhất trong hộp thoại Layer → chọn <span class="code-chip">Duplicate Layer</span>, đổi tên thành <span class="code-chip">phong_canh</span> để bảo toàn ảnh gốc.</li>
            <li><strong>Bước 2:</strong> Nháy phải vào lớp <span class="code-chip">phong_canh</span> → chọn <span class="code-chip">Add Alpha Channel</span>.</li>
            <li><strong>Bước 3:</strong> Phóng to ảnh, dùng công cụ chọn tự do (<span class="code-chip">Free Select</span>) khoanh chọn toàn bộ vùng bầu trời phía trên.</li>
            <li><strong>Bước 4:</strong> Nháy phải vào vùng chọn → chọn <span class="code-chip">Edit → Clear</span> để xoá nền trời thành lưới ô vuông trong suốt (Hình 27.9).</li>
            <li><strong>Bước 5:</strong> Dùng <span class="code-chip">Eraser</span> tẩy sạch các mẩu trời thừa sát ngọn cây cho đường biên tự nhiên.</li>
          </ol>
          <p><strong>Phần B — Vẽ nền trời chuyển sắc (Bước 5b đến 9):</strong></p>
          <ol class="steps-list" start="6">
            <li>Chọn lớp dưới cùng (ảnh gốc), nháy phải chọn <span class="code-chip">New Layer</span> đặt tên <span class="code-chip">bau_troi</span> (lớp mới sẽ nằm ngay dưới <span class="code-chip">phong_canh</span>). Tạm ẩn con mắt của các lớp khác để dễ thao tác.</li>
            <li>Chọn màu nổi và màu nền là hai sắc xanh lam với mã <strong>HTML notation</strong> là <span class="code-chip">4b9dde</span> và <span class="code-chip">c1e6fb</span>.</li>
            <li>Chọn công cụ <span class="code-chip">Gradient</span>, chọn kiểu chuyển sắc <span class="code-chip">FG to BG (RGB)</span> (SGK in là FB to GB) trong hộp thoại Gradients.</li>
            <li>Nháy chuột ở mép trên cùng của ảnh, kéo thẳng đứng xuống dưới để tô chuyển sắc nền trời (Hình 27.10), sau đó bật lại con mắt lớp <span class="code-chip">phong_canh</span> để xem thành phẩm (Hình 27.11).</li>
          </ol>
          <button type="button" class="btn btn-teal btn-sm" data-jump-tab="practice" data-scenario="nv2">Thực hành ngay Nhiệm vụ 2</button>
        </div>
      </section>

      <!-- LUYỆN TẬP & VẬN DỤNG -->
      <section id="sec-exercises" class="theory-section" data-sec="sec-exercises">
        <div class="section-title-bar">
          <span class="section-num">5</span>
          <h2>Luyện tập &amp; Vận dụng</h2>
          <span class="page-ref">Trang 132</span>
        </div>

        <div class="exercise-card">
          <h3>Luyện tập 1</h3>
          <p>Trong Nhiệm vụ 2, nếu em thực hiện các bước vẽ nền trời (từ bước 5 đến bước 9) <strong>trước</strong> rồi mới hiển thị cả ba lớp thì hình ảnh thu được là gì?</p>
          <button type="button" class="btn btn-sm btn-outline" data-toggle-target="ans-lt1">Xem đáp án</button>
          <div id="ans-lt1" class="reveal-answer" hidden>
            Khi bật hiển thị cả ba lớp, vì lớp trên cùng (<code>phong_canh</code> hoặc bản gốc) chưa được cắt bỏ phần trời và chưa có độ trong suốt nên nó che hoàn toàn lớp <code>bau_troi</code> bên dưới — ta vẫn thấy bức ảnh cũ ban đầu.
          </div>
        </div>

        <div class="exercise-card">
          <h3>Luyện tập 2</h3>
          <p>Giả sử màu nổi là <code>RGB(100, 125, 125)</code> và màu nền là <code>RGB(225, 225, 0)</code> (màu vàng). Nếu thực hiện luôn bước 3 và bước 4 (khoanh chọn trời rồi <code>Edit → Clear</code>) trực tiếp lên <strong>lớp ảnh gốc ban đầu</strong> (khi chưa thêm Alpha) thì lớp ảnh thay đổi ra sao?</p>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="btn btn-sm btn-outline" data-toggle-target="ans-lt2">Xem đáp án</button>
            <button type="button" class="btn btn-sm btn-teal" data-jump-tab="practice" data-scenario="nv2">Thử nghiệm ngay ở Tab Thực hành</button>
          </div>
          <div id="ans-lt2" class="reveal-answer" hidden>
            Vì lớp ảnh gốc mặc định <strong>không có kênh alpha</strong> nên khi dùng <code>Edit → Clear</code>, vùng bầu trời bị xoá sẽ không trở thành trong suốt mà được lấp đầy bằng <strong>màu nền vàng RGB(225, 225, 0)</strong>!
          </div>
        </div>

        <div class="exercise-card">
          <h3>Luyện tập 3</h3>
          <p>Khi cần sử dụng công cụ <strong>Clone</strong> để sao chép phủ lên một vùng ảnh hình chữ nhật, em nên chọn đầu cọ nào cho phù hợp?</p>
          <button type="button" class="btn btn-sm btn-outline" data-toggle-target="ans-lt3">Xem đáp án</button>
          <div id="ans-lt3" class="reveal-answer" hidden>
            Nên chọn <strong>đầu cọ hình vuông hoặc hình chữ nhật (Block / Square)</strong> trong danh sách Brushes để các cạnh nét vẽ khớp thẳng hàng với vùng ảnh chữ nhật, không bị bo tròn hay lem ra ngoài góc.
          </div>
        </div>

        <div class="exercise-card">
          <h3>Vận dụng</h3>
          <p>Chọn một bức ảnh chân dung có khuyết điểm trên da (nám, tàn nhang, mụn nhỏ...). Thực hiện tẩy xoá khuyết điểm bằng cả công cụ <strong>Clone</strong> và <strong>Healing</strong>, rồi so sánh hiệu quả khi chỉ dùng riêng một loại.</p>
          <button type="button" class="btn btn-sm btn-teal" data-jump-tab="practice" data-scenario="portrait">Mở Bài tập Vận dụng (Phục chế chân dung)</button>
        </div>
      </section>
    `;
  }

  function initFig272Demo() {
    const rowsEl = document.getElementById('fig272-rows');
    const stageEl = document.getElementById('fig272-stage');
    const sliderEl = document.getElementById('fig272-opacity-slider');
    const valEl = document.getElementById('fig272-opacity-val');
    if (!rowsEl || !stageEl || !sliderEl) return;

    const layers = [
      { id: 'LSC', name: 'LSC (Khung chữ / Hoạ tiết)', visible: true, opacity: 100 },
      { id: 'SK', name: 'SK (Nhân vật chính)', visible: true, opacity: 100 },
      { id: 'Org', name: 'Org (Ảnh gốc ban đầu)', visible: false, opacity: 100 }
    ];
    let selectedId = 'SK';

    function render() {
      const sel = layers.find((l) => l.id === selectedId) || layers[0];
      sliderEl.value = sel.opacity;
      valEl.textContent = sel.opacity + '%';

      rowsEl.innerHTML = layers.map((layer) => `
        <div class="mini-layer-row ${layer.id === selectedId ? 'is-selected' : ''}" data-layer-id="${layer.id}">
          <button type="button" class="mini-eye-btn ${layer.visible ? '' : 'is-off'}" data-eye-id="${layer.id}" title="Bật/tắt hiển thị lớp ${layer.id}">
            ${layer.visible ? '👁' : '—'}
          </button>
          <span style="flex: 1; font-weight: 600;">${layer.name}</span>
          <span style="font-size: 11px; color: #9DB0BA;">${layer.opacity}%</span>
        </div>
      `).join('');

      const org = layers[2];
      const sk = layers[1];
      const lsc = layers[0];

      stageEl.innerHTML = `
        ${org.visible ? `<div style="position:absolute; inset:0; background:linear-gradient(135deg,#cbd5e1,#94a3b8); opacity:${org.opacity / 100}; display:flex; align-items:flex-end; padding:10px; font-weight:700; color:#1e293b;">Lớp Org (Nền gốc)</div>` : ''}
        ${sk.visible ? `<div style="position:absolute; inset:18px 28px; border-radius:12px; background:linear-gradient(135deg,#0B7A75,#14B8A6); opacity:${sk.opacity / 100}; display:flex; align-items:center; justify-content:center; color:#fff; font-weight:800; font-size:18px; box-shadow:0 8px 20px rgba(0,0,0,0.2);">Lớp SK (Nhân vật)</div>` : ''}
        ${lsc.visible ? `<div style="position:absolute; top:14px; right:16px; background:#F59E0B; color:#fff; padding:6px 12px; border-radius:999px; font-weight:800; font-size:13px; opacity:${lsc.opacity / 100}; box-shadow:0 4px 10px rgba(0,0,0,0.2);">Lớp LSC (Trên cùng)</div>` : ''}
        ${!org.visible && !sk.visible && !lsc.visible ? `<div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-weight:600; color:#475569;">Tất cả các lớp đang ẩn (trong suốt)</div>` : ''}
      `;
    }

    rowsEl.addEventListener('click', function (ev) {
      const eyeBtn = ev.target.closest('[data-eye-id]');
      if (eyeBtn) {
        const layer = layers.find((l) => l.id === eyeBtn.dataset.eyeId);
        if (layer) {
          layer.visible = !layer.visible;
          render();
        }
        return;
      }
      const row = ev.target.closest('[data-layer-id]');
      if (row) {
        selectedId = row.dataset.layerId;
        render();
      }
    });

    sliderEl.addEventListener('input', function () {
      const sel = layers.find((l) => l.id === selectedId);
      if (sel) {
        sel.opacity = Number(sliderEl.value);
        render();
      }
    });

    render();
  }

  function initFig274Demo() {
    const canvas = document.getElementById('h274-canvas');
    const bgInput = document.getElementById('h274-bg-color');
    const resetBtn = document.getElementById('h274-reset');
    if (!canvas || !bgInput || !resetBtn) return;

    const ctx = canvas.getContext('2d');
    const fgLayer = document.createElement('canvas');
    fgLayer.width = canvas.width;
    fgLayer.height = canvas.height;
    const fctx = fgLayer.getContext('2d');

    let mode = 'alpha';
    let drawing = false;

    function resetPinkLayer() {
      const grad = fctx.createLinearGradient(0, 0, fgLayer.width, fgLayer.height);
      grad.addColorStop(0, '#F472B6');
      grad.addColorStop(1, '#DB2777');
      fctx.globalCompositeOperation = 'source-over';
      fctx.fillStyle = grad;
      fctx.fillRect(0, 0, fgLayer.width, fgLayer.height);
      fctx.fillStyle = 'rgba(255,255,255,0.9)';
      fctx.font = 'bold 16px "Be Vietnam Pro", Arial, sans-serif';
      fctx.fillText('Kéo chuột vào đây để dùng Eraser xoá thử!', 24, 34);
      renderComposite();
    }

    function drawCheckerboard() {
      const size = 14;
      for (let y = 0; y < canvas.height; y += size) {
        for (let x = 0; x < canvas.width; x += size) {
          ctx.fillStyle = ((x / size + y / size) % 2 === 0) ? '#E2E8F0' : '#CBD5E1';
          ctx.fillRect(x, y, size, size);
        }
      }
    }

    function renderComposite() {
      if (mode === 'alpha') {
        drawCheckerboard();
      } else {
        ctx.fillStyle = bgInput.value;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(fgLayer, 0, 0);
    }

    function eraseAt(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      fctx.save();
      fctx.globalCompositeOperation = 'destination-out';
      fctx.beginPath();
      fctx.arc(x, y, 18, 0, Math.PI * 2);
      fctx.fill();
      fctx.restore();
      renderComposite();
    }

    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      eraseAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (drawing) eraseAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointerup', () => { drawing = false; });

    document.querySelectorAll('input[name="h274-mode"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        mode = radio.value;
        renderComposite();
      });
    });
    bgInput.addEventListener('input', renderComposite);
    resetBtn.addEventListener('click', resetPinkLayer);

    resetPinkLayer();
  }

  function setupScrollTracking() {
    const tocLinks = Array.from(document.querySelectorAll('#theory-toc-list a'));
    const sections = Array.from(document.querySelectorAll('.theory-section[data-sec]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.sec;
          window.Bai27.markTheorySection(id);
          tocLinks.forEach((a) => {
            a.classList.toggle('is-current', a.getAttribute('href') === '#' + id);
          });
          if (typeof window.Bai27.teacherNotify === 'function') {
            window.Bai27.teacherNotify('theory_section', { id: id });
          }
        }
      });
    }, { rootMargin: '-20% 0px -55% 0px' });

    sections.forEach((sec) => observer.observe(sec));
  }

  window.Bai27.initTheory = function () {
    const container = document.getElementById('theory-article');
    if (!container) return;

    container.innerHTML = buildTheoryHtml();

    container.addEventListener('click', function (ev) {
      const toggleBtn = ev.target.closest('[data-toggle-target]');
      if (toggleBtn) {
        const target = document.getElementById(toggleBtn.dataset.toggleTarget);
        if (target) {
          target.hidden = !target.hidden;
        }
      }
    });

    const saveBtn = document.getElementById('warmup-save-btn');
    const noteInput = document.getElementById('warmup-note-input');
    const feedback = document.getElementById('warmup-save-feedback');
    if (saveBtn && noteInput && feedback) {
      try {
        const saved = localStorage.getItem('bai27_warmup_note');
        if (saved) noteInput.value = saved;
      } catch (e) {}
      saveBtn.addEventListener('click', function () {
        try {
          localStorage.setItem('bai27_warmup_note', noteInput.value.trim());
        } catch (e) {}
        feedback.textContent = noteInput.value.trim()
          ? 'Đã lưu ý kiến của em. Cùng khám phá các công cụ vẽ trong GIMP ngay bên dưới!'
          : 'Hãy nhập một vài dòng suy nghĩ của em trước khi lưu nhé.';
      });
    }

    initFig272Demo();
    initFig274Demo();
    setupScrollTracking();
  };
})();
