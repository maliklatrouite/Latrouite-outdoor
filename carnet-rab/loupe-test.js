/* Loupe : chapitres et passages du test, puis tout le site (2 janv. 2027) */
window.CARNET_SEARCH = {
  here: 'test', self: document.currentScript.dataset.self, placeholder: 'Dans ce test ou sur tout le site…',
  extra: () => {
    const go = (el) => () => {
      const d = el.closest('details'); if (d) d.open = true;
      const y = el.getBoundingClientRect().top + scrollY - document.getElementById('site-header').offsetHeight - 24;
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 }); else scrollTo(0, y);
      el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    };
    const out = [], vu = new Set();
    document.querySelectorAll('#freelock-detail, #couture-reparation, .chapter[id], #contact').forEach((s) => {
      const t = s.dataset.title || s.querySelector('h2, h3')?.textContent.trim() || '';
      if (s.matches('.chapter[id]') && t) out.push({ t, k: 'Dans ce test', top: 1, run: go(s) });
      s.querySelectorAll('p, li, h3, h4, dd, summary').forEach((el) => {
        const txt = el.textContent.replace(/\s+/g, ' ').trim();
        if (vu.has(el) || txt.length < 15 || el.closest('.at, .related')) return;
        vu.add(el); out.push({ t, k: 'Dans ce test', txt, run: go(el) });
      });
    });
    return out;
  },
};
