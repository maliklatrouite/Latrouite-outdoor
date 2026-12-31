import asyncio,sys,io,subprocess,os,glob
from PIL import Image
from playwright.async_api import async_playwright
K=sys.argv[1]; D=K=='d'; W,H,R=(920,600,1.4) if D else (390,480,2)
CSS="#site-header,.sk-hero,.ou-hero,html body > nav,.prix-src,.view-desc,.help-fab,.back-top,.scroll-hint,.home-footer{display:none!important}*{transition:none!important;animation:none!important;scroll-behavior:auto!important;caret-color:transparent!important}html{scrollbar-width:none}html body>main{padding-top:22px!important}body{padding-bottom:300px!important}"
CUR=("<svg width='26' height='26' viewBox='0 0 24 24'><path d='M5 3l14 8.2-6.2 1.5L9.6 19z' fill='#1c1814' stroke='#fff' stroke-width='1.6' stroke-linejoin='round'/></svg>" if D else "<i style='display:block;width:34px;height:34px;margin:-17px;border-radius:50%;background:rgba(168,95,23,.32);border:2px solid rgba(168,95,23,.75);box-sizing:border-box'></i>")
FPS=25
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox'],proxy={'server':os.environ['HTTPS_PROXY']})
        pg=await b.new_page(viewport={'width':W,'height':H},device_scale_factor=R)
        await pg.goto('file:///tmp/cmpsrc/index.html');await pg.add_style_tag(content=CSS);await pg.wait_for_timeout(1500)
        await pg.evaluate("h=>{const c=document.createElement('div');c.id='cur';c.innerHTML=h;c.style.cssText='position:fixed;left:0;top:0;z-index:99999;pointer-events:none;line-height:0';document.body.append(c)}",CUR)
        n=0; last=None; pos=[W*.62,H*.8]
        def put(im):
            nonlocal n; im.convert('RGB').save(f'/tmp/film/{K}/{n:04d}.jpg',quality=94); n+=1
        async def shot():
            nonlocal last
            last=Image.open(io.BytesIO(await pg.screenshot(type='png')));last.load();return last
        async def cur(s=1): await pg.evaluate("([x,y,s])=>{const c=document.getElementById('cur');c.style.transform=`translate(${x}px,${y}px) scale(${s})`}",[pos[0],pos[1],s])
        def hold(t):
            for _ in range(int(t*FPS)): put(last)
        ease=lambda t:t*t*(3-2*t)
        async def move(x,y,t=.6):
            x0,y0=pos; k=max(1,int(t*FPS))
            for i in range(1,k+1):
                e=ease(i/k);pos[:]=[x0+(x-x0)*e,y0+(y-y0)*e];await cur();put(await shot())
        async def change(js,arg=None,t=.24):
            await cur(.86);put(await shot());a=last
            await pg.evaluate(js,arg);await cur();z=await shot();k=int(t*FPS)
            for i in range(1,k+1): put(Image.blend(a.convert('RGB'),z.convert('RGB'),i/k))
        async def at(js,arg=None):
            r=await pg.evaluate("([j,a])=>{const e=eval(j)(a),b=e.getBoundingClientRect();return [b.left+Math.min(b.width*.6,b.width-14),b.top+b.height*.6]}",[js,arg]);return r
        async def click(js,arg=None,act=None,t=.6):
            await move(*await at(js,arg),t); await change("([j,a,c])=>{const e=eval(j)(a);c?eval(c)(e):e.click()}",[js,arg,act])
        async def scroll(sel,js,t):
            y0=await pg.evaluate(f"{sel}.{'scrollLeft' if js[0]=='x' else 'scrollTop'}");y1=js[1]
            for i in range(1,int(t*FPS)+1):
                await pg.evaluate(f"v=>{{{sel}.{'scrollLeft' if js[0]=='x' else 'scrollTop'}=v}}",y0+(y1-y0)*ease(i/int(t*FPS)));put(await shot())
        DOC='document.scrollingElement'
        chip="t=>[...document.querySelectorAll('#toolbar .fchip')].find(e=>e.textContent.includes(t))"
        item="t=>[...document.querySelectorAll('.cmp-item')].find(e=>e.textContent.includes(t))"
        q="s=>document.querySelector(s)"
        await cur();await shot();hold(.7)
        await click(q,'#filt-btn');hold(.3)
        if not D: await scroll("document.getElementById('toolbar')",('y',await pg.evaluate("(()=>{const t=document.getElementById('toolbar'),f=t.children[1];return f.getBoundingClientRect().top-t.getBoundingClientRect().top+t.scrollTop-6})()")),.5)
        for v in('2','20','200'):
            f="e=>{e.value='%s';if('%s'=='200'){e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}"%(v,v)
            await click(q,'#toolbar input[placeholder^=\"max\"]',f,.5 if v=='2' else .04)
        hold(.25)
        await click(chip,'Se range dans sa poche');hold(.5)
        print(await pg.evaluate("document.getElementById('filt-ok').textContent"))
        await click(q,'#filt-ok');hold(.2)
        y=await pg.evaluate("document.querySelector('#crit-block .sort-row').getBoundingClientRect().top+scrollY-14")
        await scroll(DOC,('y',y),.7);hold(1.5)
        await scroll(DOC,('y',0),.5)
        await click(q,'#mode-model');hold(.2)
        y=await pg.evaluate("document.querySelector('.cmp-picker').getBoundingClientRect().top+scrollY-14")
        if not D: await scroll(DOC,('y',y),.4)
        for t in('Rab Phantom','Summit Superior','Salomon Bonatti Pro'):
            if not D:
                yy=await pg.evaluate("t=>{const l=document.getElementById('cmp-list'),e=[...l.children].find(e=>e.textContent.includes(t));return Math.max(0,e.offsetTop-l.offsetTop-90)}",t)
                if abs(yy-await pg.evaluate("document.getElementById('cmp-list').scrollTop"))>30: await scroll("document.getElementById('cmp-list')",('y',yy),.35)
            top=await pg.evaluate("document.getElementById('cmp-list').scrollTop")
            await click(item,t,"e=>{e.click();document.getElementById('cmp-list').scrollTop=%s}"%top,.45)
        hold(.3)
        pos0=list(pos)
        y=await pg.evaluate("document.getElementById('cmp-result').getBoundingClientRect().top+scrollY-10")
        await move(W*.93,H*.9,.3)
        await scroll(DOC,('y',y),.9);hold(1.0 if D else .8)
        if D:
            await scroll(DOC,('y',y+210),.9);hold(1.6)
        else:
            tw="document.querySelector('#cmp-result .table-wrap')"
            await scroll(tw,('x',190),.7);hold(.9);await scroll(tw,('x',400),.7);hold(1.2)
        a=last;first=Image.open(f'/tmp/film/{K}/0000.jpg')
        for i in range(1,11): put(Image.blend(a.convert('RGB'),first,i/10))
        print(n,n/FPS);await b.close()
for f in glob.glob(f'/tmp/film/{K}/*.jpg'): os.remove(f)
asyncio.run(main())
subprocess.run(['ffmpeg','-y','-v','error','-framerate','25','-i',f'/tmp/film/{K}/%04d.jpg','-c:v','libx264','-crf','25','-preset','slow','-pix_fmt','yuv420p','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2','-movflags','+faststart',f'/tmp/film/cmp-{K}.mp4'])
subprocess.run(['ffmpeg','-y','-v','error','-i',f'/tmp/film/cmp-{K}.mp4','-vf','fps=1,scale=460:-1,tile=5x4','-frames:v','1',f'/tmp/film/sheet-{K}.jpg'])
print(os.path.getsize(f'/tmp/film/cmp-{K}.mp4'))
