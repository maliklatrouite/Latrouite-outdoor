"""En-tête, menus, loupe et pied de page communs à toutes les pages du Carnet.
Usage : python3 -I construire.py <dossier avant> <dossier après>
<avant> : site/ qui/ raidlight/ bd/ or/ force/ mythic/ ultra/ pegasus/ c-montres/ c-vestes/ c-chaussures/ (version en ligne)."""
import re, sys, pathlib
A, B = map(pathlib.Path, sys.argv[1:3])
H = 'https://claude.ai/artifact/'
HOME, QUI = H + '7FgkmunCVq8oAHd5rV71Sc', H + 'TLTTxnZbgi4rH3LPDKmu8C'
CMP = [('montres', 'YRUfSRryGqASpHaijqpgnq', 'Comparateur montres GPS', 'Montres GPS'),
       ('vestes', 'MqPcBHcgPjms3uB3qbPxK5', 'Comparateur vestes de pluie', 'Vestes de pluie'),
       ('chaussures', '24QXUHgXfq3mcF7SWZhoq6', 'Comparateur chaussures de route', 'Chaussures de route')]
CATS = [('chaussures', 'Chaussures'), ('vetements', 'Vêtements'), ('sacs', 'Sacs à dos'), ('couchage', 'Couchage')]
X = ' target="_blank" rel="noopener noreferrer"'
svg = lambda d: f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{d}"/></svg>'
GO, OUT, BAS = svg('M5 12h14M13 6l6 6-6 6'), svg('M7 17 17 7M9 7h8v8'), svg('m6 9 6 6 6-6')

def liens(page):
    """Destinations vues depuis une page : (href, attributs)."""
    dedans = page in ('accueil', 'tests', 'outils')
    def home(fichier, ancre=''):           # ancre = bande de la page
        if dedans:
            if fichier == page: return (ancre or '#haut', '')
            return ({'accueil': 'index.html', 'tests': 'tests.html', 'outils': 'outils.html'}[fichier] + ancre, '')
        return (HOME + (ancre or {'accueil': '', 'tests': '#tous-les-tests', 'outils': '#tous-les-outils'}[fichier]), X)
    ici = page in ('test', 'qui')          # ces pages ont leur propre bande Contact
    return dict(accueil=home('accueil'), tests=home('tests', '#tous' if page == 'tests' else ''), outils=home('outils'),
                part=home('accueil', '#partenaires'), contact=('#contact', '') if ici else home('accueil', '#contact'),
                qui=('#haut', '') if page == 'qui' else (QUI, X), home=home)

