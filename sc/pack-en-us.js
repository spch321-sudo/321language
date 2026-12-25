/* 语言包：美式英文。样课第28天、情境对话、十二句型、救急句 */
LESSONS.push({id:'e28', day:28, title:'点一杯咖啡', task:'不看稿，买到一杯小杯咖啡，说明外带', steps:[
 {g:0,k:4,t:'recall',l:['en-US','How much is this?','这个多少钱？']},
 {g:0,k:2,t:'recall',l:['en-US','Excuse me.','不好意思（借过、请问）。']},
 {g:0,k:5,t:'recall',l:['en-US','Can you say that again?','你可以再说一次吗？']},
 {g:0,k:2,t:'recall',x:1,l:['en-US','I’d like some water.','我想要一些水。']},
 {g:0,k:3,t:'recall',x:1,l:['en-US','What time is it?','现在几点？']},
 {g:0,k:2,t:'recall',x:1,l:['en-US','I’m from Taiwan.','我来自台湾。']},
 {g:0,k:5,t:'recall',x:1,l:['en-US','Where’s the restroom?','洗手间在哪里？']},
 {g:0,k:2,t:'recall',x:1,l:['en-US','Thank you.','谢谢。']},
 {g:1,k:5,t:'dialog',h:'先听整段对话',d:[
   ['店员','Hi! What can I get for you?','嗨！要点什么？'],['你','Can I get a small coffee, please?','我要一杯小杯咖啡，谢谢。'],
   ['店员','For here or to go?','内用还是外带？'],['你','To go, please.','外带，谢谢。'],
   ['店员','That’s four fifty.','四块五。'],['你','Here you go. Thanks!','给你，谢谢！'],['店员','Have a good one!','祝你有美好的一天！']]},
 {g:1,k:5,t:'quiz',q:'客人要内用还是外带？',play:['en-US','To go, please.',0],o:['外带','内用'],w:'to go 是外带，for here 是内用。美国店员天天问这一句。'},
 {g:1,k:0,t:'info',h:'连在一起的声音',p:['get 和 a 会黏在一起，中间的 t 变得像轻快的 d。四个人说给你听。'],lines:[['en-US','Can I get a coffee?','第一位',null,0],['en-US','Can I get a coffee?','第二位',null,1],['en-US','Can I get a coffee?','第三位',null,2],['en-US','Can I get a coffee?','第四位',null,3]]},
 {g:1,k:0,t:'quiz',x:1,q:'多少钱？',play:['en-US','That’s four fifty.',1],o:['4.50 美元','4.15 美元','14.50 美元'],w:'four fifty 就是四块五。fifty 重音在前，fifteen 重音在后。'},
 {g:2,k:2,t:'say',l:['en-US','Can I get a small coffee, please?','我要一杯小杯咖啡，谢谢。'],tip:'重的地方：GET、COFfee。其他轻轻带过。'},
 {g:2,k:2,t:'swap',h:'换一个词',lang:'en-US',f:'Can I get a {}, please?',o:[['coffee','咖啡'],['tea','茶'],['water','水'],['sandwich','三明治']]},
 {g:2,k:5,t:'rapid',q:'店员问你，5 秒内开口。你要外带。',play:['en-US','For here or to go?',2],l:['en-US','To go, please.','外带，谢谢。']},
 {g:2,k:2,t:'say',x:1,l:['en-US','Here you go. Thanks!','给你，谢谢！'],tip:'付钱或递东西时说。'},
 {g:3,k:1,t:'quiz',q:'最便宜的是哪一样？念出它的价钱。',menu:[['Coffee','4.50'],['Tea','3.75'],['Hot chocolate','5.25'],['Orange juice','4.95'],['Bottled water','2.50'],['Sandwich','8.95']],o:['Bottled water','Tea','Coffee'],w:'Bottled water，two fifty，两块五。'},
 {g:4,k:5,t:'talk',id:'coffee1'},
 {g:4,k:5,t:'talk',id:'coffee2'},
 {g:4,k:5,t:'ai',s:{t:'点一杯咖啡',k:'点一杯饮料，说明内用或外带，然后付钱',who:'咖啡店员',day:28,ph:['Can I get a small coffee, please?|','To go, please.|','Here you go. Thanks!|']}},
 {g:4,k:2,t:'info',x:1,h:'同一件事，别的语言怎么说',p:['只看位置，不必背。你会发现每种语言都有「咖啡」加「请」这两块。'],lines:[['ja-JP','コーヒーをください。','请给我咖啡。','kōhī o kudasai'],['es-MX','Un café, por favor.','一杯咖啡，谢谢。','oon kah-FEH, por fah-BOR']]}
]});
/* 任务对话：slots 依序补齐；any=1 表示学员可以一次先说完；want 是任务要求 */
var TALKS = {
 rescue:{title:'请路人再说一次', who:'路人', goal:'路人说得太快。请他再说一次，然后道谢。', voice:2, want:{},
  open:{say:'Oh, sure! Take the second left, go two blocks, and it’s on your right.', fast:1, zh:'喔，好啊！第二个路口左转，走两个街区，就在你右手边。'},
  slots:[{id:'again',ask:null,opts:[[/again|repeat|pardon|sorry|slow|what was that|excuse/,'yes']],zh:'请他再说一次',first:'Can you…',full:'Can you say that again?',ch:['Can you say that again?','How much is this?','I drink coffee.']},
   {id:'thx',ask:'Sure. Second left. Two blocks. On your right.',slow:1,zh:'好。第二个路口左转。两个街区。在右手边。',opts:[[/thank/,'yes']],hint:'谢谢他',first:'Thank…',full:'Thank you.',ch:['Thank you.','Excuse me.','Can you say that again?']}],
  end:{say:'You’re welcome!', zh:'不客气！'}},
 coffee1:{title:'买一杯咖啡', who:'店员', goal:'买一杯小杯咖啡（small），外带（to go）。', voice:1, want:{item:'coffee',size:'small',go:'togo'},
  slots:[
   {id:'item',any:1,ask:'Hi! What can I get for you?',zh:'嗨！要点什么？',opts:[[/coffee/,'coffee'],[/\b(tea|water|sandwich|juice|chocolate|latte)\b/,'other']],hint:'我要一杯小杯咖啡',first:'Can I get…',full:'Can I get a small coffee, please?',ch:['Can I get a small coffee, please?','Can I get a tea, please?','Where’s the restroom?']},
   {id:'size',any:1,ask:'What size would you like?',zh:'要什么尺寸？',opts:[[/small/,'small'],[/medium/,'medium'],[/large/,'large']],hint:'小杯，谢谢',first:'Small…',full:'Small, please.',ch:['Small, please.','Large, please.','To go, please.']},
   {id:'go',any:1,ask:'For here or to go?',zh:'内用还是外带？',opts:[[/to go|take ?out|\bgo\b/,'togo'],[/\bhere\b/,'here']],hint:'外带，谢谢',first:'To…',full:'To go, please.',ch:['To go, please.','For here, please.','Thank you.']},
   {id:'pay',ask:'That’s four fifty.',zh:'四块五。',opts:[[/here|thank|card|cash|sure|ok/,'yes']],hint:'给你，谢谢',first:'Here…',full:'Here you go. Thanks!',ch:['Here you go. Thanks!','Can you say that again?','Hi!']}],
  end:{say:'Have a good one!', zh:'祝你有美好的一天！'}}
};
TALKS.coffee2 = {title:'小杯卖完了', who:'店员', goal:'再买一次外带咖啡。这次会有意外，请自己应变。', voice:3, want:{item:'coffee',go:'togo'},
  slots:[TALKS.coffee1.slots[0], TALKS.coffee1.slots[1],
   {id:'alt',ask:'Sorry, we’re out of small cups. Is medium okay?',zh:'抱歉，小杯的杯子用完了。中杯可以吗？',opts:[[/\bno\b|not/,null],[/large/,'large'],[/medium|yes|yeah|ok|sure|fine|good/,'medium']],again:['We have medium and large.','我们有中杯和大杯。'],hint:'可以，没问题',first:'Sure…',full:'Sure, that’s fine.',ch:['Sure, that’s fine.','Large, please.','No, thank you.']},
   TALKS.coffee1.slots[2],
   {id:'pay',ask:'That’s five twenty-five.',zh:'五块两毛五。',opts:[[/here|thank|card|cash|sure|ok/,'yes']],hint:'给你，谢谢',first:'Here…',full:'Here you go. Thanks!',ch:['Here you go. Thanks!','For here, please.','Hi!']}],
  end:{say:'Thanks! Have a great day!', zh:'谢谢！祝你有美好的一天！'}};
