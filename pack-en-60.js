/* 語言包：美式英文第 8–60 天（第 28 天在 pack-en-us.js）與選修課
   U(天數, 標題, 任務, [四句 "英文|中文"], 易混音 "A|中文|B|中文|訣竅", 對方身分,
     [對話 ">對方說|中文"、"<你說|中文"；*關鍵字* 說到就算過關，/ 分隔同義說法],
     聽力題 "問題|正解|錯|錯", 替換句 "句型{}|詞=中文|...", [閱讀題, 看到的字（# 開頭是招牌）, "正解|錯|錯", 說明], 選項) */
var SPECS = [], UNITS = [[1,7,'共通課：打開任何語言'],[8,13,'招呼與求救'],[14,20,'介紹自己'],[21,27,'數字、時間、金錢'],[28,34,'點餐'],[35,41,'問路與交通'],[42,48,'購物'],[49,55,'家人與日常'],[56,60,'總驗收']];
function U(d,t,k,ph,pair,who,dl,gist,swap,read,o){SPECS.push({d:d,t:t,k:k,ph:ph,pair:pair,who:who,dl:dl,gist:gist,swap:swap,read:read,o:o||{}});}

/* ===== 招呼與求救 ===== */
U(8,"早安，再見","和鄰居打招呼，再自然地道別",["Good morning!|早安！","How's it going?|最近好嗎？","See you later!|待會見！（再見）","Have a good day!|祝你有美好的一天！"],
"bag|包包|back|後面|字尾要停住。bag 的 g 輕輕震動，back 的 k 只有氣。","鄰居",
[">Good morning!|早安！","<*Good morning/hi/hello/hey*!|早安！",">How's it going?|最近好嗎？","<*Good/fine/great/well*, thanks.|很好，謝謝。",">Great! I have to run.|太好了！我得趕快走了。","<*See you/bye/have a good/later*!|待會見！"],
"鄰居為什麼要走了？|他有事要忙|他生病了|他聽不懂","Good {}!|morning=早安|afternoon=午安|evening=晚上好",["這張卡片適合什麼時候送？","Good morning! Have a good day!","早上|晚上睡前|生病時","morning 是早上。"]);
U(9,"你好嗎","回答「你好嗎」，再反問對方",["How are you?|你好嗎？","I'm good, thanks. And you?|我很好，謝謝。你呢？","Not bad.|還不錯。","I'm a little tired.|我有一點累。"],
"cap|帽子|cab|計程車|cab 的母音會稍微拉長一點。","同事",
[">Hey! How are you?|嗨！你好嗎？","<I'm *good/fine/ok/great/tired/well*, thanks. *And you/how about you/you*?|我很好，謝謝。你呢？",">I'm a little tired today.|我今天有點累。","<*Take care/oh/sorry/me too/rest*.|保重，好好休息。",">Thanks! See you.|謝謝！再見。","<*See you/bye/later*!|再見！"],
"同事今天怎麼樣？|有點累|很生氣|很餓","I'm {}.|good=很好|tired=累了|hungry=餓了|busy=很忙",["Amy 現在怎麼樣？","Hi! I'm a little tired today. And you? — Amy","有點累|很開心|在生氣","a little tired，有一點累。"]);
U(10,"請說慢一點","聽不懂時，讓對方放慢並重說",["Sorry, I don't understand.|抱歉，我聽不懂。","Please speak slowly.|請說慢一點。","Can you say that again?|你可以再說一次嗎？","Got it. Thank you.|我懂了，謝謝。"],
"can|可以|can't|不可以|肯定的 can 輕而短；否定的 can't 重而長，字尾突然停住。","櫃台人員",
[">You need to fill out this form and bring it to window six.|你需要填這張表，拿到六號窗口。","<Sorry, I *don't understand/slow/slowly/sorry/again*.|抱歉，我聽不懂。",">No problem. This form. Window six.|沒問題。這張表。六號窗口。","<*Window six/window 6/six/6*?|六號窗口？",">Yes, that's right.|對，沒錯。","<*Got it/thank/ok*. Thank you.|我懂了，謝謝。"],
"表格要拿到幾號窗口？|六號|四號|十號","Please {}.|speak slowly=說慢一點|write it down=寫下來|say it again=再說一次",["你該去哪裡？","#WINDOW 6","六號窗口|六樓|第六街","window 是窗口，也是窗戶。"]);
U(11,"這個怎麼說","問出一個東西的英文和拼法",["What's this called?|這個叫什麼？","How do you spell that?|怎麼拼？","What does it mean?|這是什麼意思？","How do you say it in English?|用英文怎麼說？"],
"bad|不好|bat|球棒；蝙蝠|bad 的母音拉長，字尾輕輕收住。","老師",
[">Hi! Do you have a question?|嗨！你有問題嗎？","<Yes. *What's this/what is this/called/say*?|有。這個叫什麼？",">It's an umbrella.|這是雨傘。","<How do you *spell* that?|怎麼拼？",">U-M-B-R-E-L-L-A.|U-M-B-R-E-L-L-A。","<*Got it/thank/umbrella*. Thank you.|我懂了，謝謝。"],
"學生問的東西是什麼？|雨傘|包包|雨衣","What's {} in English?|this=這個|that=那個|the word=這個字",["這個字是什麼？","#UMBRELLA","雨傘|帽子|手機","剛才老師拼給你聽過。"]);
U(12,"請幫我一下","開口請人幫一個小忙",["Excuse me, can you help me?|不好意思，你可以幫我嗎？","Can you take a picture for us?|你可以幫我們拍照嗎？","One more, please.|請再一張。","You're very kind.|你人真好。"],
"rope|繩子|robe|長袍；浴袍|字尾的 p 只有氣，b 會震動。","路人",
["<Excuse me, can you *help/take/picture/photo* me?|不好意思，你可以幫我嗎？",">Sure! What do you need?|當然！你需要什麼？","<Can you take a *picture/photo* for us?|你可以幫我們拍照嗎？",">Of course. Say cheese! Is this okay?|沒問題。笑一個！這張可以嗎？","<One *more/great/good/yes/perfect*, please.|請再一張。",">Here you go.|給你。","<*Thank you/thank/kind*! You're very kind.|謝謝！你人真好。"],
"他請路人做什麼？|拍照|帶路|借錢","Can you {}?|help me=幫我|take a picture=拍照|open the door=開門|wait a minute=等一下",["這裡可以拍照嗎？","#NO PHOTOS","不可以|可以|要付錢","NO 加上名詞，就是禁止。"]);
U(13,"單元驗收：不讓對話斷掉","在圖書館聽不懂時，讓對話繼續到辦完事",["I'm looking for a book.|我在找一本書。","Where should I go?|我該去哪裡？","Can you show me?|你可以帶我看嗎？","That's very helpful.|這幫了大忙。"],
"seat|座位|seed|種子|seed 的母音比較長。","館員",
[">Good afternoon. How can I help you?|午安。有什麼可以幫忙的？","<Hi. I'm looking for a *book*.|嗨，我在找一本書。",">Children's books are upstairs, and English books are in the back by the window.|童書在樓上，英文書在後面靠窗。","<Sorry, can you say that *again/slow/slowly*?|抱歉，可以再說一次嗎？",">English books are in the back.|英文書在後面。","<Can you *show/back* me?|你可以帶我看嗎？",">Sure. Follow me.|好，跟我來。","<*Thank you/thank/helpful*. That's very helpful.|謝謝，這幫了大忙。"],
"英文書在哪裡？|後面|樓上|門口","I'm looking for {}.|a book=一本書|my phone=我的手機|the restroom=洗手間",["這裡要注意什麼？","#QUIET PLEASE","保持安靜|不能進入|小心地滑","quiet 是安靜。"],{exam:1});

