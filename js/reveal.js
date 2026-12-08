/* Scroll-in animation for project cards and sections.
   Each item fades in and slides up the first time it scrolls into view.
   - The hidden start state is only added by this script, so the page still shows
     everything if JavaScript is off.
   - Visitors whose devices ask for reduced motion see everything immediately. */
document.addEventListener('DOMContentLoaded', () => {
  const SELECTOR = [
    '.projects-stack > *',            // home page Featured Work cards + Projects page cards
    '.section-header',                // // FEATURED_WORK, // VIEW_MORE_PROJECTS, filter row
    '.case-study-container > .cs-section',
    '.case-study-container > .img-placeholder-box',
    '.case-study-container > .meta-grid'
  ].join(', ');

  const items = [...document.querySelectorAll(SELECTOR)];
  if (!items.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  // Cards in a grid row come in one after another instead of all at once
  items.forEach(item => {
    item.classList.add('reveal');
    const grid = item.parentElement;
    if (grid && grid.classList.contains('projects-grid')) {
      const col = [...grid.children].indexOf(item) % 3;
      item.style.transitionDelay = (col * 0.1) + 's';
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);   // animate once only
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(item => observer.observe(item));
});
