import re, glob, os
src='/mnt/user-data/outputs/pdfparts'
files={}
for f in glob.glob(src+'/*.md'):
    first=open(f,encoding='utf8').readline()
    m=re.match(r'# Chapter (\d+)\.',first)
    if m: files[int(m.group(1))]=f
SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-','⁽':'(','⁾':')',
 'ⁿ':'n','ⁱ':'i','ʲ':'j','ʳ':'r','ʷ':'w','ʸ':'y','ˢ':'s','ˣ':'x','ᵃ':'a','ᵇ':'b','ᵈ':'d','ᵏ':'k','ᵐ':'m','ᵖ':'p','ᵗ':'t','ᵘ':'u','ᶻ':'z',
 'ᴮ':'B','ᴷ':'K','ᴹ':'M','ᴺ':'N','ᵅ':r'\alpha ','ᵞ':r'\gamma ','ᐟ':'/'}
SUB={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','₊':'+','₋':'-','ₐ':'a','ₖ':'k','ₗ':'l','ₘ':'m','ₙ':'n','ₚ':'p','ᵢ':'i','ᵣ':'r','ⱼ':'j'}
def conv_runs(s):
    s=re.sub('['+''.join(SUP)+']+',lambda m:r'\ensuremath{^{'+''.join(SUP[c] for c in m.group(0)).replace('-','-')+'}}',s)
    s=re.sub('['+''.join(SUB)+']+',lambda m:r'\ensuremath{_{'+''.join(SUB[c] for c in m.group(0))+'}}',s)
    return s
REPL=[('ℂ',r'\ensuremath{\mathbb{C}}'),('ℚ',r'\ensuremath{\mathbb{Q}}'),('ℝ',r'\ensuremath{\mathbb{R}}'),('ℤ',r'\ensuremath{\mathbb{Z}}'),
 ('𝔭',r'\ensuremath{\mathfrak{p}}'),('≢',r'\ensuremath{\not\equiv}'),('⋯',r'\ensuremath{\cdots}'),('∎',r'\ensuremath{\blacksquare}'),
 ('★',r'\symstar{}')]
FIG={3:'fig3.pdf',7:'fig7.pdf',10:'fig10.pdf'}
PARTS={1:'Counting Primes',4:'Series and Products',7:'The Complex-Analysis Toolkit'}
out=[]
for n in sorted(files):
    t=open(files[n],encoding='utf8').read()
    t=re.sub(r'^\w{3} \d+, 2026 · @.*\n','',t,flags=re.M)
    # protect display math
    blocks=[]
    def keep(m):
        blocks.append(m.group(1).strip()); return f'@@MATH{len(blocks)-1}@@'
    t=re.sub(r'```latex\n(.*?)\n\s*```',keep,t,flags=re.S)
    t=re.sub(r'&#91;embedded content: (.*?)\\\]',lambda m:f'![{m.group(1)}]({FIG[n]}){{width=95%}}',t)
    for a,b in REPL: t=t.replace(a,b)
    t=t.replace('ζ(s)‾',r'\ensuremath{\overline{\zeta(s)}}')
    t=re.sub(r'∛\(([^)]*)\)',r'\\ensuremath{\\sqrt[3]{\1}}',t)
    t=re.sub(r'∛(\w)',r'\\ensuremath{\\sqrt[3]{\1}}',t); t=re.sub(r'∜(\w)',r'\\ensuremath{\\sqrt[4]{\1}}',t)
    t=conv_runs(t)
    t=re.sub(r'@@MATH(\d+)@@',lambda m:'$$\n'+blocks[int(m.group(1))]+'\n$$',t)
    t=re.sub(r'^# (Chapter \d+\. .*)$',r'# \1',t,count=1,flags=re.M)
    if n in PARTS: out.append('\n```{=latex}\n\\part{'+PARTS[n]+'}\n```\n')
    out.append(t)
open('book.md','w',encoding='utf8').write('\n\n'.join(out))
print(sorted(files))
