import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data'))
import json, math, numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from matplotlib.patches import Circle, Rectangle, Polygon
plt.rcParams.update({'font.family':'DejaVu Serif','font.size':9.5})
B='#1f5fbf'; O='#d9662a'; G='#8f8f8f'
V=''
d1=json.load(open(V+'d1.json')); d2=json.load(open(V+'d2.json')); d3=json.load(open(V+'d3.json'))
def fin(fig,ax,name):
    ax.spines[['top','right']].set_visible(False); fig.tight_layout(); fig.savefig('../../'+name); plt.close(fig)
# fig1 race
r=sorted(d1['race']+d2['race_extra']); fig,ax=plt.subplots(figsize=(6.2,3))
ax.plot([a for a,b in r],[b for a,b in r],color=B,lw=1); ax.axhline(0,color='k',lw=.6)
ax.plot(26861,-1,'o',color=O,ms=4); ax.annotate('x = 26,861',(26861,-1),xytext=(-70,-14),textcoords='offset points',fontsize=8.5)
ax.set_xlabel('x'); ax.set_ylabel(r'$\pi(x;4,3)-\pi(x;4,1)$'); fin(fig,ax,'fig1.pdf')
# fig4 rearr
R=d2['rear']; n=range(1,401); fig,ax=plt.subplots(figsize=(6.2,3))
ax.plot(n,R['log2'],color=B,lw=1.4,label='usual order → log 2'); ax.plot(n,R['two'],color=O,lw=1.2,label='rearranged → 2'); ax.plot(n,R['minus'],color='#2a9d5c',lw=1.2,label='rearranged → −1/2')
ax.set_ylim(-0.8,2.2); ax.set_xlabel('number of terms'); ax.legend(frameon=False,fontsize=8); fin(fig,ax,'fig4.pdf')
# fig6 buchstab
u=[a for a,b in d1['buch']]; w=[b for a,b in d1['buch']]; fig,ax=plt.subplots(figsize=(6.2,2.8))
ax.plot(u,w,color=B,lw=1.8); ax.axhline(math.exp(-0.5772156649),color=G,ls='--',lw=1); ax.text(4.95,0.575,r'$e^{-\gamma}\approx 0.5615$',ha='right',fontsize=8.5)
ax.set_xlabel('u'); ax.set_ylabel(r'$\omega(u)$'); fin(fig,ax,'fig6.pdf')
# fig13 psi/x
p=d1['psi']; fig,ax=plt.subplots(figsize=(6.2,2.8))
ax.axhspan(0.92129,1.10555,color=B,alpha=.08); ax.semilogx([a for a,b in p],[b for a,b in p],color=B,lw=1.5); ax.axhline(1,color='k',lw=.6)
ax.set_ylim(0.7,1.2); ax.set_xlabel('x'); ax.set_ylabel(r'$\psi(x)/x$'); fin(fig,ax,'fig13.pdf')
# fig20 mertens
m=[q for q in d1['mert'] if q[0]>=10]; fig,ax=plt.subplots(figsize=(6.2,2.8))
ax.semilogx([a for a,b in m],[b for a,b in m],color=B,lw=1.2); [ax.axhline(v,color=G,ls='--',lw=1) for v in (1,-1)]; ax.axhline(0,color='k',lw=.5)
ax.set_ylim(-1.1,1.1); ax.set_xlabel('x'); ax.set_ylabel(r'$M(x)/\sqrt{x}$'); fin(fig,ax,'fig20.pdf')
# fig21 S(T)
S=d2['S']; fig,ax=plt.subplots(figsize=(6.2,2.6))
ax.plot([a for a,b in S],[b for a,b in S],color=B,lw=.6); ax.axhline(0,color='k',lw=.5)
ax.set_xlabel('T'); ax.set_ylabel('S(T)'); fin(fig,ax,'fig21.pdf')
# fig19 waves
x=d3['x']; fig,ax=plt.subplots(figsize=(6.2,3.2))
ax.step(x,d3['psi'],where='post',color='k',lw=1,label=r'$\psi(x)$')
for k,al,lw in [('1',.3,1.1),('5',.55,1.1),('50',1,1.5)]: ax.plot(x,d3[k],color=B,alpha=al,lw=lw,label=f'{k} pair'+('s' if k!='1' else ''))
ax.set_xlim(2,40); ax.set_xlabel('x'); ax.legend(frameon=False,fontsize=8); fin(fig,ax,'fig19.pdf')
# fig18 hasse
h=d2['hasse']; fig,ax=plt.subplots(figsize=(6.2,2.8))
ax.scatter([a for a,b in h],[b for a,b in h],s=3,color=B); [ax.axhline(v,color=G,ls='--',lw=1) for v in (1,-1)]
ax.set_ylim(-1.15,1.15); ax.set_xlabel('p'); ax.set_ylabel(r'$a(p)/2\sqrt{p}$'); fin(fig,ax,'fig18.pdf')
# figH hist
H=json.load(open('hist.json'))['dens'][:13]; s=[0.2*k+0.1 for k in range(13)]
xs=np.linspace(0,2.6,200); fig,ax=plt.subplots(figsize=(6.2,3))
ax.bar(s,H,width=0.19,color=B,alpha=.35,label='zeros of ζ (heights 100–5000)')
ax.plot(xs,32/math.pi**2*xs**2*np.exp(-4*xs**2/math.pi),color=B,lw=2,label='Wigner surmise (GUE)'); ax.plot(xs,np.exp(-xs),color=G,ls='--',label='Poisson')
ax.set_xlabel('normalized spacing'); ax.set_ylabel('density'); ax.legend(frameon=False,fontsize=8); fin(fig,ax,'figH.pdf')
# fig22c eta spiral
e=d2['etapath'][:120]; fig,ax=plt.subplots(figsize=(4.6,3.6))
ax.plot([a for a,b in e],[b for a,b in e],color=B,lw=.8); ax.plot(0,0,'o',mfc='none',mec=O,ms=6); ax.plot(1,0,'o',color=B,ms=3)
ax.axhline(0,color=G,lw=.5); ax.axvline(0,color=G,lw=.5); ax.set_aspect('equal'); ax.set_xlabel('real part'); ax.set_ylabel('imaginary part'); fin(fig,ax,'fig22c.pdf')
# fig22d lehmer
l=d1['lehmer']; fig,ax=plt.subplots(figsize=(6.2,2.6))
ax.plot([a for a,b in l],[b for a,b in l],color=B,lw=1.6); ax.axhline(0,color='k',lw=.6)
ax.set_xlabel('t'); ax.set_ylabel('Z(t)'); ax.ticklabel_format(useOffset=False); fin(fig,ax,'fig22d.pdf')
# fig17 landscape
fig,ax=plt.subplots(figsize=(6.2,3.8)); ax.add_patch(Rectangle((0,-33),1,66,color=B,alpha=.12)); ax.axvline(.5,color=B,ls='--',lw=1)
ax.axhline(0,color='k',lw=.6); ax.axvline(0,color='k',lw=.6)
ax.plot([-2,-4,-6],[0,0,0],'o',color=B,ms=5); ax.plot(1,0,'x',color=O,ms=8,mew=2)
for g in [14.13,21.02,25.01,30.42]: ax.plot([.5,.5],[g,-g],'o',color=B,ms=4)
for b in [.18,.82]: ax.plot([b,b],[18,-18],'o',mfc='none',mec=O,ms=5)
ax.text(-4,2.5,'trivial zeros',ha='center',fontsize=8.5); ax.text(1.15,1.5,'pole',fontsize=8.5); ax.text(.5,35,'critical strip',ha='center',fontsize=8.5)
ax.annotate('quartet off the line,\nif RH failed',(0.82,-18),xytext=(1.6,-26),fontsize=8.5,arrowprops=dict(arrowstyle='-',color=G))
ax.set_xlim(-7,3); ax.set_ylim(-35,38); ax.set_xlabel(r'$\sigma$'); ax.set_ylabel('t'); fin(fig,ax,'fig17.pdf')
# fig15 newman
fig,ax=plt.subplots(figsize=(4.6,4.2)); R_=1; dl=.22; h=math.sqrt(1-dl*dl)
th=np.linspace(-math.pi/2,math.pi/2,100); ax.plot(np.cos(th),np.sin(th),color=B,lw=2)
th2=np.linspace(math.pi/2,math.pi-math.asin(h),30); ax.plot(np.cos(th2),np.sin(th2),color=O,lw=2); ax.plot(np.cos(th2),-np.sin(th2),color=O,lw=2); ax.plot([-dl,-dl],[-h,h],color=O,lw=2)
th3=np.linspace(math.pi/2,3*math.pi/2,100); ax.plot(np.cos(th3),np.sin(th3),color=G,ls='--',lw=1)
ax.axhline(0,color='k',lw=.5); ax.axvline(0,color='k',lw=.5); ax.plot(0,0,'ko',ms=3)
ax.text(.72,.78,r'$C_+$',color=B); ax.text(-.2,.45,r'$C_-$',color=O,ha='right'); ax.text(-.9,-.75,r"$C_-'$",color=G); ax.text(.03,1.04,r'$iR$'); ax.text(-.2,-.08,r'$-\delta$',ha='right',fontsize=8)
ax.set_aspect('equal'); ax.axis('off'); fig.tight_layout(); fig.savefig('../../fig15.pdf'); plt.close(fig)
# fig9 disks
fig,ax=plt.subplots(figsize=(5.6,3.8)); ds=[(0,0,1),(-.5,0,1.5),(.25,1.299,1.5),(1.75,1.299,1.5),(2.5,0,1.5)]
for i,(a,b,r) in enumerate(ds): ax.add_patch(Circle((a,b),r,facecolor=B,alpha=.15 if i==0 else .05,edgecolor=B,lw=1.5 if i==0 else .8))
ax.plot([d[0] for d in ds],[d[1] for d in ds],'k--',lw=1); ax.plot([d[0] for d in ds],[d[1] for d in ds],'o',color=B,ms=3)
for i,(a,b,r) in enumerate(ds): ax.text(a+.07,b+.1,f'$D_{i}$',fontsize=9)
ax.plot(1,0,'x',color=O,ms=8,mew=2); ax.text(1,-.35,'z = 1',color=O,ha='center',fontsize=8.5)
ax.axhline(0,color=G,lw=.5); ax.axvline(0,color=G,lw=.5); ax.set_aspect('equal'); ax.set_xlim(-2.2,4.2); ax.set_ylim(-1.7,2.9); fin(fig,ax,'fig9.pdf')
# fig14 zero-free
fig,ax=plt.subplots(figsize=(6.2,3.2)); e=np.linspace(.5,3,100); t=10**e; s=1-0.25/np.log(t)
ax.fill_betweenx(e,s,1,color=B,alpha=.35); ax.axvspan(1,1.15,color=B,alpha=.12); ax.plot(s,e,color=B); ax.axvline(1,color='k',lw=.8); ax.axvline(.5,color=O,ls='--')
ax.text(1.075,2.8,'σ > 1',ha='center',fontsize=8.5); ax.text(.52,2.8,'σ = 1/2 (RH)',color=O,fontsize=8.5); ax.text(.88,1.1,'proved zero-free\nregion',ha='right',fontsize=8.5)
ax.set_yticks([.5,1,2,3]); ax.set_yticklabels(['3','10','100','1000']); ax.set_xlim(.4,1.15); ax.set_xlabel(r'$\sigma$'); ax.set_ylabel('t (log scale)'); fin(fig,ax,'fig14.pdf')
print('ok')
