"""第二步：把斷詞結果整理成「可以點的一塊」，每塊由幾個部分組成。
每個部分 = (表面字, 讀音, 字典鍵, 原形顯示, 類別標記)。類別：w 實詞、n 人名地名、g 文法小字、p 標點"""
import pickle, re, sys, collections
D = '/home/claude/bl/'
B = pickle.load(open(D + 'text.pkl', 'rb')); RB = pickle.load(open(D + 'ruby.pkl', 'rb'))
OS = 'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()
BK = []
for k in B['zh']:
    if k[0] not in BK: BK.append(k[0])
O2 = dict(zip(BK, OS))
hira = lambda s: ''.join(chr(ord(c) - 96) if 'ァ' <= c <= 'ヶ' else c for c in s or '')
KJ = re.compile('[\u3005\u4e00-\u9fff]')
# ---------- 英文 ----------
def en(T):
    low = collections.Counter(t[1].lower() for v in T.values() for t in v if not t[1][:1].isupper())
    IR = {"n't": 'not', "'s": "'s", "'ll": 'will', "'re": 'be', "'ve": 'have', "'m": 'be', "'d": 'would', 'ca': 'can', 'wo': 'will'}
    PR = {'me': 'I', 'us': 'we', 'him': 'he', 'them': 'they', 'myself': 'myself', 'an': 'a'}
    out = {}
    for k, v in T.items():
        t0 = B['en'][k]; ch = []; pe = -1
        for i, (a, s, lm, tag) in enumerate(v):
            if not s.strip(): continue
            if s.lower() == 'will' and i and v[i - 1][3] in ('PRP$', 'DT', 'POS'): tag = 'NN'
            if s.lower() == 'still' and i + 1 < len(v) and v[i + 1][3].startswith('NN'): tag = 'JJ'
            s = t0[a:a + len(s)]; n = s.replace('’', "'").replace('‘', "'"); w = re.search('[A-Za-z0-9]', s)
            if not w and s not in ('’s',): part = (s, '', None, '', 'p')
            else:
                l = n.lower()
                if n == 'LORD' or n == 'GOD': key = 'LORD'; kd = 'n'
                elif tag.startswith('NNP') and n[0].isupper() and low[l] <= 2 and l not in IR: key = n; kd = 'n'
                else:
                    key = IR.get(l) or PR.get(l) or (lm.lower() if not tag.startswith('NNP') else l); kd = 'w'
                    if tag == 'POS': key = "'s"
                    if key == 'i': key = 'I'
                    if tag == 'PRP$' or l in ('his', 'her', 'my', 'your', 'their', 'our', 'its', 'mine', 'yours', 'theirs', 'ours', 'hers', 'whose'): key = l
                    if l == 'her' and tag == 'PRP': key = 'she'
                    if l in ('these', 'those'): key = l
                part = (s, tag, key, '', kd)
            glue = a == pe and ch and not (ch[-1][-1][0] in '—' or s[0] == '—')
            if a == pe and s[0] == '—' and ch: glue = True
            if glue: ch[-1].append(part)
            else: ch.append([part])
            pe = a + len(s)
        out[k] = ch
    return out
# ---------- 日文 ----------
PT = {'が': '格助詞', 'を': '格助詞', 'に': '格助詞', 'の': '格助詞', 'と': '格助詞', 'へ': '格助詞', 'から': '格助詞', 'より': '格助詞', 'は': '係助詞', 'も': '係助詞', 'まで': '副助詞', 'や': '副助詞', 'よ': '終助詞'}
RUN = re.compile('[ァ-ヶー]+')
def ja(T):
    out = {}
    for k, v in T.items():
        t0 = B['ja'][k]; rd = {}; q = RB.get('%s.%d.%d' % (O2[k[0]], k[1], k[2])); st = lambda t: re.sub(r'[〔〕\s]', '', t)
        if q and st(''.join(a for a, _ in q)) == st(t0):
            p = 0
            for a, r in q:
                if r is None: p += len(re.sub(r'[〔〕\s]', '', a))
                else: rd[p] = (p + len(a), hira(r)); p += len(a)
        toks = []; p = 0                                           # 合併連續片假名
        for t in v:
            a = p; p += len(t[0])
            if RUN.fullmatch(t[0]) and toks and RUN.fullmatch(toks[-1][1][0]) and toks[-1][0] + len(toks[-1][1][0]) == a:
                o = toks[-1]; s = o[1][0] + t[0]; toks[-1] = (o[0], (s, '名詞', '固有名詞', '*', '*', s, s, s, s)); continue
            toks.append((a, t))
        ch = []; pv = None
        for a, t in toks:
            s, p1, p2, ct, cf, lm, lf, kn, ob = t
            if p1 == '空白': continue
            b = a + len(s); yomi = ''; off = False
            if KJ.search(s):
                i = a; y = ''; ok = True
                while i < b:
                    if i in rd and rd[i][0] <= b: y += rd[i][1]; i = rd[i][0]; off = True
                    elif KJ.match(s[i - a]): ok = False; break
                    else: y += hira(s[i - a]); i += 1
                yomi = y if ok else hira(kn); g = hira(kn)
                if ok and y != g and off: off = 'x'                 # 官方讀音與自動判斷不同，朗讀時改送假名
            base = lm.split('-')[0]
            if s == 'がた': p1 = '接尾辞'
            if pv and pv[5].endswith('聖経') and s in PT and p1 in ('助詞', '接続詞', '助動詞'): p1, p2 = '助詞', PT[s]; lm = s
            if p1 in ('補助記号', '記号'): part = (s, '', None, '', 'p'); att = s in '、。」』）！？…―・'
            else:
                kd = 'g' if p1 in ('助詞', '助動詞') else 'n' if RUN.fullmatch(s) else 'w'
                rr = hira(lf)
                if kd == 'w' and p1 == '名詞' and yomi and KJ.search(s): rr = yomi
                if kd == 'g': key = (hira(lm.split('-')[0]) if not KJ.search(lm) else lm) + ':' + ({'格助詞': 'k', '係助詞': 'h', '接続助詞': 's', '副助詞': 'f', '準体助詞': 'j', '終助詞': 'e'}.get(p2, 'x'))
                elif kd == 'n': key = s
                else: key = base + '/' + rr
                if s == 'がた' and p1 == '接尾辞': key = 'がた/がた'
                part = (s, yomi, key, ob, kd, p1 + p2, cf, 'x' if off == 'x' else '')
                sub = p2 == '非自立可能' and p1 in ('動詞', '形容詞')
                att = kd == 'g' or p1 == '接尾辞' or (pv and pv[5].startswith('接頭辞')) or (sub and pv and (pv[0] in ('て', 'で') or (base == '為る' and 'サ変' in pv[5]) or (pv[4] == 'g' and pv[0] in ('で', 'では') ) or (base in ('為る', '為さる', '下さる', '成る', '来る', '始める', '続ける', '合う') and pv[5].startswith('動詞') and pv[6].startswith('連用形')) or (base in ('有る', '無い') and pv[0] in ('で', 'は', 'も') and pv[4] == 'g' and len(ch[-1]) > 1 and any(z[0] == 'で' for z in ch[-1][-2:])))) or (pv and pv[0] == '・')
            if att and ch and not (ch[-1][-1][4] == 'p' and ch[-1][-1][0] in '、。」』' and part[4] != 'p'): ch[-1].append(part)
            elif ch and all(z[4] == 'p' for z in ch[-1]) and ch[-1][-1][0] in '「『（―…': ch[-1].append(part)
            else: ch.append([part])
            pv = part if len(part) > 5 else (s, '', '', '', 'p', '', '', '')
        out[k] = ch
    return out