/* ===== 介紹自己 ===== */
U(14,"我的名字","說出名字，並問對方的名字",["My name is Mei Lin.|我的名字是林美。","Please call me Mei.|請叫我美。","What's your name?|你叫什麼名字？","Nice to meet you.|很高興認識你。"],
"live|住|leave|離開|live 短而放鬆，leave 長、嘴角拉開。","新朋友",
[">Hi, I'm David. What's your name?|嗨，我是大衛。你叫什麼名字？","<*My name/I'm/call me* is Mei Lin.|我的名字是林美。",">Sorry, how do you say that?|抱歉，怎麼唸？","<Please *call me/Mei/it's* Mei.|請叫我美。",">Nice to meet you, Mei!|很高興認識你，美！","<*Nice to meet/you too* you, too.|我也很高興認識你。"],
"新朋友叫什麼名字？|David|Daniel|Mei","Please call me {}.|Mei=美|Grace=恩慈（英文名）|Mr. Chen=陳先生",["這是誰的名牌？","HELLO, MY NAME IS\nGRACE","Grace|Hello|沒有寫","名字寫在最下面。"]);
U(15,"我從哪裡來","說出來自哪裡、住在哪裡",["Where are you from?|你從哪裡來？","I'm from Taiwan.|我來自台灣。","I live in Taipei.|我住在台北。","It's a beautiful place.|那是很美的地方。"],
"fill|填滿|feel|感覺|fill 放鬆，feel 用力拉長。","鄰座乘客",
[">Hi there! Where are you from?|你好！你從哪裡來？","<I'm *from* Taiwan.|我來自台灣。",">Oh, nice! Do you live in Taipei?|喔，真好！你住在台北嗎？","<*Yes/no/live*, I live in Taipei.|對，我住在台北。",">What's it like there?|那裡怎麼樣？","<It's a *beautiful/nice/great/good/busy* place.|那是很美的地方。",">I'd love to visit!|我好想去看看！","<You're *welcome/come/please* anytime.|隨時歡迎你來。"],
"乘客想做什麼？|去台灣看看|換座位|學中文","I live in {}.|Taipei=台北|a small town=小鎮|the city=城市裡",["Ken 住在哪裡？","I'm Ken. I'm from Japan, but I live in New York.","紐約|日本|台灣","from 是來自，live in 是現在住在。"]);
U(16,"我的工作","說出你做什麼，也問對方",["What do you do?|你做什麼工作？","I'm a teacher.|我是老師。","I work at a hospital.|我在醫院工作。","I'm retired.|我退休了。"],
"it|它|eat|吃|it 短，eat 長。","聚會上的客人",
[">So, what do you do?|你做什麼工作呢？","<I'm *a/an/retired/work* teacher.|我是老師。",">That's wonderful. Do you like it?|真棒。你喜歡嗎？","<*Yes/like/love/no*, I love it.|喜歡，我很喜歡。",">Good for you!|真好！","<What do you *do/about you*?|你做什麼工作？",">I'm a nurse.|我是護理師。","<That's *great/wonderful/nice/good/hard*!|真了不起！"],
"客人做什麼工作？|護理師|老師|廚師","I'm {}.|a teacher=老師|an engineer=工程師|a homemaker=家庭主婦（夫）|retired=退休了",["這家店在找什麼人？","#NOW HIRING: COOK","廚師|店員|司機","hiring 是徵人，cook 是廚師。"]);
U(17,"我的家人","用照片介紹兩位家人",["This is my family.|這是我的家人。","I have two children.|我有兩個孩子。","This is my wife.|這是我太太。","She's a student.|她是學生。"],
"his|他的|he's|他是|his 短，he's 長。","朋友",
[">Is this your family?|這是你的家人嗎？","<Yes. *This is/my family/yes* my family.|對，這是我的家人。",">They look happy! Do you have children?|他們看起來好快樂！你有孩子嗎？","<I have *two/one/three/no/yes/a son/a daughter* children.|我有兩個孩子。",">How old are they?|他們幾歲？","<They're *ten/10/twelve/12/years/twenty/old* and twelve.|十歲和十二歲。",">So sweet!|真可愛！","<*Thank* you.|謝謝。"],
"孩子有幾個？|兩個|三個|一個","This is my {}.|mother=媽媽|father=爸爸|son=兒子|daughter=女兒|friend=朋友",["照片裡有誰？","This is my husband, Tom, and our daughter, Lily.","先生和女兒|兩個孩子|爸爸和媽媽","husband 先生，daughter 女兒。"]);
U(18,"我喜歡什麼","聊出一個共同的興趣",["What do you like to do?|你喜歡做什麼？","I like to cook.|我喜歡煮菜。","I don't like coffee.|我不喜歡咖啡。","Me too!|我也是！"],
"chip|薯片|cheap|便宜|chip 短，cheap 長。","同學",
[">What do you like to do on weekends?|你週末喜歡做什麼？","<I like to *cook/walk/read/sing/travel/music/like*.|我喜歡煮菜。",">Me too! What do you cook?|我也是！你煮什麼？","<I cook *noodles/rice/soup/chicken/chinese/food*.|我煮麵。",">Yum! I like to walk in the park, too.|好香！我也喜歡在公園走路。","<*Me too/let's/great/nice/I like*! Let's go together.|我也是！我們一起去吧。"],
"同學還喜歡做什麼？|在公園走路|游泳|看電影","I like to {}.|cook=煮菜|walk=走路|sing=唱歌|read=讀書|travel=旅行",["Ben 不喜歡什麼？","I'm Ben. I like tea and music. I don't like coffee.","咖啡|茶|音樂","don't like，不喜歡。"]);
U(19,"填一張表格","口頭報出姓名、電話和電子郵件",["My last name is Lin.|我姓林。","L as in lion.|L，lion 的 L。","My phone number is 555-0123.|我的電話是 555-0123。","It's mei at mail dot com.|是 mei@mail.com。"],
"sit|坐|seat|座位|sit 短，seat 長。","櫃台",
[">Can I have your last name, please?|請問您貴姓？","<It's *Lin/last name/my/it's*. L-I-N.|姓林，L-I-N。",">And your phone number?|您的電話？","<It's five five five, *zero/oh/one/two/three/five/0/1/2/5* one two three.|是 555-0123。",">Email address?|電子郵件？","<It's mei *at/@* mail dot com.|是 mei@mail.com。",">You're all set.|都好了。","<*Thank/great* you.|謝謝。"],
"櫃台沒有問哪一項？|生日|電話|電子郵件","My {} is on the form.|name=名字|address=地址|phone number=電話號碼|email=電子郵件",["LAST NAME 這一格要填什麼？","FIRST NAME: ______\nLAST NAME: ______","姓|名|電話","first name 是名，last name 是姓。美國人把名放前面。"]);
U(20,"單元驗收：一分鐘自我介紹","在聚會中介紹自己，並問對方兩個問題",["Let me introduce myself.|讓我自我介紹。","I'm learning English.|我在學英文。","Do you have any children?|你有孩子嗎？","It was nice talking to you.|跟你聊天很開心。"],
"slip|滑倒|sleep|睡覺|slip 短，sleep 長。","教會新朋友",
[">Hi! I don't think we've met. I'm Sarah.|嗨！我們好像沒見過。我是莎拉。","<Hi, *I'm/my name/call me* Mei. Nice to meet you.|嗨，我是美，很高興認識你。",">Nice to meet you! Are you new here?|很高興認識你！你是新來的嗎？","<*Yes/from/I'm*, I'm from Taiwan. I'm learning English.|對，我來自台灣，我在學英文。",">Your English is good! What do you do?|你英文很好！你做什麼工作？","<I'm *a/an/retired/work* teacher. What do you do?|我是老師。你呢？",">I work at a bank. Oh, I have to go.|我在銀行工作。喔，我得走了。","<It was *nice/good/great/bye/see you* talking to you.|跟你聊天很開心。"],
"Sarah 在哪裡工作？|銀行|學校|醫院","I'm learning {}.|English=英文|Japanese=日文|to cook=煮菜",["寫這段話的人在學什麼？","Hi, I'm Mei. I'm from Taiwan. I'm a teacher, and I'm learning English.","英文|中文|教書","learning 是正在學。"],{exam:1});

