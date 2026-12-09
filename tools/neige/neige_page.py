"""Passe une fiche test (dossier carnet-*) en style Neige fond blanc, sur place.
usage: neige_page.py DIR THEME_FULL_CSS THEME_JSON DARK_IDS [EXTRA_CSS]
  - style.css : encres et surfaces recolorées (logique de make_theme.py), puis le CSS du thème, puis EXTRA_CSS (réglages propres à la page)
  - page.html : theme-color, fonds de section j-* -> l-* (quand l-* existe), classe is-dark sur les sections DARK_IDS,
    script des bandes sombres, lien style.css?v=N incrémenté"""
import sys, re, os, json
d, theme_css, tj, dark = sys.argv[1:5]
extra = sys.argv[5] if len(sys.argv) > 5 else None
T = json.load(open(tj))
css = open(f'{d}/style.css', encoding='utf-8').read()
assert 'Variante claire' not in css, 'déjà converti'
def sub_rgba(css, frm, to, amul=1.0):
    pat = re.compile(r'rgba\(\s*' + r',\s*'.join(frm.split(', ')) + r',\s*([0-9.]+)\s*\)')
    return pat.sub(lambda m: f'rgba({to}, {min(1.0, float(m.group(1)) * amul):.3g})', css)
css = sub_rgba(css, '244, 241, 235', T['ink'], T.get('ink_amul', 1))
css = sub_rgba(css, '246, 243, 234', T['ink'], 1)
css = sub_rgba(css, '172, 164, 153', T['mist_rgb'], 1)
for s in ['13, 11, 9', '10, 8, 6', '10, 9, 8', '7, 6, 5', '24, 21, 18', '6, 5, 4']:
    css = sub_rgba(css, s, T['surface'], T.get('surface_amul', 1))
css = sub_rgba(css, '227, 160, 74', T['glow_rgb'], T.get('glow_amul', 1))
css = sub_rgba(css, '236, 122, 53', T['ember_rgb'], 1)
css = sub_rgba(css, '241, 220, 181', T['moss_rgb'], 1)
css = css.replace('#e3a04a', T['glow']).replace('#f3bd72', T['glow'])
def soften(m):
    decl = m.group(0)
    if 'shadow' not in decl: return decl
    return re.sub(r'rgba\(0, 0, 0, ([0-9.]+)\)', lambda k: f'rgba({T["shadow"]}, {float(k.group(1)) * T["shadow_amul"]:.3g})', decl)
css = re.sub(r'(?:box-shadow|filter)\s*:[^;}]*', soften, css)
css += '\n\n/* ===== Variante claire : Neige, fond blanc (9 déc. 2026) ===== */\n' + open(theme_css, encoding='utf-8').read()
if extra:
    css += '\n/* ===== Neige : réglages propres à cette fiche ===== */\n' + open(extra, encoding='utf-8').read()
open(f'{d}/style.css', 'w', encoding='utf-8').write(css)

h = open(f'{d}/page.html', encoding='utf-8').read()
h = h.replace('<meta name="theme-color" content="#0f0d0b">', f'<meta name="theme-color" content="{T["bg"]}">')
def jl(m):
    name = m.group(1)
    return f'assets/l-{name}' if os.path.exists(f'{d}/assets/l-{name}.webp') else m.group(0)
h = re.sub(r'assets/j-([a-z0-9]+)(?=(?:-960)?\.webp)', jl, h)
for sid in [s for s in dark.split(',') if s]:
    h, n = re.subn(r'(<section class="[^"]*?)(" [^>]*id="' + sid + r'")', r'\1 is-dark\2', h, count=1)
    assert n == 1, sid
def bump(m):
    v = int(m.group(1) or 1) + 1
    return f'href="style.css?v={v}"'
h = re.sub(r'href="style\.css(?:\?v=(\d+))?"', bump, h, count=1)
script = '''<script>
/* Bandes sombres : l'en-tête et le sommaire passent en clair quand on traverse une bande sombre */
(() => {
  const dark = document.querySelectorAll('.is-dark');
  if (!dark.length || !('IntersectionObserver' in window)) return;
  const on = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) on.add(e.target); else on.delete(e.target); });
    document.documentElement.classList.toggle('on-dark', on.size > 0);
  }, { rootMargin: '-50% 0px -50% 0px' });
  dark.forEach((s) => io.observe(s));
  const top = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('head-dark', e.isIntersecting));
    document.documentElement.classList.toggle('head-on-dark', [...dark].some((s) => s.classList.contains('head-dark')));
  }, { rootMargin: '0px 0px -92% 0px' });
  dark.forEach((s) => top.observe(s));
})();
</script>
'''
h = h.rstrip('\n') + '\n' + script
open(f'{d}/page.html', 'w', encoding='utf-8').write(h)
print('ok', d)
