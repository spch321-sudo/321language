"""由公開原文資料產生 orig/*.json。用法：python3 tools/orig/build_data.py <src 資料夾> <互動聖經資料夾>
src 內要有 openscriptures/morphhb、openscriptures/strongs、biblicalhumanities/Nestle1904 三個 clone"""
import re,csv,json,collections,sys,pathlib,unicodedata as U,xml.etree.ElementTree as ET
SRC,BIB=map(pathlib.Path,sys.argv[1:3]);R=pathlib.Path(__file__).resolve().parents[2];OUT=R/'orig';OUT.mkdir(exist_ok=True)
def js(p):
    s=p.read_text();i=s.index('{"');return json.loads(s[i:s.rindex('}')+1])
HD=js(SRC/'strongs/hebrew/strongs-hebrew-dictionary.js');GD=js(SRC/'strongs/greek/strongs-greek-dictionary.js')
def gl(f):
    d={}
    for x in (R/'tools/orig'/f).read_text().replace('\n',';').split(';'):
        if ' ' in x:k,v=x.split(' ',1);d[k]=v
    return d
import opencc;CC=opencc.OpenCC('tw2s')
GH,GE=gl('gloss-he.txt'),gl('gloss-el.txt')
toc=json.load(open(BIB/'toc.json'));HB='Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal'.split()
rows=list(csv.reader(open(SRC/'Nestle1904/morph/Nestle1904.csv',encoding='utf-8-sig'),delimiter='\t'))[1:]
NB=list(dict.fromkeys(r[0].split(' ')[0] for r in rows));BK=HB+NB;assert len(BK)==66
def zh(l):
    d={}
    for s in ('law','hist','poet','proph','nt'):d.update(json.load(open(BIB/f'bible.{l}.{s}.json')))
    return d
def flat(chs):
    """每段是 [樣式, 節號, 文字, 節號, 文字…]；節號 0 表示接續上一節；d 是詩篇標題"""
    o={}
    for c,ch in enumerate(chs,1):
        v=0;head=''
        for sg in ch:
            KINDS[sg[0]]+=1
            for i in range(1,len(sg)-1,2):
                if sg[0]=='d':head+=sg[i+1];continue
                if sg[0][0] in 'sr':continue
                if sg[i]>0:v=sg[i]
                if v:o[(c,v)]=o.get((c,v),'')+sg[i+1]
        if head and (c,1) in o:o[(c,1)]='〔'+head.rstrip('。')+'〕'+o[(c,1)]
    return o
KINDS=collections.Counter();ZH,ZS=zh('zh'),zh('zs')
# ---- 希伯來文
NS='{http://www.bibletechnologies.net/2003/OSIS/namespace}'
strip=lambda s:re.sub('[\u0591-\u05af\u05bd\u034f]','',s)
vm=collections.defaultdict(list)
for m in re.finditer(r'<verse wlc="([^"]+)" kjv="([^"]+)" type="(\w+)"',(SRC/'morphhb/wlc/VerseMap.xml').read_text()):vm[m[1].split('!')[0]].append(m[2].split('!')[0])
data={b:collections.defaultdict(list) for b in BK};cnt={'he':collections.Counter(),'el':collections.Counter()}
for b in HB:
    for v in ET.parse(SRC/f'morphhb/wlc/{b}.xml').getroot().iter(NS+'verse'):
        ws=[]
        kids=list(v)
        for i,k in enumerate(kids):
            if k.tag==NS+'w':
                if k.get('type')=='x-ketiv' and any(n.tag==NS+'note' and n.find('.//'+NS+'rdg[@type="x-qere"]') is not None for n in kids[i+1:i+3]):continue
                ws.append(k)
            elif k.tag==NS+'note':
                r=k.find(NS+'rdg[@type="x-qere"]')
                if r is not None:ws+=r.findall(NS+'w')
        o=[]
        for w in ws:
            t=strip(''.join(w.itertext()));lem=w.get('lemma') or '';mo=w.get('morph') or ''
            ps=[re.sub(r'[ +].*','',x) if not x[:1].isdigit() else re.match(r'\d+',x)[0] for x in lem.split('/')]
            n=[x for x in ps if x.isdigit()]
            if n:cnt['he'][n[0]]+=1
            o.append(t+'|'+'/'.join(ps)+'|'+mo)
        ref=v.get('osisID');tg=vm.get(ref,[ref]);k=(ref if ref in tg else tg[-1]).split('.');data[b][(int(k[1]),int(k[2]))]+=o
# ---- 希臘文
gl_l={}
for r in rows:
    b,cv=r[0].split(' ');c,v=map(int,cv.split(':'));n=re.match(r'\d+',r[4]);n=n[0].lstrip('0') if n else ''
    data[b][(c,v)].append(r[1]+'|'+n+'|'+r[2]);cnt['el'][n]+=1;gl_l.setdefault(n,re.sub(r' \(.*','',r[5]))
nozh=noor=tot=0;books=[]
for t,b in zip(toc,BK):
    z,s=flat(ZH[t['id']]),flat(ZS[t['id']]);D=data[b];ks=sorted(k for k in set(z)|set(D) if k[1]!=99);ch=[]
    for c,v in ks:
        while len(ch)<c:ch.append([])
        ch[c-1].append([v,z.get((c,v),''),s.get((c,v),''),' '.join(D.get((c,v),[])) if b in NB else '~'.join(D.get((c,v),[]))]);tot+=1
        if (c,v) not in z:nozh+=1;print('無中文',b,c,v,end='; ')
        if (c,v) not in D:noor+=1;print('無原文',b,c,v,z[(c,v)][:12],end='; ')
    assert len(ch)==t['ch'],(b,len(ch))
    (OUT/(b+'.json')).write_text(json.dumps(ch,ensure_ascii=False,separators=(',',':')));books.append([b,t['zh'],t['ch'],t['azh']])
print('\n節',tot,'缺中文',nozh,'缺原文',noor,KINDS)
def short(d):
    x=re.sub(r'\([^)]*\)','',d.get('strongs_def') or d.get('kjv_def') or '').strip(' ;,.');return x[:90]
OVR={'413':'אֶל','3068':'יְהוָה','854':'אֵת','1697':'דָּבָר','2617':'חֶסֶד','5216':'נֵר','1288':'בָּרַךְ','1696':'דִּבֵּר','835':'אַשְׁרֵי','3820':'לֵב'}
for l,D,p,G in(('he',HD,'H',GH),('el',GD,'G',GE)):
    o={}
    for n,c in cnt[l].most_common():
        d=D.get(p+n,{});lem=(OVR.get(n) or strip(d.get('lemma','')).replace('\u05b9\u05d4','\u05b9\u05d4')) if l=='he' else gl_l.get(n,d.get('lemma',''))
        if n:z=G.get(n,'');zs=CC.convert(z);o[n]=[lem,z,short(d),c]+([zs] if zs!=z else [])
    (OUT/f'lex-{l}.json').write_text(json.dumps(o,ensure_ascii=False,separators=(',',':')))
    T=sum(cnt[l].values());print(l,'字頭',len(o),'字數',T,'中文字義涵蓋',round(sum(c for n,c in cnt[l].items() if n in G)/T*100,1),'%')
(OUT/'books.json').write_text(json.dumps(books,ensure_ascii=False))
