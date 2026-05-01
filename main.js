/* ============================================================
   main.js — Contact Form & Misc Utilities
   Rehan Hussain Portfolio
   ============================================================ */

'use strict';

/* ── CONTACT FORM ── */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn  = document.getElementById('submitBtn');
  const note = document.getElementById('formNote');
  const form = document.getElementById('contactForm');

  btn.textContent = 'Sending…';
  btn.disabled    = true;

  // Simulate send (replace with EmailJS / Formspree in production)
  setTimeout(() => {
    btn.textContent    = 'Message Sent ✓';
    note.textContent   = 'Thanks! I\'ll get back to you soon.';
    note.style.color   = 'var(--accent)';
    form.reset();

    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled    = false;
      note.textContent = '';
    }, 4000);
  }, 1200);
}

/* ── SMOOTH SCROLL FOR ALL ANCHOR LINKS ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* ── CURRENT YEAR IN FOOTER (optional) ── */
(function setYear() {
  const el = document.querySelector('.footer-year');
  if (el) el.textContent = new Date().getFullYear();
})();
