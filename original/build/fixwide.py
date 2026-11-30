import re
t=open('book.tex',encoding='utf8').read()
def multline(body,markers):
    for mk in markers:
        body=body.replace(mk,'\\\\\n'+mk.lstrip(),1)
    return '\\begin{multline*}\n'+body.strip()+'\n\\end{multline*}'
rules=[(r'\sum_{a < n \le b} f(n) = \int_a^b',[' + \\sum_{k=1}^{K}',' - \\frac{1}{(2K)!}']),
       (r'\zeta(s) = \sum_{n=1}^{N-1}',[' + \\sum_{k=1}^{K}',' - \\frac{s(s+1)\\cdots(s+2K-1)}']),
       (r'Z(t) = 2\sum_{n=1}^{N}',[' \\;+\\; (-1)^{N-1}',' \\qquad \\Psi(p) ='])]
cnt=0
def rep(m):
    global cnt
    body=m.group(1)
    for start,mks in rules:
        if body.strip().startswith(start):
            cnt+=1; return multline(body,mks)
    return m.group(0)
t=re.sub(r'\\\[\n(.*?)\n\\\]',rep,t,flags=re.S)
t=t.replace('\\qquad \\Psi(p) =','\\Psi(p) =')
open('book.tex','w',encoding='utf8').write(t); print('fixed',cnt)
