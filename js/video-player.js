(function () {
  'use strict';

  window.Bai27 = window.Bai27 || {};

  const NOTES_KEY = 'bai27_video_notes_v1';

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function loadNotes() {
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveNotes(notes) {
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch (e) {}
  }

  function buildVideoMarkup() {
    const chapters = window.Bai27.VIDEO_CHAPTERS || [];

    return `
      <div class="video-layout">
        <!-- MAIN VIDEO STAGE -->
        <div class="video-main-card">
          <div class="video-header-bar">
            <div>
              <strong style="font-size:15px;">Video bài giảng Bài 27: Công cụ vẽ và một số ứng dụng</strong>
              <div style="font-size:12px; color:#9DB0BA;">Giọng đọc tiếng Việt • Học cùng Cô Dung</div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="studio-btn is-primary" id="btn-toggle-slideshow">Trình chiếu tương tác (Canvas)</button>
              <a class="studio-btn" href="assets/video_bai_27.mp4" download="Video_Bai_27_GIMP_TinHoc11.mp4">⬇ Tải MP4</a>
            </div>
          </div>

          <div class="video-stage" id="video-mp4-stage">
            <video id="lecture-video" controls preload="metadata" playsinline src="assets/video_bai_27.mp4"></video>
          </div>

          <div class="video-stage" id="video-canvas-stage" hidden>
            <canvas id="interactive-slide-canvas" width="960" height="540"></canvas>
            <div style="padding:10px 16px; background:#1B2126; color:#fff; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
              <span id="slide-idx-label" style="font-size:13px;">Slide 1 / 7</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="studio-btn" id="slide-prev-btn">← Trước</button>
                <button type="button" class="studio-btn is-primary" id="slide-speak-btn">🔊 Nghe cô giảng slide</button>
                <button type="button" class="studio-btn" id="slide-next-btn">Tiếp →</button>
              </div>
            </div>
          </div>

          <div class="video-controls-bar">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span style="font-size:13px; color:var(--ink-muted); font-weight:600;">Tốc độ phát:</span>
              <div class="speed-pills" id="video-speed-pills">
                <button type="button" class="btn btn-sm" data-speed="0.75">0.75x</button>
                <button type="button" class="btn btn-sm btn-teal" data-speed="1">1x</button>
                <button type="button" class="btn btn-sm" data-speed="1.25">1.25x</button>
                <button type="button" class="btn btn-sm" data-speed="1.5">1.5x</button>
              </div>
            </div>
            <span style="font-size:13px; color:var(--ink-muted);">Chọn chương bên phải để tua nhanh đến nội dung cần xem lại.</span>
          </div>

          <!-- HỌC CÙNG CÔ DUNG -->
          <div class="video-teacher-card" id="video-teacher-card">
            <div class="video-teacher-avatar" id="video-teacher-avatar"></div>
            <div class="video-teacher-content">
              <div class="video-teacher-top">
                <div>
                  <strong class="video-teacher-title">Học cùng Cô Dung</strong>
                  <span class="video-teacher-chapter" id="video-teacher-chapter">Chương 1</span>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm btn-outline" id="video-teacher-speak">🔊 Nghe cô nhắc ý chính</button>
                  <button type="button" class="btn btn-sm btn-amber" id="video-teacher-jump" hidden></button>
                </div>
              </div>
              <p class="video-teacher-comment" id="video-teacher-comment"></p>
              <div class="checkpoint-box">
                <div class="checkpoint-q" id="video-checkpoint-q"></div>
                <div class="checkpoint-pills" id="video-checkpoint-opts"></div>
                <div class="checkpoint-fb" id="video-checkpoint-fb" hidden></div>
              </div>
            </div>
          </div>

          <!-- GHI CHÚ CÁ NHÂN THEO MỐC GIỜ -->
          <div class="video-notes-card">
            <h4 style="margin:0 0 8px; font-size:14.5px; color:var(--teal-dark);">Ghi chú cá nhân theo mốc giờ</h4>
            <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
              <input type="text" id="video-note-input" placeholder="Ghi chú ý quan trọng tại thời điểm đang xem..." style="flex:1; min-width:200px; padding:7px 10px; border:1px solid var(--border); border-radius:6px; font-family:inherit;" />
              <button type="button" class="btn btn-sm btn-teal" id="video-note-save">Lưu tại mốc giờ</button>
            </div>
            <div id="video-notes-list"></div>
          </div>
        </div>

        <!-- CHAPTERS SIDEBAR -->
        <aside class="video-side-card">
          <div style="padding:14px 16px; border-bottom:1px solid var(--border); background:var(--surface-alt);">
            <h3 style="margin:0; font-size:16px; color:var(--teal-dark);">Mục lục 7 chương bài giảng</h3>
            <p style="margin:3px 0 0; font-size:12.5px; color:var(--ink-muted);">Nháy vào từng chương để tua nhanh và trả lời câu hỏi cùng cô giáo.</p>
          </div>
          <ul class="chapter-list" id="video-chapters-list">
            ${chapters.map((ch, idx) => `
              <li>
                <button type="button" class="chapter-btn ${idx === 0 ? 'is-active' : ''}" data-ch-start="${ch.start}" data-ch-idx="${idx}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                    <strong style="font-size:13.5px; color:var(--ink);">${ch.title}</strong>
                    <span class="chapter-time">${fmtTime(ch.start)}</span>
                  </div>
                  <div style="font-size:12px; color:var(--ink-muted); margin-top:3px;">${ch.summary}</div>
                </button>
              </li>
            `).join('')}
          </ul>
        </aside>
      </div>
    `;
  }

  function renderSlideCanvas(slideIdx) {
    const canvas = document.getElementById('interactive-slide-canvas');
    const lbl = document.getElementById('slide-idx-label');
    const chapters = window.Bai27.VIDEO_CHAPTERS || [];
    const subtitles = window.Bai27.VIDEO_SUBTITLES || [];
    if (!canvas || !chapters.length) return;

    const ch = chapters[slideIdx] || chapters[0];
    if (lbl) lbl.textContent = `Slide ${slideIdx + 1} / ${chapters.length}: ${ch.title}`;

    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = '#141B20';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#0B7A75';
    ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(ch.title, 28, 42);

    ctx.fillStyle = '#F6F8F9';
    ctx.fillRect(28, 92, w - 56, h - 122);

    ctx.fillStyle = '#075955';
    ctx.font = 'bold 19px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText('Tóm tắt trọng tâm:', 56, 134);

    ctx.fillStyle = '#102027';
    ctx.font = '17px "Be Vietnam Pro", Arial, sans-serif';
    const bullets = subtitles.filter((s) => s.chapterId === ch.id);
    let y = 175;
    bullets.forEach((b, idx) => {
      const words = (idx + 1) + '. ' + b.text;
      const parts = words.split(' ');
      let line = '';
      parts.forEach((word) => {
        const test = line ? line + ' ' + word : word;
        if (ctx.measureText(test).width > w - 120) {
          ctx.fillText(line, 56, y);
          y += 28;
          line = word;
        } else {
          line = test;
        }
      });
      if (line) {
        ctx.fillText(line, 56, y);
        y += 40;
      }
    });
  }

  window.Bai27.initVideo = function () {
    const root = document.getElementById('video-root');
    if (!root) return;

    root.innerHTML = buildVideoMarkup();

    const video = document.getElementById('lecture-video');
    const mp4Stage = document.getElementById('video-mp4-stage');
    const canvasStage = document.getElementById('video-canvas-stage');
    const toggleSlideBtn = document.getElementById('btn-toggle-slideshow');
    const chapters = window.Bai27.VIDEO_CHAPTERS || [];
    const subtitles = window.Bai27.VIDEO_SUBTITLES || [];
    const coachData = window.Bai27.CHAPTER_COACH || {};

    let slideshowMode = false;
    let slideIdx = 0;
    let activeChIdx = 0;
    let teacherTalking = false;
    let answeredChapters = {};

    function renderTeacherPanel(chIdx, forceMood) {
      const ch = chapters[chIdx] || chapters[0];
      if (!ch) return;
      const coach = coachData[ch.id] || {
        mood: 'explaining',
        comment: ch.summary,
        question: '',
        options: [],
        ans: 0,
        praise: ''
      };

      const avatarEl = document.getElementById('video-teacher-avatar');
      const chLabel = document.getElementById('video-teacher-chapter');
      const commentEl = document.getElementById('video-teacher-comment');
      const qEl = document.getElementById('video-checkpoint-q');
      const optsEl = document.getElementById('video-checkpoint-opts');
      const fbEl = document.getElementById('video-checkpoint-fb');
      const jumpBtn = document.getElementById('video-teacher-jump');

      const mood = forceMood || coach.mood;
      const isPlaying = Boolean(video && !video.paused && !video.ended && !slideshowMode);
      if (avatarEl && typeof window.Bai27.renderTeacherSvg === 'function') {
        avatarEl.innerHTML = window.Bai27.renderTeacherSvg(mood, isPlaying || teacherTalking);
      }
      if (chLabel) chLabel.textContent = ch.title;
      if (commentEl) commentEl.textContent = coach.comment;

      if (jumpBtn) {
        if (coach.jumpScenario) {
          jumpBtn.hidden = false;
          jumpBtn.textContent = coach.jumpLabel || 'Thực hành ngay';
          jumpBtn.setAttribute('data-jump-tab', 'practice');
          jumpBtn.setAttribute('data-scenario', coach.jumpScenario);
        } else {
          jumpBtn.hidden = true;
        }
      }

      if (qEl) qEl.textContent = coach.question ? 'Câu hỏi cùng cô: ' + coach.question : '';
      if (optsEl) {
        const chosen = answeredChapters[ch.id];
        optsEl.innerHTML = (coach.options || []).map((opt, idx) => {
          let cls = 'checkpoint-pill';
          if (typeof chosen === 'number') {
            if (idx === coach.ans) cls += ' is-correct';
            else if (idx === chosen) cls += ' is-wrong';
          }
          return `<button type="button" class="${cls}" data-cp-opt="${idx}">${opt}</button>`;
        }).join('');
      }
      if (fbEl) {
        const chosen = answeredChapters[ch.id];
        if (typeof chosen === 'number') {
          fbEl.hidden = false;
          fbEl.textContent = chosen === coach.ans
            ? coach.praise
            : 'Chưa đúng rồi, em xem lại gợi ý ở đáp án xanh hoặc tua lại đoạn này nhé!';
        } else {
          fbEl.hidden = true;
        }
      }
    }

    function updateAvatarSpeakingOnly() {
      const avatarEl = document.getElementById('video-teacher-avatar');
      const ch = chapters[activeChIdx] || chapters[0];
      const coach = ch ? (coachData[ch.id] || {}) : {};
      const isPlaying = Boolean(video && !video.paused && !video.ended && !slideshowMode);
      if (avatarEl && typeof window.Bai27.renderTeacherSvg === 'function') {
        avatarEl.innerHTML = window.Bai27.renderTeacherSvg(coach.mood || 'explaining', isPlaying || teacherTalking);
      }
    }

    function seekTo(timeSec, explicitChIdx) {
      const targetIdx = (typeof explicitChIdx === 'number' && explicitChIdx >= 0)
        ? explicitChIdx
        : Math.max(0, chapters.findIndex((c, idx) => timeSec >= c.start && (idx === chapters.length - 1 || timeSec < c.end)));
      activeChIdx = targetIdx;
      document.querySelectorAll('#video-chapters-list .chapter-btn').forEach((b, idx) => {
        b.classList.toggle('is-active', idx === activeChIdx);
      });
      renderTeacherPanel(activeChIdx);

      if (slideshowMode) {
        slideIdx = targetIdx;
        renderSlideCanvas(slideIdx);
      } else if (video) {
        const applySeek = () => {
          video.currentTime = timeSec;
          video.play().catch(() => {});
        };
        if (video.readyState >= 1) {
          applySeek();
        } else {
          video.addEventListener('loadedmetadata', applySeek, { once: true });
          video.load();
        }
      }
    }

    // Chapters click
    document.getElementById('video-chapters-list').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-ch-start]');
      if (!btn) return;
      seekTo(Number(btn.dataset.chStart), Number(btn.dataset.chIdx));
    });

    // Checkpoint mini-quiz click
    document.getElementById('video-checkpoint-opts').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-cp-opt]');
      if (!btn) return;
      const ch = chapters[activeChIdx] || chapters[0];
      if (!ch) return;
      const coach = coachData[ch.id];
      if (!coach) return;
      const chosen = Number(btn.dataset.cpOpt);
      answeredChapters[ch.id] = chosen;
      renderTeacherPanel(activeChIdx, chosen === coach.ans ? 'celebrating' : 'thinking');
    });

    // Cô giáo đọc ý chính chương hiện tại
    document.getElementById('video-teacher-speak').addEventListener('click', () => {
      const ch = chapters[activeChIdx] || chapters[0];
      const coach = ch ? (coachData[ch.id] || {}) : {};
      const text = coach.comment || (ch ? ch.summary : '');
      if (!text || typeof window.Bai27.speakVietnamese !== 'function') return;
      window.Bai27.speakVietnamese(text, (talking) => {
        teacherTalking = talking;
        updateAvatarSpeakingOnly();
      }, ch ? ch.id : null);
    });

    // Playback speed pills
    document.getElementById('video-speed-pills').addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-speed]');
      if (!btn || !video) return;
      const spd = Number(btn.dataset.speed);
      video.playbackRate = spd;
      document.querySelectorAll('#video-speed-pills .btn').forEach((b) => {
        b.classList.toggle('btn-teal', b === btn);
      });
    });

    // Video timeupdate + play/pause sync
    if (video) {
      video.addEventListener('play', updateAvatarSpeakingOnly);
      video.addEventListener('pause', updateAvatarSpeakingOnly);
      video.addEventListener('ended', () => {
        updateAvatarSpeakingOnly();
        window.Bai27.markVideoWatched();
      });

      video.addEventListener('timeupdate', () => {
        const t = video.currentTime;
        if (t > 12) window.Bai27.markVideoWatched();

        const chIdx = chapters.findIndex((c, idx) => t >= c.start && (idx === chapters.length - 1 || t < c.end));
        if (chIdx >= 0 && chIdx !== activeChIdx) {
          activeChIdx = chIdx;
          document.querySelectorAll('#video-chapters-list .chapter-btn').forEach((b, idx) => {
            b.classList.toggle('is-active', idx === chIdx);
          });
          renderTeacherPanel(chIdx);
        }
      });
    }

    function renderNotes() {
      const list = document.getElementById('video-notes-list');
      if (!list) return;
      const notes = loadNotes();
      if (!notes.length) {
        list.innerHTML = '<p style="color:var(--ink-muted); margin:0; font-size:13.5px;">Chưa có ghi chú nào. Hãy nhập ghi chú và bấm Lưu tại mốc giờ đang xem.</p>';
        return;
      }
      list.innerHTML = notes.map((n, i) => `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:6px 0; border-bottom:1px solid var(--border); font-size:13.5px;">
          <button type="button" class="btn btn-sm" data-note-jump="${n.time}">[${fmtTime(n.time)}]</button>
          <span style="flex:1;">${n.text}</span>
          <button type="button" class="btn btn-sm" data-note-del="${i}" title="Xoá ghi chú">✕</button>
        </div>
      `).join('');
    }

    document.getElementById('video-note-save').addEventListener('click', () => {
      const inp = document.getElementById('video-note-input');
      const txt = inp.value.trim();
      if (!txt) return;
      const notes = loadNotes();
      notes.push({ time: video ? Math.floor(video.currentTime) : 0, text: txt });
      saveNotes(notes);
      inp.value = '';
      renderNotes();
    });

    document.getElementById('video-notes-list').addEventListener('click', (ev) => {
      const jBtn = ev.target.closest('[data-note-jump]');
      if (jBtn) {
        seekTo(Number(jBtn.dataset.noteJump));
        return;
      }
      const dBtn = ev.target.closest('[data-note-del]');
      if (dBtn) {
        const notes = loadNotes();
        notes.splice(Number(dBtn.dataset.noteDel), 1);
        saveNotes(notes);
        renderNotes();
      }
    });

    // Interactive Canvas Slideshow Mode
    toggleSlideBtn.addEventListener('click', () => {
      slideshowMode = !slideshowMode;
      mp4Stage.hidden = slideshowMode;
      canvasStage.hidden = !slideshowMode;
      if (slideshowMode) {
        if (video) video.pause();
        toggleSlideBtn.textContent = '◀ Quay lại Video MP4';
        slideIdx = activeChIdx;
        renderSlideCanvas(slideIdx);
      } else {
        if (typeof window.Bai27.stopTeacherSpeech === 'function') window.Bai27.stopTeacherSpeech();
        teacherTalking = false;
        toggleSlideBtn.textContent = 'Trình chiếu tương tác (Canvas)';
      }
      updateAvatarSpeakingOnly();
    });

    document.getElementById('slide-prev-btn').addEventListener('click', () => {
      slideIdx = (slideIdx - 1 + chapters.length) % chapters.length;
      activeChIdx = slideIdx;
      renderSlideCanvas(slideIdx);
      renderTeacherPanel(slideIdx);
    });
    document.getElementById('slide-next-btn').addEventListener('click', () => {
      slideIdx = (slideIdx + 1) % chapters.length;
      activeChIdx = slideIdx;
      renderSlideCanvas(slideIdx);
      renderTeacherPanel(slideIdx);
    });
    document.getElementById('slide-speak-btn').addEventListener('click', () => {
      if (!chapters[slideIdx] || typeof window.Bai27.speakVietnamese !== 'function') return;
      const ch = chapters[slideIdx];
      const text = subtitles.filter((s) => s.chapterId === ch.id).map((s) => s.text).join(' ');
      window.Bai27.speakVietnamese(text, (talking) => {
        teacherTalking = talking;
        updateAvatarSpeakingOnly();
      }, ch.id);
    });

    renderTeacherPanel(0);
    renderNotes();
  };

  window.Bai27.onVideoTabShown = function () {
    const video = document.getElementById('lecture-video');
    if (video && video.readyState === 0) {
      video.load();
    }
  };
})();
