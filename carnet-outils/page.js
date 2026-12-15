/* Carnet d’Endurance — page Outils : en-tête, menu mobile, ancres, retour en haut.
   Plus léger que l’app.js des tests : pas de défilement doux, pour ne pas gêner les tableaux qui défilent. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const header = $('#site-header');
  const menu = $('#mobile-menu');
  const menuBtn = $('#menu-open');
  const backTop = $('#back-top');
  const ring = $('#bt-ring');
  const headH = () => header.offsetHeight;

  /* En-tête : se cache quand on descend, revient quand on remonte. Les onglets du comparateur se collent juste dessous. */
  let lastY = scrollY;
  function onScroll() {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('is-scrolled', y > 40);
    if (menu.hidden && y > innerHeight * 0.9 && y > lastY + 2) header.classList.add('is-hidden');
    if (y < lastY - 2 || y < innerHeight * 0.9) header.classList.remove('is-hidden');
    lastY = y;
    root.style.setProperty('--tabs-top', header.classList.contains('is-hidden') ? '0px' : headH() + 'px');
    backTop.classList.toggle('is-visible', y > innerHeight * 0.8);
    if (ring) ring.style.strokeDashoffset = String(132 * (1 - (max > 0 ? Math.min(1, y / max) : 0)));
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* Menu mobile */
  function closeMenu() { if (menu.hidden) return; menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open));
    if (open) header.classList.remove('is-hidden');
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeMenu();
    if (typeof closeLightbox === 'function') closeLightbox();
  });

  /* Ancres de la page, en tenant compte de l’en-tête */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = document.getElementById(id.slice(1));
    if (!t) return;
    e.preventDefault();
    closeMenu();
    const top = id === '#haut' ? 0 : t.getBoundingClientRect().top + scrollY - headH() - 12;
    scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  });
})();
