/* Signature carnet, commune à tous les tests matos (repris de la page Pegasus Plus 2) */
/* Fiche technique : la vue éclatée (eclate.js) n'est chargée qu'à l'approche de la section */
(() => {
  const ec = document.querySelector('.ec');
  if (!ec) return;
  const load = () => { const s = document.createElement('script'); s.src = 'eclate.js?v=5'; s.onerror = () => ec.classList.add('is-still'); document.body.append(s); };
  if (!('IntersectionObserver' in window)) return load();
  const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '1800px 0px' });
  io.observe(ec);
})();
/* Aperçu du comparateur : la vidéo n'est chargée et lancée que lorsqu'elle arrive à l'écran */
(() => {
  const v = document.querySelector('.vers-cmp-vue video');
  if (!v || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  v.addEventListener('playing', () => v.classList.add('is-on'));
  new IntersectionObserver((e) => {
    if (!e[0].isIntersecting) return v.pause();
    if (!v.src) v.src = matchMedia('(max-width: 760px)').matches ? v.dataset.tel : v.dataset.large;
    v.play().catch(() => {});
  }, { threshold: .3 }).observe(v.parentNode);
})();
/* Autres tests : la ligne avance seule et tourne en boucle ; on peut aussi la faire glisser ou utiliser les flèches */
(() => {
  const row = document.querySelector('.autres-liste'), nav = document.querySelector('.autres-nav');
  if (!row) return;
  const own = [...row.children];
  for (let n = 0; n < 2; n++) own.forEach((c) => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; k.querySelectorAll('img').forEach((i) => { i.alt = ''; }); row.append(k); });
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0, last = 0, wait = 0, seen = false, held = false, to = null;
  const tour = () => row.children[own.length].offsetLeft - own[0].offsetLeft, step = () => own[1].offsetLeft - own[0].offsetLeft;
  const tick = (t) => {
    if (!seen) return;
    const dt = Math.min(50, t - last), w = tour(); last = t;
    if (to !== null) { x += (to - x) * Math.min(1, dt / 130); if (Math.abs(to - x) < .6) { x = to; to = null; wait = t + 1800; } }
    else if (held || t < wait) x = row.scrollLeft;
    else if (!calm) x += dt * .032;
    if (!held && to === null && x >= w) x -= w;
    if (!held && !(to === null && t < wait)) row.scrollLeft = x;
    requestAnimationFrame(tick);
  };
  const rest = () => { to = null; wait = performance.now() + 2200; };
  row.addEventListener('touchstart', () => { held = true; to = null; }, { passive: true });
  ['touchend', 'touchcancel'].forEach((e) => row.addEventListener(e, () => { held = false; rest(); }, { passive: true }));
  row.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) rest(); }, { passive: true });
  row.addEventListener('focusin', () => { held = true; }); row.addEventListener('focusout', () => { held = false; });
  nav.hidden = false;
  [...nav.children].forEach((b, i) => b.addEventListener('click', () => {
    const w = tour(), s = step(); x = row.scrollLeft;
    if (!i && x < s) x = row.scrollLeft = x + w; if (i && x > w) x = row.scrollLeft = x - w;
    to = i ? (Math.floor(x / s + .15) + 1) * s : (Math.ceil(x / s - .15) - 1) * s;
  }));
  if (!('IntersectionObserver' in window)) { seen = true; requestAnimationFrame(tick); return; }
  new IntersectionObserver((e) => { const on = e[0].isIntersecting; if (on && !seen) { seen = true; last = performance.now(); x = row.scrollLeft; requestAnimationFrame(tick); } seen = on; }).observe(row);
})();
/* Sommaire, en-tête et flèche : clairs sur les bandes sombres, posés sur du papier devant une photo
   ou pendant un fondu, pour que le texte reste toujours lisible. */
(() => {
  const root = document.documentElement, rail = document.querySelector('#toc-rail');
  const dark = [...document.querySelectorAll('.is-dark')], photo = [...document.querySelectorAll('.has-photo')], article = document.querySelector('.article');
  let fondu = 0, wait = false;
  const inside = (boxes, y, part) => boxes.some((r) => y > r.top + fondu * part && y < r.bottom - fondu * part);
  const update = () => {
    wait = false;
    const d = dark.map((s) => s.getBoundingClientRect());
    root.classList.toggle('head-on-dark', !document.querySelector('.site-header').classList.contains('is-lit') && inside(d, 34, .5));
    root.classList.toggle('on-dark', inside(d, innerHeight - 60, .5));
    if (!rail || !rail.offsetWidth) return;
    const box = rail.getBoundingClientRect(), touch = (r, part) => box.bottom > r.top + fondu * part && box.top < r.bottom - fondu * part;
    const night = d.some((r) => box.top > r.top + fondu * .6 && box.bottom < r.bottom - fondu * .6);
    rail.classList.toggle('on-night', night);
    rail.classList.toggle('on-paper', !night && (d.some((r) => touch(r, .15)) || photo.some((s) => touch(s.getBoundingClientRect(), .1))));
    if (article) rail.classList.toggle('is-early', article.getBoundingClientRect().top > box.top - 24);
  };
  const ask = () => { if (!wait) { wait = true; requestAnimationFrame(update); } };
  const size = () => { fondu = dark[0] ? parseFloat(getComputedStyle(dark[0], '::before').height) || 0 : 0; ask(); };
  addEventListener('carnet:barre', update); addEventListener('scroll', ask, { passive: true }); addEventListener('resize', size); addEventListener('load', size); size();
})();
/* Contexte : chaque croquis se dessine une fois, de gauche à droite */
(() => {
  const d = document.querySelectorAll('.cx-draw');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
  d.forEach((f) => { f.classList.add('is-wait'); io.observe(f); });
})();
