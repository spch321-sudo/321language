/* 语言包：美式英文第 8–60 天（第 28 天在 pack-en-us.js）与选修课
   U(天数, 标题, 任务, [四句 "英文|中文"], 易混音 "A|中文|B|中文|诀窍", 对方身分,
     [对话 ">对方说|中文"、"<你说|中文"；*关键字* 说到就算过关，/ 分隔同义说法],
     听力题 "问题|正解|错|错", 替换句 "句型{}|词=中文|...", [阅读题, 看到的字（# 开头是招牌）, "正解|错|错", 说明], 选项) */
var SPECS = [], UNITS = [[1,7,'共通课：打开任何语言'],[8,13,'招呼与求救'],[14,20,'介绍自己'],[21,27,'数字、时间、金钱'],[28,34,'点餐'],[35,41,'问路与交通'],[42,48,'购物'],[49,55,'家人与日常'],[56,60,'总验收']];
function U(d,t,k,ph,pair,who,dl,gist,swap,read,o){SPECS.push({d:d,t:t,k:k,ph:ph,pair:pair,who:who,dl:dl,gist:gist,swap:swap,read:read,o:o||{}});}

/* ===== 招呼与求救 ===== */
U(8,"早安，再见","和邻居打招呼，再自然地道别",["Good morning!|早安！","How's it going?|最近好吗？","See you later!|待会见！（再见）","Have a good day!|祝你有美好的一天！"],
"bag|包包|back|后面|词尾要停住。bag 的 g 轻轻震动，back 的 k 只有气。","邻居",
[">Good morning!|早安！","<*Good morning/hi/hello/hey*!|早安！",">How's it going?|最近好吗？","<*Good/fine/great/well*, thanks.|很好，谢谢。",">Great! I have to run.|太好了！我得赶快走了。","<*See you/bye/have a good/later*!|待会见！"],
"邻居为什么要走了？|他有事要忙|他生病了|他听不懂","Good {}!|morning=早安|afternoon=午安|evening=晚上好",["这张卡片适合什么时候送？","Good morning! Have a good day!","早上|晚上睡前|生病时","morning 是早上。"]);
U(9,"你好吗","回答「你好吗」，再反问对方",["How are you?|你好吗？","I'm good, thanks. And you?|我很好，谢谢。你呢？","Not bad.|还不错。","I'm a little tired.|我有一点累。"],
"cap|帽子|cab|出租车|cab 的元音会稍微拉长一点。","同事",
[">Hey! How are you?|嗨！你好吗？","<I'm *good/fine/ok/great/tired/well*, thanks. *And you/how about you/you*?|我很好，谢谢。你呢？",">I'm a little tired today.|我今天有点累。","<*Take care/oh/sorry/me too/rest*.|保重，好好休息。",">Thanks! See you.|谢谢！再见。","<*See you/bye/later*!|再见！"],
"同事今天怎么样？|有点累|很生气|很饿","I'm {}.|good=很好|tired=累了|hungry=饿了|busy=很忙",["Amy 现在怎么样？","Hi! I'm a little tired today. And you? — Amy","有点累|很开心|在生气","a little tired，有一点累。"]);
U(10,"请说慢一点","听不懂时，让对方放慢并重说",["Sorry, I don't understand.|抱歉，我听不懂。","Please speak slowly.|请说慢一点。","Can you say that again?|你可以再说一次吗？","Got it. Thank you.|我懂了，谢谢。"],
"can|可以|can't|不可以|肯定的 can 轻而短；否定的 can't 重而长，词尾突然停住。","柜台人员",
[">You need to fill out this form and bring it to window six.|你需要填这张表，拿到六号窗口。","<Sorry, I *don't understand/slow/slowly/sorry/again*.|抱歉，我听不懂。",">No problem. This form. Window six.|没问题。这张表。六号窗口。","<*Window six/window 6/six/6*?|六号窗口？",">Yes, that's right.|对，没错。","<*Got it/thank/ok*. Thank you.|我懂了，谢谢。"],
"表格要拿到几号窗口？|六号|四号|十号","Please {}.|speak slowly=说慢一点|write it down=写下来|say it again=再说一次",["你该去哪里？","#WINDOW 6","六号窗口|六楼|第六街","window 是窗口，也是窗户。"]);
U(11,"这个怎么说","问出一个东西的英文和拼法",["What's this called?|这个叫什么？","How do you spell that?|怎么拼？","What does it mean?|这是什么意思？","How do you say it in English?|用英文怎么说？"],
"bad|不好|bat|球棒；蝙蝠|bad 的元音拉长，词尾轻轻收住。","老师",
[">Hi! Do you have a question?|嗨！你有问题吗？","<Yes. *What's this/what is this/called/say*?|有。这个叫什么？",">It's an umbrella.|这是雨伞。","<How do you *spell* that?|怎么拼？",">U-M-B-R-E-L-L-A.|U-M-B-R-E-L-L-A。","<*Got it/thank/umbrella*. Thank you.|我懂了，谢谢。"],
"学生问的东西是什么？|雨伞|包包|雨衣","What's {} in English?|this=这个|that=那个|the word=这个字",["这个字是什么？","#UMBRELLA","雨伞|帽子|手机","刚才老师拼给你听过。"]);
U(12,"请帮我一下","开口请人帮一个小忙",["Excuse me, can you help me?|不好意思，你可以帮我吗？","Can you take a picture for us?|你可以帮我们拍照吗？","One more, please.|请再一张。","You're very kind.|你人真好。"],
"rope|绳子|robe|长袍；浴袍|词尾的 p 只有气，b 会震动。","路人",
["<Excuse me, can you *help/take/picture/photo* me?|不好意思，你可以帮我吗？",">Sure! What do you need?|当然！你需要什么？","<Can you take a *picture/photo* for us?|你可以帮我们拍照吗？",">Of course. Say cheese! Is this okay?|没问题。笑一个！这张可以吗？","<One *more/great/good/yes/perfect*, please.|请再一张。",">Here you go.|给你。","<*Thank you/thank/kind*! You're very kind.|谢谢！你人真好。"],
"他请路人做什么？|拍照|带路|借钱","Can you {}?|help me=帮我|take a picture=拍照|open the door=开门|wait a minute=等一下",["这里可以拍照吗？","#NO PHOTOS","不可以|可以|要付钱","NO 加上名词，就是禁止。"]);
U(13,"单元验收：不让对话断掉","在图书馆听不懂时，让对话继续到办完事",["I'm looking for a book.|我在找一本书。","Where should I go?|我该去哪里？","Can you show me?|你可以带我看吗？","That's very helpful.|这帮了大忙。"],
"seat|座位|seed|种子|seed 的元音比较长。","馆员",
[">Good afternoon. How can I help you?|午安。有什么可以帮忙的？","<Hi. I'm looking for a *book*.|嗨，我在找一本书。",">Children's books are upstairs, and English books are in the back by the window.|童书在楼上，英文书在后面靠窗。","<Sorry, can you say that *again/slow/slowly*?|抱歉，可以再说一次吗？",">English books are in the back.|英文书在后面。","<Can you *show/back* me?|你可以带我看吗？",">Sure. Follow me.|好，跟我来。","<*Thank you/thank/helpful*. That's very helpful.|谢谢，这帮了大忙。"],
"英文书在哪里？|后面|楼上|门口","I'm looking for {}.|a book=一本书|my phone=我的手机|the restroom=洗手间",["这里要注意什么？","#QUIET PLEASE","保持安静|不能进入|小心地滑","quiet 是安静。"],{exam:1});

