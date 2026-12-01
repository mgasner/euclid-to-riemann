import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '.'))
import json, math, numpy as np, sys
sys.path.insert(0,'../../../code')
from zetakit import primes_upto, theta
out={}
# race exact point
out['race_extra']=[[26860,0],[26861,-1],[26862,-1],[26863,0]]
# 9 Hasse scatter p<10^4 for y^2=x^3+x+1
pts=[]
for p in primes_upto(10000):
    if p<5 or (4+27)%p==0: continue
    sq=[0]*p
    for y in range(p): sq[y*y%p]+=1
    N=1+sum(sq[(x*x*x+x+1)%p] for x in range(p)); a=p+1-N
    pts.append([p,round(a/(2*math.sqrt(p)),4)])
out['hasse']=pts[::3]
# 4 rearrangement of alternating harmonic to targets
def rearr(target,n=400):
    pos=1; neg=2; s=0; path=[]
    for k in range(n):
        if s<=target: s+=1/pos; pos+=2
        else: s-=1/neg; neg+=2
        path.append(round(s,4))
    return path
out['rear']={'log2':[round(sum((-1)**(k)/(k+1) for k in range(n)),4) for n in range(1,401)],'two':rearr(2),'minus':rearr(-0.5)}
# 7 eta partial sums at first zero
s=complex(0.5,14.134725141734694); t=0; path=[]
for n in range(1,301):
    t+=(-1)**(n-1)*n**-s; path.append([round(t.real,4),round(t.imag,4)])
out['etapath']=path
# 6 S(T)
zs=json.load(open('zrs.json'))
low=[14.134725,21.022040,25.010858,30.424876,32.935062,37.586178,40.918719,43.327073,48.005151,49.773832,52.970321,56.446248,59.347044,60.831779,65.112544,67.079811,69.546402,72.067158,75.704691,77.144840,79.337375,82.910381,84.735493,87.425275,88.809111,92.491899,94.651344,95.870634,98.831194]
allz=low+zs
S=[]
T=14.0; i=0
while T<=1000:
    while i<len(allz) and allz[i]<=T: i+=1
    S.append([round(T,1),round(i-(theta(T)/math.pi+1),3)])
    T+=0.5
out['S']=S
json.dump(out,open('d2.json','w'))
print(len(pts), max(abs(v) for p,v in pts), max(abs(v) for t,v in S), out['rear']['two'][-1], out['rear']['minus'][-1], out['etapath'][-1])
