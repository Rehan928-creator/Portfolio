/* ============================================================
   nav.js — Navigation Scroll Behaviour & Mobile Menu
   Rehan Hussain Portfolio
   ============================================================ */

'use strict';

(function initNav() {
  const nav        = document.getElementById('nav');
  const burger     = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobLinks   = document.querySelectorAll('.mob-link');
  const navLinks   = document.querySelectorAll('.nav-link');

  // Scrolled state
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Mobile menu toggle
  burger?.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  mobLinks.forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -40% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
})();