/* ===== 數字、時間、金錢 ===== */
U(21,"電話號碼","聽懂並複述一組號碼",["What's your phone number?|你的電話幾號？","Let me write it down.|讓我寫下來。","Is that a five or a nine?|是五還是九？","That's correct.|正確。"],
"five|五|nine|九|five 上齒碰下唇；nine 從鼻子出聲。","診所人員",
[">Our number is five five five, zero one four nine.|我們的電話是 555-0149。","<*Is that/again/slow/sorry/five/nine* a five or a nine?|最後是五還是九？",">Nine. Zero one four nine.|九。0149。","<Zero one four *nine/9/0149*. Is that correct?|0149，對嗎？",">That's correct.|正確。","<*Thank/great* you.|謝謝。"],
"最後一個數字是？|9|5|1","I have {} books.|one=一|three=三|seven=七|ten=十|twelve=十二",["要打哪一支電話預約？","CALL 555-0149 TO BOOK","555-0149|555-0145|555-1049","book 當動詞是預約。"]);
U(22,"十三還是三十","分清楚 -teen 和 -ty",["Thirteen or thirty?|十三還是三十？","Three zero?|三、零嗎？","I'm on the fifteenth floor.|我在十五樓。","There are twenty people.|有二十個人。"],
"thirteen|十三|thirty|三十|thirteen 後面重，thirty 前面重。","飯店人員",
[">Your room is on the thirteenth floor. Room thirteen thirty.|您的房間在 13 樓，1330 號房。","<Sorry, *thirteen/thirty/13/30/again* or thirty?|抱歉，13 還是 30？",">Thirteenth floor. One three.|13 樓，一、三。","<And the *room/number* number?|房號呢？",">Thirteen thirty. One three three zero.|1330。一、三、三、零。","<*Got it/thank/ok/1330/thirteen*. Thank you.|我懂了，謝謝。"],
"房間在幾樓？|13 樓|30 樓|3 樓","There are {} people.|thirteen=13|thirty=30|fifteen=15|fifty=50",["這部電梯最多坐幾人？","#MAX. 15 PEOPLE","15 人|50 人|5 人","max. 是 maximum，最多。"]);
U(23,"多少錢","問價錢並聽懂金額",["How much is this?|這個多少錢？","How much are these?|這些多少錢？","That's too expensive.|太貴了。","I'll take it.|我買了。"],
"fourteen|十四|forty|四十|fourteen 後面重，forty 前面重。","攤販",
["<Hi. *How much* is this?|嗨，這個多少錢？",">That one's forty dollars.|那個 40 元。","<That's too *expensive/much*. How about this one?|太貴了。這個呢？",">This one's only fourteen.|這個只要 14 元。","<Great. I'll *take/buy/get/yes* it.|太好了，我買了。",">Out of twenty? Here's six back.|收您 20 元，找您 6 元。","<*Thank you/thank/bye*!|謝謝！"],
"他買的東西多少錢？|14 元|40 元|6 元","How much is the {}?|hat=帽子|bag=包包|book=書|ticket=票",["買兩個要多少錢？","#2 FOR $5","五元|兩元|十元","2 for $5，兩個五塊。"]);
U(24,"現在幾點","問時間，並聽懂幾點開門",["What time is it?|現在幾點？","It's ten thirty.|十點半。","What time do you open?|你們幾點開門？","We close at nine.|我們九點關門。"],
"fifteen|十五|fifty|五十|fifteen 後面重，fifty 前面重。","店家電話",
[">Hello, City Books.|您好，城市書店。","<Hi. What time do you *open*?|嗨，你們幾點開門？",">We open at nine thirty.|九點半開門。","<And what time do you *close*?|幾點關門？",">We close at eight on Sundays.|星期天八點關門。","<*Thank you/thank/great/ok*. Bye.|謝謝，再見。"],
"書店幾點開門？|九點半|八點|九點","It's {}.|ten o'clock=十點整|ten fifteen=十點十五分|ten thirty=十點半|noon=中午十二點",["星期天幾點關門？","OPEN\nMon–Sat 9:30–9:00\nSun 10:00–8:00","八點|九點|十點","Sun 是 Sunday，星期日。"]);
U(25,"星期幾、幾月幾號","說出生日或約會日期",["What day is it today?|今天星期幾？","It's Tuesday.|星期二。","My birthday is May third.|我的生日是五月三日。","The meeting is on Friday.|會議在星期五。"],
"Tuesday|星期二|Thursday|星期四|Thursday 要咬舌尖 th。","接待員",
[">When is your appointment?|您預約哪一天？","<It's on *Thursday/Friday/Monday/Tuesday/Wednesday*.|星期四。",">Is that May third or May tenth?|是五月三日還是十日？","<May *third/3rd/3/tenth/10*.|五月三日。",">And your date of birth?|您的生日是？","<*June/January/February/March/April/May/July/August/September/October/November/December* fifth, nineteen seventy.|1970 年 6 月 5 日。",">Thank you. You're all set.|謝謝，都好了。","<*Thank/great/see you* you.|謝謝。"],
"預約在星期幾？|星期四|星期二|星期五","See you on {}.|Monday=星期一|Wednesday=星期三|Saturday=星期六|Sunday=星期日",["這是哪一天？","#DATE: 05/03","五月三日|三月五日|五點三分","美國人先寫月，再寫日。"]);
U(26,"約個時間","和朋友約好見面的時間地點",["Are you free tomorrow?|你明天有空嗎？","How about three o'clock?|三點怎麼樣？","I can't make it.|我沒辦法去。","Let's meet at the station.|我們在車站見。"],
"sixteen|十六|sixty|六十|sixteen 後面重，sixty 前面重。","朋友電話",
["<Hi! Are you *free/busy* tomorrow?|嗨！你明天有空嗎？",">I'm busy in the morning, but I'm free after two.|早上很忙，兩點以後有空。","<How about *three/3/two/2/four/4/afternoon* o'clock?|三點怎麼樣？",">Perfect. Where should we meet?|太好了。在哪裡見？","<Let's *meet/at* at the station.|我們在車站見。",">Great. See you then!|好，到時見！","<*See you/bye*!|再見！"],
"朋友什麼時候有空？|兩點以後|早上|晚上","How about {}?|three o'clock=三點|Friday=星期五|lunch=吃午餐|next week=下星期",["他們幾點見面？","Hi Mei! Can we meet at 3:30 today? The train is late.","三點半|三點|十三點","at 3:30，在三點半。"]);
U(27,"單元驗收：打電話預約","用電話約好剪頭髮的日期、時間和價錢",["I'd like to make an appointment.|我想預約。","Do you have anything on Friday?|星期五有空檔嗎？","How long does it take?|要多久？","Friday at two thirty.|星期五兩點半。"],
"eighteen|十八|eighty|八十|eighteen 後面重，eighty 前面重。","髮廊",
[">Star Hair Salon. How can I help you?|星星髮廊，您好。","<I'd like to make an *appointment/haircut/book*.|我想預約。",">Sure. What day works for you?|好的，您哪天方便？","<*Friday/Monday/Tuesday/Wednesday/Thursday/Saturday*, please.|星期五，謝謝。",">We have ten fifteen or two thirty.|有十點十五分和兩點半。","<*Two thirty/2:30/ten fifteen/10:15/two/ten*, please. How much is it?|兩點半，謝謝。多少錢？",">It's thirty dollars. Can I have your name?|30 元。請問大名？","<It's *Mei/name/it's/my*. Thank you.|我是美，謝謝。"],
"剪頭髮多少錢？|30 元|13 元|50 元","Do you have anything {}?|on Friday=星期五|in the morning=早上|after five=五點以後",["預約是什麼時候？","APPOINTMENT\nFri. June 4, 2:30 PM\nMei Lin","六月四日下午兩點半|四月六日下午兩點半|六月四日早上兩點半","PM 是下午，AM 是上午。"],{exam:1});

/* ===== 點餐 ===== */
U(29,"有兩位嗎","進餐廳，要到想要的座位",["A table for two, please.|兩位，謝謝。","Do you have a reservation?|您有訂位嗎？","Can we sit by the window?|我們可以坐窗邊嗎？","How long is the wait?|要等多久？"],
"I can sit here.|我可以坐這裡|I can't sit here.|我不可以坐這裡|can't 說得重，字尾停住。","帶位員",
[">Hi! Do you have a reservation?|嗨！有訂位嗎？","<No. A table for *two/2/three/four*, please.|沒有。兩位，謝謝。",">It's about a ten-minute wait. Is that okay?|大約等十分鐘，可以嗎？","<*Sure/ok/yes/fine/that's*, that's fine.|可以，沒問題。",">Mei, party of two? Your table is ready.|美，兩位？您的座位好了。","<Can we sit by the *window*?|我們可以坐窗邊嗎？",">Of course. Right this way.|當然，這邊請。","<*Thank* you.|謝謝。"],
"要等多久？|十分鐘|二十分鐘|不用等","A table for {}, please.|two=兩位|four=四位|six=六位",["看到這個牌子，你該怎麼做？","#PLEASE WAIT TO BE SEATED","等人帶位|自己找位子|站著吃","等店員帶你入座。"]);
U(30,"點主餐","問推薦並點一份主餐",["What do you recommend?|你推薦什麼？","I'll have the chicken.|我要雞肉。","What comes with it?|有附什麼？","That sounds good.|聽起來不錯。"],
"soup|湯|soap|肥皂|soup 嘴巴小圓，soap 嘴巴由大到小。","服務生",
[">Are you ready to order?|可以點餐了嗎？","<What do you *recommend/good/popular*?|你推薦什麼？",">The grilled chicken is very popular.|烤雞很受歡迎。","<I'll *have/take/chicken/get* the chicken, please.|我要雞肉，謝謝。",">Soup or salad?|附湯還是沙拉？","<*Soup/salad*, please.|湯，謝謝。",">Anything to drink?|要喝什麼？","<Just *water/tea/coffee/juice/no*, please.|水就好。"],
"什麼很受歡迎？|烤雞|牛排|湯","I'll have the {}.|chicken=雞肉|fish=魚|steak=牛排|noodles=麵",["套餐附什麼？","GRILLED CHICKEN $16.95\nComes with soup or salad","湯或沙拉|湯和沙拉|飲料","or 是「或」，只能選一樣。"]);
U(31,"不要加辣","說出不能吃的東西和特別要求",["No onions, please.|不要洋蔥，謝謝。","Is it spicy?|會辣嗎？","I'm allergic to nuts.|我對堅果過敏。","Can I get it without cheese?|可以不要加起司嗎？"],
"There are nuts in it.|裡面有堅果|There are no nuts in it.|裡面沒有堅果|聽準 no 這個字；關係到過敏時，一定要再問一次。","服務生",
[">What can I get for you?|要點什麼？","<The noodles, please. Is it *spicy/hot*?|我要麵。會辣嗎？",">A little. I can make it mild.|有一點。可以做不辣的。","<Yes, please. And I'm *allergic/nuts/peanuts* to nuts.|好，麻煩你。我對堅果過敏。",">Thanks for telling me. No nuts.|謝謝你告訴我。不放堅果。","<And no *onions/cheese/onion/meat*, please.|也不要洋蔥，謝謝。",">Got it.|好的。","<*Thank* you so much.|非常感謝。"],
"客人對什麼過敏？|堅果|洋蔥|起司","No {}, please.|onions=洋蔥|ice=冰塊|sugar=糖|meat=肉",["對花生過敏的人可以吃嗎？","#CONTAINS PEANUTS","不可以|可以|要加熱","contains 是「含有」。不確定時一定要問店員。"]);
U(32,"再來一點","用餐中加點，並反映送錯的餐",["Can I get some more water?|可以再給我一些水嗎？","Excuse me, I ordered the fish.|不好意思，我點的是魚。","Can I get a fork?|可以給我叉子嗎？","No problem.|沒關係。"],
"fork|叉子|folk|民間的；人們|fork 要捲舌，folk 不捲。","服務生",
[">Here's your steak. Enjoy!|您的牛排，請慢用！","<Excuse me, I ordered the *fish/chicken/ordered*.|不好意思，我點的是魚。",">Oh, I'm so sorry! I'll fix that.|喔，真抱歉！我馬上處理。","<No *problem/worries/ok/fine*.|沒關係。",">Here's your fish. Can I get you anything else?|您的魚來了。還需要什麼嗎？","<Some more *water/fork/napkins*, please.|請再給我一些水。",">Right away.|馬上來。","<*Thank* you.|謝謝。"],
"送錯了什麼？|牛排|魚|水","Can I get {}?|a fork=叉子|a napkin=餐巾紙|some more water=多一點水|the menu=菜單",["這杯飲料可以續杯嗎？","#FREE REFILLS","可以，免費|不可以|要加錢","refill 是再倒滿。"]);
U(33,"結帳與小費","要帳單、付款，並打包",["Can I get the check, please?|請給我帳單。","Can we split the bill?|我們可以分開付嗎？","Can I get a box?|可以給我一個打包盒嗎？","Keep the change.|不用找了。"],
"check|帳單；支票|chick|小雞|check 嘴巴開一點，chick 小一點。","服務生",
[">How was everything?|餐點還好嗎？","<It was *great/good/delicious/wonderful*. Can I get a box?|很好吃。可以給我打包盒嗎？",">Sure. Any dessert today?|好的。要甜點嗎？","<No, thanks. Just the *check/bill*, please.|不用，謝謝。請給我帳單。",">Here you go. Cash or card?|給您。現金還是刷卡？","<*Card/cash*, please.|刷卡，謝謝。",">Thank you! Have a good night.|謝謝！晚安。","<*You too/thank/good night*!|你也是！"],
"客人有沒有吃甜點？|沒有|有|打包帶走","Can I get the {}?|check=帳單|receipt=收據|menu=菜單",["小費要另外給嗎？","SUBTOTAL $40.00\nTAX $3.20\nTIP $______\nTOTAL $______","要，自己填|已經含在內|不能給","TIP 空白，表示由你填。美國餐廳有人服務的座位通常要給小費，先看帳單有沒有已經加上。"]);
U(34,"單元驗收：吃一頓晚餐","從入座到結帳，獨立完成一頓晚餐",["I have a reservation for six o'clock.|我訂了六點的位子。","Is there anything without meat?|有不含肉的餐嗎？","I'll have the same.|我要一樣的。","Everything was delicious.|每道都很好吃。"],
"I'd like water.|我想要水|I like water.|我喜歡水|I'd 的 d 很輕，但意思不同：想要／喜歡。","服務生",
[">Good evening. Do you have a reservation?|晚安。有訂位嗎？","<Yes, for *six/6/seven/two/Lin/yes* o'clock. Mei Lin.|有，六點，林美。",">Right this way. What can I get you?|這邊請。要點什麼？","<I'll *have/like/get/take/fish/chicken* the fish, please.|我要魚，謝謝。",">Sorry, we're out of fish tonight.|抱歉，今晚魚賣完了。","<OK. What do you *recommend/chicken/then/have*?|好。你推薦什麼？",">The vegetable pasta is great.|蔬菜義大利麵很棒。","<That *sounds/good/great/ok/pasta* good.|聽起來不錯。",">How was your dinner?|晚餐還好嗎？","<*Delicious/great/good*. Can I get the check, please?|很好吃。請給我帳單。"],
"什麼賣完了？|魚|義大利麵|雞肉","I'll have the {}.|same=一樣的|pasta=義大利麵|soup=湯|salad=沙拉",["哪一道不含肉？","DINNER\nBeef noodles $15\nVegetable pasta $14\nChicken rice $13","Vegetable pasta|Beef noodles|Chicken rice","beef 牛肉，chicken 雞肉，vegetable 蔬菜。"],{exam:1});