/* ===== 介绍自己 ===== */
U(14,"我的名字","说出名字，并问对方的名字",["My name is Mei Lin.|我的名字是林美。","Please call me Mei.|请叫我美。","What's your name?|你叫什么名字？","Nice to meet you.|很高兴认识你。"],
"live|住|leave|离开|live 短而放松，leave 长、嘴角拉开。","新朋友",
[">Hi, I'm David. What's your name?|嗨，我是大卫。你叫什么名字？","<*My name/I'm/call me* is Mei Lin.|我的名字是林美。",">Sorry, how do you say that?|抱歉，怎么念？","<Please *call me/Mei/it's* Mei.|请叫我美。",">Nice to meet you, Mei!|很高兴认识你，美！","<*Nice to meet/you too* you, too.|我也很高兴认识你。"],
"新朋友叫什么名字？|David|Daniel|Mei","Please call me {}.|Mei=美|Grace=恩慈（英文名）|Mr. Chen=陈先生",["这是谁的名牌？","HELLO, MY NAME IS\nGRACE","Grace|Hello|没有写","名字写在最下面。"]);
U(15,"我从哪里来","说出来自哪里、住在哪里",["Where are you from?|你从哪里来？","I'm from Taiwan.|我来自台湾。","I live in Taipei.|我住在台北。","It's a beautiful place.|那是很美的地方。"],
"fill|填满|feel|感觉|fill 放松，feel 用力拉长。","邻座乘客",
[">Hi there! Where are you from?|你好！你从哪里来？","<I'm *from* Taiwan.|我来自台湾。",">Oh, nice! Do you live in Taipei?|喔，真好！你住在台北吗？","<*Yes/no/live*, I live in Taipei.|对，我住在台北。",">What's it like there?|那里怎么样？","<It's a *beautiful/nice/great/good/busy* place.|那是很美的地方。",">I'd love to visit!|我好想去看看！","<You're *welcome/come/please* anytime.|随时欢迎你来。"],
"乘客想做什么？|去台湾看看|换座位|学中文","I live in {}.|Taipei=台北|a small town=小镇|the city=城市里",["Ken 住在哪里？","I'm Ken. I'm from Japan, but I live in New York.","纽约|日本|台湾","from 是来自，live in 是现在住在。"]);
U(16,"我的工作","说出你做什么，也问对方",["What do you do?|你做什么工作？","I'm a teacher.|我是老师。","I work at a hospital.|我在医院工作。","I'm retired.|我退休了。"],
"it|它|eat|吃|it 短，eat 长。","聚会上的客人",
[">So, what do you do?|你做什么工作呢？","<I'm *a/an/retired/work* teacher.|我是老师。",">That's wonderful. Do you like it?|真棒。你喜欢吗？","<*Yes/like/love/no*, I love it.|喜欢，我很喜欢。",">Good for you!|真好！","<What do you *do/about you*?|你做什么工作？",">I'm a nurse.|我是护理师。","<That's *great/wonderful/nice/good/hard*!|真了不起！"],
"客人做什么工作？|护理师|老师|厨师","I'm {}.|a teacher=老师|an engineer=工程师|a homemaker=家庭主妇（夫）|retired=退休了",["这家店在找什么人？","#NOW HIRING: COOK","厨师|店员|司机","hiring 是征人，cook 是厨师。"]);
U(17,"我的家人","用照片介绍两位家人",["This is my family.|这是我的家人。","I have two children.|我有两个孩子。","This is my wife.|这是我太太。","She's a student.|她是学生。"],
"his|他的|he's|他是|his 短，he's 长。","朋友",
[">Is this your family?|这是你的家人吗？","<Yes. *This is/my family/yes* my family.|对，这是我的家人。",">They look happy! Do you have children?|他们看起来好快乐！你有孩子吗？","<I have *two/one/three/no/yes/a son/a daughter* children.|我有两个孩子。",">How old are they?|他们几岁？","<They're *ten/10/twelve/12/years/twenty/old* and twelve.|十岁和十二岁。",">So sweet!|真可爱！","<*Thank* you.|谢谢。"],
"孩子有几个？|两个|三个|一个","This is my {}.|mother=妈妈|father=爸爸|son=儿子|daughter=女儿|friend=朋友",["照片里有谁？","This is my husband, Tom, and our daughter, Lily.","先生和女儿|两个孩子|爸爸和妈妈","husband 先生，daughter 女儿。"]);
U(18,"我喜欢什么","聊出一个共同的兴趣",["What do you like to do?|你喜欢做什么？","I like to cook.|我喜欢煮菜。","I don't like coffee.|我不喜欢咖啡。","Me too!|我也是！"],
"chip|薯片|cheap|便宜|chip 短，cheap 长。","同学",
[">What do you like to do on weekends?|你周末喜欢做什么？","<I like to *cook/walk/read/sing/travel/music/like*.|我喜欢煮菜。",">Me too! What do you cook?|我也是！你煮什么？","<I cook *noodles/rice/soup/chicken/chinese/food*.|我煮面。",">Yum! I like to walk in the park, too.|好香！我也喜欢在公园走路。","<*Me too/let's/great/nice/I like*! Let's go together.|我也是！我们一起去吧。"],
"同学还喜欢做什么？|在公园走路|游泳|看电影","I like to {}.|cook=煮菜|walk=走路|sing=唱歌|read=读书|travel=旅行",["Ben 不喜欢什么？","I'm Ben. I like tea and music. I don't like coffee.","咖啡|茶|音乐","don't like，不喜欢。"]);
U(19,"填一张表格","口头报出姓名、电话和电子邮件",["My last name is Lin.|我姓林。","L as in lion.|L，lion 的 L。","My phone number is 555-0123.|我的电话是 555-0123。","It's mei at mail dot com.|是 mei@mail.com。"],
"sit|坐|seat|座位|sit 短，seat 长。","柜台",
[">Can I have your last name, please?|请问您贵姓？","<It's *Lin/last name/my/it's*. L-I-N.|姓林，L-I-N。",">And your phone number?|您的电话？","<It's five five five, *zero/oh/one/two/three/five/0/1/2/5* one two three.|是 555-0123。",">Email address?|电子邮件？","<It's mei *at/@* mail dot com.|是 mei@mail.com。",">You're all set.|都好了。","<*Thank/great* you.|谢谢。"],
"柜台没有问哪一项？|生日|电话|电子邮件","My {} is on the form.|name=名字|address=地址|phone number=电话号码|email=电子邮件",["LAST NAME 这一格要填什么？","FIRST NAME: ______\nLAST NAME: ______","姓|名|电话","first name 是名，last name 是姓。美国人把名放前面。"]);
U(20,"单元验收：一分钟自我介绍","在聚会中介绍自己，并问对方两个问题",["Let me introduce myself.|让我自我介绍。","I'm learning English.|我在学英文。","Do you have any children?|你有孩子吗？","It was nice talking to you.|跟你聊天很开心。"],
"slip|滑倒|sleep|睡觉|slip 短，sleep 长。","教会新朋友",
[">Hi! I don't think we've met. I'm Sarah.|嗨！我们好像没见过。我是莎拉。","<Hi, *I'm/my name/call me* Mei. Nice to meet you.|嗨，我是美，很高兴认识你。",">Nice to meet you! Are you new here?|很高兴认识你！你是新来的吗？","<*Yes/from/I'm*, I'm from Taiwan. I'm learning English.|对，我来自台湾，我在学英文。",">Your English is good! What do you do?|你英文很好！你做什么工作？","<I'm *a/an/retired/work* teacher. What do you do?|我是老师。你呢？",">I work at a bank. Oh, I have to go.|我在银行工作。喔，我得走了。","<It was *nice/good/great/bye/see you* talking to you.|跟你聊天很开心。"],
"Sarah 在哪里工作？|银行|学校|医院","I'm learning {}.|English=英文|Japanese=日文|to cook=煮菜",["写这段话的人在学什么？","Hi, I'm Mei. I'm from Taiwan. I'm a teacher, and I'm learning English.","英文|中文|教书","learning 是正在学。"],{exam:1});

