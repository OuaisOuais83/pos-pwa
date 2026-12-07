# usage: python3 pages.py A B → texte des pages A à B de la notice (adp/cg.txt)
import re,sys
t=open("/tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad/adp/cg.txt").read()
p=re.split(r"--- page (\d+) ---\n",t)[1:]
for i in range(0,len(p),2):
    n=int(p[i])
    if int(sys.argv[1])<=n<=int(sys.argv[2]): print(f"--- page {n} ---\n{p[i+1]}")