/* ===== 問路與交通 ===== */
U(35,"在哪裡","找到附近的車站",["Excuse me, where's the station?|不好意思，車站在哪裡？","Is it far?|很遠嗎？","It's next to the bank.|在銀行旁邊。","It's across from the park.|在公園對面。"],
"right|右邊；對|light|燈；輕|right 舌尖不碰任何地方，light 舌尖頂上牙後面。","路人",
["<Excuse me, where's the *station/train/bus*?|不好意思，車站在哪裡？",">It's next to the bank, across from the park.|在銀行旁邊，公園對面。","<Is it *far/walk/close*?|很遠嗎？",">No, it's a five-minute walk.|不遠，走路五分鐘。","<*Next to/bank/great/ok/across* the bank. Got it.|銀行旁邊，我懂了。",">You got it!|沒錯！","<*Thank* you!|謝謝！"],
"車站在哪裡？|銀行旁邊|公園裡面|銀行對面","Where's the {}?|station=車站|bank=銀行|hospital=醫院|supermarket=超市",["往哪裡走是車站？","#STATION →","右邊|左邊|直走","看箭頭方向。"]);
U(36,"左轉右轉","聽懂路線，並複述一次",["Go straight.|直走。","Turn left at the light.|紅綠燈左轉。","Turn right at the corner.|轉角右轉。","It's on your left.|在你左邊。"],
"road|路|load|裝載|road 舌頭往後縮，load 舌尖頂住。","路人",
["<How do I *get to/go to/where/find* the museum?|博物館怎麼走？",">Go straight for two blocks, then turn left at the light.|直走兩個街區，紅綠燈左轉。","<Two blocks, then turn *left/two* at the light?|兩個街區，紅綠燈左轉？",">Yes. It's on your right.|對，就在你右手邊。","<On my *right*. Got it.|在我右邊，懂了。",">Have fun!|玩得開心！","<*Thank* you!|謝謝！"],
"紅綠燈要往哪裡轉？|左轉|右轉|直走","How do I get to the {}?|museum=博物館|airport=機場|beach=海邊|hotel=飯店",["這條路可以左轉嗎？","#NO LEFT TURN","不可以|可以|只能左轉","NO LEFT TURN，禁止左轉。"]);
U(37,"搭公車","確認公車有到，並在對的站下車",["Does this bus go to downtown?|這班公車到市中心嗎？","How much is the fare?|車資多少？","Where do I get off?|我在哪裡下車？","Can you tell me when we get there?|到了可以告訴我嗎？"],
"glass|玻璃；玻璃杯|grass|草|glass 舌尖頂上去，grass 舌頭縮起來。","司機",
["<Hi. Does this bus go to *downtown/go/hospital/station*?|嗨，這班車到市中心嗎？",">Yes, it does. Two dollars, please.|有到。兩塊錢。","<Here you go. Where do I *get off/stop*?|給你。我在哪裡下車？",">Main Street. It's six stops.|緬因街，六站。","<Can you *tell me/let me know/call* when we get there?|到了可以告訴我嗎？",">Sure thing.|沒問題。","<*Thank* you.|謝謝。"],
"要坐幾站？|六站|兩站|十六站","Does this bus go to {}?|downtown=市中心|the airport=機場|the hospital=醫院",["這是什麼地方？","#BUS STOP","公車站|公車總站收費處|停車場","bus stop 是路邊的公車站牌。"]);
U(38,"買車票","在車站買一張來回票",["One ticket to Boston, please.|一張到波士頓的票，謝謝。","Round trip or one way?|來回還是單程？","What time does it leave?|幾點開？","Which platform?|哪個月台？"],
"lane|車道|rain|雨|lane 舌尖頂住，rain 舌頭後縮。","售票員",
[">Next, please!|下一位！","<One *ticket/Boston/one* to Boston, please.|一張到波士頓的票，謝謝。",">Round trip or one way?|來回還是單程？","<*Round trip/one way/round*, please.|來回，謝謝。",">That's fifty-two dollars.|52 元。","<What *time/leave/when* does it leave?|幾點開？",">Ten forty, from platform three.|10 點 40 分，三號月台。","<Platform *three/3/thank*. Thank you.|三號月台，謝謝。"],
"火車從幾號月台開？|三號|二號|十號","One ticket to {}, please.|Boston=波士頓|New York=紐約|Chicago=芝加哥",["往紐約的車現在怎麼了？","10:40 NEW YORK — DELAYED\n10:55 BOSTON — ON TIME","誤點|準時|取消","delayed 誤點，on time 準時，canceled 取消。"]);
U(39,"搭計程車","告訴司機地點，並請他停車",["Can you take me to this address?|可以載我到這個地址嗎？","How long will it take?|要多久？","Please stop here.|請在這裡停。","Can you open the trunk?|可以開後車廂嗎？"],
"fly|飛|fry|炸|fly 舌尖頂住，fry 舌頭後縮。","司機",
[">Hi! Where to?|嗨！去哪裡？","<Can you take me to *this address/address/hotel/airport/take*?|可以載我到這個地址嗎？",">Sure. Hop in.|好，上車。","<How *long/far* will it take?|要多久？",">About twenty minutes. There's some traffic.|大約 20 分鐘，有點塞車。","<OK. Please *stop/here/ok* here.|好。請在這裡停。",">That's eighteen dollars.|18 元。","<Here's twenty. *Keep/thank/here* the change.|這裡是 20 元，不用找了。"],
"車資多少？|18 元|80 元|20 元","Please {}.|stop here=在這裡停|turn right=右轉|wait here=在這裡等",["這裡可以叫到什麼？","#TAXI STAND","計程車|公車|飛機","taxi stand，計程車招呼站。"]);
U(40,"在機場","報到、託運，並找到登機門",["I'd like to check in.|我要報到。","One bag to check.|一件行李託運。","Can I have an aisle seat?|可以給我走道的位子嗎？","Where's gate twenty-two?|22 號登機門在哪裡？"],
"gate|大門；登機門|date|日期|gate 聲音從喉嚨後面出來，date 舌尖頂住。","地勤",
[">Passport, please. Any bags to check?|請出示護照。有行李要託運嗎？","<Yes, *one/two/1/2/yes/bag* bag.|有，一件。",">Window or aisle?|靠窗還是走道？","<*Aisle/window*, please.|走道，謝謝。",">Boarding is at nine fifteen, gate twenty-two.|9 點 15 分登機，22 號登機門。","<Where's *gate/where/22/twenty* twenty-two?|22 號登機門在哪裡？",">Go through security and turn left.|過安檢後左轉。","<*Thank* you.|謝謝。"],
"幾點登機？|9 點 15 分|9 點 50 分|22 點","Can I have {} seat?|an aisle=走道|a window=靠窗|a different=不同的",["幾點要到登機門？","GATE 22　SEAT 14C\nBOARDING 9:15 AM","早上 9 點 15 分|晚上 9 點 15 分|2 點 20 分","boarding 登機，AM 早上。"]);
U(41,"單元驗收：迷路了","走錯站，靠自己問路回到飯店",["I think I'm lost.|我好像迷路了。","I'm going to the Star Hotel.|我要去星星飯店。","Am I going the right way?|我走的方向對嗎？","Can you show me on the map?|可以在地圖上指給我看嗎？"],
"wrong|錯的|long|長的|wrong 的 w 不發音，舌頭後縮。","站務員",
["<Excuse me, I think I'm *lost/help*.|不好意思，我好像迷路了。",">Where are you trying to go?|你要去哪裡？","<The Star *Hotel/star*.|星星飯店。",">You need the blue line. Take it two stops, get off at Park Street, and turn right.|你要搭藍線，坐兩站，公園街下車，右轉。","<Can you show me on the *map/again/slow/show*, please?|可以在地圖上指給我看嗎？",">Sure. Blue line, two stops, Park Street.|好。藍線，兩站，公園街。","<Blue line, *two/blue/park* stops, Park Street. Is it far?|藍線，兩站，公園街。遠嗎？",">No, just ten minutes.|不遠，十分鐘。","<*Thank* you so much!|非常感謝！"],
"要在哪裡下車？|公園街|緬因街|星星街","I'm going to {}.|the Star Hotel=星星飯店|the airport=機場|Park Street=公園街",["這裡是哪一線的月台？","#BLUE LINE — DOWNTOWN","藍線往市中心|紅線往機場|藍線往機場","blue 藍色，downtown 市中心。"],{exam:1});

