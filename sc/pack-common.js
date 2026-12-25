/* 语言包：七天共通课。改课文只动这个档，不必动 app.js。
   g=五步(想听讲看行)  k=七钥编号0-6  x=1 表示10分钟版会略过
   lines=[语言, 原文, 中文, 读音]；选择题第一个选项是正解，画面会自动打乱 */
var KEYS = [
 {n:'声音', q:'哪些声音会改变意思？', zh:'声调：妈／马', en:'元音松紧：ship／sheep', ja:'长短音：おばさん／おばあさん', es:'单颤与多颤：pero／perro'},
 {n:'文本', q:'声音怎么写下来？', zh:'一字一音节', en:'26 个字母，有例外', ja:'汉字加两套假名', es:'字母，拼法很规则'},
 {n:'词块', q:'哪些话总是整句出现？', zh:'不好意思', en:'Can I get…?', ja:'すみません', es:'Por favor'},
 {n:'语序', q:'谁、做、什么，怎么排？', zh:'我喝咖啡', en:'I drink coffee', ja:'我、咖啡、喝', es:'我、喝、咖啡'},
 {n:'变化', q:'时间、否定、疑问藏在哪里？', zh:'加字：了、不、吗', en:'换字或加助动词：drank、don’t、do', ja:'改句尾：ます、ました、ません', es:'改动词尾：tomo、tomé'},
 {n:'交互', q:'没听懂时怎么补救？', zh:'请再说一次', en:'Can you say that again?', ja:'もう一度お願いします', es:'¿Puede repetir, por favor?'},
 {n:'场合', q:'对谁要怎么说？', zh:'你／您', en:'Can I…?／Could I…?', ja:'普通体／敬语', es:'tú／usted'}
];
var LANG = {'en-US':'美式英文','ja-JP':'日文','es-MX':'西班牙文','id-ID':'印尼文'};
var LESSONS = [
{id:'c1', day:1, title:'先学会求救', task:'听不懂时，用三种语言请对方再说一次', steps:[
 {g:0,k:5,t:'info',h:'先想一想',p:['到了国外，对方说了一长串，你一个字也没听懂。这时候最需要哪一句话？','不是「你好」，是「请再说一次」。有了这一句，对话就不会断。','研究者比较十种语言，发现每一种都有一个短短的声音，像英文的 Huh?，用来表示「我没听清楚」。全世界的人都会听不懂，所以全世界的语言都准备了补救的话。']},
 {g:1,k:5,t:'info',h:'听听看',p:['每一句先听两遍，不必急着说。'],lines:[['en-US','Can you say that again?','你可以再说一次吗？'],['ja-JP','もう一度お願いします。','麻烦再一次。','mō ichido onegaishimasu'],['es-MX','¿Puede repetir, por favor?','可以请您重复吗？','PWEH-deh rreh-peh-TEER, por fah-BOR']]},
 {g:1,k:5,t:'quiz',q:'刚才播的是哪一种语言？',play:['ja-JP','もう一度お願いします。'],o:['日文','西班牙文','美式英文'],w:'日文每个音节长短很平均，像打拍子。'},
 {g:1,k:5,t:'quiz',x:1,q:'这一句呢？',play:['es-MX','¿Puede repetir, por favor?'],o:['西班牙文','日文','美式英文'],w:'por favor 就是「请」。'},
 {g:2,k:5,t:'say',l:['en-US','Can you say that again?','你可以再说一次吗？'],tip:'把 again 说清楚，前面轻轻带过。'},
 {g:2,k:5,t:'say',l:['ja-JP','もう一度お願いします。','麻烦再一次。','mō ichido onegaishimasu'],tip:'mō 拉长一拍。'},
 {g:2,k:5,t:'say',x:1,l:['es-MX','¿Puede repetir, por favor?','可以请您重复吗？','PWEH-deh rreh-peh-TEER, por fah-BOR'],tip:'重音放在大写的地方。'},
 {g:3,k:5,t:'quiz',q:'看到这句话，它是什么意思？',show:'Can you say that again?',o:['你可以再说一次吗？','你可以帮我拍照吗？','你明天会再来吗？'],w:'again 是「再一次」。先认得这个字，整句就好猜了。'},
 {g:4,k:5,t:'talk',id:'rescue'}
]},
{id:'c2', day:2, title:'用耳朵找新声音', task:'分辨三组中文里没有的声音差别', steps:[
 {g:0,k:5,t:'recall',l:['en-US','Can you say that again?','你可以再说一次吗？']},
 {g:0,k:5,t:'recall',x:1,l:['ja-JP','もう一度お願いします。','麻烦再一次。','mō ichido onegaishimasu']},
 {g:0,k:0,t:'info',h:'为什么听不出来',p:['中文用声调分辨「妈、麻、马、骂」。外国朋友刚开始听，会觉得四个都一样。','我们听外语也是如此。不是耳朵不好，是还没有人告诉耳朵「这里有差别」。','所以先练听，再练说。']},
 {g:1,k:0,t:'info',h:'英文：松与紧',p:['ship 的元音短而放松，sheep 的元音长而用力，嘴角往两边拉。'],lines:[['en-US','ship','船'],['en-US','sheep','羊']]},
 {g:1,k:0,t:'quiz',q:'你听到哪一个？',play:['en-US','sheep',1],o:['sheep（羊）','ship（船）'],w:'嘴角往两边拉，声音比较长。'},
 {g:1,k:0,t:'quiz',q:'换一个人说，你听到哪一个？',play:['en-US','ship',2],o:['ship（船）','sheep（羊）'],w:'短、放松，像轻轻说「一」又马上停住。'},
 {g:1,k:0,t:'quiz',x:1,q:'再换一个人，你听到哪一个？',play:['en-US','sheep',3],o:['sheep（羊）','ship（船）'],w:'每个人的嗓音不同，但松紧的差别一样在。'},
 {g:1,k:0,t:'info',h:'日文：长与短',p:['多拉长一拍，阿姨就变成奶奶。'],lines:[['ja-JP','おばさん','阿姨','obasan'],['ja-JP','おばあさん','奶奶','obāsan']]},
 {g:1,k:0,t:'quiz',q:'你听到阿姨还是奶奶？',play:['ja-JP','おばあさん',1],o:['奶奶（obāsan）','阿姨（obasan）'],w:'ba 后面多停了一拍。'},
 {g:1,k:0,t:'info',x:1,h:'西班牙文：弹一下与弹很多下',p:['pero 的 r 舌尖轻弹一下，perro 的 rr 连续弹动。'],lines:[['es-MX','pero','但是'],['es-MX','perro','狗']]},
 {g:2,k:0,t:'say',l:['en-US','ship, sheep','船、羊'],tip:'ship 放松，sheep 微笑。录下来，听自己有没有差别。'},
 {g:2,k:0,t:'say',x:1,l:['ja-JP','おばさん、おばあさん','阿姨、奶奶','obasan, obāsan'],tip:'用手打拍子：四拍、五拍。'},
 {g:3,k:0,t:'quiz',q:'哪一个字念起来比较长、嘴角要拉开？',show:'ship　sheep',o:['sheep','ship'],w:'英文里 ee 常常就是这个长而紧的声音。'},
 {g:4,k:0,t:'quiz',q:'任务：牧场主人指着远方说了一句话。他看到什么？',play:['en-US','Look at the sheep!',2],o:['羊','船'],w:'过关！你的耳朵已经找到新声音了。'}
]},
{id:'c3', day:3, title:'十个马上能用的词块', task:'用三种语言打招呼、道谢、道歉', steps:[
 {g:0,k:0,t:'quiz',q:'复习：你听到哪一个？',play:['en-US','ship',1],o:['ship（船）','sheep（羊）'],w:'短、放松。'},
 {g:0,k:5,t:'recall',l:['es-MX','¿Puede repetir, por favor?','可以请您重复吗？','PWEH-deh rreh-peh-TEER, por fah-BOR']},
 {g:0,k:2,t:'info',h:'什么是词块',p:['我们说「不好意思」时，不会先想「不」、「好」、「意思」，整句一起出来。','每种语言都有这种一整块的话。整块学、整块用，比背单字再拼起来快得多。']},
 {g:1,k:2,t:'info',h:'打招呼',p:[],lines:[['en-US','Hi!','嗨！'],['ja-JP','こんにちは。','你好。','konnichiwa'],['es-MX','¡Hola!','你好！','OH-lah（h 不发音）']]},
 {g:1,k:2,t:'info',h:'道谢',p:[],lines:[['en-US','Thank you.','谢谢。'],['ja-JP','ありがとうございます。','谢谢您。','arigatō gozaimasu'],['es-MX','Gracias.','谢谢。','GRAH-syahs']]},
 {g:1,k:2,t:'info',h:'道歉与借过',p:['日文的すみません很好用：道歉、借过、叫服务生都可以。'],lines:[['en-US','Excuse me.','不好意思（借过、请问）。'],['ja-JP','すみません。','不好意思。','sumimasen'],['es-MX','Perdón.','抱歉。','pehr-DOHN']]},
 {g:1,k:2,t:'quiz',q:'对方说了什么？',play:['es-MX','Gracias.'],o:['谢谢','你好','抱歉'],w:'Gracias 就是谢谢。'},
 {g:2,k:2,t:'say',l:['en-US','Thank you. Have a nice day!','谢谢，祝你有美好的一天！'],tip:'th 的舌尖轻碰上排牙齿，慢慢送气。'},
 {g:2,k:2,t:'say',l:['ja-JP','ありがとうございます。','谢谢您。','arigatō gozaimasu'],tip:'说的时候微微点头，会更自然。'},
 {g:2,k:2,t:'say',x:1,l:['es-MX','¡Hola! Gracias.','你好！谢谢。','OH-lah, GRAH-syahs'],tip:'hola 的 h 不出声。'},
 {g:3,k:2,t:'quiz',q:'你在街上不小心碰到人，该看哪一张卡？',o:['Excuse me.','Thank you.','Hi!'],w:'碰到人还可以说 Sorry。'},
 {g:4,k:6,t:'quiz',q:'任务：日本店员把找零交给你。你要说哪一句？',o:['ありがとうございます。','すみません。','こんにちは。'],w:'过关！同一个需要，只要换一块词块。'}
]},
{id:'c4', day:4, title:'谁、做、什么', task:'把同一句话排成三种语言的顺序', steps:[
 {g:0,k:2,t:'recall',l:['ja-JP','ありがとうございます。','谢谢您。','arigatō gozaimasu']},
 {g:0,k:2,t:'recall',l:['en-US','Excuse me.','不好意思（借过、请问）。']},
 {g:0,k:3,t:'info',h:'一句话的骨架',p:['大多数句子都要回答：谁？做？什么？','「我、喝、咖啡」三块积木都在，只是每种语言排队的方式不同。']},
 {g:1,k:3,t:'info',h:'听听三种排法',p:['日文把动作放在最后，所以听日文要听到句尾。'],lines:[['en-US','I drink coffee.','我・喝・咖啡'],['es-MX','Yo tomo café.','我・喝・咖啡','yoh TOH-moh kah-FEH'],['ja-JP','私はコーヒーを飲みます。','我・咖啡・喝','watashi wa kōhī o nomimasu']]},
 {g:2,k:3,t:'order',q:'排出英文：我喝咖啡',l:['en-US','I drink coffee.','我喝咖啡。'],a:['I','drink','coffee']},
 {g:2,k:3,t:'order',q:'排出日文：我喝咖啡',l:['ja-JP','私はコーヒーを飲みます。','我喝咖啡。','watashi wa kōhī o nomimasu'],a:['私は（我）','コーヒーを（咖啡）','飲みます（喝）']},
 {g:2,k:3,t:'order',x:1,q:'排出西班牙文：我喝咖啡',l:['es-MX','Yo tomo café.','我喝咖啡。','yoh TOH-moh kah-FEH'],a:['Yo（我）','tomo（喝）','café（咖啡）']},
 {g:2,k:3,t:'say',l:['en-US','I drink coffee. I drink tea.','我喝咖啡。我喝茶。'],tip:'换掉一块积木，就多一句话。'},
 {g:3,k:3,t:'quiz',q:'在日文句子里，「喝」在哪里？',show:'私はお茶を飲みます。',o:['最后面','最前面','中间'],w:'飲みます 在最后。お茶 是茶，所以这句是「我喝茶」。'},
 {g:4,k:3,t:'order',q:'任务：用英文告诉朋友「我吃米饭」',l:['en-US','I eat rice.','我吃米饭。'],a:['I','eat','rice']}
]},
{id:'c5', day:5, title:'昨天、不、吗', task:'找出三种语言把时间、否定、疑问藏在哪里', steps:[
 {g:0,k:3,t:'order',q:'复习：排出英文「我喝茶」',l:['en-US','I drink tea.','我喝茶。'],a:['I','drink','tea']},
 {g:0,k:2,t:'recall',x:1,l:['es-MX','Gracias.','谢谢。','GRAH-syahs']},
 {g:0,k:4,t:'info',h:'中文很省事',p:['我喝咖啡、我昨天喝咖啡、我不喝咖啡、你喝咖啡吗？「喝」从头到尾没有变。','别的语言会动手改字。知道它改哪里，就不必背整张文法表。']},
 {g:1,k:4,t:'info',h:'英文：换字，或请帮手',p:['过去式要换字：drink 变 drank。','否定和疑问请 do 来帮忙。'],lines:[['en-US','I drank coffee yesterday.','我昨天喝了咖啡。'],['en-US','I don’t drink coffee.','我不喝咖啡。'],['en-US','Do you drink coffee?','你喝咖啡吗？']]},
 {g:1,k:4,t:'info',h:'日文：全部藏在句尾',p:['ます、ました、ません、ますか：句尾一换，意思就换。'],lines:[['ja-JP','飲みました。','喝了。','nomimashita'],['ja-JP','飲みません。','不喝。','nomimasen'],['ja-JP','飲みますか。','喝吗？','nomimasu ka']]},
 {g:1,k:4,t:'info',x:1,h:'西班牙文：改动词尾巴',p:['tomo 是我现在喝，tomé 是我那时喝了。否定只要在前面加 no。'],lines:[['es-MX','Ayer tomé café.','昨天我喝了咖啡。','ah-YEHR toh-MEH kah-FEH'],['es-MX','No tomo café.','我不喝咖啡。','noh TOH-moh kah-FEH']]},
 {g:1,k:4,t:'quiz',q:'他喝不喝咖啡？',play:['en-US','I don’t drink coffee.',1],o:['不喝','喝','昨天喝了'],w:'听到 don’t 就是「不」。'},
 {g:2,k:4,t:'say',l:['en-US','I don’t drink coffee.','我不喝咖啡。'],tip:'don’t 说重一点，对方才不会听错。'},
 {g:2,k:4,t:'say',l:['en-US','Do you drink coffee?','你喝咖啡吗？'],tip:'句尾的语调往上扬。'},
 {g:3,k:4,t:'quiz',q:'这句日文是什么意思？看句尾。',show:'コーヒーを飲みました。',o:['喝了咖啡','不喝咖啡','喝咖啡吗？'],w:'句尾是 ました，表示已经做了。'},
 {g:4,k:4,t:'quiz',q:'任务：朋友问 Do you drink coffee? 你不喝。怎么回答？',o:['No, I don’t.','Yes, I drank.','Do you?'],w:'过关！时间、否定、疑问，每种语言都要处理，只是藏的地方不同。'}
]},
{id:'c6', day:6, title:'读懂五个招牌', task:'看懂出口、营业中、洗手间', steps:[
 {g:0,k:4,t:'recall',l:['en-US','I don’t drink coffee.','我不喝咖啡。']},
 {g:0,k:4,t:'recall',x:1,l:['en-US','Do you drink coffee?','你喝咖啡吗？']},
 {g:0,k:1,t:'info',h:'文本是声音的照片',p:['有的文本拍下声音，例如英文本母和日文假名。有的文本拍下意思，例如汉字。','日文两种都用。你本来就认得汉字，所以日文招牌已经懂了一半。']},
 {g:1,k:1,t:'info',h:'出口',p:['同一个意思，三张照片。'],lines:[['en-US','EXIT','出口'],['ja-JP','出口','出口','deguchi'],['es-MX','SALIDA','出口','sah-LEE-dah']]},
 {g:1,k:1,t:'info',h:'营业中与洗手间',p:['美国人说 restroom，家里的才常说 bathroom。'],lines:[['en-US','OPEN','营业中'],['en-US','RESTROOM','洗手间'],['ja-JP','お手洗い','洗手间','otearai'],['es-MX','ABIERTO','营业中','ah-BYEHR-toh'],['es-MX','BAÑOS','洗手间','BAH-nyohs']]},
 {g:2,k:1,t:'say',l:['en-US','Where’s the restroom?','洗手间在哪里？'],tip:'rest 说重一点。这一句出国一定用得到。'},
 {g:3,k:1,t:'quiz',q:'这是什么地方？',sign:'EXIT',o:['出口','入口','洗手间'],w:'EXIT，出口。'},
 {g:3,k:1,t:'quiz',q:'这家店现在可以进去吗？',sign:'ABIERTO',o:['可以，营业中','不行，已打烊'],w:'ABIERTO，营业中。'},
 {g:3,k:1,t:'quiz',q:'急着找洗手间，该走哪里？',sign:'お手洗い',o:['就是这里','这是出口','这是收银台'],w:'お手洗い，字面是「洗手」。'},
 {g:3,k:1,t:'quiz',x:1,q:'这是什么地方？',sign:'SALIDA',o:['出口','洗手间','车站'],w:'SALIDA，出口。'},
 {g:4,k:1,t:'quiz',q:'任务：你在美国的餐厅，想找洗手间。跟着哪一个招牌走？',o:['RESTROOM','EXIT','OPEN'],w:'过关！五个招牌都认得了。'}
]},
{id:'c7', day:7, title:'打开一种没学过的语言', task:'用七把钥匙拆解印尼文', steps:[
 {g:0,k:5,t:'recall',l:['en-US','Where’s the restroom?','洗手间在哪里？']},
 {g:0,k:3,t:'info',h:'今天换你当侦探',p:['接下来是印尼文，你应该没有学过。不要背，用钥匙去开。'],lines:[['id-ID','Saya minum kopi.','我喝咖啡。','sa-ya mi-num ko-pi'],['id-ID','Saya minum teh.','我喝茶。','sa-ya mi-num teh']]},
 {g:1,k:3,t:'quiz',q:'鑰匙四・語序：比较两句，minum 是什么意思？',show:'Saya minum kopi.　Saya minum teh.',o:['喝','我','咖啡'],w:'两句都有、位置在中间的就是动作。印尼文和中文一样是「我・喝・咖啡」。'},
 {g:1,k:4,t:'quiz',q:'鑰匙五・變化：多了 tidak，意思是「我不喝咖啡」。tidak 是？',show:'Saya tidak minum kopi.',play:['id-ID','Saya tidak minum kopi.'],o:['不','昨天','吗'],w:'放在动作前面，和中文的「不」一样。'},
 {g:1,k:4,t:'quiz',q:'这句是「昨天我喝咖啡」。动作 minum 有没有变？',show:'Kemarin saya minum kopi.',play:['id-ID','Kemarin saya minum kopi.'],o:['没有变','变了'],w:'只加上 kemarin（昨天），动作不变，又和中文一样。'},
 {g:2,k:2,t:'say',l:['id-ID','Terima kasih.','谢谢。','tə-ri-ma ka-sih'],tip:'鑰匙三・詞塊：整块说。'},
 {g:2,k:5,t:'say',x:1,l:['id-ID','Maaf, bisa diulang?','抱歉，可以重复吗？','ma-af, bi-sa di-u-lang'],tip:'鑰匙六・互動：先带走求救句。'},
 {g:3,k:1,t:'quiz',q:'鑰匙二・文字：印尼文用什么写？',show:'Saya minum teh.',o:['和英文一样的字母','汉字','假名'],w:'而且念法很规则，看到就几乎能念。'},
 {g:4,k:3,t:'order',q:'任务：说出「我不喝茶」',l:['id-ID','Saya tidak minum teh.','我不喝茶。','sa-ya ti-dak mi-num teh'],a:['Saya','tidak','minum','teh']},
 {g:4,k:6,t:'plan',h:'我的学习清单',p:'选一种你最想学的语言，写下你想先弄懂的事。写一两格就可以，会存在这支手机里。'}
]}
];