def entete(page, logo, div=False):
    L = liens(page); sec = {'accueil': 'accueil', 'tests': 'tests', 'test': 'tests', 'qui': 'qui'}.get(page, 'outils')
    exact = page in ('accueil', 'tests', 'outils', 'qui')
    def a(k, t):
        h, x = L[k]; on = k == sec
        return f'<a{" class=" + chr(34) + "is-active" + chr(34) if on else ""} href="{h}"{x}{" aria-current=" + chr(34) + "page" + chr(34) if on and exact else ""}>{t}</a>'
    nav = ('<div class="main-nav" role="navigation"', '</div>') if div else ('<nav class="main-nav"', '</nav>')
    mm = ('<div class="mm-nav" role="navigation"', '</div>') if div else ('<nav class="mm-nav"', '</nav>')
    hd = ('<div class="site-header home-header" id="site-header" role="banner">', '</div>') if div else ('<header class="site-header home-header" id="site-header">', '</header>')
    def cat(k, t):
        h, x = ('#tous', '') if page == 'tests' else L['home']('tests', '#' + k)
        d = f' data-cat-link="{k}"' if page in ('accueil', 'tests', 'outils') else ''
        return f'          <a href="{h}"{d}{x}><span>{t}</span>{GO}</a>\n'
    def cmp_(k, i, t, _):
        if k == page: return f'          <a href="#haut" aria-current="page"><span>{t}</span></a>\n'
        return f'          <a href="{H + i}"{X}><span>{t}</span>{OUT}</a>\n'
    def mob(k, i, _, t):
        if k == page: return f'<a href="#haut" aria-current="page">{t}</a>'
        return f'<a href="{H + i}"{X}>{t} ↗</a>'
    br = L['accueil']
    html = f'''{hd[0]}
  <div class="header-inner">
    <a class="brand" href="{br[0]}"{br[1]} aria-label="Carnet d’Endurance, {"haut de la page" if page == "accueil" else "page d’accueil"}">
      <img src="{logo}" alt="Carnet d’Endurance" width="900" height="227">
    </a>
    {nav[0]} aria-label="Navigation principale">
      {a('accueil', 'Accueil')}
      <div class="nav-dd">
        {a('tests', 'Tests')}
        <button class="nav-dd-btn" type="button" aria-expanded="false" aria-controls="dd-tests" aria-label="Afficher les catégories de tests">{BAS}</button>
        <div class="nav-dd-menu" id="dd-tests"><div>
{''.join(cat(*c) for c in CATS)}          <a class="dd-all" href="{L['tests'][0]}"{' data-cat-link="tous"' if page == 'tests' else ''}{L['tests'][1]}>Tous les tests {GO}</a>
        </div></div>
      </div>
      <div class="nav-dd">
        {a('outils', 'Outils')}
        <button class="nav-dd-btn" type="button" aria-expanded="false" aria-controls="dd-outils" aria-label="Afficher les comparateurs">{BAS}</button>
        <div class="nav-dd-menu" id="dd-outils"><div>
{''.join(cmp_(*c) for c in CMP)}          <p class="dd-soon">D’autres comparateurs bientôt disponibles</p>
          <a class="dd-all" href="{L['outils'][0]}"{L['outils'][1]}>Tous les outils {GO}</a>
        </div></div>
      </div>
      {a('qui', 'Qui je suis')}
      {a('part', 'Partenaires')}
      {a('contact', 'Contact')}
    {nav[1]}
    <div class="header-tools">
      <a class="icon-btn social-btn" href="https://www.instagram.com/maliklatrouite/"{X} aria-label="Instagram de Malik">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="fill" cx="17.5" cy="6.5" r="1.1"/></svg>
      </a>
      <a class="icon-btn social-btn" href="https://www.facebook.com/share/1Ji9u5Axjq/?mibextid=wwXIfr"{X} aria-label="Facebook de Malik">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M22 12a10 10 0 1 0-11.6 9.9v-7H8V12h2.4V9.8c0-2.4 1.4-3.8 3.6-3.8 1.1 0 2.2.2 2.2.2v2.5H15c-1.2 0-1.6.7-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z"/></svg>
      </a>
      <button class="icon-btn menu-btn" id="menu-open" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mobile-menu">
        {svg('M4 7h16M4 12h16M4 17h10')}
      </button>
    </div>
  </div>
{'' if div else '  <div class="header-progress" aria-hidden="true"><span id="progress-bar"></span></div>' + chr(10)}{hd[1]}

<div class="mobile-menu" id="mobile-menu" hidden>
  {mm[0]} aria-label="Menu mobile">
    {a('accueil', 'Accueil')}
    {a('tests', 'Tests')}
    {a('outils', 'Outils')}
    <span class="mm-sub">{''.join(mob(*c) for c in CMP)}</span>
    {a('qui', 'Qui je suis')}
    {a('part', 'Partenaires')}
    {a('contact', 'Contact')}
  {mm[1]}
</div>'''
    return html