/* ===== 購物 ===== */
U(42,"我先看看","回應店員，並問商品在哪裡",["I'm just looking, thanks.|我只是看看，謝謝。","Do you have umbrellas?|你們有賣雨傘嗎？","What aisle is it in?|在第幾排？","I found it.|我找到了。"],
"think|想|sink|沉；水槽|think 舌尖輕咬，sink 舌頭在牙齒後面。","店員",
[">Hi! Can I help you find something?|嗨！需要幫忙找東西嗎？","<I'm just *looking/no*, thanks.|我只是看看，謝謝。",">No problem. Let me know if you need anything.|沒問題，有需要再告訴我。","<Actually, do you have *umbrellas/umbrella/have*?|對了，你們有雨傘嗎？",">Yes, aisle seven, on the left.|有，第七排，左邊。","<*Aisle/seven/7/thank* seven. Thank you.|第七排，謝謝。"],
"雨傘在第幾排？|第七排|第十一排|第一排","Do you have {}?|umbrellas=雨傘|batteries=電池|toothpaste=牙膏|shampoo=洗髮精",["牙膏在哪一排？","AISLE 5: Shampoo, Soap\nAISLE 6: Toothpaste, Tissues","第六排|第五排|第七排","tooth 牙齒，toothpaste 牙膏。"]);
U(43,"大小和顏色","要到你要的尺寸和顏色",["Do you have this in blue?|這個有藍色的嗎？","I need a larger size.|我需要大一點的。","What size are you?|你穿幾號？","I'm a medium.|我穿中號。"],
"three|三|tree|樹|three 咬舌尖送氣，tree 舌尖頂住。","店員",
["<Hi. Do you have this in *blue/black/red/white/green*?|嗨，這個有藍色的嗎？",">Let me check. What size are you?|我看看。您穿幾號？","<I'm a *medium/small/large*.|我穿中號。",">We have a medium in blue. Here you go.|藍色中號有貨，給您。","<*Great/perfect/thank*! Thank you.|太好了！謝謝。",">Would you like to try it on?|要試穿嗎？","<*Yes/sure/no*, please.|好，麻煩你。"],
"客人要什麼顏色？|藍色|黑色|白色","Do you have this in {}?|blue=藍色|black=黑色|white=白色|a large=大號",["這件是什麼尺寸？","#SIZE: L","大號|中號|小號","S 小、M 中、L 大。"]);
U(44,"試穿","找到試衣間，說出合不合身",["Can I try this on?|我可以試穿嗎？","It's too tight.|太緊了。","It fits well.|很合身。","It's too long.|太長了。"],
"thank|感謝|sank|沉了|thank 咬舌尖。很多人說成 sank you。","店員",
["<Can I *try* this on?|我可以試穿嗎？",">Sure. The fitting rooms are in the back.|可以，試衣間在後面。","<*Thank/ok* you.|謝謝。",">How does it fit?|合身嗎？","<It's too *tight/small/big/long/short/large*.|太緊了。",">Let me get you a larger one.|我拿大一點的給您。","<This one *fits/good/great/perfect* well. I'll take it.|這件很合身，我買了。"],
"第一件怎麼了？|太緊|太長|太貴","It's too {}.|tight=緊|big=大|long=長|short=短|expensive=貴",["這個房間是做什麼的？","#FITTING ROOM","試衣服|結帳|休息","fit 是合身，fitting room 是試衣間。"]);
U(45,"有打折嗎","問折扣，並決定買不買",["Is this on sale?|這個有特價嗎？","It's twenty percent off.|打八折。","Do you have anything cheaper?|有便宜一點的嗎？","I'll think about it.|我考慮一下。"],
"mouth|嘴巴|mouse|老鼠；滑鼠|mouth 最後咬舌尖。","店員",
["<Is this on *sale/discount*?|這個有特價嗎？",">Yes! It's twenty percent off today.|有！今天打八折。","<How *much* is it now?|現在多少錢？",">It's forty dollars.|40 元。","<Do you have anything *cheaper/less*?|有便宜一點的嗎？",">This one is twenty-five.|這個 25 元。","<OK. I'll *take/think/get/buy* it.|好，我買了。",">Great choice!|好眼光！","<*Thank* you.|謝謝。"],
"今天的折扣是？|少付 20%|少付 80%|買一送一","Do you have anything {}?|cheaper=便宜一點|bigger=大一點|smaller=小一點|else=別的",["原價 100 元，現在要付多少？","#30% OFF","70 元|30 元|130 元","30% off 是減掉三成，也就是中文的七折。"]);
U(46,"付款","結帳時回答店員的問題",["Did you find everything okay?|東西都找到了嗎？","Can I pay by card?|可以刷卡嗎？","I don't need a bag.|我不需要袋子。","Can I get a receipt?|可以給我收據嗎？"],
"they|他們|day|日子|they 咬舌尖震動，day 舌尖頂住。","收銀員",
[">Hi! Did you find everything okay?|嗨！東西都找到了嗎？","<*Yes/yeah*, thank you.|有，謝謝。",">Do you need a bag?|需要袋子嗎？","<*No/yes/bag*, I don't need a bag.|不用，我不需要袋子。",">Your total is thirty-two sixteen.|總共 32.16 元。","<Can I pay by *card/cash*?|可以刷卡嗎？",">Sure. Tap or insert your card.|可以，感應或插卡。","<Can I get a *receipt*, please?|可以給我收據嗎？"],
"總共多少錢？|32.16 元|32.60 元|23.16 元","Can I pay by {}?|card=卡片|phone=手機|check=支票",["這條結帳通道有什麼限制？","#10 ITEMS OR LESS","最多 10 件|至少 10 件|10 元以下","or less，或更少。"]);
U(47,"我要退貨","說明原因，退貨或換貨",["I'd like to return this.|我想退這個。","It doesn't work.|它不能用。","Can I exchange it?|我可以換嗎？","Here's my receipt.|這是我的收據。"],
"those|那些|doze|打瞌睡|those 咬舌尖，doze 舌尖頂住。","客服人員",
[">Hi. How can I help?|嗨，需要什麼服務？","<I'd like to *return/exchange* this.|我想退這個。",">Is anything wrong with it?|有什麼問題嗎？","<Yes. It doesn't *work/broken/small/big/fit*.|有，它不能用。",">Do you have your receipt?|有收據嗎？","<Yes. *Here/yes/receipt* is my receipt.|有，這是我的收據。",">Refund or exchange?|退款還是換貨？","<*Refund/exchange/new*, please.|退款，謝謝。"],
"客人為什麼要退貨？|東西不能用|顏色不對|太貴","I'd like to {}.|return this=退這個|exchange this=換這個|speak to someone=找人談",["買了 20 天，還可以退嗎？","#RETURNS WITHIN 30 DAYS WITH RECEIPT","可以，要有收據|不可以|不用收據也可以","within 30 days，30 天之內。"]);
U(48,"單元驗收：買一份禮物","在預算內幫朋友挑禮物，並要求包裝",["I'm looking for a gift.|我在找禮物。","It's for my friend.|是給我朋友的。","My budget is thirty dollars.|我的預算是 30 元。","Can you gift-wrap it?|可以包裝成禮物嗎？"],
"path|小路|pass|通過|path 最後咬舌尖。","店員",
[">Hello! Can I help you?|您好！需要幫忙嗎？","<I'm looking for a *gift/present*.|我在找禮物。",">Who is it for?|要送誰？","<It's for my *friend/mother/wife/husband/son/daughter/father*.|給我朋友。",">How about this scarf? It's forty-five dollars.|這條圍巾怎麼樣？45 元。","<That's too *expensive/much/cheaper/budget/thirty*. Do you have anything cheaper?|太貴了。有便宜一點的嗎？",">This mug is on sale for eighteen.|這個馬克杯特價 18 元。","<I'll *take/get/perfect/great* it. Can you gift-wrap it?|我買了。可以包裝嗎？",">Of course. Card or cash?|當然。刷卡還是現金？","<*Card/cash*, please.|刷卡，謝謝。"],
"最後買了什麼？|馬克杯|圍巾|帽子","It's for my {}.|friend=朋友|mother=媽媽|grandson=孫子|teacher=老師",["卡片上寫了什麼？","Happy Birthday, Amy!\nThank you for being my friend.\n— Mei","謝謝你做我的朋友|祝你早日康復|恭喜你畢業","Happy Birthday 生日快樂。"],{exam:1});

