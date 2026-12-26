/* 聖經原文工具：拼音、朗讀文字、詞形說明。不依賴 app.js */
var ORIG=(function(){
var HL={'א':'','ב':'v','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ch','ט':'t','י':'y','כ':'ch','ך':'ch','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'','פ':'f','ף':'f','צ':'ts','ץ':'ts','ק':'k','ר':'r','ש':'sh','ת':'t'},
 HV={'\u05b0':'~','\u05b1':'e','\u05b2':'a','\u05b3':'o','\u05b4':'i','\u05b5':'e','\u05b6':'e','\u05b7':'a','\u05b8':'a','\u05b9':'o','\u05ba':'o','\u05bb':'u','\u05c7':'o'};
/* 希伯來文拼音：採現代讀法，和朗讀聲音一致 */
function heWord(w){var b=w.replace(/[\u05b0-\u05c7]/g,'');
  if(b==='יהוה'){return /\u05b4/.test(w)?'elohim':'adonai';}
  var pre='';if(/יהוה$/.test(b)&&b.length===5)return ({'ל':'ladonai','ב':'badonai','ו':'vadonai','כ':'kadonai','מ':'meadonai','ה':'hadonai'})[b.charAt(0)]||'adonai';
  if(/^[ובלכמה]*כל$/.test(b)&&/\u05b8ל$/.test(w))w=w.replace(/\u05b8ל$/,'\u05c7ל');
  w=w.replace(/ח\u05b8כ\u05b0מ/,'ח\u05c7כ\u05b0מ').replace(/ק\u05b8ד\u05b0ש/,'ק\u05c7ד\u05b0ש').replace(/א\u05b8ה\u05b3ל/,'א\u05c7ה\u05b3ל');
  var L=[],i,c;for(i=0;i<w.length;i++){c=w.charAt(i);if(HL[c]!==undefined)L.push({c:c,v:[],d:0,s:0});else if(L.length){var x=L[L.length-1];if(c==='\u05bc')x.d=1;else if(c==='\u05c2')x.s=1;else if(HV[c])x.v.push(HV[c]);}}
  var o='',n=L.length,pv='';
  for(i=0;i<n;i++){var a=L[i],p=L[i-1],v=a.v.join(''),k=HL[a.c],nx=L[i+1];
    if(a.c==='ו'&&i&&!pv){if(v==='o'){o+='o';pv='o';continue;}if(a.d&&!v){o+='u';pv='u';continue;}}
    if(a.c==='ו'&&!i&&a.d&&!v){o+='u';pv='u';continue;}
    if(a.d){if(a.c==='ב')k='b';if(a.c==='כ'||a.c==='ך')k='k';if(a.c==='פ'||a.c==='ף')k='p';}
    if(a.c==='ש'&&a.s)k='s';
    if(a.c==='ה'&&i===n-1&&!v&&!a.d)k=pv==='a'?'h':'';
    if(a.c==='י'&&i===n-1&&!v&&(pv==='a'||pv==='o'))k='i';
    if(a.c==='י'&&!v&&i&&(pv==='i'||pv==='e'))k='';
    if(a.c==='י'&&!v&&nx&&nx.c==='ו'&&i===n-2&&!nx.v.length&&pv==='a'){continue;}
    if(i===n-1&&v==='a'&&(a.c==='ח'||a.c==='ע'||(a.c==='ה'&&a.d))&&i&&/[eiou]/.test(pv)){o+='a'+(a.c==='ח'?'ch':a.c==='ה'?'h':'');pv='';continue;}
    var out=v;
    if(v==='~'){out=(!i||(p&&p.v.join('')==='~'&&p.q)||(a.d&&i&&pv&&!/[בגדכפת]/.test(a.c)&&nx))?'e':'';a.q=!out;if(i===n-1)out='';}
    if(v.length>1&&v.indexOf('i')>0)out=v.charAt(0)+'yi';
    o+=k+out;pv=out?out.charAt(out.length-1):'';}
  return o;}
var GD={'αυ':'au','ευ':'eu','ηυ':'ēu','ου':'ou','υι':'ui'},GM={'α':'a','β':'b','γ':'g','δ':'d','ε':'e','ζ':'z','η':'ē','θ':'th','ι':'i','κ':'k','λ':'l','μ':'m','ν':'n','ξ':'x','ο':'o','π':'p','ρ':'r','σ':'s','ς':'s','τ':'t','υ':'y','φ':'ph','χ':'ch','ψ':'ps','ω':'ō'};
function nfd(t){return t.normalize?t.normalize('NFD'):t;}
function elWord(w){var d=nfd(w),rough=/\u0314/.test(d),up=/^[Α-Ω]/.test(d.replace(/^[^Α-ωά-ώ]+/,'')),diar=/\u0308/.test(d),b=d.replace(/[\u0300-\u036f]/g,'').toLowerCase(),o='',i=0;
  while(i<b.length){var t=b.substr(i,2),c=b.charAt(i);if(GD[t]&&!diar){o+=GD[t];i+=2;continue;}if(c==='γ'&&/[γκξχ]/.test(b.charAt(i+1)))o+='n';else o+=GM[c]!==undefined?GM[c]:'';i++;}
  if(rough)o=o.charAt(0)==='r'?'rh'+o.slice(1):'h'+o;return up?o.charAt(0).toUpperCase()+o.slice(1):o;}
function rom(l,t){return t.replace(/\//g,'').replace(/\u05be/g,' ').split(/\s+/).map(l==='he'?heWord:elWord).join(' ').trim();}
/* 交給語音朗讀前：聖名讀「阿多乃」；希臘文換成現代重音 */
function tts(l,t){t=t.replace(/\//g,'').replace(/~/g,' ');
  if(l==='he')return t.replace(/\u05be/g,' ').split(' ').map(function(w){var b=w.replace(/[\u05b0-\u05c7]/g,'');if(b==='יהוה')return /\u05b4/.test(w)?'אֱלֹהִים':'אֲדֹנָי';if(/^[ולבכמה]יהוה$/.test(b))return ({'ל':'לַ','ב':'בַּ','ו':'וַ','כ':'כַּ','מ':'מֵ','ה':'הַ'})[b.charAt(0)]+(b.charAt(0)==='מ'?'אֲדֹנָי':'אדֹנָי');return w;}).join(' ');
  t=nfd(t).replace(/[\u0313\u0314\u0345]/g,'').replace(/[\u0300\u0342]/g,'\u0301').replace(/’/g,"'");return t.normalize?t.normalize('NFC'):t;}
/* ---- 詞形 ---- */
var G3={m:'陽性',f:'陰性',b:'陽性或陰性',c:'',x:''},NU={s:'單數',p:'複數',d:'雙數',x:''},PE={'1':'第一人稱（我）','2':'第二人稱（你）','3':'第三人稱（他）'},
 ST={q:'Qal，簡單動作',N:'Niphal，被動或反身',p:'Piel，加強',P:'Pual，加強的被動',h:'Hiphil，使…做',H:'Hophal，使…的被動',t:'Hithpael，對自己做',o:'Polel，加強',O:'Polal，加強的被動',r:'Hithpolel，對自己做',m:'Poel',M:'Poal',k:'Palel',K:'Pulal',Q:'Qal 被動',l:'Pilpel，加強',L:'Polpal',f:'Hithpalpel',D:'Nithpael',j:'Pealal',i:'Pilel',u:'Hothpaal',c:'Tiphil',v:'Hishtaphel',w:'Nithpalel',y:'Nithpoel',z:'Hithpoel'},
 SA={q:'Peal，簡單動作',Q:'Peil，被動',u:'Hithpeel',p:'Pael，加強',P:'Ithpaal',M:'Hithpaal',a:'Aphel，使…做',h:'Haphel，使…做',s:'Saphel',e:'Shaphel',H:'Hophal',i:'Ithpeel',t:'Hishtaphel',v:'Ishtaphel',w:'Hithaphel',o:'Polel',z:'Ithpoel',r:'Hithpolel',f:'Hithpalpel',b:'Hephal',c:'Tiphel',m:'Poel',l:'Palpel',L:'Ithpalpel',O:'Ithpolel',G:'Ittaphal'},
 VT={p:'完成式：做成的事',q:'連續完成式：接著要做',i:'未完成式：將要或常常',w:'敘述式：故事的「接著」',h:'勸勉式：讓我、讓我們',j:'祈使式：願…、要…',v:'命令式',r:'主動分詞：正在做的',s:'被動分詞：被…的',a:'獨立不定詞：加強語氣',c:'附屬不定詞：做…這件事'},
 TT={a:'加強語氣的小字',d:'冠詞「那」',e:'勸勉的小字',i:'疑問的小字',j:'感嘆的小字',m:'指示的小字（看哪）',n:'否定的小字',o:'受詞記號，不翻譯',r:'關係詞（那…的）'},
 PF={b:'在、用',c:'和、而',d:'那',k:'如同',l:'給、向',m:'從',s:'那…的',i:'…嗎？'},
 SX={'1cs':'我','2ms':'你','2fs':'妳','3ms':'他','3fs':'她','1cp':'我們','2mp':'你們','2fp':'妳們','3mp':'他們','3fp':'她們','3cp':'他們','2cs':'你','3cs':'他','2cp':'你們'};
function J(a){return a.filter(function(x){return x;}).join('，');}
function gn(g,n){return (G3[g]||'')+(NU[n]||'');}
function pg(s){var p={'1s':'我','1p':'我們','2s':'你','2p':'你們','3s':'他','3p':'他們'}[s.charAt(0)+s.charAt(2)]||'';if(s.charAt(0)==='2'&&s.charAt(1)==='f')p=p.replace('你','妳');if(s.charAt(0)==='3'&&s.charAt(1)==='f')p=p.replace('他','她');return p;}
function heM(m,ar){var a=m.charAt(0),b=m.charAt(1),r=m.slice(2);
  if(a==='N')return b==='p'?'專有名詞（人名、地名或稱呼）':J([b==='g'?'族群名':'名詞',gn(r.charAt(0),r.charAt(1)),r.charAt(2)==='c'?'和後面的名詞相連（…的）':r.charAt(2)==='d'?'帶冠詞':'']);
  if(a==='A')return J([b==='c'?'數詞':b==='o'?'序數（第幾）':'形容詞',gn(r.charAt(0),r.charAt(1)),r.charAt(2)==='c'?'和後面的名詞相連':r.charAt(2)==='d'?'帶冠詞':'']);
  if(a==='P')return b==='p'?'代名詞「'+(pg(r)||'他')+'」':b==='d'?J(['指示詞（這、那）',gn(r.charAt(1),r.charAt(2))]):b==='i'?'疑問詞':b==='r'?'關係詞（那…的）':'不定代名詞';
  if(a==='R')return b==='d'?'介系詞，含冠詞「那」':'介系詞';if(a==='C')return '連接詞';if(a==='D')return '副詞';if(a==='T')return TT[b]||'小字';
  if(a==='V'){var t=r.charAt(0),q=r.slice(1),s='動詞',f='';if(t==='r'||t==='s')f=gn(q.charAt(0),q.charAt(1));else if(q&&/^[123]/.test(q))f='主詞是「'+pg(q)+'」'+(q.charAt(1)==='f'&&q.charAt(0)==='2'?'（女性）':'');return J([s,(ar?SA:ST)[b]||'',VT[t]||'',f]);}
  return '';}
var CA={N:'主格：做事的那一位',G:'所有格：…的、從…',D:'間接受格：給、用、在',A:'受格：動作的對象',V:'呼格：直接稱呼'},GG={M:'陽性',F:'陰性',N:'中性'},GN={S:'單數',P:'複數'},
 TE={P:'現在式：持續',I:'過去未完成式：那時一直',F:'將來式',A:'簡單過去式：整個動作',R:'完成式：做成了，結果還在',L:'過去完成式'},VC={A:'主動',M:'關身：為自己做',P:'被動：被…',E:'關身或被動',D:'關身形，主動義',O:'被動形，主動義',N:'關身形，主動義'},MO={I:'',S:'假設語氣：好叫、若',O:'祈願語氣',M:'命令',N:'不定詞：做…這件事',P:'分詞：正在或已經…的'};
function cng(s){return J([CA[s.charAt(0)]||'',(GG[s.charAt(2)]||'')+(GN[s.charAt(1)]||'')]);}
function elM(m){var a=m.replace(/@@.*/,'').replace(/-ATT$/,'').split('-'),p=a[0],x=a[1]||'',y=a[2]||'';
  if(p==='V'){x=x.replace(/^2/,'');var mo=x.charAt(2),r=[/^[A-Z]{3}$/.test(x)?'動詞':'動詞',TE[x.charAt(0)]||'',VC[x.charAt(1)]||'',MO[mo]||''];if(mo==='P'&&y)r.push(cng(y));else if(/^[123]/.test(y))r.push('主詞是「'+({'1S':'我','1P':'我們','2S':'你','2P':'你們','3S':'他、它','3P':'他們'})[y.slice(0,2)]+'」');return J(r);}
  if(p==='PREP')return '介系詞';if(p==='CONJ')return '連接詞';if(p==='ADV')return x==='I'?'疑問副詞':'副詞';if(p==='PRT')return x==='N'?'否定的小字':'小字，帶出語氣';if(p==='COND')return '條件連接詞（如果）';if(p==='INJ')return '感嘆詞';if(p==='HEB')return '希伯來文音譯';if(p==='ARAM')return '亞蘭文音譯';
  if(x==='PRI')return '專有名詞，字尾不變化';if(x==='LI')return '字母名稱';if(x==='NUI')return '數詞，字尾不變化';if(x==='OI')return '外來字，字尾不變化';
  var K={N:'名詞',A:'形容詞',T:'冠詞',R:'關係代名詞',C:'相互代名詞（彼此）',D:'指示詞（這、那）',K:'相關代名詞',I:'疑問代名詞',X:'不定代名詞',Q:'相關疑問詞',F:'反身代名詞（自己）',S:'所有代名詞',P:'代名詞'}[p]||'',z=x;
  if(p==='P'){var h=/^([12])([NGDAV])([SP])/.exec(x);if(h)return J(['代名詞「'+(h[1]==='1'?'我':'你')+(h[3]==='P'?'們':'')+'」',CA[h[2]]]);}
  if(p==='F')z=x.slice(1);if(p==='S')z=x.slice(2);
  return J([K,cng(z),y==='C'?'比較級：更…':y==='S'?'最高級：最…':'']);}
/* 一個字 → 零件。e(編號) 回傳 [原形, 字義, 英文, 次數] */
function one(z){return (z||'').replace(/（[^）]*）/g,'').split('、')[0]||(z||'');}
function parse(l,w,e){var a=w.split('|'),su=a[0],lm=a[1]||'',mo=a[2]||'',r={w:su.replace(/\//g,''),parts:[],n:'',g:''},g=[];
  if(l==='el'){r.n=lm;var x=e(lm)||['','','',0],z=x[1],pl=/^[A-Z]-?\d?[NGDAV]?P/.test(mo);
    var q=/^P-([12])[NGDAV]([SP])/.exec(mo);if(q)z=(q[1]==='1'?'我':'你')+(q[2]==='P'?'們':'');else if(lm==='846')z=/^P-[NGDAV]P/.test(mo)?'他們、自己':'他、自己';
    r.e=x;r.z=z;r.m=elM(mo);r.g=!z?(/PRI$/.test(mo)?'專名':'…'):z?(/^T-/.test(mo)?'那':one(z)):'';if(q&&/^P-\dG/.test(mo)||lm==='846'&&/^P-G/.test(mo))r.g+='的';r.w=su;return r;}
  var ar=mo.charAt(0)==='A',S=su.split('/'),L=lm.split('/'),M=mo.slice(1).split('/'),i,root='';
  for(i=0;i<S.length;i++){var m=M[i]||'',k=L[i]||'',y,t;
    if(m.charAt(0)==='S'){t=SX[m.slice(2)]||'';if(m.charAt(1)==='d'){y='往…去';}else if(m.charAt(1)==='p'){y=/^[NA]/.test(root)?t+'的':t;}else y='';if(y)g.push(y);r.parts.push([S[i],y||'加強語氣，不翻譯','字尾']);}
    else if(/\d/.test(k)){r.n=k;var E=e(k)||['','','',0];r.e=E;r.z=E[1];r.m=heM(m,ar);root=m;if(k==='2490'&&/^V[oOmMP]/.test(m)){r.z='刺傷';E=[E[0],'刺傷',E[2],E[3]];}var s=one(E[1]);if(k==='853'||k==='854'&&/^To/.test(m))s='〔受詞〕';g.push(s||(/^N[pg]/.test(m)?'專名':'…'));r.parts.push([S[i],E[1],'主要的字']);}
    else{y=PF[k]||'';if(/^Rd/.test(m))y=y.split('、').join('那、')+'那';if(!y&&/^Td/.test(m))y='那';if(y)g.push(/^Rd/.test(m)?PF[k].split('、')[0]+'那':one(y));r.parts.push([S[i],y||'小字','字首']);if(!root&&!r.m&&/^R/.test(m))r.m0=heM(m,ar);}}
  if(!r.n){r.z=g.join('＋');r.m=r.m0||'介系詞加代名詞';}
  r.g=g.join('·');return r;}
return {rom:rom,tts:tts,parse:parse,heM:heM,elM:elM};})();
if(typeof module!=='undefined')module.exports=ORIG;
