import re,sys
sys.path.insert(0,'.')
from mathify import GREEK
t=open('bookall.md',encoding='utf8').read()
t=t.replace('ζ(s̄ + iT)‾',r'\ensuremath{\overline{\zeta(\bar s + iT)}}')
def tex(c): return GREEK.get(c,c)
t=re.sub('([A-Za-zα-ωΑ-Ω])\u0304',lambda m:r'\ensuremath{\bar{'+tex(m.group(1))+'}}',t)
t=re.sub('([A-Za-zα-ωΑ-Ω])\u0302',lambda m:r'\ensuremath{\hat{'+tex(m.group(1))+'}}',t)
t=t.replace('ĝ',r'\ensuremath{\hat{g}}')
t=t.replace('\\_RS',r'\ensuremath{_{\mathrm{RS}}}')
t=re.sub(r'\\_\{([^}]*)\}',lambda m:'\\ensuremath{_{'+m.group(1).replace('′',"'")+'}}',t)
for a,b in [('ᾱ',r'\ensuremath{\bar\alpha}'),('𝔽',r'\ensuremath{\mathbb{F}}'),('𝔞',r'\ensuremath{\mathfrak{a}}'),('𝔖',r'\ensuremath{\mathfrak{S}}')]: t=t.replace(a,b)
t=re.sub(r'\\_([A-Za-z])',r'\\ensuremath{_{\1}}',t)
open('bookall2.md','w',encoding='utf8').write(t)
