// Photo viewer: every a.pic opens a <dialog> with prev/next, arrow keys and Esc.
// Links keep their href to the JPG, so without JS a click still opens the photo.
const links = [...document.querySelectorAll('a.pic')];
const dlg = document.getElementById('viewer');
if (dlg && links.length && typeof dlg.showModal === 'function') {
  const img = dlg.querySelector('img');
  const count = dlg.querySelector('[data-count]');
  let i = 0, opener = null;
  const show = n => {
    i = (n + links.length) % links.length;
    const a = links[i], src = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = src ? src.alt : '';
    count.textContent = `${i + 1} of ${links.length}`;
  };
  const open = (n, from) => { opener = from || null; show(n); dlg.showModal(); };
  links.forEach((a, n) => a.addEventListener('click', e => { e.preventDefault(); open(n, a); }));
  document.querySelectorAll('[data-open-viewer]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    const from = b.dataset.openViewer;
    const n = from ? Math.max(0, links.findIndex(a => a.getAttribute('href').includes(from))) : 0;
    open(n, b);
  }));
  dlg.querySelector('[data-prev]').addEventListener('click', () => show(i - 1));
  dlg.querySelector('[data-next]').addEventListener('click', () => show(i + 1));
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (opener) opener.focus(); });
}