def pied(page, logo, credits='', div=False):
    L = liens(page); c = lambda k: f'href="{L[k][0]}"{L[k][1]}'
    o, f = (('<div class="foot-col{}" role="navigation"', '</div>') if div else ('<nav class="foot-col{}"', '</nav>'))
    return f'''<footer class="home-footer is-dark from-white">
  <div class="wrap foot-top">
    <div class="foot-brand">
      <a {c('accueil')}><img src="{logo}" alt="Carnet d’Endurance" width="900" height="227" loading="lazy"></a>
      <p>Mes tests matos, mes entraînements et mes petites aventures, de la route jusqu’aux sommets.</p>
      <a class="foot-cta" {c('contact')}>Me contacter {OUT}</a>
    </div>
    {o.format('')} aria-label="Explorer">
      <p class="k">Explorer</p>
      <a {c('tests')}>Tests matos</a>
      <a {c('outils')}>Outils</a>
      <a {c('qui')}>Qui je suis</a>
      <a {c('part')}>Partenaires</a>
    {f}
    {o.format(' foot-follow')} aria-label="Suivre">
      <p class="k">Suivre le terrain</p>
      <a href="https://www.instagram.com/maliklatrouite/"{X}>Instagram {OUT}</a>
      <a href="https://www.facebook.com/share/1Ji9u5Axjq/?mibextid=wwXIfr"{X}>Facebook {OUT}</a>
      <a {c('contact')}>Contact {OUT}</a>
    {f}
  </div>
{credits}  <div class="wrap foot-bottom">
    <p>© 2027 Carnet d’Endurance · Contenu indépendant</p>
    <p>Route · Trail · Randonnée · Fastpacking</p>
    <a href="#haut">Haut de page ↑</a>
  </div>
</footer>'''

lire = lambda p: (A / p).read_text()
def ecrire(p, t): (B / p).write_text(t)
def un(t, a, b, n=1):
    assert t.count(a) == n, (t.count(a), a[:90]); return t.replace(a, b)

# ---------- Feuille commune, tirée de l'accueil ----------
hc, bc, fc = lire('site/home.css').split('\n'), lire('site/barre.css'), lire('site/fondus.css')
L = lambda a, b: '\n'.join(hc[a - 1:b])
menu = L(572, 589) + '\n' + L(591, 597) + '\n' + L(600, 603)
CSS = f'''/* En-tête et pied de page communs à toutes les pages (2 janv. 2027, demande de Malik).
   Tirés de home.css, barre.css et fondus.css de l'accueil : une retouche se fait là-bas, puis ici. */
{L(42, 46)}
{L(49, 58)}
{menu}
{bc}
/* Ce que les feuilles des autres pages règlent autrement */
.home-header .menu-btn svg {{ width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; }}
.home-header .icon-btn svg:not([fill]) {{ fill: none; stroke: currentColor; }} .home-header .icon-btn svg .fill {{ fill: currentColor; stroke: none; }}
.home-header .main-nav .nav-dd > a.is-active {{ padding-right: .95rem; }}
html.head-on-dark .site-header.home-header .main-nav .nav-dd-menu a {{ color: #1c1814; }}
html.head-on-dark .site-header.home-header .main-nav .nav-dd-menu a:hover, .home-header .main-nav .nav-dd-menu a.dd-all, html.head-on-dark .site-header.home-header .main-nav .nav-dd-menu a.dd-all {{ color: #a85f17; }}
.home-header .main-nav .nav-dd-menu a[aria-current="page"] {{ background: #f7f4ee; color: #a85f17; }}
'''
PIED = f'''
/* Pied de page */
.home-footer .k {{ display: flex; align-items: center; gap: .85rem; margin: 0 0 .4rem; font: 700 .72rem/1.2 var(--sans); letter-spacing: .2em; text-transform: uppercase; color: var(--mist); }}
.home-footer .k::before {{ content: ""; width: 2rem; height: 1px; background: currentColor; opacity: .8; flex: none; }}
.home-footer.is-dark {{ --snow: #f4f1eb; --mist: #b3aa9f; --line: rgba(244, 241, 235, .14); color: #f4f1eb; background: radial-gradient(50% 45% at 100% 62%, rgba(227, 160, 74, .07), transparent 100%), #110d0a; }}
{L(391, 402)}
.foot-brand img {{ filter: none; opacity: 1; }}
.foot-cta svg, .foot-col a svg {{ fill: none; stroke: currentColor; stroke-width: 2; }}
{L(430, 432)}
.foot-bottom p {{ margin: 0; }}
.foot-credits {{ margin-top: 2.5rem; font-size: .72rem; line-height: 1.6; color: rgba(244, 241, 235, .5); }}
.foot-credits + .foot-bottom {{ margin-top: 1.5rem; }}
.home-footer.from-white {{ --pied: clamp(12rem, 38vh, 22rem); position: relative; padding-top: calc(var(--pied) + 1rem); }}
.home-footer.from-white::before {{ content: ""; position: absolute; left: 0; right: 0; top: 0; height: var(--pied); pointer-events: none; background: linear-gradient(#fff 5%, #f1ebe1 75%);
  -webkit-mask-image: var(--part-du-haut); mask-image: var(--part-du-haut); }}
.home-footer.from-white > * {{ position: relative; }}
@media (max-width: 900px) {{ .foot-top {{ grid-template-columns: 1fr 1fr; }} .foot-brand {{ grid-column: 1 / -1; }} .home-footer.from-white {{ --pied: 11rem; }} }}
@media (max-width: 560px) {{ .foot-bottom {{ flex-direction: column; }} }}
'''
m = re.search(r'--part-du-haut:\s*([^;]+);', fc)
PIED = f':root {{ --part-du-haut: {m[1]}; }}' + PIED

