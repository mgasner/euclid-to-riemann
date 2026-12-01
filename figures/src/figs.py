import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data'))
import json, math
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from mpmath import mp, li, log, mpf
plt.rcParams.update({'font.family':'DejaVu Serif','font.size':10})
blue='#1f5fbf'; grey='#9a9a9a'
# Fig 3
mp.dps=30
P=[4,25,168,1229,9592,78498,664579,5761455,50847534,455052511,4118054813,37607912018]
ks=list(range(2,13)); a=[];b=[];c=[]
for k in ks:
    x=mpf(10)**k; p=P[k-1]
    a.append(float(abs(x/log(x)/p-1))*100); b.append(float(abs(x/(log(x)-1.08366)/p-1))*100); c.append(float(abs(li(x)/p-1))*100)
fig,ax=plt.subplots(figsize=(6.2,3.6))
ax.semilogy(ks,a,'o-',color=grey,ms=3,label='x / log x')
ax.semilogy(ks,b,'s-',color='#c0c0c0',ms=3,label="Legendre's formula")
ax.semilogy(ks,c,'o-',color=blue,lw=2,ms=3.5,label='li(x)')
ax.set_xticks(ks); ax.set_xticklabels([f'$10^{{{k}}}$' for k in ks])
ax.set_ylabel('relative error (%)'); ax.set_xlabel('x'); ax.legend(frameon=False)
ax.grid(True,which='major',alpha=0.3); ax.spines[['top','right']].set_visible(False)
fig.tight_layout(); fig.savefig('../../fig3.pdf')
# Fig 7
d=json.load(open('z2.json'))
fig,ax=plt.subplots(figsize=(6.2,3.2))
ax.plot(d['t'],d['v'],color=blue,lw=1.8)
for v,l in [(math.pi**2/6,r'$\zeta(2)=\pi^2/6$'),(math.pi**2/15,r'$\zeta(4)/\zeta(2)=\pi^2/15$')]:
    ax.axhline(v,ls='--',color=grey,lw=1); ax.text(50.5,v,l,va='center',fontsize=8.5)
ax.set_xlim(0,50); ax.set_ylim(0.55,1.75); ax.set_xlabel('t'); ax.set_ylabel(r'$|\zeta(2+it)|$')
ax.spines[['top','right']].set_visible(False); fig.tight_layout(); fig.savefig('../../fig7.pdf')
# Fig 10
g=json.load(open('g.json'))
fig,ax=plt.subplots(figsize=(6.2,3.8))
seg=[[]]
for i,(x,v) in enumerate(g):
    if i and x-g[i-1][0]>0.05: seg.append([])
    seg[-1].append((x,v))
for s in seg: ax.plot([p[0] for p in s],[p[1] for p in s],color=blue,lw=1.8)
for p in [-3,-2,-1,0]: ax.axvline(p,ls='--',color=grey,lw=0.8)
ax.axhline(0,color='black',lw=0.6)
for n,f in [(1,1),(2,1),(3,2),(4,6)]:
    ax.plot(n,f,'o',color=blue,ms=4); ax.annotate(f'{n-1}! = {f}',(n,f),xytext=(6,-12),textcoords='offset points',fontsize=8.5)
ax.plot(1.4616,0.8856,'o',mfc='white',mec=blue,ms=4)
ax.set_xlim(-4,4.2); ax.set_ylim(-6.2,6.2); ax.set_xlabel('x'); ax.set_ylabel(r'$\Gamma(x)$')
ax.spines[['top','right']].set_visible(False); fig.tight_layout(); fig.savefig('../../fig10.pdf')
print('ok')
