"""第一步：讀互動聖經經文（英 WEB、日 口語訳、韓 개역한글、中 和合本），斷詞，存成 /home/claude/bl/*.pkl
用法：python3 tok.py <互動聖經資料夾> <open-bibles 的 jpn-kougo.osis.xml> <輸出資料夾>
需要：pip install spacy(en_core_web_sm) fugashi unidic-lite kiwipiepy"""
import json, re, sys, pickle, collections, pathlib
SRC, KOUGO, OUT = sys.argv[1], sys.argv[2], pathlib.Path(sys.argv[3])
def zh_keys():                                            # 字義表裡的韓文名詞，避免被切成單字
    import zh; o = []
    for w in zh.load('ko'):
        if len(w) >= 2 and re.fullmatch('[가-힣]+', w) and not re.search('(다|히|이|로|게|니|면|와|께|서|지|고|나|는|한|던)$', w): o.append(w)
    return o
def load(l):
    o = {}
    for s in 'law hist poet proph nt'.split():
        for b, cs in json.load(open(f'{SRC}/bible.{l}.{s}.json')).items():
            for ci, c in enumerate(cs, 1):
                v0 = None
                for blk in c:
                    if blk[0] == 'd': continue            # 詩篇標題不算一節
                    v = None
                    for x in blk[1:]:
                        if isinstance(x, int): v = x or v0
                        elif v: o[(b, ci, v)] = (o.get((b, ci, v), '') + ' ' + x).strip()
                        v0 = v or v0
    return o
def clean(l, t):
    t = re.sub(r'\u200e', '', t)
    if l == 'en': t = re.sub(r'\s*\[[^\]]*\]', '', t)
    if l == 'ja': t = re.sub(r'(?<=[^\x00-\x7f]) +(?=[^\x00-\x7f])', '', t); t = re.sub('[〔〕]', '', t)
    if l == 'ko': t = re.sub(r'[\[\]]', '', t)
    return re.sub(r'\s+', ' ', t).strip()
B = {l: {k: clean(l, t) for k, t in load(l).items()} for l in ('en', 'ja', 'ko', 'zh')}
pickle.dump(B, open(OUT / 'text.pkl', 'wb'))
# ---- 日文官方振假名 ----
x = open(KOUGO, encoding='utf-8').read(); ruby = {}
x = re.sub(r'<title.*?</title>', '', x, flags=re.S); x = re.sub(r'<verse eID="[^"]*"/>', '', x)
for m in re.finditer(r'<verse [^>]*?osisID="([^"]+)"/?>(.*?)(?=<verse |<chapter |\Z)', x, re.S):
    s = re.sub(r'\s*\n\s*', '', m.group(2)); seg = []; p = 0
    for w in re.finditer(r'<w gloss="([^"]*)">([^<]*)</w>', s):
        seg.append((re.sub('<[^>]*>', '', s[p:w.start()]), None)); seg.append((w.group(2), w.group(1))); p = w.end()
    seg.append((re.sub('<[^>]*>', '', s[p:]), None)); ruby.setdefault(m.group(1), []).extend([q for q in seg if q[0]])