barre = lire('site/barre.js').replace("  bar.addEventListener('pointerleave'", "  bar.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !bar.classList.contains('is-lit')) light(true); });\n  bar.addEventListener('pointerleave'", 1)
barre = un(barre, "if (e.pointerType !== 'mouse' && !open()) light(bar.contains(e.target));", "if (e.pointerType !== 'mouse' && !open()) light(bar.contains(e.target));")
nav = lire('site/nav.js')

# ---------- Loupe ----------
s = lire('site/search.js')
s = un(s, "'accueil' | 'outils' | 'tests' | 'montres' | 'vestes', extra", "'accueil' | 'outils' | 'tests' | 'test' | 'qui' | 'montres' | 'vestes' | 'chaussures', self: lien de la page à ne pas proposer, extra")
s = un(s, "img, run: fonction à lancer au clic }.", "img, run: fonction à lancer au clic, txt: passage de la page où chercher }.")
s = un(s, "  /* Hors de l'artifact de l'accueil, les pages Tests et Outils s'ouvrent sur leur bande de l'accueil */\n", "  /* Hors de l'artifact de l'accueil, #tous-les-tests et #tous-les-outils mènent à ces pages (script en tête de index.html) */\n")
s = un(s, "(page === 'index' ? (hash || '') : '#' + page)", "(page === 'index' ? (hash || '') : '#tous-les-' + page)")
s = un(s, "    { t: 'Qui je suis', k: 'Page'", f"    {{ t: 'Comparateur chaussures de route', k: 'Comparateur', s: 'chaussure running course a pied route daily trainer carbone mousse plaque drop amorti nike adidas asics saucony hoka', ...ext('{H}24QXUHgXfq3mcF7SWZhoq6') }},\n    {{ t: 'Qui je suis', k: 'Page'")
s = un(s, "SITE.filter((e) => !(here === 'montres' && /montres/.test(e.t)) && !(here === 'vestes' && /vestes/.test(e.t)))", "SITE.filter((e) => !(/^Comparateur/.test(e.t) && e.t.includes(here)) && !(here === 'qui' && e.t === 'Qui je suis') && e.href !== cfg.self)")
s = un(s, "x: norm(e.t + ' ' + (e.k || '') + ' ' + (e.s || ''))", "x: norm(e.txt || e.t + ' ' + (e.k || '') + ' ' + (e.s || ''))")
s = un(s, "      hits = index.map((e) => {\n        if (!words.every((w) => e.x.includes(w))) return null;", "      hits = index.map((e) => {\n        if (!words.every((w) => e.x.includes(w))) return null;\n        if (e.txt) return { e, score: 2.5 };")
s = un(s, ".sort((a, b) => a.score - b.score).slice(0, 30)", ".sort((a, b) => a.score - b.score).filter((h, i, l) => !h.e.txt || l.filter((x) => x.e.txt).indexOf(h) < 8).slice(0, 30)")
s = un(s, "  function render() {\n", '''  /* Extrait d'un passage de la page, autour du premier mot cherché */
  const bout = (e, w) => {
    const at = Math.max(0, norm(e.txt).indexOf(w)), from = at > 45 ? e.txt.indexOf(' ', at - 45) + 1 : 0, cut = e.txt.slice(from, at + w.length + 80);
    return (from ? '… ' : '') + mark(cut, w) + (from + cut.length < e.txt.length ? '…' : '');
  };
  function render() {
''')
s = un(s, "mark(e.t, t) + '</span>'\n        + (e.k ? '<span class=\"cs-k\">' + esc(e.k) + '</span>' : '')", "mark(e.t, t) + '</span>'\n        + (e.txt ? '<span class=\"cs-k\">' + bout(e, words[0]) + '</span>' : e.k ? '<span class=\"cs-k\">' + esc(e.k) + '</span>' : '')")
s = un(s, "  .cs-t mark{ background:none; color:#a85f17; }", "  .cs-t mark, .cs-k mark{ background:none; color:#a85f17; }")
s = un(s, "font:400 1.08rem/2.4 inherit; font-family:inherit;", "font-family:inherit; font-size:1.08rem; font-weight:400; line-height:2.4;")
s = un(s, "font:700 .68rem/1.2 inherit; font-family:inherit;", "font-family:inherit; font-size:.68rem; font-weight:700; line-height:1.2;")
LOUPE = s

