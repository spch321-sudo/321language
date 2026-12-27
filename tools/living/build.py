"""第三步：產生 bible/（中文經文）與 bible/en、ja、ko（英日韓經文、字典）。先跑 tok.py、units.py、names.py
用法：python3 build.py <ECDICT 的 ecdict.csv> [krdict 資料夾]"""
import csv, sys, re, json, pickle, collections, pathlib, unicodedata, glob, opencc, cmudict
import zh, kogram
csv.field_size_limit(10 ** 9)
D = '/home/claude/bl/'; OUT = pathlib.Path(__file__).resolve().parent.parent.parent / 'bible'; OUT.mkdir(exist_ok=True)
cc = opencc.OpenCC('tw2sp'); s2t = opencc.OpenCC('s2twp')
B = pickle.load(open(D + 'text.pkl', 'rb')); NM = pickle.load(open(D + 'zhnames.pkl', 'rb'))
OS = 'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()
BK = []
for k in B['zh']:
    if k[0] not in BK: BK.append(k[0])
O2 = dict(zip(BK, OS)); NC = {b: max(k[1] for k in B['zh'] if k[0] == b) for b in BK}
def b36(n):
    s = ''
    while True:
        n, r = divmod(n, 36); s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if not n: return s
def dump(p, o): p.parent.mkdir(exist_ok=True); p.write_text(json.dumps(o, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
def simp(z):
    s = cc.convert(z)
    for a, b in [('文本', '文字'), ('信道', '通道')]: s = s.replace(a, b)
    return s
# ---------- 中文 ----------
def verses(l, b, c): return sorted(k[2] for k in B[l] if k[0] == b and k[1] == c)
VI = collections.defaultdict(set)
for l in B:
    for k in B[l]: VI[(l, k[0], k[1])].add(k[2])
ALLV = {(b, c): sorted(set().union(*(VI[(l, b, c)] for l in ('zh', 'en', 'ja', 'ko')))) for b in BK for c in range(1, NC[b] + 1)}
for b in BK:
    dump(OUT / 'zh' / (O2[b] + '.json'), [[[v, re.sub(r'\s+', '', B['zh'].get((b, c, v), ''))] + ([] if simp(B['zh'].get((b, c, v), '')) == B['zh'].get((b, c, v), '') else [re.sub(r'\s+', '', simp(B['zh'].get((b, c, v), '')))]) for v in ALLV[(b, c)] if (b, c, v) in B['zh']] for c in range(1, NC[b] + 1)])
# ---------- 英文 ----------
AR = dict(AA='ɑ', AE='æ', AH='ʌ', AO='ɔ', AW='aʊ', AY='aɪ', EH='ɛ', ER='ɝ', EY='e', IH='ɪ', IY='i', OW='o', OY='ɔɪ', UH='ʊ', UW='u', B='b', CH='tʃ', D='d', DH='ð', F='f', G='g', HH='h', JH='dʒ', K='k', L='l', M='m', N='n', NG='ŋ', P='p', R='r', S='s', SH='ʃ', T='t', TH='θ', V='v', W='w', Y='j', Z='z', ZH='ʒ')
CM = cmudict.dict(); ON = {'PR', 'BR', 'TR', 'DR', 'KR', 'GR', 'FR', 'THR', 'SHR', 'PL', 'BL', 'KL', 'GL', 'FL', 'SL', 'SP', 'ST', 'SK', 'SM', 'SN', 'SW', 'TW', 'KW', 'DW', 'HHW', 'STR', 'SPR', 'SKR', 'SPL', 'SKW', 'PY', 'BY', 'KY', 'FY', 'MY', 'VY', 'HHY', 'THW', 'GW'}
def pron(w):
    w = w.lower().replace('’', "'"); p = CM.get(w) or CM.get(w.strip("'"))
    if not p: return ''
    p = p[0]; vi = [i for i, x in enumerate(p) if x[-1].isdigit()]; mk = {}
    if len(vi) > 1:
        for n, i in enumerate(vi):
            if p[i][-1] in '12':
                j = i; lo = vi[n - 1] + 1 if n else 0
                while j > lo and (p[j - 1] not in ('NG',) and (j == i or ''.join(p[j - 1:i]) in ON)): j -= 1
                if n == 0: j = 0
                mk[j] = 'ˈ' if p[i][-1] == '1' else 'ˌ'
    return ''.join(mk.get(i, '') + ('ə' if x == 'AH0' else 'ɚ' if x == 'ER0' else AR[x.rstrip('012')]) for i, x in enumerate(p))
ENT = {'VBD': '動詞過去式', 'VBZ': '動詞，主詞是他、她、它', 'VBG': '動詞 -ing 形：正在做', 'VBN': '動詞過去分詞：做完了或被…', 'VB': '動詞原形', 'VBP': '動詞', 'NN': '名詞', 'NNS': '名詞複數', 'JJ': '形容詞', 'JJR': '形容詞比較級：更…', 'JJS': '形容詞最高級：最…', 'RB': '副詞', 'RBR': '副詞比較級', 'RBS': '副詞最高級', 'IN': '介系詞或連接詞', 'CC': '連接詞', 'DT': '限定詞', 'PDT': '限定詞', 'PRP': '代名詞', 'PRP$': '所有格代名詞', 'WP': '疑問詞或關係詞', 'WDT': '疑問詞或關係詞', 'WRB': '疑問詞或關係詞', 'WP$': '關係詞所有格', 'MD': '助動詞', 'CD': '數字', 'POS': '所有格', 'EX': '表示「有」', 'TO': '', 'UH': '感嘆詞', 'NNP': '專有名詞', 'NNPS': '專有名詞', 'RP': '和動詞合用的小字', 'FW': '外來語'}
def ecd(need):
    E = {}
    for r in csv.DictReader(open(sys.argv[1], encoding='utf-8')):
        w = r['word']; l = w.lower()
        if l in need and (l not in E or w == l):
            for ln in r['translation'].replace('\\n', '\n').split('\n'):
                if ln.startswith('['): continue
                m = re.match(r'\s*([a-z]+\.)?\s*(.*)', ln); t = re.sub(r'[（(\[<][^）)\]>]*[）)\]>]', '', m.group(2))
                p = [x.strip() for x in re.split('[,，;；、]', t) if re.search('[\u4e00-\u9fff]', x) and not re.search('[A-Za-z]|分詞|过去|复数', x)]
                p = [x for x in p if len(x) <= 8]
                if p: E[l] = s2t.convert('、'.join(p[:2])); break
    return E
# ---------- 日韓英文備援字義 ----------
def krd():
    K = {}
    if len(sys.argv) < 3: return K
    for f in glob.glob(sys.argv[2] + '/*.xml'):
        for e in open(f, encoding='utf-8').read().split('<LexicalEntry')[1:]:
            w = re.search(r'writtenForm" val="([^"]+)"', e); q = re.search(r'val="영어" />\s*<feat att="lemma" val="([^"]+)"', e)
            if w and q and w.group(1) not in K: K[w.group(1)] = q.group(1).split(';')[0].strip()
    return K
def jmd():
    import sqlite3, lzma, tempfile, tarfile
    t = pathlib.Path(D) / 'jamdict.db'
    if not t.exists(): return {}
    c = sqlite3.connect(t); K = {}; S = {}; g1 = {}
    for sid, x in c.execute('select sid, text from SenseGloss order by rowid'): g1.setdefault(sid, x)
    for i, q in c.execute('select ID, idseq from Sense order by ID'):
        if i in g1: S.setdefault(q, g1[i])
    for tb in ('Kanji', 'Kana'):
        for q, w in c.execute(f'select idseq, text from {tb} order by ID'):
            if q in S: K.setdefault(w, S[q])
    return K
JAT = {'連用形': '連接用的形', '未然形': '否定、使役用的形', '終止形': '原形', '連体形': '修飾名詞的形', '仮定形': '假設用的形', '命令形': '命令的形', '意志推量形': '「要…、…吧」的形', '已然形': '假設用的形'}
def run(l):
    U = pickle.load(open(D + l + '-u.pkl', 'rb')); G = zh.load(l); M = {}; ml = []; L = {}; ll = []; T = {'': 0}; tl = ['']; cnt = collections.Counter(); FB = {}
    if l == 'en':
        LM = dict(x.split() for x in (pathlib.Path(__file__).parent / 'lem-en.txt').read_text().replace('\n', '|').split('|') if x)
        FB = ecd({p[2].lower() for v in U.values() for x in v for p in x if p[2] and p[4] == 'w'}); KR = {}
    KR = krd() if l == 'ko' else jmd() if l == 'ja' else {}; GG = {}
    if l != 'en':
        for x in (pathlib.Path(__file__).parent / f'gram-{l}.txt').read_text(encoding='utf-8').replace('\n', '|').split('|'):
            if ' ' in x: a, z = x.split(' ', 1); GG[a] = z
    def lem(p):
        kd = p[4]; key = p[2]; disp = p[3]; z = ''; e = ''
        if l == 'en':
            if kd == 'w': key = LM.get(key, key)
            disp = key; q = key + ':' + (p[1] or ' ')[0]
            if kd == 'w' and q in G: key = q
            z = G.get(key) or (NM['en'].get(key, '') if kd == 'n' else FB.get(key, ''))
        elif l == 'ja':
            if kd == 'g': z = GG.get(key, '語尾'); disp = p[3] or p[0]
            else:
                disp = p[3] or key.split('/')[0]; z = G.get(key) or G.get(key.split('/')[0]) or G.get(disp) or NM['ja'].get(key, '')
                e = '' if z else (KR.get(key.split('/')[0]) or KR.get(disp) or '')
        else:
            if kd == 'g': f, t = key.rsplit(':', 1); z = kogram.g(f, t, GG); disp = p[3] or f
            else:
                z = G.get(key) or G.get(p[3] or '-') or NM['ko'].get(key, '')
                if not z and kd == 'n':                       # 人名後面黏著助詞
                    for q in ('에게', '에서', '으로', '이여', '왕', '와', '과', '의', '은', '는', '이', '가', '을', '를', '도', '에', '라', '아', '야', '요', '로', '인', '들'):
                        r = key[:-len(q)]
                        if key.endswith(q) and len(r) > 1 and (G.get(r) or NM['ko'].get(r)): z = G.get(r) or NM['ko'][r]; break
                if not z and kd == 'w' and key in NM['ko']: z = NM['ko'][key]
                e = '' if z else KR.get(key, ''); disp = p[3] or key
        k = (kd, key)
        if k not in L: L[k] = len(ll); ll.append([disp, z, '', e, 0, {'w': 0, 'n': 1, 'g': 2}[kd]] + ([key.split('/')[1]] if l == 'ja' and '/' in key else []))
        ll[L[k]][4] += 1
        return L[k]
    def tag(p):
        if l == 'en': t = ENT.get(p[1], '')
        elif l == 'ja':
            if len(p) < 7 or p[4] == 'g': t = ''
            else:
                a = re.match('動詞|名詞|形容詞|副詞|代名詞|連体詞|接続詞|感動詞|形状詞|接頭辞|接尾辞', p[5]); a = a.group() if a else ''
                a = {'連体詞': '修飾名詞的字', '接続詞': '連接詞', '感動詞': '感嘆詞', '形状詞': '形容動詞（な形容詞）', '接頭辞': '接在前面的字', '接尾辞': '接在後面的字'}.get(a, a)
                f = JAT.get((p[6] or '').split('-')[0], ''); t = a + ('，' + f if f and a in ('動詞', '形容詞') and not p[5].endswith('聖経') else '')
        else:
            if p[4] == 'g': t = ''
            else: t = {'NNG': '名詞', 'NNP': '專有名詞', 'NNB': '附屬名詞', 'NR': '數詞', 'NP': '代名詞', 'VV': '動詞', 'VA': '形容詞', 'MM': '冠形詞（修飾名詞）', 'MAG': '副詞', 'MAJ': '連接詞', 'IC': '感嘆詞', 'XR': '詞根', 'SN': '數字'}.get(p[5].split('+')[0], ''); t = '動詞' if '+XSV' in p[5] else '形容詞' if '+XSA' in p[5] else t
        if t not in T: T[t] = len(tl); tl.append(t)
        return T[t]
    def mid(p):
        s = p[0]
        if p[2] is None: k = (s,); e = [s]
        else:
            rd = p[1] if l == 'ja' else ('' if p[1] == 'POS' or s.lower().replace('’', "'") in ("n't", "'ll", "'s", "'re", "'ve", "'m", "'d") else pron(s)) if l == 'en' else ''
            fl = 1 if l == 'ja' and len(p) > 7 and p[7] else 0; e = [s, rd, lem(p), tag(p)] + ([1] if fl else []); k = tuple(e)
        if k not in M: M[k] = len(ml); ml.append(e)
        cnt[M[k]] += 1
        return M[k]
    raw = {}
    for k, v in U.items():
        if (k[0], k[1]) not in ALLV: continue
        if l == 'ko':
            raw[k] = [(x[0], [mid(p) for p in x[1]]) for x in v]
            for x in v:
                for p in x[1]:
                    if '+XS' in p[-1]: ll[L[(p[4], p[2])]].append(p[3]) if len(ll[L[(p[4], p[2])]]) < 7 else None
        else: raw[k] = [[mid(p) for p in x] for x in v]
    CT = {}
    if l == 'en':                                              # 縮寫與所有格的整體讀音
        for v in U.values():
            for x in v:
                t = ''.join(p[0] for p in x if p[4] != 'p'); 
                if '’' not in t or len([p for p in x if p[4] != 'p']) < 2: continue
                r = pron(t)
                if not r and re.search('’s?$', t):
                    r = pron(re.sub('’s?$', '', t))
                    if r and t.endswith('s') and not t.endswith('s’'): r += 'ɪz' if r[-1] in 'szʃʒ' else 's' if r[-1] in 'ptkfθ' else 'z'
                if r: CT[t] = r
    od = {o: i for i, (o, _) in enumerate(cnt.most_common())}; m2 = [None] * len(ml)
    for o, i in od.items(): m2[i] = ml[o]
    for e in ll:
        e[2] = simp(e[1]) if simp(e[1]) != e[1] else ''
    for b in BK:
        C = []
        for c in range(1, NC[b] + 1):
            C.append([[v, '~'.join((x[0] + ':' if l == 'ko' else '') + '.'.join(b36(od[i]) for i in (x[1] if l == 'ko' else x)) for x in raw[(b, c, v)])] for v in ALLV[(b, c)] if raw.get((b, c, v))])
        dump(OUT / l / (O2[b] + '.json'), C)
    dump(OUT / l / 'lex.json', {'m': m2, 'l': ll, 't': tl, 'ts': [simp(x) for x in tl], **({'c': CT} if CT else {})})
    w = sum(e[4] for e in ll if e[5] == 0); wz = sum(e[4] for e in ll if e[5] == 0 and e[1]); n = sum(e[4] for e in ll if e[5] == 1); nz = sum(e[4] for e in ll if e[5] == 1 and e[1])
    print(l, 'm', len(m2), 'l', len(ll), '一般字', round(wz / w, 4), '人名地名', round(nz / n, 4), (OUT / l / 'lex.json').stat().st_size)
for l in ('en', 'ja', 'ko'): run(l)
