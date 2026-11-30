from zetakit import *
import math, time
t0=time.time()
print([prime_pi(10**k) for k in range(1,11)], time.time()-t0)
print(len(primes_upto(10**6)))
mu=mobius_upto(10**5); print(sum(mu[1:10001]), sum(mu[1:100001]))
B=bernoulli(12); print(B[12])
print(zeta(2), math.pi**2/6, zeta(0.5), zeta(-1), zeta(complex(0.5,14.134725)))
print(eta(complex(0.5,14.134725)))
print(Z(14), Z(14.5))
zs=zeros(10,50,0.05); print(len(zs), [round(z,6) for z in zs])
print(len(zeros(100,1000,0.02)), round(N_smooth(1000)-N_smooth(100),2))
