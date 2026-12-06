(function () {
  'use strict';

  window.Bai27 = window.Bai27 || {};
  const STORAGE_KEY = 'bai27_tin11_progress_v1';

  const DEFAULT_PROGRESS = {
    theorySections: {},
    practiceScenarios: {},
    games: {
      quiz: false,
      memory: false,
      crossword: false,
      matching: false,
      arcade: false
    },
    videoWatched: false
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
      const parsed = JSON.parse(raw);
      return {
        theorySections: parsed.theorySections || {},
        practiceScenarios: parsed.practiceScenarios || {},
        games: Object.assign({}, DEFAULT_PROGRESS.games, parsed.games || {}),
        videoWatched: Boolean(parsed.videoWatched)
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
    }
  }

  const progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      // Ignore storage errors in restricted contexts
    }
    updateGlobalProgressUI();
  }

  function updateGlobalProgressUI() {
    const theoryCount = Math.min(6, Object.keys(progress.theorySections).length);
    const practiceCount = Math.min(5, Object.keys(progress.practiceScenarios).length);
    const gameCount = Object.values(progress.games).filter(Boolean).length;
    const videoPoint = progress.videoWatched ? 1 : 0;

    const totalPoints = 6 + 5 + 5 + 1; // 17 milestones
    const earned = theoryCount + practiceCount + gameCount + videoPoint;
    const pct = Math.round((earned / totalPoints) * 100);

    const pctEl = document.getElementById('global-mastery-pct');
    if (pctEl) pctEl.textContent = pct + '%';

    const theoryPct = Math.round((theoryCount / 6) * 100);
    const bar = document.getElementById('theory-progress-bar');
    const txt = document.getElementById('theory-progress-text');
    if (bar) bar.style.width = theoryPct + '%';
    if (txt) txt.textContent = theoryPct + '%';
  }

  window.Bai27.markTheorySection = function (id) {
    if (!progress.theorySections[id]) {
      progress.theorySections[id] = true;
      saveProgress();
    }
  };

  window.Bai27.markPracticeDone = function (scenarioId) {
    if (!progress.practiceScenarios[scenarioId]) {
      progress.practiceScenarios[scenarioId] = true;
      saveProgress();
    }
  };

  window.Bai27.markGameDone = function (gameKey) {
    if (!progress.games[gameKey]) {
      progress.games[gameKey] = true;
      saveProgress();
    }
    if (typeof window.Bai27.teacherNotify === 'function') {
      window.Bai27.teacherNotify('game_done', { gameKey: gameKey });
    }
  };

  window.Bai27.markVideoWatched = function () {
    if (!progress.videoWatched) {
      progress.videoWatched = true;
      saveProgress();
    }
  };

  window.Bai27.getProgress = function () {
    return progress;
  };

  function activateTab(tabName, options) {
    const opts = options || {};
    const tabs = Array.from(document.querySelectorAll('.nav-tab'));
    const panels = Array.from(document.querySelectorAll('.tab-panel'));

    tabs.forEach((btn) => {
      const match = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    panels.forEach((panel) => {
      const match = panel.id === 'panel-' + tabName;
      panel.classList.toggle('is-active', match);
      panel.hidden = !match;
    });

    if (opts.updateHash !== false) {
      try {
        history.replaceState(null, '', '#' + tabName);
      } catch (e) {
        // Ignore on restricted file:// origins
      }
    }

    if (tabName === 'practice' && typeof window.Bai27.onPracticeTabShown === 'function') {
      window.Bai27.onPracticeTabShown(opts.scenario);
    }
    if (tabName === 'video' && typeof window.Bai27.onVideoTabShown === 'function') {
      window.Bai27.onVideoTabShown();
    }
    if (tabName === 'games' && typeof window.Bai27.onGamesTabShown === 'function') {
      window.Bai27.onGamesTabShown();
    }
    if (typeof window.Bai27.teacherNotify === 'function') {
      window.Bai27.teacherNotify('tab_change', { tab: tabName });
    }
  }

  window.Bai27.switchTab = activateTab;

  document.addEventListener('DOMContentLoaded', function () {
    const tabs = Array.from(document.querySelectorAll('.nav-tab'));
    tabs.forEach((btn, idx) => {
      btn.addEventListener('click', function () {
        activateTab(btn.dataset.tab);
      });
      btn.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowRight') {
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activateTab(next.dataset.tab);
        } else if (ev.key === 'ArrowLeft') {
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev.dataset.tab);
        }
      });
    });

    document.addEventListener('click', function (ev) {
      const jumpBtn = ev.target.closest('[data-jump-tab]');
      if (jumpBtn) {
        const targetTab = jumpBtn.getAttribute('data-jump-tab');
        const scenario = jumpBtn.getAttribute('data-scenario') || undefined;
        activateTab(targetTab, { scenario: scenario });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    if (typeof window.Bai27.initTheory === 'function') window.Bai27.initTheory();
    if (typeof window.Bai27.initPractice === 'function') window.Bai27.initPractice();
    if (typeof window.Bai27.initGames === 'function') window.Bai27.initGames();
    if (typeof window.Bai27.initVideo === 'function') window.Bai27.initVideo();
    if (typeof window.Bai27.initTeacher === 'function') window.Bai27.initTeacher();

    const hashTab = (window.location.hash || '').replace('#', '');
    if (['theory', 'practice', 'games', 'video'].includes(hashTab)) {
      activateTab(hashTab, { updateHash: false });
    } else {
      activateTab('theory', { updateHash: false });
    }

    window.Bai27.markTheorySection('sec-goals');
    updateGlobalProgressUI();
  });
})();
