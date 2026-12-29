"""Vetoriza a assinatura "Mel" (traço com espessura variável) para src/components/logo-path.ts."""
from pathlib import Path
import math

# Cada traço: (x, y, espessura)
TRACOS = [
    [(136,405,9),(100,397,6),(45,370,6),(12,336,7),(8,305,7),(35,274,6),(88,247,6),(145,239,6),(184,250,9),(203,278,13),(196,320,13),(168,376,12),(120,449,11),(78,508,9),(45,536,8)],
    [(50,508,4),(74,455,6),(110,402,6),(155,350,7),(198,312,8),(230,298,9),(248,314,12),(242,352,12),(229,388,12),(214,418,11)],
    [(214,418,7),(246,379,7),(290,326,8),(325,293,9),(345,284,10),(350,303,12),(339,352,12),(317,420,12),(299,466,12),(303,486,10),(322,474,8),(350,441,8),(378,416,7),(397,398,8),(398,384,9),(384,384,10),(369,406,12),(364,438,12),(378,457,10),(400,449,8),(426,420,7)],
    [(426,420,6),(470,366,7),(520,287,8),(544,243,9),(535,230,9),(510,250,10),(470,312,12),(437,386,15),(425,434,14),(436,461,11),(460,449,9),(496,409,8),(542,377,7),(595,365,7),(650,375,7),(710,404,7),(758,421,7),(800,427,7),(850,421,7),(918,396,7),(972,376,7),(1015,368,7)],
    [(800,425,6),(771,396,7),(763,374,7),(777,362,7),(793,367,7),(801,384,8)],
    [(801,384,8),(808,369,7),(824,364,7),(839,376,7),(831,398,7),(800,425,6)],
]
X0, Y0, K = -4, 218, 300 / 1026

def curva(p, n=8):
    q = [p[0], *p, p[-1]]
    r = []
    for i in range(1, len(q) - 2):
        a, b, c, d = q[i-1:i+3]
        for s in range(n):
            t = s / n
            r.append(tuple(.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3) for k in range(3)))
    return [*r, q[-2]]

def contorno(p):
    c = curva(p); e, d = [], []
    for i, (x, y, w) in enumerate(c):
        a, b = c[max(i-1, 0)], c[min(i+1, len(c)-1)]
        l = math.hypot(b[0]-a[0], b[1]-a[1]) or 1
        nx, ny = -(b[1]-a[1])/l*w/2, (b[0]-a[0])/l*w/2
        e.append((x+nx, y+ny)); d.append((x-nx, y-ny))
    f = lambda q: f"{(q[0]-X0)*K:.1f} {(q[1]-Y0)*K:.1f}"
    r0, r1 = c[0][2]/2*K, c[-1][2]/2*K
    return f"M{f(e[0])}L" + "L".join(map(f, e[1:])) + f"A{r1:.1f} {r1:.1f} 0 0 0 {f(d[-1])}L" + "L".join(map(f, d[-2::-1])) + f"A{r0:.1f} {r0:.1f} 0 0 0 {f(e[0])}Z"

d = "".join(map(contorno, TRACOS))
raiz = Path(__file__).resolve().parents[2]
(raiz / "src/components/logo-path.ts").write_text(f"/** Gerado por scripts/arte/logo.py. viewBox 0 0 300 96 */\nexport const logoPath = '{d}'\n", encoding="utf8", newline="\n")
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 96"><defs><linearGradient id="o" x2="1"><stop stop-color="#c98f3a"/><stop offset=".55" stop-color="#f5dfa0"/><stop offset="1" stop-color="#cf9a48"/></linearGradient></defs><path fill="url(#o)" d="{d}"/></svg>'
(raiz / "public/img/logo.svg").write_text(svg, encoding="utf8", newline="\n")
print(len(d))