/* ===== 数字、时间、金钱 ===== */
U(21,"电话号码","听懂并复述一组号码",["What's your phone number?|你的电话几号？","Let me write it down.|让我写下来。","Is that a five or a nine?|是五还是九？","That's correct.|正确。"],
"five|五|nine|九|five 上齿碰下唇；nine 从鼻子出声。","诊所人员",
[">Our number is five five five, zero one four nine.|我们的电话是 555-0149。","<*Is that/again/slow/sorry/five/nine* a five or a nine?|最后是五还是九？",">Nine. Zero one four nine.|九。0149。","<Zero one four *nine/9/0149*. Is that correct?|0149，对吗？",">That's correct.|正确。","<*Thank/great* you.|谢谢。"],
"最后一个数字是？|9|5|1","I have {} books.|one=一|three=三|seven=七|ten=十|twelve=十二",["要打哪一支电话预约？","CALL 555-0149 TO BOOK","555-0149|555-0145|555-1049","book 当动词是预约。"]);
U(22,"十三还是三十","分清楚 -teen 和 -ty",["Thirteen or thirty?|十三还是三十？","Three zero?|三、零吗？","I'm on the fifteenth floor.|我在十五楼。","There are twenty people.|有二十个人。"],
"thirteen|十三|thirty|三十|thirteen 后面重，thirty 前面重。","饭店人员",
[">Your room is on the thirteenth floor. Room thirteen thirty.|您的房间在 13 楼，1330 号房。","<Sorry, *thirteen/thirty/13/30/again* or thirty?|抱歉，13 还是 30？",">Thirteenth floor. One three.|13 楼，一、三。","<And the *room/number* number?|房号呢？",">Thirteen thirty. One three three zero.|1330。一、三、三、零。","<*Got it/thank/ok/1330/thirteen*. Thank you.|我懂了，谢谢。"],
"房间在几楼？|13 楼|30 楼|3 楼","There are {} people.|thirteen=13|thirty=30|fifteen=15|fifty=50",["这部电梯最多坐几人？","#MAX. 15 PEOPLE","15 人|50 人|5 人","max. 是 maximum，最多。"]);
U(23,"多少钱","问价钱并听懂金额",["How much is this?|这个多少钱？","How much are these?|这些多少钱？","That's too expensive.|太贵了。","I'll take it.|我买了。"],
"fourteen|十四|forty|四十|fourteen 后面重，forty 前面重。","摊贩",
["<Hi. *How much* is this?|嗨，这个多少钱？",">That one's forty dollars.|那个 40 元。","<That's too *expensive/much*. How about this one?|太贵了。这个呢？",">This one's only fourteen.|这个只要 14 元。","<Great. I'll *take/buy/get/yes* it.|太好了，我买了。",">Out of twenty? Here's six back.|收您 20 元，找您 6 元。","<*Thank you/thank/bye*!|谢谢！"],
"他买的东西多少钱？|14 元|40 元|6 元","How much is the {}?|hat=帽子|bag=包包|book=书|ticket=票",["买两个要多少钱？","#2 FOR $5","五元|两元|十元","2 for $5，两个五块。"]);
U(24,"现在几点","问时间，并听懂几点开门",["What time is it?|现在几点？","It's ten thirty.|十点半。","What time do you open?|你们几点开门？","We close at nine.|我们九点关门。"],
"fifteen|十五|fifty|五十|fifteen 后面重，fifty 前面重。","店家电话",
[">Hello, City Books.|您好，城市书店。","<Hi. What time do you *open*?|嗨，你们几点开门？",">We open at nine thirty.|九点半开门。","<And what time do you *close*?|几点关门？",">We close at eight on Sundays.|星期天八点关门。","<*Thank you/thank/great/ok*. Bye.|谢谢，再见。"],
"书店几点开门？|九点半|八点|九点","It's {}.|ten o'clock=十点整|ten fifteen=十点十五分|ten thirty=十点半|noon=中午十二点",["星期天几点关门？","OPEN\nMon–Sat 9:30–9:00\nSun 10:00–8:00","八点|九点|十点","Sun 是 Sunday，星期日。"]);
U(25,"星期几、几月几号","说出生日或约会日期",["What day is it today?|今天星期几？","It's Tuesday.|星期二。","My birthday is May third.|我的生日是五月三日。","The meeting is on Friday.|会议在星期五。"],
"Tuesday|星期二|Thursday|星期四|Thursday 要咬舌尖 th。","接待员",
[">When is your appointment?|您预约哪一天？","<It's on *Thursday/Friday/Monday/Tuesday/Wednesday*.|星期四。",">Is that May third or May tenth?|是五月三日还是十日？","<May *third/3rd/3/tenth/10*.|五月三日。",">And your date of birth?|您的生日是？","<*June/January/February/March/April/May/July/August/September/October/November/December* fifth, nineteen seventy.|1970 年 6 月 5 日。",">Thank you. You're all set.|谢谢，都好了。","<*Thank/great/see you* you.|谢谢。"],
"预约在星期几？|星期四|星期二|星期五","See you on {}.|Monday=星期一|Wednesday=星期三|Saturday=星期六|Sunday=星期日",["这是哪一天？","#DATE: 05/03","五月三日|三月五日|五点三分","美国人先写月，再写日。"]);
U(26,"约个时间","和朋友约好见面的时间地点",["Are you free tomorrow?|你明天有空吗？","How about three o'clock?|三点怎么样？","I can't make it.|我没办法去。","Let's meet at the station.|我们在车站见。"],
"sixteen|十六|sixty|六十|sixteen 后面重，sixty 前面重。","朋友电话",
["<Hi! Are you *free/busy* tomorrow?|嗨！你明天有空吗？",">I'm busy in the morning, but I'm free after two.|早上很忙，两点以后有空。","<How about *three/3/two/2/four/4/afternoon* o'clock?|三点怎么样？",">Perfect. Where should we meet?|太好了。在哪里见？","<Let's *meet/at* at the station.|我们在车站见。",">Great. See you then!|好，到时见！","<*See you/bye*!|再见！"],
"朋友什么时候有空？|两点以后|早上|晚上","How about {}?|three o'clock=三点|Friday=星期五|lunch=吃午餐|next week=下星期",["他们几点见面？","Hi Mei! Can we meet at 3:30 today? The train is late.","三点半|三点|十三点","at 3:30，在三点半。"]);
U(27,"单元验收：打电话预约","用电话约好剪头发的日期、时间和价钱",["I'd like to make an appointment.|我想预约。","Do you have anything on Friday?|星期五有空档吗？","How long does it take?|要多久？","Friday at two thirty.|星期五两点半。"],
"eighteen|十八|eighty|八十|eighteen 后面重，eighty 前面重。","发廊",
[">Star Hair Salon. How can I help you?|星星发廊，您好。","<I'd like to make an *appointment/haircut/book*.|我想预约。",">Sure. What day works for you?|好的，您哪天方便？","<*Friday/Monday/Tuesday/Wednesday/Thursday/Saturday*, please.|星期五，谢谢。",">We have ten fifteen or two thirty.|有十点十五分和两点半。","<*Two thirty/2:30/ten fifteen/10:15/two/ten*, please. How much is it?|两点半，谢谢。多少钱？",">It's thirty dollars. Can I have your name?|30 元。请问大名？","<It's *Mei/name/it's/my*. Thank you.|我是美，谢谢。"],
"剪头发多少钱？|30 元|13 元|50 元","Do you have anything {}?|on Friday=星期五|in the morning=早上|after five=五点以后",["预约是什么时候？","APPOINTMENT\nFri. June 4, 2:30 PM\nMei Lin","六月四日下午两点半|四月六日下午两点半|六月四日早上两点半","PM 是下午，AM 是上午。"],{exam:1});

/* ===== 点餐 ===== */
U(29,"有两位吗","进餐厅，要到想要的座位",["A table for two, please.|两位，谢谢。","Do you have a reservation?|您有订位吗？","Can we sit by the window?|我们可以坐窗边吗？","How long is the wait?|要等多久？"],
"I can sit here.|我可以坐这里|I can't sit here.|我不可以坐这里|can't 说得重，词尾停住。","带位员",
[">Hi! Do you have a reservation?|嗨！有订位吗？","<No. A table for *two/2/three/four*, please.|没有。两位，谢谢。",">It's about a ten-minute wait. Is that okay?|大约等十分钟，可以吗？","<*Sure/ok/yes/fine/that's*, that's fine.|可以，没问题。",">Mei, party of two? Your table is ready.|美，两位？您的座位好了。","<Can we sit by the *window*?|我们可以坐窗边吗？",">Of course. Right this way.|当然，这边请。","<*Thank* you.|谢谢。"],
"要等多久？|十分钟|二十分钟|不用等","A table for {}, please.|two=两位|four=四位|six=六位",["看到这个牌子，你该怎么做？","#PLEASE WAIT TO BE SEATED","等人带位|自己找位子|站着吃","等店员带你入座。"]);
U(30,"点主餐","问推荐并点一份主餐",["What do you recommend?|你推荐什么？","I'll have the chicken.|我要鸡肉。","What comes with it?|有附什么？","That sounds good.|听起来不错。"],
"soup|汤|soap|肥皂|soup 嘴巴小圆，soap 嘴巴由大到小。","服务生",
[">Are you ready to order?|可以点餐了吗？","<What do you *recommend/good/popular*?|你推荐什么？",">The grilled chicken is very popular.|烤鸡很受欢迎。","<I'll *have/take/chicken/get* the chicken, please.|我要鸡肉，谢谢。",">Soup or salad?|附汤还是沙拉？","<*Soup/salad*, please.|汤，谢谢。",">Anything to drink?|要喝什么？","<Just *water/tea/coffee/juice/no*, please.|水就好。"],
"什么很受欢迎？|烤鸡|牛排|汤","I'll have the {}.|chicken=鸡肉|fish=鱼|steak=牛排|noodles=面",["套餐附什么？","GRILLED CHICKEN $16.95\nComes with soup or salad","汤或沙拉|汤和沙拉|饮料","or 是「或」，只能选一样。"]);
U(31,"不要加辣","说出不能吃的东西和特别要求",["No onions, please.|不要洋葱，谢谢。","Is it spicy?|会辣吗？","I'm allergic to nuts.|我对坚果过敏。","Can I get it without cheese?|可以不要加起司吗？"],
"There are nuts in it.|里面有坚果|There are no nuts in it.|里面没有坚果|听准 no 这个字；关系到过敏时，一定要再问一次。","服务生",
[">What can I get for you?|要点什么？","<The noodles, please. Is it *spicy/hot*?|我要面。会辣吗？",">A little. I can make it mild.|有一点。可以做不辣的。","<Yes, please. And I'm *allergic/nuts/peanuts* to nuts.|好，麻烦你。我对坚果过敏。",">Thanks for telling me. No nuts.|谢谢你告诉我。不放坚果。","<And no *onions/cheese/onion/meat*, please.|也不要洋葱，谢谢。",">Got it.|好的。","<*Thank* you so much.|非常感谢。"],
"客人对什么过敏？|坚果|洋葱|起司","No {}, please.|onions=洋葱|ice=冰块|sugar=糖|meat=肉",["对花生过敏的人可以吃吗？","#CONTAINS PEANUTS","不可以|可以|要加热","contains 是「含有」。不确定时一定要问店员。"]);
U(32,"再来一点","用餐中加点，并反映送错的餐",["Can I get some more water?|可以再给我一些水吗？","Excuse me, I ordered the fish.|不好意思，我点的是鱼。","Can I get a fork?|可以给我叉子吗？","No problem.|没关系。"],
"fork|叉子|folk|民间的；人们|fork 要卷舌，folk 不卷。","服务生",
[">Here's your steak. Enjoy!|您的牛排，请慢用！","<Excuse me, I ordered the *fish/chicken/ordered*.|不好意思，我点的是鱼。",">Oh, I'm so sorry! I'll fix that.|喔，真抱歉！我马上处理。","<No *problem/worries/ok/fine*.|没关系。",">Here's your fish. Can I get you anything else?|您的鱼来了。还需要什么吗？","<Some more *water/fork/napkins*, please.|请再给我一些水。",">Right away.|马上来。","<*Thank* you.|谢谢。"],
"送错了什么？|牛排|鱼|水","Can I get {}?|a fork=叉子|a napkin=餐巾纸|some more water=多一点水|the menu=菜单",["这杯饮料可以续杯吗？","#FREE REFILLS","可以，免费|不可以|要加钱","refill 是再倒满。"]);
U(33,"结账与小费","要帐单、付款，并打包",["Can I get the check, please?|请给我帐单。","Can we split the bill?|我们可以分开付吗？","Can I get a box?|可以给我一个打包盒吗？","Keep the change.|不用找了。"],
"check|帐单；支票|chick|小鸡|check 嘴巴开一点，chick 小一点。","服务生",
[">How was everything?|餐点还好吗？","<It was *great/good/delicious/wonderful*. Can I get a box?|很好吃。可以给我打包盒吗？",">Sure. Any dessert today?|好的。要甜点吗？","<No, thanks. Just the *check/bill*, please.|不用，谢谢。请给我帐单。",">Here you go. Cash or card?|给您。现金还是刷卡？","<*Card/cash*, please.|刷卡，谢谢。",">Thank you! Have a good night.|谢谢！晚安。","<*You too/thank/good night*!|你也是！"],
"客人有没有吃甜点？|没有|有|打包带走","Can I get the {}?|check=帐单|receipt=收据|menu=菜单",["小费要另外给吗？","SUBTOTAL $40.00\nTAX $3.20\nTIP $______\nTOTAL $______","要，自己填|已经含在内|不能给","TIP 空白，表示由你填。美国餐厅有人服务的座位通常要给小费，先看帐单有没有已经加上。"]);
U(34,"单元验收：吃一顿晚餐","从入座到结账，独立完成一顿晚餐",["I have a reservation for six o'clock.|我订了六点的位子。","Is there anything without meat?|有不含肉的餐吗？","I'll have the same.|我要一样的。","Everything was delicious.|每道都很好吃。"],
"I'd like water.|我想要水|I like water.|我喜欢水|I'd 的 d 很轻，但意思不同：想要／喜欢。","服务生",
[">Good evening. Do you have a reservation?|晚安。有订位吗？","<Yes, for *six/6/seven/two/Lin/yes* o'clock. Mei Lin.|有，六点，林美。",">Right this way. What can I get you?|这边请。要点什么？","<I'll *have/like/get/take/fish/chicken* the fish, please.|我要鱼，谢谢。",">Sorry, we're out of fish tonight.|抱歉，今晚鱼卖完了。","<OK. What do you *recommend/chicken/then/have*?|好。你推荐什么？",">The vegetable pasta is great.|蔬菜意大利面很棒。","<That *sounds/good/great/ok/pasta* good.|听起来不错。",">How was your dinner?|晚餐还好吗？","<*Delicious/great/good*. Can I get the check, please?|很好吃。请给我帐单。"],
"什么卖完了？|鱼|意大利面|鸡肉","I'll have the {}.|same=一样的|pasta=意大利面|soup=汤|salad=沙拉",["哪一道不含肉？","DINNER\nBeef noodles $15\nVegetable pasta $14\nChicken rice $13","Vegetable pasta|Beef noodles|Chicken rice","beef 牛肉，chicken 鸡肉，vegetable 蔬菜。"],{exam:1});

