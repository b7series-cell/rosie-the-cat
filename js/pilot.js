// Pilot film: plays muted on a loop while on screen; Play/Pause and Sound buttons.
// Under reduced motion it waits for a press.
const fig = document.querySelector('.pilot__film');
if (fig) {
  const v = fig.querySelector('video'), play = fig.querySelector('.pilot__play'), snd = fig.querySelector('.pilot__sound');
  let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches, onScreen = false;
  const sync = () => {
    play.textContent = v.paused ? 'Play' : 'Pause'; play.setAttribute('aria-pressed', String(!v.paused));
    snd.textContent = v.muted ? 'Sound on' : 'Sound off'; snd.setAttribute('aria-pressed', String(!v.muted));
  };
  const apply = () => { if (wanted && onScreen) v.play().catch(() => {}); else v.pause(); };
  v.addEventListener('play', sync); v.addEventListener('pause', sync); v.addEventListener('volumechange', sync);
  play.addEventListener('click', () => { wanted = v.paused; if (wanted) onScreen = true; apply(); });
  snd.addEventListener('click', () => { v.muted = !v.muted; if (!v.muted) { wanted = true; onScreen = true; apply(); } });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { onScreen = es[0].isIntersecting; apply(); }, { threshold: 0.35 }).observe(fig);
  sync();
}
