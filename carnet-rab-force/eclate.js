/* Les caractéristiques s'animent au fil du défilement : le produit est au crayon, et la pièce dont on parle prend ses couleurs.
   Commun aux tests sans vue éclatée en 3D. Les vues et les étapes viennent du bloc #ec-vues de la page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = $('.ec'), stage = $('.ec-stage'), cv = $('canvas', stage), list = $('.ec-list'), steps = $$('.ec-group', list), pins = $$('.ec-pin', stage);
  const svg = $('.ec-draft'), traces = $$('.ec-trace'), D = JSON.parse($('#ec-vues').textContent), K = D.etapes, N = K.length;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  /* la scène reste en place : le texte et l'image changent ensemble, par étape entière */
  const head = $('.sec-head', root), view = document.createElement('div'); view.className = 'ec-view';
  const refresh = () => window.ScrollTrigger && window.ScrollTrigger.refresh();
  const place = () => {
    const m = innerWidth <= 900;
    if (m && head.parentNode !== root) root.prepend(head); else if (!m && head.parentNode === root) steps[0].prepend(head);
    root.style.setProperty('--ec-text', m ? Math.max(...steps.map((e) => e.offsetHeight)) + 'px' : '0px');
  };
  let go = () => {};
  const nav = document.createElement('nav'); nav.className = 'ec-nav'; nav.setAttribute('aria-label', 'Étapes des caractéristiques');
  const arrow = (l, d) => `<button type="button" class="ec-arrow" aria-label="${l}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
  nav.innerHTML = arrow('Étape précédente', 'M14.5 5.5 8 12l6.5 6.5') + '<div class="ec-marks"></div>' + arrow('Étape suivante', 'M9.5 5.5 16 12l-6.5 6.5');
  const [prev, next] = $$('.ec-arrow', nav), marks = steps.map((e, i) => { const b = document.createElement('button'), n = ($('h3', e) || { textContent: 'Fiche technique' }).textContent.trim(); b.type = 'button'; b.title = n; b.setAttribute('aria-label', n); b.onclick = () => go(i); nav.children[1].append(b); return b; });
  let on = -1, since = 0;
  const mark = (t) => { if (t === on) return; on = t; since = 0; steps.forEach((e, i) => e.classList.toggle('on', i === t)); marks.forEach((b, i) => i === t ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); prev.setAttribute('aria-disabled', t === 0); next.setAttribute('aria-disabled', t === N - 1); };
  prev.onclick = () => go(on - 1); next.onclick = () => go(on + 1);
  nav.onkeydown = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(on + d); } };
  const still = () => { if (root.classList.contains('is-scene')) { root.prepend(head); list.append(...steps); nav.remove(); view.remove(); root.classList.remove('is-scene'); refresh(); } root.classList.add('is-still'); };
  if (calm) return still();
  const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return still();
  view.append(...steps, nav); mark(0); list.append(view); root.style.setProperty('--ec-n', N); root.classList.add('is-scene'); place(); refresh();

  /* ---- rendu : crayon, papier, et photo qui arrive en coups de crayon ---- */
  const VS = `#version 300 es
  in vec2 p; uniform mat3 m; out vec2 u; void main(){ u=p; vec3 q=m*vec3(p,1.); gl_Position=vec4(q.xy,0.,1.); }`;
  const FS = `#version 300 es
  precision highp float; in vec2 u; out vec4 o; uniform sampler2D c,f,z; uniform float w[6]; uniform float n,d,a; uniform vec2 s;
  float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float v(vec2 p){ vec2 i=floor(p),t=fract(p); t=t*t*(3.-2.*t); return mix(mix(h(i),h(i+vec2(1,0)),t.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),t.x),t.y); }
  void main(){
    vec2 q=u*s; float k=0., tout=texture(z,vec2((n-1.+clamp(u.x,.004,.996))/n,u.y)).r;
    for(int i=0;i<6;i++){ if(float(i)>=n) break; if(w[i]>.001) k=max(k,texture(z,vec2((float(i)+clamp(u.x,.004,.996))/n,u.y)).r*w[i]); }
    k=clamp(k+(v(q/60.)-.5)*.10*step(.02,k)*(1.-step(.97,k)),0.,1.);
    float e=q.x*cos(.95)-q.y*sin(.95)+(v(q/70.)-.5)*7.+(v(q/22.)-.5)*1.4, tr=abs(fract(e/14.)-.5)*2.;
    float co=k<.004?0.:max(smoothstep(1.-k*1.35-.12,1.-k*1.35+.12,tr),smoothstep(.72,.95,k));
    vec4 ink=texture(c,u), ph=texture(f,u);
    float t=u.x*.42+u.y*.58+(v(q/120.)-.5)*.10+(tr-.5)*.05, vis=smoothstep(t,t+.16,d*1.25-.03);
    float pa=ph.a*tout*.94;
    vec4 r=vec4(vec3(.992,.984,.968)*pa,pa);
    r=ink+r*(1.-ink.a);
    r=ph*co+r*(1.-co*ph.a);
    o=r*vis*a;
  }`;
  const sh = (t, x) => { const q = gl.createShader(t); gl.shaderSource(q, x); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); return q; };
  let U, V = {};
  try {
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    U = (x) => gl.getUniformLocation(pr, x);
    U = ['m', 'c', 'f', 'z', 'w', 'n', 'd', 'a', 's'].reduce((o, x) => (o[x] = U(x), o), {});
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1i(U.c, 0); gl.uniform1i(U.f, 1); gl.uniform1i(U.z, 2);
  } catch (e) { return still(); }
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const tex = async (src, mip) => {
    const i = new Image(); i.src = src; await i.decode();
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i);
    for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    if (mip) { gl.generateMipmap(gl.TEXTURE_2D); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4); }
    return t;
  };
  const charge = async (n) => { const o = D.vues[n], b = `assets/ec-${n}`; const [c, f, z] = await Promise.all([tex(b + '-c.webp', 1), tex(b + '-p.webp', 1), tex(b + '-z.webp', 0)]); V[n] = { ...o, c, f, z, w6: new Float32Array(6), d: 0, sy: 1, cam: null }; kick(); };

  /* ---- étapes ---- */
  let W = 0, H = 0, R = 1, small = false, left = 0, u = 0, at = -1, lock = -1, timer = 0, raf = 0, shown = false, last = 0;
  const size = () => { const b = stage.getBoundingClientRect(), l = list.getBoundingClientRect(); if (W === b.width && H === b.height && left === l.right) return; left = l.right; W = b.width; H = b.height; small = innerWidth <= 900; R = Math.min(devicePixelRatio || 1, W * H > 8e5 ? 1.6 : 2); cv.width = W * R; cv.height = H * R; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); for (const k in V) V[k].cam = null; };
  const goal = () => {
    const L = (list.offsetHeight - view.offsetHeight) / N; u = clamp(((small ? H : 0) - list.getBoundingClientRect().top) / L, 0, N - .001);
    if (lock >= 0) { at = lock; if (Math.abs(u - lock - .5) < .12) free(); return at; }
    if (at < 0 || u >= at + 1.05 || u < at - .05) at = Math.floor(u); return at;
  };
  const free = () => { lock = -1; clearTimeout(timer); };
  go = (i) => {
    if (i < 0 || i >= N) return; const L = (list.offsetHeight - view.offsetHeight) / N, y = scrollY + list.getBoundingClientRect().top - (small ? H : 0) + (i + .5) * L;
    lock = i; clearTimeout(timer); timer = setTimeout(() => { free(); kick(); }, 1600);
    const l = window.__lenis; if (l) l.scrollTo(y, { duration: .9 }); else scrollTo({ top: y, behavior: 'smooth' }); kick();
  };
  for (const e of ['wheel', 'touchmove']) addEventListener(e, () => { if (lock >= 0) { free(); kick(); } }, { passive: true });

  /* zone libre pour l'image : à droite du texte sur ordinateur, au-dessus sur téléphone ; k.c = [centre x, centre y, largeur, hauteur] à cadrer, en parts de l'image */
  const vise = (k, o) => {
    const a = (left + 24) / W, z = 1 - a, B = small ? { x: .5, y: .5, w: .9, h: .86 } : { x: a + z * .5, y: .52, w: z * .88, h: .80 };
    const c = (small && k.t) || k.c; return [c[0], c[1], Math.min(B.w * W / (c[2] * o.w), B.h * H / (c[3] * o.h)), B.x * W, B.y * H];
  };
  const M = new Float32Array(9);
  const peint = (o, k, al) => {
    const [cx, cy, s, bx, by] = o.cam, g = (u - at - .5), ang = g * .022, c = Math.cos(ang), n = Math.sin(ang), sw = o.w * s, sh2 = o.h * s * o.sy, ay = o.socle || cy;
    const X = (x, y) => { const px = (x - cx) * sw, py = ((y - ay) * o.sy + (ay - cy)) * o.h * s; return [bx + px * c - py * n, by + px * n + py * c - g * H * .018]; };
    o.X = X; const p0 = X(0, 0), p1 = X(1, 0), p2 = X(0, 1), nx = (p) => p[0] / W * 2 - 1, ny = (p) => 1 - p[1] / H * 2;
    M.set([nx(p1) - nx(p0), ny(p1) - ny(p0), 0, nx(p2) - nx(p0), ny(p2) - ny(p0), 0, nx(p0), ny(p0), 1]);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.c); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, o.f); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, o.z);
    gl.uniformMatrix3fv(U.m, false, M); gl.uniform1fv(U.w, o.w6); gl.uniform1f(U.n, o.n); gl.uniform1f(U.d, o.d); gl.uniform1f(U.a, al); gl.uniform2f(U.s, 1200, 1200 * o.h / o.w); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  /* ligne tracée à la main, lissée, dans le repère de l'image */
  const main = (o, P) => { const q = P.map(([x, y]) => o.X(x, y)); let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`; for (let i = 1; i < q.length - 1; i++) { const a = q[i], b = q[i + 1], l = i === q.length - 2; d += `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${(l ? b[0] : (a[0] + b[0]) / 2).toFixed(1)} ${(l ? b[1] : (a[1] + b[1]) / 2).toFixed(1)}`; } if (q.length === 2) d += `L${q[1][0].toFixed(1)} ${q[1][1].toFixed(1)}`; return d; };

  const loop = (now) => {
    raf = 0; size(); mark(goal()); const k = K[at], dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; since += dt;
    let bouge = false; const va = (a, b, v) => { const r = a + (b - a) * (1 - Math.exp(-dt * v)); if (Math.abs(b - r) > .0012 * Math.max(1, Math.abs(b))) bouge = true; else return b; return r; };
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const order = Object.keys(V).sort((a, b) => (a === k.v) - (b === k.v));
    let autre = 0; for (const n of order) if (n !== k.v) autre = Math.max(autre, V[n].al || 0);
    for (const n of order) {
      const o = V[n], ici = n === k.v;
      if (ici) {
        const t = vise(k, o);
        if (!o.cam || !(o.al > .01)) { o.cam = [...t]; o.cam[2] *= .93; o.al = 1; o.d = 0; o.w6.fill(0); if (k.gonfle) o.sy = .16; else o.sy = 1; }
        for (let i = 0; i < 5; i++) o.cam[i] = i === 2 ? Math.exp(va(Math.log(o.cam[2]), Math.log(t[2]), 3.6)) : va(o.cam[i], t[i], 3.6);
        if (autre < .35) o.d = va(o.d, 1, 2.4); else bouge = true;
        o.al = va(o.al, 1, 8); if (o.d > .5) o.sy = va(o.sy, 1, 2.6); else if (o.sy < 1) bouge = true;
        for (let i = 0; i < o.n; i++) { const b = (k.z || []).includes(i) ? 1 : 0; if (b && since < (k.attend || .35)) { bouge = true; continue; } o.w6[i] = va(o.w6[i], b, b ? 3 : 5); }
      } else if (o.al > 0) { o.al = va(o.al, 0, 9); if (o.al < .01) { o.al = 0; o.cam = null; } }
      if (o.al > 0 && o.cam) peint(o, k, sm(o.al, 0, .9));
    }
    const o = V[k.v], pret = o && o.d > .8 && since > .55;
    pins.forEach((e) => { const ok = pret && +e.dataset.at === at; e.style.opacity = ok ? 1 : 0; e.style.visibility = ok ? 'visible' : 'hidden'; if (o && o.X && +e.dataset.at === at) { const p = o.X(+e.dataset.x, +e.dataset.y); if (!e.dataset.w) { e.dataset.w = $('span', e).offsetWidth; e.dataset.g = +e.classList.contains('left'); } if (e.classList.contains('tag') && !e.matches('.up,.down')) e.classList.toggle('left', +e.dataset.g ? p[0] - e.dataset.w - 24 > (small ? 0 : left) : p[0] + +e.dataset.w + (small ? 24 : 48) > W - 8); e.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; } });
    if (k.trait && o && o.X && o.cam) { const a = sm(since, .6, 2); const d = k.trait.map((P) => main(o, P)).join(''); traces.forEach((e) => { e.setAttribute('d', d); e.style.opacity = pret ? 1 : 0; e.style.strokeDashoffset = 1 - a; }); if (a < 1) bouge = true; } else traces.forEach((e) => { e.style.opacity = 0; });
    if (since < .7 || !o) bouge = true;
    if (bouge) kick(); else last = 0;
  };
  const kick = () => { if (!raf && shown) raf = requestAnimationFrame(loop); };
  new IntersectionObserver((e) => { shown = e[0].isIntersecting; last = 0; kick(); }).observe(root);
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', () => { place(); kick(); }); document.fonts && document.fonts.ready.then(() => { place(); kick(); refresh(); });
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); still(); });
  /* la première vue d'abord, les autres ensuite */
  const noms = [...new Set(K.map((k) => k.v))];
  charge(noms[0]).then(() => { root.classList.add('is-ready'); return Promise.all(noms.slice(1).map(charge)); }).then(() => { window.__ec = 1; }).catch(still);
})();
