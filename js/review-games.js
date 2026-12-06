(function () {
  'use strict';

  window.Bai27 = window.Bai27 || {};

  const GAME_MODES = [
    { id: 'quiz', label: '1. Trắc nghiệm tình huống (12 câu)' },
    { id: 'memory', label: '2. Lật hình trí nhớ (8 cặp)' },
    { id: 'crossword', label: '3. Ô chữ Tin học' },
    { id: 'matching', label: '4. Nối ô ghép cặp (2 vòng)' },
    { id: 'arcade', label: '5. Mini Game: Xưởng phục chế 60s' }
  ];

  // ==================== 1. TRẮC NGHIỆM TÌNH HUỐNG ====================
  const QUIZ_QUESTIONS = [
    {
      q: 'Trong quay phim kĩ xảo (Hoạt động 1), việc đặt nhân vật trước phông nền xanh nhằm mục đích chính là gì?',
      options: [
        'Tăng độ sáng cho gương mặt nhân vật khi quay thiếu sáng.',
        'Dễ dàng tách bỏ vùng nền thành trong suốt để ghép nhân vật lên lớp ảnh nền khác.',
        'Giúp tệp video có dung lượng nhỏ hơn khi xuất bản.',
        'Để khỏi cần sử dụng lớp ảnh (Layer) trong phần mềm.'
      ],
      ans: 1,
      explain: 'Phông xanh đồng nhất giúp tách riêng lớp nền, từ đó lồng ghép nhân vật sang bối cảnh khác mà không làm ảnh hưởng đến nhân vật.'
    },
    {
      q: 'Quan sát Hình 27.2 trong SGK (lớp LSC và SK có biểu tượng con mắt, lớp Org không có; lớp SK được tô sáng chọn), nhận định nào đúng?',
      options: [
        'Cả 3 lớp đều hiển thị, lớp Org đang được chỉnh sửa.',
        'Lớp LSC và SK được hiển thị, lớp Org bị ẩn; đang chỉnh sửa trên lớp SK.',
        'Chỉ duy nhất lớp SK được hiển thị.',
        'Lớp Org nằm trên cùng nên che hết hai lớp còn lại.'
      ],
      ans: 1,
      explain: 'Biểu tượng con mắt cho biết lớp đang hiển thị (LSC và SK). Lớp được tô nền chọn là lớp đang thao tác (SK).'
    },
    {
      q: 'Trong GIMP, công cụ vẽ được cung cấp trong bảng chọn Tools → Paint Tools chia thành 3 nhóm nào?',
      options: [
        'Vẽ thêm (Brush, Bucket Fill, Gradient); Tẩy (Eraser); Vẽ bằng vùng chọn (Clone, Healing).',
        'Cắt ảnh, Xoay ảnh, Đổi kích thước.',
        'Chỉnh sáng tối, Cân bằng màu, Đổi tông màu.',
        'Tạo lớp, Gộp lớp, Xoá lớp.'
      ],
      ans: 0,
      explain: 'Bảng 27.1 và mục 2 chia các công cụ vẽ thành 3 nhóm: vẽ thêm, tẩy (Eraser) và vẽ bằng vùng chọn (Clone, Healing).'
    },
    {
      q: 'Điểm khác nhau cơ bản giữa hai công cụ Clone và Healing là gì?',
      options: [
        'Clone không cần lấy vùng nguồn bằng Ctrl+Click, còn Healing thì cần.',
        'Clone sao chép chính xác điểm ảnh vùng nguồn; Healing kết hợp hoà trộn vùng nguồn với điểm ảnh tại vùng đích.',
        'Healing chỉ dùng để tô chuyển sắc, còn Clone dùng để tẩy trong suốt.',
        'Không có điểm khác nhau, chỉ khác biểu tượng.'
      ],
      ans: 1,
      explain: 'Clone sao chép nguyên vẹn điểm ảnh nguồn, còn Healing kết hợp (hoà trộn) giữa vùng chọn nguồn và vùng cần chỉnh sửa.'
    },
    {
      q: 'Khi dùng công cụ Eraser tẩy trên một lớp ảnh KHÔNG có kênh Alpha, kết quả tại vị trí tẩy sẽ là gì?',
      options: [
        'Xuất hiện lưới ô vuông xám – đen trong suốt.',
        'Nhìn xuyên xuống lớp ảnh nằm ngay bên dưới.',
        'Xuất hiện màu nền (Background) đang thiết lập.',
        'Tự động chuyển sang màu đen cố định.'
      ],
      ans: 2,
      explain: 'Nếu lớp không có kênh alpha, điểm bị tẩy bằng Eraser sẽ hiện màu nền (Background). Chỉ khi có kênh alpha mới thành trong suốt.'
    },
    {
      q: 'Có 3 lớp xếp từ trên xuống dưới: Lớp 1 (bông hoa), Lớp 2 (quả táo), Lớp 3 (chiếc bàn). Chỉ riêng Lớp 2 có kênh Alpha và cả 3 lớp có Opacity = 100%. Khi bật cả 3 lớp, em thấy gì?',
      options: [
        'Thấy cả bông hoa, quả táo và chiếc bàn chồng lên nhau.',
        'Chỉ thấy quả táo.',
        'Chỉ thấy bông hoa của Lớp 1.',
        'Chỉ thấy chiếc bàn của Lớp 3.'
      ],
      ans: 2,
      explain: 'Lớp 1 nằm trên cùng, độ mờ 100% và KHÔNG có kênh alpha nên che kín toàn bộ các lớp phía dưới.'
    },
    {
      q: 'Trong Nhiệm vụ 1, khi xoá vạch đen nằm sát tán lá cây thông, vì sao SGK khuyên dùng Clone cỡ nhỏ (10) thay cho Healing?',
      options: [
        'Vì Healing không hoạt động được trên màu đen.',
        'Vì Healing sẽ hoà trộn với màu xanh đậm của lá cây làm viền bị nhoè và lem màu.',
        'Vì Clone tự động nhận diện lá cây mà không cần lấy vùng nguồn.',
        'Vì Healing chỉ vẽ được đường thẳng.'
      ],
      ans: 1,
      explain: 'Do nền trời và lá cây khác biệt hoàn toàn nên Healing sẽ kéo theo sắc lá cây vào vùng trời, gây hiện tượng viền bị nhoè (Hình 27.7b).'
    },
    {
      q: 'Trong Nhiệm vụ 2, bước đầu tiên sau khi mở ảnh cánh đồng hoa (Hình 27.8) ta nhân bản lớp gốc thành lớp phong_canh để làm gì?',
      options: [
        'Để phần mềm tự động thêm kênh Alpha cho ảnh.',
        'Để làm việc trên bản sao phong_canh mà không làm hỏng lớp ảnh gốc.',
        'Để đổi kích thước bức ảnh lên gấp đôi.',
        'Để hợp nhất các lớp ảnh lại với nhau.'
      ],
      ans: 1,
      explain: 'Nhân bản (Duplicate layer) thành phong_canh giúp giữ nguyên ảnh gốc làm phương án dự phòng an toàn.'
    },
    {
      q: 'Trong Nhiệm vụ 2, hai mã màu HTML notation dùng cho màu nổi và màu nền để tô chuyển sắc bầu trời xanh lam là gì?',
      options: [
        'ff0000 và 00ff00',
        '4b9dde và c1e6fb',
        '000000 và ffffff',
        'e1e100 và 647d7d'
      ],
      ans: 1,
      explain: 'SGK hướng dẫn nhập hai mã màu xanh lam 4b9dde và c1e6fb vào ô HTML notation rồi kéo Gradient thẳng đứng từ trên xuống.'
    },
    {
      q: 'Luyện tập 1: Nếu thực hiện các bước vẽ nền trời (từ bước 5 đến bước 9 của NV2) trước khi tách trời trên lớp trên, khi bật hiển thị cả ba lớp ta thu được gì?',
      options: [
        'Thu được bầu trời xanh lam mới ngay lập tức.',
        'Vẫn chỉ thấy bức ảnh cánh đồng hoa nền trời xám ban đầu vì lớp trên chưa bị xoá phần trời.',
        'Toàn bộ ảnh biến thành lưới ô vuông trong suốt.',
        'Chỉ thấy nền trời xanh mà mất hết hoa.'
      ],
      ans: 1,
      explain: 'Chưa xoá phần trời trên lớp trên (và lớp gốc không có alpha) thì các lớp phía trên sẽ che kín lớp bau_troi bên dưới.'
    },
    {
      q: 'Luyện tập 2: Đặt màu nổi RGB(100,125,125) và màu nền RGB(225,225,0). Nếu khoanh chọn trời và chọn Edit → Clear ngay trên lớp ảnh gốc ban đầu (chưa thêm Alpha) thì vùng trời sẽ ra sao?',
      options: [
        'Trở thành lưới ô vuông trong suốt.',
        'Biến thành màu xám RGB(100,125,125).',
        'Được lấp bằng màu nền vàng RGB(225,225,0).',
        'Không có bất kì thay đổi nào.'
      ],
      ans: 2,
      explain: 'Lớp ảnh gốc ban đầu chưa có kênh Alpha nên Edit → Clear sẽ tô vùng chọn bằng màu nền (Background) là màu vàng RGB(225,225,0).'
    },
    {
      q: 'Luyện tập 3: Để dùng công cụ Clone sao chép gọn gàng lên một vùng ảnh hình chữ nhật mà không bị bo tròn góc, em nên chọn đầu cọ nào?',
      options: [
        'Đầu cọ tròn mềm cỡ lớn.',
        'Đầu cọ hình vuông hoặc hình chữ nhật (Square / Block).',
        'Đầu cọ hình ngôi sao.',
        'Bất kì đầu cọ nào cũng cho cạnh vuông sắc nét.'
      ],
      ans: 1,
      explain: 'Chọn đầu cọ hình vuông hoặc chữ nhật giúp phủ khít các góc và cạnh thẳng của vùng ảnh hình chữ nhật.'
    }
  ];

  // ==================== 2. MEMORY FLIP CARDS ====================
  const MEMORY_PAIRS = [
    { id: 'brush', term: 'Paint Brush', desc: 'Vẽ thêm nét lên lớp đang chọn (chọn kiểu cọ ở Brushes)' },
    { id: 'bucket', term: 'Bucket Fill', desc: 'Tô màu vùng chọn (mặc định dùng màu nổi Foreground)' },
    { id: 'gradient', term: 'Gradient', desc: 'Tô màu chuyển sắc (mặc định từ màu nổi sang màu nền)' },
    { id: 'eraser', term: 'Eraser', desc: 'Xoá điểm ảnh (trong suốt nếu có Alpha, màu nền nếu không)' },
    { id: 'clone', term: 'Clone', desc: 'Sao chép chính xác điểm ảnh vùng nguồn (Ctrl + Click)' },
    { id: 'healing', term: 'Healing', desc: 'Sao chép kết hợp hoà trộn vùng nguồn và điểm ảnh cần sửa' },
    { id: 'alpha', term: 'Add Alpha Channel', desc: 'Thêm kênh độ trong suốt cho lớp ảnh đang chọn' },
    { id: 'picker', term: 'Color Picker', desc: 'Lấy mẫu màu trực tiếp từ một điểm ảnh trên hình' }
  ];

  // ==================== 3. CROSSWORD (Verified CHINHSUA at col 6) ====================
  const CW_KEY_COL = 6;
  const CW_TOTAL_COLS = 13;
  const CW_ROWS = [
    { word: 'CLONE', startCol: 6, clue: 'Công cụ sao chép chính xác điểm ảnh từ vùng nguồn (giữ Ctrl + nháy chuột).' },
    { word: 'HEALING', startCol: 6, clue: 'Công cụ xoá khuyết điểm bằng cách kết hợp vùng nguồn với vùng cần sửa.' },
    { word: 'OPACITY', startCol: 2, clue: 'Thuộc tính quy định độ mờ / độ trong suốt của một lớp ảnh (0–100%).' },
    { word: 'GRADIENT', startCol: 0, clue: 'Công cụ tô màu chuyển sắc mượt mà (dùng trong bước vẽ nền trời NV2).' },
    { word: 'ALPHA', startCol: 3, clue: 'Tên kênh quy định vùng điểm ảnh trong suốt ngoài 3 kênh R, G, B.' },
    { word: 'ERASER', startCol: 3, clue: 'Công cụ tẩy xoá điểm ảnh trên lớp đang chọn hoặc trong vùng chọn.' },
    { word: 'BUCKET', startCol: 5, clue: 'Tên ngắn gọn của công cụ thùng sơn (… Fill) dùng tô màu vùng chọn.' },
    { word: 'LAYER', startCol: 5, clue: 'Khái niệm “lớp ảnh” trong GIMP giúp xử lí riêng từng phần của bức ảnh.' }
  ];

  // ==================== 4. MATCHING PAIRS (2 ROUNDS) ====================
  const MATCH_ROUNDS = [
    {
      title: 'Vòng 1: Nối tên công cụ vẽ (Bảng 27.1) với đặc điểm sử dụng',
      pairs: [
        { id: 'm1', left: 'Paint Brush', right: 'Vẽ thêm nét lên lớp đang chọn; đổi kiểu đầu cọ ở Brushes' },
        { id: 'm2', left: 'Bucket Fill', right: 'Tô kín màu vùng chọn; chỉnh được Fill Type và Affected Area' },
        { id: 'm3', left: 'Gradient', right: 'Kéo thả tạo dải màu chuyển từ màu nổi sang màu nền' },
        { id: 'm4', left: 'Eraser', right: 'Xoá thành màu nền nếu không Alpha, thành lưới trong suốt nếu có Alpha' },
        { id: 'm5', left: 'Clone', right: 'Giữ Ctrl chọn vùng nguồn rồi sao chép chính xác, giữ viền nét' },
        { id: 'm6', left: 'Healing', right: 'Sao chép hoà trộn với điểm ảnh xung quanh, mịn trên nền đồng nhất' }
      ]
    },
    {
      title: 'Vòng 2: Nối tình huống thực hành với thao tác đúng trong GIMP',
      pairs: [
        { id: 's1', left: 'Xoá vạch đen sát tán lá cây không bị lem màu', right: 'Chọn Clone với kích thước cọ nhỏ (khoảng 10)' },
        { id: 's2', left: 'Xoá dây điện giữa nền trời xanh rộng', right: 'Chọn Healing với cọ đầu tròn cỡ lớn (khoảng 300)' },
        { id: 's3', left: 'Bảo toàn ảnh gốc trước khi cắt nền trời NV2', right: 'Duplicate Layer thành lớp phong_canh' },
        { id: 's4', left: 'Làm cho phần bầu trời vừa cắt trở nên trong suốt', right: 'Add Alpha Channel cho phong_canh rồi Edit → Clear' },
        { id: 's5', left: 'Tô nền trời mới mà không đè lên bông hoa', right: 'Tạo New Layer bau_troi nằm dưới lớp phong_canh' },
        { id: 's6', left: 'Lấy đúng mã màu da hoặc màu lá trực tiếp từ ảnh', right: 'Dùng công cụ ống hút màu Color Picker' }
      ]
    }
  ];

  // ==================== 5. MINI GAME ARCADE SCENARIOS ====================
  const ARCADE_SCENES = [
    {
      badge: 'Tình huống 1',
      title: 'Dây điện vắt ngang bầu trời xanh thoáng đãng',
      hint: 'Khách hàng muốn xoá sợi dây điện mảnh nằm giữa nền trời chuyển màu mượt.',
      visual: 'sky_wire',
      options: ['Healing (cọ lớn)', 'Bucket Fill', 'Gradient', 'Remove Alpha'],
      ans: 0
    },
    {
      badge: 'Tình huống 2',
      title: 'Vạch đen nằm sát ranh giới tán lá cây thông',
      hint: 'Dùng Healing làm viền trời bị lem màu xanh lá! Cần công cụ nào giữ ranh giới sắc nét?',
      visual: 'tree_bar',
      options: ['Healing (cọ 300)', 'Clone (cọ nhỏ 10)', 'Gradient', 'Paint Brush trắng'],
      ans: 1
    },
    {
      badge: 'Tình huống 3',
      title: 'Muốn cắt bỏ trời xám để nhìn thấy lớp bau_troi bên dưới',
      hint: 'Lớp phong_canh vừa nhân bản chưa nhìn xuyên qua được khi tẩy!',
      visual: 'add_alpha',
      options: ['Add Alpha Channel', 'Remove Alpha Channel', 'Tăng Opacity lên 100%', 'Color Picker'],
      ans: 0
    },
    {
      badge: 'Tình huống 4',
      title: 'Tạo bầu trời chuyển sắc từ #4b9dde xuống #c1e6fb',
      hint: 'Em đã đặt đúng Foreground và Background. Công cụ nào kéo dọc để tô chuyển sắc?',
      visual: 'sky_grad',
      options: ['Eraser', 'Clone', 'Gradient', 'Free Select'],
      ans: 2
    },
    {
      badge: 'Tình huống 5',
      title: 'Khoanh chọn vùng bầu trời có hình dáng tự do uốn theo hàng cây',
      hint: 'Trước khi bấm Edit → Clear ở Nhiệm vụ 2, cần chọn công cụ khoanh vùng nào?',
      visual: 'free_select',
      options: ['Free Select', 'Bucket Fill', 'Paint Brush', 'Healing'],
      ans: 0
    },
    {
      badge: 'Tình huống 6',
      title: 'Cần sao chép chính xác lên vùng ảnh hình chữ nhật',
      hint: 'Để 4 góc sao chép vuông vức (Luyện tập 3), chọn đầu cọ nào?',
      visual: 'square_brush',
      options: ['Đầu cọ vuông / chữ nhật', 'Đầu cọ tròn mềm', 'Ống hút màu', 'Gradient tròn'],
      ans: 0
    },
    {
      badge: 'Tình huống 7',
      title: 'Tẩy trên lớp gốc không Alpha khi Background là vàng (225,225,0)',
      hint: 'Vùng bị tẩy bằng Eraser hoặc Edit → Clear sẽ biến thành gì?',
      visual: 'bg_yellow',
      options: ['Trong suốt', 'Màu vàng (màu nền)', 'Màu đen', 'Lưới xám trắng'],
      ans: 1
    },
    {
      badge: 'Tình huống 8',
      title: 'Xoá vết mụn nhỏ ở giữa vùng má chuyển sáng tự nhiên',
      hint: 'Vùng xung quanh da đồng màu và không sát viền tóc. Công cụ nào hoà trộn mịn nhất?',
      visual: 'skin_heal',
      options: ['Healing', 'Bucket Fill', 'Gradient', 'Eraser'],
      ans: 0
    }
  ];

  // ==================== RENDERERS ====================
  let activeMode = 'quiz';

  function updateModeButtons() {
    const prog = window.Bai27.getProgress();
    document.querySelectorAll('#games-subnav .game-mode-btn').forEach((btn) => {
      const id = btn.dataset.mode;
      btn.classList.toggle('is-active', id === activeMode);
      const badge = btn.querySelector('.game-badge-done');
      if (badge) badge.hidden = !prog.games[id];
    });
  }

  // --- Mode 1: Quiz ---
  let quizIdx = 0, quizScore = 0, quizAnswered = false;
  function renderQuiz(stage) {
    if (quizIdx >= QUIZ_QUESTIONS.length) {
      window.Bai27.markGameDone('quiz');
      updateModeButtons();
      stage.innerHTML = `
        <div style="text-align:center; padding: 20px 10px;">
          <h2 style="margin-top:0; color:var(--teal-dark);">Hoàn thành Trắc nghiệm tình huống!</h2>
          <p style="font-size:20px; font-weight:800;">Điểm của em: ${quizScore} / ${QUIZ_QUESTIONS.length}</p>
          <p style="color:var(--ink-muted);">${quizScore >= 10 ? 'Xuất sắc! Em đã nắm rất vững lý thuyết và thực hành Bài 27.' : 'Em hãy xem lại những câu chưa đúng ở phần Lý thuyết hoặc thử lại nhé!'}</p>
          <button type="button" class="btn btn-teal" id="quiz-restart-btn">Làm lại từ đầu</button>
        </div>
      `;
      document.getElementById('quiz-restart-btn').addEventListener('click', () => {
        quizIdx = 0; quizScore = 0; quizAnswered = false;
        renderQuiz(stage);
      });
      return;
    }

    const q = QUIZ_QUESTIONS[quizIdx];
    const pct = Math.round((quizIdx / QUIZ_QUESTIONS.length) * 100);
    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
        <strong>Câu ${quizIdx + 1} / ${QUIZ_QUESTIONS.length}</strong>
        <span style="color:var(--teal-dark); font-weight:700;">Đúng: ${quizScore}</span>
      </div>
      <div class="progress-track" style="margin-bottom:18px;"><div class="progress-fill" style="width:${pct}%"></div></div>
      <h3 style="margin:0 0 12px; font-size:18px;">${q.q}</h3>
      <div class="quiz-options" id="quiz-options-list">
        ${q.options.map((opt, i) => `
          <button type="button" class="quiz-option" data-opt="${i}">
            <strong>${String.fromCharCode(65 + i)}.</strong>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
      <div id="quiz-feedback" class="reveal-answer" hidden></div>
      <div style="margin-top:14px; text-align:right;">
        <button type="button" class="btn btn-teal" id="quiz-next-btn" hidden>Câu tiếp theo →</button>
      </div>
    `;

    quizAnswered = false;
    const list = document.getElementById('quiz-options-list');
    const fb = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('quiz-next-btn');

    list.addEventListener('click', (ev) => {
      if (quizAnswered) return;
      const btn = ev.target.closest('[data-opt]');
      if (!btn) return;
      quizAnswered = true;
      const chosen = Number(btn.dataset.opt);
      const isRight = chosen === q.ans;
      if (isRight) quizScore++;

      Array.from(list.children).forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.ans) b.classList.add('is-correct');
        else if (idx === chosen && !isRight) b.classList.add('is-wrong');
      });

      fb.hidden = false;
      fb.innerHTML = `<strong>${isRight ? 'Chính xác!' : 'Chưa đúng.'}</strong> ${q.explain}`;
      nextBtn.hidden = false;
    });

    nextBtn.addEventListener('click', () => {
      quizIdx++;
      renderQuiz(stage);
    });
  }

  // --- Mode 2: Memory Flip ---
  let memState = null;
  function renderMemory(stage) {
    const cards = [];
    MEMORY_PAIRS.forEach((p) => {
      cards.push({ pairId: p.id, kind: 'term', text: p.term });
      cards.push({ pairId: p.id, kind: 'desc', text: p.desc });
    });
    // Shuffle
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    memState = { cards, flipped: [], matched: new Set(), moves: 0, locked: false, startTime: Date.now() };

    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h3 style="margin:0;">Lật hình trí nhớ: Công cụ &amp; Thao tác GIMP</h3>
          <p style="margin:4px 0 0; color:var(--ink-muted); font-size:14px;">Lật từng cặp thẻ gồm <strong>Tên công cụ/thao tác</strong> khớp với <strong>Chức năng</strong> tương ứng.</p>
        </div>
        <div style="display:flex; gap:12px; align-items:center;">
          <span id="mem-stats" style="font-weight:700; color:var(--teal-dark);">Số lượt lật: 0 • Đã ghép: 0/8</span>
          <button type="button" class="btn btn-sm" id="mem-reset-btn">Trộn lại</button>
        </div>
      </div>
      <div class="memory-grid" id="memory-grid">
        ${cards.map((c, idx) => `
          <button type="button" class="memory-card" data-idx="${idx}">
            <div class="memory-card-inner">
              <div class="memory-face memory-front">${c.kind === 'term' ? 'Công cụ / Lệnh' : 'Chức năng'}</div>
              <div class="memory-face memory-back"><strong>${c.text}</strong></div>
            </div>
          </button>
        `).join('')}
      </div>
      <div id="mem-win-msg" class="callout-remember" hidden></div>
    `;

    const grid = document.getElementById('memory-grid');
    const stats = document.getElementById('mem-stats');
    const winMsg = document.getElementById('mem-win-msg');

    document.getElementById('mem-reset-btn').addEventListener('click', () => renderMemory(stage));

    grid.addEventListener('click', (ev) => {
      const cardEl = ev.target.closest('.memory-card');
      if (!cardEl || memState.locked) return;
      const idx = Number(cardEl.dataset.idx);
      if (memState.flipped.includes(idx) || memState.matched.has(memState.cards[idx].pairId)) return;

      cardEl.classList.add('is-flipped');
      memState.flipped.push(idx);

      if (memState.flipped.length === 2) {
        memState.moves++;
        const [a, b] = memState.flipped;
        const ca = memState.cards[a];
        const cb = memState.cards[b];
        if (ca.pairId === cb.pairId) {
          memState.matched.add(ca.pairId);
          grid.children[a].classList.add('is-matched');
          grid.children[b].classList.add('is-matched');
          memState.flipped = [];
          if (memState.matched.size === MEMORY_PAIRS.length) {
            const secs = Math.round((Date.now() - memState.startTime) / 1000);
            const stars = memState.moves <= 14 ? '★★★' : (memState.moves <= 20 ? '★★☆' : '★☆☆');
            winMsg.hidden = false;
            winMsg.textContent = `Hoàn thành ghép đủ 8 cặp trong ${memState.moves} lượt (${secs} giây) — Xếp hạng: ${stars}!`;
            window.Bai27.markGameDone('memory');
            updateModeButtons();
          }
        } else {
          memState.locked = true;
          setTimeout(() => {
            grid.children[a].classList.remove('is-flipped');
            grid.children[b].classList.remove('is-flipped');
            memState.flipped = [];
            memState.locked = false;
          }, 700);
        }
        stats.textContent = `Số lượt lật: ${memState.moves} • Đã ghép: ${memState.matched.size}/8`;
      }
    });
  }

  // --- Mode 3: Crossword ---
  function renderCrossword(stage) {
    let gridHtml = `<div class="cw-grid" style="grid-template-columns: repeat(${CW_TOTAL_COLS}, 34px);">`;
    for (let r = 0; r < CW_ROWS.length; r++) {
      const row = CW_ROWS[r];
      for (let c = 0; c < CW_TOTAL_COLS; c++) {
        const letterIdx = c - row.startCol;
        const hasCell = letterIdx >= 0 && letterIdx < row.word.length;
        if (!hasCell) {
          gridHtml += `<div class="cw-cell is-empty"></div>`;
        } else {
          const isKey = c === CW_KEY_COL;
          gridHtml += `
            <div class="cw-cell ${isKey ? 'is-key-col' : ''}" data-r="${r}" data-c="${c}">
              ${letterIdx === 0 ? `<span class="cw-row-num">${r + 1}</span>` : ''}
              <input class="cw-input" maxlength="1" data-r="${r}" data-c="${c}" aria-label="Hàng ${r + 1} ô ${letterIdx + 1}" />
            </div>
          `;
        }
      }
    }
    gridHtml += `</div>`;

    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h3 style="margin:0;">Ô chữ Tin học (8 hàng ngang &amp; từ khoá dọc)</h3>
          <p style="margin:4px 0 0; color:var(--ink-muted); font-size:14px;">Nhập các từ tiếng Anh không dấu (in hoa). Cột màu vàng tạo thành từ khoá gồm 8 chữ cái.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-teal" id="cw-check-btn">Kiểm tra</button>
          <button type="button" class="btn btn-sm" id="cw-hint-btn">Gợi ý 1 chữ</button>
          <button type="button" class="btn btn-sm btn-outline" id="cw-solve-btn">Xem đáp án</button>
        </div>
      </div>
      <div class="crossword-layout">
        <div>${gridHtml}</div>
        <div>
          <h4 style="margin:0 0 10px;">Gợi ý 8 hàng ngang:</h4>
          <ol style="margin:0; padding-left:20px; display:flex; flex-direction:column; gap:8px; font-size:14px;">
            ${CW_ROWS.map((row, idx) => `<li><strong>Hàng ${idx + 1} (${row.word.length} chữ):</strong> ${row.clue}</li>`).join('')}
          </ol>
          <div id="cw-status-msg" class="reveal-answer" hidden style="margin-top:12px;"></div>
        </div>
      </div>
    `;

    const inputs = Array.from(stage.querySelectorAll('.cw-input'));
    const statusEl = document.getElementById('cw-status-msg');

    inputs.forEach((inp, idx) => {
      inp.addEventListener('input', () => {
        inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, '');
        inp.parentElement.classList.remove('is-correct', 'is-wrong');
        if (inp.value && idx + 1 < inputs.length && inputs[idx + 1].dataset.r === inp.dataset.r) {
          inputs[idx + 1].focus();
        }
      });
      inp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Backspace' && !inp.value && idx - 1 >= 0 && inputs[idx - 1].dataset.r === inp.dataset.r) {
          inputs[idx - 1].focus();
        }
      });
    });

    document.getElementById('cw-check-btn').addEventListener('click', () => {
      let correctRows = 0;
      CW_ROWS.forEach((row, r) => {
        const rowInputs = inputs.filter((x) => Number(x.dataset.r) === r);
        const val = rowInputs.map((x) => x.value || ' ').join('');
        const ok = val === row.word;
        if (ok) correctRows++;
        rowInputs.forEach((x, i) => {
          x.parentElement.classList.remove('is-correct', 'is-wrong');
          if (x.value) {
            x.parentElement.classList.add(x.value === row.word[i] ? 'is-correct' : 'is-wrong');
          }
        });
      });
      statusEl.hidden = false;
      if (correctRows === CW_ROWS.length) {
        statusEl.innerHTML = '<strong>Tuyệt vời!</strong> Em đã giải đúng toàn bộ 8 hàng ngang. Từ khoá hàng dọc là <strong>CHINHSUA (Chỉnh sửa)</strong>!';
        window.Bai27.markGameDone('crossword');
        updateModeButtons();
      } else {
        statusEl.textContent = `Đã đúng ${correctRows}/${CW_ROWS.length} hàng. Các ô xanh là đúng chữ, ô đỏ cần kiểm tra lại.`;
      }
    });

    document.getElementById('cw-hint-btn').addEventListener('click', () => {
      const empty = inputs.filter((x) => {
        const r = Number(x.dataset.r);
        const c = Number(x.dataset.c);
        const expected = CW_ROWS[r].word[c - CW_ROWS[r].startCol];
        return x.value !== expected;
      });
      if (!empty.length) return;
      const pick = empty[Math.floor(Math.random() * empty.length)];
      const r = Number(pick.dataset.r);
      const c = Number(pick.dataset.c);
      pick.value = CW_ROWS[r].word[c - CW_ROWS[r].startCol];
      pick.parentElement.classList.add('is-correct');
    });

    document.getElementById('cw-solve-btn').addEventListener('click', () => {
      inputs.forEach((x) => {
        const r = Number(x.dataset.r);
        const c = Number(x.dataset.c);
        x.value = CW_ROWS[r].word[c - CW_ROWS[r].startCol];
        x.parentElement.classList.remove('is-wrong');
        x.parentElement.classList.add('is-correct');
      });
      statusEl.hidden = false;
      statusEl.innerHTML = 'Đáp án từ khoá hàng dọc: <strong>CHINHSUA</strong>.';
    });
  }

  // --- Mode 4: Matching ---
  let matchRoundIdx = 0;
  function renderMatching(stage) {
    const round = MATCH_ROUNDS[matchRoundIdx];
    const leftItems = round.pairs.map((p) => ({ id: p.id, text: p.left }));
    const rightItems = round.pairs.map((p) => ({ id: p.id, text: p.right }));
    for (let i = rightItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rightItems[i], rightItems[j]] = [rightItems[j], rightItems[i]];
    }

    let selectedLeft = null;
    const paired = new Map(); // leftId -> rightId

    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h3 style="margin:0;">${round.title}</h3>
          <p style="margin:4px 0 0; color:var(--ink-muted); font-size:14px;">Chọn một thẻ bên trái rồi chọn thẻ mô tả tương ứng bên phải.</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-sm ${matchRoundIdx === 0 ? 'btn-teal' : ''}" data-round="0">Vòng 1</button>
          <button type="button" class="btn btn-sm ${matchRoundIdx === 1 ? 'btn-teal' : ''}" data-round="1">Vòng 2</button>
        </div>
      </div>
      <div class="match-board" id="match-board">
        <div class="match-col" id="match-left">
          ${leftItems.map((it) => `<button type="button" class="match-card" data-left="${it.id}">${it.text}</button>`).join('')}
        </div>
        <svg class="match-svg" id="match-svg"></svg>
        <div class="match-col" id="match-right">
          ${rightItems.map((it) => `<button type="button" class="match-card" data-right="${it.id}">${it.text}</button>`).join('')}
        </div>
      </div>
      <div id="match-msg" class="reveal-answer" hidden style="margin-top:14px;"></div>
    `;

    stage.querySelectorAll('[data-round]').forEach((b) => {
      b.addEventListener('click', () => {
        matchRoundIdx = Number(b.dataset.round);
        renderMatching(stage);
      });
    });

    const board = document.getElementById('match-board');
    const svg = document.getElementById('match-svg');
    const msgEl = document.getElementById('match-msg');

    function drawLines() {
      const svgRect = svg.getBoundingClientRect();
      if (!svgRect.width) return;
      let lines = '';
      paired.forEach((rid, lid) => {
        const lBtn = board.querySelector(`[data-left="${lid}"]`);
        const rBtn = board.querySelector(`[data-right="${rid}"]`);
        if (!lBtn || !rBtn) return;
        const lr = lBtn.getBoundingClientRect();
        const rr = rBtn.getBoundingClientRect();
        const y1 = lr.top + lr.height / 2 - svgRect.top;
        const y2 = rr.top + rr.height / 2 - svgRect.top;
        lines += `<path d="M 0 ${y1} C ${svgRect.width * 0.5} ${y1}, ${svgRect.width * 0.5} ${y2}, ${svgRect.width} ${y2}" fill="none" stroke="#0B7A75" stroke-width="2.5" />`;
      });
      svg.innerHTML = lines;
    }

    board.addEventListener('click', (ev) => {
      const lBtn = ev.target.closest('[data-left]');
      if (lBtn) {
        const lid = lBtn.dataset.left;
        if (paired.has(lid)) return;
        selectedLeft = lid;
        board.querySelectorAll('[data-left]').forEach((b) => b.classList.toggle('is-selected', b.dataset.left === lid));
        return;
      }
      const rBtn = ev.target.closest('[data-right]');
      if (rBtn && selectedLeft) {
        const rid = rBtn.dataset.right;
        if (selectedLeft === rid) {
          paired.set(selectedLeft, rid);
          board.querySelector(`[data-left="${selectedLeft}"]`).classList.remove('is-selected');
          board.querySelector(`[data-left="${selectedLeft}"]`).classList.add('is-paired');
          rBtn.classList.add('is-paired');
          selectedLeft = null;
          drawLines();
          msgEl.hidden = true;
          if (paired.size === round.pairs.length) {
            msgEl.hidden = false;
            msgEl.innerHTML = `<strong>Chính xác hoàn toàn!</strong> Em đã nối đúng toàn bộ ${round.pairs.length} cặp ở vòng này.`;
            window.Bai27.markGameDone('matching');
            updateModeButtons();
          }
        } else {
          msgEl.hidden = false;
          msgEl.innerHTML = 'Cặp này chưa khớp — hãy đọc kĩ chức năng và thử nối lại nhé!';
          selectedLeft = null;
          board.querySelectorAll('[data-left]').forEach((b) => b.classList.remove('is-selected'));
        }
      }
    });

    window.addEventListener('resize', drawLines);
  }

  // --- Mode 5: Mini Game Arcade ---
  let arcadeTimer = null;
  function drawArcadeThumb(canvas, kind) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    if (kind === 'sky_wire') {
      ctx.fillStyle = '#60A5FA'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 35); ctx.quadraticCurveTo(w / 2, 55, w, 30); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 75); ctx.quadraticCurveTo(w / 2, 95, w, 70); ctx.stroke();
    } else if (kind === 'tree_bar') {
      ctx.fillStyle = '#7DD3FC'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#166534';
      ctx.beginPath(); ctx.moveTo(150, 10); ctx.lineTo(105, 115); ctx.lineTo(195, 115); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.fillRect(45, 62, 82, 11);
    } else if (kind === 'add_alpha') {
      ctx.fillStyle = '#94A3B8'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#EC4899'; ctx.fillRect(0, 82, w, 38);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.fillText('Lớp phong_canh', 48, 52);
    } else if (kind === 'sky_grad') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#4b9dde'); g.addColorStop(1, '#c1e6fb');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(w / 2, 16); ctx.lineTo(w / 2, h - 16); ctx.stroke();
    } else if (kind === 'free_select') {
      ctx.fillStyle = '#CBD5E1'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#0F172A'; ctx.setLineDash([5, 4]); ctx.lineWidth = 2;
      ctx.strokeRect(16, 12, w - 32, 62);
      ctx.setLineDash([]);
    } else if (kind === 'square_brush') {
      ctx.fillStyle = '#E2E8F0'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#0B7A75'; ctx.lineWidth = 3; ctx.strokeRect(60, 28, 90, 65);
    } else if (kind === 'bg_yellow') {
      ctx.fillStyle = '#E1E100'; ctx.fillRect(0, 0, w, 65);
      ctx.fillStyle = '#16A34A'; ctx.fillRect(0, 65, w, 55);
    } else {
      ctx.fillStyle = '#F5C9AE'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#B91C1C'; ctx.beginPath(); ctx.arc(105, 60, 9, 0, Math.PI * 2); ctx.fill();
    }
  }

  function renderArcade(stage) {
    if (arcadeTimer) { clearInterval(arcadeTimer); arcadeTimer = null; }
    stage.innerHTML = `
      <div style="text-align:center; padding:18px;">
        <h3 style="margin-top:0; font-size:21px; color:var(--teal-dark);">Mini Game: Xưởng Phục Chế Ảnh GIMP (60 giây)</h3>
        <p style="max-width:58ch; margin:0 auto 16px; color:var(--ink-muted);">Khách hàng liên tục gửi ảnh cần sửa. Em hãy chọn thật nhanh công cụ hoặc lệnh xử lí chính xác nhất để ghi điểm Combo!</p>
        <button type="button" class="btn btn-amber" id="arcade-start-btn">Bắt đầu thử thách 60s</button>
      </div>
    `;

    document.getElementById('arcade-start-btn').addEventListener('click', () => {
      let timeLeft = 60, hearts = 3, score = 0, streak = 0, qIdx = 0;
      const deck = [...ARCADE_SCENES].sort(() => Math.random() - 0.5);

      function showRound() {
        if (timeLeft <= 0 || hearts <= 0) {
          clearInterval(arcadeTimer);
          const rank = score >= 120 ? 'Chuyên gia Phục chế GIMP' : (score >= 60 ? 'Kỹ thuật viên Thành thạo' : 'Thực tập sinh Đồ hoạ');
          window.Bai27.markGameDone('arcade');
          updateModeButtons();
          stage.innerHTML = `
            <div style="text-align:center; padding:20px;">
              <h2 style="margin-top:0; color:var(--teal-dark);">Hết lượt! Tổng kết Xưởng Phục Chế</h2>
              <p style="font-size:22px; font-weight:800;">Điểm số: ${score} điểm</p>
              <p>Danh hiệu đạt được: <strong style="color:var(--amber);">${rank}</strong></p>
              <button type="button" class="btn btn-teal" id="arcade-replay-btn">Chơi lại lượt mới</button>
            </div>
          `;
          document.getElementById('arcade-replay-btn').addEventListener('click', () => renderArcade(stage));
          return;
        }

        const item = deck[qIdx % deck.length];
        const mult = streak >= 4 ? 3 : (streak >= 2 ? 2 : 1);
        stage.innerHTML = `
          <div class="arcade-hud">
            <span>⏱ Thời gian: <strong id="arc-time">${timeLeft}s</strong></span>
            <span>❤️ Mạng: <strong>${'♥'.repeat(hearts)}${'♡'.repeat(3 - hearts)}</strong></span>
            <span>🔥 Chuỗi đúng: <strong>${streak} (x${mult})</strong></span>
            <span>🏆 Điểm: <strong>${score}</strong></span>
          </div>
          <div class="arcade-scenario-card">
            <canvas id="arc-thumb" width="210" height="120" style="border-radius:8px; border:1px solid var(--border); width:100%;"></canvas>
            <div>
              <span class="activity-badge">${item.badge}</span>
              <h3 style="margin:8px 0 6px;">${item.title}</h3>
              <p style="margin:0; color:var(--ink-muted); font-size:14.5px;">${item.hint}</p>
            </div>
          </div>
          <div class="arcade-options" id="arc-opts">
            ${item.options.map((op, i) => `<button type="button" class="btn" style="padding:13px; justify-content:flex-start;" data-arc-opt="${i}">${op}</button>`).join('')}
          </div>
          <div id="arc-fb" style="margin-top:10px; font-weight:700; min-height:24px;"></div>
        `;
        drawArcadeThumb(document.getElementById('arc-thumb'), item.visual);

        document.getElementById('arc-opts').addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-arc-opt]');
          if (!b) return;
          const chosen = Number(b.dataset.arcOpt);
          const fb = document.getElementById('arc-fb');
          if (chosen === item.ans) {
            streak++;
            const pts = 15 * (streak >= 4 ? 3 : (streak >= 2 ? 2 : 1));
            score += pts;
            fb.style.color = 'var(--success)';
            fb.textContent = `Chuẩn xác! +${pts} điểm`;
          } else {
            streak = 0;
            hearts--;
            fb.style.color = 'var(--danger)';
            fb.textContent = `Chưa đúng! Đáp án đúng là: ${item.options[item.ans]}`;
          }
          qIdx++;
          setTimeout(showRound, 520);
        });
      }

      arcadeTimer = setInterval(() => {
        timeLeft--;
        const tEl = document.getElementById('arc-time');
        if (tEl) tEl.textContent = timeLeft + 's';
        if (timeLeft <= 0) {
          showRound();
        }
      }, 1000);

      showRound();
    });
  }

  function renderActiveGame() {
    const stage = document.getElementById('games-stage');
    if (!stage) return;
    if (arcadeTimer && activeMode !== 'arcade') {
      clearInterval(arcadeTimer);
      arcadeTimer = null;
    }
    updateModeButtons();
    if (activeMode === 'quiz') renderQuiz(stage);
    else if (activeMode === 'memory') renderMemory(stage);
    else if (activeMode === 'crossword') renderCrossword(stage);
    else if (activeMode === 'matching') renderMatching(stage);
    else if (activeMode === 'arcade') renderArcade(stage);
  }

  window.Bai27.initGames = function () {
    const root = document.getElementById('games-root');
    if (!root) return;

    root.innerHTML = `
      <div class="games-shell">
        <div class="games-subnav" id="games-subnav" role="tablist" aria-label="Chọn hình thức ôn tập">
          ${GAME_MODES.map((m) => `
            <button type="button" class="game-mode-btn ${m.id === activeMode ? 'is-active' : ''}" data-mode="${m.id}">
              <span>${m.label}</span>
              <span class="game-badge-done" hidden>✓</span>
            </button>
          `).join('')}
        </div>
        <div class="game-stage" id="games-stage"></div>
      </div>
    `;

    document.getElementById('games-subnav').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-mode]');
      if (!btn) return;
      activeMode = btn.dataset.mode;
      renderActiveGame();
      if (typeof window.Bai27.teacherNotify === 'function') {
        window.Bai27.teacherNotify('game_mode', { mode: activeMode });
      }
    });

    renderActiveGame();
  };

  window.Bai27.onGamesTabShown = function () {
    updateModeButtons();
  };
})();