# ---------- Site ----------
for f, p in (('index', 'accueil'), ('tests', 'tests'), ('outils', 'outils')):
    t = lire(f'site/{f}.html')
    t, n = re.subn(r'<header class="site-header.*?</header>\s*<div class="mobile-menu".*?</nav>\s*</div>', lambda _: entete(p, 'assets/logo-light.png'), t, flags=re.S); assert n == 1
    t = un(t, '© 2026 Carnet', '© 2027 Carnet')
    t = re.sub(r'search\.js\?v=\d+', 'search.js?v=3', t); t = re.sub(r'barre\.js\?v=\d+', 'barre.js?v=2', t)
    if f == 'index':
        t = un(t, '</title>\n', '''</title>
<script>
/* Les menus des autres pages (tests, comparateurs, Qui je suis) arrivent ici avec #sacs, #tous-les-tests ou #tous-les-outils */
(() => {
  const vers = () => {
    const h = location.hash.slice(1);
    const page = h === 'tous-les-outils' ? 'outils.html' : h === 'tous-les-tests' ? 'tests.html' : /^(chaussures|vetements|sacs|couchage)$/.test(h) ? 'tests.html#' + h : '';
    if (!page) return;
    location.replace(page);
    setTimeout(() => document.getElementById(page[0] === 'o' ? 'outils' : 'tests')?.scrollIntoView(), 1500);
  };
  vers(); addEventListener('hashchange', vers);
})();
</script>
''')
        t = un(t, 'des montres de sport aux vestes de pluie.</p>', 'des montres de sport aux chaussures de route.</p>')
        t = un(t, 'pour les montres de sport et les vestes de pluie, et d’autres arrivent.', 'pour les montres de sport, les vestes de pluie et les chaussures de route, et d’autres arrivent.')
        t = un(t, '        <li><span class="tl-name">Chaussures running et trail</span>', f'        <li class="is-live"><a href="{H}24QXUHgXfq3mcF7SWZhoq6"{X}><span class="tl-name">Chaussures de route</span><span class="tl-state">34 modèles · Disponible</span>{OUT}</a></li>\n        <li><span class="tl-name">Chaussures de trail</span>')
    if f == 'outils':
        t = re.sub(r'outils\.css\?v=\d+', 'outils.css?v=20', t)
        t = re.sub(r'\n\s*<li><b>Chaussures de running</b>.*?</li>', '', t); assert 'Chaussures de running' not in t
        t = un(t, 'Vestes de pluie ' + OUT + '</a>\n    </div>\n  </div>\n</section>', f'Vestes de pluie {OUT}</a>\n      <a class="pill" href="{H}24QXUHgXfq3mcF7SWZhoq6"{X}>Chaussures de route {OUT}</a>\n    </div>\n  </div>\n</section>')
        t = un(t, '<!-- ============ EN PRÉPARATION ============ -->', f'''<section class="ot-tools ot-trois" aria-labelledby="ot-chaussures">
  <article class="ot-tool">
    <a class="ot-shot" href="{H}24QXUHgXfq3mcF7SWZhoq6"{X} tabindex="-1" aria-hidden="true">
      <div class="ot-win"><div class="ot-win-bar"><i></i><i></i><i></i><span>Comparateur · Chaussures de route</span></div>
        <img src="assets/outils-cmp-chaussures.webp" srcset="assets/outils-cmp-chaussures-720.webp 720w, assets/outils-cmp-chaussures.webp 1440w" sizes="(max-width: 900px) 92vw, 640px" alt="" width="1440" height="930" loading="lazy" decoding="async"></div>
    </a>
    <div class="ot-copy">
      <p class="ot-live">34 modèles · Disponible</p>
      <h3 id="ot-chaussures">Chaussures de route</h3>
      <p>Poids, drop, mousse, plaque, prix : je compare les paires de route, de la paire d’entraînement du quotidien à celle des jours de course. Vous filtrez selon votre pratique, puis vous ouvrez la fiche de celles qui vous tentent.</p>
      <p>Une page explique aussi simplement le drop, l’amorti, les mousses et les plaques, pour lire une fiche sans s’y perdre.</p>
      <a class="pill pill-dark" href="{H}24QXUHgXfq3mcF7SWZhoq6"{X}>Ouvrir le comparateur {OUT}</a>
    </div>
  </article>
</section>

<!-- ============ EN PRÉPARATION ============ -->''')
        t = re.sub(r'(assets/outils-cmp-\w+(?:-720)?\.webp)', r'\1?v=3', t)          # captures refaites le 02/01
    ecrire(f'site/{f}.html', t)
