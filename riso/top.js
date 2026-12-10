// The banner and bar slide away while you scroll down and come back when you scroll up.
(() => {
  const top = document.querySelector('[data-top]');
  if (!top) return;
  let last = scrollY, ticking = false;
  const update = () => {
    const y = scrollY;
    top.classList.toggle('is-hidden', y > last && y > top.offsetHeight * 2);
    last = y; ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  top.addEventListener('focusin', () => top.classList.remove('is-hidden'));
})();
