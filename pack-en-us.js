/* 語言包：美式英文。樣課第28天、情境對話、十二句型、救急句 */
LESSONS.push({id:'e28', day:28, title:'點一杯咖啡', task:'不看稿，買到一杯小杯咖啡，說明外帶', steps:[
 {g:0,k:4,t:'recall',l:['en-US','How much is this?','這個多少錢？']},
 {g:0,k:2,t:'recall',l:['en-US','Excuse me.','不好意思（借過、請問）。']},
 {g:0,k:5,t:'recall',l:['en-US','Can you say that again?','你可以再說一次嗎？']},
 {g:0,k:2,t:'recall',x:1,l:['en-US','I’d like some water.','我想要一些水。']},
 {g:0,k:3,t:'recall',x:1,l:['en-US','What time is it?','現在幾點？']},
 {g:0,k:2,t:'recall',x:1,l:['en-US','I’m from Taiwan.','我來自台灣。']},
 {g:0,k:5,t:'recall',x:1,l:['en-US','Where’s the restroom?','洗手間在哪裡？']},
 {g:0,k:2,t:'recall',x:1,l:['en-US','Thank you.','謝謝。']},
 {g:1,k:5,t:'dialog',h:'先聽整段對話',d:[
   ['店員','Hi! What can I get for you?','嗨！要點什麼？'],['你','Can I get a small coffee, please?','我要一杯小杯咖啡，謝謝。'],
   ['店員','For here or to go?','內用還是外帶？'],['你','To go, please.','外帶，謝謝。'],
   ['店員','That’s four fifty.','四塊五。'],['你','Here you go. Thanks!','給你，謝謝！'],['店員','Have a good one!','祝你有美好的一天！']]},
 {g:1,k:5,t:'quiz',q:'客人要內用還是外帶？',play:['en-US','To go, please.',0],o:['外帶','內用'],w:'to go 是外帶，for here 是內用。美國店員天天問這一句。'},
 {g:1,k:0,t:'info',h:'連在一起的聲音',p:['get 和 a 會黏在一起，中間的 t 變得像輕快的 d。四個人說給你聽。'],lines:[['en-US','Can I get a coffee?','第一位',null,0],['en-US','Can I get a coffee?','第二位',null,1],['en-US','Can I get a coffee?','第三位',null,2],['en-US','Can I get a coffee?','第四位',null,3]]},
 {g:1,k:0,t:'quiz',x:1,q:'多少錢？',play:['en-US','That’s four fifty.',1],o:['4.50 美元','4.15 美元','14.50 美元'],w:'four fifty 就是四塊五。fifty 重音在前，fifteen 重音在後。'},
 {g:2,k:2,t:'say',l:['en-US','Can I get a small coffee, please?','我要一杯小杯咖啡，謝謝。'],tip:'重的地方：GET、COFfee。其他輕輕帶過。'},
 {g:2,k:2,t:'swap',h:'換一個詞',lang:'en-US',f:'Can I get a {}, please?',o:[['coffee','咖啡'],['tea','茶'],['water','水'],['sandwich','三明治']]},
 {g:2,k:5,t:'rapid',q:'店員問你，5 秒內開口。你要外帶。',play:['en-US','For here or to go?',2],l:['en-US','To go, please.','外帶，謝謝。']},
 {g:2,k:2,t:'say',x:1,l:['en-US','Here you go. Thanks!','給你，謝謝！'],tip:'付錢或遞東西時說。'},
 {g:3,k:1,t:'quiz',q:'最便宜的是哪一樣？唸出它的價錢。',menu:[['Coffee','4.50'],['Tea','3.75'],['Hot chocolate','5.25'],['Orange juice','4.95'],['Bottled water','2.50'],['Sandwich','8.95']],o:['Bottled water','Tea','Coffee'],w:'Bottled water，two fifty，兩塊五。'},
 {g:4,k:5,t:'talk',id:'coffee1'},
 {g:4,k:5,t:'talk',id:'coffee2'},
 {g:4,k:5,t:'ai',s:{t:'點一杯咖啡',k:'點一杯飲料，說明內用或外帶，然後付錢',who:'咖啡店員',day:28,ph:['Can I get a small coffee, please?|','To go, please.|','Here you go. Thanks!|']}},
 {g:4,k:2,t:'info',x:1,h:'同一件事，別的語言怎麼說',p:['只看位置，不必背。你會發現每種語言都有「咖啡」加「請」這兩塊。'],lines:[['ja-JP','コーヒーをください。','請給我咖啡。','kōhī o kudasai'],['es-MX','Un café, por favor.','一杯咖啡，謝謝。','oon kah-FEH, por fah-BOR']]}
]});
/* 任務對話：slots 依序補齊；any=1 表示學員可以一次先說完；want 是任務要求 */
var TALKS = {
 rescue:{title:'請路人再說一次', who:'路人', goal:'路人說得太快。請他再說一次，然後道謝。', voice:2, want:{},
  open:{say:'Oh, sure! Take the second left, go two blocks, and it’s on your right.', fast:1, zh:'喔，好啊！第二個路口左轉，走兩個街區，就在你右手邊。'},
  slots:[{id:'again',ask:null,opts:[[/again|repeat|pardon|sorry|slow|what was that|excuse/,'yes']],zh:'請他再說一次',first:'Can you…',full:'Can you say that again?',ch:['Can you say that again?','How much is this?','I drink coffee.']},
   {id:'thx',ask:'Sure. Second left. Two blocks. On your right.',slow:1,zh:'好。第二個路口左轉。兩個街區。在右手邊。',opts:[[/thank/,'yes']],hint:'謝謝他',first:'Thank…',full:'Thank you.',ch:['Thank you.','Excuse me.','Can you say that again?']}],
  end:{say:'You’re welcome!', zh:'不客氣！'}},
 coffee1:{title:'買一杯咖啡', who:'店員', goal:'買一杯小杯咖啡（small），外帶（to go）。', voice:1, want:{item:'coffee',size:'small',go:'togo'},
  slots:[
   {id:'item',any:1,ask:'Hi! What can I get for you?',zh:'嗨！要點什麼？',opts:[[/coffee/,'coffee'],[/\b(tea|water|sandwich|juice|chocolate|latte)\b/,'other']],hint:'我要一杯小杯咖啡',first:'Can I get…',full:'Can I get a small coffee, please?',ch:['Can I get a small coffee, please?','Can I get a tea, please?','Where’s the restroom?']},
   {id:'size',any:1,ask:'What size would you like?',zh:'要什麼尺寸？',opts:[[/small/,'small'],[/medium/,'medium'],[/large/,'large']],hint:'小杯，謝謝',first:'Small…',full:'Small, please.',ch:['Small, please.','Large, please.','To go, please.']},
   {id:'go',any:1,ask:'For here or to go?',zh:'內用還是外帶？',opts:[[/to go|take ?out|\bgo\b/,'togo'],[/\bhere\b/,'here']],hint:'外帶，謝謝',first:'To…',full:'To go, please.',ch:['To go, please.','For here, please.','Thank you.']},
   {id:'pay',ask:'That’s four fifty.',zh:'四塊五。',opts:[[/here|thank|card|cash|sure|ok/,'yes']],hint:'給你，謝謝',first:'Here…',full:'Here you go. Thanks!',ch:['Here you go. Thanks!','Can you say that again?','Hi!']}],
  end:{say:'Have a good one!', zh:'祝你有美好的一天！'}}
};
TALKS.coffee2 = {title:'小杯賣完了', who:'店員', goal:'再買一次外帶咖啡。這次會有意外，請自己應變。', voice:3, want:{item:'coffee',go:'togo'},
  slots:[TALKS.coffee1.slots[0], TALKS.coffee1.slots[1],
   {id:'alt',ask:'Sorry, we’re out of small cups. Is medium okay?',zh:'抱歉，小杯的杯子用完了。中杯可以嗎？',opts:[[/\bno\b|not/,null],[/large/,'large'],[/medium|yes|yeah|ok|sure|fine|good/,'medium']],again:['We have medium and large.','我們有中杯和大杯。'],hint:'可以，沒問題',first:'Sure…',full:'Sure, that’s fine.',ch:['Sure, that’s fine.','Large, please.','No, thank you.']},
   TALKS.coffee1.slots[2],
   {id:'pay',ask:'That’s five twenty-five.',zh:'五塊兩毛五。',opts:[[/here|thank|card|cash|sure|ok/,'yes']],hint:'給你，謝謝',first:'Here…',full:'Here you go. Thanks!',ch:['Here you go. Thanks!','For here, please.','Hi!']}],
  end:{say:'Thanks! Have a great day!', zh:'謝謝！祝你有美好的一天！'}};
