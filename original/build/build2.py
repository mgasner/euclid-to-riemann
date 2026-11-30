import re, glob
src=open('build.py',encoding='utf8').read()
defs=src[:src.index('out=[]')]
defs=defs.replace("src='/mnt/user-data/outputs/pdfparts'","src='/home/claude/book/src2'")
ns={}; exec(defs,ns)
SUP=ns['SUP']; SUP.update({'ᴬ':'A','ᵉ':'e','ᵍ':'g','ᵒ':'o','ʰ':'h','ᵛ':'v'})
conv_runs=ns['conv_runs']; REPL=ns['REPL']; files=ns['files']
def conv(s):
    s=re.sub('['+''.join(SUP)+']+',lambda m:r'\ensuremath{^{'+''.join(SUP[c] for c in m.group(0))+'}}',s)
    s=re.sub('['+''.join(ns['SUB'])+']+',lambda m:r'\ensuremath{_{'+''.join(ns['SUB'][c] for c in m.group(0))+'}}',s)
    return s
FIG={22:['fig22a.pdf','fig22b.pdf']}
PARTS={11:'The Zeta Function',13:'The Prime Number Theorem',16:'The Riemann Hypothesis'}
def proc(n,t):
    t=re.sub(r'^\w{3} \d+, 2026 · @.*\n','',t,flags=re.M)
    blocks=[]
    def keep(m):
        blocks.append(m.group(1).strip()); return f'@@MATH{len(blocks)-1}@@'
    t=re.sub(r'```latex\n(.*?)\n\s*```',keep,t,flags=re.S)
    figs=list(FIG.get(n,[]))
    t=re.sub(r'&#91;embedded content: (.*?)\\\]',lambda m:f'![{m.group(1)}]({figs.pop(0)}){{width=95%}}',t)
    for a,b in REPL: t=t.replace(a,b)
    t=t.replace('ζ(s)‾',r'\ensuremath{\overline{\zeta(s)}}')
    t=re.sub(r'∛\(([^)]*)\)',r'\\ensuremath{\\sqrt[3]{\1}}',t)
    t=re.sub(r'∛(\w)',r'\\ensuremath{\\sqrt[3]{\1}}',t); t=re.sub(r'∜(\w)',r'\\ensuremath{\\sqrt[4]{\1}}',t)
    t=conv(t)
    t=re.sub(r'@@MATH(\d+)@@',lambda m:'$$\n'+blocks[int(m.group(1))]+'\n$$',t)
    return t
out=[]
# preface
pf=[f for f in glob.glob('src2/*.md') if open(f,encoding='utf8').readline().startswith('# From Euclid')][0]
p=open(pf,encoding='utf8').read()
p=p[p.index('## Preface'):p.index('## Contents')]
p=p.replace('## Preface','# Preface {.unnumbered}',1)
p=re.sub(r'^### ',r'## ',p,flags=re.M)
pre=proc(0,p)
for n in sorted(k for k in files if k>=11):
    t=open(files[n],encoding='utf8').read()
    if n in PARTS: out.append('\n```{=latex}\n\\part{'+PARTS[n]+'}\n```\n')
    out.append(proc(n,t))
old=open('book.md',encoding='utf8').read()
full=pre+'\n\n'+old+'\n\n'+'\n\n'.join(out)
open('bookall.md','w',encoding='utf8').write(full)
print(sorted(files), len(full))
