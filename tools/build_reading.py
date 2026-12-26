"""產生 reading.js（日文、韓文讀音）。改過 pack-ja.js 或 pack-ko.js 後執行：python3 tools/build_reading.py
需要：node；pip install cutlet unidic-lite"""
import json, subprocess, pathlib, re, cutlet
R = pathlib.Path(__file__).resolve().parent.parent
JS = r'''const fs=require("fs");const S=new Function("var SPECS=[];"+fs.readFileSync("pack-ja.js","utf8")+fs.readFileSync("pack-ko.js","utf8")+";return {s:SPECS,j:PATTERNS_JA.concat(),k:PATTERNS_KO,sj:SOS_JA,sk:SOS_KO}")();
const o={ja:new Set(),ko:new Set(),lj:new Set(),lk:new Set()};const T=x=>x.slice(0,x.lastIndexOf("|"));
for(const s of S.s){const a=s.l==="ja-JP"?o.ja:o.ko,b=s.l==="ja-JP"?o.lj:o.lk;s.ph.forEach(p=>a.add(T(p)));s.dl.forEach(p=>a.add(T(p.slice(1)).replace(/\*([^*\/]+)[^*]*\*/g,"$1")));
const w=s.swap.split("|");w.slice(1).forEach(x=>a.add(w[0].replace("{}",x.split("=")[0])));a.add(s.read[1].replace(/^#/,"").replace(/[→_]/g,""));if(s.o.let)s.o.let.split("|").forEach(x=>b.add(x));}
S.j.forEach(p=>o.ja.add(p[1]));S.k.forEach(p=>o.ko.add(p[1]));S.sj.forEach(p=>o.ja.add(p[0]));S.sk.forEach(p=>o.ko.add(p[0]));
["すみません、もう一度お願いします。"].forEach(x=>o.ja.add(x));["죄송한데, 다시 한번 말해 주세요."].forEach(x=>o.ko.add(x));
console.log(JSON.stringify({ja:[...o.ja],ko:[...o.ko],lj:[...o.lj],lk:[...o.lk]}))'''
D = json.loads(subprocess.run(['node', '-e', JS], cwd=R, capture_output=True, text=True, check=True).stdout)

