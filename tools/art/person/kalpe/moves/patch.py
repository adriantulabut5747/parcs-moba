# wish.mjs + fit_*.json -> src/client/moves.js
import re,json,glob
s=open('/tmp/work/q/wish.mjs').read(); F={}
for f in glob.glob('/tmp/work/q/fit_*.json'): F.update(json.load(open(f)))
n=lambda v:('%g'%v)
def txt(q): return 'g: [%s], b: [%s], el: [0, %s]'%(', '.join(map(n,q[:3])),', '.join(map(n,q[3:6])),n(q[6]))
def put(k,q):
    k=re.sub(r'\bel: \[[^\]]*\](, )?','',k); G=re.search(r'\bg: \[[^\]]*\]',k); B=re.search(r'(, )?\bb: \[[^\]]*\]',k)
    if G:
        if B: k=k[:B.start()]+k[B.end():]
        G=re.search(r'\bg: \[[^\]]*\]',k); return k[:G.start()]+txt(q)+k[G.end():]
    return k[:B.start()]+(', ' if B[0].startswith(',') else '')+txt(q)+k[B.end():]
def pose(name,q):
    global s
    m=re.search(r'\b'+name+r' = pose\(\{(.*?)\}(, idle)?\)',s,re.S); assert m,name; s=s[:m.start(1)]+put(m[1],q)+s[m.end(1):]
def moveblk(i0,sol):
    global s
    i=s.index('move(',i0); keys=[k for k in sol if not k.get('end')]; p=i
    for k in keys:
        # the next key of this move that has a hand or a blade in it
        while True:
            m=re.compile(r'\[([\d.]+), \{').search(s,p); a=m.end(); d=1; j=a
            while d: d+={'{':1,'}':-1}.get(s[j],0); j+=1
            body=s[a:j-1]; p=j
            if abs(float(m[1])-k['t'])<1e-6 and re.search(r'\b[gb]: \[',body): break
        nb=put(body,k['q']); s=s[:a]+nb+s[j-1:]; p=a+len(nb)+1
    return p
ends={'atk1':'low','atk2':'high','atk3':'wide','sk1':'cast','sk2':'ball','sk3':'knee'}
pose('idle',F['idle'])
r=F['run']; m=re.search(r"S\('b', [^;]*\);",s); s=s[:m.start()]+"S('b', %d + 3 * a(0.16), %d + 3 * b(0.28), %d + 4 * a(0.12));"%tuple(r[:3])+s[m.end():]; s=s.replace("S('el', 0, 8)","S('el', 0, %d)"%r[3])
for k,e in ends.items():
    q=[x for x in F[k] if x.get('end')][0]['q']; pose(e,q)
i=s.index('      atk: [')
for k in ['atk1','atk2','atk3']: i=moveblk(i,F[k])
i=s.index('      sk: [')
for k in ['sk1','sk2','sk3']: i=moveblk(i,F[k])
for k in ['STUDY','DASH','AIR','STUN','RECALL','WIN','STAND','DEATH']:
    if k in F: moveblk(s.index('        '+k+': move('),F[k])
m=re.search(r'RIDE: move.*',s); s=s.replace('g: [-30, 0.42, -0.25], b: [-150, 10, 0]','g: [-30, 0.42, -0.25], b: [0, 9, 0]')
s=s.replace("// g: the sword hand round the chest (way round, how far, how high) · b: the blade (way round, up, roll: 90 = the edge leads left)","// g: the sword hand round the chest (way round, how far, how high) · b: that wrist (bent, + to the palm; tipped, + to the little finger; the forearm turned, + palm up) · el: elbows swung out\n// g, b and el of every pose come out of tools/art/hero/fit.mjs, which looks for the nearest place a real arm can go")
open('/home/claude/parcs-moba/src/client/moves.js','w').write(s)
