/* Key Achievements: on-screen, repeatable count-up.
   Observes only achievement cards; never intercepts or controls scrolling. */
(() => {
  'use strict';
  const section = document.getElementById('about');
  const grid = section?.querySelector('.stats-grid');
  if (!grid || typeof IntersectionObserver !== 'function') return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = new Map();
  const ratios = new Map();
  let pending = 0, desktopMode = null;
  const duration = 1900, hold = 230, stagger = 60;
  const ratio = el => ratios.get(el) || 0;
  const value = (state, n) => {
    const next = n === state.target ? state.final : String(n) + state.suffix;
    if (state.number.textContent !== next) state.number.textContent = next;
  };
  function reset(state, zero = true) {
    if (state.frame) cancelAnimationFrame(state.frame);
    state.frame = 0;
    state.status = 'idle';
    if (zero) value(state, 0);
  }
  function finish(state) {
    reset(state, false);
    value(state, state.target);
    state.status = 'done';
  }
  function start(state, delay) {
    if (state.status !== 'idle') return;
    value(state, 0);
    state.status = 'running';
    let begin;
    function tick(t) {
      if (state.status !== 'running') return;
      if (reduced.matches) { finish(state); return; }
      if (begin === undefined) begin = t + hold + delay;
      const progress = Math.max(0, Math.min(1, (t - begin) / duration));
      // Deliberately readable at low counts; decelerate gently near the target.
      const eased = 1 - Math.pow(1 - progress, 1.35);
      value(state, progress === 1 ? state.target : Math.floor(eased * state.target));
      if (progress < 1) state.frame = requestAnimationFrame(tick);
      else { state.frame = 0; state.status = 'done'; }
    }
    state.frame = requestAnimationFrame(tick);
  }

  function evaluate() {
    pending = 0;
    const desktop = document.documentElement.classList.contains('full-journey');
    if (reduced.matches) {
      cards.forEach(finish);
      desktopMode = desktop;
      return;
    }
    if (desktopMode !== null && desktopMode !== desktop) {
      cards.forEach(state => reset(state));
    }
    desktopMode = desktop;

    if (document.hidden) return;
    const gridRatio = ratio(grid);
    const active = section.classList.contains('is-current') && !section.inert;
    let index = 0;
    cards.forEach((state, card) => {
      if (desktop) {
        // During a slide, the active chapter changes at its halfway point.
        // Wait until almost the entire grid is actually on screen.
        if (gridRatio <= .12 || (!active && gridRatio <= .40)) reset(state);
        else if (active && gridRatio >= .88) start(state, index * stagger);
      } else {
        // On narrow/vertical layouts, let each visible row count independently.
        const visible = ratio(card);
        if (visible <= .10) reset(state);
        else if (visible >= .76) start(state, 0);
      }
      index++;
    });
  }
  function check() {
    if (!pending) pending = requestAnimationFrame(evaluate);
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0));
    check();
  }, {
    root: null,
    // Exclude the sticky header and a thin viewport edge. IntersectionObserver
    // also accounts for the clipping of the existing horizontal journey.
    rootMargin: '-75px 0px -8px 0px',
    threshold: [0, .10, .12, .35, .40, .60, .76, .88, .95, 1]
  });
  observer.observe(grid);

  function register() {
    grid.querySelectorAll('.stat-block').forEach(card => {
      if (cards.has(card)) return;
      const number = card.querySelector('[data-count]');
      const final = number?.dataset.count || '';
      const parsed = final.match(/^(\d+)(.*)$/);
      if (!number || !parsed) return;
      const state = {number, final, target:Number(parsed[1]), suffix:parsed[2], status:'idle', frame:0};
      cards.set(card, state);
      if (reduced.matches) finish(state);
      else reset(state);
      observer.observe(card);
    });
    check();
  }
  new MutationObserver(register).observe(grid, {childList:true});
  const classObserver = new MutationObserver(check);
  classObserver.observe(section, {attributes:true, attributeFilter:['class','inert']});
  classObserver.observe(document.documentElement, {attributes:true, attributeFilter:['class']});
  function preferenceChanged() {
    cards.forEach(state => reduced.matches ? finish(state) : reset(state));
    check();
  }
  if (reduced.addEventListener) reduced.addEventListener('change', preferenceChanged);
  else reduced.addListener(preferenceChanged);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !reduced.matches) {
      cards.forEach(state => { if (state.status === 'running') reset(state); });
    } else check();
  });
  document.addEventListener('alpine:initialized', register, {once:true});
  document.addEventListener('DOMContentLoaded', register, {once:true});
  window.achievementCounters = {check};
  register();
})();