# ---------- 韓文 ----------
J2 = {**{chr(0x11A8 + i): c for i, c in enumerate('ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ')}}
nj = lambda s: ''.join(J2.get(c, c) for c in s)
def ko(T):
    out = {}
    for k, v in T.items():
        t0 = B['ko'][k]; ch = []
        for m in re.finditer(r'\S+', t0):
            ps = []; 
            for (a, n, f, tag, lm) in v:
                if not (m.start() <= a < m.end()): continue
                f = nj(f); tag = tag.split('-')[0]
                if tag[0] == 'S' and tag not in ('SN', 'SL', 'SH'): ps.append((f, '', None, '', 'p')); continue
                if tag in ('XSV', 'XSA') and ps and ps[-1][4] == 'w': o = ps[-1]; ps[-1] = (o[0] + f, o[1], o[2], o[2] + f + '다', 'w', o[5] + '+' + tag); continue
                if tag[0] in 'JE' or tag in ('XSV', 'XSA', 'XSN', 'VCP', 'VCN', 'XPN') or tag == 'VX': ps.append((f, '', (nj(lm) if tag in ('VX', 'VCN', 'VCP') else f) + ':' + tag, nj(lm) if tag[0] == 'V' else '', 'g', tag)); continue
                if f == '시' and ps and ps[-1][2] == '옵:EP': ps.append((f, '', '시:EP', '', 'g', 'EP')); continue
                key = nj(lm) if tag[0] == 'V' else f
                if f == '만' and tag == 'NNB': key = '만하다'
                ps.append((f, '', key, key, 'n' if tag == 'NNP' else 'w', tag))
            ch.append((m.group(), ps))
        out[k] = ch
    return out
if __name__ == '__main__':
    for l, f in (('en', en), ('ja', ja), ('ko', ko)):
        if len(sys.argv) > 1 and l not in sys.argv[1:]: continue
        U = f(pickle.load(open(D + l + '.pkl', 'rb'))); pickle.dump(U, open(D + l + '-u.pkl', 'wb'))
        c = collections.Counter(); sf = collections.defaultdict(collections.Counter)
        for v in U.values():
            for x in v:
                for p in (x[1] if l == 'ko' else x):
                    if p[2]: c[(p[4], p[2])] += 1; sf[(p[4], p[2])][p[0]] += 1
        for kd in 'wng':
            w = [(k[1], n) for k, n in c.most_common() if k[0] == kd]; tot = sum(n for _, n in w); s = 0; o = []
            for i, (_, n) in enumerate(w, 1):
                s += n
                if i in (300, 1000, 1500, 2000, 2500, 3000, 4000): o.append((i, round(s / tot, 3)))
            print(l, kd, len(w), tot, o)
            open(D + f'list-{l}-{kd}.txt', 'w').write('\n'.join('%s\t%d\t%s' % (k, n, sf[(kd, k)].most_common(1)[0][0]) for k, n in w))
        for r in [('John', 3, 16), ('Psalms', 23, 1), ('Genesis', 1, 2)]: print(r, [''.join(p[0] for p in x) if l != 'ko' else x[0] + '=' + '+'.join(p[0] for p in x[1]) for x in U[r]])
