/* 圣经原文工具：拼音、朗读文字、词形说明。不依赖 app.js */
var ORIG=(function(){
var HL={'א':'','ב':'v','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ch','ט':'t','י':'y','כ':'ch','ך':'ch','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'','פ':'f','ף':'f','צ':'ts','ץ':'ts','ק':'k','ר':'r','ש':'sh','ת':'t'},
 HV={'\u05b0':'~','\u05b1':'e','\u05b2':'a','\u05b3':'o','\u05b4':'i','\u05b5':'e','\u05b6':'e','\u05b7':'a','\u05b8':'a','\u05b9':'o','\u05ba':'o','\u05bb':'u','\u05c7':'o'};
/* 希伯来文拼音：采现代读法，和朗读声音一致 */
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
/* 交给语音朗读前：圣名读「阿多乃」；希腊文换成现代重音 */
function tts(l,t){t=t.replace(/\//g,'').replace(/~/g,' ');
  if(l==='he')return t.replace(/\u05be/g,' ').split(' ').map(function(w){var b=w.replace(/[\u05b0-\u05c7]/g,'');if(b==='יהוה')return /\u05b4/.test(w)?'אֱלֹהִים':'אֲדֹנָי';if(/^[ולבכמה]יהוה$/.test(b))return ({'ל':'לַ','ב':'בַּ','ו':'וַ','כ':'כַּ','מ':'מֵ','ה':'הַ'})[b.charAt(0)]+(b.charAt(0)==='מ'?'אֲדֹנָי':'אדֹנָי');return w;}).join(' ');
  t=nfd(t).replace(/[\u0313\u0314\u0345]/g,'').replace(/[\u0300\u0342]/g,'\u0301').replace(/’/g,"'");return t.normalize?t.normalize('NFC'):t;}
/* ---- 词形 ---- */
var G3={m:'阳性',f:'阴性',b:'阳性或阴性',c:'',x:''},NU={s:'单数',p:'复数',d:'双数',x:''},PE={'1':'第一人称（我）','2':'第二人称（你）','3':'第三人称（他）'},
 ST={q:'Qal，简单动作',N:'Niphal，被动或反身',p:'Piel，加强',P:'Pual，加强的被动',h:'Hiphil，使…做',H:'Hophal，使…的被动',t:'Hithpael，对自己做',o:'Polel，加强',O:'Polal，加强的被动',r:'Hithpolel，对自己做',m:'Poel',M:'Poal',k:'Palel',K:'Pulal',Q:'Qal 被动',l:'Pilpel，加强',L:'Polpal',f:'Hithpalpel',D:'Nithpael',j:'Pealal',i:'Pilel',u:'Hothpaal',c:'Tiphil',v:'Hishtaphel',w:'Nithpalel',y:'Nithpoel',z:'Hithpoel'},
 SA={q:'Peal，简单动作',Q:'Peil，被动',u:'Hithpeel',p:'Pael，加强',P:'Ithpaal',M:'Hithpaal',a:'Aphel，使…做',h:'Haphel，使…做',s:'Saphel',e:'Shaphel',H:'Hophal',i:'Ithpeel',t:'Hishtaphel',v:'Ishtaphel',w:'Hithaphel',o:'Polel',z:'Ithpoel',r:'Hithpolel',f:'Hithpalpel',b:'Hephal',c:'Tiphel',m:'Poel',l:'Palpel',L:'Ithpalpel',O:'Ithpolel',G:'Ittaphal'},
 VT={p:'完成式：做成的事',q:'连续完成式：接着要做',i:'未完成式：将要或常常',w:'叙述式：故事的「接着」',h:'劝勉式：让我、让我们',j:'祈使式：愿…、要…',v:'命令式',r:'主动分词：正在做的',s:'被动分词：被…的',a:'独立不定词：加强语气',c:'附属不定词：做…这件事'},
 TT={a:'加强语气的小字',d:'冠词「那」',e:'劝勉的小字',i:'疑问的小字',j:'感叹的小字',m:'指示的小字（看哪）',n:'否定的小字',o:'受词记号，不翻译',r:'关系词（那…的）'},
 PF={b:'在、用',c:'和、而',d:'那',k:'如同',l:'给、向',m:'从',s:'那…的',i:'…吗？'},
 SX={'1cs':'我','2ms':'你','2fs':'妳','3ms':'他','3fs':'她','1cp':'我们','2mp':'你们','2fp':'妳们','3mp':'他们','3fp':'她们','3cp':'他们','2cs':'你','3cs':'他','2cp':'你们'};
function J(a){return a.filter(function(x){return x;}).join('，');}
function gn(g,n){return (G3[g]||'')+(NU[n]||'');}
function pg(s){var p={'1s':'我','1p':'我们','2s':'你','2p':'你们','3s':'他','3p':'他们'}[s.charAt(0)+s.charAt(2)]||'';if(s.charAt(0)==='2'&&s.charAt(1)==='f')p=p.replace('你','妳');if(s.charAt(0)==='3'&&s.charAt(1)==='f')p=p.replace('他','她');return p;}
function heM(m,ar){var a=m.charAt(0),b=m.charAt(1),r=m.slice(2);
  if(a==='N')return b==='p'?'专有名词（人名、地名或称呼）':J([b==='g'?'族群名':'名词',gn(r.charAt(0),r.charAt(1)),r.charAt(2)==='c'?'和后面的名词相连（…的）':r.charAt(2)==='d'?'带冠词':'']);
  if(a==='A')return J([b==='c'?'数词':b==='o'?'序数（第几）':'形容词',gn(r.charAt(0),r.charAt(1)),r.charAt(2)==='c'?'和后面的名词相连':r.charAt(2)==='d'?'带冠词':'']);
  if(a==='P')return b==='p'?'代名词「'+(pg(r)||'他')+'」':b==='d'?J(['指示词（这、那）',gn(r.charAt(1),r.charAt(2))]):b==='i'?'疑问词':b==='r'?'关系词（那…的）':'不定代名词';
  if(a==='R')return b==='d'?'介系词，含冠词「那」':'介系词';if(a==='C')return '连接词';if(a==='D')return '副词';if(a==='T')return TT[b]||'小字';
  if(a==='V'){var t=r.charAt(0),q=r.slice(1),s='动词',f='';if(t==='r'||t==='s')f=gn(q.charAt(0),q.charAt(1));else if(q&&/^[123]/.test(q))f='主词是「'+pg(q)+'」'+(q.charAt(1)==='f'&&q.charAt(0)==='2'?'（女性）':'');return J([s,(ar?SA:ST)[b]||'',VT[t]||'',f]);}
  return '';}
var CA={N:'主格：做事的那一位',G:'所有格：…的、从…',D:'间接受格：给、用、在',A:'受格：动作的对象',V:'呼格：直接称呼'},GG={M:'阳性',F:'阴性',N:'中性'},GN={S:'单数',P:'复数'},
 TE={P:'现在式：持续',I:'过去未完成式：那时一直',F:'将来式',A:'简单过去式：整个动作',R:'完成式：做成了，结果还在',L:'过去完成式'},VC={A:'主动',M:'关身：为自己做',P:'被动：被…',E:'关身或被动',D:'关身形，主动义',O:'被动形，主动义',N:'关身形，主动义'},MO={I:'',S:'假设语气：好叫、若',O:'祈愿语气',M:'命令',N:'不定词：做…这件事',P:'分词：正在或已经…的'};
function cng(s){return J([CA[s.charAt(0)]||'',(GG[s.charAt(2)]||'')+(GN[s.charAt(1)]||'')]);}
function elM(m){var a=m.replace(/@@.*/,'').replace(/-ATT$/,'').split('-'),p=a[0],x=a[1]||'',y=a[2]||'';
  if(p==='V'){x=x.replace(/^2/,'');var mo=x.charAt(2),r=[/^[A-Z]{3}$/.test(x)?'动词':'动词',TE[x.charAt(0)]||'',VC[x.charAt(1)]||'',MO[mo]||''];if(mo==='P'&&y)r.push(cng(y));else if(/^[123]/.test(y))r.push('主词是「'+({'1S':'我','1P':'我们','2S':'你','2P':'你们','3S':'他、它','3P':'他们'})[y.slice(0,2)]+'」');return J(r);}
  if(p==='PREP')return '介系词';if(p==='CONJ')return '连接词';if(p==='ADV')return x==='I'?'疑问副词':'副词';if(p==='PRT')return x==='N'?'否定的小字':'小字，带出语气';if(p==='COND')return '条件连接词（如果）';if(p==='INJ')return '感叹词';if(p==='HEB')return '希伯来文音译';if(p==='ARAM')return '亚兰文音译';
  if(x==='PRI')return '专有名词，词尾不变化';if(x==='LI')return '字母名称';if(x==='NUI')return '数词，词尾不变化';if(x==='OI')return '外来字，词尾不变化';
  var K={N:'名词',A:'形容词',T:'冠词',R:'关系代名词',C:'相互代名词（彼此）',D:'指示词（这、那）',K:'相关代名词',I:'疑问代名词',X:'不定代名词',Q:'相关疑问词',F:'反身代名词（自己）',S:'所有代名词',P:'代名词'}[p]||'',z=x;
  if(p==='P'){var h=/^([12])([NGDAV])([SP])/.exec(x);if(h)return J(['代名词「'+(h[1]==='1'?'我':'你')+(h[3]==='P'?'们':'')+'」',CA[h[2]]]);}
  if(p==='F')z=x.slice(1);if(p==='S')z=x.slice(2);
  return J([K,cng(z),y==='C'?'比较级：更…':y==='S'?'最高级：最…':'']);}
/* 一个字 → 零件。e(编号) 回传 [原形, 字义, 英文, 次数] */
function one(z){return (z||'').replace(/（[^）]*）/g,'').split('、')[0]||(z||'');}
function parse(l,w,e){var a=w.split('|'),su=a[0],lm=a[1]||'',mo=a[2]||'',r={w:su.replace(/\//g,''),parts:[],n:'',g:''},g=[];
  if(l==='el'){r.n=lm;var x=e(lm)||['','','',0],z=x[1],pl=/^[A-Z]-?\d?[NGDAV]?P/.test(mo);
    var q=/^P-([12])[NGDAV]([SP])/.exec(mo);if(q)z=(q[1]==='1'?'我':'你')+(q[2]==='P'?'们':'');else if(lm==='846')z=/^P-[NGDAV]P/.test(mo)?'他们、自己':'他、自己';
    r.e=x;r.z=z;r.m=elM(mo);r.g=!z?(/PRI$/.test(mo)?'专名':'…'):z?(/^T-/.test(mo)?'那':one(z)):'';if(q&&/^P-\dG/.test(mo)||lm==='846'&&/^P-G/.test(mo))r.g+='的';r.w=su;return r;}
  var ar=mo.charAt(0)==='A',S=su.split('/'),L=lm.split('/'),M=mo.slice(1).split('/'),i,root='';
  for(i=0;i<S.length;i++){var m=M[i]||'',k=L[i]||'',y,t;
    if(m.charAt(0)==='S'){t=SX[m.slice(2)]||'';if(m.charAt(1)==='d'){y='往…去';}else if(m.charAt(1)==='p'){y=/^[NA]/.test(root)?t+'的':t;}else y='';if(y)g.push(y);r.parts.push([S[i],y||'加强语气，不翻译','词尾']);}
    else if(/\d/.test(k)){r.n=k;var E=e(k)||['','','',0];r.e=E;r.z=E[1];r.m=heM(m,ar);root=m;if(k==='2490'&&/^V[oOmMP]/.test(m)){r.z='刺伤';E=[E[0],'刺伤',E[2],E[3]];}var s=one(E[1]);if(k==='853'||k==='854'&&/^To/.test(m))s='〔受词〕';g.push(s||(/^N[pg]/.test(m)?'专名':'…'));r.parts.push([S[i],E[1],'主要的字']);}
    else{y=PF[k]||'';if(/^Rd/.test(m))y=y.split('、').join('那、')+'那';if(!y&&/^Td/.test(m))y='那';if(y)g.push(/^Rd/.test(m)?PF[k].split('、')[0]+'那':one(y));r.parts.push([S[i],y||'小字','前缀']);if(!root&&!r.m&&/^R/.test(m))r.m0=heM(m,ar);}}
  if(!r.n){r.z=g.join('＋');r.m=r.m0||'介系词加代名词';}
  r.g=g.join('·');return r;}
return {rom:rom,tts:tts,parse:parse,heM:heM,elM:elM};})();
if(typeof module!=='undefined')module.exports=ORIG;