/* ===== 问路与交通 ===== */
U(35,"在哪里","找到附近的车站",["Excuse me, where's the station?|不好意思，车站在哪里？","Is it far?|很远吗？","It's next to the bank.|在银行旁边。","It's across from the park.|在公园对面。"],
"right|右边；对|light|灯；轻|right 舌尖不碰任何地方，light 舌尖顶上牙后面。","路人",
["<Excuse me, where's the *station/train/bus*?|不好意思，车站在哪里？",">It's next to the bank, across from the park.|在银行旁边，公园对面。","<Is it *far/walk/close*?|很远吗？",">No, it's a five-minute walk.|不远，走路五分钟。","<*Next to/bank/great/ok/across* the bank. Got it.|银行旁边，我懂了。",">You got it!|没错！","<*Thank* you!|谢谢！"],
"车站在哪里？|银行旁边|公园里面|银行对面","Where's the {}?|station=车站|bank=银行|hospital=医院|supermarket=超市",["往哪里走是车站？","#STATION →","右边|左边|直走","看箭头方向。"]);
U(36,"左转右转","听懂路线，并复述一次",["Go straight.|直走。","Turn left at the light.|红绿灯左转。","Turn right at the corner.|转角右转。","It's on your left.|在你左边。"],
"road|路|load|装载|road 舌头往后缩，load 舌尖顶住。","路人",
["<How do I *get to/go to/where/find* the museum?|博物馆怎么走？",">Go straight for two blocks, then turn left at the light.|直走两个街区，红绿灯左转。","<Two blocks, then turn *left/two* at the light?|两个街区，红绿灯左转？",">Yes. It's on your right.|对，就在你右手边。","<On my *right*. Got it.|在我右边，懂了。",">Have fun!|玩得开心！","<*Thank* you!|谢谢！"],
"红绿灯要往哪里转？|左转|右转|直走","How do I get to the {}?|museum=博物馆|airport=机场|beach=海边|hotel=饭店",["这条路可以左转吗？","#NO LEFT TURN","不可以|可以|只能左转","NO LEFT TURN，禁止左转。"]);
U(37,"搭公车","确认公车有到，并在对的站下车",["Does this bus go to downtown?|这班公车到市中心吗？","How much is the fare?|车资多少？","Where do I get off?|我在哪里下车？","Can you tell me when we get there?|到了可以告诉我吗？"],
"glass|玻璃；玻璃杯|grass|草|glass 舌尖顶上去，grass 舌头缩起来。","司机",
["<Hi. Does this bus go to *downtown/go/hospital/station*?|嗨，这班车到市中心吗？",">Yes, it does. Two dollars, please.|有到。两块钱。","<Here you go. Where do I *get off/stop*?|给你。我在哪里下车？",">Main Street. It's six stops.|缅因街，六站。","<Can you *tell me/let me know/call* when we get there?|到了可以告诉我吗？",">Sure thing.|没问题。","<*Thank* you.|谢谢。"],
"要坐几站？|六站|两站|十六站","Does this bus go to {}?|downtown=市中心|the airport=机场|the hospital=医院",["这是什么地方？","#BUS STOP","公车站|公车总站收费处|停车场","bus stop 是路边的公车站牌。"]);
U(38,"买车票","在车站买一张来回票",["One ticket to Boston, please.|一张到波士顿的票，谢谢。","Round trip or one way?|来回还是单程？","What time does it leave?|几点开？","Which platform?|哪个月台？"],
"lane|车道|rain|雨|lane 舌尖顶住，rain 舌头后缩。","售票员",
[">Next, please!|下一位！","<One *ticket/Boston/one* to Boston, please.|一张到波士顿的票，谢谢。",">Round trip or one way?|来回还是单程？","<*Round trip/one way/round*, please.|来回，谢谢。",">That's fifty-two dollars.|52 元。","<What *time/leave/when* does it leave?|几点开？",">Ten forty, from platform three.|10 点 40 分，三号月台。","<Platform *three/3/thank*. Thank you.|三号月台，谢谢。"],
"火车从几号月台开？|三号|二号|十号","One ticket to {}, please.|Boston=波士顿|New York=纽约|Chicago=芝加哥",["往纽约的车现在怎么了？","10:40 NEW YORK — DELAYED\n10:55 BOSTON — ON TIME","误点|准时|取消","delayed 误点，on time 准时，canceled 取消。"]);
U(39,"搭出租车","告诉司机地点，并请他停车",["Can you take me to this address?|可以载我到这个地址吗？","How long will it take?|要多久？","Please stop here.|请在这里停。","Can you open the trunk?|可以开后车厢吗？"],
"fly|飞|fry|炸|fly 舌尖顶住，fry 舌头后缩。","司机",
[">Hi! Where to?|嗨！去哪里？","<Can you take me to *this address/address/hotel/airport/take*?|可以载我到这个地址吗？",">Sure. Hop in.|好，上车。","<How *long/far* will it take?|要多久？",">About twenty minutes. There's some traffic.|大约 20 分钟，有点塞车。","<OK. Please *stop/here/ok* here.|好。请在这里停。",">That's eighteen dollars.|18 元。","<Here's twenty. *Keep/thank/here* the change.|这里是 20 元，不用找了。"],
"车资多少？|18 元|80 元|20 元","Please {}.|stop here=在这里停|turn right=右转|wait here=在这里等",["这里可以叫到什么？","#TAXI STAND","出租车|公车|飞机","taxi stand，出租车招呼站。"]);
U(40,"在机场","报到、托运，并找到登机门",["I'd like to check in.|我要报到。","One bag to check.|一件行李托运。","Can I have an aisle seat?|可以给我走道的位子吗？","Where's gate twenty-two?|22 号登机门在哪里？"],
"gate|大门；登机门|date|日期|gate 声音从喉咙后面出来，date 舌尖顶住。","地勤",
[">Passport, please. Any bags to check?|请出示护照。有行李要托运吗？","<Yes, *one/two/1/2/yes/bag* bag.|有，一件。",">Window or aisle?|靠窗还是走道？","<*Aisle/window*, please.|走道，谢谢。",">Boarding is at nine fifteen, gate twenty-two.|9 点 15 分登机，22 号登机门。","<Where's *gate/where/22/twenty* twenty-two?|22 号登机门在哪里？",">Go through security and turn left.|过安检后左转。","<*Thank* you.|谢谢。"],
"几点登机？|9 点 15 分|9 点 50 分|22 点","Can I have {} seat?|an aisle=走道|a window=靠窗|a different=不同的",["几点要到登机门？","GATE 22　SEAT 14C\nBOARDING 9:15 AM","早上 9 点 15 分|晚上 9 点 15 分|2 点 20 分","boarding 登机，AM 早上。"]);
U(41,"单元验收：迷路了","走错站，靠自己问路回到饭店",["I think I'm lost.|我好像迷路了。","I'm going to the Star Hotel.|我要去星星饭店。","Am I going the right way?|我走的方向对吗？","Can you show me on the map?|可以在地图上指给我看吗？"],
"wrong|错的|long|长的|wrong 的 w 不发音，舌头后缩。","站务员",
["<Excuse me, I think I'm *lost/help*.|不好意思，我好像迷路了。",">Where are you trying to go?|你要去哪里？","<The Star *Hotel/star*.|星星饭店。",">You need the blue line. Take it two stops, get off at Park Street, and turn right.|你要搭蓝线，坐两站，公园街下车，右转。","<Can you show me on the *map/again/slow/show*, please?|可以在地图上指给我看吗？",">Sure. Blue line, two stops, Park Street.|好。蓝线，两站，公园街。","<Blue line, *two/blue/park* stops, Park Street. Is it far?|蓝线，两站，公园街。远吗？",">No, just ten minutes.|不远，十分钟。","<*Thank* you so much!|非常感谢！"],
"要在哪里下车？|公园街|缅因街|星星街","I'm going to {}.|the Star Hotel=星星饭店|the airport=机场|Park Street=公园街",["这里是哪一线的月台？","#BLUE LINE — DOWNTOWN","蓝线往市中心|红线往机场|蓝线往机场","blue 蓝色，downtown 市中心。"],{exam:1});

