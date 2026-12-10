// Snowey clip: plays muted on a loop while on screen, with a Play/Pause button.
// Under reduced motion it waits for a press.
const fig = document.querySelector('.snowey__film');
if (fig) {
  const v = fig.querySelector('video'), btn = fig.querySelector('.snowey__toggle');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let wanted = !reduce, onScreen = false;
  const sync = () => { btn.textContent = v.paused ? 'Play' : 'Pause'; btn.setAttribute('aria-pressed', String(!v.paused)); };
  const apply = () => { if (wanted && onScreen) v.play().catch(() => {}); else v.pause(); };
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
  btn.addEventListener('click', () => { wanted = v.paused; if (wanted) onScreen = true; apply(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { onScreen = es[0].isIntersecting; apply(); }, { threshold: 0.35 }).observe(fig);
  sync();
}
