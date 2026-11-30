import re, glob
src=open('build.py',encoding='utf8').read(); defs=src[:src.index('out=[]')]
ns={}; exec(defs.replace("src='/mnt/user-data/outputs/pdfparts'","src='/home/claude/book/src3'"),ns)
b2=open('build2.py',encoding='utf8').read()
procsrc=b2[b2.index('SUP=ns'):b2.index('\nout=[]\n')]
ns['ns']=ns
exec(procsrc,ns)
proc=ns['proc']
ns['FIG'].clear()
FIG={1:['fig1.pdf'],3:['fig3.pdf'],4:['fig4.pdf'],6:['fig6.pdf'],7:['fig7.pdf'],9:['fig9.pdf'],10:['fig10.pdf'],13:['fig13.pdf'],14:['fig14.pdf'],15:['fig15.pdf'],17:['fig17.pdf'],18:['fig18.pdf'],19:['fig19.pdf'],20:['fig20.pdf'],21:['fig21.pdf'],22:['fig22c.pdf','fig22d.pdf','fig22a.pdf','fig22b.pdf'],'H':['figH.pdf']}
ns['FIG'].update(FIG)
PARTS={1:'Counting Primes',4:'Series and Products',7:'The Complex-Analysis Toolkit',11:'The Zeta Function',13:'The Prime Number Theorem',16:'The Riemann Hypothesis'}
chap={};app={};pref=None
for f in glob.glob('src3/*.md'):
    h=open(f,encoding='utf8').readline()
    m=re.match(r'# Chapter (\d+)\.',h); a=re.match(r'# Appendix ([A-L])\.',h)
    if m: chap[int(m.group(1))]=f
    elif a: app[a.group(1)]=f
    else: pref=f
p=open(pref,encoding='utf8').read()
p=p[p.index('## Preface'):p.index('## Contents')]
p=p.replace('## Preface','# Preface {.unnumbered}',1); p=re.sub(r'^### ',r'## ',p,flags=re.M)
out=[proc(0,p)]
for n in range(1,23):
    if n in PARTS: out.append('\n```{=latex}\n\\part{'+PARTS[n]+'}\n```\n')
    out.append(proc(n,open(chap[n],encoding='utf8').read()))
out.append('\n```{=latex}\n\\part*{Appendices}\\addcontentsline{toc}{part}{Appendices}\n```\n')
for k in 'ABCDEFGHIJKL':
    out.append(proc(k,open(app[k],encoding='utf8').read()))
open('bookall.md','w',encoding='utf8').write('\n\n'.join(out))
print(len(chap),len(app), sum(t.count('![') for t in out))