/* ===== 购物 ===== */
U(42,"我先看看","回应店员，并问商品在哪里",["I'm just looking, thanks.|我只是看看，谢谢。","Do you have umbrellas?|你们有卖雨伞吗？","What aisle is it in?|在第几排？","I found it.|我找到了。"],
"think|想|sink|沉；水槽|think 舌尖轻咬，sink 舌头在牙齿后面。","店员",
[">Hi! Can I help you find something?|嗨！需要帮忙找东西吗？","<I'm just *looking/no*, thanks.|我只是看看，谢谢。",">No problem. Let me know if you need anything.|没问题，有需要再告诉我。","<Actually, do you have *umbrellas/umbrella/have*?|对了，你们有雨伞吗？",">Yes, aisle seven, on the left.|有，第七排，左边。","<*Aisle/seven/7/thank* seven. Thank you.|第七排，谢谢。"],
"雨伞在第几排？|第七排|第十一排|第一排","Do you have {}?|umbrellas=雨伞|batteries=电池|toothpaste=牙膏|shampoo=洗发精",["牙膏在哪一排？","AISLE 5: Shampoo, Soap\nAISLE 6: Toothpaste, Tissues","第六排|第五排|第七排","tooth 牙齿，toothpaste 牙膏。"]);
U(43,"大小和颜色","要到你要的尺寸和颜色",["Do you have this in blue?|这个有蓝色的吗？","I need a larger size.|我需要大一点的。","What size are you?|你穿几号？","I'm a medium.|我穿中号。"],
"three|三|tree|树|three 咬舌尖送气，tree 舌尖顶住。","店员",
["<Hi. Do you have this in *blue/black/red/white/green*?|嗨，这个有蓝色的吗？",">Let me check. What size are you?|我看看。您穿几号？","<I'm a *medium/small/large*.|我穿中号。",">We have a medium in blue. Here you go.|蓝色中号有货，给您。","<*Great/perfect/thank*! Thank you.|太好了！谢谢。",">Would you like to try it on?|要试穿吗？","<*Yes/sure/no*, please.|好，麻烦你。"],
"客人要什么颜色？|蓝色|黑色|白色","Do you have this in {}?|blue=蓝色|black=黑色|white=白色|a large=大号",["这件是什么尺寸？","#SIZE: L","大号|中号|小号","S 小、M 中、L 大。"]);
U(44,"试穿","找到试衣间，说出合不合身",["Can I try this on?|我可以试穿吗？","It's too tight.|太紧了。","It fits well.|很合身。","It's too long.|太长了。"],
"thank|感谢|sank|沉了|thank 咬舌尖。很多人说成 sank you。","店员",
["<Can I *try* this on?|我可以试穿吗？",">Sure. The fitting rooms are in the back.|可以，试衣间在后面。","<*Thank/ok* you.|谢谢。",">How does it fit?|合身吗？","<It's too *tight/small/big/long/short/large*.|太紧了。",">Let me get you a larger one.|我拿大一点的给您。","<This one *fits/good/great/perfect* well. I'll take it.|这件很合身，我买了。"],
"第一件怎么了？|太紧|太长|太贵","It's too {}.|tight=紧|big=大|long=长|short=短|expensive=贵",["这个房间是做什么的？","#FITTING ROOM","试衣服|结账|休息","fit 是合身，fitting room 是试衣间。"]);
U(45,"有打折吗","问折扣，并决定买不买",["Is this on sale?|这个有特价吗？","It's twenty percent off.|打八折。","Do you have anything cheaper?|有便宜一点的吗？","I'll think about it.|我考虑一下。"],
"mouth|嘴巴|mouse|老鼠；鼠标|mouth 最后咬舌尖。","店员",
["<Is this on *sale/discount*?|这个有特价吗？",">Yes! It's twenty percent off today.|有！今天打八折。","<How *much* is it now?|现在多少钱？",">It's forty dollars.|40 元。","<Do you have anything *cheaper/less*?|有便宜一点的吗？",">This one is twenty-five.|这个 25 元。","<OK. I'll *take/think/get/buy* it.|好，我买了。",">Great choice!|好眼光！","<*Thank* you.|谢谢。"],
"今天的折扣是？|少付 20%|少付 80%|买一送一","Do you have anything {}?|cheaper=便宜一点|bigger=大一点|smaller=小一点|else=别的",["原价 100 元，现在要付多少？","#30% OFF","70 元|30 元|130 元","30% off 是减掉三成，也就是中文的七折。"]);
U(46,"付款","结账时回答店员的问题",["Did you find everything okay?|东西都找到了吗？","Can I pay by card?|可以刷卡吗？","I don't need a bag.|我不需要袋子。","Can I get a receipt?|可以给我收据吗？"],
"they|他们|day|日子|they 咬舌尖震动，day 舌尖顶住。","收银员",
[">Hi! Did you find everything okay?|嗨！东西都找到了吗？","<*Yes/yeah*, thank you.|有，谢谢。",">Do you need a bag?|需要袋子吗？","<*No/yes/bag*, I don't need a bag.|不用，我不需要袋子。",">Your total is thirty-two sixteen.|总共 32.16 元。","<Can I pay by *card/cash*?|可以刷卡吗？",">Sure. Tap or insert your card.|可以，感应或插卡。","<Can I get a *receipt*, please?|可以给我收据吗？"],
"总共多少钱？|32.16 元|32.60 元|23.16 元","Can I pay by {}?|card=卡片|phone=手机|check=支票",["这条结账通道有什么限制？","#10 ITEMS OR LESS","最多 10 件|至少 10 件|10 元以下","or less，或更少。"]);
U(47,"我要退货","说明原因，退货或换货",["I'd like to return this.|我想退这个。","It doesn't work.|它不能用。","Can I exchange it?|我可以换吗？","Here's my receipt.|这是我的收据。"],
"those|那些|doze|打瞌睡|those 咬舌尖，doze 舌尖顶住。","客服人员",
[">Hi. How can I help?|嗨，需要什么服务？","<I'd like to *return/exchange* this.|我想退这个。",">Is anything wrong with it?|有什么问题吗？","<Yes. It doesn't *work/broken/small/big/fit*.|有，它不能用。",">Do you have your receipt?|有收据吗？","<Yes. *Here/yes/receipt* is my receipt.|有，这是我的收据。",">Refund or exchange?|退款还是换货？","<*Refund/exchange/new*, please.|退款，谢谢。"],
"客人为什么要退货？|东西不能用|颜色不对|太贵","I'd like to {}.|return this=退这个|exchange this=换这个|speak to someone=找人谈",["买了 20 天，还可以退吗？","#RETURNS WITHIN 30 DAYS WITH RECEIPT","可以，要有收据|不可以|不用收据也可以","within 30 days，30 天之内。"]);
U(48,"单元验收：买一份礼物","在预算内帮朋友挑礼物，并要求包装",["I'm looking for a gift.|我在找礼物。","It's for my friend.|是给我朋友的。","My budget is thirty dollars.|我的预算是 30 元。","Can you gift-wrap it?|可以包装成礼物吗？"],
"path|小路|pass|通过|path 最后咬舌尖。","店员",
[">Hello! Can I help you?|您好！需要帮忙吗？","<I'm looking for a *gift/present*.|我在找礼物。",">Who is it for?|要送谁？","<It's for my *friend/mother/wife/husband/son/daughter/father*.|给我朋友。",">How about this scarf? It's forty-five dollars.|这条围巾怎么样？45 元。","<That's too *expensive/much/cheaper/budget/thirty*. Do you have anything cheaper?|太贵了。有便宜一点的吗？",">This mug is on sale for eighteen.|这个马克杯特价 18 元。","<I'll *take/get/perfect/great* it. Can you gift-wrap it?|我买了。可以包装吗？",">Of course. Card or cash?|当然。刷卡还是现金？","<*Card/cash*, please.|刷卡，谢谢。"],
"最后买了什么？|马克杯|围巾|帽子","It's for my {}.|friend=朋友|mother=妈妈|grandson=孙子|teacher=老师",["卡片上写了什么？","Happy Birthday, Amy!\nThank you for being my friend.\n— Mei","谢谢你做我的朋友|祝你早日康复|恭喜你毕业","Happy Birthday 生日快乐。"],{exam:1});

