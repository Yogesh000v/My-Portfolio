/* =========================================================================
   YOGESH KUMAR — INTERACTIVE PRESENTATION GUIDE (v89)
   Tracks scroll position across sections and presents real resume details
   like a live slide deck, with typewriter script, PREV/NEXT navigation,
   optional Web Speech API voice narration (OFF by default), and minimize.
   ========================================================================= */

(function () {
  'use strict';

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SLIDES = [
    {
      id: 'home',
      step: '01',
      label: 'INTRO',
      text: "Hi! I'm Yogesh Kumar — B.Tech CSE '27 undergraduate building FastAPI backends, Vision AI apps, and SQL analytics dashboards."
    },
    {
      id: 'profile',
      step: '02',
      label: 'PROFILE',
      text: 'I focus on Full-Stack Web Development and Data Analytics. Use the sidebar tabs here to explore my education, focus tracks, and links.'
    },
    {
      id: 'skills',
      step: '03',
      label: 'SKILLS',
      text: 'My core toolkit includes Python, FastAPI, JavaScript, React.js, SQLite/PostgreSQL, Power BI, Tableau, Excel, and Git/GitHub.'
    },
    {
      id: 'projects',
      step: '04',
      label: 'PROJECTS',
      text: 'Featured build: AI Smart Agriculture Assistant — 50+ REST APIs, 38-crop disease scanning, Open-Meteo weather, and 9 languages.'
    },
    {
      id: 'resume',
      step: '05',
      label: 'RESUME',
      text: 'Inspect my full resume right here — open the inline PDF preview, view the printable HTML version, or download the PDF instantly.'
    },
    {
      id: 'credentials',
      step: '06',
      label: 'CREDENTIALS',
      text: 'Dec 2026 Deloitte Australia Data Analytics Job Simulation, plus 4 verified certificates ready to preview and download.'
    },
    {
      id: 'contact',
      step: '07',
      label: 'CONTACT',
      text: 'Open to entry-level Full-Stack Developer roles in India! Copy my email or send a message below — let us build something great.'
    }
  ];

  function createUI() {
    const root = document.createElement('aside');
    root.className = 'presenter-hud';
    root.id = 'presenterHud';
    root.setAttribute('aria-label', 'Portfolio presentation guide');
    root.innerHTML = `
      <button type="button" class="presenter-restore" id="presenterRestore" aria-label="Open presentation guide" hidden>
        <span class="presenter-dot" aria-hidden="true"></span>
        <span class="mono">GUIDE</span>
      </button>

      <div class="presenter-card" id="presenterCard">
        <div class="presenter-3d-stage" id="presenter3dWrap" aria-hidden="true">
          <canvas id="presenter3dCanvas"></canvas>
          <span class="presenter-3d-badge mono">3D</span>
        </div>

        <div class="presenter-head">
          <div class="presenter-id">
            <div class="presenter-avatar-ring" aria-hidden="true">
              <img src="./assets/icon-192.png" alt="" width="28" height="28">
              <span class="presenter-eq" id="presenterEq" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>
            <div>
              <div class="presenter-meta mono">
                <span id="presenterStep">01/07</span>
                <span>·</span>
                <span id="presenterLabel">INTRO</span>
              </div>
              <div class="presenter-role">Yogesh · Guide</div>
            </div>
          </div>

          <div class="presenter-head-actions">
            <button type="button" class="presenter-icon-btn" id="presenterVoice" aria-pressed="false" aria-label="Toggle voice narration" title="Voice narration">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
              </svg>
            </button>
            <button type="button" class="presenter-icon-btn" id="presenterMin" aria-label="Minimize presentation guide" title="Minimize">−</button>
          </div>
        </div>

        <p class="presenter-text" id="presenterText" aria-live="polite"></p>

        <div class="presenter-foot">
          <div class="presenter-dots" id="presenterDots" aria-hidden="true">
            ${SLIDES.map((s, i) => `<span class="p-dot${i === 0 ? ' is-active' : ''}" data-dot="${i}"></span>`).join('')}
          </div>
          <div class="presenter-nav">
            <button type="button" class="presenter-step-btn" id="presenterPrev" aria-label="Previous section">‹</button>
            <button type="button" class="presenter-step-btn" id="presenterNext" aria-label="Next section">›</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(root);
    return root;
  }

  function init() {
    const hud = createUI();
    const card = document.getElementById('presenterCard');
    const restoreBtn = document.getElementById('presenterRestore');
    const stepEl = document.getElementById('presenterStep');
    const labelEl = document.getElementById('presenterLabel');
    const textEl = document.getElementById('presenterText');
    const eqEl = document.getElementById('presenterEq');
    const voiceBtn = document.getElementById('presenterVoice');
    const minBtn = document.getElementById('presenterMin');
    const prevBtn = document.getElementById('presenterPrev');
    const nextBtn = document.getElementById('presenterNext');
    const dots = Array.from(document.querySelectorAll('.p-dot'));

    let currentIdx = -1;
    let voiceOn = false;
    let minimized = window.innerWidth <= 560;
    let typeTimer = null;

    if (minimized) {
      card.hidden = true;
      restoreBtn.hidden = false;
    }

    function stopSpeech() {
      try {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      } catch (_) {}
    }

    function speak(text) {
      if (!voiceOn || !('speechSynthesis' in window)) return;
      try {
        stopSpeech();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 1.03;
        u.pitch = 1.0;
        u.onstart = () => eqEl && eqEl.classList.add('is-speaking');
        u.onend = () => eqEl && eqEl.classList.remove('is-speaking');
        u.onerror = () => eqEl && eqEl.classList.remove('is-speaking');
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }

    function typeText(text) {
      if (typeTimer) clearTimeout(typeTimer);
      if (REDUCED_MOTION) {
        textEl.textContent = text;
        window.dispatchEvent(new CustomEvent('presenter:speaking', { detail: { speaking: false } }));
        return;
      }
      textEl.textContent = '';
      if (eqEl) eqEl.classList.add('is-speaking');
      window.dispatchEvent(new CustomEvent('presenter:speaking', { detail: { speaking: true } }));
      let i = 0;
      const tick = () => {
        i += 2;
        textEl.textContent = text.slice(0, i);
        if (i < text.length) {
          typeTimer = setTimeout(tick, 18);
        } else if (!voiceOn && eqEl) {
          eqEl.classList.remove('is-speaking');
          window.dispatchEvent(new CustomEvent('presenter:speaking', { detail: { speaking: false } }));
        }
      };
      tick();
    }

    function setSlide(idx, force = false) {
      if (idx === currentIdx && !force) return;
      currentIdx = idx;
      const s = SLIDES[idx];
      if (!s) return;

      stepEl.textContent = `${s.step}/0${SLIDES.length}`;
      labelEl.textContent = s.label;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      prevBtn.disabled = idx <= 0;
      nextBtn.disabled = idx >= SLIDES.length - 1;
      window.dispatchEvent(new CustomEvent('presenter:slide', { detail: { index: idx, id: s.id } }));

      if (!minimized) {
        typeText(s.text);
        speak(s.text);
      }
    }

    function goToSlide(idx) {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, idx));
      const el = document.getElementById(SLIDES[clamped].id);
      if (el) {
        el.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
      }
      setSlide(clamped, true);
    }

    // Show presenter HUD smoothly once user starts scrolling (hide inside #resume so it never overlaps the big PPT stage!)
    function updateVisibility() {
      const resumeEl = document.getElementById('resume');
      let onResume = false;
      if (resumeEl) {
        const r = resumeEl.getBoundingClientRect();
        onResume = r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.25;
      }
      const show = window.scrollY > 140 && !onResume;
      hud.classList.toggle('is-visible', show);
    }
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    // Track active section with IntersectionObserver
    const sectionEls = SLIDES.map((s) => document.getElementById(s.id)).filter(Boolean);
    if ('IntersectionObserver' in window && sectionEls.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const idx = SLIDES.findIndex((s) => s.id === entry.target.id);
            if (idx >= 0) setSlide(idx);
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
      );
      sectionEls.forEach((el) => io.observe(el));
    }

    setSlide(0);

    prevBtn.addEventListener('click', () => goToSlide(currentIdx - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIdx + 1));

    voiceBtn.addEventListener('click', () => {
      voiceOn = !voiceOn;
      voiceBtn.setAttribute('aria-pressed', voiceOn ? 'true' : 'false');
      if (voiceOn) speak(SLIDES[currentIdx]?.text || '');
      else {
        stopSpeech();
        if (eqEl) eqEl.classList.remove('is-speaking');
      }
    });

    minBtn.addEventListener('click', () => {
      minimized = true;
      card.hidden = true;
      restoreBtn.hidden = false;
      stopSpeech();
    });

    restoreBtn.addEventListener('click', () => {
      minimized = false;
      restoreBtn.hidden = true;
      card.hidden = false;
      setSlide(Math.max(0, currentIdx), true);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
