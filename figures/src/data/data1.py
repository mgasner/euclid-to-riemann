import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '.'))
import json, math, numpy as np, sys
sys.path.insert(0,'../../../code')
from zetakit import primes_upto, mobius_upto, Z
out={}
# 1 prime race to 30000
ps=primes_upto(30000); d=0; race=[]; j=0
for x in range(0,30001,25):
    while j<len(ps) and ps[j]<=x:
        p=ps[j]; d+= (1 if p%4==3 else -1 if p%4==1 else 0); j+=1
    race.append([x,d])
out['race']=race
# exact first negative
d=0
for p in ps:
    d+= (1 if p%4==3 else -1 if p%4==1 else 0)
    if d<0: out['race_first']=p; break
# 2 Buchstab omega on [1,5]
h=0.001; us=np.arange(1,5+h/2,h); w=np.zeros_like(us)
for i,u in enumerate(us):
    if u<=2: w[i]=1/u
    else:
        # (u w)' = w(u-1): integrate
        k=int(round((u-1-1)/h)); w[i]=(us[i-1]*w[i-1]+h*w[k])/u
out['buch']=[[round(float(u),2),round(float(v),5)] for u,v in zip(us[::20],w[::20])]
# 3 psi(x)/x
N=10**6; ps=primes_upto(N); lam=np.zeros(N+1)
for p in ps:
    q=p
    while q<=N: lam[q]=math.log(p); q*=p
psi=np.cumsum(lam)
xs=sorted(set(int(10**(e/40)) for e in range(40,241)))
out['psi']=[[x,round(float(psi[x]/x),4)] for x in xs]
# 5 M(x)/sqrt x
mu=np.array(mobius_upto(N),dtype=np.int64); M=np.cumsum(mu)
xs=sorted(set(int(10**(e/60)) for e in range(60,361)))
out['mert']=[[x,round(float(M[x]/math.sqrt(x)),4)] for x in xs]
# 11 Lehmer pair
ts=np.arange(7004.95,7005.20,0.002)
out['lehmer']=[[round(float(t),3),round(Z(float(t)),5)] for t in ts]
json.dump(out,open('d1.json','w'))
print(out['race_first'], min(r[1] for r in out['race']), out['buch'][-1], max(v for x,v in out['psi'] if x>1000), min(v for x,v in out['psi'] if x>1000))
print(max(abs(v) for x,v in out['mert']), [r for r in out['lehmer'] if abs(r[1])<0.01][:5], max(r[1] for r in out['lehmer'] if 7005.0<r[0]<7005.15))