var PATTERNS = [['说明身分','I’m Mei.','我是美。'],['指认东西','This is my bag.','这是我的包包。'],['拥有','I have a question.','我有一个问题。'],['想要','I’d like some water.','我想要一些水。'],['请求许可','Can I sit here?','我可以坐这里吗？'],['请人帮忙','Can you help me?','你可以帮我吗？'],['问地点','Where’s the restroom?','洗手间在哪里？'],['问数量','How much is this?','这个多少钱？'],['喜好','I like tea.','我喜欢茶。'],['说过去','I went to the store.','我去了商店。'],['说将来','I’m going to call you.','我会打电话给你。'],['原因','I’m late because of the rain.','因为下雨，我迟到了。']];
var SOS = [
['Help!','救命！'],['Please call 911.','请打 911（美国紧急电话）。'],['I need a doctor.','我需要看医生。'],['I need an ambulance.','我需要救护车。'],['It hurts here.','这里会痛。'],['I’m allergic to peanuts.','我对花生过敏。'],['I can’t breathe well.','我呼吸不顺。'],['Where’s the hospital?','医院在哪里？'],['I’m lost.','我迷路了。'],['Can you help me?','你可以帮我吗？'],
['Can you say that again?','你可以再说一次吗？'],['Please speak slowly.','请说慢一点。'],['I don’t understand.','我听不懂。'],['I don’t speak English well.','我英文说得不好。'],['Do you speak Chinese?','你会说中文吗？'],['Can you write it down?','你可以写下来吗？'],['Can you call this number?','你可以打这支电话吗？'],['Please take me to this address.','请带我去这个地址。'],
['Where’s the restroom?','洗手间在哪里？'],['Where’s the bus stop?','公车站在哪里？'],['Where’s my gate?','我的登机门在哪里？'],['I missed my flight.','我错过班机了。'],['I lost my passport.','我的护照不见了。'],['I lost my phone.','我的手机不见了。'],['My bag is missing.','我的行李不见了。'],
['How much is this?','这个多少钱？'],['Can I pay by card?','可以刷卡吗？'],['I have a reservation.','我有订位（订房）。'],['Some water, please.','请给我一些水。'],['Thank you so much.','非常感谢你。']];
