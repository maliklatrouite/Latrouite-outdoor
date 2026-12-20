// Filme la séance de démo des comparateurs (fond de la diapositive Outils). Servir carnet-outils sur :8766 et la page du comparateur de vestes sur :8767, puis : node tools/rec-outils-demo.js, et monter les deux vidéos avec ffmpeg (xfade) en assets/outils-demo.mp4 et .webm. Encoder en yuv420p (H.264 High / VP9 profil 0) : le 4:4:4 ne se lit pas sur Safari, iPhone ni Firefox.
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const CURSOR = `(() => {
  const c = document.createElement('div'); c.id='fakecur';
  c.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M5 3l14 8.2-6.1 1.4L9.6 19z" fill="#1c1814" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><i></i>';
  Object.assign(c.style,{position:'fixed',left:'0',top:'0',zIndex:2147483647,pointerEvents:'none',transform:'translate(800px,450px)',transition:'transform .9s cubic-bezier(.45,0,.2,1)',filter:'drop-shadow(0 3px 6px rgba(0,0,0,.35))'});
  const st=document.createElement('style'); st.textContent='#fakecur i{position:absolute;left:-10px;top:-10px;width:34px;height:34px;border-radius:50%;border:2px solid #a85f17;opacity:0;transform:scale(.3)} #fakecur.clk i{animation:fk .5s ease-out} @keyframes fk{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(1.4)}} html{scroll-behavior:auto!important}';
  document.head.appendChild(st); document.body.appendChild(c);
  window.__move=(x,y,d)=>{c.style.transitionDuration=(d||900)+'ms';c.style.transform='translate('+x+'px,'+y+'px)';};
  window.__click=()=>{c.classList.remove('clk');void c.offsetWidth;c.classList.add('clk');};
  window.__scroll=(el,dy,ms)=>new Promise(r=>{const t0=performance.now();const s=el?el.scrollTop:scrollY;const e=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;(function f(t){const k=Math.min(1,(t-t0)/ms);const v=s+dy*e(k);el?el.scrollTop=v:window.scrollTo(0,v);k<1?requestAnimationFrame(f):r();})(t0);});
  window.__hscroll=(el,dx,ms)=>new Promise(r=>{const t0=performance.now();const s=el.scrollLeft;const e=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;(function f(t){const k=Math.min(1,(t-t0)/ms);el.scrollLeft=s+dx*e(k);k<1?requestAnimationFrame(f):r();})(t0);});
})()`;
async function moveTo(p, sel, ms=900, dx=0.5, dy=0.5){
  const bb = await p.locator(sel).first().boundingBox(); if(!bb) {console.log('nobox',sel); return;}
  await p.evaluate(([x,y,m])=>__move(x,y,m),[bb.x+bb.width*dx, bb.y+bb.height*dy, ms]); await p.waitForTimeout(ms+80);
}
async function click(p){ await p.evaluate(()=>__click()); await p.waitForTimeout(250); }
(async()=>{
 const b=await chromium.launch();
 // ---- Part A : montres
 const ctxA=await b.newContext({viewport:{width:1600,height:900},recordVideo:{dir:'/home/user/rec/a',size:{width:1600,height:900}}});
 const p=await ctxA.newPage(); const t0=Date.now();
 await p.goto('http://localhost:8766/index.html'); await p.waitForTimeout(1500);
 await p.evaluate(CURSOR);
 await p.evaluate(()=>{document.querySelector('.back-top')?.remove(); window.scrollTo(0,document.querySelector('#montres').getBoundingClientRect().top+scrollY+560);});
 await p.waitForTimeout(600);
 const startA=(Date.now()-t0)/1000;
 await p.evaluate(()=>__move(900,300,10)); await p.waitForTimeout(500);
 await moveTo(p,'#global-sort',900,0.6); await click(p);
 await p.selectOption('#global-sort','autonomieGPS|desc'); await p.waitForTimeout(900);
 await p.evaluate(()=>__scroll(null,520,1400)); await p.evaluate(()=>__move(860,620,1200)); await p.waitForTimeout(1500);
 const wrap = await p.evaluateHandle(()=>{const t=document.querySelector('.cw table');let e=t;while(e&&e!==document.body){const cs=getComputedStyle(e);if(/(auto|scroll)/.test(cs.overflowX)&&e.scrollWidth>e.clientWidth)return e;e=e.parentElement;}return null;});
 await p.evaluate(w=>w&&__hscroll(w,700,1800),wrap); await p.waitForTimeout(2000);
 await p.evaluate(w=>w&&__hscroll(w,-700,1200),wrap); await p.waitForTimeout(1300);
 const nameSel='.cw thead [onclick^="goToFiche"]';
 const has=await p.locator(nameSel).count(); console.log('names',has);
 await moveTo(p, has? nameSel : '.cw [onclick^="goToFiche"]', 1000, 0.4); await click(p);
 await p.locator(has? nameSel : '.cw [onclick^="goToFiche"]').first().click(); await p.waitForTimeout(1400);
 await p.evaluate(()=>__move(980,520,1200)); await p.evaluate(()=>__scroll(null,380,1600)); await p.waitForTimeout(2200);
 const endA=(Date.now()-t0)/1000; await ctxA.close();
 // ---- Part B : vestes
 const ctxB=await b.newContext({viewport:{width:1600,height:900},recordVideo:{dir:'/home/user/rec/b',size:{width:1600,height:900}}});
 const q=await ctxB.newPage(); const t1=Date.now();
 await q.goto('http://localhost:8767/v.html'); await q.waitForTimeout(1500);
 await q.evaluate(CURSOR); await q.evaluate(()=>document.querySelector('.help-fab')?.remove());
 const startB=(Date.now()-t1)/1000;
 await q.evaluate(()=>__move(1000,300,10)); await q.waitForTimeout(700);
 await q.evaluate(()=>__scroll(null,640,1600)); await q.evaluate(()=>__move(380,700,1400)); await q.waitForTimeout(1700);
 await moveTo(q,'#global-sort',800,0.6); await click(q);
 await q.selectOption('#global-sort','poidsNum|asc'); await q.waitForTimeout(900);
 await q.evaluate(()=>__scroll(null,300,1200)); await q.waitForTimeout(1300);
 await moveTo(q,'thead [onclick^="goToFiche"]',1000,0.4); await click(q);
 await q.locator('thead [onclick^="goToFiche"]').first().click(); await q.waitForTimeout(1500);
 await q.evaluate(()=>__move(900,560,1200)); await q.evaluate(()=>__scroll(null,320,1600)); await q.waitForTimeout(2300);
 const endB=(Date.now()-t1)/1000; await ctxB.close();
 console.log(JSON.stringify({startA,endA,startB,endB}));
 await b.close();})();