pickle.dump(ruby, open(OUT / 'ruby.pkl', 'wb'))
which = sys.argv[4:] or ['en', 'ja', 'ko']
if 'en' in which:
    import spacy
    nlp = spacy.load('en_core_web_sm', disable=['ner', 'parser']); ks = list(B['en'])
    T = {}
    for k, d in zip(ks, nlp.pipe((B['en'][k].replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"') for k in ks), batch_size=256, n_process=2)):
        T[k] = [(t.idx, t.text, t.lemma_, t.tag_) for t in d]
    pickle.dump(T, open(OUT / 'en.pkl', 'wb'))
if 'ja' in which:
    import fugashi; tg = fugashi.Tagger()
    # 聖經用語：自動斷詞會切錯的字，先整塊取出。格式：表面字 [原形/讀音 [活用]]
    CP = {}
    for w in '''歴代志/れきだいし 御使/みつかい 取税人/しゅぜいにん 裁判官/さいばんかん 書記官/しょきかん 香柏/こうはく 仮庵/かりいお 亜麻布/あまぬの 十字架/じゅうじか 酬恩祭/しゅうおんさい 素祭/そさい 灌祭/かんさい 燔祭/はんさい 揺祭/ようさい 挙祭/きょさい 罪祭/ざいさい 愆祭/けんさい 精金/せいきん 熱心党/ねっしんとう 五旬節/ごじゅんせつ 不作法/ぶさほう 諸教会/しょきょうかい 貫の木/かんのき 大能/たいのう パン種/ぱんだね 値積り/ねづもり 梁材/はりざい らくだ とりで ういご はしため みわざ みこころ みことば さんび いくさびと 目しい/めしい 目しい/めしい 耳しい/みみしい 足なえ/あしなえ 罪びと/つみびと 旅びと/たびびと かいせん あげばり 懲しめ/こらしめ 四すみ/よすみ すみずみ ぬきみ ほむべき/ほむべき しきみ しえたげ じゅごん 会見/かいけん'''.split():
        a = w.split('/'); CP[a[0]] = (a[0], a[-1], '名詞', '')
    for w, b, r in (('くすしき', 'くすしい', ''), ('くすしく', 'くすしい', ''), ('くすしい', 'くすしい', ''), ('さとき', 'さとい', ''), ('あがなわ', 'あがなう', ''), ('あがない', 'あがなう', ''), ('あがなう', 'あがなう', ''), ('あがなっ', 'あがなう', ''), ('あがなえ', 'あがなう', ''), ('みそなわし', 'みそなわす', ''), ('みそなわせ', 'みそなわす', ''), ('みそなわす', 'みそなわす', ''), ('みそなわさ', 'みそなわす', ''), ('はえ出', 'はえ出る', 'はえで')): CP[w] = (b, r or w, '動詞', '')
    CR = re.compile('|'.join(sorted(map(re.escape, CP), key=len, reverse=True)) + r'|(?<=[ァ-ヶー])びと|(?:^|(?<=[、。「『]))だから')
    def jt(k, t):
        q = ruby.get('%s.%d.%d' % (O2[k[0]], k[1], k[2])); cut = {}
        if q and re.sub(r'\s', '', ''.join(a for a, _ in q)) == t:                 # 官方讀「しゅ」的「主」
            p = 0
            for a, r in q:
                if a == '主' and r == 'しゅ': cut[p] = ('主', '主', 'しゅ', '名詞')
                p += len(a)
        for m in CR.finditer(t):
            g = m.group(); c = CP.get(g, (g, g, '接尾辞' if g == 'びと' else '接続詞', '')); cut[m.start()] = (g, c[0], c[1], c[2])
        o = []; p = 0
        def run(x): o.extend((w.surface, w.feature.pos1, w.feature.pos2, w.feature.cType, w.feature.cForm, w.feature.lemma or w.surface, w.feature.lForm, w.feature.kana, w.feature.orthBase) for w in tg(x))
        for a in sorted(cut):
            if a < p: continue
            if a > p: run(t[p:a])
            g, b, r, ps = cut[a]; o.append((g, ps, 'サ変可能' if g == 'さんび' else '聖経', '*', '連用形', b, b if ps == '動詞' else r, r, b)); p = a + len(g)
        if p < len(t): run(t[p:])
        return o
    BK = []
    for k in B['zh']:
        if k[0] not in BK: BK.append(k[0])
    O2 = dict(zip(BK, 'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()))
    T = {k: jt(k, t) for k, t in B['ja'].items()}
    T0 = {k: [(w.surface, w.feature.pos1, w.feature.pos2, w.feature.cType, w.feature.cForm, w.feature.lemma or w.surface, w.feature.lForm, w.feature.kana, w.feature.orthBase) for w in tg(t)] for k, t in list(B['ja'].items())[:0]}
    pickle.dump(T, open(OUT / 'ja.pkl', 'wb'))
if 'ko' in which:
    from kiwipiepy import Kiwi; kw = Kiwi(num_workers=2); ks = list(B['ko'])
    zz = lambda t: re.sub('([가-힣])찌(?!기)', lambda m: m.group(1) + ('지' if (ord(m.group(1)) - 44032) % 28 == 8 and m.group(1) != '일' else '찌'), t)   # 舊拼法「할찌」＝「할지」
    for w in ['여짜오', '여짜와']: kw.add_user_word(w, 'VV', 3.0)
    nm = OUT / 'konames.txt'                                 # 人名地名（由 names.py 產生後再跑一次）
    if nm.exists():
        for w in nm.read_text(encoding='utf-8').split(): kw.add_user_word(w, 'NNP', 2.0)
    for w in ['여호와', '하나님', '가라사대', '이스라엘', '예수', '그리스도']: kw.add_user_word(w, 'NNP' if w != '가라사대' else 'MAG')
    G = zh_keys()
    one = lambda w: any(len(x) and x[0].form == w for x in [kw.tokenize(w + '을 보니')])
    G = [w for w in G if not one(w)]; print('補進韓文名詞', len(G))
    for w in G: kw.add_user_word(w, 'NNG', 0.0)
    T = {k: [(t.start, t.len, t.form, t.tag, t.lemma) for t in r] for k, r in zip(ks, kw.tokenize([zz(B['ko'][k]) for k in ks]))}
    pickle.dump(T, open(OUT / 'ko.pkl', 'wb'))
