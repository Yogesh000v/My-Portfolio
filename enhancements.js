/* =========================================================================
   PORTFOLIO ENHANCEMENTS (v139)
   1. Recruiter View (1-screen summary modal)
   2. Skill -> Project Constellation Highlighting
   3. Career Timeline Rocket Progress
   4. Day Sky / Night Sky Theme Switch
   ========================================================================= */
(function () {
  'use strict';

  const THEME_KEY = 'portfolio_sky_theme';

  /* 1. Day Sky / Night Sky Switch */
  function initSkyTheme() {
    const btn = document.getElementById('skyThemeBtn');
    if (!btn) return;

    const apply = (mode) => {
      const isDay = mode === 'day';
      document.documentElement.classList.toggle('theme-day', isDay);
      btn.setAttribute('aria-pressed', String(isDay));
      btn.setAttribute('aria-label', isDay ? 'Switch to Night Sky' : 'Switch to Day Sky');
      btn.title = isDay ? 'Switch to Night Sky' : 'Switch to Day Sky';
      const iconSun = btn.querySelector('.icon-sun');
      const iconMoon = btn.querySelector('.icon-moon');
      if (iconSun && iconMoon) {
        iconSun.style.display = isDay ? 'none' : 'block';
        iconMoon.style.display = isDay ? 'block' : 'none';
      }
      window.dispatchEvent(new CustomEvent('portfolio:sky-theme', { detail: { mode } }));
    };

    const saved = localStorage.getItem(THEME_KEY) || 'night';
    apply(saved);

    btn.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('theme-day') ? 'night' : 'day';
      localStorage.setItem(THEME_KEY, next);
      apply(next);
    });
  }

  /* 2. Recruiter View Modal */
  function initRecruiterView() {
    const modal = document.getElementById('recruiterModal');
    const openBtn = document.getElementById('recruiterViewBtn');
    const closeBtn = document.getElementById('recruiterModalClose');
    const copyEmailBtn = document.getElementById('recruiterCopyEmail');
    const jumpContactBtn = document.getElementById('recruiterJumpContact');
    if (!modal || !openBtn) return;

    let lastFocus = null;

    const open = () => {
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    const close = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
      lastFocus?.focus?.();
    };

    openBtn.addEventListener('click', open);
    closeBtn?.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
    jumpContactBtn?.addEventListener('click', () => {
      close();
    });
    copyEmailBtn?.addEventListener('click', () => {
      const email = ['yogesh000v', 'gmail.com'].join('@');
      navigator.clipboard?.writeText(email).catch(() => {});
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = 'Email copied: ' + email;
        toast.classList.add('is-on');
        setTimeout(() => toast.classList.remove('is-on'), 2200);
      }
    });
  }

  /* 3. Interactive Skill -> Project Constellation Highlighting */
  function initSkillProjectHighlight() {
    const skillsSec = document.getElementById('skills');
    const banner = document.getElementById('skillMatchBar');
    if (!skillsSec || !banner) return;

    const SKILL_MAP = {
      'Python': ['AI Smart Agriculture Assistant'],
      'FastAPI (50+ APIs)': ['AI Smart Agriculture Assistant'],
      'JavaScript': ['AI Smart Agriculture Assistant', 'Staff Room — Employee Management System', 'StayHub — Property Rental Platform'],
      'HTML5 & CSS3': ['AI Smart Agriculture Assistant', 'Staff Room — Employee Management System', 'StayHub — Property Rental Platform'],
      'Node.js': ['StayHub — Property Rental Platform'],
      'Express.js': ['StayHub — Property Rental Platform'],
      'Auth & RBAC': ['AI Smart Agriculture Assistant', 'Staff Room — Employee Management System'],
      'PostgreSQL': ['AI Smart Agriculture Assistant'],
      'SQLite': ['AI Smart Agriculture Assistant'],
      'SQL': ['AI Smart Agriculture Assistant', 'StayHub — Property Rental Platform'],
      'OpenRouter AI': ['AI Smart Agriculture Assistant'],
      'Vision Models': ['AI Smart Agriculture Assistant'],
      'Crop Disease Scan': ['AI Smart Agriculture Assistant'],
      'Open-Meteo API': ['AI Smart Agriculture Assistant'],
      'EmailJS': ['Staff Room — Employee Management System'],
      'Git': ['AI Smart Agriculture Assistant', 'Staff Room — Employee Management System'],
      'GitHub': ['AI Smart Agriculture Assistant', 'Staff Room — Employee Management System'],
      'Power BI': ['Deloitte Data Analytics Simulation'],
      'Tableau': ['Deloitte Data Analytics Simulation'],
      'MS Excel': ['Deloitte Data Analytics Simulation']
    };

    const pills = Array.from(skillsSec.querySelectorAll('.pill-group span'));
    let activePill = null;

    const clearHighlight = () => {
      pills.forEach((p) => p.classList.remove('is-skill-active'));
      document.querySelectorAll('.project-card.is-skill-match').forEach((c) => c.classList.remove('is-skill-match'));
      banner.hidden = true;
      banner.innerHTML = '';
      activePill = null;
    };

    const activateSkill = (pill) => {
      const label = pill.textContent.trim();
      if (activePill === pill) {
        clearHighlight();
        return;
      }
      clearHighlight();
      activePill = pill;
      pill.classList.add('is-skill-active');

      const matches = SKILL_MAP[label];
      if (!matches || !matches.length) {
        banner.hidden = false;
        banner.innerHTML = `<span class="mono">Skill:</span> <strong>${label}</strong> · Core technical stack`;
        return;
      }

      const cards = Array.from(document.querySelectorAll('.project-card'));
      cards.forEach((card) => {
        const title = card.querySelector('.card-title')?.textContent?.trim() || '';
        if (matches.some((m) => title.includes(m) || m.includes(title))) {
          card.classList.add('is-skill-match');
        }
      });

      const isDeloitte = matches[0].includes('Deloitte');
      const targetHref = isDeloitte ? '#career' : '#work';
      banner.hidden = false;
      banner.innerHTML = `<span class="mono">${label}</span> → Used in: <strong>${matches.join(', ')}</strong> <a href="${targetHref}" class="skill-jump-link">View →</a>`;
    };

    pills.forEach((pill) => {
      pill.setAttribute('tabindex', '0');
      pill.setAttribute('role', 'button');
      pill.addEventListener('click', () => activateSkill(pill));
      pill.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateSkill(pill);
        }
      });
    });
  }

  /* 4. Career Timeline Rocket Progress */
  function initTimelineRocket() {
    const timeline = document.querySelector('#career .timeline');
    const fill = document.getElementById('timelineRocketFill');
    const rocket = document.getElementById('timelineRocket');
    if (!timeline || !fill || !rocket) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      fill.style.height = '100%';
      rocket.style.top = '100%';
      return;
    }

    let inView = false;
    let ticking = false;

    const update = () => {
      ticking = false;
      if (!inView) return;
      const r = timeline.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = Math.max(1, r.height);
      const passed = vh * 0.62 - r.top;
      const pct = Math.max(0, Math.min(1, passed / total));
      const pctStr = (pct * 100).toFixed(1) + '%';
      fill.style.height = pctStr;
      rocket.style.top = pctStr;
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        if (inView) update();
      }, { rootMargin: '120px 0px' }).observe(timeline);
    } else {
      inView = true;
    }

    window.addEventListener('scroll', () => {
      if (inView && !ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  function start() {
    initSkyTheme();
    initRecruiterView();
    initSkillProjectHighlight();
    initTimelineRocket();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
