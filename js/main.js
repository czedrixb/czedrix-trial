// CS Septic & Services — homepage interactions

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Close the mobile menu after tapping a link
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// Estimate form — demo only: show success state instead of submitting
const form = document.getElementById('estimateForm');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  success.hidden = false;
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Scroll-reveal — staggered fade-up as sections enter the viewport.
// Applied via JS so content stays visible without it; disabled for
// prefers-reduced-motion (CSS also enforces this).
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll(
    '.trust__item, .card, .step, .review, .faq__item, .whyus__media, .whyus__copy, .estimate__copy, .form, .section__head'
  );

  const siblingIndex = new Map();
  targets.forEach((el) => {
    const i = siblingIndex.get(el.parentElement) || 0;
    siblingIndex.set(el.parentElement, i + 1);
    el.style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
    el.classList.add('reveal');
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });

  targets.forEach((el) => io.observe(el));
}