# ---- 日文 ----
K = cutlet.Cutlet('hepburn'); K.use_foreign_spelling = False
FIX_IN = {'五〇八号室': 'ごーまるはち号室', '三〇五号室': 'さんまるご号室', '305号室': 'さんまるご号室', '何番': 'なん番', '何名様': 'なんめいさま', '何と': 'なんと', '何か': 'なにか', '何も': 'なにも', '何を': 'なにを', '何が': 'なにが', '私は': 'わたしは', '私の': 'わたしの', '私も': 'わたしも', '明日': 'あした', '昨日': 'きのう', '今日': 'きょう', '980円': '九百八十円', '500円': '五百円', '2個': 'に個', '1日3回': 'いちにちさん回', '一日': 'いちにち', '3番線': '三番線', '10:00～20:00': '十時から二十時', '7:00～9:30': '七時から九時半', '七、': 'なな、', '四、': 'よん、', '九、': 'きゅう、', '辛く': 'からく', '何時': 'なんじ', '袋はいりません': '袋は要りません', '陳です': 'ちんです', '妻': 'つま', '一つ': 'ひとつ', '二つ': 'ふたつ', '三つ': 'みっつ', '人気': 'にんき', '一階': 'いっかい', '家で': 'いえで', '店に': 'みせに', '店を': 'みせを', '子ども': 'こども', '止めて': 'とめて', 'TAX FREE': ''}
POST = [(r'\bNippon go\b', 'nihongo'), (r'\bNippon\b', 'Nihon'), (r'(?i)\bkonnichiha\b', 'Konnichiwa'), (r'(?i)\bkonbanha\b', 'konbanwa'), (r'(?i)\b(mō) ichi do\b', r'\1 ichido'),
        (r'(?i)\bsan ban ?sen\b', 'sanbansen'), (r'(?i)\bni ban ?sen\b', 'nibansen'), (r'(?i)\bnan ban ?sen\b', 'nanbansen'), (r'(?i)\bnan ji\b', 'nanji'), (r'(?i)\bnan ban\b', 'nanban'),
        (r'(?i)\byon ji\b', 'yoji'), (r'(?i)\b(san|roku|hachi|ku|kyū|jū|ni|go|shichi|nana) ji\b', lambda m: {'kyū': 'ku', 'nana': 'shichi'}.get(m.group(1).lower(), m.group(1)) + 'ji'), (r'(?i)\bjū ichi ?ji\b', 'jūichiji'), (r'\bnijū ji\b', 'nijūji'),
        (r'jū go fun', 'jūgofun'), (r'\bgo fun\b', 'gofun'), (r'(?i)nijū fun', 'nijuppun'), (r'yō hi\b', 'yōbi'), (r'(?i)yonnin', 'yonin'), (r'\b(Hayashi|Tanaka)(san|sama)\b', r'\1-\2'),
        (r'(?i)\bni kai\b', 'nikai'), (r'\bik kai\b', 'ikkai '), (r'(?i)\bgo kai\b', 'gokai'), (r'(?i)\bsan kai\b', 'sankai'), (r'(?i)\bichi nichi\b', 'ichinichi'), (r'(?i)\bsanjū nichi\b', 'sanjūnichi'),
        (r'(?i)go- ?maruhachi', 'go maru hachi'), (r'(?i)nan jikara', 'nanji kara'), (r'wago', 'wa go'), (r'(?i)wasan ?marugo', 'wa san maru go'), (r'(?i)san marugo', 'san maru go'), (r'\bni ko\b', 'niko'), (r'Taihoku', 'Taipei'), (r'machigaemasuga', 'machigaemasu ga'),
        (r'masendeshita', 'masen deshita'), (r'kawaiideshō', 'kawaii deshō'), (r'\bde mo, ', 'demo, '), (r'\bde mo\b', 'demo'), (r'Ichi, nisan, yon, go', 'Ichi, ni, san, yon, go'), (r'Purezentoyō', 'Purezento yō'), (r'\bnani ka\b', 'nanika'), (r'\bnani mo\b', 'nanimo'), (r'Chūgoku go', 'Chūgokugo'), (r'\.\.\.\.', '...'), (r' +', ' ')]
def ja(s):
    for a in sorted(FIX_IN, key=len, reverse=True): s = s.replace(a, FIX_IN[a])
    out = []
    for line in s.split('\n'):
        r = K.romaji(line)
        r = r.replace(' wo ', ' o ').replace('Watakushi', 'Watashi').replace('watakushi', 'watashi')
        r = re.sub(r'ou|oo', 'ō', r); r = re.sub(r'Ou|Oo', 'Ō', r); r = r.replace('uu', 'ū').replace('aa', 'ā').replace('ee', 'ē').replace('ī', 'ii')
        for a, b in POST: r = re.sub(a, b, r)
        out.append(re.sub(r'\s+([、。,.?!])', r'\1', r).strip())
    return ' / '.join(out)