o = lire('site/outils.css') + '''
/* Trois comparateurs : le troisième bouton passe à la ligne au lieu de se poser sur la fenêtre de démonstration */
.ot-quick { max-width: 31rem; }
.ot-quick .pill:not(.pill-light) { background-color: rgba(13, 11, 9, .5); }
.ot-quick .pill:not(.pill-light):hover { background-color: #a85f17; }
@media (min-width: 561px) and (max-width: 1200px) { .ot-bg { opacity: .5; } }
'''
ecrire('site/outils.css', o)
ecrire('site/search.js', LOUPE); ecrire('site/barre.js', barre)

# ---------- Les sept tests ----------
ART = dict(raidlight='RKHMaBmMpdR3AGfg74w1ie', bd='1W7126w7efWii3mc8355vZ', force='XYHmLGiYFauKDc3YeDR8pC', mythic='Skb4KKVmRAotrmjSg9RVgH', ultra='Kzd6hNbSfXC8TkjN4qk89d', pegasus='NKQy8EwM3RvypZcoDbx3hD')
ART['or'] = 'JY33cMji3qRsGERJNCcxNk'
DANS = '''/* Loupe : chapitres et passages du test, puis tout le site (2 janv. 2027) */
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
        const txt = el.textContent.replace(/\\s+/g, ' ').trim();
        if (vu.has(el) || txt.length < 15 || el.closest('.at, .related')) return;
        vu.add(el); out.push({ t, k: 'Dans ce test', txt, run: go(el) });
      });
    });
    return out;
  },
};
'''
for d, i in ART.items():
    t = lire(d + '/index.html')
    if t.startswith('<!doctype html><html><head>'):          # enveloppe ajoutée par la plateforme
        t = t[t.index('<!doctype html>', 20):]; t = t[:t.index('</html>') + 8]
    t, n = re.subn(r'<header class="site-header".*?</header>\s*<div class="mobile-menu".*?</nav>\s*</div>', lambda _: entete('test', 'assets/logo-light.png'), t, flags=re.S); assert n == 1
    cr = re.search(r'<p class="wrap footer-credits">(.*?)</p>', t, re.S)
    t, n = re.subn(r'<footer class="site-footer".*?</footer>', lambda _: pied('test', 'assets/logo-light.png', f'  <p class="wrap foot-credits">{cr[1]}</p>\n' if cr else ''), t, flags=re.S); assert n == 1
    t, n = re.subn(r'\n*(<!--[^>]*-->\s*)?<dialog class="search" id="search".*?</dialog>', '', t, flags=re.S); assert n == 1, d
    css = list(re.finditer(r'<link rel="stylesheet" href="(?:style|signature)\.css[^>]*>\n', t))[-1]
    t = t[:css.end()] + '<link rel="stylesheet" href="commun-site.css?v=1">\n' + t[css.end():]
    t, n = re.subn(r'(<script src="app\.js\?v=\d+"></script>\n)', lambda m: m[1] + f'<script src="nav.js"></script>\n<script src="barre.js?v=2"></script>\n<script src="loupe-test.js?v=1" data-self="{H + i}"></script>\n<script src="search.js?v=3"></script>\n', t); assert n == 1
    HD = "root.classList.toggle('head-on-dark', inside(d, 34, .5));"
    HN = "root.classList.toggle('head-on-dark', !document.querySelector('.site-header').classList.contains('is-lit') && inside(d, 34, .5));"
    EV = "addEventListener('scroll', ask, { passive: true }); addEventListener('resize', size);"
    if d == 'pegasus': t = un(un(t, HD, HN), EV, "addEventListener('carnet:barre', update); " + EV)
    else:
        g = lire(d + '/signature.js'); ecrire(d + '/signature.js', un(un(g, HD, HN), EV, "addEventListener('carnet:barre', update); " + EV))
        t = re.sub(r'signature\.js\?v=\d+', 'signature.js?v=5', t)
    ecrire(d + '/index.html', t)
    ecrire(d + '/commun-site.css', CSS + PIED); ecrire(d + '/nav.js', nav); ecrire(d + '/barre.js', barre); ecrire(d + '/search.js', LOUPE); ecrire(d + '/loupe-test.js', DANS)

