(function () {
  'use strict';

  window.Bai27 = window.Bai27 || {};

  const CHAPTER_COACH = {
    ch1: {
      mood: 'explaining',
      comment: 'Chào em! Ở phần mở đầu này, hãy chú ý vì sao quay phim kĩ xảo cần phông xanh đồng nhất nhé — đó chính là tiền đề để hiểu về tách lớp ảnh (Layer).',
      question: 'Mục đích chính của phông nền xanh trong Hoạt động 1 là gì?',
      options: [
        'Tăng độ sáng khung hình',
        'Dễ tách bỏ nền để ghép lên lớp bối cảnh khác',
        'Làm giảm dung lượng tệp video'
      ],
      ans: 1,
      praise: 'Chính xác! Phông nền xanh đồng nhất giúp tách chủ thể sang một lớp ảnh nền mới mà không làm hỏng nhân vật.'
    },
    ch2: {
      mood: 'explaining',
      comment: 'Trong GIMP, em hãy nhớ quy tắc: các lớp hiển thị xếp chồng từ dưới lên trên, còn biểu tượng con mắt quyết định lớp nào được nhìn thấy.',
      question: 'Trong Hình 27.2 (LSC và SK bật mắt, Org tắt mắt), lớp nào bị ẩn?',
      options: [
        'Lớp LSC',
        'Lớp SK',
        'Lớp Org'
      ],
      ans: 2,
      praise: 'Đúng rồi! Lớp Org không có biểu tượng con mắt nên đang bị ẩn, còn SK đang được chọn để chỉnh sửa.'
    },
    ch3: {
      mood: 'thinking',
      comment: 'Đây là phần trọng tâm về Bảng 27.1! Hãy phân biệt thật rõ hai công cụ dễ nhầm là Clone và Healing nhé.',
      question: 'Công cụ nào sao chép kết hợp hoà trộn vùng nguồn với màu sắc vùng cần sửa?',
      options: [
        'Healing',
        'Clone',
        'Bucket Fill'
      ],
      ans: 0,
      praise: 'Tuyệt vời! Healing kết hợp hoà trộn mượt mà, còn Clone sao chép nguyên vẹn điểm ảnh nguồn.'
    },
    ch4: {
      mood: 'explaining',
      comment: 'Hãy nhớ ví von của cô: lớp có kênh Alpha giống tấm kính trong suốt, còn lớp không Alpha giống tờ giấy đục!',
      question: 'Khi dùng Eraser xoá trên lớp KHÔNG có kênh Alpha, vùng xoá sẽ hiện gì?',
      options: [
        'Lưới ô vuông xám – đen trong suốt',
        'Màu nền (Background) đang chọn',
        'Nhìn xuyên xuống lớp bên dưới'
      ],
      ans: 1,
      praise: 'Chuẩn xác! Vì không có kênh Alpha nên điểm ảnh bị xoá sẽ mang màu nền (Background).'
    },
    ch5: {
      mood: 'thinking',
      comment: 'Ở Nhiệm vụ 1, khi xoá vạch đen sát tán lá cây thông, nếu dùng nhầm Healing thì viền trời sẽ bị lem màu xanh lá đấy!',
      question: 'Để xoá vạch đen sát lá cây ở NV1 mà không bị nhoè viền, ta nên dùng gì?',
      options: [
        'Healing với cọ lớn 300',
        'Clone với cọ nhỏ khoảng 10',
        'Bucket Fill màu xanh'
      ],
      ans: 1,
      praise: 'Quá chuẩn! Dùng Clone cỡ nhỏ (10) giúp giữ đường biên giữa bầu trời và lá cây thật sắc nét.',
      jumpScenario: 'nv1',
      jumpLabel: 'Thực hành ngay NV1'
    },
    ch6: {
      mood: 'celebrating',
      comment: 'Nhiệm vụ 2 là bài tổng hợp cả Layer, Alpha, Free Select và Gradient! Nhớ đặt lớp bau_troi nằm DƯỚI lớp phong_canh nhé.',
      question: 'Vì sao bước 1 của NV2 phải nhân bản ảnh gốc thành lớp phong_canh?',
      options: [
        'Để bảo toàn ảnh gốc, sửa trên bản sao',
        'Vì GIMP không cho sửa ảnh gốc',
        'Để tự động tô màu Gradient'
      ],
      ans: 0,
      praise: 'Chính xác! Nhân bản (Duplicate Layer) luôn là thói quen chuyên nghiệp giúp giữ an toàn cho ảnh gốc.',
      jumpScenario: 'nv2',
      jumpLabel: 'Thực hành ngay NV2'
    },
    ch7: {
      mood: 'celebrating',
      comment: 'Chúng ta đã đi hết 7 chương! Em hãy thử trả lời câu hỏi tổng kết nhanh bên dưới trước khi qua mục Trò chơi ôn tập nhé.',
      question: 'Để dùng Clone sao chép gọn gàng lên vùng ảnh hình chữ nhật (Luyện tập 3), nên chọn đầu cọ nào?',
      options: [
        'Đầu cọ tròn mềm',
        'Đầu cọ hình vuông hoặc hình chữ nhật',
        'Không cần chọn đầu cọ'
      ],
      ans: 1,
      praise: 'Xuất sắc! Đầu cọ vuông/chữ nhật giúp khớp khít các cạnh thẳng của vùng chữ nhật.'
    }
  };

  const QUICK_FAQS = [
    {
      label: 'Clone ≠ Healing?',
      answer: 'Clone sao chép chính xác từng điểm ảnh vùng nguồn nên giữ viền sắc nét (dùng khi sát lá cây). Healing kết hợp hoà trộn với điểm ảnh xung quanh nên rất mượt trên nền trời rộng hoặc vùng da đều màu.'
    },
    {
      label: 'Kênh Alpha là gì?',
      answer: 'Ngoài 3 kênh R, G, B, kênh Alpha quy định độ trong suốt. Lớp có Alpha giống tấm kính trong (tẩy bằng Eraser sẽ nhìn xuyên xuống lớp dưới); lớp không có Alpha giống tờ giấy đục (tẩy ra màu nền).'
    },
    {
      label: 'Tại sao nhân bản NV2?',
      answer: 'Bước 1 NV2 chọn Duplicate Layer thành phong_canh để giữ nguyên ảnh gốc ở lớp dưới cùng, tránh lỡ tay làm hỏng dữ liệu ban đầu.'
    },
    {
      label: 'Xoá khi không có Alpha?',
      answer: 'Khi lớp gốc chưa có Alpha mà dùng Eraser hoặc Edit → Clear, vùng xoá sẽ được lấp bằng Màu nền (Background) — ví dụ màu vàng RGB(225,225,0) trong Luyện tập 2!'
    },
    {
      label: 'Cách đặt vùng nguồn?',
      answer: 'Với Clone và Healing, em đưa chuột tới vùng mẫu sạch rồi giữ phím Ctrl + Nháy chuột (hoặc bấm nút "Đặt vùng nguồn" trong Phòng Lab) trước khi kéo tẩy.'
    },
    {
      label: '3 ghi nhớ cốt lõi',
      answer: '1) Thứ tự lớp (dưới → trên) và Opacity quyết định ảnh cuối; 2) Công cụ vẽ giúp vẽ thêm hoặc bỏ khuyết điểm; 3) Màu nổi cho nét vẽ, màu nền là màu giấy vẽ.'
    }
  ];

  function renderTeacherSvg(mood, isSpeaking) {
    const m = mood || 'idle';
    const speakCls = isSpeaking ? ' is-speaking' : '';
    const moodCls = ' mood-' + m;

    // Mouth paths by mood
    let mouthMarkup = '';
    if (isSpeaking) {
      mouthMarkup = `
        <ellipse class="teacher-mouth-talk" cx="60" cy="69" rx="5.5" ry="3.8" fill="#B91C1C"/>
        <path class="teacher-mouth-smile" d="M53 68 Q60 73 67 68" fill="none" stroke="#991B1B" stroke-width="2" stroke-linecap="round"/>
      `;
    } else if (m === 'celebrating') {
      mouthMarkup = `<path d="M52 67 Q60 76 68 67 Z" fill="#DC2626" stroke="#991B1B" stroke-width="1.5"/>`;
    } else if (m === 'thinking') {
      mouthMarkup = `<path d="M55 69 Q60 67.5 65 69" fill="none" stroke="#991B1B" stroke-width="2.2" stroke-linecap="round"/>`;
    } else {
      mouthMarkup = `<path d="M53 68 Q60 73.5 67 68" fill="none" stroke="#991B1B" stroke-width="2.2" stroke-linecap="round"/>`;
    }

    // Extra mood accessory (sparkle or thinking bubble or pointer hand)
    let moodBadge = '';
    if (m === 'celebrating') {
      moodBadge = `
        <path d="M98 24 L100 30 L106 32 L100 34 L98 40 L96 34 L90 32 L96 30 Z" fill="#F59E0B"/>
        <circle cx="20" cy="30" r="3.5" fill="#FBBF24"/>
      `;
    } else if (m === 'thinking') {
      moodBadge = `
        <circle cx="98" cy="36" r="3" fill="#0B7A75" opacity="0.7"/>
        <circle cx="105" cy="27" r="4.5" fill="#0B7A75" opacity="0.85"/>
      `;
    } else if (m === 'explaining') {
      moodBadge = `
        <g class="teacher-pointer-hand">
          <rect x="93" y="72" width="16" height="5" rx="2.5" transform="rotate(-28 93 72)" fill="#FDE0CE" stroke="#D97706" stroke-width="1"/>
          <circle cx="107" cy="64" r="3" fill="#F59E0B"/>
        </g>
      `;
    }

    return `
      <svg class="teacher-svg${moodCls}${speakCls}" viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="co-bg-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E6F4F3"/>
            <stop offset="100%" stop-color="#CCFBF1"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#co-bg-grad)" stroke="#0B7A75" stroke-width="2.5"/>

        <!-- Tóc sau -->
        <path d="M30 56 C28 30 42 18 60 18 C78 18 92 30 90 56 L92 86 C86 92 34 92 28 86 Z" fill="#291D19"/>

        <!-- Áo dài / Áo vest giáo viên màu xanh ngọc -->
        <path d="M24 108 C27 86 42 82 60 82 C78 82 93 86 96 108 Z" fill="#0B7A75"/>
        <path d="M52 82 L60 96 L68 82 Z" fill="#FFFFFF"/>
        <circle cx="75" cy="96" r="3" fill="#F59E0B"/>

        <!-- Cổ -->
        <rect x="52" y="74" width="16" height="12" rx="6" fill="#F5C9AE"/>

        <!-- Khuôn mặt -->
        <ellipse cx="60" cy="54" rx="23" ry="25" fill="#FDE0CE"/>
        <!-- Má hồng -->
        <ellipse cx="45" cy="60" rx="4.5" ry="2.5" fill="#FCA5A5" opacity="0.65"/>
        <ellipse cx="75" cy="60" rx="4.5" ry="2.5" fill="#FCA5A5" opacity="0.65"/>

        <!-- Tóc mái mềm mại -->
        <path d="M36 48 C38 30 52 24 66 26 C78 27 84 36 84 48 C78 39 68 35 58 37 C48 39 42 43 36 48 Z" fill="#291D19"/>

        <!-- Chân mày -->
        <path d="M44 46 Q50 43.5 55 46" fill="none" stroke="#291D19" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M65 46 Q70 43.5 76 46" fill="none" stroke="#291D19" stroke-width="1.8" stroke-linecap="round"/>

        <!-- Mắt + chớp mắt tự nhiên -->
        <g class="teacher-eyes">
          <ellipse cx="50" cy="53" rx="3.2" ry="3.6" fill="#1E293B"/>
          <ellipse cx="70" cy="53" rx="3.2" ry="3.6" fill="#1E293B"/>
          <circle cx="51" cy="51.8" r="1.1" fill="#FFFFFF"/>
          <circle cx="71" cy="51.8" r="1.1" fill="#FFFFFF"/>
        </g>

        <!-- Kính cô giáo -->
        <rect x="42" y="48" width="16" height="11" rx="3.5" fill="none" stroke="#075955" stroke-width="1.7"/>
        <rect x="62" y="48" width="16" height="11" rx="3.5" fill="none" stroke="#075955" stroke-width="1.7"/>
        <line x1="58" y1="53" x2="62" y2="53" stroke="#075955" stroke-width="1.7"/>

        <!-- Miệng -->
        ${mouthMarkup}

        ${moodBadge}
      </svg>
    `;
  }

  let dockState = {
    collapsed: false,
    mood: 'explaining',
    speaking: false,
    clipKey: 'welcome',
    message: 'Chào em! Cô là Dung, sẽ đồng hành cùng em học Bài 27 môn Tin học 11. Hãy bấm vào từng phần hoặc hỏi cô bất kì lúc nào nhé!'
  };

  let currentAudio = null;
  let currentAudioCb = null;

  function stopTeacherSpeech() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if (currentAudioCb) {
      try { currentAudioCb(false); } catch (e) {}
      currentAudioCb = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function pickFemaleVietnameseVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const viVoices = voices.filter((v) => (v.lang || '').toLowerCase().startsWith('vi'));
    if (!viVoices.length) return null;
    const isMale = (v) => /Microsoft An|NamMinh|\bNam\b|Male/i.test(v.name || '');
    const isFemalePreferred = (v) => /HoaiMy|Linh|Mai|Lan|Thao|Chi|Nữ|Female|Google tiếng Việt/i.test(v.name || '');
    return (
      viVoices.find((v) => isFemalePreferred(v) && !isMale(v)) ||
      viVoices.find((v) => !isMale(v)) ||
      null
    );
  }

  function speakFallbackWebSpeech(text, onStateChange) {
    if (!('speechSynthesis' in window)) {
      if (onStateChange) onStateChange(false);
      return;
    }
    const startSpeak = () => {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'vi-VN';
      utter.rate = 1.0;
      utter.pitch = 1.15;
      const chosen = pickFemaleVietnameseVoice();
      if (chosen) utter.voice = chosen;
      utter.onstart = () => { if (onStateChange) onStateChange(true); };
      utter.onend = () => { if (onStateChange) onStateChange(false); };
      utter.onerror = () => { if (onStateChange) onStateChange(false); };
      window.speechSynthesis.speak(utter);
    };
    const voices = window.speechSynthesis.getVoices();
    if (!voices || !voices.length) {
      let fired = false;
      const onReady = () => {
        if (fired) return;
        fired = true;
        startSpeak();
      };
      window.speechSynthesis.addEventListener('voiceschanged', onReady, { once: true });
      setTimeout(onReady, 250);
    } else {
      startSpeak();
    }
  }

  function speakVietnamese(text, onStateChange, clipKey) {
    stopTeacherSpeech();
    if (clipKey) {
      const audio = new Audio('assets/voice/' + clipKey + '.mp3');
      currentAudio = audio;
      currentAudioCb = onStateChange || null;
      let fellBack = false;
      const finish = () => {
        if (currentAudio === audio) {
          currentAudio = null;
          currentAudioCb = null;
        }
        if (onStateChange) onStateChange(false);
      };
      audio.addEventListener('play', () => {
        if (onStateChange) onStateChange(true);
      });
      audio.addEventListener('ended', finish);
      audio.addEventListener('pause', () => {
        if (!audio.ended && currentAudio === audio) finish();
      });
      audio.addEventListener('error', () => {
        if (fellBack) return;
        fellBack = true;
        currentAudio = null;
        currentAudioCb = null;
        speakFallbackWebSpeech(text, onStateChange);
      });
      audio.play().catch(() => {
        if (fellBack) return;
        fellBack = true;
        currentAudio = null;
        currentAudioCb = null;
        speakFallbackWebSpeech(text, onStateChange);
      });
      return;
    }
    speakFallbackWebSpeech(text, onStateChange);
  }

  function renderDock() {
    const dock = document.getElementById('teacher-dock');
    if (!dock) return;

    const avatarBox = dock.querySelector('#teacher-dock-avatar');
    const msgEl = dock.querySelector('#teacher-dock-msg');
    const bodyEl = dock.querySelector('#teacher-dock-body');
    const toggleBtn = dock.querySelector('#teacher-dock-toggle');

    if (avatarBox) avatarBox.innerHTML = renderTeacherSvg(dockState.mood, dockState.speaking);
    if (msgEl) msgEl.textContent = dockState.message;
    if (bodyEl) bodyEl.hidden = dockState.collapsed;
    if (toggleBtn) {
      toggleBtn.textContent = dockState.collapsed ? 'Mở Cô Dung' : 'Thu gọn';
      toggleBtn.setAttribute('aria-expanded', String(!dockState.collapsed));
    }
    dock.classList.toggle('is-collapsed', dockState.collapsed);
  }

  function mountDock() {
    if (document.getElementById('teacher-dock')) return;
    const dock = document.createElement('aside');
    dock.id = 'teacher-dock';
    dock.className = 'teacher-dock';
    dock.setAttribute('aria-label', 'Cô Dung đồng hành học tập');
    dock.innerHTML = `
      <div class="teacher-dock-header">
        <div class="teacher-dock-id">
          <div id="teacher-dock-avatar" class="teacher-dock-avatar"></div>
          <div>
            <div class="teacher-dock-name">Cô Dung</div>
            <div class="teacher-dock-role">GV Tin học 11 • Đồng hành</div>
          </div>
        </div>
        <button type="button" class="btn btn-sm" id="teacher-dock-toggle" aria-expanded="true">Thu gọn</button>
      </div>
      <div class="teacher-dock-body" id="teacher-dock-body">
        <div class="teacher-bubble" id="teacher-dock-msg"></div>
        <div class="teacher-dock-actions">
          <button type="button" class="btn btn-sm btn-teal" id="teacher-dock-speak">🔊 Nghe cô nói</button>
        </div>
        <div class="teacher-faq-label">Hỏi cô nhanh:</div>
        <div class="teacher-faq-chips" id="teacher-faq-chips">
          ${QUICK_FAQS.map((f, idx) => `<button type="button" class="faq-chip" data-faq="${idx}">${f.label}</button>`).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(dock);

    dock.querySelector('#teacher-dock-toggle').addEventListener('click', () => {
      dockState.collapsed = !dockState.collapsed;
      renderDock();
    });

    dock.querySelector('#teacher-dock-speak').addEventListener('click', () => {
      speakVietnamese(dockState.message, (isTalking) => {
        dockState.speaking = isTalking;
        renderDock();
      }, dockState.clipKey);
    });

    dock.querySelector('#teacher-faq-chips').addEventListener('click', (ev) => {
      const chip = ev.target.closest('[data-faq]');
      if (!chip) return;
      const idx = Number(chip.dataset.faq);
      const faq = QUICK_FAQS[idx];
      if (!faq) return;
      dockState.mood = 'explaining';
      dockState.clipKey = 'faq_' + idx;
      dockState.message = faq.answer;
      renderDock();
    });

    renderDock();
  }

  function handleTeacherNotify(event, payload) {
    const p = payload || {};
    const dock = document.getElementById('teacher-dock');

    if (event === 'tab_change') {
      if (dock) {
        dock.hidden = p.tab === 'video';
      }
      if (p.tab === 'theory') {
        dockState.mood = 'explaining';
        dockState.clipKey = 'tab_theory';
        dockState.message = 'Ở mục Lý thuyết, em nhớ kéo thử thanh Opacity ở Hình 27.2 và tẩy thử trên Hình 27.4 để thấy ngay kênh Alpha nhé!';
      } else if (p.tab === 'practice') {
        dockState.mood = 'thinking';
        dockState.clipKey = 'tab_practice';
        dockState.message = 'Chào mừng em tới Phòng Lab GIMP! Hãy làm lần lượt theo danh sách nhiệm vụ ở góc phải nhé.';
      } else if (p.tab === 'games') {
        dockState.mood = 'celebrating';
        dockState.clipKey = 'tab_games';
        dockState.message = 'Cùng thử sức với 5 trò chơi ôn tập! Nếu quên công cụ nào, bấm vào nút hỏi cô ngay bên dưới nhé.';
      }
      renderDock();
      return;
    }

    if (event === 'theory_section') {
      const hints = {
        'sec-goals': 'Hãy ghi lại mục tiêu hoặc ý kiến khởi động để bắt đầu bài học thật hứng khởi nhé!',
        'sec-layers': 'Mục 1: Nhớ quy tắc thứ tự lớp xếp chồng từ dưới lên trên và biểu tượng con mắt bật/tắt lớp.',
        'sec-tools': 'Mục 2: Chú ý 3 nhóm công cụ vẽ trong Paint Tools và sự khác nhau giữa Clone với Healing!',
        'sec-color': 'Mục 3: Kênh Alpha giúp điểm tẩy thành trong suốt; không có Alpha thì điểm tẩy hiện màu nền.',
        'sec-practice-guide': 'Mục 4: Em có thể bấm nút chuyển thẳng sang Phòng Thực hành để làm thử Nhiệm vụ 1 và 2 ngay!',
        'sec-exercises': 'Tuyệt lắm! Đọc xong Luyện tập & Vận dụng thì mình sang Tab 2 và Tab 3 thực hành nhé.'
      };
      if (hints[p.id]) {
        dockState.mood = 'explaining';
        dockState.clipKey = p.id.replace('-', '_');
        dockState.message = hints[p.id];
        renderDock();
      }
      return;
    }

    if (event === 'practice_scenario') {
      const msgs = {
        layers: 'Thử nghiệm 3 lớp: Em hãy tắt con mắt Lớp 1 (Bông hoa) hoặc thêm Alpha rồi tẩy để kiểm chứng câu hỏi trang 130 nhé!',
        tools: 'Thử nghiệm 6 công cụ: Hãy trải nghiệm đủ Paint Brush, Bucket Fill, Gradient, Eraser, Clone và Healing trên tranh mẫu.',
        nv1: 'Nhiệm vụ 1: Bấm "Đặt vùng nguồn" (hoặc Ctrl+Click) lên trời xanh, dùng Healing tẩy dây điện, rồi giảm cọ nhỏ và đổi sang Clone tẩy vạch đen sát lá!',
        nv2: 'Nhiệm vụ 2: Bước 1 bấm Duplicate thành phong_canh → + Add Alpha → dùng Free Select khoanh trời → Edit → Clear → tạo bau_troi bên dưới!',
        portrait: 'Bài tập Vận dụng: Lấy vùng da sạch làm nguồn rồi so sánh dùng Healing trên má với Clone ở sát chân tóc nhé!'
      };
      dockState.mood = 'explaining';
      dockState.clipKey = 'prac_' + p.scenario;
      dockState.message = msgs[p.scenario] || dockState.message;
      renderDock();
      return;
    }

    if (event === 'practice_need_source') {
      dockState.mood = 'thinking';
      dockState.clipKey = 'prac_need_source';
      dockState.message = 'Khoan đã! Trước khi vẽ bằng Clone hoặc Healing, em cần giữ Ctrl + Nháy chuột (hoặc bấm "Đặt vùng nguồn") vào vùng ảnh sạch đã nhé!';
      renderDock();
      return;
    }

    if (event === 'practice_milestone') {
      dockState.mood = 'celebrating';
      dockState.clipKey = 'prac_milestone';
      dockState.message = `Hoan hô! Em đã hoàn thành xong kịch bản thực hành này rồi đấy!`;
      renderDock();
      return;
    }

    if (event === 'game_mode') {
      const gMsgs = {
        quiz: 'Trắc nghiệm 12 câu tình huống: đọc kĩ từng ngữ cảnh trong SGK để chọn đáp án chuẩn xác nhé!',
        memory: 'Lật hình trí nhớ: lật ít lượt nhất để giành 3 sao nào!',
        crossword: 'Ô chữ Tin học: các từ tiếng Anh không dấu, chú ý cột vàng dọc ghép thành từ khoá 8 chữ cái!',
        matching: 'Nối ô ghép cặp: có 2 vòng nối công cụ và tình huống thực tế đấy!',
        arcade: 'Xưởng phục chế 60s: phản xạ thật nhanh để tích chuỗi Combo x2, x3 nhé!'
      };
      dockState.mood = 'thinking';
      dockState.clipKey = 'game_' + p.mode;
      dockState.message = gMsgs[p.mode] || dockState.message;
      renderDock();
      return;
    }

    if (event === 'game_done') {
      dockState.mood = 'celebrating';
      dockState.clipKey = 'game_done';
      dockState.message = 'Xuất sắc quá! Em vừa hoàn thành thêm một thử thách ôn tập Bài 27 rồi!';
      renderDock();
    }
  }

  window.Bai27.CHAPTER_COACH = CHAPTER_COACH;
  window.Bai27.renderTeacherSvg = renderTeacherSvg;
  window.Bai27.speakVietnamese = speakVietnamese;
  window.Bai27.stopTeacherSpeech = stopTeacherSpeech;
  window.Bai27.teacherNotify = handleTeacherNotify;
  window.Bai27.initTeacher = mountDock;
})();