/* ===== 家人与日常 ===== */
U(49,"我的一天","说出早中晚各做什么",["I get up at six.|我六点起床。","I go to work by bus.|我搭公车上班。","I have lunch at noon.|我中午吃午餐。","I go to bed at eleven.|我十一点睡觉。"],
"bed|床|bad|不好|bed 嘴巴半开，bad 嘴巴张大。","朋友",
[">What time do you get up?|你几点起床？","<I get up at *six/seven/five/eight/6/7/5/8*.|我六点起床。",">Wow, early! Then what?|哇，好早！然后呢？","<I *go/walk/have/cook/read/eat/work* to work by bus.|我搭公车上班。",">What do you do in the evening?|晚上做什么？","<I *cook/read/watch/have/walk/go/study* dinner and read.|我煮晚餐、读书。",">Sounds like a full day!|好充实的一天！","<*Yes/it is/how about/and you*. And you?|是啊。你呢？"],
"他怎么去上班？|搭公车|走路|开车","I {} every day.|walk=走路|cook=煮饭|read=读书|exercise=运动",["Mei 几点睡觉？","6:00 get up\n8:00 go to work\n6:30 cook dinner\n10:30 go to bed","十点半|六点半|八点","go to bed，上床睡觉。"]);
U(50,"昨天做了什么","用过去式说三件昨天的事",["What did you do yesterday?|你昨天做了什么？","I went to the park.|我去了公园。","I saw my friend.|我见了朋友。","We ate noodles.|我们吃了面。"],
"pen|笔|pan|平底锅|pen 嘴巴半开，pan 张大。","同事",
[">Hey! What did you do yesterday?|嘿！你昨天做了什么？","<I *went/stayed/worked/saw/cooked/visited* to the park.|我去了公园。",">Nice! Who did you go with?|真好！跟谁去？","<I went with my *friend/family/wife/husband/son/daughter/myself*.|跟朋友去。",">What did you eat?|吃了什么？","<We *ate/had/noodles/rice* noodles.|我们吃了面。",">Sounds fun!|听起来很好玩！","<*Yes/it was/fun*, it was fun.|对，很好玩。"],
"他昨天去了哪里？|公园|餐厅|公司","I went to {} yesterday.|the park=公园|church=教会|the market=市场|the doctor=看医生",["她昨天和谁吃晚餐？","Yesterday I went to the market and cooked dinner for my mother. We had a great time.","妈妈|朋友|自己一个人","cooked 和 went 都是过去式。"]);
U(51,"周末计划","邀请朋友，说出你的打算",["What are you doing this weekend?|你这周末要做什么？","I'm going to visit my son.|我要去看我儿子。","Do you want to come?|你想来吗？","That sounds great!|听起来很棒！"],
"men|男人（多数）|man|男人（一位）|men 嘴巴半开，man 张大。","邻居",
[">Any plans for the weekend?|周末有计划吗？","<I'm *going/visit* to have a picnic.|我要去野餐。",">Oh, that sounds fun!|喔，听起来很好玩！","<Do you want to *come/join*?|你想来吗？",">I'd love to! What time?|好啊！几点？","<*Saturday/Sunday/ten/eleven/noon/at/10/11* at ten.|星期六十点。",">Should I bring something?|要带什么吗？","<Just bring some *fruit/drinks/water/food/yourself/no*.|带点水果就好。"],
"他们星期几去野餐？|星期六|星期日|星期五","I'm going to {}.|visit my son=看我儿子|have a picnic=去野餐|stay home=待在家|clean the house=打扫家里",["野餐如果下雨怎么办？","PICNIC THIS SATURDAY!\n10:00, Green Park\nIf it rains, come to my house.","去他家|取消|改星期日","If it rains，如果下雨。"]);
U(52,"今天天气","聊天气，并给对方建议",["It's really hot today.|今天真热。","It's going to rain.|快下雨了。","You should bring an umbrella.|你应该带把伞。","I like cold weather.|我喜欢冷天气。"],
"wet|湿的|vet|兽医|wet 嘴唇嘟圆，vet 上齿碰下唇。","电梯里的人",
[">It's so hot today!|今天好热！","<Yes, it's *really/hot/so/very* hot.|对啊，真的很热。",">They say it's going to rain this afternoon.|听说下午会下雨。","<You should bring an *umbrella/coat*.|你应该带把伞。",">Good idea. Do you like rainy days?|好主意。你喜欢雨天吗？","<*No/yes/like*, I like sunny days.|不，我喜欢晴天。",">Me too. Stay cool!|我也是。别热着了！","<*You too/thank/bye*!|你也是！"],
"下午天气会怎样？|下雨|下雪|出太阳","It's {} today.|hot=热|cold=冷|sunny=出太阳|windy=风大|cloudy=多云",["气温 86°F 是冷还是热？","TODAY: Sunny, 86°F\nTONIGHT: Rain, 68°F","热，大约 30°C|很冷|刚好零度","美国用华氏。86°F 等于 30°C，68°F 等于 20°C。"]);
U(53,"你还好吗","关心别人，并说出安慰的话",["Are you okay?|你还好吗？","I have a headache.|我头痛。","I'm sorry to hear that.|听你这么说我很难过。","I hope you feel better soon.|希望你早日好起来。"],
"said|说了|sad|难过|said 嘴巴半开，sad 张大。","同事",
["<You look tired. Are you *okay/ok/all right*?|你看起来很累。还好吗？",">Not really. My mother is in the hospital.|不太好。我妈妈住院了。","<I'm *sorry/oh* to hear that.|听你这么说我很难过。",">Thank you. She's getting better.|谢谢。她正在好转。","<Can I *help/do anything/pray*?|我可以帮忙吗？",">You're so kind. Maybe tomorrow.|你真好。也许明天。","<I hope she *feels/better/hope/soon* better soon.|希望她早日康复。"],
"谁住院了？|同事的妈妈|同事自己|同事的孩子","I have {}.|a headache=头痛|a cold=感冒|a fever=发烧|a stomachache=肚子痛",["这张卡片送给谁？","Get well soon!\nWe miss you at work.","生病的同事|过生日的同事|要结婚的同事","get well，康复。"]);
U(54,"打电话和传短信","打电话留言，并读懂回复",["Hi, this is Mei.|嗨，我是美。","Can I speak to David?|我可以找大卫吗？","Can I leave a message?|我可以留言吗？","Please call me back.|请回电给我。"],
"text|短信|taxed|课了税|text 嘴巴半开。后面的 xt 要一口气说完。","接电话的人",
[">Hello?|喂？","<Hi, *this is/it's* Mei. Can I speak to David?|嗨，我是美。我可以找大卫吗？",">He's not home right now.|他现在不在家。","<Can I leave a *message*?|我可以留言吗？",">Sure, go ahead.|好，请说。","<Please tell him to *call* me back.|请他回电给我。",">Okay. Does he have your number?|好。他有你的电话吗？","<*Yes/no/it's*, he does. Thank you.|有，谢谢。"],
"大卫在家吗？|不在|在|在睡觉","Can I speak to {}?|David=大卫|the manager=经理|the doctor=医生",["David 什么时候会打电话？","Hi Mei, sorry I missed your call. I'm at work now. I'll call you after 6.\n— David","六点以后|现在|明天早上","missed your call，没接到你的电话。"]);
U(55,"单元验收：和老朋友聊两分钟","说近况、问候对方，并约下次见面",["Long time no see!|好久不见！","How's your family?|你家人好吗？","I've been busy.|我最近很忙。","Let's have coffee soon.|改天一起喝咖啡。"],
"bet|打赌|bat|球棒|bet 嘴巴半开，bat 张大。","老朋友",
[">Mei? Long time no see!|美？好久不见！","<Hi! *Long time/how are/good to see/hi/hello* no see! How are you?|嗨！好久不见！你好吗？",">I'm great! What's new with you?|我很好！你有什么新鲜事？","<I'm *learning/busy/working/retired/good* English.|我在学英文。",">Wow, good for you! How's your family?|哇，真棒！你家人好吗？","<They're *good/fine/great/well*, thanks. And yours?|他们很好，谢谢。你家呢？",">We just had a baby girl!|我们刚生了一个女儿！","<*Congratulations/wow/great/wonderful*!|恭喜！",">Thanks! We should catch up.|谢谢！我们该好好聊聊。","<Let's have *coffee/lunch/dinner/meet* soon.|改天一起喝咖啡。"],
"老朋友有什么好消息？|生了女儿|换了工作|搬了家","How's your {}?|family=家人|mother=妈妈|job=工作|English=英文",["Lisa 想做什么？","Hi Mei! It was so nice to see you yesterday. Are you free for coffee on Thursday? — Lisa","星期四喝咖啡|昨天见面|取消约会","Are you free for…，你有空……吗？"],{exam:1});

