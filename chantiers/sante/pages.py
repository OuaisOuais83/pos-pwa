# usage: python3 pages.py A B [etu] → texte des pages A à B de la notice Madelin (cg_v.txt), ou du tableau Étudiants (etu_v.txt) si 3e argument « etu »
import re,sys
D="/tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad/sante/"
t=open(D+("etu_v.txt" if len(sys.argv)>3 and sys.argv[3]=="etu" else "cg_v.txt")).read()
p=re.split(r"--- page (\d+) ---\n",t)[1:]
for i in range(0,len(p),2):
    n=int(p[i])
    if int(sys.argv[1])<=n<=int(sys.argv[2]): print(f"--- page {n} ---\n{p[i+1]}")
