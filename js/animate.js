// Rosie page animations: scroll reveal, hero parallax, viewer photo swap. Does nothing under reduced motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce && 'IntersectionObserver' in window) {
  const groups = [
    ...document.querySelectorAll('main .section-head, .closing__cta'),
    ...document.querySelectorAll('.rows, .snowey__steps, .snowey__film, .pilot__film'),
    ...document.querySelectorAll('main .grid:has(> a.pic)'),
  ];
  const items = [];
  for (const g of groups) {
    const kids = g.matches('.rows, .grid, .snowey__steps') ? [...g.children].filter(k => k.matches('li, a.pic')) : [g];
    kids.forEach((k, i) => { k.classList.add('rv'); k.style.setProperty('--i', Math.min(i, 7)); items.push(k); });
  }
  const done = el => el.addEventListener('transitionend', e => {
    if (e.target === el && e.propertyName === 'transform') el.classList.add('is-done');
  }, { once: false });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); done(e.target); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  // anything already on screen shows at once; the rest waits for the scroll
  document.documentElement.classList.add('rv-on');
  items.forEach(el => io.observe(el));
  // safety: if something never intersects (print, odd viewers), show it after a while
  setTimeout(() => items.forEach(el => { if (!el.classList.contains('is-in')) { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('is-in'); } }), 2500);

  // hero parallax: the photo drifts down a little as you scroll, never past the 8% zoom margin
  const pics = document.querySelectorAll('.hero__stage > :is(picture, .hero__film)'), pic = pics[0];
  if (pic) {
    let ticking = false;
    const run = () => { ticking = false; const max = pic.offsetHeight * 0.035; const py = Math.min(scrollY * 0.1, max).toFixed(1) + 'px'; pics.forEach(el => el.style.setProperty('--py', py)); };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  }

  // viewer: replay a short fade each time the photo changes
  const vimg = document.querySelector('#viewer img');
  if (vimg) new MutationObserver(() => {
    vimg.classList.remove('is-swap'); void vimg.offsetWidth; vimg.classList.add('is-swap');
  }).observe(vimg, { attributes: true, attributeFilter: ['src'] });
}