/* ===== 总验收 ===== */
U(56,"住饭店","办理入住，并解决房间的一个问题",["I have a reservation under Lin.|我用林这个姓订了房。","What time is checkout?|几点退房？","The air conditioner doesn't work.|冷气坏了。","Can I change rooms?|可以换房间吗？"],
"vest|背心|west|西边|vest 上齿碰下唇，west 嘴唇嘟圆。","柜台",
[">Welcome! Checking in?|欢迎！办理入住吗？","<Yes. I have a *reservation/Lin/yes* under Lin.|对，我用林这个姓订了房。",">Two nights, room 405. Breakfast is from seven to ten.|两晚，405 号房。早餐七点到十点。","<What time is *checkout/check out/time*?|几点退房？",">Eleven. Enjoy your stay!|十一点。祝您住得愉快！","<Hi, it's me again. The air conditioner doesn't *work/broken/air*.|嗨，又是我。冷气坏了。",">I'm so sorry. Would you like another room?|非常抱歉。要换房间吗？","<*Yes/please/change/sure*, please.|好，麻烦你。"],
"早餐到几点？|十点|七点|十一点","The {} doesn't work.|air conditioner=冷气|TV=电视|key=钥匙|shower=淋浴设备",["几点以前要退房？","CHECK-IN: 3:00 PM\nCHECKOUT: 11:00 AM","上午 11 点|下午 3 点|晚上 11 点","checkout 退房。"]);
U(57,"看医生","说出哪里不舒服、多久了",["I don't feel well.|我不舒服。","I have a sore throat.|我喉咙痛。","It started two days ago.|两天前开始的。","I'm allergic to penicillin.|我对盘尼西林过敏。"],
"very|非常|wary|小心的|very 上齿碰下唇，wary 嘴唇嘟圆。","医生",
[">What brings you in today?|今天哪里不舒服？","<I have a *sore throat/throat/headache/fever/cough/cold/pain*.|我喉咙痛。",">When did it start?|什么时候开始的？","<It started two *days/yesterday/week/ago* ago.|两天前。",">Do you have a fever?|有发烧吗？","<*Yes/no/little*, a little.|有一点。",">Are you allergic to any medicine?|对什么药过敏吗？","<*Yes/no/allergic*, I'm allergic to penicillin.|有，我对盘尼西林过敏。",">Okay. I'll give you something else.|好，我开别的药。","<*Thank* you, doctor.|谢谢医生。"],
"症状什么时候开始？|两天前|今天早上|两周前","My {} hurts.|head=头|back=背|stomach=肚子|knee=膝盖",["这种药一天吃几次？","Take 1 tablet two times a day with food.","两次，配食物|一次，空腹|两颗一起吃","two times a day，一天两次。真正用药时，一定要请药师再说明。"]);
U(58,"连续办两件事","问到药局，再买到需要的东西",["Is there a pharmacy near here?|这附近有药局吗？","I need something for a cold.|我需要治感冒的东西。","How often should I take it?|多久吃一次？","Is that all?|就这些吗？"],
"vine|藤蔓|wine|葡萄酒|vine 上齿碰下唇，wine 嘴唇嘟圆。","路人和药师",
["<Excuse me, is there a *pharmacy/drugstore* near here?|不好意思，附近有药局吗？",">Yes, two blocks down, next to the post office.|有，再过两个街区，邮局旁边。","<Next to the *post office/thank/two*. Thank you!|邮局旁边，谢谢！",">Hi, can I help you?|（药师）您好，需要什么？","<I need something for a *cold/headache/cough/fever*.|我需要治感冒的东西。",">Are you taking any other medicine?|您有在吃其他药吗？","<*No/yes*, I'm not.|没有。",">Take this after meals. Ask your doctor if it gets worse.|这个饭后吃。如果变严重，请看医生。","<How *often/many/much* should I take it?|多久吃一次？",">Three times a day.|一天三次。","<*Three/thank/got it* times a day. Thank you.|一天三次，谢谢。"],
"药局在哪里？|邮局旁边|银行对面|医院里","Is there a {} near here?|pharmacy=药局|bank=银行|post office=邮局|restroom=洗手间",["这是什么店？","#PHARMACY","药局|超市|邮局","也叫 drugstore。"]);
U(59,"说一个自己的故事","用过去、现在、将来说一段自己的故事",["When I was young, I lived in a small town.|我年轻的时候住在小镇。","Now I have a family.|现在我有一个家庭。","Someday I'm going to travel.|有一天我要去旅行。","I'm thankful for my life.|我为我的生命感恩。"],
"while|当…的时候|vile|卑劣的|while 嘴唇嘟圆，vile 上齿碰下唇。","朋友",
[">Tell me about yourself. Where did you grow up?|说说你自己。你在哪里长大？","<I *lived/grew up/born/town* in a small town.|我以前住在小镇。",">What was it like?|那里怎么样？","<It was *quiet/beautiful/small/nice/good/poor*.|很安静。",">And what about now?|那现在呢？","<Now I have a *family/job/live/work*.|现在我有一个家庭。",">What do you want to do next?|接下来想做什么？","<I'm *going to/want to/travel* travel.|我要去旅行。",">That's a beautiful story.|好美的故事。","<*Thank* you for listening.|谢谢你听我说。"],
"他小时候住在哪里？|小镇|大城市|海边","When I was young, I {}.|lived in a small town=住在小镇|liked music=喜欢音乐|worked hard=很努力工作",["作者小时候有钱吗？","When I was young, my family was poor, but we were happy. My mother worked hard. Every night, we ate together and she told us stories. Now I have two children, and I tell them the same stories. Someday, they will tell their children, too. I am thankful for my mother.","不富裕，但很快乐|很有钱|没有提到","poor 是贫穷，but we were happy，但我们很快乐。"]);
U(60,"六十天总验收","随机完成三个任务，再录下现在的自己",["I did it!|我做到了！","I can speak English.|我会说英文。","I'm still learning.|我还在学习。","Let's keep going.|我们继续前进。"],
null,"主持人",
[">Congratulations! How do you feel?|恭喜！感觉如何？","<I *feel/did/happy/great/good* great! I did it!|感觉太棒了！我做到了！",">What was the hardest part?|最难的是什么？","<*Speaking/listening/talking/reading* was hard, but I can do it now.|开口说最难，但我现在做得到了。",">What's next?|下一步呢？","<I'm still *learning/keep/going/more*. Let's keep going!|我还在学习，继续前进！"],
"最难的是什么？|开口说|认字|写字","I can {}.|speak English=说英文|order food=点餐|ask for help=求助|make friends=交朋友",["作者学英文最大的改变是什么？","Sixty days ago, I was afraid to speak. I knew many words, but I could not say them. Then I practiced a little every day. I made many mistakes, and that was okay. Yesterday, I helped a visitor find the train station. She smiled and said, \"Thank you!\" Now I am not afraid. I am still learning, and I want to help more people.","不再害怕开口|认识更多字|考试一百分","afraid to speak，害怕开口。Now I am not afraid。"],{exam:1,final:1});