/* ===== 家人與日常 ===== */
U(49,"我的一天","說出早中晚各做什麼",["I get up at six.|我六點起床。","I go to work by bus.|我搭公車上班。","I have lunch at noon.|我中午吃午餐。","I go to bed at eleven.|我十一點睡覺。"],
"bed|床|bad|不好|bed 嘴巴半開，bad 嘴巴張大。","朋友",
[">What time do you get up?|你幾點起床？","<I get up at *six/seven/five/eight/6/7/5/8*.|我六點起床。",">Wow, early! Then what?|哇，好早！然後呢？","<I *go/walk/have/cook/read/eat/work* to work by bus.|我搭公車上班。",">What do you do in the evening?|晚上做什麼？","<I *cook/read/watch/have/walk/go/study* dinner and read.|我煮晚餐、讀書。",">Sounds like a full day!|好充實的一天！","<*Yes/it is/how about/and you*. And you?|是啊。你呢？"],
"他怎麼去上班？|搭公車|走路|開車","I {} every day.|walk=走路|cook=煮飯|read=讀書|exercise=運動",["Mei 幾點睡覺？","6:00 get up\n8:00 go to work\n6:30 cook dinner\n10:30 go to bed","十點半|六點半|八點","go to bed，上床睡覺。"]);
U(50,"昨天做了什麼","用過去式說三件昨天的事",["What did you do yesterday?|你昨天做了什麼？","I went to the park.|我去了公園。","I saw my friend.|我見了朋友。","We ate noodles.|我們吃了麵。"],
"pen|筆|pan|平底鍋|pen 嘴巴半開，pan 張大。","同事",
[">Hey! What did you do yesterday?|嘿！你昨天做了什麼？","<I *went/stayed/worked/saw/cooked/visited* to the park.|我去了公園。",">Nice! Who did you go with?|真好！跟誰去？","<I went with my *friend/family/wife/husband/son/daughter/myself*.|跟朋友去。",">What did you eat?|吃了什麼？","<We *ate/had/noodles/rice* noodles.|我們吃了麵。",">Sounds fun!|聽起來很好玩！","<*Yes/it was/fun*, it was fun.|對，很好玩。"],
"他昨天去了哪裡？|公園|餐廳|公司","I went to {} yesterday.|the park=公園|church=教會|the market=市場|the doctor=看醫生",["她昨天和誰吃晚餐？","Yesterday I went to the market and cooked dinner for my mother. We had a great time.","媽媽|朋友|自己一個人","cooked 和 went 都是過去式。"]);
U(51,"週末計畫","邀請朋友，說出你的打算",["What are you doing this weekend?|你這週末要做什麼？","I'm going to visit my son.|我要去看我兒子。","Do you want to come?|你想來嗎？","That sounds great!|聽起來很棒！"],
"men|男人（多數）|man|男人（一位）|men 嘴巴半開，man 張大。","鄰居",
[">Any plans for the weekend?|週末有計畫嗎？","<I'm *going/visit* to have a picnic.|我要去野餐。",">Oh, that sounds fun!|喔，聽起來很好玩！","<Do you want to *come/join*?|你想來嗎？",">I'd love to! What time?|好啊！幾點？","<*Saturday/Sunday/ten/eleven/noon/at/10/11* at ten.|星期六十點。",">Should I bring something?|要帶什麼嗎？","<Just bring some *fruit/drinks/water/food/yourself/no*.|帶點水果就好。"],
"他們星期幾去野餐？|星期六|星期日|星期五","I'm going to {}.|visit my son=看我兒子|have a picnic=去野餐|stay home=待在家|clean the house=打掃家裡",["野餐如果下雨怎麼辦？","PICNIC THIS SATURDAY!\n10:00, Green Park\nIf it rains, come to my house.","去他家|取消|改星期日","If it rains，如果下雨。"]);
U(52,"今天天氣","聊天氣，並給對方建議",["It's really hot today.|今天真熱。","It's going to rain.|快下雨了。","You should bring an umbrella.|你應該帶把傘。","I like cold weather.|我喜歡冷天氣。"],
"wet|濕的|vet|獸醫|wet 嘴唇嘟圓，vet 上齒碰下唇。","電梯裡的人",
[">It's so hot today!|今天好熱！","<Yes, it's *really/hot/so/very* hot.|對啊，真的很熱。",">They say it's going to rain this afternoon.|聽說下午會下雨。","<You should bring an *umbrella/coat*.|你應該帶把傘。",">Good idea. Do you like rainy days?|好主意。你喜歡雨天嗎？","<*No/yes/like*, I like sunny days.|不，我喜歡晴天。",">Me too. Stay cool!|我也是。別熱著了！","<*You too/thank/bye*!|你也是！"],
"下午天氣會怎樣？|下雨|下雪|出太陽","It's {} today.|hot=熱|cold=冷|sunny=出太陽|windy=風大|cloudy=多雲",["氣溫 86°F 是冷還是熱？","TODAY: Sunny, 86°F\nTONIGHT: Rain, 68°F","熱，大約 30°C|很冷|剛好零度","美國用華氏。86°F 等於 30°C，68°F 等於 20°C。"]);
U(53,"你還好嗎","關心別人，並說出安慰的話",["Are you okay?|你還好嗎？","I have a headache.|我頭痛。","I'm sorry to hear that.|聽你這麼說我很難過。","I hope you feel better soon.|希望你早日好起來。"],
"said|說了|sad|難過|said 嘴巴半開，sad 張大。","同事",
["<You look tired. Are you *okay/ok/all right*?|你看起來很累。還好嗎？",">Not really. My mother is in the hospital.|不太好。我媽媽住院了。","<I'm *sorry/oh* to hear that.|聽你這麼說我很難過。",">Thank you. She's getting better.|謝謝。她正在好轉。","<Can I *help/do anything/pray*?|我可以幫忙嗎？",">You're so kind. Maybe tomorrow.|你真好。也許明天。","<I hope she *feels/better/hope/soon* better soon.|希望她早日康復。"],
"誰住院了？|同事的媽媽|同事自己|同事的孩子","I have {}.|a headache=頭痛|a cold=感冒|a fever=發燒|a stomachache=肚子痛",["這張卡片送給誰？","Get well soon!\nWe miss you at work.","生病的同事|過生日的同事|要結婚的同事","get well，康復。"]);
U(54,"打電話和傳簡訊","打電話留言，並讀懂回覆",["Hi, this is Mei.|嗨，我是美。","Can I speak to David?|我可以找大衛嗎？","Can I leave a message?|我可以留言嗎？","Please call me back.|請回電給我。"],
"text|簡訊|taxed|課了稅|text 嘴巴半開。後面的 xt 要一口氣說完。","接電話的人",
[">Hello?|喂？","<Hi, *this is/it's* Mei. Can I speak to David?|嗨，我是美。我可以找大衛嗎？",">He's not home right now.|他現在不在家。","<Can I leave a *message*?|我可以留言嗎？",">Sure, go ahead.|好，請說。","<Please tell him to *call* me back.|請他回電給我。",">Okay. Does he have your number?|好。他有你的電話嗎？","<*Yes/no/it's*, he does. Thank you.|有，謝謝。"],
"大衛在家嗎？|不在|在|在睡覺","Can I speak to {}?|David=大衛|the manager=經理|the doctor=醫生",["David 什麼時候會打電話？","Hi Mei, sorry I missed your call. I'm at work now. I'll call you after 6.\n— David","六點以後|現在|明天早上","missed your call，沒接到你的電話。"]);
U(55,"單元驗收：和老朋友聊兩分鐘","說近況、問候對方，並約下次見面",["Long time no see!|好久不見！","How's your family?|你家人好嗎？","I've been busy.|我最近很忙。","Let's have coffee soon.|改天一起喝咖啡。"],
"bet|打賭|bat|球棒|bet 嘴巴半開，bat 張大。","老朋友",
[">Mei? Long time no see!|美？好久不見！","<Hi! *Long time/how are/good to see/hi/hello* no see! How are you?|嗨！好久不見！你好嗎？",">I'm great! What's new with you?|我很好！你有什麼新鮮事？","<I'm *learning/busy/working/retired/good* English.|我在學英文。",">Wow, good for you! How's your family?|哇，真棒！你家人好嗎？","<They're *good/fine/great/well*, thanks. And yours?|他們很好，謝謝。你家呢？",">We just had a baby girl!|我們剛生了一個女兒！","<*Congratulations/wow/great/wonderful*!|恭喜！",">Thanks! We should catch up.|謝謝！我們該好好聊聊。","<Let's have *coffee/lunch/dinner/meet* soon.|改天一起喝咖啡。"],
"老朋友有什麼好消息？|生了女兒|換了工作|搬了家","How's your {}?|family=家人|mother=媽媽|job=工作|English=英文",["Lisa 想做什麼？","Hi Mei! It was so nice to see you yesterday. Are you free for coffee on Thursday? — Lisa","星期四喝咖啡|昨天見面|取消約會","Are you free for…，你有空……嗎？"],{exam:1});

