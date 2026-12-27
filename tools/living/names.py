"""人名地名：用和合本逐節對照，自動找出中文譯名（共現＋譯音相似）。輸出 zhnames.pkl 與檢查表"""
import pickle, re, collections, math
D = '/home/claude/bl/'; B = pickle.load(open(D + 'text.pkl', 'rb'))
Z = {k: re.sub('〔[^〕]*〕|（[^）]*）', '', t) for k, t in B['zh'].items()}; keys = list(Z); ki = {k: i for i, k in enumerate(keys)}
sub = []; df = collections.Counter()
for k in keys:
    s = set()
    for r in re.findall('[\u4e00-\u9fff]+', Z[k]):
        for n in range(1, 8):
            for j in range(len(r) - n + 1): s.add(r[j:j + n])
    sub.append(s); df.update(s)
def units(l, w):
    if l == 'ko': 
        o = []
        for c in w:
            a = ord(c) - 44032; o += [chr(0x1100 + a // 588), chr(0x1161 + a % 588 // 28)] + ([chr(0x11a7 + a % 28)] if a % 28 else [])
        return o
    if l == 'en':
        w = re.sub('[^a-z]', '', w.lower()); w = w.replace('ph', 'f').replace('ch', 'k').replace('ck', 'k').replace('sh', 'S').replace('th', 'T'); w = re.sub(r'(.)\1', r'\1', w); return re.findall('[^aeiou]?[aeiou]+|[^aeiou]', w)
    return list(w.replace('ー', ''))
import zh, json, pathlib
GL = {l: zh.load(l) for l in ('en', 'ja', 'ko')}; ST = {}
KN = set()                                          # 原文字典裡已有的中文譯名
for f in ('he', 'el'):
    for e in json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'orig' / f'lex-{f}.json')).values():
        for x in re.split('[、，]', re.sub('（[^）]*）', '', e[1] or '')):
            if 1 < len(x) < 8: KN.add(x)
out = {}
for l in ('en', 'ja', 'ko'):
    U = pickle.load(open(D + l + '-u.pkl', 'rb')); occ = collections.defaultdict(set); c = collections.Counter()
    for k, v in U.items():
        if k in ki:
            for x in v:
                for p in (x[1] if l == 'ko' else x):
                    if p[4] == 'n': occ[p[2]].add(ki[k]); c[p[2]] += 1
    cand = {}
    for w, s in occ.items():
        n = collections.Counter()
        for i in list(s)[:400]: n.update(sub[i])
        m = min(len(s), 400); cand[w] = [(2 * q / (m + df[g] * m / len(s)), g) for g, q in n.items() if q >= max(1, .45 * m) and len(g) > 1]
    # 用有把握的配對學「音 → 字」
    A = collections.Counter(); a1 = collections.Counter(); a2 = collections.Counter(); N = 0
    for w, cs in cand.items():
        if len(occ[w]) < 3 or not cs: continue
        cs.sort(key=lambda x: (-round(x[0], 2), -len(x[1]))); d, g = cs[0]
        if d < .85 or len(g) > 5: continue
        u = units(l, w); 
        for i, h in enumerate(g):
            for j, q in enumerate(u):
                if abs((i + .5) / len(g) - (j + .5) / len(u)) < .3: A[(h, q)] += 1; a1[h] += 1; a2[q] += 1; N += 1
    def tr(w, g, l=l, A=A, a1=a1, a2=a2, N=N):                                  # 每個中文字和譯音相不相配，配不上就扣分
        u = units(l, w); t = 0
        for i, h in enumerate(g):
            b = -1.6
            for j, q in enumerate(u):
                if abs((i + .5) / len(g) - (j + .5) / len(u)) < .34 and A[(h, q)]: b = max(b, math.log(A[(h, q)] * N / a1[h] / a2[q]) * min(1, A[(h, q)] / 2))
            t += min(b, 2.2) - .75
        return t
    ST[l] = (cand, occ, c, tr)
for pas in (0, 1):
    new = {}
    for l, (cand, occ, c, tr) in ST.items():
        R = {}; IN = {}
        oth = set(g for m, r in out.items() if m != l for g in r.values())
        for w, cs in cand.items():
            if w in GL[l] or len(w) < 2: continue
            L = {'en': len(re.sub('[aeiou]+', 'a', re.sub('[^a-z]', '', w.lower()))) / 1.9, 'ja': len(w.replace('ー', '')), 'ko': len(w)}[l]
            n = len(occ[w]); top = max((d for d, g in cs), default=0); F = lambda g: any(x in g for x in ('他們', '你們', '我們', '耶和華', '兒子', '的', '時候', '所以')) and g not in KN or ((g[0] in '是子到在和兒王名叫向與並又將把於從給對被人' or '人' in g[1:-1] or g[-1] in '和是的在') and g not in KN)
            kn = [(d, len(g), g) for d, g in cs if (g in KN or (g[-1:] == '人' and g[:-1] in KN)) and d >= .3 and not F(g) and tr(w, g) > -1.2]
            def sc(d, g): return min(n, 3) * .8 * d + tr(w, g) + (2 if g in KN else 0) + (1.2 if g in oth else 0) - .6 * max(0, abs(len(g) - L) - .6)
            if n >= 3 and kn and max(kn)[0] >= .45: m = max(kn)[0]; R[w] = max((x for x in kn if x[0] >= m - .06), key=lambda x: x[1])[2]; continue
            if n >= 3 and top >= .7:
                q = max(((len(g), d, g) for d, g in cs if d >= top - .05 and not F(g) and len(g) < 7), default=None)
                if q and tr(w, q[2]) > -2: R[w] = q[2]; continue
            q = max(((sc(d, g), d, g) for d, g in cs if len(g) < 7 and not F(g)), default=None)
            if q:
                IN[w] = (n, round(q[0], 1), round(q[1], 2), q[2])
                if q[0] > 3.2 and q[1] >= .3 and tr(w, q[2]) > 0: R[w] = q[2]
        new[l] = R
        if pas:
            print(l, len(R), '/', len(cand), '涵蓋', round(sum(c[w] for w in R) / sum(c[w] for w in c if w not in GL[l]), 3))
            import random; random.seed(1); print(' '.join(w + '=' + R[w] for w in random.sample(sorted(R), 200)))
            0 and print('無', ' '.join(f'{w}:{n}:{IN.get(w, ("", "", "", ""))[3]}' for w, n in c.most_common() if w not in R and w not in GL[l])[:2600])
    out = new
pickle.dump(out, open(D + 'zhnames.pkl', 'wb'))