/* ===== 选修：圣经英文（World English Bible，公有领域）与用英文分享见证；中文为和合本 ===== */
var FU={f:1};
U(1,"牧者","读懂诗篇 23:1，并说出它的安慰",["The LORD is my shepherd.|耶和华是我的牧者。","He takes care of me.|祂照顾我。","I am not alone.|我不孤单。","He knows my name.|祂认识我的名字。"],
"sheep|羊|ship|船|第 2 天学过的声音，今天用上了。","小组伙伴",
[">Do you have a favorite Bible verse?|你有最喜欢的经文吗？","<Yes. The LORD is my *shepherd/lord*.|有。耶和华是我的牧者。",">I love that one. What does it mean to you?|我也很喜欢。对你有什么意义？","<He *takes care/care/with me/alone/loves/knows* of me.|祂照顾我。",">Amen.|阿们。","<*Amen/thank*.|阿们。"],
"他喜欢的经文把神比作什么？|牧者|父亲|磐石","The LORD is my {}.|shepherd=牧者|light=光|strength=力量",["这节经文说神是什么？","The LORD is my shepherd. (Psalm 23:1)","我的牧者|我的君王|我的朋友","耶和华是我的牧者（诗篇 23:1，和合本）。"],FU);
U(2,"可以得安息","读懂马太福音 11:28，用它邀请一位疲倦的朋友",["Come to me.|到我这里来。","I will give you rest.|我要使你得安息。","Are you tired?|你累了吗？","Jesus invites you.|耶稣邀请你。"],
"rest|休息；安息|west|西边|rest 舌头后缩，west 嘴唇嘟圆。","疲倦的朋友",
[">I'm so tired these days.|我最近好累。","<I'm *sorry/oh* to hear that. Can I share something?|听你这么说我很难过。我可以分享一句话吗？",">Sure.|好啊。","<Jesus said, \"*Come to me/come/rest*, and I will give you rest.\"|耶稣说：「到我这里来，我就使你们得安息。」",">That's beautiful.|好美的话。","<Can I *pray* for you?|我可以为你祷告吗？",">Yes, please.|好，请。","<*Thank/lord/jesus/god* you, Lord, for my friend.|主啊，谢谢祢，为我的朋友。"],
"朋友最近怎么样？|很累|很开心|很忙着搬家","I will give you {}.|rest=安息|peace=平安|hope=盼望",["耶稣邀请哪些人来？","Come to me, all you who labor and are heavily burdened, and I will give you rest. (Matthew 11:28)","劳苦担重担的人|有学问的人|年轻的人","凡劳苦担重担的人可以到我这里来，我就使你们得安息（马太福音 11:28，和合本）。"],FU);
U(3,"神爱世人","读懂约翰福音 3:16，能说出其中的重点",["God loves you.|神爱你。","God so loved the world.|神爱世人。","He gave his Son.|祂赐下祂的儿子。","Whoever believes in him has eternal life.|信祂的人有永生。"],
"life|生命|live|住；活|life 词尾只有气；live 的 i 短，词尾震动。","慕道朋友",
[">What do Christians believe?|基督徒相信什么？","<We believe God *loves/love/loved* you.|我们相信神爱你。",">How do you know?|你怎么知道？","<He gave his *Son/jesus*.|祂赐下祂的儿子。",">Why did he do that?|为什么这样做？","<So we can have eternal *life/live*.|使我们可以得永生。",">I want to know more.|我想知道更多。","<Let's *read/talk/come/meet* the Bible together.|我们一起读圣经吧。"],
"朋友最后怎么说？|想知道更多|不想听|已经信了","God loves {}.|you=你|me=我|the world=世人|your family=你的家人",["谁可以得永生？","For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life. (John 3:16)","一切信祂的人|只有好人|只有以色列人","whoever 是「无论谁」。神爱世人，甚至将他的独生子赐给他们，叫一切信他的，不致灭亡，反得永生（约翰福音 3:16，和合本）。"],FU);
U(4,"世界的光","读懂约翰福音 8:12",["I am the light of the world.|我是世界的光。","Follow me.|跟从我。","I was in the dark.|我曾在黑暗中。","Now I see the light.|现在我看见光。"],
"light|光|right|对；右|light 舌尖顶上牙后面。","小组伙伴",
[">What did you read today?|你今天读了什么？","<I read about the *light/john/world*.|我读到关于光的经文。",">What did Jesus say?|耶稣说了什么？","<He said, \"I am the *light* of the world.\"|祂说：「我是世界的光。」",">How does that help you?|这对你有什么帮助？","<I'm not *afraid/dark/alone/follow* in the dark.|我在黑暗中不害怕。",">Praise God!|赞美神！","<*Praise/amen* God!|赞美神！"],
"他今天读到什么？|光|水|粮食","I want to follow {}.|Jesus=耶稣|the light=光|him=祂",["跟从耶稣的人会怎样？","I am the light of the world. He who follows me will not walk in the darkness, but will have the light of life. (John 8:12)","不在黑暗里走|不会生病|不会疲倦","我是世界的光。跟从我的，就不在黑暗里走，必要得着生命的光（约翰福音 8:12，和合本）。"],FU);
U(5,"凡事都能","读懂腓立比书 4:13，为朋友加油",["I can do all things through Christ.|我靠着基督，凡事都能做。","He strengthens me.|祂加给我力量。","Don't give up.|不要放弃。","I'll pray for you.|我会为你祷告。"],
"pray|祷告|play|玩|pray 舌头后缩，play 舌尖顶住。说错会变成「我会为你玩」。","灰心的朋友",
[">I want to quit. This is too hard.|我想放弃，太难了。","<Don't *give up/quit*.|不要放弃。",">But I'm not strong.|可是我不够坚强。","<Christ *strengthens/strong/strength/gives/christ/god* me. He can help you, too.|基督加给我力量，祂也能帮助你。",">Really?|真的吗？","<Yes. I'll *pray* for you.|真的。我会为你祷告。",">Thank you. I needed that.|谢谢你，我很需要这句话。","<*You're welcome/welcome/god bless/anytime*. God bless you.|不客气，神祝福你。"],
"朋友原本想怎么样？|放弃|搬家|请假","He gives me {}.|strength=力量|peace=平安|joy=喜乐",["力量从哪里来？","I can do all things through Christ who strengthens me. (Philippians 4:13)","基督|自己的努力|朋友","我靠着那加给我力量的，凡事都能做（腓立比书 4:13，和合本）。"],FU);
U(6,"见证一：从前的我","用两三句说出信主以前的光景",["Before I knew Jesus, I was lonely.|认识耶稣以前，我很孤单。","I was always worried.|我总是忧虑。","I tried to do everything by myself.|我什么都想靠自己。","I had no peace.|我没有平安。"],
"piece|一片|peas|豌豆|piece 词尾只有气，和 peace 同音；peas 会震动。","朋友",
[">Can I ask you something? Why do you go to church?|可以问你一件事吗？你为什么去教会？","<*Before/i was/my life*, I was lonely.|以前我很孤单。",">Really? What was your life like?|真的吗？你以前的生活是怎样？","<I was always *worried/busy/angry/tired/sad/afraid*.|我总是忧虑。",">I know that feeling.|我懂那种感觉。","<I had no *peace/hope/joy*.|我没有平安。"],
"他以前总是怎样？|忧虑|开心|生病","I was {}.|lonely=孤单|worried=忧虑|angry=生气|proud=骄傲",["作者以前靠谁？","Before I knew Jesus, I tried to do everything by myself. I was busy and tired. I had no peace.","靠自己|靠朋友|靠耶稣","by myself，靠我自己。"],FU);
U(7,"见证二：遇见耶稣","说出你怎样认识耶稣",["A friend took me to church.|朋友带我去教会。","I heard about God's love.|我听见神的爱。","I asked Jesus into my life.|我请耶稣进到我的生命里。","He forgave me.|祂赦免了我。"],
"heard|听见（过去）|hard|困难|heard 嘴巴小而卷舌，hard 嘴巴张大。","朋友",
[">So what happened?|后来怎么了？","<A friend took me to *church/friend*.|朋友带我去教会。",">What did you hear there?|你在那里听见什么？","<I heard about God's *love/jesus*.|我听见神的爱。",">And then?|然后呢？","<I asked *Jesus/him/god/prayed/believe* into my life.|我请耶稣进到我的生命里。",">Wow.|哇。","<He *forgave/loves/changed/saved* me.|祂赦免了我。"],
"谁带他去教会？|朋友|父母|老师","I heard about {}.|God's love=神的爱|Jesus=耶稣|the Bible=圣经",["作者做了什么决定？","One day, a friend took me to church. I heard about God's love. That night, I prayed and asked Jesus into my life.","请耶稣进入生命|搬到教会附近|开始教书","asked Jesus into my life，请耶稣进到我的生命里。"],FU);
U(8,"见证三：现在的我","说出生命的改变，并温柔地邀请",["Now I have peace.|现在我有平安。","Jesus changed my life.|耶稣改变了我的生命。","Would you like to come to church with me?|你愿意和我一起去教会吗？","No pressure.|不勉强。"],
"now|现在|know|知道|now 嘴巴由大变小，know 一直是圆的。","朋友",
[">How are you different now?|你现在有什么不同？","<Now I have *peace/joy/hope*.|现在我有平安。",">I can see that.|我看得出来。","<Jesus *changed/jesus* my life.|耶稣改变了我的生命。",">I'd like to know more.|我想多了解一点。","<Would you like to *come/church* to church with me? No pressure.|你愿意和我一起去教会吗？不勉强。",">Maybe this Sunday.|也许这个星期天。","<*Great/wonderful/see you/ok*! I'll wait for you.|太好了！我等你。"],
"朋友可能什么时候去？|这个星期天|下个月|今晚","Now I have {}.|peace=平安|joy=喜乐|hope=盼望",["这封短讯的语气如何？","Hi Amy! We have a small group on Sunday at 10. Would you like to come? No pressure. I'd love to see you.","温柔邀请，不勉强|命令|责备","No pressure，没有压力，不勉强。"],FU);
