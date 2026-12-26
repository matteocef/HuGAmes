import random
random.seed(20261225)
rng=[list(range(1,10))]+[list(range(10*k,10*k+10)) for k in range(1,8)]+[list(range(80,91))]
def series():
    while 1:
        c=[[1]*9 for _ in range(6)]; left=[6]*6; ok=1
        for j in range(9):
            for _ in range(len(rng[j])-6):
                o=[i for i in range(6) if left[i] and c[i][j]<3]
                if not o: ok=0;break
                m=max(left[i] for i in o); i=random.choice([i for i in o if left[i]>=m-1]); c[i][j]+=1; left[i]-=1
            if not ok:break
        if ok and not any(left): break
    pool=[random.sample(r,len(r)) for r in rng]; out=[]
    for i in range(6):
        nums=[sorted(pool[j].pop() for _ in range(c[i][j])) for j in range(9)]
        while 1:
            rows=[random.sample(range(3),c[i][j]) for j in range(9)]
            if all(sum(r in x for x in rows)==5 for r in range(3)): break
        g=[['.']*9 for _ in range(3)]
        for j in range(9):
            for n,r in zip(nums[j],sorted(rows[j])): g[r][j]='X' if n==90 else str(n%10)
        out.append(''.join(map(''.join,g)))
    assert not any(pool)
    return out
a=[]
while len(a)<100:a+=series()
a=a[:100]
assert len(set(a))==100 and all(27-x.count('.')==15 for x in a)
open('cards.txt','w').write(' '.join(a))
print(a[:2])
