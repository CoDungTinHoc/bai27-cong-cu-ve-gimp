(function () {
  'use strict';

  window.Bai27 = window.Bai27 || {};

  const W = 700;
  const H = 440;

  const SCENARIOS = [
    { id: 'layers', label: '1. Lớp ảnh & Alpha' },
    { id: 'tools', label: '2. 6 Công cụ vẽ' },
    { id: 'nv1', label: '3. NV1: Dây điện & Vạch đen' },
    { id: 'nv2', label: '4. NV2: Cánh đồng hoa' },
    { id: 'portrait', label: '5. Vận dụng: Chân dung' }
  ];

  const TOOLS = [
    { id: 'brush', label: 'Paint Brush', svg: '<path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/>' },
    { id: 'bucket', label: 'Bucket Fill', svg: '<path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"/><path d="m5 2 5 5"/><path d="M2 13h15"/><path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z"/>' },
    { id: 'gradient', label: 'Gradient', svg: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 17 17 7"/>' },
    { id: 'eraser', label: 'Eraser', svg: '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>' },
    { id: 'clone', label: 'Clone', svg: '<rect x="5" y="13" width="14" height="5" rx="1.5"/><path d="M9 13V9a3 3 0 0 1 6 0v4"/><path d="M4 20h16"/>' },
    { id: 'healing', label: 'Healing', svg: '<rect x="8.5" y="2.5" width="7" height="19" rx="3.5" transform="rotate(45 12 12)"/><rect x="8.5" y="2.5" width="7" height="19" rx="3.5" transform="rotate(-45 12 12)"/>' },
    { id: 'picker', label: 'Color Picker', svg: '<path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"/>' },
    { id: 'lasso', label: 'Free Select', svg: '<path d="M7 17a5 5 0 0 1-3-8.5C6.5 5 13 4 17 7c3.5 2.5 3.5 7.5 0 9.5-3 1.7-7 1.2-10 .5Z"/><circle cx="6.5" cy="18" r="2.2"/>' }
  ];

  let state = {
    initialized: false,
    scenario: 'nv1',
    layers: [],
    selectedLayerId: null,
    activeTool: 'healing',
    brushSize: 22,
    brushTip: 'soft', // soft | hard | square
    toolOpacity: 100,
    fgColor: '#4b9dde',
    bgColor: '#c1e6fb',
    cloneSource: null, // {x, y}
    pickSourceMode: false,
    lassoPoints: [],
    lassoClosed: false,
    undoStack: [],
    comparingOriginal: false,
    originalPreviewCanvas: null,
    progressFlags: {},
    isDrawing: false,
    dragStart: null,
    lastPt: null,
    cloneOffset: null,
    strokeSnapshot: null,
    nextLayerSeq: 10
  };

  let displayCanvas, dctx, antsPhase = 0, antsTimer = null;

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w || W;
    c.height = h || H;
    return c;
  }

  function cloneCanvas(src) {
    const c = makeCanvas(src.width, src.height);
    c.getContext('2d').drawImage(src, 0, 0);
    return c;
  }

  function hexToRgb(hex) {
    const clean = (hex || '#000000').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 0, g: 0, b: 0 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }

  function pushUndo() {
    const snap = {
      layers: state.layers.map((l) => ({
        id: l.id,
        name: l.name,
        visible: l.visible,
        opacity: l.opacity,
        hasAlpha: l.hasAlpha,
        canvas: cloneCanvas(l.canvas)
      })),
      selectedLayerId: state.selectedLayerId
    };
    state.undoStack.push(snap);
    if (state.undoStack.length > 15) state.undoStack.shift();
  }

  function undo() {
    if (!state.undoStack.length) {
      setStatus('Không còn thao tác nào để hoàn tác.');
      return;
    }
    const snap = state.undoStack.pop();
    state.layers = snap.layers;
    state.selectedLayerId = snap.selectedLayerId;
    renderAll();
    setStatus('Đã hoàn tác thao tác trước đó.');
  }

  function getSelectedLayer() {
    return state.layers.find((l) => l.id === state.selectedLayerId) || state.layers[0] || null;
  }

  function setStatus(msg) {
    const el = document.getElementById('gimp-status-bar');
    if (el) el.textContent = msg;
  }

  function flagAction(key) {
    state.progressFlags[key] = true;
    renderChecklist();
    const list = getChecklistForScenario(state.scenario);
    if (list.length && list.every((item) => state.progressFlags[item.key])) {
      window.Bai27.markPracticeDone(state.scenario);
      if (typeof window.Bai27.teacherNotify === 'function') {
        window.Bai27.teacherNotify('practice_milestone', { scenario: state.scenario });
      }
    }
  }

  // ==================== PROCEDURAL SCENES ====================
  function drawSkyAndPineScene(ctx) {
    // Bầu trời xanh chuyển nhẹ (Hình 27.5)
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#2E77B8');
    sky.addColorStop(0.65, '#6AB2E8');
    sky.addColorStop(1, '#BCE0F7');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Mây nhẹ
    ctx.fillStyle = 'rgba(255,255,255,0.32)';
    [[110, 95, 55], [150, 90, 42], [280, 145, 48], [320, 142, 36]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Nền đất & đồi xa
    ctx.fillStyle = '#6D8C78';
    ctx.beginPath();
    ctx.moveTo(0, 385);
    ctx.quadraticCurveTo(180, 360, 380, 385);
    ctx.lineTo(W, 375);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Cây thông lớn bên phải (để tạo ranh giới lá cây sát vạch đen như Hình 27.7)
    ctx.fillStyle = '#3F2E21';
    ctx.fillRect(468, 250, 26, 190);

    const tiers = [
      [480, 58, 425, 130, 535, 130],
      [480, 102, 405, 195, 555, 195],
      [480, 150, 382, 265, 578, 265],
      [480, 205, 360, 335, 600, 335],
      [480, 265, 340, 400, 620, 400]
    ];
    tiers.forEach((t, idx) => {
      ctx.fillStyle = idx % 2 === 0 ? '#184A2C' : '#1E5B37';
      ctx.beginPath();
      ctx.moveTo(t[0], t[1]);
      ctx.lineTo(t[2], t[3]);
      ctx.lineTo(t[4], t[5]);
      ctx.closePath();
      ctx.fill();
    });

    // Tán lá nhô sát vùng vạch đen
    ctx.fillStyle = '#143D24';
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.arc(395 + (i % 5) * 26, 155 + Math.floor(i / 5) * 42, 14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dây điện vắt ngang bầu trời (xoá bằng Healing)
    ctx.strokeStyle = '#1E242B';
    ctx.lineWidth = 2.6;
    [[0, 75, 420, 48], [0, 108, 405, 78], [0, 142, 395, 108]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + 22, x2, y2);
      ctx.stroke();
    });

    // Vạch đen sát tán lá cây (xoá bằng Clone, cọ nhỏ như Hình 27.7)
    ctx.fillStyle = '#11161C';
    ctx.fillRect(285, 188, 126, 11);

    // Chú thích nhẹ ngoài góc
    ctx.fillStyle = 'rgba(15,23,42,0.65)';
    ctx.fillRect(14, H - 36, 290, 24);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '12px "Be Vietnam Pro", sans-serif';
    ctx.fillText('Mẹo: Dây điện → Healing lớn | Vạch đen → Clone nhỏ', 22, H - 20);
  }

  function drawFlowerFieldScene(ctx) {
    // Bầu trời xám đục ban đầu (Hình 27.8)
    const overcast = ctx.createLinearGradient(0, 0, 0, 195);
    overcast.addColorStop(0, '#9DA8B3');
    overcast.addColorStop(0.6, '#BAC3CC');
    overcast.addColorStop(1, '#D3D9DF');
    ctx.fillStyle = overcast;
    ctx.fillRect(0, 0, W, 195);

    // Hàng cây đằng xa
    ctx.fillStyle = '#3B5C41';
    ctx.beginPath();
    ctx.moveTo(0, 195);
    for (let x = 0; x <= W; x += 25) {
      const h = 158 + Math.sin(x * 0.04) * 14 + Math.cos(x * 0.11) * 9;
      ctx.lineTo(x, h);
    }
    ctx.lineTo(W, 195);
    ctx.closePath();
    ctx.fill();

    // Cánh đồng cỏ xanh
    const grass = ctx.createLinearGradient(0, 188, 0, H);
    grass.addColorStop(0, '#4E7C44');
    grass.addColorStop(0.5, '#356934');
    grass.addColorStop(1, '#224C24');
    ctx.fillStyle = grass;
    ctx.fillRect(0, 188, W, H - 188);

    // Các luống hoa tím và hồng rực rỡ (tạo bằng hàm ổn định)
    for (let i = 0; i < 240; i++) {
      const t = (i * 73) % 1000 / 1000;
      const y = 198 + Math.pow((i / 240), 1.15) * (H - 210);
      const x = ((i * 197 + 41) % W);
      const r = 3 + ((y - 190) / 240) * 10;
      ctx.fillStyle = t < 0.45 ? '#C026D3' : (t < 0.78 ? '#EC4899' : '#F43F5E');
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (r > 6) {
        ctx.fillStyle = '#FDE047';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawPortraitScene(ctx) {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#DBEAFE');
    bg.addColorStop(1, '#BFDBFE');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Vai áo
    ctx.fillStyle = '#0B7A75';
    ctx.beginPath();
    ctx.ellipse(350, 445, 165, 105, 0, Math.PI, 0);
    ctx.fill();

    // Cổ
    ctx.fillStyle = '#E8B898';
    ctx.fillRect(318, 285, 64, 75);

    // Tóc sau
    ctx.fillStyle = '#291D19';
    ctx.beginPath();
    ctx.ellipse(350, 185, 128, 145, 0, 0, Math.PI * 2);
    ctx.fill();

    // Khuôn mặt với sắc độ chuyển tự nhiên
    const skin = ctx.createRadialGradient(335, 185, 20, 350, 205, 125);
    skin.addColorStop(0, '#FCE0CE');
    skin.addColorStop(0.7, '#F2C5A8');
    skin.addColorStop(1, '#DFAA8A');
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.ellipse(350, 205, 92, 114, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tóc mái
    ctx.fillStyle = '#291D19';
    ctx.beginPath();
    ctx.arc(350, 150, 96, Math.PI, 0);
    ctx.quadraticCurveTo(380, 130, 255, 175);
    ctx.fill();

    // Mắt, lông mày, mũi, miệng
    ctx.fillStyle = '#1F2937';
    ctx.beginPath(); ctx.ellipse(315, 195, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(385, 195, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#372922';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(298, 178); ctx.quadraticCurveTo(315, 171, 330, 178); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(370, 178); ctx.quadraticCurveTo(385, 171, 402, 178); ctx.stroke();

    ctx.strokeStyle = '#C98A6B';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(350, 198); ctx.lineTo(346, 232); ctx.lineTo(356, 234); ctx.stroke();

    ctx.strokeStyle = '#B94A5A';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(328, 258); ctx.quadraticCurveTo(350, 272, 372, 258); ctx.stroke();

    // Các khuyết điểm cần tẩy (mụn, nám, vết sát chân tóc)
    const blemishes = [
      [304, 232, 6, '#B45348'],
      [392, 240, 7, '#A65445'],
      [318, 244, 4.5, '#C26A5A'],
      [378, 224, 5, '#B85D4E'],
      [355, 148, 6.5, '#9F4F42'], // Sát đường chân tóc -> thử Clone vs Healing
      [330, 145, 5.5, '#A9584B']
    ];
    blemishes.forEach(([x, y, r, c]) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawLineArtPark(ctx) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3;
    // Khung đồi & mặt trời để tô Bucket / Gradient / Brush
    ctx.beginPath(); ctx.arc(570, 85, 42, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 280); ctx.quadraticCurveTo(200, 210, 410, 275); ctx.quadraticCurveTo(560, 310, W, 250); ctx.stroke();
    ctx.strokeRect(110, 175, 150, 115);
    ctx.beginPath(); ctx.moveTo(95, 175); ctx.lineTo(185, 105); ctx.lineTo(275, 175); ctx.closePath(); ctx.stroke();
    ctx.strokeRect(165, 225, 40, 65);
    ctx.fillStyle = '#475569';
    ctx.font = '14px "Be Vietnam Pro", sans-serif';
    ctx.fillText('Thử tô bầu trời bằng Gradient, mái nhà bằng Bucket Fill, vẽ thêm mây bằng Brush!', 22, 34);
  }

  function loadScenario(id) {
    state.scenario = id;
    state.undoStack = [];
    state.cloneSource = null;
    state.lassoPoints = [];
    state.lassoClosed = false;
    state.comparingOriginal = false;
    state.progressFlags = {};
    state.layers = [];

    if (id === 'layers') {
      // Đúng bài toán 3 lớp trang 130: Lớp 1 Bông hoa (không Alpha), Lớp 2 Quả táo (có Alpha), Lớp 3 Chiếc bàn (không Alpha)
      const c1 = makeCanvas();
      const x1 = c1.getContext('2d');
      x1.fillStyle = '#FEF9C3'; x1.fillRect(0, 0, W, H);
      for (let a = 0; a < 6; a++) {
        const ang = (a * Math.PI) / 3;
        x1.fillStyle = '#EC4899';
        x1.beginPath();
        x1.arc(350 + Math.cos(ang) * 58, 220 + Math.sin(ang) * 58, 42, 0, Math.PI * 2);
        x1.fill();
      }
      x1.fillStyle = '#FACC15';
      x1.beginPath(); x1.arc(350, 220, 38, 0, Math.PI * 2); x1.fill();
      x1.fillStyle = '#1E293B'; x1.font = 'bold 18px "Be Vietnam Pro", sans-serif';
      x1.fillText('Lớp 1: Bông hoa (Mặc định KHÔNG có kênh Alpha)', 24, 36);

      const c2 = makeCanvas();
      const x2 = c2.getContext('2d');
      x2.fillStyle = '#DC2626';
      x2.beginPath(); x2.arc(350, 235, 78, 0, Math.PI * 2); x2.fill();
      x2.fillStyle = '#16A34A';
      x2.beginPath(); x2.ellipse(374, 146, 26, 12, -0.5, 0, Math.PI * 2); x2.fill();
      x2.fillStyle = '#1E293B'; x2.font = 'bold 18px "Be Vietnam Pro", sans-serif';
      x2.fillText('Lớp 2: Quả táo (CÓ kênh Alpha - nền trong suốt)', 24, 70);

      const c3 = makeCanvas();
      const x3 = c3.getContext('2d');
      x3.fillStyle = '#E0F2FE'; x3.fillRect(0, 0, W, H);
      x3.fillStyle = '#92400E';
      x3.fillRect(140, 250, 420, 28);
      x3.fillRect(175, 278, 24, 130);
      x3.fillRect(500, 278, 24, 130);
      x3.fillStyle = '#1E293B'; x3.font = 'bold 18px "Be Vietnam Pro", sans-serif';
      x3.fillText('Lớp 3: Chiếc bàn (KHÔNG có kênh Alpha)', 24, 105);

      state.layers = [
        { id: 'l1', name: 'Lớp 1: Bông hoa', visible: true, opacity: 100, hasAlpha: false, canvas: c1 },
        { id: 'l2', name: 'Lớp 2: Quả táo', visible: true, opacity: 100, hasAlpha: true, canvas: c2 },
        { id: 'l3', name: 'Lớp 3: Chiếc bàn', visible: true, opacity: 100, hasAlpha: false, canvas: c3 }
      ];
      state.selectedLayerId = 'l1';
      state.activeTool = 'eraser';
      setStatus('Đang mở bài toán 3 lớp (Trang 130). Thử tắt con mắt Lớp 1 hoặc thêm Alpha rồi tẩy thử!');
    } else if (id === 'tools') {
      const c = makeCanvas();
      drawLineArtPark(c.getContext('2d'));
      state.layers = [{ id: 'bg', name: 'Tranh vẽ nền', visible: true, opacity: 100, hasAlpha: false, canvas: c }];
      state.selectedLayerId = 'bg';
      state.activeTool = 'brush';
      state.fgColor = '#0B7A75';
      state.bgColor = '#FDE047';
      setStatus('Thử nghiệm tất cả 6 công cụ vẽ trong Bảng 27.1 trên bức tranh mẫu.');
    } else if (id === 'nv1') {
      const c = makeCanvas();
      drawSkyAndPineScene(c.getContext('2d'));
      state.originalPreviewCanvas = cloneCanvas(c);
      state.layers = [{ id: 'anh_goc', name: 'anh_goc (Hình 27.5)', visible: true, opacity: 100, hasAlpha: false, canvas: c }];
      state.selectedLayerId = 'anh_goc';
      state.activeTool = 'healing';
      state.brushSize = 26;
      state.brushTip = 'soft';
      setStatus('NV1: Giữ Ctrl + Click (hoặc bấm "Đặt vùng nguồn") vào trời xanh rồi tẩy dây điện bằng Healing!');
    } else if (id === 'nv2') {
      const c = makeCanvas();
      drawFlowerFieldScene(c.getContext('2d'));
      state.originalPreviewCanvas = cloneCanvas(c);
      state.layers = [{ id: 'anh_goc', name: 'anh_goc (Hình 27.8)', visible: true, opacity: 100, hasAlpha: false, canvas: c }];
      state.selectedLayerId = 'anh_goc';
      state.activeTool = 'lasso';
      state.fgColor = '#4b9dde';
      state.bgColor = '#c1e6fb';
      setStatus('NV2: Bắt đầu bằng Duplicate lớp anh_goc → đổi tên thành phong_canh → Add Alpha Channel!');
    } else if (id === 'portrait') {
      const c = makeCanvas();
      drawPortraitScene(c.getContext('2d'));
      state.originalPreviewCanvas = cloneCanvas(c);
      state.layers = [{ id: 'chan_dung', name: 'chan_dung_goc', visible: true, opacity: 100, hasAlpha: false, canvas: c }];
      state.selectedLayerId = 'chan_dung';
      state.activeTool = 'healing';
      state.brushSize = 16;
      state.brushTip = 'soft';
      setStatus('Vận dụng: Chọn vùng da sạch làm nguồn rồi tẩy mụn bằng Healing và so sánh với Clone.');
    }

    renderAll();
    if (typeof window.Bai27.teacherNotify === 'function') {
      window.Bai27.teacherNotify('practice_scenario', { scenario: id });
    }
  }

  // ==================== CHECKLISTS ====================
  function getChecklistForScenario(id) {
    if (id === 'layers') {
      return [
        { key: 'toggleEye', label: 'Tắt/bật con mắt của Lớp 1 để thấy Quả táo (Lớp 2)' },
        { key: 'changeOpacity', label: 'Thay đổi độ mờ (Opacity) của Lớp 1 xuống dưới 80%' },
        { key: 'toggleAlpha', label: 'Thử thêm/gỡ Alpha Channel và dùng Eraser xoá thử' }
      ];
    }
    if (id === 'tools') {
      return [
        { key: 'used_brush', label: 'Dùng Paint Brush vẽ thêm nét' },
        { key: 'used_bucket', label: 'Dùng Bucket Fill tô một vùng kín' },
        { key: 'used_gradient', label: 'Dùng Gradient kéo tô chuyển sắc' },
        { key: 'used_eraser', label: 'Dùng Eraser để tẩy điểm ảnh' },
        { key: 'used_clone', label: 'Dùng Clone (Ctrl+Click lấy nguồn) sao chép' },
        { key: 'used_healing', label: 'Dùng Healing hoà trộn vùng mẫu' }
      ];
    }
    if (id === 'nv1') {
      return [
        { key: 'setSource', label: 'Đặt vùng nguồn trên bầu trời xanh (Ctrl+Click hoặc nút hỗ trợ)' },
        { key: 'used_healing', label: 'Dùng Healing với cọ lớn xoá các sợi dây điện' },
        { key: 'used_clone', label: 'Giảm cỡ cọ và dùng Clone xoá vạch đen sát lá cây' }
      ];
    }
    if (id === 'nv2') {
      return [
        { key: 'duplicated', label: 'Bước 1: Nhân bản lớp thành phong_canh' },
        { key: 'addedAlpha', label: 'Bước 2: Thêm kênh Alpha cho phong_canh' },
        { key: 'clearedSky', label: 'Bước 3–4: Khoanh vùng trời (Free Select) & Edit → Clear' },
        { key: 'createdSkyLayer', label: 'Bước 5–6: Tạo lớp bau_troi nằm dưới phong_canh' },
        { key: 'filledGradient', label: 'Bước 7–9: Tô Gradient #4b9dde → #c1e6fb và bật lại phong_canh' }
      ];
    }
    return [
      { key: 'setSource', label: 'Lấy vùng nguồn từ làn da sạch trên khuôn mặt' },
      { key: 'used_healing', label: 'Tẩy các nốt mụn giữa má/trán bằng Healing' },
      { key: 'used_clone', label: 'Thử tẩy nốt sát chân tóc bằng Clone và so sánh với ảnh gốc' }
    ];
  }

  // ==================== DRAWING & PIXEL TOOLS ====================
  function getCanvasCoords(ev) {
    const rect = displayCanvas.getBoundingClientRect();
    return {
      x: Math.round(((ev.clientX - rect.left) / rect.width) * W),
      y: Math.round(((ev.clientY - rect.top) / rect.height) * H)
    };
  }

  function applySelectionClip(ctx) {
    if (state.lassoClosed && state.lassoPoints.length >= 3) {
      ctx.beginPath();
      ctx.moveTo(state.lassoPoints[0].x, state.lassoPoints[0].y);
      for (let i = 1; i < state.lassoPoints.length; i++) {
        ctx.lineTo(state.lassoPoints[i].x, state.lassoPoints[i].y);
      }
      ctx.closePath();
      ctx.clip();
    }
  }

  function stampBrush(ctx, x, y, color, eraseMode, layerHasAlpha) {
    const r = Math.max(2, state.brushSize / 2);
    ctx.save();
    applySelectionClip(ctx);
    ctx.globalAlpha = state.toolOpacity / 100;

    if (eraseMode) {
      if (layerHasAlpha) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000000';
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = state.bgColor;
      }
    } else {
      ctx.fillStyle = color;
    }

    if (state.brushTip === 'square') {
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    } else if (state.brushTip === 'hard') {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      if (eraseMode && layerHasAlpha) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
      } else {
        const rgb = hexToRgb(eraseMode ? state.bgColor : color);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},1)`);
        g.addColorStop(0.65, `rgba(${rgb.r},${rgb.g},${rgb.b},0.85)`);
        g.addColorStop(1, `rgba(${rgb.r},${rgb.g},${rgb.b},0)`);
        ctx.fillStyle = g;
      }
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function strokeLine(ctx, p1, p2, fn) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const dist = Math.hypot(dx, dy);
    const step = Math.max(1, state.brushSize * 0.22);
    const count = Math.max(1, Math.ceil(dist / step));
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      fn(Math.round(p1.x + dx * t), Math.round(p1.y + dy * t));
    }
  }

  function stampCloneOrHeal(layer, dx, dy, isHealing) {
    if (!state.cloneSource || !state.strokeSnapshot) return;
    const ctx = layer.canvas.getContext('2d');
    const r = Math.max(3, Math.round(state.brushSize / 2));
    const sx = Math.round(dx + state.cloneOffset.x);
    const sy = Math.round(dy + state.cloneOffset.y);

    const x0 = Math.max(0, dx - r);
    const y0 = Math.max(0, dy - r);
    const x1 = Math.min(W - 1, dx + r);
    const y1 = Math.min(H - 1, dy + r);
    const bw = x1 - x0 + 1;
    const bh = y1 - y0 + 1;
    if (bw <= 0 || bh <= 0) return;

    const dstImg = ctx.getImageData(x0, y0, bw, bh);
    const srcX0 = Math.max(0, Math.min(W - bw, sx - (dx - x0)));
    const srcY0 = Math.max(0, Math.min(H - bh, sy - (dy - y0)));
    const srcImg = state.strokeSnapshot.getContext('2d').getImageData(srcX0, srcY0, bw, bh);

    // Tính màu trung bình viền ngoài vùng đích để mô phỏng Healing hoà trộn (và tạo lem màu khi sát tán lá!)
    let avgDstR = 0, avgDstG = 0, avgDstB = 0, avgSrcR = 0, avgSrcG = 0, avgSrcB = 0, edgeCnt = 0;
    if (isHealing) {
      for (let py = 0; py < bh; py++) {
        for (let px = 0; px < bw; px++) {
          const dist = Math.hypot(px + x0 - dx, py + y0 - dy);
          if (dist >= r * 0.72 && dist <= r) {
            const idx = (py * bw + px) * 4;
            avgDstR += dstImg.data[idx];
            avgDstG += dstImg.data[idx + 1];
            avgDstB += dstImg.data[idx + 2];
            avgSrcR += srcImg.data[idx];
            avgSrcG += srcImg.data[idx + 1];
            avgSrcB += srcImg.data[idx + 2];
            edgeCnt++;
          }
        }
      }
    }
    const shiftR = edgeCnt ? (avgDstR - avgSrcR) / edgeCnt : 0;
    const shiftG = edgeCnt ? (avgDstG - avgSrcG) / edgeCnt : 0;
    const shiftB = edgeCnt ? (avgDstB - avgSrcB) / edgeCnt : 0;

    for (let py = 0; py < bh; py++) {
      for (let px = 0; px < bw; px++) {
        const gx = px + x0 - dx;
        const gy = py + y0 - dy;
        let weight = 0;
        if (state.brushTip === 'square') {
          weight = 1;
        } else {
          const d = Math.hypot(gx, gy);
          if (d <= r) {
            weight = state.brushTip === 'hard' ? 1 : Math.max(0, 1 - Math.pow(d / r, 2.2));
          }
        }
        if (weight <= 0) continue;
        weight *= (state.toolOpacity / 100);

        const idx = (py * bw + px) * 4;
        let tr = srcImg.data[idx];
        let tg = srcImg.data[idx + 1];
        let tb = srcImg.data[idx + 2];
        if (isHealing) {
          tr = Math.max(0, Math.min(255, tr + shiftR * 0.78));
          tg = Math.max(0, Math.min(255, tg + shiftG * 0.78));
          tb = Math.max(0, Math.min(255, tb + shiftB * 0.78));
        }

        dstImg.data[idx] = Math.round(dstImg.data[idx] * (1 - weight) + tr * weight);
        dstImg.data[idx + 1] = Math.round(dstImg.data[idx + 1] * (1 - weight) + tg * weight);
        dstImg.data[idx + 2] = Math.round(dstImg.data[idx + 2] * (1 - weight) + tb * weight);
      }
    }
    ctx.putImageData(dstImg, x0, y0);
  }

  function floodFillLayer(layer, startX, startY, fillHex) {
    const ctx = layer.canvas.getContext('2d');
    const img = ctx.getImageData(0, 0, W, H);
    const data = img.data;
    const sx = Math.max(0, Math.min(W - 1, startX));
    const sy = Math.max(0, Math.min(H - 1, startY));
    const startIdx = (sy * W + sx) * 4;
    const sr = data[startIdx], sg = data[startIdx + 1], sb = data[startIdx + 2], sa = data[startIdx + 3];
    const target = hexToRgb(fillHex);
    const fillA = Math.round((state.toolOpacity / 100) * 255);

    if (Math.abs(sr - target.r) < 4 && Math.abs(sg - target.g) < 4 && Math.abs(sb - target.b) < 4 && sa === fillA) {
      return;
    }

    const tol = 36;
    const visited = new Uint8Array(W * H);
    const stack = [sx, sy];
    while (stack.length) {
      const y = stack.pop();
      const x = stack.pop();
      if (x < 0 || x >= W || y < 0 || y >= H) continue;
      const p = y * W + x;
      if (visited[p]) continue;
      const i = p * 4;
      if (
        Math.abs(data[i] - sr) > tol ||
        Math.abs(data[i + 1] - sg) > tol ||
        Math.abs(data[i + 2] - sb) > tol ||
        Math.abs(data[i + 3] - sa) > tol
      ) {
        continue;
      }
      visited[p] = 1;
      data[i] = target.r;
      data[i + 1] = target.g;
      data[i + 2] = target.b;
      data[i + 3] = fillA;
      stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }
    ctx.putImageData(img, 0, 0);
  }

  function clearSelectionOnActiveLayer() {
    const layer = getSelectedLayer();
    if (!layer) return;
    pushUndo();
    const ctx = layer.canvas.getContext('2d');
    ctx.save();
    applySelectionClip(ctx);
    if (layer.hasAlpha) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.fillStyle = state.bgColor;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
    if (state.lassoClosed && state.lassoPoints.length >= 3) {
      flagAction('clearedSky');
    }
    setStatus(
      layer.hasAlpha
        ? `Đã thực hiện Edit → Clear trên lớp "${layer.name}" (có Alpha → thành trong suốt).`
        : `Đã thực hiện Edit → Clear trên lớp "${layer.name}" (KHÔNG Alpha → tô màu nền ${state.bgColor}).`
    );
    renderComposite();
    renderLayerList();
  }

  // ==================== RENDERING ====================
  function drawCheckerboard(ctx) {
    const s = 14;
    for (let y = 0; y < H; y += s) {
      for (let x = 0; x < W; x += s) {
        ctx.fillStyle = ((x / s + y / s) % 2 === 0) ? '#D8E0E6' : '#B7C4CE';
        ctx.fillRect(x, y, s, s);
      }
    }
  }

  function renderComposite() {
    if (!dctx) return;
    drawCheckerboard(dctx);

    if (state.comparingOriginal && state.originalPreviewCanvas) {
      dctx.drawImage(state.originalPreviewCanvas, 0, 0);
      dctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      dctx.fillRect(14, 14, 180, 30);
      dctx.fillStyle = '#FEF3C7';
      dctx.font = 'bold 13px "Be Vietnam Pro", sans-serif';
      dctx.fillText('ĐANG XEM ẢNH GỐC', 26, 34);
      return;
    }

    // Vẽ từ lớp dưới cùng lên trên cùng
    for (let i = state.layers.length - 1; i >= 0; i--) {
      const layer = state.layers[i];
      if (!layer.visible) continue;
      dctx.save();
      dctx.globalAlpha = layer.opacity / 100;
      dctx.drawImage(layer.canvas, 0, 0);
      dctx.restore();
    }

    // Hiển thị tâm vùng nguồn cho Clone / Healing
    if ((state.activeTool === 'clone' || state.activeTool === 'healing') && state.cloneSource) {
      const { x, y } = state.cloneSource;
      dctx.save();
      dctx.strokeStyle = '#FFFFFF';
      dctx.lineWidth = 3;
      dctx.beginPath(); dctx.arc(x, y, 10, 0, Math.PI * 2); dctx.stroke();
      dctx.strokeStyle = '#EF4444';
      dctx.lineWidth = 1.6;
      dctx.beginPath(); dctx.arc(x, y, 10, 0, Math.PI * 2);
      dctx.moveTo(x - 14, y); dctx.lineTo(x + 14, y);
      dctx.moveTo(x, y - 14); dctx.lineTo(x, y + 14);
      dctx.stroke();
      dctx.restore();
    }

    // Hiển thị đường viền Free Select (marching ants)
    if (state.lassoPoints.length > 0) {
      dctx.save();
      dctx.beginPath();
      dctx.moveTo(state.lassoPoints[0].x, state.lassoPoints[0].y);
      for (let i = 1; i < state.lassoPoints.length; i++) {
        dctx.lineTo(state.lassoPoints[i].x, state.lassoPoints[i].y);
      }
      if (state.lassoClosed) dctx.closePath();
      dctx.strokeStyle = '#0F172A';
      dctx.lineWidth = 2;
      dctx.stroke();
      dctx.setLineDash([6, 5]);
      dctx.lineDashOffset = -antsPhase;
      dctx.strokeStyle = '#FFFFFF';
      dctx.stroke();
      dctx.restore();
    }
  }

  function renderLayerList() {
    const listEl = document.getElementById('gimp-layers-list');
    const opacitySlider = document.getElementById('gimp-layer-opacity');
    const opacityVal = document.getElementById('gimp-layer-opacity-val');
    const alphaBtn = document.getElementById('btn-toggle-alpha');
    if (!listEl) return;

    const sel = getSelectedLayer();
    if (sel && opacitySlider && opacityVal) {
      opacitySlider.value = sel.opacity;
      opacityVal.textContent = sel.opacity + '%';
    }
    if (sel && alphaBtn) {
      alphaBtn.textContent = sel.hasAlpha ? 'Gỡ Alpha' : '+ Add Alpha';
    }

    listEl.innerHTML = state.layers.map((layer) => {
      const thumbUrl = layer.canvas.toDataURL('image/png');
      return `
        <div class="layer-item ${layer.id === state.selectedLayerId ? 'is-selected' : ''}" data-layer-id="${layer.id}">
          <button type="button" class="mini-eye-btn ${layer.visible ? '' : 'is-off'}" data-eye-layer="${layer.id}" title="Ẩn/hiện lớp">
            ${layer.visible ? '👁' : '—'}
          </button>
          <img class="layer-thumb" src="${thumbUrl}" alt="" />
          <div class="layer-meta">
            <div class="layer-name">${layer.name}</div>
            <div class="layer-alpha-tag ${layer.hasAlpha ? 'has-alpha' : ''}">
              ${layer.hasAlpha ? 'Có kênh Alpha (α)' : 'Không Alpha'} • ${layer.opacity}%
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderChecklist() {
    const el = document.getElementById('gimp-mission-checklist');
    if (!el) return;
    const items = getChecklistForScenario(state.scenario);
    el.innerHTML = items.map((item) => {
      const done = Boolean(state.progressFlags[item.key]);
      return `<li class="${done ? 'is-done' : ''}"><span>${done ? '✅' : '⬜'}</span><span>${item.label}</span></li>`;
    }).join('');
  }

  function renderColorWidgets() {
    const fgSwatch = document.getElementById('swatch-fg-box');
    const bgSwatch = document.getElementById('swatch-bg-box');
    const fgPicker = document.getElementById('picker-fg-native');
    const bgPicker = document.getElementById('picker-bg-native');
    const fgHex = document.getElementById('input-fg-hex');
    const bgHex = document.getElementById('input-bg-hex');
    const rgbNote = document.getElementById('color-rgb-readout');

    if (fgSwatch) fgSwatch.style.background = state.fgColor;
    if (bgSwatch) bgSwatch.style.background = state.bgColor;
    if (fgPicker) fgPicker.value = state.fgColor;
    if (bgPicker) bgPicker.value = state.bgColor;
    if (fgHex) fgHex.value = state.fgColor.replace('#', '');
    if (bgHex) bgHex.value = state.bgColor.replace('#', '');

    if (rgbNote) {
      const f = hexToRgb(state.fgColor);
      const b = hexToRgb(state.bgColor);
      rgbNote.textContent = `FG(${f.r},${f.g},${f.b}) • BG(${b.r},${b.g},${b.b})`;
    }
  }

  function renderToolState() {
    document.querySelectorAll('#gimp-toolbox .gimp-tool-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tool === state.activeTool);
    });
    const cloneOpts = document.getElementById('clone-options-row');
    const lassoOpts = document.getElementById('lasso-options-row');
    if (cloneOpts) cloneOpts.hidden = !(state.activeTool === 'clone' || state.activeTool === 'healing');
    if (lassoOpts) lassoOpts.hidden = state.activeTool !== 'lasso';

    const sizeInput = document.getElementById('gimp-brush-size');
    const sizeLabel = document.getElementById('gimp-brush-size-val');
    if (sizeInput) sizeInput.value = state.brushSize;
    if (sizeLabel) sizeLabel.textContent = state.brushSize + ' px';

    const tipSel = document.getElementById('gimp-brush-tip');
    if (tipSel) tipSel.value = state.brushTip;
  }

  function renderScenarioBar() {
    document.querySelectorAll('#practice-scenarios-bar .scenario-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.scenario === state.scenario);
    });
    const lt2Btn = document.getElementById('btn-lt2-experiment');
    if (lt2Btn) lt2Btn.hidden = state.scenario !== 'nv2';
  }

  function renderAll() {
    renderScenarioBar();
    renderToolState();
    renderColorWidgets();
    renderLayerList();
    renderChecklist();
    renderComposite();
  }

  // ==================== BUILD WORKBENCH UI ====================
  function buildWorkbenchMarkup() {
    return `
      <div class="practice-shell">
        <div class="practice-topbar">
          <div class="scenario-pills" id="practice-scenarios-bar" role="group" aria-label="Chọn kịch bản thực hành">
            ${SCENARIOS.map((s) => `<button type="button" class="scenario-btn ${s.id === state.scenario ? 'is-active' : ''}" data-scenario="${s.id}">${s.label}</button>`).join('')}
          </div>
          <div class="practice-actions">
            <button type="button" class="studio-btn is-amber" id="btn-lt2-experiment" hidden>🧪 Thử Luyện tập 2 (BG Vàng)</button>
            <button type="button" class="studio-btn" id="btn-compare-original">👁 Giữ để so sánh gốc</button>
            <button type="button" class="studio-btn" id="btn-undo-gimp">↶ Hoàn tác</button>
            <button type="button" class="studio-btn" id="btn-reset-scenario">↺ Làm lại kịch bản</button>
          </div>
        </div>

        <div class="practice-body">
          <!-- LEFT: TOOLBOX & OPTIONS & COLORS -->
          <aside class="studio-sidebar-left">
            <div>
              <h3 class="studio-box-title">Paint Tools &amp; Chọn</h3>
              <div class="toolbox-grid" id="gimp-toolbox">
                ${TOOLS.map((t) => `
                  <button type="button" class="gimp-tool-btn ${t.id === state.activeTool ? 'is-active' : ''}" data-tool="${t.id}">
                    <svg viewBox="0 0 24 24">${t.svg}</svg>
                    <span>${t.label}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="tool-options-card">
              <h3 class="studio-box-title">Tool Options</h3>
              <div class="option-row">
                <div class="option-label"><span>Kích thước cọ (Size)</span><strong id="gimp-brush-size-val">22 px</strong></div>
                <input type="range" id="gimp-brush-size" min="4" max="72" value="22" style="width:100%;" />
              </div>
              <div class="option-row">
                <div class="option-label"><span>Đầu cọ (Brushes)</span></div>
                <select id="gimp-brush-tip" class="studio-select">
                  <option value="soft">Tròn mềm (Soft Round)</option>
                  <option value="hard">Tròn cứng (Hard Round)</option>
                  <option value="square">Hình vuông / Chữ nhật (Block)</option>
                </select>
              </div>
              <div class="option-row">
                <div class="option-label"><span>Độ mờ nét (Opacity)</span><strong id="gimp-tool-opacity-val">100%</strong></div>
                <input type="range" id="gimp-tool-opacity" min="15" max="100" value="100" style="width:100%;" />
              </div>
              <div class="option-row" id="clone-options-row" hidden>
                <button type="button" class="studio-btn is-primary" id="btn-pick-source-mode" style="width:100%; justify-content:center;">
                  🎯 Đặt vùng nguồn (thay Ctrl+Click)
                </button>
              </div>
              <div class="option-row" id="lasso-options-row" hidden>
                <div style="display:flex; gap:5px; flex-wrap:wrap;">
                  <button type="button" class="studio-btn is-primary" id="btn-lasso-clear">Edit → Clear</button>
                  <button type="button" class="studio-btn" id="btn-lasso-deselect">Bỏ chọn</button>
                </div>
              </div>
            </div>

            <div class="color-card">
              <h3 class="studio-box-title">
                <span>Màu nổi / Màu nền</span>
                <button type="button" class="studio-btn" id="btn-swap-colors" title="Đảo màu FG/BG" style="padding:2px 7px;">⇄</button>
              </h3>
              <div class="fg-bg-widget">
                <div class="swatch-stack">
                  <label class="swatch-box swatch-bg" id="swatch-bg-box" title="Màu nền (Background)">
                    <input type="color" id="picker-bg-native" value="#c1e6fb" style="opacity:0; width:100%; height:100%; cursor:pointer;" />
                  </label>
                  <label class="swatch-box swatch-fg" id="swatch-fg-box" title="Màu nổi (Foreground)">
                    <input type="color" id="picker-fg-native" value="#4b9dde" style="opacity:0; width:100%; height:100%; cursor:pointer;" />
                  </label>
                </div>
                <div class="hex-inputs">
                  <div class="hex-row">
                    <span>FG #</span>
                    <input type="text" id="input-fg-hex" class="studio-input" maxlength="6" value="4b9dde" aria-label="Mã màu HTML Foreground" />
                  </div>
                  <div class="hex-row">
                    <span>BG #</span>
                    <input type="text" id="input-bg-hex" class="studio-input" maxlength="6" value="c1e6fb" aria-label="Mã màu HTML Background" />
                  </div>
                </div>
              </div>
              <div id="color-rgb-readout" style="font-size:11px; color:var(--studio-muted); font-family:var(--font-mono);"></div>
              <button type="button" class="studio-btn" id="btn-nv2-sky-colors" style="margin-top:7px; width:100%; justify-content:center;">Nạp nhanh #4b9dde &amp; #c1e6fb</button>
            </div>
          </aside>

          <!-- CENTER: CANVAS STAGE -->
          <div class="practice-stage-wrap">
            <div class="stage-toolbar">
              <span>Vùng làm việc GIMP (700 × 440 px)</span>
              <span id="stage-coord-readout" style="font-family: var(--font-mono);">x: 0, y: 0</span>
            </div>
            <div class="canvas-viewport">
              <div class="canvas-frame">
                <canvas id="gimp-display-canvas" width="${W}" height="${H}"></canvas>
              </div>
            </div>
            <div class="status-banner" id="gimp-status-bar">Sẵn sàng thực hành.</div>
          </div>

          <!-- RIGHT: LAYERS DIALOG & GUIDED CHECKLIST -->
          <aside class="studio-sidebar-right">
            <div class="layers-card">
              <h3 class="studio-box-title">
                <span>Hộp thoại Layers</span>
                <span style="font-size:10.5px;">Trên → Dưới</span>
              </h3>
              <div class="option-row">
                <div class="option-label"><span>Opacity lớp chọn</span><strong id="gimp-layer-opacity-val">100%</strong></div>
                <input type="range" id="gimp-layer-opacity" min="0" max="100" value="100" style="width:100%;" />
              </div>
              <div class="layers-list" id="gimp-layers-list"></div>
              <div class="layer-actions-grid">
                <button type="button" class="studio-btn" id="btn-layer-new">+ New</button>
                <button type="button" class="studio-btn" id="btn-layer-dup">Duplicate</button>
                <button type="button" class="studio-btn" id="btn-toggle-alpha">+ Alpha</button>
                <button type="button" class="studio-btn" id="btn-layer-up">↑ Lên</button>
                <button type="button" class="studio-btn" id="btn-layer-down">↓ Xuống</button>
                <button type="button" class="studio-btn" id="btn-layer-rename">Đổi tên</button>
              </div>
            </div>

            <div class="mission-card">
              <h3 class="studio-box-title">Nhiệm vụ cần đạt</h3>
              <ul class="checklist-items" id="gimp-mission-checklist"></ul>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    displayCanvas = document.getElementById('gimp-display-canvas');
    dctx = displayCanvas.getContext('2d');

    // Scenario buttons
    document.getElementById('practice-scenarios-bar').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-scenario]');
      if (btn) loadScenario(btn.dataset.scenario);
    });

    // Toolbox buttons
    document.getElementById('gimp-toolbox').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-tool]');
      if (!btn) return;
      state.activeTool = btn.dataset.tool;
      state.pickSourceMode = false;
      renderToolState();
      renderComposite();
      if (state.activeTool === 'lasso') {
        setStatus('Free Select: Nháy nhiều điểm quanh vùng bầu trời (nháy lại gần điểm đầu để khép kín vùng chọn), sau đó bấm Edit → Clear.');
      } else if (state.activeTool === 'clone' || state.activeTool === 'healing') {
        setStatus('Giữ Ctrl + Nháy chuột (hoặc bấm nút "Đặt vùng nguồn") để lấy mẫu, sau đó kéo vẽ.');
      } else {
        setStatus('Đã chọn công cụ ' + btn.querySelector('span').textContent + '.');
      }
    });

    // Brush size, tip, opacity
    document.getElementById('gimp-brush-size').addEventListener('input', (e) => {
      state.brushSize = Number(e.target.value);
      document.getElementById('gimp-brush-size-val').textContent = state.brushSize + ' px';
    });
    document.getElementById('gimp-brush-tip').addEventListener('change', (e) => {
      state.brushTip = e.target.value;
    });
    document.getElementById('gimp-tool-opacity').addEventListener('input', (e) => {
      state.toolOpacity = Number(e.target.value);
      document.getElementById('gimp-tool-opacity-val').textContent = state.toolOpacity + '%';
    });

    // Pick source helper button
    document.getElementById('btn-pick-source-mode').addEventListener('click', () => {
      state.pickSourceMode = !state.pickSourceMode;
      setStatus(state.pickSourceMode
        ? 'Hãy nháy chuột vào một điểm sạch trên ảnh để đặt tâm vùng nguồn.'
        : 'Đã tắt chế độ đặt vùng nguồn.');
    });

    // Lasso Clear & Deselect
    document.getElementById('btn-lasso-clear').addEventListener('click', clearSelectionOnActiveLayer);
    document.getElementById('btn-lasso-deselect').addEventListener('click', () => {
      state.lassoPoints = [];
      state.lassoClosed = false;
      renderComposite();
    });

    // Colors
    document.getElementById('picker-fg-native').addEventListener('input', (e) => {
      state.fgColor = e.target.value;
      renderColorWidgets();
    });
    document.getElementById('picker-bg-native').addEventListener('input', (e) => {
      state.bgColor = e.target.value;
      renderColorWidgets();
    });
    document.getElementById('input-fg-hex').addEventListener('change', (e) => {
      const val = e.target.value.replace('#', '').trim();
      if (/^[0-9a-fA-F]{6}$/.test(val)) {
        state.fgColor = '#' + val.toLowerCase();
        renderColorWidgets();
      }
    });
    document.getElementById('input-bg-hex').addEventListener('change', (e) => {
      const val = e.target.value.replace('#', '').trim();
      if (/^[0-9a-fA-F]{6}$/.test(val)) {
        state.bgColor = '#' + val.toLowerCase();
        renderColorWidgets();
      }
    });
    document.getElementById('btn-swap-colors').addEventListener('click', () => {
      const tmp = state.fgColor;
      state.fgColor = state.bgColor;
      state.bgColor = tmp;
      renderColorWidgets();
    });
    document.getElementById('btn-nv2-sky-colors').addEventListener('click', () => {
      state.fgColor = '#4b9dde';
      state.bgColor = '#c1e6fb';
      renderColorWidgets();
      setStatus('Đã nạp cặp màu xanh lam SGK: FG #4b9dde và BG #c1e6fb.');
    });

    // Topbar actions
    document.getElementById('btn-undo-gimp').addEventListener('click', undo);
    document.getElementById('btn-reset-scenario').addEventListener('click', () => loadScenario(state.scenario));

    const cmpBtn = document.getElementById('btn-compare-original');
    cmpBtn.addEventListener('pointerdown', () => { state.comparingOriginal = true; renderComposite(); });
    cmpBtn.addEventListener('pointerup', () => { state.comparingOriginal = false; renderComposite(); });
    cmpBtn.addEventListener('pointerleave', () => { if (state.comparingOriginal) { state.comparingOriginal = false; renderComposite(); } });

    // Thử nghiệm Luyện tập 2
    document.getElementById('btn-lt2-experiment').addEventListener('click', () => {
      loadScenario('nv2');
      state.fgColor = rgbToHex(100, 125, 125);
      state.bgColor = rgbToHex(225, 225, 0);
      // Tạo vùng chọn bầu trời mẫu sẵn trên anh_goc (không Alpha)
      state.lassoPoints = [{ x: 0, y: 0 }, { x: W, y: 0 }, { x: W, y: 180 }, { x: 0, y: 180 }];
      state.lassoClosed = true;
      renderAll();
      setStatus('Thí nghiệm Luyện tập 2: Màu nền đã đặt RGB(225,225,0) vàng, đang chọn trời trên anh_goc (không Alpha). Hãy bấm "Edit → Clear" để xem kết quả!');
    });

    // Layer controls
    document.getElementById('gimp-layers-list').addEventListener('click', (ev) => {
      const eye = ev.target.closest('[data-eye-layer]');
      if (eye) {
        const l = state.layers.find((x) => x.id === eye.dataset.eyeLayer);
        if (l) {
          l.visible = !l.visible;
          flagAction('toggleEye');
          renderLayerList();
          renderComposite();
        }
        return;
      }
      const item = ev.target.closest('[data-layer-id]');
      if (item) {
        state.selectedLayerId = item.dataset.layerId;
        renderLayerList();
      }
    });

    document.getElementById('gimp-layer-opacity').addEventListener('input', (e) => {
      const sel = getSelectedLayer();
      if (!sel) return;
      sel.opacity = Number(e.target.value);
      if (sel.opacity < 80) flagAction('changeOpacity');
      renderLayerList();
      renderComposite();
    });

    document.getElementById('btn-layer-new').addEventListener('click', () => {
      pushUndo();
      const idx = state.layers.findIndex((l) => l.id === state.selectedLayerId);
      const defaultName = state.scenario === 'nv2' ? 'bau_troi' : 'Lớp mới ' + state.nextLayerSeq;
      const name = window.prompt('Nhập tên lớp mới (Layer Name):', defaultName);
      if (!name) return;
      const newLayer = {
        id: 'layer_' + (state.nextLayerSeq++),
        name: name.trim(),
        visible: true,
        opacity: 100,
        hasAlpha: true,
        canvas: makeCanvas()
      };
      // Chèn ngay phía trên lớp đang chọn (nếu đang chọn anh_goc dưới cùng thì nằm dưới phong_canh)
      const insertAt = idx >= 0 ? idx : 0;
      state.layers.splice(insertAt, 0, newLayer);
      state.selectedLayerId = newLayer.id;
      if (name.trim() === 'bau_troi') flagAction('createdSkyLayer');
      renderLayerList();
      renderComposite();
      setStatus(`Đã tạo lớp mới "${newLayer.name}".`);
    });

    document.getElementById('btn-layer-dup').addEventListener('click', () => {
      const sel = getSelectedLayer();
      if (!sel) return;
      pushUndo();
      const idx = state.layers.indexOf(sel);
      const newName = state.scenario === 'nv2' && sel.name.includes('anh_goc') ? 'phong_canh' : sel.name + '_copy';
      const dup = {
        id: 'layer_' + (state.nextLayerSeq++),
        name: newName,
        visible: true,
        opacity: sel.opacity,
        hasAlpha: sel.hasAlpha,
        canvas: cloneCanvas(sel.canvas)
      };
      state.layers.splice(idx, 0, dup);
      state.selectedLayerId = dup.id;
      flagAction('duplicated');
      renderLayerList();
      renderComposite();
      setStatus(`Đã nhân bản lớp thành "${dup.name}".`);
    });

    document.getElementById('btn-toggle-alpha').addEventListener('click', () => {
      const sel = getSelectedLayer();
      if (!sel) return;
      pushUndo();
      if (sel.hasAlpha) {
        // Khi gỡ Alpha, lấp phần trong suốt bằng màu nền
        const temp = cloneCanvas(sel.canvas);
        const ctx = sel.canvas.getContext('2d');
        ctx.fillStyle = state.bgColor;
        ctx.fillRect(0, 0, W, H);
        ctx.drawImage(temp, 0, 0);
        sel.hasAlpha = false;
        setStatus(`Đã gỡ kênh Alpha khỏi lớp "${sel.name}".`);
      } else {
        sel.hasAlpha = true;
        flagAction('addedAlpha');
        setStatus(`Đã thêm kênh Alpha (Add Alpha Channel) cho lớp "${sel.name}".`);
      }
      flagAction('toggleAlpha');
      renderLayerList();
      renderComposite();
    });

    document.getElementById('btn-layer-up').addEventListener('click', () => {
      const idx = state.layers.findIndex((l) => l.id === state.selectedLayerId);
      if (idx > 0) {
        pushUndo();
        const [item] = state.layers.splice(idx, 1);
        state.layers.splice(idx - 1, 0, item);
        renderLayerList();
        renderComposite();
      }
    });

    document.getElementById('btn-layer-down').addEventListener('click', () => {
      const idx = state.layers.findIndex((l) => l.id === state.selectedLayerId);
      if (idx >= 0 && idx < state.layers.length - 1) {
        pushUndo();
        const [item] = state.layers.splice(idx, 1);
        state.layers.splice(idx + 1, 0, item);
        renderLayerList();
        renderComposite();
      }
    });

    document.getElementById('btn-layer-rename').addEventListener('click', () => {
      const sel = getSelectedLayer();
      if (!sel) return;
      const name = window.prompt('Đổi tên lớp:', sel.name);
      if (name && name.trim()) {
        sel.name = name.trim();
        renderLayerList();
      }
    });

    // Canvas interaction
    displayCanvas.addEventListener('pointerdown', (ev) => {
      const pt = getCanvasCoords(ev);
      const layer = getSelectedLayer();
      if (!layer) return;

      // Color Picker
      if (state.activeTool === 'picker') {
        renderComposite();
        const p = dctx.getImageData(pt.x, pt.y, 1, 1).data;
        state.fgColor = rgbToHex(p[0], p[1], p[2]);
        renderColorWidgets();
        setStatus(`Color Picker đã hút màu ${state.fgColor} (RGB: ${p[0]}, ${p[1]}, ${p[2]}).`);
        return;
      }

      // Free Select (Lasso)
      if (state.activeTool === 'lasso') {
        if (state.lassoClosed) {
          state.lassoPoints = [pt];
          state.lassoClosed = false;
        } else if (
          state.lassoPoints.length >= 3 &&
          Math.hypot(pt.x - state.lassoPoints[0].x, pt.y - state.lassoPoints[0].y) < 16
        ) {
          state.lassoClosed = true;
          setStatus('Đã khép kín vùng chọn! Bấm "Edit → Clear" ở bảng tuỳ chọn bên trái để xoá phần trời.');
        } else {
          state.lassoPoints.push(pt);
        }
        renderComposite();
        return;
      }

      // Clone / Healing pick source
      if ((state.activeTool === 'clone' || state.activeTool === 'healing') && (ev.ctrlKey || state.pickSourceMode)) {
        state.cloneSource = { x: pt.x, y: pt.y };
        state.pickSourceMode = false;
        flagAction('setSource');
        renderComposite();
        setStatus(`Đã đặt tâm vùng nguồn tại (${pt.x}, ${pt.y}). Giờ hãy rê chuột lên vết cần sửa!`);
        return;
      }

      if ((state.activeTool === 'clone' || state.activeTool === 'healing') && !state.cloneSource) {
        setStatus('Chưa có vùng nguồn! Giữ Ctrl + Nháy chuột (hoặc bấm "Đặt vùng nguồn") để lấy mẫu trước.');
        if (typeof window.Bai27.teacherNotify === 'function') {
          window.Bai27.teacherNotify('practice_need_source', {});
        }
        return;
      }

      pushUndo();
      displayCanvas.setPointerCapture(ev.pointerId);
      state.isDrawing = true;
      state.dragStart = pt;
      state.lastPt = pt;

      if (state.activeTool === 'bucket') {
        floodFillLayer(layer, pt.x, pt.y, state.fgColor);
        flagAction('used_bucket');
        state.isDrawing = false;
        renderComposite();
        renderLayerList();
        return;
      }

      if (state.activeTool === 'gradient') {
        state.strokeSnapshot = cloneCanvas(layer.canvas);
        return;
      }

      if (state.activeTool === 'clone' || state.activeTool === 'healing') {
        state.strokeSnapshot = cloneCanvas(layer.canvas);
        state.cloneOffset = { x: state.cloneSource.x - pt.x, y: state.cloneSource.y - pt.y };
        stampCloneOrHeal(layer, pt.x, pt.y, state.activeTool === 'healing');
        flagAction('used_' + state.activeTool);
        renderComposite();
        return;
      }

      // Brush / Eraser
      const ctx = layer.canvas.getContext('2d');
      stampBrush(ctx, pt.x, pt.y, state.fgColor, state.activeTool === 'eraser', layer.hasAlpha);
      flagAction('used_' + state.activeTool);
      renderComposite();
    });

    displayCanvas.addEventListener('pointermove', (ev) => {
      const pt = getCanvasCoords(ev);
      const coordEl = document.getElementById('stage-coord-readout');
      if (coordEl) coordEl.textContent = `x: ${pt.x}, y: ${pt.y}`;
      if (!state.isDrawing) return;

      const layer = getSelectedLayer();
      if (!layer) return;

      if (state.activeTool === 'gradient' && state.strokeSnapshot) {
        const ctx = layer.canvas.getContext('2d');
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(state.strokeSnapshot, 0, 0);
        ctx.save();
        applySelectionClip(ctx);
        const grad = ctx.createLinearGradient(state.dragStart.x, state.dragStart.y, pt.x, pt.y);
        grad.addColorStop(0, state.fgColor);
        grad.addColorStop(1, state.bgColor);
        ctx.globalAlpha = state.toolOpacity / 100;
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
        renderComposite();
        // Vẽ đường kéo gradient
        dctx.save();
        dctx.strokeStyle = '#FFFFFF';
        dctx.lineWidth = 2;
        dctx.beginPath();
        dctx.moveTo(state.dragStart.x, state.dragStart.y);
        dctx.lineTo(pt.x, pt.y);
        dctx.stroke();
        dctx.restore();
        return;
      }

      if (state.activeTool === 'clone' || state.activeTool === 'healing') {
        const isHeal = state.activeTool === 'healing';
        strokeLine(layer.canvas.getContext('2d'), state.lastPt, pt, (x, y) => {
          stampCloneOrHeal(layer, x, y, isHeal);
        });
        state.lastPt = pt;
        renderComposite();
        return;
      }

      if (state.activeTool === 'brush' || state.activeTool === 'eraser') {
        const ctx = layer.canvas.getContext('2d');
        const isErase = state.activeTool === 'eraser';
        strokeLine(ctx, state.lastPt, pt, (x, y) => {
          stampBrush(ctx, x, y, state.fgColor, isErase, layer.hasAlpha);
        });
        state.lastPt = pt;
        renderComposite();
      }
    });

    displayCanvas.addEventListener('pointerup', () => {
      if (!state.isDrawing) return;
      state.isDrawing = false;
      if (state.activeTool === 'gradient') {
        flagAction('used_gradient');
        if (state.scenario === 'nv2') flagAction('filledGradient');
      }
      state.strokeSnapshot = null;
      renderLayerList();
      renderComposite();
    });

    // Keyboard Ctrl+Z inside Practice
    document.addEventListener('keydown', (ev) => {
      const panel = document.getElementById('panel-practice');
      if (panel && panel.classList.contains('is-active') && (ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z') {
        ev.preventDefault();
        undo();
      }
    });

    // Marching ants animation
    if (!antsTimer) {
      antsTimer = setInterval(() => {
        if (state.lassoPoints.length > 0 && document.getElementById('panel-practice').classList.contains('is-active')) {
          antsPhase = (antsPhase + 2) % 22;
          renderComposite();
        }
      }, 140);
    }
  }

  window.Bai27.initPractice = function () {
    const root = document.getElementById('practice-root');
    if (!root) return;
    root.innerHTML = buildWorkbenchMarkup();
    bindEvents();
    loadScenario('nv1');
    state.initialized = true;
  };

  window.Bai27.onPracticeTabShown = function (requestedScenario) {
    if (requestedScenario && SCENARIOS.some((s) => s.id === requestedScenario)) {
      loadScenario(requestedScenario);
    } else {
      renderComposite();
    }
  };
})();
