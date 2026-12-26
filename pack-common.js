/* 語言包：七天共通課。改課文只動這個檔，不必動 app.js。
   g=五步(想聽講看行)  k=七鑰編號0-6  x=1 表示10分鐘版會略過
   lines=[語言, 原文, 中文, 讀音]；選擇題第一個選項是正解，畫面會自動打亂 */
var KEYS = [
 {n:'聲音', q:'哪些聲音會改變意思？', zh:'聲調：媽／馬', en:'母音鬆緊：ship／sheep', ja:'長短音：おばさん／おばあさん', ko:'鬆音與緊音：달／딸'},
 {n:'文字', q:'聲音怎麼寫下來？', zh:'一字一音節', en:'26 個字母，有例外', ja:'漢字加兩套假名', ko:'拼音方塊字，一塊一個音節：한글'},
 {n:'詞塊', q:'哪些話總是整句出現？', zh:'不好意思', en:'Can I get…?', ja:'すみません', ko:'주세요（請給我）'},
 {n:'語序', q:'誰、做、什麼，怎麼排？', zh:'我喝咖啡', en:'I drink coffee', ja:'我、咖啡、喝', ko:'我、咖啡、喝（和日文一樣）'},
 {n:'變化', q:'時間、否定、疑問藏在哪裡？', zh:'加字：了、不、嗎', en:'換字或加助動詞：drank、don’t、do', ja:'改句尾：ます、ました、ません', ko:'改句尾：마셔요、마셨어요'},
 {n:'互動', q:'沒聽懂時怎麼補救？', zh:'請再說一次', en:'Can you say that again?', ja:'もう一度お願いします', ko:'다시 한번 말해 주세요'},
 {n:'場合', q:'對誰要怎麼說？', zh:'你／您', en:'Can I…?／Could I…?', ja:'普通體／敬語', ko:'반말（半語）／존댓말（敬語）'}
];
var LANG = {'en-US':'美式英文','ja-JP':'日文','ko-KR':'韓文','id-ID':'印尼文'};
var LESSONS = [
{id:'c1', day:1, title:'先學會求救', task:'聽不懂時，用三種語言請對方再說一次', steps:[
 {g:0,k:5,t:'info',h:'先想一想',p:['到了國外，對方說了一長串，你一個字也沒聽懂。這時候最需要哪一句話？','不是「你好」，是「請再說一次」。有了這一句，對話就不會斷。','研究者比較十種語言，發現每一種都有一個短短的聲音，像英文的 Huh?，用來表示「我沒聽清楚」。全世界的人都會聽不懂，所以全世界的語言都準備了補救的話。']},
 {g:1,k:5,t:'info',h:'聽聽看',p:['每一句先聽兩遍，不必急著說。'],lines:[['en-US','Can you say that again?','你可以再說一次嗎？'],['ja-JP','もう一度お願いします。','麻煩再一次。','mō ichido onegaishimasu'],['ko-KR','다시 한번 말해 주세요.','請再說一次。','da-si han-beon mal-hae ju-se-yo']]},
 {g:1,k:5,t:'quiz',q:'剛才播的是哪一種語言？',play:['ja-JP','もう一度お願いします。'],o:['日文','韓文','美式英文'],w:'日文每個音節長短很平均，像打拍子。'},
 {g:1,k:5,t:'quiz',x:1,q:'這一句呢？',play:['ko-KR','다시 한번 말해 주세요.'],o:['韓文','日文','美式英文'],w:'句尾的 주세요（ju-se-yo）就是「請給我、請幫我」，韓文裡常常聽到。'},
 {g:2,k:5,t:'say',l:['en-US','Can you say that again?','你可以再說一次嗎？'],tip:'把 again 說清楚，前面輕輕帶過。'},
 {g:2,k:5,t:'say',l:['ja-JP','もう一度お願いします。','麻煩再一次。','mō ichido onegaishimasu'],tip:'mō 拉長一拍。'},
 {g:2,k:5,t:'say',x:1,l:['ko-KR','다시 한번 말해 주세요.','請再說一次。','da-si han-beon mal-hae ju-se-yo'],tip:'句尾的 요（yo）表示客氣，不要漏掉。'},
 {g:3,k:5,t:'quiz',q:'看到這句話，它是什麼意思？',show:'Can you say that again?',o:['你可以再說一次嗎？','你可以幫我拍照嗎？','你明天會再來嗎？'],w:'again 是「再一次」。先認得這個字，整句就好猜了。'},
 {g:4,k:5,t:'talk',id:'rescue'}
]},
{id:'c2', day:2, title:'用耳朵找新聲音', task:'分辨三組中文裡沒有的聲音差別', steps:[
 {g:0,k:5,t:'recall',l:['en-US','Can you say that again?','你可以再說一次嗎？']},
 {g:0,k:5,t:'recall',x:1,l:['ja-JP','もう一度お願いします。','麻煩再一次。','mō ichido onegaishimasu']},
 {g:0,k:0,t:'info',h:'為什麼聽不出來',p:['中文用聲調分辨「媽、麻、馬、罵」。外國朋友剛開始聽，會覺得四個都一樣。','我們聽外語也是如此。不是耳朵不好，是還沒有人告訴耳朵「這裡有差別」。','所以先練聽，再練說。']},
 {g:1,k:0,t:'info',h:'英文：鬆與緊',p:['ship 的母音短而放鬆，sheep 的母音長而用力，嘴角往兩邊拉。'],lines:[['en-US','ship','船'],['en-US','sheep','羊']]},
 {g:1,k:0,t:'quiz',q:'你聽到哪一個？',play:['en-US','sheep',1],o:['sheep（羊）','ship（船）'],w:'嘴角往兩邊拉，聲音比較長。'},
 {g:1,k:0,t:'quiz',q:'換一個人說，你聽到哪一個？',play:['en-US','ship',2],o:['ship（船）','sheep（羊）'],w:'短、放鬆，像輕輕說「一」又馬上停住。'},
 {g:1,k:0,t:'quiz',x:1,q:'再換一個人，你聽到哪一個？',play:['en-US','sheep',3],o:['sheep（羊）','ship（船）'],w:'每個人的嗓音不同，但鬆緊的差別一樣在。'},
 {g:1,k:0,t:'info',h:'日文：長與短',p:['多拉長一拍，阿姨就變成奶奶。'],lines:[['ja-JP','おばさん','阿姨','obasan'],['ja-JP','おばあさん','奶奶','obāsan']]},
 {g:1,k:0,t:'quiz',q:'你聽到阿姨還是奶奶？',play:['ja-JP','おばあさん',1],o:['奶奶（obāsan）','阿姨（obasan）'],w:'ba 後面多停了一拍。'},
 {g:1,k:0,t:'info',x:1,h:'韓文：放鬆與繃緊',p:['달 的開頭放鬆；딸 的開頭先繃緊喉嚨再發音，不送氣。'],lines:[['ko-KR','달','月亮','dal'],['ko-KR','딸','女兒','ttal']]},
 {g:2,k:0,t:'say',l:['en-US','ship, sheep','船、羊'],tip:'ship 放鬆，sheep 微笑。錄下來，聽自己有沒有差別。'},
 {g:2,k:0,t:'say',x:1,l:['ja-JP','おばさん、おばあさん','阿姨、奶奶','obasan, obāsan'],tip:'用手打拍子：四拍、五拍。'},
 {g:3,k:0,t:'quiz',q:'哪一個字唸起來比較長、嘴角要拉開？',show:'ship　sheep',o:['sheep','ship'],w:'英文裡 ee 常常就是這個長而緊的聲音。'},
 {g:4,k:0,t:'quiz',q:'任務：牧場主人指著遠方說了一句話。他看到什麼？',play:['en-US','Look at the sheep!',2],o:['羊','船'],w:'過關！你的耳朵已經找到新聲音了。'}
]},
{id:'c3', day:3, title:'十個馬上能用的詞塊', task:'用三種語言打招呼、道謝、道歉', steps:[
 {g:0,k:0,t:'quiz',q:'複習：你聽到哪一個？',play:['en-US','ship',1],o:['ship（船）','sheep（羊）'],w:'短、放鬆。'},
 {g:0,k:5,t:'recall',l:['ko-KR','다시 한번 말해 주세요.','請再說一次。','da-si han-beon mal-hae ju-se-yo']},
 {g:0,k:2,t:'info',h:'什麼是詞塊',p:['我們說「不好意思」時，不會先想「不」、「好」、「意思」，整句一起出來。','每種語言都有這種一整塊的話。整塊學、整塊用，比背單字再拼起來快得多。']},
 {g:1,k:2,t:'info',h:'打招呼',p:[],lines:[['en-US','Hi!','嗨！'],['ja-JP','こんにちは。','你好。','konnichiwa'],['ko-KR','안녕하세요.','您好。','an-nyeong-ha-se-yo']]},
 {g:1,k:2,t:'info',h:'道謝',p:[],lines:[['en-US','Thank you.','謝謝。'],['ja-JP','ありがとうございます。','謝謝您。','arigatō gozaimasu'],['ko-KR','감사합니다.','謝謝您。','gam-sa-ham-ni-da']]},
 {g:1,k:2,t:'info',h:'道歉與借過',p:['日文的すみません很好用：道歉、借過、叫服務生都可以。'],lines:[['en-US','Excuse me.','不好意思（借過、請問）。'],['ja-JP','すみません。','不好意思。','sumimasen'],['ko-KR','죄송합니다.','對不起。','joe-song-ham-ni-da']]},
 {g:1,k:2,t:'quiz',q:'對方說了什麼？',play:['ko-KR','감사합니다.'],o:['謝謝','你好','對不起'],w:'감사（gam-sa）來自漢字「感謝」，聽起來很像吧？'},
 {g:2,k:2,t:'say',l:['en-US','Thank you. Have a nice day!','謝謝，祝你有美好的一天！'],tip:'th 的舌尖輕碰上排牙齒，慢慢送氣。'},
 {g:2,k:2,t:'say',l:['ja-JP','ありがとうございます。','謝謝您。','arigatō gozaimasu'],tip:'說的時候微微點頭，會更自然。'},
 {g:2,k:2,t:'say',x:1,l:['ko-KR','안녕하세요. 감사합니다.','您好。謝謝您。','an-nyeong-ha-se-yo. gam-sa-ham-ni-da'],tip:'합니다 連起來唸成 ham-ni-da，中間的 b 變成 m。'},
 {g:3,k:2,t:'quiz',q:'你在街上不小心碰到人，該看哪一張卡？',o:['Excuse me.','Thank you.','Hi!'],w:'碰到人還可以說 Sorry。'},
 {g:4,k:6,t:'quiz',q:'任務：日本店員把找零交給你。你要說哪一句？',o:['ありがとうございます。','すみません。','こんにちは。'],w:'過關！同一個需要，只要換一塊詞塊。'}
]},
{id:'c4', day:4, title:'誰、做、什麼', task:'把同一句話排成三種語言的順序', steps:[
 {g:0,k:2,t:'recall',l:['ja-JP','ありがとうございます。','謝謝您。','arigatō gozaimasu']},
 {g:0,k:2,t:'recall',l:['en-US','Excuse me.','不好意思（借過、請問）。']},
 {g:0,k:3,t:'info',h:'一句話的骨架',p:['大多數句子都要回答：誰？做？什麼？','「我、喝、咖啡」三塊積木都在，只是排隊的方式會隨語言改變。']},
 {g:1,k:3,t:'info',h:'聽聽三種語言怎麼排',p:['日文和韓文的順序一樣，都把動作放在最後，所以一定要聽到句尾。學會其中一種，另一種就容易多了。'],lines:[['en-US','I drink coffee.','我・喝・咖啡'],['ja-JP','私はコーヒーを飲みます。','我・咖啡・喝','watashi wa kōhī o nomimasu'],['ko-KR','저는 커피를 마셔요.','我・咖啡・喝','jeo-neun keo-pi-reul ma-syeo-yo']]},
 {g:2,k:3,t:'order',q:'排出英文：我喝咖啡',l:['en-US','I drink coffee.','我喝咖啡。'],a:['I','drink','coffee']},
 {g:2,k:3,t:'order',q:'排出日文：我喝咖啡',l:['ja-JP','私はコーヒーを飲みます。','我喝咖啡。','watashi wa kōhī o nomimasu'],a:['私は（我）','コーヒーを（咖啡）','飲みます（喝）']},
 {g:2,k:3,t:'order',x:1,q:'排出韓文：我喝咖啡',l:['ko-KR','저는 커피를 마셔요.','我喝咖啡。','jeo-neun keo-pi-reul ma-syeo-yo'],a:['저는（我）','커피를（咖啡）','마셔요（喝）']},
 {g:2,k:3,t:'say',l:['en-US','I drink coffee. I drink tea.','我喝咖啡。我喝茶。'],tip:'換掉一塊積木，就多一句話。'},
 {g:3,k:3,t:'quiz',q:'在日文句子裡，「喝」在哪裡？',show:'私はお茶を飲みます。',o:['最後面','最前面','中間'],w:'飲みます 在最後。お茶 是茶，所以這句是「我喝茶」。'},
 {g:4,k:3,t:'order',q:'任務：用英文告訴朋友「我吃米飯」',l:['en-US','I eat rice.','我吃米飯。'],a:['I','eat','rice']}
]},
{id:'c5', day:5, title:'昨天、不、嗎', task:'找出三種語言把時間、否定、疑問藏在哪裡', steps:[
 {g:0,k:3,t:'order',q:'複習：排出英文「我喝茶」',l:['en-US','I drink tea.','我喝茶。'],a:['I','drink','tea']},
 {g:0,k:2,t:'recall',x:1,l:['ko-KR','감사합니다.','謝謝您。','gam-sa-ham-ni-da']},
 {g:0,k:4,t:'info',h:'中文很省事',p:['我喝咖啡、我昨天喝咖啡、我不喝咖啡、你喝咖啡嗎？「喝」從頭到尾沒有變。','別的語言會動手改字。知道它改哪裡，就不必背整張文法表。']},
 {g:1,k:4,t:'info',h:'英文：換字，或請幫手',p:['過去式要換字：drink 變 drank。','否定和疑問請 do 來幫忙。'],lines:[['en-US','I drank coffee yesterday.','我昨天喝了咖啡。'],['en-US','I don’t drink coffee.','我不喝咖啡。'],['en-US','Do you drink coffee?','你喝咖啡嗎？']]},
 {g:1,k:4,t:'info',h:'日文：全部藏在句尾',p:['ます、ました、ません、ますか：句尾一換，意思就換。'],lines:[['ja-JP','飲みました。','喝了。','nomimashita'],['ja-JP','飲みません。','不喝。','nomimasen'],['ja-JP','飲みますか。','喝嗎？','nomimasu ka']]},
 {g:1,k:4,t:'info',x:1,h:'韓文：也藏在句尾',p:['마셔요 是「喝」，마셨어요 是「喝了」，和日文一樣改句尾。','否定可以在動作前面加 안，和中文的「不」位置相同。'],lines:[['ko-KR','어제 커피를 마셨어요.','昨天喝了咖啡。','eo-je keo-pi-reul ma-syeo-sseo-yo'],['ko-KR','커피를 안 마셔요.','不喝咖啡。','keo-pi-reul an ma-syeo-yo']]},
 {g:1,k:4,t:'quiz',q:'他喝不喝咖啡？',play:['en-US','I don’t drink coffee.',1],o:['不喝','喝','昨天喝了'],w:'聽到 don’t 就是「不」。'},
 {g:2,k:4,t:'say',l:['en-US','I don’t drink coffee.','我不喝咖啡。'],tip:'don’t 說重一點，對方才不會聽錯。'},
 {g:2,k:4,t:'say',l:['en-US','Do you drink coffee?','你喝咖啡嗎？'],tip:'句尾的語調往上揚。'},
 {g:3,k:4,t:'quiz',q:'這句日文是什麼意思？看句尾。',show:'コーヒーを飲みました。',o:['喝了咖啡','不喝咖啡','喝咖啡嗎？'],w:'句尾是 ました，表示已經做了。'},
 {g:4,k:4,t:'quiz',q:'任務：朋友問 Do you drink coffee? 你不喝。怎麼回答？',o:['No, I don’t.','Yes, I drank.','Do you?'],w:'過關！時間、否定、疑問，每種語言都要處理，只是藏的地方不同。'}
]},
{id:'c6', day:6, title:'讀懂五個招牌', task:'看懂出口、營業中、洗手間', steps:[
 {g:0,k:4,t:'recall',l:['en-US','I don’t drink coffee.','我不喝咖啡。']},
 {g:0,k:4,t:'recall',x:1,l:['en-US','Do you drink coffee?','你喝咖啡嗎？']},
 {g:0,k:1,t:'info',h:'文字是聲音的照片',p:['有的文字拍下聲音，例如英文字母、日文假名和韓文。有的文字拍下意思，例如漢字。','日文兩種都用。你本來就認得漢字，所以日文招牌已經懂了一半。','韓文看起來陌生，其實是把兩三個拼音疊成一塊字。很多詞還是從漢字來的，聽聲音就猜得到。']},
 {g:1,k:1,t:'info',h:'出口',p:['同一個意思，三張照片。'],lines:[['en-US','EXIT','出口'],['ja-JP','出口','出口','deguchi'],['ko-KR','출구','出口（漢字「出口」的韓文讀音）','chul-gu']]},
 {g:1,k:1,t:'info',h:'營業中與洗手間',p:['美國人說 restroom，家裡的才常說 bathroom。'],lines:[['en-US','OPEN','營業中'],['en-US','RESTROOM','洗手間'],['ja-JP','お手洗い','洗手間','otearai'],['ko-KR','영업 중','營業中（漢字「營業中」的韓文讀音）','yeong-eop jung'],['ko-KR','화장실','洗手間（漢字「化妝室」的韓文讀音）','hwa-jang-sil']]},
 {g:2,k:1,t:'say',l:['en-US','Where’s the restroom?','洗手間在哪裡？'],tip:'rest 說重一點。這一句出國一定用得到。'},
 {g:3,k:1,t:'quiz',q:'這是什麼地方？',sign:'EXIT',o:['出口','入口','洗手間'],w:'EXIT，出口。'},
 {g:3,k:1,t:'quiz',q:'這家店現在可以進去嗎？',sign:'영업 중',o:['可以，營業中','不行，已打烊'],w:'영업 중，就是漢字「營業中」的韓文讀音。'},
 {g:3,k:1,t:'quiz',q:'急著找洗手間，該走哪裡？',sign:'お手洗い',o:['就是這裡','這是出口','這是收銀台'],w:'お手洗い，字面是「洗手」。'},
 {g:3,k:1,t:'quiz',x:1,q:'這是什麼地方？',sign:'출구',o:['出口','洗手間','車站'],w:'출구，就是漢字「出口」的韓文讀音。'},
 {g:4,k:1,t:'quiz',q:'任務：你在美國的餐廳，想找洗手間。跟著哪一個招牌走？',o:['RESTROOM','EXIT','OPEN'],w:'過關！五個招牌都認得了。'}
]},
{id:'c7', day:7, title:'打開一種沒學過的語言', task:'用七把鑰匙拆解印尼文', steps:[
 {g:0,k:5,t:'recall',l:['en-US','Where’s the restroom?','洗手間在哪裡？']},
 {g:0,k:3,t:'info',h:'今天換你當偵探',p:['接下來是印尼文，你應該沒有學過。不要背，用鑰匙去開。'],lines:[['id-ID','Saya minum kopi.','我喝咖啡。','sa-ya mi-num ko-pi'],['id-ID','Saya minum teh.','我喝茶。','sa-ya mi-num teh']]},
 {g:1,k:3,t:'quiz',q:'鑰匙四・語序：比較兩句，minum 是什麼意思？',show:'Saya minum kopi.　Saya minum teh.',o:['喝','我','咖啡'],w:'兩句都有、位置在中間的就是動作。印尼文和中文一樣是「我・喝・咖啡」。'},
 {g:1,k:4,t:'quiz',q:'鑰匙五・變化：多了 tidak，意思是「我不喝咖啡」。tidak 是？',show:'Saya tidak minum kopi.',play:['id-ID','Saya tidak minum kopi.'],o:['不','昨天','嗎'],w:'放在動作前面，和中文的「不」一樣。'},
 {g:1,k:4,t:'quiz',q:'這句是「昨天我喝咖啡」。動作 minum 有沒有變？',show:'Kemarin saya minum kopi.',play:['id-ID','Kemarin saya minum kopi.'],o:['沒有變','變了'],w:'只加上 kemarin（昨天），動作不變，又和中文一樣。'},
 {g:2,k:2,t:'say',l:['id-ID','Terima kasih.','謝謝。','tə-ri-ma ka-sih'],tip:'鑰匙三・詞塊：整塊說。'},
 {g:2,k:5,t:'say',x:1,l:['id-ID','Maaf, bisa diulang?','抱歉，可以重複嗎？','ma-af, bi-sa di-u-lang'],tip:'鑰匙六・互動：先帶走求救句。'},
 {g:3,k:1,t:'quiz',q:'鑰匙二・文字：印尼文用什麼寫？',show:'Saya minum teh.',o:['和英文一樣的字母','漢字','假名'],w:'而且唸法很規則，看到就幾乎能唸。'},
 {g:4,k:3,t:'order',q:'任務：說出「我不喝茶」',l:['id-ID','Saya tidak minum teh.','我不喝茶。','sa-ya ti-dak mi-num teh'],a:['Saya','tidak','minum','teh']},
 {g:4,k:6,t:'plan',h:'我的學習清單',p:'選一種你最想學的語言，寫下你想先弄懂的事。寫一兩格就可以，會存在這支手機裡。'}
]}
];
