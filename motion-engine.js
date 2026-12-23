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

  /* 1. Gentle scroll-triggered fade-up + scale(0.96 -> 1) on cards & sections */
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
