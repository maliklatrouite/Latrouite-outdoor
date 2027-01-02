/* Loupe de recherche rapide du Carnet d'endurance (30/12/2026, demande de Malik).
   Même composant sur l'accueil, les pages Tests et Outils et les comparateurs.
   Réglage par page, avant ce script : window.CARNET_SEARCH = { here: 'accueil' | 'outils' | 'tests' | 'test' | 'qui' | 'montres' | 'vestes' | 'chaussures', self: lien de la page à ne pas proposer, extra: () => [...] }
   Une entrée : { t: titre, k: type, s: mots en plus, href, blank, img, run: fonction à lancer au clic, txt: passage de la page où chercher }.
   Les comparateurs embarquent une copie de ce fichier : la mettre à jour des deux côtés. */
(() => {
  const cfg = window.CARNET_SEARCH || {};
  const here = cfg.here || 'accueil';
  const tools = document.querySelector('.header-tools');
  if (!tools || document.getElementById('cs-open')) return;

  const HOME = 'https://claude.ai/artifact/7FgkmunCVq8oAHd5rV71Sc';
  const inHome = here === 'accueil' || here === 'outils' || here === 'tests';
  /* Hors de l'artifact de l'accueil, #tous-les-tests et #tous-les-outils mènent à ces pages (script en tête de index.html) */
  const homeLink = (page, hash) => inHome
    ? { href: page === 'index' && here === 'accueil' ? (hash || '#haut') : page + '.html' + (hash || ''), blank: false }
    : { href: HOME + (page === 'index' ? (hash || '') : '#tous-les-' + page), blank: true };
  const ext = (href) => ({ href, blank: true });
  const th = (src) => inHome ? { img: 'assets/' + src } : {};

  const SITE = [
    { t: 'Accueil', k: 'Page', s: 'carnet endurance bienvenue', ...homeLink('index') },
    { t: 'Mes derniers tests', k: 'Accueil', s: 'tests matos recents', ...homeLink('index', '#tests') },
    { t: 'Tous mes tests matos', k: 'Page', s: 'tests chaussures vetements sacs couchage liste', ...homeLink('tests') },
    ...(inHome ? [{ t: 'Comment je teste', k: 'Tests', s: 'methode demarche', ...homeLink('tests', '#comment') }] : []),
    { t: 'Mes outils pour bien choisir', k: 'Page', s: 'outils comparateurs ressources', ...homeLink('outils') },
    { t: 'Comparateur montres GPS', k: 'Comparateur', s: 'montre gps garmin coros suunto forerunner fenix pace apex vertical race running trail', ...ext('https://claude.ai/artifact/YRUfSRryGqASpHaijqpgnq') },
    { t: 'Comparateur vestes de pluie', k: 'Comparateur', s: 'veste pluie impermeable coupe vent trail running gore-tex', ...ext('https://claude.ai/artifact/MqPcBHcgPjms3uB3qbPxK5') },
    { t: 'Comparateur chaussures de route', k: 'Comparateur', s: 'chaussure running course a pied route daily trainer carbone mousse plaque drop amorti nike adidas asics saucony hoka', ...ext('https://claude.ai/artifact/24QXUHgXfq3mcF7SWZhoq6') },
    { t: 'Qui je suis', k: 'Page', s: 'malik a propos presentation parcours', ...ext('https://claude.ai/artifact/TLTTxnZbgi4rH3LPDKmu8C') },
    { t: 'Partenaires', k: 'Accueil', s: 'lyophilise code promo malik partenaire', ...homeLink('index', '#partenaires') },
    { t: 'Me contacter', k: 'Accueil', s: 'contact mail ecrire message', ...homeLink('index', '#contact') },
    { t: 'Nike Pegasus Plus 2', k: 'Test · Chaussures', s: 'chaussure running course a pied route daily trainer zoomx air zoom entrainement', ...ext('https://claude.ai/artifact/NKQy8EwM3RvypZcoDbx3hD'), ...th('rel-pegasus-paire.webp') },
    { t: 'Rab Force Hoody', k: 'Test · Vêtements', s: 'hoody haut solaire manches longues capuche soleil ete traversee des alpes gta', ...ext('https://claude.ai/artifact/XYHmLGiYFauKDc3YeDR8pC'), ...th('f-sommet-600.webp') },
    { t: 'Rab Mythic Alpine Light', k: 'Test · Vêtements', s: 'doudoune duvet veste chaude isolation ultralight bivouac', ...ext('https://claude.ai/artifact/Skb4KKVmRAotrmjSg9RVgH'), ...th('rel-rab-mythic.webp') },
    { t: 'Outdoor Research Helium UL', k: 'Test · Vêtements', s: 'or veste de pluie impermeable coupe-vent ultralight traversee des alpes gta', ...ext('https://claude.ai/artifact/JY33cMji3qRsGERJNCcxNk'), ...th('rel-or-produit.webp') },
    { t: 'Black Diamond Speed Zip 33', k: 'Test · Sacs à dos', s: 'bd sac a dos alpinisme alpi crampons piolet ecrins', ...ext('https://claude.ai/artifact/1W7126w7efWii3mc8355vZ'), ...th('rel-bd-produit.webp') },
    { t: 'Raidlight Ultralight 24–30 L', k: 'Test · Sacs à dos', s: 'sac a dos trail itinerance fastpacking traversee des alpes gta 24 30 litres', ...ext('https://claude.ai/artifact/RKHMaBmMpdR3AGfg74w1ie'), ...th('rel-raidlight-sac.webp') },
    { t: 'Rab Ultrasphere 5', k: 'Test · Couchage', s: 'matelas gonflable couchage sommeil isolation bivouac tente', ...ext('https://claude.ai/artifact/Kzd6hNbSfXC8TkjN4qk89d'), ...th('rel-rab-ultrasphere.webp') },
  ];

  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let index = null;
  const build = () => {
    const extra = typeof cfg.extra === 'function' ? cfg.extra() : [];
    index = extra.concat(SITE.filter((e) => !(/^Comparateur/.test(e.t) && e.t.includes(here)) && !(here === 'qui' && e.t === 'Qui je suis') && e.href !== cfg.self))
      .map((e) => ({ ...e, n: norm(e.t), x: norm(e.txt || e.t + ' ' + (e.k || '') + ' ' + (e.s || '')) }));
  };

  const css = `
  .cs-dlg{ width:min(640px,calc(100vw - 24px)); max-height:min(78vh,680px); margin:10vh auto auto; padding:0; border:0; border-radius:18px; background:#fff; color:#1c1814; box-shadow:0 40px 110px -30px rgba(28,24,20,.45); overflow:hidden; font-family:"Avenir Next",Avenir,"Nunito Sans","Helvetica Neue",Arial,sans-serif; color-scheme:light; }
  .cs-dlg::backdrop{ background:rgba(20,15,11,.5); backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px); }
  .cs-dlg[open]{ display:flex; flex-direction:column; animation:cs-in .35s cubic-bezier(.22,.8,.2,1); }
  @keyframes cs-in{ from{ opacity:0; transform:translateY(14px); } }
  .cs-top{ display:flex; align-items:center; gap:.7rem; padding:.9rem 1rem .9rem 1.2rem; border-bottom:1px solid rgba(28,24,20,.11); }
  .cs-top svg{ width:20px; height:20px; flex:none; fill:none; stroke:#a85f17; stroke-width:2; stroke-linecap:round; }
  .cs-top input{ flex:1; min-width:0; border:0; outline:0; background:#fff; color:#1c1814; font-family:inherit; font-size:1.08rem; font-weight:400; line-height:2.4; -webkit-appearance:none; appearance:none; }
  .cs-top input::placeholder{ color:#8a8178; }
  .cs-top input::-webkit-search-cancel-button{ display:none; }
  .cs-x{ flex:none; width:36px; height:36px; display:grid; place-items:center; border:1px solid rgba(28,24,20,.14); border-radius:50%; background:#fff; color:#1c1814; cursor:pointer; }
  .cs-x svg{ stroke:#1c1814; width:16px; height:16px; }
  .cs-x:hover{ border-color:#a85f17; }
  .cs-list{ overflow:auto; padding:.5rem; overscroll-behavior:contain; }
  .cs-h{ margin:.7rem .7rem .3rem; font-family:inherit; font-size:.68rem; font-weight:700; line-height:1.2; letter-spacing:.2em; text-transform:uppercase; color:#8f4f12; }
  .cs-it{ display:flex; align-items:center; gap:.85rem; width:100%; padding:.6rem .7rem; border:0; border-radius:12px; background:none; color:#1c1814; text-align:left; text-decoration:none; font:inherit; cursor:pointer; }
  .cs-it:hover, .cs-it.is-on{ background:#f4efe6; }
  .cs-it.is-on .cs-t{ color:#8f4f12; }
  .cs-ic{ flex:none; width:44px; height:44px; display:grid; place-items:center; border-radius:10px; background:#f4efe6; overflow:hidden; }
  .cs-ic img{ width:100%; height:100%; object-fit:contain; mix-blend-mode:multiply; }
  .cs-ic svg{ width:20px; height:20px; fill:none; stroke:#6b6259; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
  .cs-tx{ flex:1; min-width:0; display:grid; gap:.1rem; }
  .cs-t{ font-weight:700; font-size:1rem; line-height:1.3; }
  .cs-t mark, .cs-k mark{ background:none; color:#a85f17; }
  .cs-k{ font-size:.82rem; color:#6b6259; line-height:1.3; }
  .cs-go{ flex:none; width:16px; height:16px; fill:none; stroke:#b3aa9f; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
  .cs-empty{ margin:1.2rem .9rem 1.4rem; color:#6b6259; font-size:.98rem; line-height:1.55; }
  .cs-foot{ display:flex; gap:1.2rem; padding:.6rem 1.2rem; border-top:1px solid rgba(28,24,20,.08); font-size:.75rem; color:#8a8178; }
  .cs-foot kbd{ font:inherit; padding:.05rem .35rem; border:1px solid rgba(28,24,20,.16); border-radius:5px; }
  @media (max-width:600px){ .cs-dlg{ margin:0; width:100vw; max-width:100vw; height:100%; max-height:100%; border-radius:0; } .cs-foot{ display:none; } }
  @media (hover:none){ .cs-foot{ display:none; } }
  @media (prefers-reduced-motion:reduce){ .cs-dlg[open]{ animation:none; } }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const ICON = {
    loupe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
    page: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/></svg>',
    tool: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    test: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h11a1 1 0 0 1 1 1v17H7a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z"/><path d="M9 8h6M9 12h6"/></svg>',
    word: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14M5 12h14M5 19h9"/></svg>',
    go: '<svg class="cs-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    out: '<svg class="cs-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
  };

  const btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'cs-open'; btn.className = 'icon-btn cs-btn';
  btn.setAttribute('aria-label', 'Rechercher sur le site'); btn.setAttribute('aria-haspopup', 'dialog');
  btn.innerHTML = ICON.loupe;
  const menu = tools.querySelector('#menu-open');
  tools.insertBefore(btn, menu || null);

  const dlg = document.createElement('dialog');
  dlg.className = 'cs-dlg'; dlg.setAttribute('aria-label', 'Recherche rapide');
  dlg.innerHTML = '<div class="cs-top">' + ICON.loupe
    + '<input type="search" id="cs-q" placeholder="' + esc(cfg.placeholder || 'Un test, un comparateur, une page…') + '" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="cs-list" aria-autocomplete="list" aria-label="Rechercher">'
    + '<button type="button" class="cs-x" aria-label="Fermer la recherche"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'
    + '<div class="cs-list" id="cs-list" role="listbox" aria-label="Résultats"></div>'
    + '<div class="cs-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> pour choisir</span><span><kbd>Entrée</kbd> pour ouvrir</span><span><kbd>Échap</kbd> pour fermer</span></div>';
  document.body.appendChild(dlg);
  const q = dlg.querySelector('#cs-q'), list = dlg.querySelector('#cs-list');
  let hits = [], on = 0;

  const iconOf = (e) => e.img ? '<img src="' + esc(e.img) + '" alt="">'
    : ICON[/^Test/.test(e.k) ? 'test' : /Comparateur|Outil/.test(e.k) ? 'tool' : /Glossaire|Techno|Terme/.test(e.k) ? 'word' : 'page'];
  const mark = (title, t) => {
    if (!t) return esc(title);
    const i = norm(title).indexOf(t);
    return i < 0 ? esc(title) : esc(title.slice(0, i)) + '<mark>' + esc(title.slice(i, i + t.length)) + '</mark>' + esc(title.slice(i + t.length));
  };
  /* Extrait d'un passage de la page, autour du premier mot cherché */
  const bout = (e, w) => {
    const at = Math.max(0, norm(e.txt).indexOf(w)), from = at > 45 ? e.txt.indexOf(' ', at - 45) + 1 : 0, cut = e.txt.slice(from, at + w.length + 80);
    return (from ? '… ' : '') + mark(cut, w) + (from + cut.length < e.txt.length ? '…' : '');
  };
  function render() {
    if (!index) build();
    const raw = q.value.trim(), t = norm(raw);
    const words = t.split(/\s+/).filter(Boolean);
    if (!words.length) {
      hits = index.filter((e) => e.top).concat(SITE.filter((e) => /^(Tous mes tests|Mes outils|Qui je suis)/.test(e.t)).map((e) => index.find((x) => x.t === e.t)).filter(Boolean));
    } else {
      hits = index.map((e) => {
        if (!words.every((w) => e.x.includes(w))) return null;
        if (e.txt) return { e, score: 2.5 };
        const score = (e.n.startsWith(t) ? 0 : e.n.includes(t) ? 1 : words.every((w) => e.n.includes(w)) ? 2 : 3) + (e.rank || 0);
        return { e, score };
      }).filter(Boolean).sort((a, b) => a.score - b.score).filter((h, i, l) => !h.e.txt || l.filter((x) => x.e.txt).indexOf(h) < 8).slice(0, 30).map((h) => h.e);
    }
    on = 0;
    if (!hits.length) {
      list.innerHTML = '<p class="cs-empty">Rien trouvé pour « ' + esc(raw) + ' ». Essayez le nom d’une marque, d’un modèle ou d’un type de matériel.</p>';
      q.removeAttribute('aria-activedescendant'); return;
    }
    let html = words.length ? '' : '<p class="cs-h">' + esc(cfg.startTitle || 'Pour commencer') + '</p>';
    hits.forEach((e, i) => {
      const tag = e.href ? 'a' : 'button';
      const attrs = e.href ? ' href="' + esc(e.href) + '"' + (e.blank ? ' target="_blank" rel="noopener noreferrer"' : '') : ' type="button"';
      html += '<' + tag + ' class="cs-it" role="option" id="cs-o' + i + '" data-i="' + i + '"' + attrs + ' aria-selected="false">'
        + '<span class="cs-ic">' + iconOf(e) + '</span><span class="cs-tx"><span class="cs-t">' + mark(e.t, t) + '</span>'
        + (e.txt ? '<span class="cs-k">' + bout(e, words[0]) + '</span>' : e.k ? '<span class="cs-k">' + esc(e.k) + '</span>' : '') + '</span>' + (e.blank ? ICON.out : ICON.go) + '</' + tag + '>';
    });
    list.innerHTML = html;
    setOn(0, false);
  }
  function setOn(i, scroll) {
    const items = list.querySelectorAll('.cs-it'); if (!items.length) return;
    on = (i + items.length) % items.length;
    items.forEach((it, j) => { it.classList.toggle('is-on', j === on); it.setAttribute('aria-selected', String(j === on)); });
    q.setAttribute('aria-activedescendant', 'cs-o' + on);
    if (scroll !== false) items[on].scrollIntoView({ block: 'nearest' });
  }
  function choose(i, ev) {
    const e = hits[i]; if (!e) return;
    if (e.run) { if (ev) ev.preventDefault(); close(); setTimeout(() => e.run(), 30); return; }
    if (!ev) { if (e.blank) window.open(e.href, '_blank', 'noopener'); else location.href = e.href; }
    close();
  }
  function open() { if (!index) build(); if (!dlg.open) dlg.showModal(); q.value = ''; render(); setTimeout(() => q.focus(), 20); }
  function close() { if (dlg.open) dlg.close(); }
  btn.addEventListener('click', open);
  dlg.querySelector('.cs-x').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => btn.focus({ preventScroll: true }));
  q.addEventListener('input', render);
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOn(on + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setOn(on - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(on); }
  });
  list.addEventListener('click', (e) => { const it = e.target.closest('.cs-it'); if (it) choose(+it.dataset.i, e); });
  list.addEventListener('mousemove', (e) => { const it = e.target.closest('.cs-it'); if (it && +it.dataset.i !== on) setOn(+it.dataset.i, false); });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
    else if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) { e.preventDefault(); open(); }
  });
  window.carnetSearch = { open, rebuild: () => { index = null; } };
})();