/* ===== 總驗收 ===== */
U(56,"住飯店","辦理入住，並解決房間的一個問題",["I have a reservation under Lin.|我用林這個姓訂了房。","What time is checkout?|幾點退房？","The air conditioner doesn't work.|冷氣壞了。","Can I change rooms?|可以換房間嗎？"],
"vest|背心|west|西邊|vest 上齒碰下唇，west 嘴唇嘟圓。","櫃台",
[">Welcome! Checking in?|歡迎！辦理入住嗎？","<Yes. I have a *reservation/Lin/yes* under Lin.|對，我用林這個姓訂了房。",">Two nights, room 405. Breakfast is from seven to ten.|兩晚，405 號房。早餐七點到十點。","<What time is *checkout/check out/time*?|幾點退房？",">Eleven. Enjoy your stay!|十一點。祝您住得愉快！","<Hi, it's me again. The air conditioner doesn't *work/broken/air*.|嗨，又是我。冷氣壞了。",">I'm so sorry. Would you like another room?|非常抱歉。要換房間嗎？","<*Yes/please/change/sure*, please.|好，麻煩你。"],
"早餐到幾點？|十點|七點|十一點","The {} doesn't work.|air conditioner=冷氣|TV=電視|key=鑰匙|shower=淋浴設備",["幾點以前要退房？","CHECK-IN: 3:00 PM\nCHECKOUT: 11:00 AM","上午 11 點|下午 3 點|晚上 11 點","checkout 退房。"]);
U(57,"看醫生","說出哪裡不舒服、多久了",["I don't feel well.|我不舒服。","I have a sore throat.|我喉嚨痛。","It started two days ago.|兩天前開始的。","I'm allergic to penicillin.|我對盤尼西林過敏。"],
"very|非常|wary|小心的|very 上齒碰下唇，wary 嘴唇嘟圓。","醫生",
[">What brings you in today?|今天哪裡不舒服？","<I have a *sore throat/throat/headache/fever/cough/cold/pain*.|我喉嚨痛。",">When did it start?|什麼時候開始的？","<It started two *days/yesterday/week/ago* ago.|兩天前。",">Do you have a fever?|有發燒嗎？","<*Yes/no/little*, a little.|有一點。",">Are you allergic to any medicine?|對什麼藥過敏嗎？","<*Yes/no/allergic*, I'm allergic to penicillin.|有，我對盤尼西林過敏。",">Okay. I'll give you something else.|好，我開別的藥。","<*Thank* you, doctor.|謝謝醫生。"],
"症狀什麼時候開始？|兩天前|今天早上|兩週前","My {} hurts.|head=頭|back=背|stomach=肚子|knee=膝蓋",["這種藥一天吃幾次？","Take 1 tablet two times a day with food.","兩次，配食物|一次，空腹|兩顆一起吃","two times a day，一天兩次。真正用藥時，一定要請藥師再說明。"]);
U(58,"連續辦兩件事","問到藥局，再買到需要的東西",["Is there a pharmacy near here?|這附近有藥局嗎？","I need something for a cold.|我需要治感冒的東西。","How often should I take it?|多久吃一次？","Is that all?|就這些嗎？"],
"vine|藤蔓|wine|葡萄酒|vine 上齒碰下唇，wine 嘴唇嘟圓。","路人和藥師",
["<Excuse me, is there a *pharmacy/drugstore* near here?|不好意思，附近有藥局嗎？",">Yes, two blocks down, next to the post office.|有，再過兩個街區，郵局旁邊。","<Next to the *post office/thank/two*. Thank you!|郵局旁邊，謝謝！",">Hi, can I help you?|（藥師）您好，需要什麼？","<I need something for a *cold/headache/cough/fever*.|我需要治感冒的東西。",">Are you taking any other medicine?|您有在吃其他藥嗎？","<*No/yes*, I'm not.|沒有。",">Take this after meals. Ask your doctor if it gets worse.|這個飯後吃。如果變嚴重，請看醫生。","<How *often/many/much* should I take it?|多久吃一次？",">Three times a day.|一天三次。","<*Three/thank/got it* times a day. Thank you.|一天三次，謝謝。"],
"藥局在哪裡？|郵局旁邊|銀行對面|醫院裡","Is there a {} near here?|pharmacy=藥局|bank=銀行|post office=郵局|restroom=洗手間",["這是什麼店？","#PHARMACY","藥局|超市|郵局","也叫 drugstore。"]);
U(59,"說一個自己的故事","用過去、現在、將來說一段自己的故事",["When I was young, I lived in a small town.|我年輕的時候住在小鎮。","Now I have a family.|現在我有一個家庭。","Someday I'm going to travel.|有一天我要去旅行。","I'm thankful for my life.|我為我的生命感恩。"],
"while|當…的時候|vile|卑劣的|while 嘴唇嘟圓，vile 上齒碰下唇。","朋友",
[">Tell me about yourself. Where did you grow up?|說說你自己。你在哪裡長大？","<I *lived/grew up/born/town* in a small town.|我以前住在小鎮。",">What was it like?|那裡怎麼樣？","<It was *quiet/beautiful/small/nice/good/poor*.|很安靜。",">And what about now?|那現在呢？","<Now I have a *family/job/live/work*.|現在我有一個家庭。",">What do you want to do next?|接下來想做什麼？","<I'm *going to/want to/travel* travel.|我要去旅行。",">That's a beautiful story.|好美的故事。","<*Thank* you for listening.|謝謝你聽我說。"],
"他小時候住在哪裡？|小鎮|大城市|海邊","When I was young, I {}.|lived in a small town=住在小鎮|liked music=喜歡音樂|worked hard=很努力工作",["作者小時候有錢嗎？","When I was young, my family was poor, but we were happy. My mother worked hard. Every night, we ate together and she told us stories. Now I have two children, and I tell them the same stories. Someday, they will tell their children, too. I am thankful for my mother.","不富裕，但很快樂|很有錢|沒有提到","poor 是貧窮，but we were happy，但我們很快樂。"]);
U(60,"六十天總驗收","隨機完成三個任務，再錄下現在的自己",["I did it!|我做到了！","I can speak English.|我會說英文。","I'm still learning.|我還在學習。","Let's keep going.|我們繼續前進。"],
null,"主持人",
[">Congratulations! How do you feel?|恭喜！感覺如何？","<I *feel/did/happy/great/good* great! I did it!|感覺太棒了！我做到了！",">What was the hardest part?|最難的是什麼？","<*Speaking/listening/talking/reading* was hard, but I can do it now.|開口說最難，但我現在做得到了。",">What's next?|下一步呢？","<I'm still *learning/keep/going/more*. Let's keep going!|我還在學習，繼續前進！"],
"最難的是什麼？|開口說|認字|寫字","I can {}.|speak English=說英文|order food=點餐|ask for help=求助|make friends=交朋友",["作者學英文最大的改變是什麼？","Sixty days ago, I was afraid to speak. I knew many words, but I could not say them. Then I practiced a little every day. I made many mistakes, and that was okay. Yesterday, I helped a visitor find the train station. She smiled and said, \"Thank you!\" Now I am not afraid. I am still learning, and I want to help more people.","不再害怕開口|認識更多字|考試一百分","afraid to speak，害怕開口。Now I am not afraid。"],{exam:1,final:1});