# ---------- Qui je suis ----------
t = lire('qui/index.html')
t, n = re.subn(r'<header class="site-header".*?</header>\s*<div class="mobile-menu".*?</nav>\s*</div>', lambda _: entete('qui', 'assets/logo-light.png'), t, flags=re.S); assert n == 1
ancien = re.search(r'<footer.*?</footer>', t, re.S)[0]
t = t.replace(ancien, pied('qui', 'assets/logo-light.png').replace(' from-white', '' if 'from-white' not in ancien else ' from-white'))
t = un(t, '<link rel="stylesheet" href="about.css?v=19">\n', '<link rel="stylesheet" href="about.css?v=20">\n<link rel="stylesheet" href="commun-site.css?v=1">\n')
t = un(t, '<script src="nav.js"></script>\n', "<script src=\"nav.js\"></script>\n<script src=\"barre.js?v=2\"></script>\n<script>window.CARNET_SEARCH={here:'qui'};</script>\n<script src=\"search.js?v=3\"></script>\n")
t = un(t, "root.classList.toggle('head-on-dark', darkAt(", "root.classList.toggle('head-on-dark', !header.classList.contains('is-lit') && darkAt(")
t = un(t, "  window.addEventListener('load', req);\n  upd();", "  window.addEventListener('load', req);\n  window.addEventListener('carnet:barre', upd);\n  upd();")
ecrire('qui/index.html', t)
ecrire('qui/app.js', un(lire('qui/app.js'), "      hero.addEventListener('pointermove', move);", "      if (!hero) return;\n      hero.addEventListener('pointermove', move);"))
q = lire('qui/about.css')
a = q.index('/* ---------- Menus déroulants « Tests » et « Outils »'); b = q.index('/* Lien Instagram du coach dans la dédicace */'); q = q[:a] + q[b:]
a = q.index("/* en-tête clair tant qu'il est sur la photo */"); b = q.index('@media (max-width: 700px) {\n  .about-hero.is-dark', a); q = q[:a] + q[b:]
q += '''
/* Coin d'album sur les vignettes des tests, comme sur l'accueil et la page Tests (carnet-vignettes.css) */
.about-related .rel { --coin: 104px; --pad: clamp(1.3rem, 2.5vw, 1.8rem); position: relative; }
.about-related .rel-media { border-top-left-radius: 3px; }
.about-related .rel::before { content: ""; position: absolute; z-index: 2; left: calc(var(--pad) - var(--coin) * .086); top: calc(var(--pad) - var(--coin) * .086); width: var(--coin); aspect-ratio: 1; pointer-events: none; background: url("assets/carnet-coin.webp") 0 0 / 100% 100% no-repeat; }
'''
ecrire('qui/about.css', q)
ecrire('qui/commun-site.css', CSS + PIED.replace('.home-footer.is-dark {', '.home-footer.is-dark {')); ecrire('qui/barre.js', barre); ecrire('qui/search.js', LOUPE)

