import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '.'))
import json, math, numpy as np
from mpmath import mp, zetazero
mp.dps=12
g=[float(zetazero(k).imag) for k in range(1,51)]
xs=np.arange(2,40.001,0.05)
def psi0(x):
    t=0.0
    for p in [2,3,5,7,11,13,17,19,23,29,31,37]:
        q=p
        while q<x: t+=math.log(p); q*=p
    return t
out={'x':[round(float(x),2) for x in xs],'psi':[round(psi0(x),3) for x in xs]}
for K in [1,5,20,50]:
    v=[]
    for x in xs:
        s=x-math.log(2*math.pi)-0.5*math.log(1-x**-2)
        for gm in g[:K]:
            r=complex(0.5,gm); s-=2*(x**r/r).real
        v.append(round(s,3))
    out[str(K)]=v
json.dump(out,open('d3.json','w')); print(len(xs))
