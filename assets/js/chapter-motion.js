/* V7 content-only motion registration. Reads the existing active chapter classes
   via CSS and observes individual items on smaller screens. No scrolling, routing,
   event interception, resize/layout manipulation, or project-gallery updates. */
(() => {
  'use strict';
  // Gentle, deliberate entrances. Only inner content timing is scaled.
  const durationScale = 1.45, staggerScale = 1.25;
  const targets = [
    ['.journey-intro .hero-copy > div:first-child > div:first-child', 'fade', 0, 460],
    ['.journey-intro .hero-copy h1', 'rise', 70, 750],
    ['.journey-intro .role-line', 'left', 160, 620],
    ['.journey-intro .hero-copy > div:first-child > p', 'rise', 220, 620],
    ['.journey-intro .actions > *', 'settle', 290, 550, 70],
    ['.journey-intro .portrait-frame img', 'portrait', 110, 900],
    ['.journey-intro .portrait-frame figcaption', 'rise', 260, 600],
    ['#about .chapter-title', 'rise', 0, 550],
    ['#about .about-statement', 'rise', 60, 620],
    ['#about .achievement-heading', 'fade', 100, 480],
    ['#about .stat-block', 'settle', 80, 600, 38],
    ['#experience .chapter-title', 'rise', 0, 610],
    ['#experience .employer-card', 'left', 90, 710],
    ['#experience .experience-timeline > article', 'right', 130, 680, 105],
    ['#tools .chapter-title', 'rise', 0, 610],
    ['#tools .tool-group > h3', 'left', 55, 500, 80],
    ['#tools .tool-tile', 'settle', 60, 520, 22],
    ['#tools .tool-note', 'fade', 240, 550],
    ['#skills .chapter-title', 'rise', 0, 610],
    ['#skills .skill-bento .skill-feature', 'left', 80, 720],
    ['#skills .skill-bento > article:not(.skill-feature)', 'settle', 130, 660, 75],
    ['#skills .skill-emblem', 'settle', 210, 590, 46],
    ['#workflow .chapter-title', 'rise', 0, 610],
    ['#workflow .process-visual', 'left', 70, 720],
    ['#workflow .v5-process-steps > li', 'right', 90, 520, 48],
    ['#workflow .process-mobile-controls', 'fade', 100, 480],
    ['#contact .chapter-title', 'rise', 0, 610],
    ['#contact .availability', 'left', 70, 690],
    ['#contact .work-modes > span', 'settle', 195, 550, 64],
    ['#contact .contact-cta', 'rise', 315, 580],
    ['#contact .contact-details > .contact-row', 'right', 110, 620, 95],
    ['#contact .contact-social > a', 'settle', 360, 530, 65]
  ];
  const seen = new WeakSet(), stages = new WeakSet();
  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(entries => {
        for (const {target, isIntersecting, intersectionRatio} of entries) {
          if (!isIntersecting || intersectionRatio < .18) continue;
          target.classList.add('v7-motion-in');
          observer.unobserve(target);
        }
      }, {threshold:.18}) : null;
  const stageObserver = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(entries => {
        for (const {target,isIntersecting} of entries) {
          if (isIntersecting) {
            target.classList.add('v7-stage-view');
            stageObserver.unobserve(target);
          }
        }
      }, {threshold:.18}) : null;
  function register() {
    targets.forEach(([selector, type, delay, duration, stagger=0]) => {
      document.querySelectorAll(selector).forEach((el, index) => {
        if (seen.has(el)) return;
        seen.add(el);
        el.dataset.v7Content = type;
        el.style.setProperty('--v7-delay', Math.round(Math.min(delay + stagger * index, 500) * staggerScale) + 'ms');
        el.style.setProperty('--v7-duration', Math.round(duration * durationScale) + 'ms');
        if (observer) observer.observe(el);
        else el.classList.add('v7-motion-in');
      });
    });
    document.querySelectorAll('#workflow .process-visual, #experience .experience-timeline').forEach(el => {
      if (stages.has(el)) return;
      stages.add(el);
      if (stageObserver) stageObserver.observe(el);
      else el.classList.add('v7-stage-view');
    });
    document.querySelectorAll('#workflow .process-panel').forEach(panel => {
      panel.querySelectorAll('.mock-check,.wire-phone,.mock-float,.mock-browser,.mock-phone,.code-line,.prompt-box,.integration-diagram>div,.integration-diagram>i')
        .forEach((el,index) => el.style.setProperty('--v7-stage-delay', Math.round(Math.min(80 + index * 65, 420) * staggerScale) + 'ms'));
    });
  }
  document.addEventListener('alpine:initialized', register, {once:true});
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', register, {once:true});
  } else {
    register();
  }
})();