# ---------- Comparateurs (une seule page : tout est dedans) ----------
CH = '''<script>
/* ===== Recherche rapide du site : réglages propres au comparateur de chaussures ===== */
window.CARNET_SEARCH={
  here:'chaussures',
  placeholder:'Une paire, une marque, un terme technique…',
  startTitle:'Dans ce comparateur',
  extra:function(){
    const haut=function(){ const n=document.getElementById('sk-start'); if(n) n.scrollIntoView({behavior:'smooth',block:'start'}); };
    const view=v=>function(){ showView(v); haut(); };
    const out=[
      {t:'Comparateur global',k:'Onglet',s:'tableau filtres criteres toutes les chaussures',run:view('comparateur'),top:1},
      {t:'Fiche détaillée',k:'Onglet',s:'fiche modele caracteristiques',run:view('fiche'),top:1},
      {t:'Vue par marque',k:'Onglet',s:'marque gamme',run:view('gamme'),top:1},
      {t:'Technologies',k:'Onglet',s:'glossaire termes techniques lexique drop amorti mousse plaque',run:view('techno'),top:1}
    ];
    SHOES.forEach(w=>out.push({t:w.marque+' '+w.nom,k:'Chaussure · '+((USAGE_DEF.find(u=>u.k===(w.usage||USAGE[w.id]))||{}).l||'Route'),s:(w.mousse||'')+' '+(w.plaqueTxt||'')+' '+(w.prixLabel||''),img:IMAGES[w.id]||'',run:function(){ goToFiche(w.id); }}));
    return out;
  }
};
</script>
'''
for c, *_ in CMP:
    t = lire(f'c-{c}/index.html')
    m = re.search(r'<div class="site-header home-header".*?(?=<section class="ou-hero)', t, re.S)
    logo = re.search(r'<img src="([^"]+)" alt="Carnet d’Endurance"', m[0])[1]
    t = t[:m.start()] + entete(c, logo, True) + '\n' + t[m.end():]
    m = re.search(r'<footer class="home-footer is-dark[^"]*">.*?</footer>', t, re.S)
    logo2 = re.search(r'<img src="([^"]+)"', m[0])[1]
    p = pied(c, logo2, '', True)
    t = t[:m.start()] + p + t[m.end():]
    k = t.index('<style id="carnet-skin">'); k = t.index('</style>', k) + 8
    t = t[:k] + '\n<style id="commun-site">\n' + CSS + PIED + '.main-nav a { text-decoration: none; }\n</style>' + t[k:]
    t = un(t, "dd=header.querySelector('.nav-dd')", 'dd=null')          # la flèche des menus : nav.js
    js = f'<script id="carnet-nav-js">\n{nav}</script>\n<script id="carnet-barre-js">\n{barre}</script>\n'
    if c == 'chaussures':
        t = t.replace('</body>', js + CH + '<script id="carnet-search-js">\n' + LOUPE + '\n</script>\n</body>')
        t = un(t, H + '1zJNkLq2vxw18Hpk5cRLBz', HOME + '#tous-les-outils', t.count(H + '1zJNkLq2vxw18Hpk5cRLBz')) if '1zJNk' in t else t
    else:
        i = t.index('<script id="carnet-search-js">'); j = t.index('</script>', i)
        t = t[:i] + js + '<script id="carnet-search-js">\n' + LOUPE + '\n' + t[j:]
    t = re.sub(r'(<p class="sk-lead">[^<]*?MATOS) !', '\\1\u00a0!', t)
    ecrire(f'c-{c}/index.html', t)
print('ok')
