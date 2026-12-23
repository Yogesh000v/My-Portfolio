/* =========================================================================
   APPLE-STYLE SMOOTH MOTION & CLEAN AMBIENT PARTICLES (v126)
   • Buttery cubic-bezier(0.25, 0.1, 0.25, 1) reveals (fade-up + scale 0.96->1)
   • Subtle scroll parallax on project screenshots
   • Clean, sparse full-viewport ambient particles (soft Apple Blue & white)
     floating gracefully behind all transparent cards (zero clutter/webs).
   • Preserves existing 3D Hero character (#hero3dStage) & all 3D scripts 100%.
   ========================================================================= */

(function () {
  'use strict';

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (REDUCED) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    return;
  }

  /* 1. Clean, sparse ambient particles behind transparent boxes */
  function initCleanParticles() {
    const canvas = document.createElement('canvas');
    canvas.className = 'ambient-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 18 : 34;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const dots = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: -0.00006 - Math.random() * 0.00014,
      depth: 0.35 + Math.random() * 0.75,
      alpha: 0.18 + Math.random() * 0.28,
      blue: Math.random() < 0.42
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (FINE_POINTER) {
      window.addEventListener('pointermove', (e) => {
        mouse.tx = (e.clientX / Math.max(1, w)) * 2 - 1;
        mouse.ty = (e.clientY / Math.max(1, h)) * 2 - 1;
      }, { passive: true });
    }

    function frame() {
      if (document.hidden) {
        requestAnimationFrame(frame);
        return;
      }
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      const scrollShift = (window.scrollY || 0) * 0.00012;

      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -0.03) d.y = 1.03;
        if (d.x < -0.03) d.x = 1.03;
        if (d.x > 1.03) d.x = -0.03;

        const px = d.x * w + mouse.x * -14 * d.depth;
        let py = ((d.y - scrollShift * d.depth) % 1 + 1) % 1;
        py = py * h + mouse.y * -10 * d.depth;

        ctx.fillStyle = d.blue
          ? `rgba(41, 151, 255, ${d.alpha})`
          : `rgba(245, 245, 247, ${d.alpha * 0.72})`;
        ctx.beginPath();
        ctx.arc(px, py, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* 2. Gentle scroll-triggered fade-up + scale(0.96 -> 1) on cards & sections */
  function initAppleReveals() {
    const targets = document.querySelectorAll('.reveal, .project-card, .skills-grid .card, .timeline-item, .cert-card');
    if (!targets.length || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    targets.forEach((el) => el.classList.add('reveal'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* 3. Smooth Apple-style parallax depth on project screenshots */
  function initProjectParallax() {
    const imgs = () => Array.from(document.querySelectorAll('.project-img'));
    let ticking = false;

    const update = () => {
      const vh = window.innerHeight || 1;
      imgs().forEach((img) => {
        const rect = img.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) return;
        const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const shift = Math.max(-16, Math.min(16, progress * -22));
        img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
      });
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    setTimeout(update, 180);
  }

  /* 4. Reusable .glow-card: IntersectionObserver for border beam + cursor spotlight */
  function initGlowCards() {
    const cards = Array.from(document.querySelectorAll('.glow-card'));
    if (!cards.length) return;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('is-in-view', entry.isIntersecting);
          });
        },
        { threshold: 0.05 }
      );
      cards.forEach((c) => io.observe(c));
    } else {
      cards.forEach((c) => c.classList.add('is-in-view'));
    }

    if (FINE_POINTER) {
      cards.forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
        }, { passive: true });
      });
    }
  }

  function start() {
    initCleanParticles();
    initAppleReveals();
    initProjectParallax();
    initGlowCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