/* ===== 選修：聖經英文（World English Bible，公有領域）與用英文分享見證；中文為和合本 ===== */
var FU={f:1};
U(1,"牧者","讀懂詩篇 23:1，並說出它的安慰",["The LORD is my shepherd.|耶和華是我的牧者。","He takes care of me.|祂照顧我。","I am not alone.|我不孤單。","He knows my name.|祂認識我的名字。"],
"sheep|羊|ship|船|第 2 天學過的聲音，今天用上了。","小組夥伴",
[">Do you have a favorite Bible verse?|你有最喜歡的經文嗎？","<Yes. The LORD is my *shepherd/lord*.|有。耶和華是我的牧者。",">I love that one. What does it mean to you?|我也很喜歡。對你有什麼意義？","<He *takes care/care/with me/alone/loves/knows* of me.|祂照顧我。",">Amen.|阿們。","<*Amen/thank*.|阿們。"],
"他喜歡的經文把神比作什麼？|牧者|父親|磐石","The LORD is my {}.|shepherd=牧者|light=光|strength=力量",["這節經文說神是什麼？","The LORD is my shepherd. (Psalm 23:1)","我的牧者|我的君王|我的朋友","耶和華是我的牧者（詩篇 23:1，和合本）。"],FU);
U(2,"可以得安息","讀懂馬太福音 11:28，用它邀請一位疲倦的朋友",["Come to me.|到我這裡來。","I will give you rest.|我要使你得安息。","Are you tired?|你累了嗎？","Jesus invites you.|耶穌邀請你。"],
"rest|休息；安息|west|西邊|rest 舌頭後縮，west 嘴唇嘟圓。","疲倦的朋友",
[">I'm so tired these days.|我最近好累。","<I'm *sorry/oh* to hear that. Can I share something?|聽你這麼說我很難過。我可以分享一句話嗎？",">Sure.|好啊。","<Jesus said, \"*Come to me/come/rest*, and I will give you rest.\"|耶穌說：「到我這裡來，我就使你們得安息。」",">That's beautiful.|好美的話。","<Can I *pray* for you?|我可以為你禱告嗎？",">Yes, please.|好，請。","<*Thank/lord/jesus/god* you, Lord, for my friend.|主啊，謝謝祢，為我的朋友。"],
"朋友最近怎麼樣？|很累|很開心|很忙著搬家","I will give you {}.|rest=安息|peace=平安|hope=盼望",["耶穌邀請哪些人來？","Come to me, all you who labor and are heavily burdened, and I will give you rest. (Matthew 11:28)","勞苦擔重擔的人|有學問的人|年輕的人","凡勞苦擔重擔的人可以到我這裡來，我就使你們得安息（馬太福音 11:28，和合本）。"],FU);
U(3,"神愛世人","讀懂約翰福音 3:16，能說出其中的重點",["God loves you.|神愛你。","God so loved the world.|神愛世人。","He gave his Son.|祂賜下祂的兒子。","Whoever believes in him has eternal life.|信祂的人有永生。"],
"life|生命|live|住；活|life 字尾只有氣；live 的 i 短，字尾震動。","慕道朋友",
[">What do Christians believe?|基督徒相信什麼？","<We believe God *loves/love/loved* you.|我們相信神愛你。",">How do you know?|你怎麼知道？","<He gave his *Son/jesus*.|祂賜下祂的兒子。",">Why did he do that?|為什麼這樣做？","<So we can have eternal *life/live*.|使我們可以得永生。",">I want to know more.|我想知道更多。","<Let's *read/talk/come/meet* the Bible together.|我們一起讀聖經吧。"],
"朋友最後怎麼說？|想知道更多|不想聽|已經信了","God loves {}.|you=你|me=我|the world=世人|your family=你的家人",["誰可以得永生？","For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life. (John 3:16)","一切信祂的人|只有好人|只有以色列人","whoever 是「無論誰」。神愛世人，甚至將他的獨生子賜給他們，叫一切信他的，不致滅亡，反得永生（約翰福音 3:16，和合本）。"],FU);
U(4,"世界的光","讀懂約翰福音 8:12",["I am the light of the world.|我是世界的光。","Follow me.|跟從我。","I was in the dark.|我曾在黑暗中。","Now I see the light.|現在我看見光。"],
"light|光|right|對；右|light 舌尖頂上牙後面。","小組夥伴",
[">What did you read today?|你今天讀了什麼？","<I read about the *light/john/world*.|我讀到關於光的經文。",">What did Jesus say?|耶穌說了什麼？","<He said, \"I am the *light* of the world.\"|祂說：「我是世界的光。」",">How does that help you?|這對你有什麼幫助？","<I'm not *afraid/dark/alone/follow* in the dark.|我在黑暗中不害怕。",">Praise God!|讚美神！","<*Praise/amen* God!|讚美神！"],
"他今天讀到什麼？|光|水|糧食","I want to follow {}.|Jesus=耶穌|the light=光|him=祂",["跟從耶穌的人會怎樣？","I am the light of the world. He who follows me will not walk in the darkness, but will have the light of life. (John 8:12)","不在黑暗裡走|不會生病|不會疲倦","我是世界的光。跟從我的，就不在黑暗裡走，必要得著生命的光（約翰福音 8:12，和合本）。"],FU);
U(5,"凡事都能","讀懂腓立比書 4:13，為朋友加油",["I can do all things through Christ.|我靠著基督，凡事都能做。","He strengthens me.|祂加給我力量。","Don't give up.|不要放棄。","I'll pray for you.|我會為你禱告。"],
"pray|禱告|play|玩|pray 舌頭後縮，play 舌尖頂住。說錯會變成「我會為你玩」。","灰心的朋友",
[">I want to quit. This is too hard.|我想放棄，太難了。","<Don't *give up/quit*.|不要放棄。",">But I'm not strong.|可是我不夠堅強。","<Christ *strengthens/strong/strength/gives/christ/god* me. He can help you, too.|基督加給我力量，祂也能幫助你。",">Really?|真的嗎？","<Yes. I'll *pray* for you.|真的。我會為你禱告。",">Thank you. I needed that.|謝謝你，我很需要這句話。","<*You're welcome/welcome/god bless/anytime*. God bless you.|不客氣，神祝福你。"],
"朋友原本想怎麼樣？|放棄|搬家|請假","He gives me {}.|strength=力量|peace=平安|joy=喜樂",["力量從哪裡來？","I can do all things through Christ who strengthens me. (Philippians 4:13)","基督|自己的努力|朋友","我靠著那加給我力量的，凡事都能做（腓立比書 4:13，和合本）。"],FU);
U(6,"見證一：從前的我","用兩三句說出信主以前的光景",["Before I knew Jesus, I was lonely.|認識耶穌以前，我很孤單。","I was always worried.|我總是憂慮。","I tried to do everything by myself.|我什麼都想靠自己。","I had no peace.|我沒有平安。"],
"piece|一片|peas|豌豆|piece 字尾只有氣，和 peace 同音；peas 會震動。","朋友",
[">Can I ask you something? Why do you go to church?|可以問你一件事嗎？你為什麼去教會？","<*Before/i was/my life*, I was lonely.|以前我很孤單。",">Really? What was your life like?|真的嗎？你以前的生活是怎樣？","<I was always *worried/busy/angry/tired/sad/afraid*.|我總是憂慮。",">I know that feeling.|我懂那種感覺。","<I had no *peace/hope/joy*.|我沒有平安。"],
"他以前總是怎樣？|憂慮|開心|生病","I was {}.|lonely=孤單|worried=憂慮|angry=生氣|proud=驕傲",["作者以前靠誰？","Before I knew Jesus, I tried to do everything by myself. I was busy and tired. I had no peace.","靠自己|靠朋友|靠耶穌","by myself，靠我自己。"],FU);
U(7,"見證二：遇見耶穌","說出你怎樣認識耶穌",["A friend took me to church.|朋友帶我去教會。","I heard about God's love.|我聽見神的愛。","I asked Jesus into my life.|我請耶穌進到我的生命裡。","He forgave me.|祂赦免了我。"],
"heard|聽見（過去）|hard|困難|heard 嘴巴小而捲舌，hard 嘴巴張大。","朋友",
[">So what happened?|後來怎麼了？","<A friend took me to *church/friend*.|朋友帶我去教會。",">What did you hear there?|你在那裡聽見什麼？","<I heard about God's *love/jesus*.|我聽見神的愛。",">And then?|然後呢？","<I asked *Jesus/him/god/prayed/believe* into my life.|我請耶穌進到我的生命裡。",">Wow.|哇。","<He *forgave/loves/changed/saved* me.|祂赦免了我。"],
"誰帶他去教會？|朋友|父母|老師","I heard about {}.|God's love=神的愛|Jesus=耶穌|the Bible=聖經",["作者做了什麼決定？","One day, a friend took me to church. I heard about God's love. That night, I prayed and asked Jesus into my life.","請耶穌進入生命|搬到教會附近|開始教書","asked Jesus into my life，請耶穌進到我的生命裡。"],FU);
U(8,"見證三：現在的我","說出生命的改變，並溫柔地邀請",["Now I have peace.|現在我有平安。","Jesus changed my life.|耶穌改變了我的生命。","Would you like to come to church with me?|你願意和我一起去教會嗎？","No pressure.|不勉強。"],
"now|現在|know|知道|now 嘴巴由大變小，know 一直是圓的。","朋友",
[">How are you different now?|你現在有什麼不同？","<Now I have *peace/joy/hope*.|現在我有平安。",">I can see that.|我看得出來。","<Jesus *changed/jesus* my life.|耶穌改變了我的生命。",">I'd like to know more.|我想多了解一點。","<Would you like to *come/church* to church with me? No pressure.|你願意和我一起去教會嗎？不勉強。",">Maybe this Sunday.|也許這個星期天。","<*Great/wonderful/see you/ok*! I'll wait for you.|太好了！我等你。"],
"朋友可能什麼時候去？|這個星期天|下個月|今晚","Now I have {}.|peace=平安|joy=喜樂|hope=盼望",["這封短訊的語氣如何？","Hi Amy! We have a small group on Sunday at 10. Would you like to come? No pressure. I'd love to see you.","溫柔邀請，不勉強|命令|責備","No pressure，沒有壓力，不勉強。"],FU);
