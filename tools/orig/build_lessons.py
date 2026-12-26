"""讀 pack-he.js、pack-el.js，從 orig/*.json 取出課文經文與單字，產生 pack-orig.js"""
import json,subprocess,pathlib,sys
R=pathlib.Path(__file__).resolve().parents[2]
SP=json.loads(subprocess.check_output(['node','-e',"const f=require('fs');eval(f.readFileSync('pack-he.js','utf8')+f.readFileSync('pack-el.js','utf8')+';console.log(JSON.stringify(OSPEC))')"],cwd=R))
LX={l:json.loads((R/f'orig/lex-{l}.json').read_text()) for l in('he','el')};B={};bk={b[0]:b for b in json.loads((R/'orig/books.json').read_text())}
OV={};OW={'he':{},'el':{}};miss={'he':{},'el':{}};err=[]
for s in SP:
    l=s['l'];p=s['v'].split(' ');b,cv=p[0],p[1];c,v=cv.split(':');v=list(map(int,v.split('-')));rg=list(map(int,p[2].split('-'))) if len(p)>2 else None
    J=B.setdefault(b,json.loads((R/f'orig/{b}.json').read_text()));ws=[];zh=[]
    for x in J[int(c)-1]:
        if v[0]<=x[0]<=v[-1]:ws+=x[3].split('~' if l=='he' else ' ');zh.append(x[1])
    if rg:assert rg[1]<=len(ws),(s['v'],len(ws));ws=ws[rg[0]-1:rg[1]]
    OV[l+str(s['d'])]=[ws,''.join(zh),bk[b][1]+' '+cv]
    ns=[y for w in ws for y in w.split('|')[1].split('/') if y.isdigit()]
    for n in ns+[str(x) for x in s['w']]:
        e=LX[l].get(n)
        if not e:err.append((l,s['d'],n,'查無此字'));continue
        if not e[1]:miss[l][n]=e
        OW[l][n]=[e[0],e[1],e[3]]
    if len(set(s['w']))!=5:err.append((l,s['d'],'單字數',s['w']))
seen={'he':{},'el':{}}
for s in SP:
    for n in s['w']:
        if n in seen[s['l']]:print('重複單字',s['l'],s['d'],n,LX[s['l']][str(n)][:2],'已在',seen[s['l']][n],end='; ')
        seen[s['l']].setdefault(n,s['d'])
print()
for l in miss:print(l,'缺字義',' | '.join(f'{n} {e[0]} {e[2][:50]}' for n,e in miss[l].items()))
print('錯誤',err)
TOT={'he':sum(e[3] for e in LX['he'].values()),'el':sum(e[3] for e in LX['el'].values())}
if '-v' in sys.argv:
    for s in SP:print(s['l'],s['d'],s['v'],' '.join(f"{LX[s['l']][str(n)][0]}={LX[s['l']][str(n)][1]}" for n in s['w']),'||',OV[s['l']+str(s['d'])][1][:40],'||',' '.join(w.split('|')[0] for w in OV[s['l']+str(s['d'])][0]))
(R/'pack-orig.js').write_text('/* 自動產生，請勿手改：tools/orig/build_lessons.py */\nvar OV='+json.dumps(OV,ensure_ascii=False,separators=(',',':'))+';\nvar OW='+json.dumps(OW,ensure_ascii=False,separators=(',',':'))+';\nvar OTOT='+json.dumps(TOT)+';\nvar OBOOK='+json.dumps(list(bk.values()),ensure_ascii=False,separators=(',',':'))+';\n')
for l in seen:print(l,'教',len(seen[l]),'字，涵蓋',round(sum(LX[l][str(n)][3] for n in seen[l])/TOT[l]*100,1),'%')
