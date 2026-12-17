// Pilot and squad films: each plays muted on a loop while on screen; Play/Pause and Sound buttons.
// Under reduced motion they wait for a press.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.pilot__film, .hero__stage[data-film]').forEach(fig => {
  const v = fig.querySelector('video'), play = fig.querySelector('.pilot__play'), snd = fig.querySelector('.pilot__sound');
  let wanted = !reduce, onScreen = false;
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
});
