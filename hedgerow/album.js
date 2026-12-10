// The album: on a wide screen, pointing at or focusing a name swaps the plate beside the list.
// Without script, or on a phone, each name simply opens its photo.
(() => {
  const plate = document.querySelector('.album__plate');
  if (!plate) return;
  const caption = plate.querySelector('.album__caption');
  const slot = plate.querySelector('[data-slot]');
  const wide = matchMedia('(min-width: 60rem)');
  const links = [...document.querySelectorAll('.album__rows a[data-photo]')];
  const show = (a) => {
    let img = slot.querySelector('img');
    if (!img) { img = new Image(); slot.prepend(img); }
    if (img.getAttribute('src') !== a.dataset.photo) { img.src = a.dataset.photo; img.alt = a.dataset.alt; }
    caption.textContent = a.querySelector('.album__name').textContent;
    links.forEach((l) => l === a ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
  };
  links.forEach((a) => {
    a.addEventListener('pointerenter', () => { if (wide.matches) show(a); });
    a.addEventListener('focus', () => { if (wide.matches) show(a); });
    a.addEventListener('click', (e) => { if (wide.matches) { e.preventDefault(); show(a); } });
  });
})();
