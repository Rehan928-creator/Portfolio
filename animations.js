/* ============================================================
   animations.js — Scroll Reveal & Skill Bar Triggers
   Rehan Hussain Portfolio
   ============================================================ */

'use strict';

/* ── SCROLL REVEAL ── */
(function initReveal() {
  const revealEls = document.querySelectorAll(
    '.about-grid, .skills-grid, .projects-grid, .contact-grid, ' +
    '.project-card, .interest-card, .skill-item, .tl-item, .about-card-stack'
  );

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger children if it's a grid
    if (el.classList.contains('projects-grid') || el.classList.contains('skills-grid')) return;
    el.classList.add(`reveal-delay-${Math.min((i % 4) + 1, 4)}`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
})();

/* ── SKILL BAR ANIMATION ── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  fills.forEach((fill) => observer.observe(fill));
})();
