/* En-tête : le fond blanc descend au survol, au toucher, au clavier ou menu ouvert.
   La page (script « Sections sombres ») décide du ton clair ou sombre ; elle est prévenue par l'événement carnet:barre. */
(() => {
  const bar = document.getElementById('site-header'), menu = document.getElementById('mobile-menu');
  if (!bar) return;
  const fill = document.createElement('span');
  fill.className = 'bar-fill'; fill.setAttribute('aria-hidden', 'true'); bar.prepend(fill);
  const light = (on) => { bar.classList.toggle('is-lit', on); dispatchEvent(new Event('carnet:barre')); };
  const open = () => menu && !menu.hidden;

  bar.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') light(true); });
  bar.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !bar.classList.contains('is-lit')) light(true); });
  bar.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !open()) light(false); });
  document.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' && !open()) light(bar.contains(e.target)); });
  bar.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) light(true); });
  bar.addEventListener('focusout', (e) => { if (e.relatedTarget && !bar.contains(e.relatedTarget) && !bar.matches(':hover') && !open()) light(false); });
  if (menu) new MutationObserver(() => light(open())).observe(menu, { attributes: true, attributeFilter: ['hidden'] });

  /* Transparente tant que la photo du hero est dessous */
  const hero = document.getElementById('haut');
  let raf = 0;
  const upd = () => {
    raf = 0;
    const y = bar.offsetHeight / 2, r = hero && hero.getBoundingClientRect();
    bar.classList.toggle('on-photo', !!r && r.top <= y && r.bottom >= y);
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(upd); };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  upd();
})();