KANA = dict(zip('あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわん', 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa n'.split()))
KANA.update(zip('がぎぐげござじずぜぞだでどばびぶべぼぱぴ', 'ga gi gu ge go za ji zu ze zo da de do ba bi bu be bo pa pi'.split()))
KANA.update({'きゃ':'kya','きゅ':'kyu','きょ':'kyo','しゃ':'sha','しゅ':'shu','ちゃ':'cha','ちゅ':'chu','ちょ':'cho','りょ':'ryo','きって':'kitte（っ 停一拍）'})
def kana(x):
    h = ''.join(chr(ord(c) - 96) if 'ァ' <= c <= 'ヶ' else c for c in x)
    return KANA[h]

# ---- 韓文（依實際發音：連音、鼻音化、送氣） ----
I = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'; F = ['', *'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ']
RI = dict(zip(I, 'g kk n d tt r m b pp s ss  j jj ch k t p h'.split(' '))); RV = 'a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i'.split()
DBL = {'ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'}
NEU = {**dict.fromkeys('ㄱㄲㅋ','ㄱ'), **dict.fromkeys('ㄷㅅㅆㅈㅊㅌㅎ','ㄷ'), **dict.fromkeys('ㅂㅍ','ㅂ'), 'ㄴ':'ㄴ','ㄹ':'ㄹ','ㅁ':'ㅁ','ㅇ':'ㅇ','ㄳ':'ㄱ','ㄵ':'ㄴ','ㄶ':'ㄴ','ㄺ':'ㄱ','ㄻ':'ㅁ','ㄼ':'ㄹ','ㄽ':'ㄹ','ㄾ':'ㄹ','ㄿ':'ㅂ','ㅀ':'ㄹ','ㅄ':'ㅂ'}
FIN = {'':'','ㄱ':'k','ㄷ':'t','ㅂ':'p','ㄴ':'n','ㄹ':'l','ㅁ':'m','ㅇ':'ng'}
NUM = {'3번 출구':'삼 번 출구','305호':'삼백오 호','10:00~20:00':'열 시부터 스무 시','7:00~9:30':'일곱 시부터 아홉 시 반','1층':'일 층','2개 5,000원':'두 개 오천 원','50%':'오십 퍼센트','1일 3회':'일 일 삼 회'}
def ko_word(w):
    S = [[(ord(c)-44032)//588, (ord(c)-44032)%588//28, F[(ord(c)-44032)%28]] for c in w]
    S = [[I[a], b, c] for a, b, c in S]
    for i in range(len(S)-1):
        f, n = S[i][2], S[i+1][0]
        if not f: continue
        if n == 'ㅇ' and f != 'ㅇ':
            a, b = (DBL[f] if f in DBL else ('', f)); 
            if b == 'ㅎ': b = a; a = ''
            if b == 'ㅌ' and S[i+1][1] == 20: b = 'ㅊ'
            if b == 'ㄷ' and S[i+1][1] == 20: b = 'ㅈ'
            S[i][2] = a; S[i+1][0] = b or 'ㅇ'; continue
        if f in 'ㅎㄶㅀ' and n in 'ㄱㄷㅈ': S[i][2] = {'ㅎ':'','ㄶ':'ㄴ','ㅀ':'ㄹ'}[f]; S[i+1][0] = {'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅈ':'ㅊ'}[n]; continue
        g = NEU[f]
        if n == 'ㅎ' and g in 'ㄱㄷㅂ': S[i][2] = ''; S[i+1][0] = 'ㅊ' if f == 'ㅈ' else {'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅂ':'ㅍ'}[g]; continue
        if n in 'ㄴㅁ': g = {'ㄱ':'ㅇ','ㄷ':'ㄴ','ㅂ':'ㅁ'}.get(g, g)
        if g == 'ㄹ' and n == 'ㄴ' or g == 'ㄴ' and n == 'ㄹ': g = 'ㄹ'; S[i+1][0] = 'L'
        elif g == 'ㄹ' and n == 'ㄹ': S[i+1][0] = 'L'
        S[i][2] = g
    if S: S[-1][2] = NEU.get(S[-1][2], '')
    return ''.join((RI.get(a, 'l')) + RV[b] + FIN[NEU.get(c, '')] for a, b, c in S)
def ko(s):
    for a, b in NUM.items(): s = s.replace(a, b)
    s = s.replace('TAX FREE', '').replace('\n', ' / ').replace('\u3000', ' ')
    return re.sub('[가-힣]+', lambda m: ko_word(m.group()), s).strip()
out = {}
for s in D['ja']: out[s] = ja(s)
for s in D['ko']: out[s] = ko(s)
for s in D['lj']: out[s] = kana(s)
for s in D['lk']: out[s] = ko(s)
(R/'reading.js').write_text('/* 自動產生：python3 tools/build_reading.py */\nvar RO=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(len(out), '筆讀音')