var PATTERNS = [['說明身分','I’m Mei.','我是美。'],['指認東西','This is my bag.','這是我的包包。'],['擁有','I have a question.','我有一個問題。'],['想要','I’d like some water.','我想要一些水。'],['請求許可','Can I sit here?','我可以坐這裡嗎？'],['請人幫忙','Can you help me?','你可以幫我嗎？'],['問地點','Where’s the restroom?','洗手間在哪裡？'],['問數量','How much is this?','這個多少錢？'],['喜好','I like tea.','我喜歡茶。'],['說過去','I went to the store.','我去了商店。'],['說將來','I’m going to call you.','我會打電話給你。'],['原因','I’m late because of the rain.','因為下雨，我遲到了。']];
var SOS = [
['Help!','救命！'],['Please call 911.','請打 911（美國緊急電話）。'],['I need a doctor.','我需要看醫生。'],['I need an ambulance.','我需要救護車。'],['It hurts here.','這裡會痛。'],['I’m allergic to peanuts.','我對花生過敏。'],['I can’t breathe well.','我呼吸不順。'],['Where’s the hospital?','醫院在哪裡？'],['I’m lost.','我迷路了。'],['Can you help me?','你可以幫我嗎？'],
['Can you say that again?','你可以再說一次嗎？'],['Please speak slowly.','請說慢一點。'],['I don’t understand.','我聽不懂。'],['I don’t speak English well.','我英文說得不好。'],['Do you speak Chinese?','你會說中文嗎？'],['Can you write it down?','你可以寫下來嗎？'],['Can you call this number?','你可以打這支電話嗎？'],['Please take me to this address.','請帶我去這個地址。'],
['Where’s the restroom?','洗手間在哪裡？'],['Where’s the bus stop?','公車站在哪裡？'],['Where’s my gate?','我的登機門在哪裡？'],['I missed my flight.','我錯過班機了。'],['I lost my passport.','我的護照不見了。'],['I lost my phone.','我的手機不見了。'],['My bag is missing.','我的行李不見了。'],
['How much is this?','這個多少錢？'],['Can I pay by card?','可以刷卡嗎？'],['I have a reservation.','我有訂位（訂房）。'],['Some water, please.','請給我一些水。'],['Thank you so much.','非常感謝你。']];
