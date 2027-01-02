/* Menu « Outils » de l’en-tête : la flèche ouvre la liste des comparateurs (clavier, écran tactile).
   À la souris, la liste s’ouvre déjà au survol (CSS). Échap ou un clic ailleurs la referment. */
(() => {
  document.querySelectorAll('.nav-dd').forEach((dd) => {
    const btn = dd.querySelector('.nav-dd-btn');
    if (!btn) return;
    const set = (open) => { dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => set(!dd.classList.contains('is-open')));
    dd.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dd.classList.contains('is-open')) { set(false); btn.focus(); }
    });
    dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) set(false); });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) set(false); });
  });
})();
