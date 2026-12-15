import re,sys
src=open(sys.argv[1]).read()
lines=src.split('\n')
css='\n'.join(lines[11:404])  # inside <style> (line 12..404, 1-based)
css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
DROP=re.compile(r'(^|\s|,)(header|\.hero-inner|\.hero-visual|\.hdr-[a-z]+|\.nav-pills)\b')
def tr_sel(sel):
    sel=sel.strip()
    if not sel: return None
    if DROP.search(sel): return None
    if sel=='*': return '.cw, .cw *'
    if sel in (':root','body'): return '.cw'
    sel=re.sub(r'^nav\b','.cw-tabs',sel)
    sel=re.sub(r'^main\b','.cw-main',sel)
    sel=sel.replace('.lightbox','.cw-lightbox')
    return '.cw '+sel
out=[]
i=0;n=len(css)
def parse_block(s):
    res=[];pos=0
    while True:
        m=re.compile(r'([^{}]+)\{').search(s,pos)
        if not m: break
        head=m.group(1).strip()
        if head.startswith('@media') or head.startswith('@supports'):
            depth=1;j=m.end()
            while depth:
                if s[j]=='{':depth+=1
                elif s[j]=='}':depth-=1
                j+=1
            inner=parse_block(s[m.end():j-1])
            if inner.strip(): res.append(head+'{\n'+inner+'}\n')
            pos=j;continue
        if head.startswith('@keyframes'):
            depth=1;j=m.end()
            while depth:
                if s[j]=='{':depth+=1
                elif s[j]=='}':depth-=1
                j+=1
            res.append(s[m.start():j]+'\n');pos=j;continue
        j=s.index('}',m.end())
        body=s[m.end():j].strip()
        sels=[t for t in (tr_sel(x) for x in head.split(',')) if t]
        if sels and body: res.append(', '.join(sels)+' { '+body+' }\n')
        pos=j+1
    return ''.join(res)
print(parse_block(css))
