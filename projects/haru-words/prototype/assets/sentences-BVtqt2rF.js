var e=`
b:apple	n	Do you want an {apple}?	사과를 원해요?	5147539
b:banana	n	The {banana} is sweet.	바나나 달콤한이다.	2478247
b:strawberry	n	It's hard to eat just one {strawberry}.		3187259
b:rice (meal)	n	How many times a week do you eat {rice}?		6388621
b:bread	n	She has a little {bread}.	그녀에게는 조그만 빵 하나가 있다.	456691
b:egg	n	I've never seen an {egg} this big before.		9809589
b:fish	n	Which do you like better, meat or {fish}?	고기랑 생선 둘 중 뭐가 좋아?	281004
b:meat	n	I eat {meat} almost every day.	나는 매일같이 고기를 먹고 있어.	1740230
b:vegetable	n	What is the name of this {vegetable}?		12469672
b:water	n	{Water} is the only thing Tom will drink.	톰이 마실 수 있는 것은 오직 물 뿐이야.	7734882
b:tea	n	Would you like coffee or {tea}?	커피와 차 중에 어떤 걸 드시겠어요?	62273
b:coffee	n	Would you like another cup of {coffee}?	커피 한 잔 더 마시겠습니까?	62256
b:milk	n	I gave the {milk} to the cat.	고양이한테 우유를 줬어요.	961690
b:beer	n	I will buy some wine or {beer}.	와인이나 맥주를 좀 살 거예요.	13199329
b:cake	n	I saw my mother hide the {cake}.	나는 어머니가 케이크를 숨기는 것을 보았다.	261672
b:salt	n	Would you pass me the {salt}, please?	소금 좀 건네줄래?	25737
b:sugar	n	Tom is trying to avoid drinks with {sugar}.	톰은 설탕있는 음료수를 피하려고 한다.	1024797
b:lunch box	n	Is that Tom's {lunch box}?		3199040
b:breakfast	n	What time do you usually eat {breakfast}?	보통 몇 시에 아침에 드셔요?	1144163
b:dinner	n	I wonder what I should make for {dinner}.	저녁은 뭘 만들까요?	962006
b:meal	n	I only ate one {meal} today.	오늘 한 끼밖에 안 먹었어.	13905866
b:sushi	n	I'm going to buy some {sushi} for lunch.		13378449
b:delicious	a	You should try this. It's {delicious}.	너 이거 한번 맛봐야해. 이거 맛있거든.	6029891
b:spicy	a	This is not {spicy}. Try it.	이거 안 매워. 한 번 먹어봐.	13007885
b:sweet	v	This is very {sweet}.	이것은 정말 달다.	7789182
b:house	n	We'll leave the {house} tomorrow morning.	우리는 내일 아침에 집을 떠날 것이다.	249418
b:school	n	What did you do after {school} yesterday?	너 어제 학교 끝나고 뭐했어?	7735430
b:company	n	I'm the owner of this {company}.	나는 이 회사의 주인이다.	6260477
b:hospital	n	She went to the {hospital} yesterday.	그녀는 어제 병원에 갔다.	313808
b:station	n	I saw the train come into the {station}.	나는 역으로 들어오는 기차를 봤다.	252386
b:convenience store	n	It started raining on my way to the {convenience store}.	편의점에 가는 길에 비가 내리기 시작했어요.	13155956
b:airport	n	What time does the {airport} bus leave?	공항버스 몇 시에 출발해?	264290
b:bank	n	Is the {bank} far from here?	그 은행은 여기에서 멉니까?	48625
b:library	n	Did you take the book back to the {library}?	그 책을 도서관에 반납했어?	43884
b:restaurant	n	I was going to the {restaurant}.	식당 가고 있었어요.	13389317
b:park	n	Three children were playing in the {park}.	세 명의 아이들이 공원에서 놀고 있다.	72673
b:restroom	n	May I go to the {restroom}?	화장실에 가도 괜찮을까요?	517399
b:supermarket	n	My friend works at a {supermarket}.	내 친구는 슈퍼마켓에서 일해.	3953888
b:pharmacy	n	Is there a {pharmacy} nearby?	이 근처에 약국 있어요?	1078081
b:shrine	n	There used to be a small {shrine} around here.		28365
b:castle	n	The king lives in the {castle}.	왕은 성에 삽니다.	10854400
b:hot spring	n	The {hot spring} will do you good.		25473
b:sea	n	There are islands in the {sea}.	바다에는 섬들이 있다.	3663249
b:mountain	n	I want to go to the {mountain}.	나는 산에 가길 원합니다.	3951599
b:river	n	He goes swimming in the {river} every day.	그는 매일 강에 수영하러 간다.	303907
b:train	n	How can I get to the {train} station?	기차역에 어떻게 갑니까?	432779
b:bus	n	I don't go to school by the {bus}.	난 버스로는 학교에 가지 않아.	6257390
b:taxi	n	How long does it take to get there by {taxi}?	거기까지 택시로 가는 데 얼마나 걸려요?	5848697
b:car	n	What do you think of Tom's new {car}?	톰의 새로운 자동차에 대해 어떻게 생각해?	3738378
b:bicycle	n	Why don't you buy a {bicycle}?	너 왜 자전거 안 사?	7989229
b:ticket	n	How much is a plane {ticket} to South Korea?	한국까지 비행기 표가 얼마쯤 해요?	13185723
b:map	n	Can you tell me where I am on this {map}?		57907
b:luggage	n	Would you like help with your {luggage}?		9722540
b:passport	n	Do you have your {passport}?	여권 있어?	35279
b:reservation	n	I'd like to change my {reservation}.	예약을 변경하고 싶습니다.	324749
b:souvenir	n	The boss gave me a {souvenir}.	부장님께서 저에게 기념품을 주셨어요.	8850221
b:money	n	How much {money} do you have with you?	돈을 얼마나 가지고 계세요?	64601
b:cash	n	I have a lot of {cash} now.	지금 나는 현금이 많다.	13547999
b:card	n	Does my {card} work here?	카드 돼요?	3953831
b:receipt	n	Did you remember to ask for a {receipt}?		9444366
b:today	n	You won't believe who came by {today}.	오늘 누가 왔었는지 알면 넌 아마 깜짝 놀랄걸.	2539609
b:tomorrow	n	He's not going to visit you {tomorrow}.	그 사람은 내일 너를 보러 가지 않을 거야.	323069
b:yesterday	n	{Yesterday} I read an interesting story.	어제 흥미로운 이야기를 읽었어요.	465162
b:now	n	Is there anyone that you like right {now}?	지금 좋아하는 사람 있어?	4959789
b:morning	n	What was the matter this {morning}?	아침에 무슨 일이 있었니?	3953993
b:daytime	n	It's night here, but it's {daytime} in Boston now.		9765820
b:night	n	What do you remember about last {night}?	어젯밤에 대해 기억나는 게 뭐야?	10604804
b:time	n	I don't know if I have the {time}.	시간 있는지 잘 모르겠어요.	1292
b:spring	n	The flowers of early {spring} are really beautiful.	초봄의 꽃들은 정말 아름다워요.	13109201
b:summer	n	I made a lot of money during the {summer}.	여름에 돈 많이 벌었어요.	7999743
b:autumn	n	Do you prefer spring or {autumn}?	봄을 좋아해요, 아니면 가을을 좋아해요?	10493048
b:winter	n	He was sick through the {winter}.	그는 겨울 내내 아팠다.	301907
b:birthday	n	I couldn't come to the {birthday} party.	난 생일 파티에 못 갔어.	1120650
b:day off	n	He is taking a {day off} today.	그는 오늘 쉽니다.	296588
b:festival	n	This is the {festival} I told you about!		3375642
b:person	n	I want a {person} who can speak French.	난 불어를 할 줄 아는 사람이 필요하다.	34142
b:family	n	I want to go to Australia with my {family}.	나는 가족과 함께 오스트레일리아로 가고 싶다.	498452
b:friend	n	He's my {friend}. Do you know him?	그는 내 친구야. 넌 그를 알고 있어?	1196606
b:mother	n	My {mother} said that she was all right.	저희 어머니께서 괜찮다고 말씀하셨어요.	320821
b:father	n	To tell the truth, I'm not your {father}.	사실, 난 너의 아버지가 아니란다.	7810532
b:child	n	Tom decided to name his {child} John.	톰은 아이의 이름을 존으로 지으려고 했습니다.	12306574
b:teacher	n	I want to become a {teacher} of Japanese.	저는 일본어 선생님이 되고 싶어요.	259825
b:student	n	I'm a French {student}.	난 프랑스인 학생이야.	8407343
b:older brother	n	Do Tom and Mary have an {older brother}?		6516416
b:older sister	n	I'd like to meet your {older sister}.	나 너네 언니 만나고 싶어	997875
b:younger brother	n	The boy who is swimming is my {younger brother}.	수영하고 있는 소년은 내 남동생이다.	487872
b:younger sister	n	My {younger sister} plays piano every day.	우리 여동생은 날마다 피아노를 친다.	5099634
b:name	n	I am sorry, but what's your {name} again?	미안, 이름이 뭐였지?	4910934
b:country	n	Have you ever been to another {country}?	다른 나라에 가본 적 있어?	6247142
b:Japan	n	It has been two years since he came to {Japan}.	일본에 온 지 2년 되었다.	284080
b:Korea	n	What language do they speak in {Korea}?	한국에서 무슨 언어를 말해요?	1196994
b:word	n	I didn't hear a {word} Tom said.	톰이 한 말은 한마디도 못 들었어.	3410663
b:eye	n	A cute girl caught Tom's {eye}.	귀여운 여자애가 톰의 눈길을 사로잡았어.	8173655
b:nose	n	Tom's {nose} was red.	톰의 코가 빨갰다.	2548520
b:mouth	n	I'm sorry I opened my {mouth}.	내가 입을 열어서 미안해.	5244072
b:hand	n	Your {hand} is as cold as ice.	네 손이 얼음처럼 차가워.	553949
b:foot	n	I came on {foot}.	걸어서 왔어요.	1937753
b:hair	n	Her {hair} is long.	그녀의 머리카락은 길어.	309627
b:heart, mind	n	Tom is a man with a good {heart}.	톰은 선한 마음을 가진 남자야.	8351206
b:cold (illness)	n	I can't get over my {cold}.	감기가 안나아.	2765359
b:painful	a	It's {painful} to do that, isn't it?		6252817
b:happy	a	I'm just {happy} to see you.	널 만나서 그저 기쁘다.	2044611
b:sad	a	That's what makes me {sad}.	그게 바로 날 슬프게 해.	8522935
b:fun	a	I had {fun} with Tom and his friends.	나는 톰과 그 친구들과 재밌는 시간을 보냈다.	6657844
b:scary	a	Do you really think that Tom is {scary}?		7129675
b:sleepy	v	Why are you always so {sleepy}?	넌 왜 항상 그렇게 졸려해?	6438742
b:tired	v	I'm so {tired} that I can't walk any longer.	피곤해서 더 이상 걸을 수 없어.	37762
b:to like	v	You will soon come {to like} this town.		16654
b:relief	n	I can't tell you what a {relief} this is.		11965554
b:love	n	Have you ever really been in {love}?	정말 한번이라도 사랑에 빠진 적 있어?	1885973
b:embarrassed	a	I didn't feel {embarrassed}.	창피함은 안 느꼈어.	6268268
b:to get angry	v	It was bad of you {to get angry} at your wife.		17923
b:thank you	n	{Thank you} for your hard work.	수고하셨습니다.	2284315
b:I'm sorry	n	{I'm sorry}, but I don't know what to do.	죄송하지만, 무엇을 해야 할 지 모르겠어요.	2538906
b:hello	n	{Hello}, I am Nancy.	안녕하세요. 난시입니다.	242649
b:good morning	n	{Good morning}! Where do you want to go?		1866367
b:good night	n	I'm going to bed. {Good night}.	나 자러 갈게. 잘자.	2496951
b:excuse me	v	{Excuse me}, but I'm looking for the post office.	실례합니다만, 우체국을 찾고 있습니다.	990357
b:yes	n	{Yes}, I kissed him.	네. 그 남자와 키스했어요.	2260408
b:no	n	He had {no} money with him then.	그는 그때 돈이 없었다.	290511
b:please give me	n	{Please give me} some water.	물 좀 주세요.	250149
b:how much	n	{How much} is this?	이게 얼마예요?	925040
b:here	n	What do you want to do while you're {here}?	여기에 있는 동안 뭘 하고 싶으세요?	424893
b:there	n	I don't want to go {there}.	난 거기 가고 싶지 않아.	2012114
b:where	n	I don't know {where} this came from.	나는 이것이 어디에서 왔는지 모른다.	2418443
b:when	n	I do not know {when} she will come back.	그녀가 언제 돌아올지 모르겠다.	63593
b:what	n	I don't know {what} you want to do.	나는 네가 무엇을 하고 싶은지 모른다.	249749
b:who	n	I don't know {who} she is.	이 사람이 누구인지 모르겠어요.	2807642
b:right	n	Please make a {right} turn.	오른쪽으로 돌아주세요.	485148
b:left	n	Please turn to the {left}.	왼쪽으로 돌아주세요.	6355637
b:above	n	This elevator does not go {above} the sixth floor.	이 엘리베이터는 6층 위로 가지 않는다.	61305
b:front	n	Why is the car in {front} of us so slow?	우리 앞에 있는 차는 왜 이렇게 느리게 가는 거야?	13117324
b:behind	n	He hid himself {behind} a large rock.	그는 큰 바위 뒤에 숨었다.	288235
b:to eat	v	Help yourself to anything you'd like {to eat}.	먹고 싶은 것들 마음껏 먹어.	24979
b:to drink	v	I'd like something {to drink}.	난 뭔가 마시고 싶다.	25194
b:to see	v	Try {to see} things as they really are.		30347
b:to listen	v	It is a lot of fun {to listen} to music.		25402
b:to speak	v	{To speak} French is difficult.	프랑스어를 말하기는 쉽지 않다.	34143
b:to read	v	It is too dark for me {to read}.	너무 어두워서 못 읽겠어.	37839
b:to write	v	{To write} a love letter in English is not easy.	영어로 러브레터를 쓰는 것은 쉽지 않다.	26368
b:to run	v	I'm just going {to run} down to the bank.		40021
b:to walk	v	I'm too tired {to walk} any longer.	피곤해서 더 이상 걸을 수 없어.	37765
b:to sleep	v	I have to go {to sleep}.	자야 합니다.	1277
b:to wake up	v	It is hard {to wake up} without a strong cup of coffee.		19236
b:to go	v	I don't want {to go} to school.	난 학교에 가기 싫어.	1860
b:to come	v	I'll be glad {to come}.	기꺼이 오겠습니다.	20663
b:to go home	v	It's already time {to go home}.	벌써 집에 갈 시간이야.	31404
b:to buy	v	It's time for you {to buy} a new car.		15975
b:to sell	v	I'm not going {to sell} it.		42192
b:to give	v	Do you need me {to give} you some money?		1626
b:to meet	v	Everyone wants {to meet} you. You're famous!	모두가 너를 만나고 싶어해, 너 유명하네!	1468
b:to think	v	I'll give you a day {to think} about it.		42921
b:to understand	v	To be surprised, to wonder, is to begin {to understand}.	놀라워 하고, 궁금해 하는 것이 이해의 시작이다.	1634
b:to study	v	Students are supposed {to study} hard.		21358
b:to work	v	He began {to work} for that company last year.		19446
b:to sing	v	We want you {to sing} the song.	우리는 네가 그 노래를 불렀으면 좋겠다.	17553
b:to dance	v	Would you like {to dance} with me?		1654
b:to swim	v	I'll tell you how {to swim}.		17487
b:to make	v	At last, he found out how {to make} it.		39879
b:to wait	v	You have only {to wait} here for him.		16716
b:to help	v	Is there anything I can do {to help}?		36303
b:to hold	v	That's too small a box {to hold} all these things.		44453
b:to use	v	Which bed do you want {to use}?		16477
b:to laugh	v	It is not a matter {to laugh} about.		42314
b:to cry	v	There's no need {to cry} like a child.		31361
b:to play	v	The boy has few friends {to play} with.		47548
b:to open	v	I don't know what {to open} it with.		41885
b:to sit	v	Let's find something {to sit} on.		36305
b:to stand	v	The time has come for us {to stand} up.		23327
b:big	v	This room is just about {big} enough.	이 방은 적당히 크다.	57327
b:small	a	Can you see that {small} house?	저기 작은 집이 보이나요?	70237
b:hot (weather)	a	It is not so {hot} today as yesterday.	오늘은 어제만큼 덥지않다.	242849
b:cold (weather)	a	It's not as {cold} today as it was yesterday.	오늘은 어제만큼 춥지 않다.	1311330
b:new	a	It can be hard to make {new} friends.	새로운 친구를 만드는 건 어려울 수 있다.	8487331
b:old (thing)	a	My daughter is not yet three years {old}.	내 딸은 아직 3 살이 안 됐어.	8366701
b:expensive	a	This dictionary is {expensive}.	이 사전은 비싸다.	58833
b:cheap	v	If it's {cheap}, I'll buy it.	싸면 사겠습니다.	12306558
b:fast	a	I can't walk {fast}.	난 빠르게 걸을 수 없어.	8516468
b:slow	a	Do you remember how {slow} the Internet used to be?	한때 인터넷이 얼마나 느렸었는지 기억해?	2980955
b:good	a	All in all, I thought it was a {good} book.	전체적으로 봤을 때 좋은 책이라고 생각했다.	273803
b:bad	a	Do you really think it's {bad}?	정말 이게 나쁘다고 생각해?	919843
b:cute	a	Both of them are very {cute}.	둘 다 너무 귀엽다.	305940
b:strong	a	The feeling was really {strong}.	그 감정은 정말 강렬했다.	8533433
b:heavy	a	It's too {heavy} for Tom to carry.	톰이 옮기기에는 너무 무겁다.	4529562
b:long	v	My hair is getting {long}.	머리가 길어져요	961737
b:short	a	Life is too {short}.	삶은 너무 짧네.	2811417
b:far	a	How {far} is it to the train station?	기차역까지 얼마나 멀어?	8416716
b:near	a	I'd like to live {near} your house.	나는 너희 집 근처에서 살고 싶어.	1401128
b:easy	a	I do understand that it isn't so {easy}.	그게 쉽지 않다는 거는 저도 잘 압니다.	12965002
b:difficult	a	Do you think French is {difficult}?	프랑스어가 어렵다고 생각하세요?	2451431
b:noisy	a	It was so {noisy} that we couldn't talk.		4663896
b:quiet	a	I know that Tom is a very {quiet} person.	나는 톰이 아주 조용한 사람이라는 걸 알고 있어.	7515853
b:all right	a	Come on, everything will be {all right}.		1395398
b:busy	a	Tom is going to tell Mary he's {busy}.	톰은 자기가 바쁘다고 메리한테 말할 거야.	6436297
b:interesting	a	He told me that the book was {interesting}.	그는 나에게 그 책은 재미있다고 했어요.	297507
b:precious	a	There's nothing more {precious} than life.	삶보다 귀중한 것은 없다.	10576243
b:dangerous	v	It's {dangerous} to go outside right now.	지금 당장 밖으로 나가는 것은 위험하다.	3821947
b:sun	n	The {sun} will go down in two hours.	두 시간 후에 태양이 떨어질 거야.	8533300
b:rain	n	It looks like it's going to {rain}.	비가 올 것 같네요.	519332
b:snow	n	Last year there was a lot of {snow}.	작년에 눈이 엄청 내렸어.	2965317
b:wind	n	The {wind} picked up.	풍랑이 거세졌다.	1192301
b:cloud	n	What does that {cloud} look like to you?		10677681
b:weather	n	I'll go tomorrow if the {weather} is good.	날씨가 좋으면 내일 갈게.	2640900
b:sky	n	The {sky} is clear.	하늘이 맑다.	433662
b:star	n	Not a {star} was to be seen.	별은 하나도 보이지 않았다.	271535
b:flower	n	Everybody likes that {flower}.	다들 그 꽃을 좋아합니다.	7815432
b:tree	n	He fell from the {tree}.	그는 나무에서 떨어졌다.	304156
b:dog	n	Could someone let the {dog} out?	이 개 좀 내보내줄 사람?	9649546
b:cat	n	I like your {cat}, but she doesn't like me.	나는 네 고양이가 좋은데, 네 고양이는 나를 싫어하네.	1584339
b:bird	n	Is that a {bird}?	저것은 새입니까?	4747435
b:cell phone	n	I don't have a {cell phone}.	나한텐 핸드폰이 없어.	3927230
b:computer	n	You may use my {computer} if you want to.	내 컴퓨터 쓰고 싶으면 써도 돼.	6244040
b:book	n	I like this {book} better than that one.	난 이 책을 저 책보다 좋아한다.	2258796
b:wallet	n	I lost my {wallet}.	지갑을 잃어버렸어.	436781
b:clock, watch	n	She gave him a {clock}.	그 여자가 그 남자한테 시계를 줬어요	453914
b:clothes	n	None of my {clothes} fit.	몸에 맞는 옷이 나한테 하나도 없다.	7872938
b:shoes	n	Don't play around with my {shoes}.	내 신발 가지고 장난하지 마세요.	11489706
b:umbrella	n	I bought this {umbrella} three years ago.	나는 3년 전에 이 우산을 샀어.	5210202
b:glasses	n	Have you ever seen Tom not wearing {glasses}?	톰이 안경 벗은 거 본 적 있어?	4724257
b:bag	n	The keys were in my {bag}.	열쇠는 내 가방에 있었다.	2645450
b:key	n	Can I have the {key} now, please?	열쇠를 지금 챙겨가도 될까요?	53213
b:window	n	I looked out the {window}.	나는 창문 밖을 내다보았다.	259183
b:door	n	Didn't I tell you to close the {door}?	너한테 문 닫았다고 말해주지 않았나?	5332949
b:bed	n	It's about time you went to {bed}.	대략 네가 침대에 갔었던 시간이야.	5306654
b:television	n	There is a {television} in the room.	방 안에 텔레비전이 있다.	44247
b:letter	n	He was looking for a {letter} all day long.	그는 하루 종일 편지를 찾고 있었다.	3002103
b:photo	n	I think this {photo} was taken in October.	이 사진은 10월에 찍힌 사진 같아.	7514995
b:music	n	Please turn the {music} down a bit.	음악 소리를 좀 줄이세요.	2833992
b:movie	n	What kind of {movie} do you want to watch?	무슨 영화를 보고 싶어요?	961906
b:game	n	What kind of {game} are you playing?	무슨 게임을 하고 있니?	3424509
b:newspaper	n	Which {newspaper} do you read?	당신은 어떤 신문을 읽습니까?	1495790
b:pen	n	I bought a {pen} for your birthday present.	네 생일 선물로 펜 하나를 샀어.	70475
k:가게|shop, store	n	We went into a {shop} to get some food.	우리는 먹을 것을 얻기 위해 가게로 들어갔다.	22894
k:가격|price	n	The {price} of oil is down this week.	기름 가격은 이번 주에 떨어졌다.	374801
k:가구|furniture	n	We must cover the {furniture} before painting the walls.	우리는 벽을 칠하기 전에 가구를 덮어야 해.	3258552
k:가까이|closely	n	I'd like to look at that more {closely}.		12786788
k:가끔|sometimes	r	I still {sometimes} do that.	난 아직도 가끔씩 그것을 한다.	5916207
k:가늘다|thin	a	I wonder why Tom and Mary are so {thin}.		6515878
k:가능|possibility, potentiality	n	I didn't know that was a {possibility}.		7194619
k:가능성|possibility, chance	n	I didn't think we had any {chance} of winning.	나는 우리가 이길 가능성이 전혀 없다고 생각했어.	7143717
k:가득|full	r	I was going to take this bus, but it's very {full}.	저는 이 버스를 탈 예정이었는데, 근데 너무 가득 차 있어요.	12373598
k:가득하다|full, brimful	a	The field is {full} of wild flowers.	그 밭은 들꽃이 가득하다.	1037120
k:가득히|full of	r	The world is {full of} problems.	세계는 문제투성이다.	4695566
k:가렵다|itchy	a	My head is really {itchy}.		9840847
k:가로|width, crosswise direction	n	What is the {width} of this street?		10836271
k:가루|powder	n	John bought some baby {powder}.		11529988
k:가르치다|teach, instruct	v	I'd be happy to {teach} you French.	여러분께 프랑스어를 가르치게 돼서 기뻐요.	6255021
k:가리다|distinguish	v	You like to {distinguish} work from play.		4646803
k:가만|quietly, motionlessly	r	The children sat {quietly}.	아이들은 조용히 앉아 있었다.	6310289
k:가만있다|keep quiet, remain still	v	I told Tom that I'd {keep quiet} about that.		11608949
k:가만히|quietly, motionlessly	r	Tom {quietly} closed the bedroom door.	톰은 침실 문을 조용히 닫았다.	2835611
k:가뭄|drought	n	There has been a {drought} for a long time.		7935445
k:가사|lyrics	n	Their {lyrics} were all in French.		10863006
k:가수|singer	n	My dream is to become a famous {singer}.	내 꿈은 유명한 가수가 되는 것이야.	3554817
k:가스|gas	n	It smells like {gas}.	가스 냄새가 난다.	3658992
k:가스레인지|gas stove	n	Do you have a {gas stove} or an electric one?		13870591
k:가습기|humidifier	n	Tom bought a {humidifier}.		10969157
k:가운데|center, middle	n	Tom was in the {center} of the room.	톰은 방 한가운데 있었다.	3446998
k:가위|scissors	n	These {scissors} don't cut well.	이 가위 잘 안들어요.	60708
k:가입|joining, signing up	n	Are you interested in {joining} our team?		5798704
k:가입자|member, subscriber	n	I'm a {member} of the swimming club.	나는 수영 클럽의 회원이다.	258913
k:가장|most	n	I think French is the {most} beautiful language.	프랑스어는 가장 아름다운 언어인 것 같아.	8410318
k:가전제품|household appliances	n	We have too many {household appliances}.		10366595
k:가정|assumption, supposition	n	I think that that's a safe {assumption}.		7136518
k:가정주부|housewife	n	I'm a {housewife} and a mother of three.		8345209
k:가져가다|bring	v	It's raining, so please {bring} your umbrella.	비가 오니까 우산을 가지고 오세요.	1509991
k:가져다주다|bring, deliver	v	You'll {bring} him, won't you?	걔 데리고 올거지, 그치?	3919234
k:가죽|leather	n	{Leather} shoes are much more expensive.		7911668
k:가지|branch, sprig	n	What are you doing with that {branch}?		13789286
k:가지다|have, hold	v	I {have} a computer.	컴퓨터를 가지고 있어요.	253848
k:가짜|fake, forgery	n	I don't think that this is a {fake}.	이게 가짜같진 않은데.	8305510
k:가치|value	n	I still think that it has got no {value}.		12886664
k:가치관|values	n	Most people are not open to new {values}.		884394
k:각|each, every	n	The tickets are 20 yen {each}.	티켓은 각각 20엔 입니다.	40232
k:각국|each country	n	It is important to understand that {each country} has its own culture.		43058
k:각오|determination, resolve	n	Never had they seen such {determination}.		12773704
k:각자|each, separately	n	Let's pay {separately} today.	오늘 우리 각자 계산합시다.	8405619
k:각종|varieties, all kinds	n	We have many {varieties} of coffee.	우리는 다양한 종류의 커피를 구비하고 있어.	545559
k:간|salty seasoning, seasoning	n	I need some {seasoning}. What do you have?		12273176
k:간격|interval, space	n	The {interval} is ten minutes.		11550982
k:간단하다|simple	a	Do you really think it's that {simple}?		11623701
k:간섭|interference, meddling	n	Why are you {meddling}?		8241091
k:간식|snack	n	I don't usually have an afternoon {snack}.	난 보통 오후 간식은 안 먹어.	8272009
k:간장|soy sauce	n	He can't eat this without {soy sauce}.		12926707
k:간접적|indirect	n	The meaning of a word can be {indirect}.		12801541
k:간호|nursing, attendance	n	Your mother is in a {nursing} home, isn't she?		3417128
k:간호사|nurse	n	She has become a {nurse}.	그녀는 간호사가 됐어요.	8417285
k:간혹|occasionally	n	Who doesn't do that {occasionally}?		6254475
k:간혹|sometimes, occasionally	n	He {sometimes} makes dinner for us.	그가 때때로 우릴 위해 저녁을 차려 준다.	298404
k:갈등|conflict	n	Stay away from {conflict} at the office.		10807934
k:갈색|brown	n	I remember Tom was wearing a {brown} hat.	톰이 갈색 모자를 쓰고 있었다는 걸 기억하고 있어.	7633896
k:갈수록|increasingly	r	I {increasingly} need your help.		3610291
k:갈증|thirst	n	I almost died of {thirst}.		6586353
k:감|persimmon	n	When was the last time you ate a {persimmon}?		7512782
k:감각|sense, sensation	n	She has no {sense} of beauty.	그녀는 미적 감각이 전혀 없다.	388446
k:감다|close, shut eyes	v	{Close} your eyes again.	눈을 다시 감으세요.	4574685
k:감다|wash, bathe	v	{Wash} your hands first.	손부터 씻어.	6850870
k:감독|director, coach	n	I was the {director} for three years.		7580583
k:감동|being moved	n	Nobody can see this movie without {being moved}.		60241
k:감사|gratitude, appreciation	n	His face clearly shows {gratitude}.	감사하는 빛이 그의 얼굴에 역력하다.	3658119
k:감상|appreciation	n	I wanted to show them my {appreciation}.		68164
k:감상문|review	n	I will write a {review} of that book.		4314108
k:감소|reduction	n	It's not about cost {reduction}.		5732848
k:감시|surveillance, observation	n	The police have Tom under {surveillance}.		1096074
k:감옥|prison	n	The school looks like a {prison}.	이 학교는 감옥처럼 생겼어.	48941
k:감자|potato	n	Tom is eating {potato} chips.	톰은 감자칩을 먹고 있어.	6664272
k:감정|emotion, feeling	n	I have a {feeling} he is right.	나는 그가 옳다고 느꼈다.	291988
k:감추다|hide, cover	v	Where did you {hide} them?	그걸 어디에 숨겼니?	1879368
k:감히|daringly, boldly	r	{Boldly}, she asked me the question.		484925
k:갑자기|suddenly, all of a sudden	r	I {suddenly} got very worried.	난 갑자기 너무 걱정이 되었어.	7733372
k:갑작스럽다|sudden, unexpected	a	All of a {sudden}, it began raining.	갑자기 비가 오기 시작했다.	280689
k:값|price	n	The {price} of eggs is going up.	계란 값이 올랐다.	325217
k:값싸다|cheap	a	This camera is {cheap}.	이 카메라는 쌉니다.	463260
k:강도|robber, mugger	n	Did you get a good look at the {robber}?		2470097
k:강물|river water	n	The {river water} is not good.		5336175
k:강사|instructor	n	Mary is a ski {instructor}, isn't she?	메리는 스키 강사야, 아니야?	7376753
k:강수량|precipitation	n	There is a high chance of {precipitation}.		2803707
k:강아지|puppy	n	I've had this dog since he was a {puppy}.		7476977
k:강요|coercion, pressure	n	True love is love without {coercion}.		10670951
k:강의|lecture	n	I couldn't take in the {lecture} at all.		254346
k:강의실|classroom, lecture room	n	Tom said no one was in the {classroom}.	톰은 아무도 교실에 없었다고 말했다.	6223446
k:강제|coercion	n	Tom claimed he had acted under {coercion}.		11762576
k:강조|emphasis, stress	n	He put too much {emphasis} on the matter.		291347
k:갖가지|assortment, variety	n	There's an {assortment} of fruit in the box.		11542207
k:갖다|have, hold	v	Why do you walk when you {have} a car?	차가 있으면서 왜 걸어다니십니까?	265407
k:갖추다|be equipped, be qualified	v	He is said to {be qualified} as a doctor.		293641
k:같다|same, identical	a	We speak the {same} language, don't we?	우리 말이 통하는 것 같지 않아?	36514
k:갚다|pay back, repay	v	He promised me to {pay back} the money.		297498
k:개구리|frog	n	He is like a {frog} in a well.	그는 우물 안의 개구리 같다.	971814
k:개념|concept, notion	n	It's not a hard {concept} to understand.		9707245
k:개다|clear up, become clear	v	I wonder if it will {clear up} tomorrow.		323294
k:개다|fold up	v	{Fold up} the map.		277237
k:개미|ant	n	An {ant} hole can bring down a river bank.	개미 구멍이 둑을 무너뜨릴 수도 있다.	8034317
k:개발|development, exploitation	n	Tom works in research and {development}.	톰은 연구 개발을 하고 있어요.	6464046
k:개방|opening	n	Would you mind {opening} the door for me?		6676903
k:개별|individual	n	This room is for {individual} use.		57322
k:개선|improvement	n	We have a lot of room for {improvement}.		5618302
k:개인|each person, individual	n	{Each person} has his own way of doing things.		21743
k:개인적|individual	n	Each human being is an {individual}.		965351
k:개인적|personal	n	This is just my {personal} opinion.	이건 그저 제 의견입니다.	2968936
k:개최|hosting, holding	n	They are {hosting} a party.		9387571
k:개혁|reform, reformation	n	I think that there needs to be {reform}.		7110945
k:객관적|objective	n	Do you really think Tom was {objective}?		6343023
k:거대|enormous	n	Algeria is an {enormous} country.		8126235
k:거두다|harvest, gather	v	The {harvest} will be good this year.		13571641
k:거들다|help, assist	v	Would you like me to {help} you do that?	내가 널 도와줬으면 좋겠어?	4104487
k:거래|business, transaction	n	This could hurt our {business}.	이것은 우리 사업을 다치게 할 수도 있다.	4665494
k:거래처|customer, client	n	I know that Tom is a very good {customer}.		7515136
k:거리|street, road	n	I like this {street}.	이 거리가 좋아.	13735679
k:거리|distance, length	n	Have you ever been in a long {distance} relationship?	장거리 연애 해본 적 있어?	327391
k:거미|spider	n	There's a {spider} in the box.	상자 안에 거미가 있어.	6953248
k:거북이|tortoise, turtle	n	It's too cold for the {tortoise} outside.		10607596
k:거실|living room	n	He was going back to the {living room}.		12846278
k:거울|mirror	n	She got in front of the {mirror}.	그녀는 거울 앞에 섰다.	12850676
k:거의|most, almost	n	Tom is in his room {most} of the time.	톰은 거의 늘 자기방에만 있어.	7732252
k:거의|all but	n	I cut up {all but} one of my credit cards.	나는 내 신용카드를 하나만 빼고 모두 해지했다.	1556849
k:거절|refusal	n	What was the real reason for Tom's {refusal}?		2958876
k:거지|beggar	n	I gave the {beggar} all the money I had.		2320358
k:거짓|lie, fabrication	n	Why did you {lie} to me?	왜 거짓말했어?	2610830
k:거짓말|lie, falsehood	n	I told Tom to {lie}.	난 톰한테 거짓말 하라고 말했어.	8398979
k:거치다|go via, pass through	v	Did you {pass through} Boston?		12550005
k:거칠다|rough, coarse	a	Tom is a {rough} man.	톰은 거친 남자야.	8366906
k:걱정|worry, concern	n	Go and don't {worry} about anything.	아무 걱정하지 말고 그냥 가.	10613907
k:걱정스럽다|worried, concerned	a	I don't know why she is this {worried}.	나는 그녀가 왜 이걸 걱정하는지 모르겠다.	1265240
k:건강|health, wellbeing	n	I am very concerned about his {health}.	난 그 사람의 건강이 너무 걱정돼.	260590
k:건너|opposite side	n	This is the {opposite side} of the box.		3615923
k:건너가다|cross, go across	v	I saw him {cross} the street.	그가 거리를 건너는 것을 보았다.	260124
k:건너편|opposite side	n	His house is on the {opposite side} of the street.		285673
k:건널목|railroad crossing	n	The {railroad crossing} makes me nervous.		6876735
k:건물|building, structure	n	This {building} has a green roof.	이 건물의 지붕은 초록색이야.	8217676
k:건설|construction	n	When will you start the {construction}?		12637560
k:건전지|battery	n	The {battery} has run out of power.	배터리가 방전됐어.	7156563
k:건조|dry	n	He tried to keep {dry} as best he could.		299411
k:건축|architecture, construction	n	I call {architecture} frozen music.	나는 건축을 얼어있는 음악이라고 부른다.	257229
k:걸다|hang	v	{Hang} a clock on the wall.	시계를 벽에 걸다.	12385885
k:걸레|damp cloth, dusting cloth	n	Clean the window with a {damp cloth}.		35850
k:걸어가다|walk, tread	v	Tom is too weak to {walk} that far.	톰은 그렇게 멀리까지 걸어가기엔 너무 약하다.	9803436
k:걸어오다|walk, come on foot	v	I am too tired to {walk} any more.	피곤해서 더 이상 걸을 수 없어.	37759
k:걸음|step, walk	n	A journey of a thousand miles starts with a single {step}.	천리길도 한 걸음부터.	3658058
k:검다|black, dark	a	The car he bought is {black}.	그가 산 차는 검정색이다.	7561478
k:검사|prosecutor	n	The {prosecutor} can use that against Tom.		7367596
k:검사|examination, inspection	n	You don't have to take an {examination}.		69289
k:검색|search	n	Right here is where we need to {search}.		2401784
k:검은색|black	n	I have a {black} dog.	나는 검은색 강아지를 키우고 있어.	5858147
k:검정|black	n	The picture is in {black} and white.	이 사진은 흑백이다.	1640955
k:겁|fear	n	They will come to take away our {fear}.		13486928
k:겁나다|be afraid, be scared	v	There is nothing for you to {be afraid} of.		65008
k:겉모습|appearance, look	n	Don't be fooled by her {appearance}.	그 여자 겉모습만 보고 속지 마라.	1771909
k:겉옷|outerwear	n	{Outerwear} is on the first floor.		10019074
k:게|crab	n	Is anyone going to eat this {crab}?		10838970
k:게다가|additionally	r	{Additionally}, I have a daughter.		13584532
k:게시판|bulletin board	n	Please put this notice on the {bulletin board}.		10990461
k:게으르다|lazy	a	I know Tom is a very {lazy} boy.	톰은 매우 게으른 소년이라는 걸 압니다.	7520568
k:겨우|with difficulty	r	I found your house {with difficulty}.		250414
k:겨울철|winter season, wintertime	n	I feel more tired in the {wintertime}.		279651
k:격려|encouragement	n	You didn't give Tom much {encouragement}.		9085204
k:겪다|go through, undergo	v	I don't want to {go through} this again.		2025853
k:견학|field trip, tour	n	Are you going on a school {field trip}?		11887436
k:견해|view, opinion	n	You may be right, but I have a different {view}.	네가 맞을 지도 모르는데, 난 다른 의견을 갖고 있어.	11461308
k:결과|result, outcome	n	And what will be the {result} of that?		3052899
k:결국|eventually, finally	n	Don't worry. Someone will come and rescue us {eventually}.	걱정하지 마. 결국 누군가 와서 우리를 구출할 거야.	6572322
k:결근|absence, calling in sick	n	His {absence} was due to illness.	그가 쉰 것은 병 때문이다.	283535
k:결론|conclusion	n	How did you arrive at this {conclusion}?	어떻게 이런 결론에 도달하셨나요?	37563
k:결석|absence	n	Don't talk about that in her {absence}.		11814301
k:결승|finals, final game	n	He didn't make it to the {finals}.		12913155
k:결심|decision, resolution	n	Have you made your {decision}?	결정 했니?	6028322
k:결정|decision	n	I made a big {decision} today.	오늘 거대한 결정을 내렸어요.	7832967
k:결제|payment, settlement	n	This time, the {payment} is on me.		12664678
k:결코|never	r	I'll {never} tell you.	나는 결코 너에게 말하지 않을 것이다.	3818218
k:결합|combination, union	n	What about the {combination} of both?		1290929
k:결혼식|wedding	n	Our {wedding} is tomorrow.	우리의 결혼식은 내일이다.	3819223
k:겸손|modesty, humility	n	A little more {modesty} wouldn't hurt you!		12198871
k:겹치다|overlap	v	Your needs {overlap} with mine.		12180694
k:경계|boundary, border	n	It is very difficult to draw the {boundary} between love and friendship.	사랑과 우정 사이에 경계선을 긋는 것은 매우 어려운 일이다.	2655611
k:경고|warning, caution	n	This is your last {warning}!	마지막 경고다!	7148570
k:경기|economy, business	n	{Business} is at last beginning to pick up.	경기가 드디어 좋아지기 시작한다.	237947
k:경기|game, match	n	We will begin the {match} when he comes.	그가 올때 우리는 경기를 시작 할거에요.	1621385
k:경기장|stadium, sports ground	n	I don't know how to get to the {stadium}.		13217538
k:경력|career, work experience	n	I think it's time for a {career} change.		4663905
k:경영|management	n	Isn't that what {management} wants?		5726329
k:경우|case, situation	n	I think it's not a problem in this {case}.	이 경우에는 문제가 없다고 본다.	7999662
k:경쟁|competition	n	That's the kind of {competition} I like.		7120466
k:경찰|police, policing	n	Why didn't you go to the {police}?	왜 경찰서에 가지 않았어?	2852252
k:경찰관|police officer, cop	n	I didn't know Tom was a {police officer}.		8183983
k:경찰서|police station	n	Where is the {police station}?	경찰서는 어디있어요?	238250
k:경치|scenery, scene	n	I think we need a change of {scenery}.		3409407
k:경향|tendency, inclination	n	You have a {tendency} to forget things.		6051386
k:경험|experience	n	This I know from my own {experience}.	이건 내 경험으로 안다.	6464494
k:계곡|valley	n	Come on! There's water in the {valley}.		11171644
k:계단|stairs, staircase	n	Tom walked towards the {stairs}.	톰은 계단을 향해 걸어갔다.	2713076
k:계란|egg	n	The man quickly ate the small {egg}.		12053844
k:계산|calculation	n	My {calculation} was correct.	내 계산은 정확했어.	7742664
k:계산기|calculator	n	Something is wrong with this {calculator}.		59516
k:계산대|checkout counter	n	Let's meet at the {checkout counter}.		11598213
k:계속|continuance, succession	n	They won for the third year in {succession}.		8888140
k:계속|continuously, successively	n	The cost of living is going up {continuously}.		271772
k:계시다|be, stay (honorific)	v	How long do you plan to {stay} there?	거기서 얼마나 있을 예정이야?	8416879
k:계약|contract, agreement	n	I thought you should see this {contract}.		1961698
k:계약금|down payment, earnest	n	A {down payment} has been made.		10124922
k:계절|season	n	Summer is the {season} I like best.	여름은 내가 제일 좋아하는 계절이다.	24340
k:계좌|account	n	Tom doesn't have a credit card or a bank {account}.	톰은 신용 카드도 은행 계좌도 가지고 있지 않아.	3804554
k:계획|plan, program	n	I have to talk with him about the new {plan}.	나는 그와 새 계획에 대해 이야기해야 해.	260181
k:고객|customer, guest	n	I know Tom is a very good {customer}.		7518446
k:고구마|sweet potato, yam	n	The {sweet potato} is big.		8977593
k:고국|homeland, native country	n	I had to leave my {homeland} to live here.		8828570
k:고급스럽다|luxurious, exclusive	a	This room is very {luxurious}.		12432587
k:고대|ancient times	n	I like studying languages from {ancient times}.		5272718
k:고독|loneliness, solitude	n	There's nothing worse than {loneliness}.	외로움보다 더 끔찍한 것은 없어.	3287251
k:고등|high-level	n	Many {high-level} officials attended the meeting.		681630
k:고등학교|high school	n	I haven't done that since {high school}.	고등학교를 다닌 이래로 그렇게 한 적이 없다.	2359469
k:고등학생|high school student	n	Are you really a {high school student}?		11890896
k:고래|whale	n	Have you ever seen a {whale}?	고래를 본 적이 있나요?	69421
k:고려|consideration	n	Don't give him too much {consideration}.		12650807
k:고르다|choose, select	v	{Choose} one from among these.	그중 하나를 고르세요.	55131
k:고마워하다|appreciate, thank	v	{Thank} you very much for your kindness.	정말 친절하게 대해줘서 고마워.	2649684
k:고맙다|thankful, grateful	a	I am {grateful} to my children.	나는 내 아이들에게 감사한다.	11461333
k:고민|worry, anguish	n	Now we have one less thing to {worry} about.	이제 우리는 걱정 거리가 하나 줄었다.	3098976
k:고백|confession, confiding	n	I'm afraid I have a {confession} to make.		2538943
k:고소하다|nutty flavor	a	It's got a bit of a {nutty flavor}.		12609401
k:고속|high speed	n	The car was going at a {high speed}.		11785052
k:고유|uniqueness	n	The {uniqueness} of every human being is impressive.	모든 사람은 저마다 다 다르다는 게 참 인상적이야.	7786203
k:고장|district, village	n	Why he left the {village}, no one knew.	그가 왜 마을을 떠나는지 아는 사람이 없었다.	11910271
k:고장|breakdown, malfunction	n	We are late because our car had a {breakdown}.		3259664
k:고전|classic	n	This is a {classic} car.		12204504
k:고집|persistence, stubbornness	n	{Persistence} makes anything possible.		6049600
k:고추|red pepper, hot pepper	n	Where is the {red pepper}?		12068204
k:고치다|repair, mend	v	How much time do you need to {repair} it?		10012906
k:고통|pain	n	Only time will help ease the {pain}.	오직 시간만이 고통을 낫게 한다.	9744457
k:고통스럽다|painful, hurtful	a	Speak the truth even when it's {painful}.		9270151
k:고프다|hungry	a	They say that they're not {hungry} yet.	그들은 아직 배가 고프지않다고 말한다.	7474116
k:고향|home, hometown	n	I need to go down to my {hometown}.	고향에 내려가야 한다.	11461345
k:곡|music, musical piece	n	We enjoyed listening to the {music}.	우리는 음악 감상을 즐겼다.	248463
k:곤란|trouble, difficulty	n	Mary got you in {trouble}, didn't she?	메리가 너 곤란하게 만든 거지, 그렇지?	7376831
k:곧|soon, immediately	r	I might have a chance to do that {soon}.	곧 그걸 해볼 기회가 있을지도 모르겠어.	7735755
k:곧다|straight, upright	a	You have very {straight} teeth.	이가 참 고르시네요.	4573436
k:곧바로|immediately	r	We sent him to the hospital {immediately}.	우리는 그를 즉시 병원으로 보냈다.	6030639
k:곧이어|soon after	r	The trouble began {soon after} Tom left.		10846593
k:곧잘|quite well, often	r	I think that you did that {quite well}.		6345677
k:골고루|equally, evenly	r	Men and women are {equally} important.		13802742
k:골다|snore	v	You do know that you {snore}, don't you?		10830456
k:골목|alley	n	There is an {alley} behind my house.		11552083
k:골목길|alley	n	There's an {alley} behind my house.		5688287
k:골프|golf	n	How about playing {golf} this afternoon?	오후에 골프 치러 갈래?	242530
k:곱다|beautiful, fine	a	I think that it's a {beautiful} place.	아름다운 곳인 것 같아.	8282293
k:곳|place, spot	n	No one knows about this {place} but you and me.	너와 나 말고는 아무도 이곳에 대해 몰라.	11489716
k:곳곳|here and there	n	I walked {here and there} on the street.		254582
k:공|ball	n	Tom kicked the {ball} really hard.	톰은 정말 세게 공을 찼다.	1093357
k:공|zero, null	n	We had to start our business from {zero}.		22909
k:공간|space	n	He needs some {space} to think about it.		12903174
k:공감|sympathy	n	You can't expect much {sympathy} from Tom.	너는 톰에게서 많은 동정심을 바랄 수는 없다.	1951577
k:공개|disclosure, release	n	There will be a big {disclosure}.		9916050
k:공공|public	n	I'm not good at {public} speaking.	난 발표를 잘 못해.	3401433
k:공공장소|public place	n	Did that happen to you in a {public place}?		10890402
k:공급|supply	n	Can you {supply} me with what I need?		8091214
k:공기|air	n	I hope there's enough {air} in here.	여기에 충분한 공기가 있길 바랍니다.	3723175
k:공기|bowl	n	How much did you pay for the {bowl}?		11927828
k:공동|collaboration	n	Your {collaboration} is important for all of us.		5975483
k:공동체|community	n	We need to give back to our {community}.		9664396
k:공무원|civil servant	n	He's a {civil servant}.		8390865
k:공부|study	n	My mother told me not to {study} so hard.	우리 엄마는 그렇게 열심히 공부하지 말래.	3954013
k:공사|construction	n	When will the {construction} be finished?		6713080
k:공손하다|polite, civil	a	You're both very {polite}.	너희 둘은 참 공손하구나.	2912944
k:공식|official	n	That wasn't part of the {official} plan.		9627955
k:공연장|theater, venue	n	Let's meet in front of the {theater}.	극장 앞에서 만납시다.	238478
k:공장|factory, plant	n	I work in a {factory}.	나는 공장에서 일한다.	2412764
k:공적|public, official	n	I can't believe Tom did that in {public}.		3721364
k:공주|princess	n	I've always wanted to be a {princess}.		11226923
k:공중전화|pay phone	n	Why didn't you use a {pay phone}?	공중전화를 왜 사용하지 않았니?	1886497
k:공짜|free of charge	n	You may get it {free of charge}.	무료로 받을 수도 있어.	322839
k:공책|notebook	n	That isn't your {notebook}. It's Tom's.		9834567
k:공통|common, shared	n	You and I have a lot in {common}.	우리 둘은 공통점이 많네.	8015886
k:공해|pollution, contamination	n	Water {pollution} is another problem.		1126528
k:공휴일|public holiday	n	It's a {public holiday} here today.		11035611
k:과거|past	n	We don't know anything about Tom's {past}.	우린 톰의 과거에 대해 아무것도 몰라.	3821574
k:과로|overwork	n	Tom collapsed from {overwork}.	톰은 과로로 쓰러졌다.	7908427
k:과목|subject	n	My favorite {subject} is science.	내가 가장 좋아하는 과목은 과학이야.	6896522
k:과속|speeding	n	How much is the fine for {speeding}?		680963
k:과식|overeating	n	{Overeating} is bad for the body.		11516458
k:과연|indeed	r	Esperanto {indeed} is not difficult.	에스페란토는 실제로 어렵지 않다.	5046916
k:과일|fruit	n	I like eating {fruit} for breakfast.	나는 아침으로 과일을 먹는 것을 좋아합니다.	6845268
k:과자|snack, cookie	n	Can't we have a {snack} or something?		3730705
k:과장|exaggeration	n	Don't you think that's an {exaggeration}?		3824861
k:과정|process	n	How much do you know about the {process}?		2912585
k:과제|task	n	Starting is half the {task}.	시작이 반이다.	1577893
k:과학|science	n	I don't know much about {science}.	난 과학에 대해 잘 몰라.	6130474
k:과학자|scientist	n	He is a great {scientist}.	그는 위대한 과학자다.	293549
k:과학적|scientific	n	Is that a {scientific} fact?	이거 과학적인 사실이야?	5322179
k:관객|audience, concertgoer	n	What do you think the {audience} wants?		954519
k:관계|relationship	n	We have a good {relationship} with Tom.		9573165
k:관계없다|irrelevant	a	What Tom thinks of Mary is {irrelevant}.		3008836
k:관계있다|interrelated, associated	a	I've never {associated} you with this place.		257475
k:관광|tourism	n	For us, {tourism} is very important.		11060362
k:관광객|tourist	n	I came as a {tourist}.	관광하러 왔어요.	3954129
k:관광지|tourist attraction	n	This bridge is a famous {tourist attraction}.		10107580
k:관람객|visitor, audience	n	We've got a {visitor}.	손님이 있다.	3636120
k:관련|related	n	Do you think Tom and Mary are {related}?		10221238
k:관리|management	n	Do you have any {management} experience?		6927541
k:관심|interest, attention	n	May I have your {attention}, please?	주목해 주시겠습니까?	22084
k:관점|perspective, viewpoint	n	We need to keep things in {perspective}.		3066900
k:관찰|observation, examination	n	Will you let me make an {observation}?		7814700
k:광경|sight, scene	n	Tom fainted at the {sight} of the needle.	톰은 바늘의 광경을 보고 실신했어.	5337245
k:광고|advertisement, publicity	n	That's not an {advertisement}.		13579162
k:괜히|vainly, in vain	r	I tried {in vain} to open it.		41858
k:괴롭다|painful, distressed	a	It was the most {painful} thing in my life.		1571125
k:괴롭히다|torment, harass	v	Tom used to {torment} his younger sister.	톰이 동생을 괴롭히곤 했어.	4449112
k:굉장하다|gigantic, huge	a	That football player is {gigantic}.		68626
k:굉장히|hugely	r	The film was {hugely} successful.		11931074
k:교과서|textbook	n	Which of you doesn't have a {textbook}?		13802110
k:교내|in school	n	Children learn to swim {in school} today.		61084
k:교대|rotation, shift	n	Both Tom and Mary work the night {shift}.		7516239
k:교복|school uniform	n	Do you have a {school uniform}?		271257
k:교사|teacher	n	I'm a Japanese language {teacher}.	난 일어 교사다.	1008007
k:교수|professor	n	The {professor} is making a phone call.	교수님이 전화를 하고 계세요.	961997
k:교실|classroom	n	You must speak French in the {classroom}.		6244037
k:교양|refinement	n	You look like a woman of {refinement}.		8321470
k:교육|education	n	{Education} is the key to success.	교육이야말로 성공으로 가는 길이야.	545634
k:교육자|educator	n	Do you like the {educator}?		13907448
k:교장|principal	n	Is this the {principal} of your school?		12207008
k:교재|teaching material	n	Where is your {teaching material}?		5158816
k:교체|replacement, substitution	n	We need to find a {replacement} for him.		8357530
k:교통|transportation, traffic	n	Do you have your own {transportation}?		6071806
k:교통비|fare	n	How much is the bus {fare}?	버스 요금은 얼마입니까?	35222
k:교통사고|traffic accident	n	How did the {traffic accident} come about?		48072
k:교통수단|means of transportation	n	We have no {means of transportation}.		2641587
k:교통편|means of transportation	n	A car is a {means of transportation}.		11880623
k:교환|exchange	n	Could you help me {exchange} some money?		4895545
k:교회|church	n	The old {church} by the lake is very beautiful.	그 호수의 오래된 교회는 정말 아름답다.	239970
k:교훈|lesson	n	That'll teach you a {lesson}.	그건 너한테 교훈을 줄 거야.	8530097
k:구|nine	n	I work from {nine} to six.	오전 9시부터 오후 6시까지 일해요.	12015915
k:구경|sightseeing	n	Australia is a great place for {sightseeing}.	오스트레일리아는 최고의 관광지이다.	11103045
k:구두|shoes	n	I find those {shoes} too expensive.	그 신발 너무 비싼 거 같아.	2786025
k:구매|purchase, buying	n	That book is not available for {purchase}.	그 책은 세일 중이 아니야	6317786
k:구멍|hole, pit	n	Be careful. There's a {hole} in the floor.	조심해. 바닥에 구멍이 있어.	2264729
k:구별|distinction	n	That's an important {distinction} to make.		4976900
k:구석|corner	n	Why don't we put this in the {corner}?		10089738
k:구세대|old generation	n	The {old generation} must make way for the new.		65177
k:구수하다|savory	a	Which do you like better? Sweet or {savory}.		12646546
k:구십|ninety	n	Few people live to be {ninety} years old.		72303
k:구역|zone, district	n	It's morning here in my time {zone}.		1202226
k:구월|September	n	Today is the first of {September}.		9464668
k:구입|purchase, buying	n	What car would you like to {purchase}?		13583909
k:구조|rescue	n	She did what she could to {rescue} him.		8515543
k:구체적|concrete	n	They say they have no {concrete} plans.		7474098
k:구하다|look for, obtain	v	I knew exactly what to {look for}.	난 정확히 뭘 찾아야 할지 알고 있었다.	1853703
k:구하다|save	v	I tried to {save} Tom.	나는 톰을 구하려고 노력했어.	2548411
k:국|guk, soup	n	This {soup} is too salty.	이 국 너무 짜요.	3737577
k:국경일|national holiday	n	Today is a {national holiday}.	오늘은 공휴일이야.	384553
k:국기|national flag	n	Every country has its {national flag}.		37521
k:국물|broth, stock, or soup	n	I'll make some {broth} for you.		5817093
k:국수|noodle	n	You have a {noodle} on your nose.		1743477
k:국외|overseas, abroad	n	I was {overseas} at the time.	그때 나는 해외에 있었어	4875192
k:국적|nationality, citizenship	n	What is his {nationality}?	그의 국적은 무엇입니까?	286323
k:국제|international	n	English has become an {international} language.	영어는 국제적인 언어가 되어 왔다.	26275
k:국제결혼|international marriage	n	She is going to have an {international marriage}.		313636
k:국화|chrysanthemum	n	This is a {chrysanthemum}.		6355598
k:군대|military, troops	n	She used to be in the {military}.		12908851
k:군사|military	n	The {military} police came after Tom.		9839868
k:군인|soldier	n	Have you ever been a {soldier}?	군인이었던 적 있어?	7269162
k:굳다|harden, become solid	v	Don't let life {harden} your heart.		10541752
k:굳이|purposely, bother to	r	I {purposely} didn't do that.		6733194
k:굴|cave	n	This is what I found in the {cave}.	이것은 내가 동굴에서 찾아낸 것이다.	55648
k:굵다|thick	a	It's cold today, so wear {thick} clothes.	오늘 추우니까 두껍게 입고 다녀.	7965238
k:굶다|skip a meal, starve	v	You didn't want me to {starve}, did you?		2025955
k:굽다|bake, roast	v	He doesn't have time to {bake}.		12846209
k:궁금하다|curious	a	I am really {curious}, how do you two know each other?	정말 궁금해서 그러는데, 두 사람 무슨 사이야?	2197933
k:권력|power	n	We have a lot more {power} than we think.		5848103
k:권위|authority	n	Tom doesn't respect {authority}.	톰은 권위를 존중하지 않아.	8658005
k:권유|recommendation	n	That was not a good {recommendation}.		4284644
k:권하다|recommend	v	I {recommend} that you learn French.	프랑스어를 배우는 걸 추천해.	8522936
k:귀가|returning home, homecoming	n	Today, I will be {returning home} soon.		13698683
k:귀걸이|earrings	n	Where did you take your {earrings} off?		1884685
k:귀신|ghost	n	What would you do if you saw a {ghost}?		30579
k:귀중하다|valuable	a	I thought Tom would be {valuable} to you.		1961541
k:귀찮다|bothersome	a	I hate {bothersome} things.		9062315
k:귀하다|noble	a	What a {noble} heart that good man has!		2740421
k:규모|size, scale	n	Do you have this one in a {size} up?		11394121
k:규정|regulation, rule	n	We should do away with this {regulation}.		54679
k:규칙|rule	n	I make it a {rule} to do that every day.		6345041
k:규칙적|regularity	n	The city is laid out with beautiful {regularity}.		44800
k:규칙적|regular	n	He lost his {regular} place in the team.		8819596
k:균형|balance	n	It looked like you lost your {balance}.		9501519
k:귤|tangerine, mandarin orange	n	This is a {tangerine}.		12831854
k:그|that	n	I wouldn't do {that} if I were you.	내가 너라면 그러지 않을 거야.	30835
k:그곳|there	n	He is too young to go {there} alone.	그는 그곳을 혼자서 가기엔 너무 어리다.	280565
k:그나마|nevertheless, still	r	{Nevertheless}, I'm extremely proud.	아무리 그렇다 하더라도 난 매우 자랑스러워.	2056902
k:그날|that day, the day	n	It happened that he was out {that day}.		44606
k:그냥|as it is, as it stands	r	You must learn to see life {as it is}.		270597
k:그녀|she, her	n	{She} has this big room all to herself.	그녀는 이 큰 방을 전부 혼자 사용하고 있다.	310849
k:그늘|shade	n	Why don't we try and find some {shade}?		10172859
k:그대|you (poetic)	n	What is it that {you} want me to do?	내가 뭘 해줬으면 좋겠어?	17835
k:그동안|meantime, meanwhile	n	What are you going to do in the {meantime}?		8344780
k:그때|that time, that moment	n	At {that time}, I was still awake.	그때 나는 여전히 깨어 있었다.	47827
k:그래|okay, sure	n	It's {okay} if you want to.	원한다면 그래도 돼.	4172178
k:그래프|graph	n	I'd like to look at that {graph}.		1936411
k:그러나|but, however	r	{But} the universe is infinite.	그러나 우주는 무한하다.	1635
k:그러면|if so	r	Do you want that? {If so}, I'll buy it for you.		2951798
k:그러므로|therefore, so	r	I think, {therefore} I am.	나는 생각한다. 그러므로 나는 존재한다.	454514
k:그럭저럭|somehow, passably	r	I don't have much money, but I can get along {somehow}.	나는 돈이 별로 없지만, 그럭저럭 지낼 수 있다	64584
k:그런데|by the way, but	r	{By the way}, have you done your homework?	그나저나, 숙제는 다 했니?	38072
k:그럼|if so, in that case	r	{If so}, then there's no problem at all, is there?		536942
k:그럼|of course	r	{Of course} you can take it if you want.		30520
k:그렇다|be so, be like that	a	I wouldn't {be so} sure about that.		42697
k:그렇지|of course, that's right	n	{Of course}, I will go there with you.		30552
k:그렇지만|but, however	r	I looked, {but} I didn't see anything.	봤지만 아무것도 안 보였다.	1059112
k:그룹|group, party	n	Which {group} do you want to join?	너는 어느 그룹에 들어가고 싶어?	69853
k:그릇|bowl, dish	n	There's still food in your {bowl}!		10118301
k:그리|not that, so	r	I'm sorry I kept you waiting {so} long.	너무 오래 기다리게 해서 미안해.	2539440
k:그리고|and	r	One, three, {and} five are odd numbers.	1, 3 그리고 5는 홀수이다.	73502
k:그리다|draw, paint	v	Did you {draw} this yourself?	이거 네가 직접 그렸어?	3093820
k:그림|drawing, painting	n	Do you like {drawing}?	그림 그리는 거 좋아해?	10816640
k:그림자|shadow, silhouette	n	The girl was afraid of her own {shadow}.		46443
k:그립다|miss	a	Both Tom and Mary {miss} you.	톰이랑 메리 둘 다 널 그리워해.	6525111
k:그만|no more	r	I have {no more} time to talk with you.		17584
k:그만두다|stop	v	Would you {stop} doing that?	그것 좀 멈춰 줄래?	3820106
k:그만큼|that much	n	How did you come by {that much} money?		45497
k:그만하다|quit, stop	v	I wonder whether Tom is planning to {quit} his job.	톰이 직장을 그만둘 생각인지 궁금해.	6336886
k:그분|that person (honorific)	n	How did you get to know {that person}?		46036
k:그야말로|certainly, indeed	r	Tom {certainly} thinks so.	톰은 틀림없이 그렇게 생각해.	4502604
k:그저|just, only	r	I'm {just} doing my best.	난 그저 최선을 다하고 있을 뿐이다.	1585218
k:그제야|only after, at last	r	He saw his home-town again {only after} ten years.		73391
k:그중|among the rest, among them	n	{Among them}, which one is her daughter?		12664886
k:그토록|that much	r	I know {that much} myself.		43072
k:극장|theater, cinema	n	He loves going to the {theater}.	그는 극장에 가길 좋아한다.	1312934
k:극히|greatly, extremely	r	Food and water are {extremely} limited.	음식과 물이 극히 제한되어 있어.	8352132
k:근거|basis, grounds	n	Family is the {basis} of everything.		10750086
k:근데|but, by the way	r	It's been nice talking to you, {but} I really must go now.	너와 이야기 하는 것은 정말 좋았는데, 근데 진짜 가봐야 해.	21308
k:근래|recent days, recent years	n	I haven't felt very well in {recent days}.		6029190
k:근로자|worker	n	I am an office {worker}.	회사원입니다.	256575
k:근무|work	n	You used to {work} here, didn't you?	너 한때 여기서 일했었지?	5909965
k:근본적|fundamental	n	You're a {fundamental} part of my life.		11759474
k:근심|worry	n	That's my only {worry}.	그게 내 유일한 걱정거리야.	8511361
k:근육|muscle	n	The heart is a {muscle}.	심장은 근육이야.	868735
k:근처|vicinity, neighborhood	n	We live in the {vicinity} of the school.		1042308
k:글|writing, text	n	Could you help us translate this {text}?	이 글의 번역을 도와주실 수 있나요?	1696795
k:글씨|handwriting	n	Your {handwriting} is very easy to read.	너 글씨체가 진짜 읽기 쉽다.	8052599
k:긁다|scratch	v	I asked him if he would {scratch} my back.		1205637
k:금|gold	n	{Gold} is more valuable than silver.	금이 은보다 더욱 가치가 있다.	6317788
k:금년|this year	n	We haven't had much rain {this year}.		243066
k:금방|moment ago	r	He was here just a {moment ago}.		8549233
k:금액|amount	n	He can come up with any {amount} of money.		288994
k:금요일|Friday	n	I will be free all morning next {Friday}.	내주 금요일 오전 내내 시간이 있습니다.	6963980
k:금융|finance	n	How did you get interested in {finance}?		5851907
k:금하다|prohibit, ban	v	You can't {prohibit} me from doing that.		12432138
k:급증|rapid increase	n	There is a {rapid increase} in world population.		271138
k:급하다|urgent	a	Tell him this is {urgent}.	이거 급하다고 그한테 전해줘.	3907981
k:급히|urgently	r	I have to {urgently} talk with someone.		2751964
k:긍정적|positive	n	Let's look on the {positive} side.	그것의 긍정적인 면을 보자.	2007336
k:긍정적|affirmative	n	I believe the answer is {affirmative}.		12340332
k:기간|period, term	n	He will stay here for a long {period}.		301629
k:기계|machine	n	This {machine} was out of order for a while.	이 기계가 잠시 고장났었다.	59811
k:기관|institution, organ	n	This {institution} came into being after the war.		58043
k:기구|utensil, tool	n	This is a very useful {tool}.	이건 아주 유용한 도구야.	8336644
k:기념일|anniversary	n	A lot of people forget my {anniversary}.		12267752
k:기능|function, role	n	There is a word with that specific {function}.	그러한 기능을 가진 단어가 있어요.	7999657
k:기다|crawl, creep	v	Don't try to walk before you can {crawl}.		1609680
k:기대|expectation	n	I had little {expectation} for him.		1390661
k:기대다|lean, rest	v	Don't {lean} on your friends for help.		324414
k:기둥|pillar, column	n	My daughter is the {pillar} of my life.		12665459
k:기록|record, documentation	n	I think I can beat Tom's {record}.	내가 톰의 기록을 깰 수 있을 것 같다.	6817134
k:기름|oil, fat	n	{Oil} and water do not mix.	기름과 물은 혼합되지 않는다.	2657221
k:기말시험|final exam	n	Tom didn't study for his {final exam}.	톰은 기말 시험 공부를 안했어.	6533341
k:기반|base	n	He didn't come back to the {base} yesterday.		244347
k:기본|basics, prerequisite	n	We do need to get back to the {basics}.		9820039
k:기본적|fundamental	n	Nothing could be more {fundamental}.		5725969
k:기본적|basic, fundamental	n	Air, like food, is a {basic} human need.		18233
k:기부|donation	n	Even a small {donation} would help.		12133087
k:기분|mood, feelings	n	She is in a very good {mood}.	그녀는 기분이 아주 좋다.	1208118
k:기뻐하다|be glad, be happy	v	I think he will {be glad} to see you.		71169
k:기쁨|joy	n	Neither {joy} nor sorrow can last forever.	기쁨도 슬픔도 영원히 계속되지는 않아.	562897
k:기사|driver	n	I'm a taxi {driver}, too.	저도 택시기사입니다.	8069588
k:기사|article	n	I want to write an {article}.	기사를 하나 쓰고 싶다.	1657749
k:기숙사|dormitory	n	All of us live in the same {dormitory}.		9705994
k:기술|technology	n	We don't have the {technology} for that.		11565208
k:기술자|engineer, technician	n	Tom is working as a software {engineer}.	톰은 소프트웨어 기술자로서 일하고 있어.	1495743
k:기억|memory	n	You have a good {memory}.	너는 기억력이 좋아.	69506
k:기억나다|remember, recall	v	We will {remember} this as a great day.	오늘은 우리에게 위대한 날로 기억 될 것 입니다.	13117329
k:기억력|memory	n	A good {memory} is his weapon.	좋은 기억력이 그의 무기이다.	20211
k:기업|company, enterprise	n	Could you tell me about your {company}?		3202532
k:기업가|businessman	n	I know that Tom is a good {businessman}.		7516554
k:기여|contribution	n	I would like to make a {contribution}.		13999932
k:기온|air temperature	n	What's the {air temperature} today?		1768246
k:기운|energy, strength	n	Don't try to talk. Save your {energy}.	말하려 하지마. 차라리 에너지를 아껴.	1860397
k:기울다|incline, tilt	v	Please don't {tilt} your phone.		12473818
k:기울이다|lean, tilt	v	I know Tom is a guy you can {lean} on.		7517920
k:기원|origin	n	I would like to know your {origin}.		5488083
k:기자|reporter, journalist	n	You're still a good {reporter}.		10911370
k:기준|standard, basis	n	You have to learn {standard} English.	너는 표준영어를 배워야 한다.	9588
k:기차|train	n	How do I get to the {train} station?	기차역에 어떻게 갑니까?	1655633
k:기차역|train station	n	I'll go with you to the {train station}.		12283866
k:기차표|train ticket	n	How much is it for the {train ticket}?		8443063
k:기침|cough	n	How long have you had this {cough}?		4016561
k:기타|etc., and so on	n	We can have dogs, cats, birds, {and so on}.		23018
k:기타|guitar	n	They asked Tom to play the {guitar}.	톰보고 기타를 쳐달라고 부탁했어.	2314034
k:기혼|married	n	Your brother got {married}, didn't he?	형제분께서 결혼하셨었죠?	64546
k:기회|chance, opportunity	n	I wanted to give you a {chance}.	네게 기회를 주고 싶었어.	2013974
k:기후|climate	n	Do you think our {climate} has an influence on our character?	기후가 우리 성격에 영향을 준다고 생각하십니까?	20332
k:긴급|emergency	n	Did Tom tell you it was an {emergency}?		3202529
k:긴장|nervousness, tension	n	They tried to hide their {nervousness}.		7443170
k:긴팔|long sleeve	n	I am looking for a cream color {long sleeve} shirt.		436387
k:길|road, street	n	Can you tell where this {road} goes?	이 길이 어디로 가는지 알려 줄래?	3201912
k:길가|roadside	n	We had lunch at a {roadside} restaurant.		21767
k:길거리|road, street	n	What is your favourite {street} food?	당신이 가장 좋아하는 길거리 음식은 뭔가요?	7801420
k:길이|length, distance	n	Day and night are the same {length} today.		9930364
k:김치|kimchi	n	A Korean person ought to eat {kimchi}.	한국 사람이라면 김치를 먹어야지.	11489738
k:깊다|deep	a	How {deep} do you think the water is?	이 물이 얼마나 깊다고 생각해?	680649
k:깊이|depth	n	It's easy to tell the {depth} of a well.		10977207
k:깊이|deeply, deep	n	Please take a {deep} breath.	숨울 깊이 들이마십시오.	1208128
k:까다롭다|complex, intricate	a	Tom's explanation was too {complex}.	톰은 너무 복잡하게 설명해.	680553
k:까닭|reason, cause	n	I've already told you the {reason}.	이미 왜 그랬는지 얘기해드렸잖아요.	11874945
k:까만색|black	n	She has a small {black} dog.	그녀는 조그만 검은 개를 기른다.	315007
k:까맣다|pitch-dark	a	It was {pitch-dark} outside tonight.		2808197
k:깔다|lay out, spread	v	Books were {spread} all around the room.		9928343
k:깜깜하다|very dark, pitch-dark	a	The room is {very dark}.		2628676
k:깨끗하다|clean	a	You must keep your hands {clean}.	손을 깨끗히 해야 한다.	265917
k:깨다|wake up	v	{Wake up}, Tom. I've got to talk to you.		3181972
k:깨닫다|realize, perceive	v	I didn't {realize} Tom didn't like Mary.		6269100
k:깨물다|bite	v	Come here. I'm not going to {bite} you.		10038004
k:깨어나다|wake up	v	Why do I always {wake up} at this time?		3227475
k:깨우다|wake up	v	I didn't want to {wake up} the children.		6223535
k:깨지다|be broken, be smashed	v	Rules are meant to {be broken}.		982668
k:꺼내다|take out, carry out	v	How many books can I {take out} at one time?		27474
k:껌|chewing gum	n	Every time I see Mary, she's {chewing gum}.		6419737
k:껍질|skin, peel	n	Use kitchen scissors to remove the {skin} from the chicken.	부엌가위를 써서 닭고기에서 껍질을 제거합시다.	830710
k:껴안다|hug, embrace	v	I'm so happy! I want to {hug} the entire world!	너무 행복해! 온 세상을 안고 싶을 정도야!	8465403
k:꼬리|tail	n	This kind of cat doesn't have a {tail}.		1256516
k:꼭|firmly, tightly	r	I {firmly} believe that your time will come.		252868
k:꼭대기|top, peak	n	Please put this book on the very {top}.		940587
k:꼼꼼하다|meticulous, elaborate	a	He is very {meticulous} in his work.		4317575
k:꼼짝|budge, stir	r	For some reason, the door wouldn't {budge}.		11050699
k:꼽다|count	v	Can you {count} to ten in Chinese?	중국어로 십까지 셀 수 있습니까?	277506
k:꽂다|put, stick in	v	Where should I {put} these?	이거 어디에 두면 돼?	8340085
k:꽃꽂이|flower arrangement	n	Don't you like the {flower arrangement}?		5832838
k:꽃다발|bouquet, bunch of flowers	n	Who did you get this {bouquet} from?		9550352
k:꽃무늬|floral pattern	n	The bed is covered in a {floral pattern}.		11879742
k:꽃병|vase	n	The teacher is standing with a {vase}.	선생님이 꽃병을 들고 서 있어요.	12146766
k:꽃집|flower shop	n	Mary works at a {flower shop}.	메리는 꽃집에서 일해.	8105184
k:꽉|firmly, strongly	r	She is {firmly} against my plan.		12231607
k:꽤|quite, fairly	r	I read your book. It's {quite} interesting.	당신 책을 읽어봤었어요. 꽤 흥미롭더라구요.	7999578
k:꾸다|dream (a dream)	v	I used to {dream} about becoming a model.	나는 모델을 꿈꾸곤 했다.	953677
k:꾸다|borrow	v	Could I {borrow} your car tomorrow?	내가 내일 네 자동차를 빌릴 수 있을까?	8366695
k:꾸미다|decorate, adorn	v	Have you already started to {decorate}?		3825412
k:꾸준하다|steady, constant	a	Drive at a {steady} speed.	일정한 속도로 운전해.	5464871
k:꾸준히|steadily, persistently	r	The school grew {steadily} over the years.		10913528
k:꾸중|scolding, admonition	n	Why are you always {scolding} me?		12366985
k:꿀|honey	n	I've been told {honey} is good for you.		7860636
k:꿈|dream	n	I had a very bad {dream} last night.	난 어젯밤 아주 나쁜 꿈을 꿨어.	2966871
k:끄다|put out, extinguish	v	I wasn't the one who {put out} the fire.		6344933
k:끄덕이다|nod, bow	v	When you say yes, do you {nod} your head?		9405121
k:끈|string, rope	n	He bound the clothes together with a {string}.	그는 옷을 끈으로 묶었다.	890402
k:끊다|cut	v	My internet connection was {cut} off.	인터넷 연결이 끊겼다.	326868
k:끊임없다|incessant, unceasing	a	I can't stand the {incessant} traffic in my city.		11581877
k:끊임없이|incessantly, unceasingly	r	It rained {incessantly} all week long last week.		8877897
k:끌어안다|hug, embrace	v	We all need a {hug} from time to time.		9999120
k:끓다|boil	v	Bring the water to a {boil}.	끓일 물을 가져다 줘.	240224
k:끓이다|boil	v	{Boil} the water before you drink it.		9833034
k:끝|end, final	n	All good things come to an {end}.	모든 일에는 끝이 있다.	1589578
k:끝나다|end, finish	v	This is never going to {end}.	이건 절대 끝나지 않을거야.	1287
k:끝내다|complete, finish	v	I just want to {finish} this today.	난 이걸 오늘 끝내고 싶을 뿐이다.	2374038
k:끝없다|endless, infinite	a	Are you ready for {endless} fun?		10112770
k:끝없이|endlessly, infinitely	r	They cannot do that {endlessly}.		8793444
k:끼|meal	n	Have a good {meal}!	맛있게 드세요!	3954047
k:끼어들다|cut in	v	Don't {cut in} while others are talking.		269882
k:끼치다|get goose bumps	v	I {get goose bumps} when I see a horror movie.		33132
k:나가다|go out, leave	v	Tom is allowed to stay. The rest of you have to {leave}.	톰은 남아 있어도 돼. 너희 나머지는 나가야 해.	8367176
k:나누다|divide, split	v	I thought you were going to {divide} up work.		8564949
k:나뉘다|be divided, be split	v	All books may {be divided} into two classes.		273709
k:나란히|side by side	r	They happened to walk {side by side}.		305898
k:나르다|carry, transport	v	You {carry} too much stuff in your purse.	핸드백 속에 너무 많은 것을 넣었군.	2570867
k:나머지|the rest	n	You do your part and I'll do {the rest}.		16190
k:나무라다|scold, rebuke	v	You're not going to {scold} me, right?		13211577
k:나뭇가지|branch, bough	n	The boy tried to saw off the dead {branch}.		46358
k:나비|butterfly	n	This species of {butterfly} has already gone extinct.	이 나비종은 이미 멸종됐다.	2656878
k:나빠지다|get worse	v	Let's go before things {get worse}.		2007323
k:나아가다|move forward	v	It's a new year. Let's {move forward}.		5742481
k:나아지다|improve, enhance	v	You'll only {improve} if you practice.	연습을 해야만 발전할 수 있어.	7241068
k:나오다|come out, get out	v	He was seen to {come out} of the house.		290587
k:나이|age	n	She married him at the {age} of 20.	그녀는 20세의 나이에 그와 결혼했다.	310122
k:나이프|penknife	n	Have you seen my {penknife}?		11294213
k:나중|next time, later	n	I must speak to you {later} about Tom.	나중에 톰에 대해 말해줄 것이 있다.	11104798
k:나타나다|appear, come into sight	v	Tom failed to {appear}.	톰은 나타나지 않았다.	8382189
k:나흘|four days	n	I have been home alone for {four days}.		3260188
k:낚시|fishing	n	I think Tom went {fishing} with Mary.	톰은 메리랑 낚시하러 갔었던 것 같아.	6357098
k:난로|heater, stove	n	I got cold, so I turned on the {heater}.		1190303
k:난리|chaos, uproar	n	Never before had they seen such {chaos}.		12773931
k:난방|heating	n	The {heating} system broke down.	난방이 고장났다.	6295620
k:난처하다|awkward, embarrassing	a	It's only {awkward} if you make it so.		6855517
k:날|day	n	Looks like another nice {day}.	또 다른 좋은 날 같다.	243001
k:날다|fly	v	I wish I could {fly}.	내가 날 수 있다면 좋을 텐데.	10137227
k:날리다|fly, blow away	v	Let the bird {fly} away.	새가 날아가도록 풀어주자.	278223
k:날씬하다|slender, svelte	a	I am less {slender} than my sister is.		257953
k:날아가다|fly, fly away	v	Some kinds of birds can't {fly}.	새 중에는 날지 못하는 종도 있다.	67233
k:날아오다|fly	v	A bird can {fly}.	새는 날 수 있다.	812362
k:날짜|date	n	What is the {date} today?	오늘이 며칠이지?	332138
k:날카롭다|sharp, pointed	a	One must keep the saw {sharp} every day.		13752692
k:낡다|old, worn	v	His wife asked him to throw that {old} hat away.	그의 아내는 그에게 그 낡은 모자를 버리라고 부탁했다.	1821570
k:남|others, another person	n	I like helping {others}.	나는 남을 돕는 것을 좋아한다.	3943963
k:남|male, man	n	How was the {man} you met yesterday?	어제 선 본 남자는 어땠어?	10272887
k:남|south	n	Brazil is the biggest country in {South} America.	브라질은 남미에서 제일 큰 나라야.	2721827
k:남녀|man and woman	n	Who were the {man and woman} you were talking with?		11633262
k:남다|remain, be left	v	How long will you {remain} in Australia?		7191423
k:남미|South America	n	They were needed in {South America}.		802356
k:남부|southern part	n	He lives in the {southern part} of the city.		297165
k:남성|male	n	I got a call from a {male} friend yesterday.		12463493
k:남자|man, male	n	Who's the {man} at the other side of the table?	테이블 반대편에 있는 남자는 누구인가요?	7826845
k:남쪽|south, southern area	n	Our school is in the {south} of the city.		262572
k:남편|husband	n	I have to tell my {husband}.	남편한테 말해야 해요.	5832723
k:낫다|recover, get well	v	There's little hope Tom will {recover}.		7222513
k:낫다|better	v	Sleep is {better} than medicine.	잠이 약보다 낫다.	270957
k:낭비|waste	n	I don't want to {waste} time on this problem.	이런 일에 시간을 낭비하고 싶지 않다.	3954005
k:낮다|low	a	Tom sold Mary's necklace for a very {low} price.	튬은 메리의 목걸이를 매우 낮은 가격에 팔았다.	3936421
k:낮잠|nap, napping	n	I am going to have a {nap}.	저는 낮잠을 자겠습니다.	2216920
k:낮추다|shorten, reduce	v	Can you {reduce} the price a bit?	좀 깎을 수 없어요?	13183365
k:낳다|give birth, deliver	v	She's supposed to {give birth} this month.		6035832
k:내과|internal medicine	n	Tom is an {internal medicine} doctor.		11610553
k:내내|throughout	r	{Throughout} our visit, we walked a lot.		11559743
k:내년|next year	n	I'm going to Australia {next year}.	나는 내년에 호주에 간다.	2712940
k:내다|pay, submit	v	Of course you have to {pay}. What did you think?	당연히 돈을 내야한다. 어떻게 생각했니?	1515551
k:내달|next month	n	They decided to get married the {next month}.	그들은 다음달에 결혼하기로 결정했다.	3953968
k:내려가다|go down, step down	v	You don't want to {go down} this road.		2018888
k:내려오다|step down	v	Tom said he doesn't plan to {step down}.		6224701
k:내밀다|protrude, stick out	v	{Stick out} your tongue.	혀를 내밀어 보세요.	460265
k:내보내다|send out	v	Please don't forget to {send out} the letters.		497960
k:내부|inside, interior	n	Let's see if we can get {inside}.	우리가 안으로 들어갈 수 있는지 보자.	3096268
k:내성적|introverted	n	I think Tom and Mary are {introverted}.		6517046
k:내세우다|put forward	v	The manager {put forward} a new proposal.		246291
k:내주다|give, offer	v	Could you {give} me your phone number?	전화번호 좀 줄래요?	3657389
k:낼모레|day after tomorrow	n	Come and see me the {day after tomorrow}.		323018
k:냄비|sauce pan	n	I boil water in a {sauce pan}.		1710424
k:냄새|smell, scent	n	The terrible {smell} grew worse.	지독한 냄새가 더 심해지고 있다.	9120536
k:냉방|air-conditioning	n	The {air-conditioning} in the library is too strong.		270697
k:냉수|cold water	n	A little {cold water} never hurt anyone.		7367168
k:냉장고|refrigerator, fridge	n	How many eggs are in the {refrigerator}?	냉장고에 계란 얼마나 있어?	8161384
k:너그럽다|generous, charitable	a	I know that Tom is a very {generous} man.	나는 톰이 매우 관대한 사람이라는 것을 안다.	7515858
k:너무|too	r	I'm {too} old to wear something like that.	난 저런 옷을 입기엔 너무 늙었어.	5851742
k:너무나|too, excessively	r	I hope we don't have to wait for {too} long.	많이 안 기다려도 되면 좋겠다	67663
k:너희|you all	n	I'll tell {you all} I know about it.		48354
k:넉넉하다|enough, sufficient	a	The problem is that we don't have {enough} time.	문제는 우리는 시간이 충분하지 않다는 것이다.	2662775
k:널리|widely, extensively	r	This book has become {widely} read in our country.		56982
k:넓다|broad	a	There is a {broad} street near my house.		250501
k:넓이|width	n	What's the {width} of this road?		503848
k:넓히다|broaden, widen	v	She suggested reading more books to {broaden} the mind.		11377590
k:넘겨주다|give over, entrust	v	I won't {entrust} Tom with anything again.		11068798
k:넘다|exceed, go beyond	v	Be careful not to {exceed} the speed limit.		9821222
k:넘어서다|go beyond	v	Don't {go beyond} the speed limit.		271252
k:넘어오다|come over	v	Do you want to {come over} to my house?		2753432
k:넘어지다|fall down, trip over	v	Did something {fall down} around there?		12033244
k:넘치다|overflow, brim	v	This river is going to {overflow}.		58116
k:넣다|put, insert	v	I'd {put} the eggs in the refrigerator if I were you.	나라면 달걀을 냉장고에 넣었을텐데.	6339964
k:네티즌|netizen	n	Tom is a true {netizen}.		7896601
k:넥타이|necktie	n	Could you show me that {necktie}?		35824
k:넷|four	n	One, two, three, {four}, five.	하나, 둘, 셋, 넷, 다섯.	12993387
k:넷째|fourth	n	April is the {fourth} month of the year.	4월은 일 년의 네 번째 달이다.	72588
k:노동자|worker, working people	n	I'm an office {worker}.	회사원입니다.	6873236
k:노란색|yellow	n	His shirt was gray and his tie was {yellow}.	그의 셔츠는 회색이었고, 넥타이는 노란색이었어.	285352
k:노랑|yellow	n	Tom is wearing a {yellow} shirt.	톰은 노란 셔츠를 입고 있어.	8351443
k:노랗다|yellow	a	The leaves are {yellow}.	잎들이 노랗다.	5927330
k:노래|song, music	n	I wanted Tom to sing my favorite {song}.	난 톰이 내가 좋아하는 노래를 불러줬으면 했어.	8416726
k:노력|effort, endeavor	n	It was worth all the {effort}.	열심히 한 보람이 있습니다.	11844628
k:노선|route, line	n	Which {route} will you take to go home?		13967121
k:노선도|route map, line map	n	Can I get a {route map}, please?		326323
k:노인|old person, the aged	n	The {old person} was living there by himself.		3208140
k:노트|notebook	n	This is a {notebook} and that is a book.		14015160
k:노트북|laptop, notebook computer	n	Where did you last leave your {laptop}?		10714794
k:녹다|melt, thaw	v	The snow began to {melt}.	눈이 녹기 시작했어.	7964399
k:녹색|green	n	The mountain is {green}.	산이 파랗습니다.	963699
k:녹음|recording	n	I think that {recording} is important.		752192
k:녹음기|recorder	n	This video {recorder} doesn't work right.		60607
k:녹이다|melt, thaw	v	Let's {melt} cheese on the potatoes.	감자에 치즈를 녹이자.	6763690
k:녹차|green tea	n	Tell her that I only drink {green tea}.		9942901
k:논리|logic, reasoning	n	Where is the {logic} in that?	거기에 논리가 어디 있지?	1010103
k:논리적|logical	n	It would be very {logical} to do that.		6249463
k:논의|discussion	n	I don't want to have this {discussion}.		5725560
k:논쟁|debate, argument	n	I used to {debate} the problem with her.		255891
k:놀라다|be surprised	v	Should he see you, he would {be surprised}.		322580
k:놀랍다|amazing	a	I think what Tom is doing is {amazing}.	나는 탐이 하고 있는 일이놀랍다고 생각한다.	2408519
k:놀리다|make fun of, tease	v	You had every right to {make fun of} us.		3727666
k:놀이|play, entertainment	n	Don't let children {play} in the road.	아이들이 도로에서 놀게 두지 마세요.	966053
k:놀이공원|amusement park	n	I like going to the {amusement park}.		6790232
k:놀이터|playground	n	Did you see the new school {playground}?		11886165
k:농구|basketball	n	Do you know anything about {basketball}?		9966018
k:농담|joke	n	I've heard this {joke} already.	이 농담은 이미 들어봤어.	6033233
k:농민|farmer	n	I want to be a {farmer} like my father.		8397783
k:농부|farmer	n	You're still a {farmer}, aren't you?		6347521
k:농사|farming	n	I don't know anything about {farming}.		10685315
k:농사일|farm work	n	But I enjoyed {farm work}.		39288
k:농업|agriculture, farming	n	Algeria needs more water for {agriculture}.		9476378
k:높다|high, lofty	a	That mountain is about three thousand meters {high}.	저 산은 높이가 약 3천 미터다.	68365
k:높아지다|get higher	v	As global warming increases, sea levels {get higher} and higher.		758813
k:높이|height	n	They are now the same {height}.	그들은 이제 키가 같다.	13870828
k:높임말|honorific	n	I think {honorific} language is the hardest part of Japanese.		9286874
k:놓다|put, place	v	Tom {put} the presents under the Christmas tree.	톰이 크리스마스 트리 아래에 선물을 놓았어.	6569010
k:놓이다|be placed	v	This medicine must not {be placed} within the reach of children.		56599
k:놓치다|miss, drop	v	I really don't want to {miss} that.	나는 정말로 그것을 놓치고 싶지 않다.	2015197
k:뇌|brain	n	After that English exam, my {brain} is fried.	영어 시험을 봤더니 내 뇌가 굳었어.	720520
k:누나|elder sister	n	At last, my {elder sister} got married.		776026
k:누님|elder sister	n	She is my {elder sister}.		314333
k:누르다|press, push	v	Never {press} this button.	절대 이 버튼을 누르지 마.	60501
k:눈길|glance	n	At first {glance} this is not a bad idea.		558433
k:눈뜨다|wake	v	She asked me to {wake} her at six.	그 사람은 나한테 일곱 시에 깨워달라고 부탁했어.	314120
k:눈병|eye disease	n	I'm suffering from an {eye disease}.		13087443
k:눈부시다|dazzling, glaring	a	He has {dazzling} white teeth.		9019956
k:눈사람|snowman	n	The following morning, the {snowman} was completely melted.	다음 날, 눈사람은 완전히 녹아버렸어.	3340568
k:눈싸움|snowball fight	n	Why don't we have a {snowball fight}?		9990246
k:눈썹|eyebrow	n	He raised an {eyebrow} in surprise.		12768588
k:눕다|lie down, lay oneself down	v	I think I'm going to {lie down} right now.		13900934
k:뉴스|news	n	I heard it on the {news} today.	오늘 그 소식을 뉴스로 들었다.	2360739
k:느긋하다|comfortable, relaxed	a	I wasn't {comfortable} with the situation.	난 이 상황에 익숙하지 않아.	8529608
k:느끼다|feel	v	I {feel} very guilty.	나는 큰 죄책감을 느끼고 있어.	3824304
k:느끼하다|oily, greasy	a	I thought that the food was too {greasy}.		7172345
k:늘|always	r	She knows. She {always} knows.	그녀는 안다. 늘 안다.	1693726
k:늘다|increase	v	What was the reason for the {increase}?		10900053
k:늘리다|extend, enlarge	v	Can I {extend} my stay for one more day?		13482238
k:늘어나다|increase, swell	v	The number of cars is on the {increase}.		265515
k:늘어서다|line up	v	She told the children to {line up}.		8555016
k:늘이다|lengthen	v	Can you {lengthen} it?		12026788
k:능력|ability, capability	n	I think Tom has the {ability} to do that.		6242021
k:늦겨울|late winter	n	A {late winter} means a late spring.		12125127
k:늦다|be late	v	Hurry up, or you'll {be late} for school.	서둘러, 학교 늦겠다.	19662
k:늦다|late, later	v	We must not be {late} to school again.	우리는 또다시 학교에 늦어서는 안 된다.	11104543
k:늦봄|late spring	n	It is {late spring} in Algeria.		8780715
k:늦어지다|be late	v	I was afraid I might {be late}.	내가 혹시 늦을까봐 걱정했었어.	277413
k:늦여름|late summer	n	This happened in the {late summer} of 2004.		11235802
k:늦잠|oversleeping	n	I'm known for {oversleeping}.		5502542
k:늦추다|delay, postpone	v	You never told us why there was a {delay}.		3203820
k:다가가다|move closer	v	Can you {move closer} to me?		9853899
k:다니다|attend, commute	v	I will be happy to {attend} your party.		70870
k:다듬다|trim, polish	v	Do you want a {trim}?		323538
k:다루다|handle, deal with	v	I can {handle} this, no problem.	내가 처리할 수 있어, 문제 없어.	2301230
k:다르다|different, other	a	My watch is {different} than yours.	내 시계는 당신의 것과 다르다.	3954006
k:다른|different, other	n	Fyodor was on a {different} path.	표도르는 다른 길을 가고 있었어.	11821753
k:다리|leg	n	One {leg} is not enough for running.	다리 하나만으로는 뛰기 어렵다.	6464487
k:다리|bridge	n	The boy fell from the {bridge}.	그 소년은 다리에서 추락했다.	46362
k:다림질|ironing, pressing	n	Tell her that I am {ironing} my clothes.		1741598
k:다만|merely	r	You shouldn't do it {merely} to please me.		6622239
k:다방|coffee shop, coffeehouse	n	We had a good time at the {coffee shop}.		10269264
k:다섯|five	n	He can speak {five} languages.	그 사람은 다섯 개 국어를 할 줄 알아.	460267
k:다섯째|fifth	n	I live on the {fifth} floor.	나는 5층에 산다.	1183660
k:다소|more or less	n	How long does it last, {more or less}?		3460368
k:다소|somewhat	n	It looks {somewhat} like a fish, but it isn't.		8327952
k:다수|majority	n	A {majority} of the people here can do that.		6241114
k:다시|again	r	I thought Tom would never see you {again}.	난 톰이 너를 다시는 절대 안 볼 거라고 생각했는데.	1961548
k:다운로드|downloading	n	Why are you {downloading} this music?		1777227
k:다음|next, following	n	There isn't going to be a {next} time.	다음은 없어.	3722918
k:다음날|next day	n	He said he would see me the {next day}.		324978
k:다이어트|diet	n	I think Tom should go on a {diet}.	톰은 다이어트를 해야할 것 같아.	3330585
k:다정|affection, warmth	n	When I need {affection}, I come to you.		11482590
k:다짐|pledge, resolve	n	I give my {pledge} that I will quit smoking.		40665
k:다투다|argue, fight	v	Is it true you had a {fight} with Tom?	톰이랑 싸웠다는 게 사실이야?	8186048
k:다행|fortunate	n	It's very {fortunate} that Tom was here.		6435721
k:다행스럽다|lucky	a	I'm not as {lucky} as you.	난 너만큼 운이 좋지 않아.	1624818
k:다행히|luckily, with luck	r	{Luckily}, Tom doesn't know what I know.		12869791
k:닦다|wipe, scrub	v	Could you please {wipe} off the table?		4664211
k:단계|phase, step	n	I think that that whole {phase} is over.		7110955
k:단기|short period	n	I will stay here for a {short period}.		267711
k:단독|independent	n	I've always been an {independent} person.	난 전부터 항상 독립적인 사람이야.	8532653
k:단맛|sweetness, sweet taste	n	Her voice is full of {sweetness}.		12665816
k:단발머리|bobbed-hair, short hair	n	You look better with {short hair}.		3752291
k:단속|crackdown	n	The police began a {crackdown} on illegal parking.		238255
k:단순|simplicity	n	I like the {simplicity} of her dress.		327637
k:단순히|simply	r	Yesterday, I {simply} couldn't go to work.	나는 어제 단지 출근할 수 없었어.	2960853
k:단어|word	n	Please read this {word} again.	이 단어를 다시 읽으세요.	13146474
k:단위|unit	n	Are there many women in your work {unit}?		2767820
k:단점|weakness, shortcoming	n	Because of my {weakness}, I hurt you.		12018691
k:단정하다|conclude, decide	v	Let us know what you {decide}.	네가 결정한 걸 알려줘 봐.	2891688
k:단정하다|neat, tidy	v	I didn't think Tom would be so {neat}.		6660713
k:단지|housing complex	n	Tom lives in the same {housing complex} as Mary.		5909924
k:단지|just	n	I {just} can't get used to this.	나는 단지 이것에 익숙해질 수는 없다.	2361069
k:단체|group, society	n	Let's get a {group} photo.	단체 사진을 찍읍시다.	5178446
k:단추|button	n	Why doesn't this {button} do anything?		10156514
k:달|moon	n	A full {moon} can be seen tonight.	오늘밤엔 보름달을 볼 수 있어.	243395
k:달라지다|become different	v	You have {become different}.		13141461
k:달러|dollar	n	Can you give me a {dollar} to help me out?		8387933
k:달려가다|run, dash	v	Do you {run} every day?	달리기를 매일 하시나요?	68918
k:달려오다|run, dash	v	{Run} as fast as you can.	뛰어라, 네가 할 수 있는 만큼 빨리.	39510
k:달력|calendar	n	I've put your birthday on my {calendar}.		6812260
k:달리|unlike	r	I can do that for her, {unlike} you.		1046149
k:달빛|moonlight	n	I saw her there in the {moonlight}.		2755297
k:달성|achievement, attainment	n	Is this a big {achievement} or something?		11778216
k:달아나다|escape, run away	v	You should {escape} from here if you can.		3825925
k:달콤하다|sweet	a	My tea is too {sweet}.	내 차는 너무 달다.	1987392
k:닭|hen	n	She looked at her beautiful {hen}.		12669014
k:닭고기|chicken	n	This is the best {chicken} I've ever had.		8054588
k:닮다|resemble	v	I think that you {resemble} your mother.		8334335
k:닳다|wear out	v	My children {wear out} their shoes quickly.		250990
k:담|wall	n	Look at the picture on the {wall}.	벽에 걸려있는 그림을 좀 봐.	63575
k:담당|in charge	n	Mr White is {in charge} of our class.		33083
k:담당자|person in charge	n	She's the {person in charge}, isn't she?		8529466
k:담배|tobacco, cigarette	n	Tom smoked a {cigarette}.	톰은 담배를 피웠다.	8583004
k:담요|blanket	n	She got a {blanket} and put it over him.		8520585
k:담임|homeroom teacher	n	After all, I am a {homeroom teacher}.		13045783
k:답|answer, response	n	I think that that's hard to {answer}.	이건 대답하기 어려울 것 같아.	8264470
k:답답하다|stifling, suffocating	a	It's absolutely {stifling} today!		13896043
k:답변|answer, reply	n	There are some important questions that science cannot {answer}.	과학이 답변할 수 없는 몇 가지 중요한 질문들이 있어.	681988
k:답장|reply, answer	n	He didn't {reply} to my letter.	그는 내 편지에 답장을 하지 않았다.	297892
k:닷새|five days	n	Give me {five days}.	저에게 닷새의 시간을 주십시오.	72493
k:당근|carrot	n	Is {carrot} good for you?		10848765
k:당기다|pull	v	You have to {pull} that door to open it.		27143
k:당당하다|confident	a	I'm feeling really {confident} now.	난 지금 자신감에 넘치고 있어.	4904966
k:당분간|for the present	n	This will do us {for the present}.		54138
k:당신|you	n	It's because {you} don't want to be alone.	왜냐하면 당신은 혼자가 되고 싶지 않기 때문이에요.	1301
k:당연하다|natural, justifiable	a	He is always {natural} with other people.		289166
k:당연히|naturally, fairly	r	{Naturally}, that is why we are here.		9686321
k:당일|that day	n	He was to have started {that day}.		291210
k:당장|right now	n	I really can't talk {right now}.	지금 당장은 대화할 시간이 없네.	2390796
k:당첨|winning (a prize)	n	We have little chance of {winning}.	우리는 우승의 기회를 조금이나마 가지고 있다.	267371
k:당하다|suffer, undergo	v	I don't want to {suffer}.	나는 고통받고 싶지 않아.	2915023
k:당황|confusion, panic	n	This is where the {confusion} came from.		10366263
k:닿다|reach, touch	v	If you {touch} that wire, you'll get a shock.	그 전선에 닿으면 감전돼.	67896
k:대가|price, payment	n	Someone has to pay the {price}.	누군가는 값을 치러야 한다.	2996727
k:대강|outline, summary	n	He gave me an {outline} of the affair.		297619
k:대강|roughly	n	Well that's {roughly} what I thought.		10727078
k:대개|generally, usually	n	Tom {generally} takes the bus to work.	톰은 보통 버스를 타고 일하러 간다.	1094015
k:대규모|large-scale	n	{Large-scale} road construction began.		275659
k:대기|atmosphere	n	The moon doesn't have an {atmosphere}.	달에는 공기가 없어.	1578739
k:대기|waiting	n	Are you {waiting} for me to do something?	톰의 한쪽 눈 밑에 멍이 들었습니다.	11850600
k:대낮|bright day, broad daylight	n	I don't go there even in {broad daylight}.		12924915
k:대다|touch, put against	v	Don't {touch} the flowers.	꽃에 손대지 마세요.	23766
k:대다수|majority	n	The {majority} is not always right.		8410488
k:대단하다|great, amazing	a	You've been a {great} help to our family.	너는 우리 가족에게 정말 큰 도움이 되고 있어.	1140002
k:대단히|very much, greatly	r	Thank you {very much}!	대단히 감사합니다!	1564
k:대답|answer, reply	n	Why don't you {answer} me at all?	왜 너는 아무 대답을 안해?	3953958
k:대도시|big city, metropolis	n	I've never lived in a {big city} before.		13245929
k:대략|roughly, approximately	n	Algeria is still {roughly} the same.		10768899
k:대량|large amount, large volume	n	How did you get such a {large amount} of money?		673775
k:대로|main road	n	How far off the {main road} do you live?		12119390
k:대리|substitute	n	There's no {substitute} for hard work.		1370004
k:대립|opposition, confrontation	n	We ran up against a lot of {opposition}.		2784290
k:대문|gate	n	She was afraid of the dog at the {gate}.		317218
k:대부분|most, bulk	n	{Most} people don't care about things like that.	대부분의 사람들은 그런 일에 신경쓰지 않는다.	11099218
k:대부분|mostly, largely	n	They {mostly} talked about their trip.		7474540
k:대비|comparison, contrast	n	There really is no {comparison}.		4665272
k:대비|preparation	n	We all made {preparation} for the meeting.		248335
k:대사|ambassador	n	He was {ambassador} to the United Nations.	그는 유엔 대사 였습니다.	803178
k:대사관|embassy	n	Where is the American {embassy}?	미국 대사관이 어디입니까?	1759446
k:대상자|candidate, recipient	n	She said that she isn't a {candidate}.		7394429
k:대신|substitute	n	I want Tom to {substitute} for me.		11168307
k:대여섯|five or six	n	Give me {five or six} of them.		12546013
k:대조|comparison	n	I don't like this {comparison}.		1326884
k:대중|the public, masses	n	{The public} is the best judge.		27344
k:대중가요|pop song	n	Who wrote that {pop song}?		6894738
k:대중교통|public transportation	n	How often do you use {public transportation}?		14071996
k:대책|measure, action	n	It's now time to take {action}.	이제 행동할 시간입니다.	9009282
k:대청소|big cleanup	n	Today, we're doing a {big cleanup}.		3494869
k:대체|substitution, replacement	n	Can we make a {substitution}?		3315518
k:대체로|roughly	r	We both arrived {roughly} at the same time.		8894153
k:대충|roughly, cursorily	r	I'm {roughly} the same age as Tom is.		6222728
k:대표적|representative, typical	n	He is in a sense a {representative} of his company.		288903
k:대학|university, college	n	My brother studies at a {university} in Tokyo.	내 형은 도쿄에서 대학에 다닌다.	13559124
k:대학교|university, college	n	Where do you want to go to {university}?		12579430
k:대학생|college student	n	I know that Tom is a {college student}.		7517187
k:대학원|graduate school	n	I'm planning to go to {graduate school}.		259332
k:대화|dialogue, conversation	n	There's no {dialogue} between me and my father.		11523476
k:댁|one's family	n	One needs to protect {one's family}.		10070491
k:댁|you	n	I won't ask {you} anything else today.	오늘은 더 이상 물어보지 않겠어요.	1397
k:댐|dam	n	There is a lot of water behind the {dam}.		10625386
k:더|more	r	I want to know {more} about you, Tom.	당신에 대해서 더 알고 싶네요, 톰.	2780277
k:더구나|moreover	r	{Moreover}, how much did you pay for that?		11790107
k:더럽다|dirty	a	Tom's room is {dirty}.	톰의 방은 더러워.	2548043
k:더욱|more, further	r	I love you {more} than you love me.	네가 나를 사랑하는 것 보다 내가 너를 더 사랑해.	17829
k:더욱더|all the more, even more	r	I felt {all the more} sad to hear that.		254846
k:더위|heat	n	Tom said that he didn't think the {heat} bothered Mary.	톰은 더위가 메리를 괴롭힌다고 생각하지 않았다고 말했다.	6650092
k:더하다|add, increase	v	Please {add} a full stop at the end of your sentence.	문장 끝에 마침표를 찍어주세요.	1673027
k:덕|virtue	n	It is a {virtue} never to tell a lie.		238522
k:덕분|thanks to	n	I just want to say {thanks to} you all.		2019146
k:덕택|thanks to	n	{Thanks to} them, I will have no problem.		3272476
k:던지다|throw	v	Do you think I should {throw} this away?		4846758
k:덜|less	r	Tom will be here in {less} than an hour.	톰은 한시간 안에 여기로 올 것 같아.	3171095
k:덜다|reduce, lessen	v	If you {reduce} the price, I'll buy it.		11038773
k:덧붙이다|add	v	Please {add} a period at the end of your sentence.	문장 끝에 마침표를 찍어주세요.	4028117
k:덮이다|be covered	v	The hill used to {be covered} in snow.		851094
k:데리다|bring with	v	How much money did you {bring with} you?		2912619
k:데우다|heat up	v	{Heat up} a little milk for breakfast.		7781959
k:데이트|date	n	Would you like to go on a {date} with me?	저랑 데이트하실래요?	8629197
k:도구|tool, implement	n	Do you know what this {tool} is used for?		8009394
k:도난|theft	n	Taking something without paying for it is {theft}.	무언가를 값을 지불하지 않고 가져가는 것은 절도다.	13994539
k:도대체|on earth	r	What {on earth} are you doing in my room?		27512
k:도둑|thief	n	The {thief} ran away.	그 도둑은 달아났다.	36818
k:도로|road	r	Be careful! There's a cow in the {road}!	조심하십시오. 길 위에 소가 있습니다.	1584214
k:도리어|instead, on the contrary	r	It should have been me {instead} of you.		10364410
k:도마|cutting board	n	Where did you put the {cutting board}?		12050664
k:도망|escape	n	I think Tom is going to try to {escape}.		8415800
k:도망가다|run away	v	They don't have to {run away} from love.		12891658
k:도망치다|run away	v	They didn't have to {run away} from love.		12891657
k:도서|book	n	Please do not write in this library {book}.	도서관 책에 낙서를 하지 마십시오.	963650
k:도시|city	n	I don't like living in the {city}.	저는 도시에서 사는 거 안 좋아해요.	6664002
k:도심|downtown	n	How do you get {downtown} from here?	여기에서 시내까지 어떻게 가요?	2638831
k:도와주다|help, assist	v	I'm trying to {help} you keep your job.	나는 니가 일을 계속하게 도와주고 싶어.	3721348
k:도움|help	n	We can do this without Tom's {help}.	우리는 톰의 도움없이 이것을 할 수 있다.	2953573
k:도입|introduction	n	What did I write in the {introduction}?		1798656
k:도자기|pottery	n	Tom doesn't know much about {pottery}.		1094451
k:도전|challenge	n	This is our biggest {challenge}.	이것은 우리에게 가장 큰 도전이다.	11489700
k:도중|in the middle	n	A truck was standing {in the middle} of the road.		36949
k:도착|arrival	n	We have to get ready for Tom's {arrival}.		10074949
k:독감|flu, influenza	n	There's a lot of {flu} going around now.		241594
k:독서|reading	n	{Reading} is one of my hobbies.	독서는 제 취미 중 하나입니다.	8692863
k:독일|Germany	n	In {Germany}, three million people work at night like Tom.	독일에서는 삼백만 명의 사람들이 톰처럼 밤에 일해.	8850267
k:독일어|German	n	Can someone translate this letter into {German}?	이 편지 독일어로 번역해줄 수 있는 사람 있어?	8866714
k:독자|reader	n	The book is sure to find its {reader}.		14034969
k:독특하다|unique	a	When I saw him, I knew he was {unique}.		14138349
k:독하다|strong, harsh	a	The coffee is too {strong}.	커피가 너무 진해요.	7668040
k:돌|stone	n	I thought your heart was made of {stone}.		4473538
k:돌다|go round, rotate	v	Money makes the world {go round}.		531203
k:돌리다|turn, spin	v	Please {turn} to the right.	오른쪽으로 돌아주세요.	6354980
k:돌멩이|stone, pebble	n	He is a person with a heart of {stone}.		8963779
k:돌보다|take care of	v	I {take care of} my grandfather.	나는 할아버지를 돌보고 있어.	65097
k:돌아다니다|wander, stroll	v	I like to {wander} around doing nothing.		13889109
k:돌아보다|look back	v	They like to {look back} on old times.		305240
k:돌아오다|come back, return	v	I promise to {come back} early.	일찍 돌아오겠다고 약속할게.	3890530
k:동|east	n	There is a rainbow in the {east}.	동쪽에는 무지개가 있습니다.	12373684
k:동그라미|circle	n	The students are sitting in a {circle}.		2282398
k:동기|motive	n	What was Tom's {motive} for doing that?		6343128
k:동네|neighborhood	n	I don't really like this {neighborhood}.		6805851
k:동료|coworker, colleague	n	She is my friend, my {coworker}.		13967042
k:동물|animal	n	I have a friend whose father is an {animal} doctor.	아버지가 수의사인 친구가 있다.	249750
k:동물원|zoo	n	Is there a {zoo} in Boston?	보스턴에 동물원이 있습니까?	1451597
k:동부|eastern part	n	In the {eastern part}, the situation is a bit different.		12730258
k:동생|younger sibling	n	Older children tend to be less jealous than their {younger sibling}.		6151000
k:동서남북|all directions	n	He looked in {all directions}, but didn't see anyone.		777952
k:동시|same time	n	I got here about the {same time} as Tom.		3394452
k:동안|while	n	Take care of my flowers {while} I'm away.	내가 없는 동안 꽃들을 돌봐줘.	9454532
k:동양|Orient	n	Is the {Orient} too foreign for you?	동양은 너에게 있어서 너무 이질적이니?	1972685
k:동영상|video	n	Who wants to watch a {video}?	누가 동영상 보고 싶어?	2012757
k:동요|children's song	n	This is a {children's song}.		11232946
k:동의|agreement, consent	n	We don't want to come to an {agreement}.		12676329
k:동일|same, identical	n	I had the {same} thing happen to me last month.	지난달에 이와 똑같은 일이 일어났는데.	2331743
k:동작|motion, movement	n	I got in the car and set it in {motion}.		10675932
k:동전|coin	n	This is a silver {coin}.	이것은 은으로 만든 동전이다.	2584315
k:동쪽|east	n	The train station is {east} of the hotel.		9029488
k:동창|alumnus, classmate	n	I'm an {alumnus} of this university.		10864309
k:동창회|school reunion	n	So, how was your high {school reunion}?		8353263
k:동포|compatriot	n	He is a {compatriot}.		10351269
k:동호회|club	n	He joined the {club} last year.	그는 작년에 클럽에 가입했다.	296922
k:동화|fairy tale	n	Don't believe that. It's all a {fairy tale}.		2265825
k:돼지고기|pork	n	I should have cooked the {pork} longer.	돼지고기를 더 구웠어야 했는데.	6868673
k:되게|very, really	r	It is a {very} difficult job for us.	우리에게 몹시 힘든 일이에요.	42353
k:되다|become	v	I want to {become} a doctor.	나는 의사가 되고 싶다.	3777832
k:되도록|if possible	r	I want a single room {if possible}.	되도록 일인실이면 좋겠어.	3022558
k:되돌아가다|go back, return	v	I don't want you to {go back} to Boston.		2033707
k:되돌아오다|come back, return	v	Wait here until I {come back}.	제가 올 때까지 기다려 주세요.	247109
k:되살아나다|revive, come to life again	v	They wanted to {revive} the business.		12892054
k:되풀이|repetition	n	{Repetition} is the father of learning.		1123916
k:두|two	n	The {two} men were like fire and water.	그 두 남자들은 마치 불과 물 같다.	5985384
k:두껍다|thick	a	The ice is {thick} enough to walk on.	얼음이 걸어도 될만큼 두꺼워.	46242
k:두께|thickness	n	What is the {thickness} of that novel?		11450757
k:두다|put, place	v	Where did you {put} my suitcase?	내 (여행용) 가방 어디에 두었니?	3820467
k:두려움|fear	n	I don't want to live my life in {fear}.		2019137
k:두렵다|fearful, scared	a	I didn't think Tom would be {scared}.	톰이 겁먹을 것이라고는 생각 못했어.	6246353
k:두르다|put something around, wear	v	Mom, I don't want to {wear} this.	엄마, 난 이걸 입고 싶지 않아.	2654468
k:두리번거리다|look around	v	I want you to take a good {look around}.		2025906
k:두부|tofu	n	Do you like {tofu}?	두부 좋아해?	2807659
k:두세|a couple of	n	Let me think it over for {a couple of} days.		50431
k:두어|a couple of	n	Let's have a talk over {a couple of} drinks.		40094
k:두통|headache	n	He had a {headache}.	그는 두통이 있다.	1133262
k:둘|two	n	What happened between the {two}?	둘이 어떻게 된건데?	7342184
k:둘러보다|look around, browse	v	I think I'll {look around} a little more.		31269
k:둘러싸다|surround	v	Should we {surround} Mary?		10831688
k:둘러싸이다|be surrounded	v	He likes to {be surrounded} by youth.		299148
k:둘째|second	n	No, this is my {second} time.	아니오, 두 번쨉니다.	3000724
k:둥지|nest	n	Children all leave the {nest} one day.	언젠가 아이들은 다 둥지를 떠난다.	406978
k:뒤늦다|belated	a	I wonder if she'll accept a {belated} birthday present.		695185
k:뒤떨어지다|fall behind, lag behind	v	I don't want to {fall behind} my class.		3727525
k:뒤지다|fall behind, lag behind	v	Come with me, don't {fall behind}!		13339233
k:뒷골목|back street, back alley	n	There's a cat in the {back alley}.		1444513
k:뒷문|back door	n	I came in through the {back door}.		6257642
k:드디어|at last, finally	r	{At last}, she was able to contact her old friend.	드디어 그녀는 오랜 친구와 연락을 할 수 있었다.	39847
k:드라마|drama	n	She was married to a {drama} teacher.		8405425
k:드라이어|hair drier	n	Can I borrow your {hair drier}?		34049
k:드러나다|be exposed, come into view	v	I don't want this secret to {be exposed}.		867886
k:드러내다|expose	v	Don't {expose} him to the rain!		1318004
k:드레스|dress	n	My wife is wearing a blue {dress}.	내 아내는 파란 드레스를 입고 있어.	1194209
k:드리다|give, offer	v	You don't need to {give} me a call.	나한테 전화 할 필요 없어.	3633916
k:드물다|infrequent, uncommon	a	There's nothing {uncommon} about this.		5725600
k:든든하다|reassuring	a	That's very {reassuring} to me.		12223716
k:듣기|listening	n	I'm {listening} to music, and you?	나는 음악듣고 있어. 넌?	2610738
k:들다|come in, get in	v	Might I {come in}?	내가 들어와도 될까?	281903
k:들려오다|be heard	v	Her voice could {be heard} well.		519012
k:들려주다|tell, let hear	v	My grandmother used to {tell} me pleasant fairy tales.	할머니는 구수한 옛날 얘기를 들려주시곤 했다.	2833958
k:들르다|drop by	v	If I have time, I'll {drop by} your house.		13807455
k:들리다|be heard, be audible	v	No sound was to {be heard}.		35995
k:들어가다|enter, go into	v	I saw a man {enter} the room.	나는 방 안으로 들어가는 어떤 남자를 보았다.	276809
k:들어오다|come in, get in	v	Can I {come in}?	들어가도 됩니까?	427920
k:들여다보다|look in	v	Just {look in} the mirror.	거울 속을 들여다보아라.	40022
k:들키다|be found	v	The watch was not to {be found} anywhere.		326614
k:등기|registered mail	n	I want to send this by {registered mail}.		1397606
k:등록|registration	n	Today is the last day of {registration}.		8999739
k:등록금|tuition	n	My college {tuition} is too expensive.		620108
k:등산|hike, mountain climbing	n	Would you like to go on a {hike} with me?		11698667
k:등산복|hiking clothes	n	Ivan bought some {hiking clothes}.		11832725
k:등장|appearance, entrance	n	His sudden {appearance} surprised us all.	걔가 갑자기 와서 우리는 다 놀랐어	284074
k:디자이너|designer	n	She wants to be a {designer}.		311636
k:디자인|design	n	He's studying French and web {design}.	그는 프랑스어와 웹디자인을 공부하고 있다.	961600
k:디지털|digital	n	Before, I didn't use to read {digital} books.		9073348
k:따님|daughter	n	My {daughter} is only three years old.	내 딸은 3살일 뿐이야.	8366699
k:따뜻하다|warm	a	The water is {warm}.	물이 따뜻하다.	1984000
k:따라가다|follow, go after	v	You need to {follow} me.	당신은 나를 따라올 필요가 있다.	958973
k:따라다니다|follow, shadow	v	I'll {follow} you wherever you go.	네가 어딜 가든 따라갈 것이다.	255217
k:따라오다|follow	v	I'll {follow} your advice.	네 조언을 따를게.	2645499
k:따로|separately	r	They are married but live {separately}.		9033975
k:따로따로|individually, separately	r	Tom spoke with each of us {individually}.		9939177
k:따르다|follow	v	I can't {follow} you all over the world.		10699837
k:딱|exactly, just	r	A good idea occurred to me {just} then.	좋은 생각이 딱 내 머릿속에 떠올랐다.	325836
k:딴|different, other	n	My ideas are {different} from yours.	제 생각은 당신과 다릅니다.	250875
k:딸|daughter	n	My {daughter} is still quite young.	내 딸은 아직 꽤 어려.	8366698
k:땀|sweat	n	I don't usually {sweat} like this.		2323278
k:땅|ground, land	n	If I were you, I wouldn't sell your {land}.	내가 너라면 난 네 땅을 안 팔텐데.	8525170
k:땅콩|peanut	n	I made myself a {peanut} butter sandwich.		5915313
k:때|time	n	There is no {time} like the present.	지금처럼 좋은 때는 없다.	239553
k:때|dirt	n	The children were playing in the {dirt}.		245773
k:때때로|occasionally	r	{Occasionally} one must forget about work.		10217174
k:떠나가다|leave, depart	v	I think you shouldn't {leave} early.	내 생각엔 너 일찍 안 가는 게 좋을 것 같아.	6347962
k:떠나다|leave, depart	v	He did not want her to {leave}.	그는 그녀가 떠나길 원치 않았다.	1883067
k:떠나오다|leave	v	She arrived when we were about to {leave}.	그녀는 우리가 막 떠났을 때 도착했다.	1346559
k:떠들다|clamor, make a noise	v	You had better not {make a noise} here.		61970
k:떠오르다|rise, come up	v	I watched the sun {rise} over the city.	해가 도시 위로 떠오는 것을 지켜봤다.	4567906
k:떠올리다|recall, recollect	v	I can't {recall} a good way to get there.		4311029
k:떨리다|tremble	v	He began to {tremble} during the movie.		26469
k:떼|group, aggregation	n	I work better alone than in a {group}.	나는 다같이 일하는 것보다 혼자 일하는 편이 더 좋아.	7925093
k:떼다|take off, detach	v	{Take off} your shoes.	신발을 벗어라.	18096
k:또|once more	r	Try it {once more}.	다시 한번 해봐.	433593
k:또는|or	r	I don't know if I should go {or} not.	내가 가야할지 말아야할지 모르겠다.	2361243
k:또다시|over again	r	Would you like to do that {over again}?		6345317
k:또한|also, as well	r	And yet, the contrary is always true {as well}.	그러나, 그 반대도 또한 항상 진실이다.	1637
k:똑같다|exactly the same	a	We got here at {exactly the same} time.		3377090
k:똑똑하다|smart, clever	a	I wish I were as {smart} as you are.	나도 당신처럼 똑똑해지고 싶습니다.	321760
k:똑똑히|definitely, explicitly	r	I {definitely} won't do that again.	난 정말이지 그것을 또 하고 싶지 않다.	569845
k:똑바로|straight, upright	r	I used to go {straight} home after work.		5189196
k:뚜껑|lid	n	Always put the {lid} down when you're done.		11886711
k:뚜렷하다|clear	a	It is {clear} that he is a great artist.	그가 재능있는 예술가인 것은 확실하다.	283357
k:뚫다|dig, pierce	v	Do you have anything to {dig} with?		10773427
k:뚱뚱하다|fat, chubby	a	I don't want to get {fat}.	살 찌고 싶지 않아.	8769865
k:뛰다|run, jump	v	Tom didn't {jump} into the water.	톰은 물 속으로 뛰어 들진 않았어.	7735137
k:뛰어가다|run, go running	v	Tom can {run} as fast as Mary.	톰은 매리와 같은 속도로 빠르게 달릴 수 있다.	1029523
k:뛰어나다|remarkable, outstanding	a	There is nothing {remarkable} about them.		10176390
k:뛰어넘다|jump over, vault over	v	I was about to {jump over} the wall.		9794254
k:뛰어놀다|run and play	v	The girls {run and play}.		4300479
k:뛰어다니다|jump about, run about	v	Please don't {run about} the room.		319556
k:뛰어들다|jump into	v	I don't want to {jump into} the cold water.		6242035
k:뜨겁다|hot	a	The eggs are still {hot}.	달걀이 아직 뜨겁다.	1586519
k:뜨다|float, buoy	v	The material is light enough to {float} in water.	이 물질은 물에 뜰 정도로 가벼워.	5724137
k:뜨다|open	v	She struggled to keep her eyes {open}.	그녀는 눈을 뜨고 있으려고 애썼어.	7391182
k:뜰|yard	n	You can't let the dog out of the {yard}.		1954548
k:뜻|meaning	n	I don't get the {meaning} of all of this.		1142865
k:뜻밖|unexpected	n	I know that it's a little {unexpected}.		8297979
k:뜻밖에|unexpectedly	r	Such things always happen {unexpectedly}.		10766964
k:띠|belt	n	Could you help me find my {belt}?		11882349
k:라디오|radio	n	I cannot hear the {radio}, please turn it up.	라디오 소리가 안 들려요. 볼륨을 높여주세요.	13302907
k:라면|ramen, instant noodles	n	Should we go have {ramen} together again?		479681
k:러시아|Russia	n	I am from {Russia}.	러시아에서 왔습니다.	436345
k:레몬|lemon	n	There was some taste of {lemon} in the cake.	그 케이크는 레몬 맛이 조금 난다.	50516
k:레스토랑|restaurant	n	I'll see you at the {restaurant}.	레스토랑에서 보자.	3212851
k:렌즈|lens	n	I still haven't found my contact {lens}.		2406658
k:렌터카|rental car	n	Where can I get a {rental car}?		4467987
k:로그인|log in	n	If I had time, I could {log in}.		11811242
k:로봇|robot	n	A {robot} can do more work than a man can.		29324
k:리듬|rhythm	n	There's no music without {rhythm}.		5371788
k:리모컨|remote control	n	Give the {remote control} back to me.		10558938
k:리본|ribbon	n	My sister bought me a red {ribbon}.		5532336
k:마구|recklessly, carelessly	r	John was driving {recklessly}.		13818657
k:마늘|garlic	n	There's no such thing as too much {garlic}.		9289002
k:마당|garden, yard	n	The deer was standing in the {yard} when lightning struck.	번개가 쳤을 때 사슴은 마당에 서 있었어요.	12579833
k:마땅하다|proper, suitable	a	This movie is {suitable} for children.	이 영화는 아동용이다.	49537
k:마라톤|marathon	n	I almost ran the {marathon} last year.		3726271
k:마련|preparation	n	How much time do you need for the {preparation}?		8117730
k:마루|wooden floor	n	Tom slept on the {wooden floor}.		9258046
k:마르다|dry up	v	Tom is waiting for the floor to {dry up}.		8098933
k:마사지|massage	n	Do you want me to give you a {massage}?		6319389
k:마우스|mouse	n	If it wasn't a {mouse}, what was it?		2849782
k:마을|village	n	No one knew why he left the {village}.	그가 왜 마을을 떠나는지 아는 사람이 없었다.	11910272
k:마음가짐|mindset	n	They need to change their {mindset}.		1600908
k:마음대로|at will	r	He was able to do everything {at will}.		294249
k:마이크|microphone	n	She took the {microphone} away from him.		8514539
k:마주|face-to-face	r	I wanted to talk with you {face-to-face}.		10129086
k:마주치다|run into, encounter	v	I hope that I don't {run into} Tom again.		10321036
k:마지막|last	n	When was the {last} time you saw that cat?	저 고양이를 마지막으로 봤을 때가 언제야?	4369164
k:마찰|friction	n	There's always been some {friction} between Tom and Mary.		5674747
k:마치|as if	r	I remember it {as if} it were yesterday.		694157
k:마치다|complete, finish	v	We can't {complete} this work in a day.		6873409
k:마침|just in time	r	I was {just in time} for the last train.		63072
k:마침내|finally, after all	r	Tom {finally} got a job.	톰은 마침내 일자리를 구했다.	1025758
k:마흔|forty	n	There are {forty} students in our class.	우리 반 학생은 마흔 명이다.	506898
k:막|just	r	I {just} had breakfast with Tom.	나는 톰과 이제 막 아침을 먹었다.	2362228
k:막내|the youngest, last-born	n	Mike is {the youngest} in his family.		32903
k:막대기|stick, rod	n	My grandfather cannot walk without a walking {stick}.	우리 할아버지는 지팡이 없이는 걸을 수 없다.	1595391
k:막상|in reality	r	John is brave in appearance, but is {in reality} a coward.		52619
k:막연하다|hazy	a	Our plans right now are {hazy}.		10908901
k:막차|last bus, last train	n	He was in time for the {last bus}.		296735
k:막히다|be blocked, be closed	v	The store might {be closed} already.	그 가게는 이미 문을 닫았을 지도 모른다.	44890
k:만|ten thousand	n	Nine thousand nine hundred and ninety-nine plus one is {ten thousand}.	구천구백구십구 더하기 일은 만이다.	6200425
k:만남|meeting	n	I don't know if we're {meeting} tomorrow or not.	내일 만날지 안 만날지 잘 모르겠어요.	8828079
k:만약|supposing, if	n	{If} that happened, what would you do?	만약 그 일이 일어나면 너는 뭘 할꺼니?	1438046
k:만원|full house	n	The conference had a {full house}.		842601
k:만일|supposing, in case	n	{Supposing} you could travel, where would you go first?		3646438
k:만점|perfect score, full marks	n	I almost got a {perfect score}.		31301
k:만족|satisfaction	n	Customer {satisfaction} is our number one priority.	우리는 고객의 만족을 위해서 최선을 다한다.	553035
k:만족스럽다|satisfied	a	He is {satisfied} with the job.	그는 일자리에 만족하고 있다.	7999726
k:만화|comics	n	I don't think Tom has time to read {comics}.		7111430
k:많다|plentiful, many	a	I don't read as {many} books as I used to.	난 예전만큼 책을 많이 읽지 않아.	2966920
k:많이|much, in large numbers	r	Yesterday I ate too {much} and now I feel sick.	어제 너무 많이 먹어서 이제 난 병이 나요.	1023554
k:말|speech, words	n	You took the {words} right out of my mouth.	바로 그게 내가 하고 싶은 말이었다.	17442
k:말|horse	n	The {horse} stopped and refused to move.	말은 멈추고 나서 움직이는 걸 거부했어.	961169
k:말기|end	n	We're moving to Boston at the {end} of this month.	우리는 이달 말에 보스턴으로 이사를 합니다.	3148264
k:말끔히|cleanly	r	I resolved to break up with her {cleanly}.		253378
k:말다|stop, quit	v	I will {stop} Tom.	난 톰을 말릴거야.	2262000
k:말다툼|argument	n	I got into an {argument} with Tom today.		11759241
k:말레이시아|Malaysia	n	When are you going back to {Malaysia}?		11071708
k:말리다|stop, keep	v	It's really hard to {stop}.	멈추는 건 너무 어려워.	5744817
k:말리다|dry, make dry	v	Why don't you want me to {dry} it?		2757605
k:말씀|words	n	Tom has learned a few {words} in French.	톰은 프랑스어를 몇 마디 배웠어.	8412793
k:말없이|silently, in silence	r	They went out of the room very {silently}.		307471
k:말투|manner of speaking	n	Your {manner of speaking} gave you away.		6178895
k:말하기|speaking	n	Who's the person who was just {speaking} to you?	너한테 막 말 걸던 사람 누구야?	8533222
k:맛|taste	n	I like the {taste} of watermelon.	나는 수박맛이 좋다.	712124
k:맛없다|ill-tasting, unsavory	a	It was {unsavory}, to say the least.		6574160
k:망가지다|be broken, be destroyed	v	The lock must {be broken}.		478354
k:망설이다|hesitate	v	Don't {hesitate} if you need something.		6900668
k:망치다|ruin, spoil	v	I didn't want to {ruin} the day for you.		2025837
k:망하다|be ruined, be destroyed	v	He will {be ruined} for life.		293070
k:맞다|be correct	v	My first impression of him proved to {be correct}.		251587
k:맞은편|other side	n	Please take me over to the {other side}.		28926
k:맞이하다|receive, accept	v	Did you {receive} the message I sent you yesterday?	제가 어제 보낸 문자 메시지를 받으셨나요?	1415908
k:맞추다|piece together, assemble	v	I'm trying to {piece together} what happened.		11764693
k:맞춤법|spelling	n	Make sure you get the {spelling} right.		11894581
k:맡기다|assign, entrust	v	I have to {assign} more men to that work.		33521
k:맡다|undertake, take care of	v	We'll {take care of} that.	우리가 그것을 맡겠다. (처리하겠다.)	3312042
k:맡다|smell, sniff	v	I can {smell} Mary's perfume. She must have been here earlier.	나는 메리의 향수 냄새를 맡을 수 있다. 그녀는 좀 전에 여기에 있었음에 틀림없다.	2301338
k:매년|annual	n	It's time to make out our {annual} report.		2763394
k:매년|year by year, annually	n	The number of students grows {year by year}.		12130727
k:매달|monthly	n	How much is your {monthly} gas bill?		322354
k:매달|every month	n	They go to watch a play once {every month}.	그들은 매월 한 번씩 연극을 보러 간다.	1256185
k:매력|attraction	n	Do you feel any {attraction} for this book?		57079
k:매번|every time	n	{Every time} I read this novel, I find it very interesting.	나는 이 소설을 읽을 때마다, 매번 이 소설에 흥미를 느낀다.	58474
k:매우|very, very much	r	It is said that he was {very} rich.	그는 매우 돈이 많다고 한다.	293510
k:매일|everyday	n	Tell me about your {everyday} life.		2833969
k:매일|every day	n	I study English half an hour {every day}.	나는 영어를 매일 30분씩 공부한다.	261834
k:매장|store	n	Buy eggs at the {store} on your way home.	돌아올 때 슈퍼마켓에서 계란 사 와.	7148569
k:매점|snack bar, shop	n	The children had ice cream at the {shop}.	아이들은 가게에서 아이스크림을 먹었어요.	10643736
k:매주|weekly	n	Tom bought a {weekly} magazine at the station.	톰은 역에서 주간지를 샀다.	37182
k:매주|every week	n	You do that {every week}, don't you?		6252505
k:매진|sold out	n	If it's {sold out}, just forget about it.		7156583
k:매표소|ticket office	n	No. You have to buy it at the {ticket office}.		66785
k:맨발|barefoot	n	I didn't think Tom would be {barefoot}.		6663968
k:머리|head	n	You have to wear a helmet to protect your {head}.	머리 보호를 위해서 헬멧을 써야 한다.	280161
k:머리칼|hair	n	What color is Tom's {hair}?	톰 머리는 어떤 색깔이야?	2420416
k:머뭇거리다|hesitate	v	Don't {hesitate} to call if you need me.		2731590
k:먹고살다|make a living	v	Can you really {make a living} doing this?		6243820
k:먹이다|make someone eat, feed	v	When should I {feed} the dog?	언제 개한테 먹이를 줘야 해?	5222440
k:먹히다|be eaten, be swallowed	v	Onions can {be eaten} raw or cooked.		954225
k:먼저|first, ahead	n	Tom was the {first} one to leave.	톰이 제일 먼저 떠났다.	5916604
k:먼저|earlier, first	n	It's okay to take a bath {first}.	먼저 목욕해도 돼.	8850386
k:먼지|dust	n	The desk is covered with {dust}.	그 책상에는 먼지가 많이 쌓여 있다.	20533
k:멀리|far	r	The chair is {far} away from the door.	의자는 문에서 멀리 떨어져있다.	3691713
k:멀미|motion sickness	n	Mark got {motion sickness} on the ride.		11542931
k:멀어지다|recede, become distant	v	My memory of her has begun to {recede}.		314307
k:멈추다|stop	v	Tom didn't {stop} to help.	톰은 도움을 멈추지 않았다.	10039777
k:멋|style, charm	n	It's never going to go out of {style}.		9622162
k:멋있다|nice, stylish	a	It is a {nice} view from here.	여기서 보는 경치가 멋있다.	62117
k:멋지다|fine, nice	a	Everything seems to be just {fine}.	모든 것이 좋게 보였다.	4910936
k:멍|bruise, black and blue	n	I don't remember how I got this {bruise}.		12936320
k:멎다|stop, cease	v	Tom is sure to try and {stop} me.	톰은 분명 날 막으려고 할 거야.	3722763
k:메뉴|menu	n	Do you have a {menu} in English?	영어 메뉴 있습니까?	3550079
k:메뉴판|menu	n	Please let me take a look at the {menu}.		31783
k:메달|medal	n	His brave actions are worthy of a {medal}.	그의 용감한 행동은 메달을 받을 만한 가치가 있다.	1583568
k:메모|memo	n	Please read this {memo}, it's very important.		11018380
k:메모지|memo pad	n	Lend me a {memo pad} or something.		412912
k:메시지|message	n	I left you a {message}.	메시지를 남겼어요.	1887530
k:메일|e-mail, electronic mail	n	She was going to {e-mail} my teacher.		7035419
k:멜로디|melody	n	I like the {melody} a lot. Please go on.		11839071
k:며느리|daughter-in-law	n	I really like my {daughter-in-law}.		7985453
k:며칠|how many days	n	{How many days} do you plan to stay?	며칠 동안 있을 예정이에요?	454498
k:면담|interview, one-on-one talk	n	I will come to the {interview} on time.		10678968
k:면도|shave	n	Are you going to {shave} before we leave?		13495929
k:면적|area	n	She said that she knew the {area} well.		7392904
k:면접|face-to-face meeting	n	Every Monday, I have a {face-to-face meeting} with my manager.		4690097
k:면하다|avoid, evade	v	Tom wants to {avoid} everything.	톰은 모든 걸 회피하고 싶어해.	680312
k:면허|license	n	To drive a car, you need a {license}.	차를 운전하기 위해서는 면허가 필요하다.	388289
k:면허증|license, certificate	n	May I see your {license}?	당신의 라이센스를 봐도 되겠습니까?	323499
k:명단|list of names	n	I have a long {list of names}.		7796647
k:명예|honor, glory	n	It would be an {honor} to work with you.		6115892
k:명절|national holiday	n	Next Monday is a {national holiday}.		8345123
k:명함|business card	n	Give him my {business card}, please.		9004213
k:명확하다|clear, obvious	a	Translate into the foreign language using {clear} and appropriate words.	명확하고 적절한 표현을 사용하여 해당 외국어로 번역하시오.	7338045
k:몇|how many, a few	n	About {how many} hours does it take by car?	차로 몇 시간이나 걸려요?	961715
k:몇몇|some, several	n	{Several} people in our office can speak French.	우리 회사의 몇몇 사람들은 프랑스어를 할 줄 안다.	8282170
k:모|so-and-so	n	Mr. {So-and-so} called today.		24936
k:모기|mosquito	n	I got bit by a {mosquito}.	모기가 날 물었다.	11165297
k:모니터|monitor, screen	n	The {monitor} is going to sleep again.		11504027
k:모델|model	n	I know I haven't lived the {model} life.		3722301
k:모두|all	n	I want to talk to {all} of them.	나는 그들 모두와 이야기하고 싶다.	2013955
k:모두|all of	n	{All of} you have to read it.	너가 모두는 이것을 읽어야 해요.	267168
k:모든|every	n	There is a solution to {every} problem.	그 모든 문제의 해답이 있다.	5985233
k:모래|sand	n	The {sand} on the beach was white.	해변의 모래가 흰색이었다.	318495
k:모레|day after tomorrow	n	Do you have time the {day after tomorrow}?		71871
k:모르다|not know	v	They may {not know} anything about this.		305621
k:모범|model, example	n	Could you give me an {example}?	예를 들어 주시겠습니까?	2543247
k:모시다|serve, attend	v	How may I {serve} you?	어떻게 도와드릴까요?	1582010
k:모여들다|gather, flock	v	We need to {gather} everyone together.		12205644
k:모으다|gather, collect	v	How many people will {gather} here?		13967169
k:모이다|be gathered, be collected	v	The post has to {be collected}.		462874
k:모임|meeting, gathering	n	Tom is in a {meeting} right now.	톰은 지금 모임에 참석 중이다.	3444722
k:모자|mother and son	n	The {mother and son} traveled.		9145810
k:모자|hat	n	She lost her {hat}, but found it immediately.	그녀는 자기 모자를 잃어버렸지만, 바로 찾아냈다.	6698167
k:모자라다|lack, be short	v	{Lack} of sleep is bad for the body.	수면 부족은 몸에 나빠.	393271
k:모집|recruitment, collection	n	All in all, it's a good {collection}.		11710053
k:모험|adventure	n	She told him all about her {adventure}.		1750132
k:목걸이|necklace	n	I wanted to buy a {necklace} for Mary.		8040677
k:목구멍|throat	n	My {throat} is a little dry.	목이 조금 마릅니다.	5296521
k:목도리|scarf	n	I'm the one who gave Tom that {scarf}.		3733698
k:목록|list	n	I'm on the {list}.	나는 명단에 있다.	1891097
k:목마르다|thirsty	a	They said that they were very {thirsty}.		7439147
k:목소리|voice	n	She has a very good {voice}.	그녀는 목소리가 아주 좋다.	1037301
k:목숨|life	n	Tom saved my {life}.	톰이 내 목숨을 구했다.	2984465
k:목요일|Thursday	n	{Thursday} night is free beer night.	목요일 밤엔 맥주가 공짜야.	323663
k:목욕|bath	n	I've just got into the {bath}.	목욕을 막 시작한 참이야.	13442693
k:목욕탕|bathhouse	n	The fire started in the {bathhouse}.		23800
k:목적지|destination	n	This isn't our final {destination}.	이게 우리의 최종 목표가 아니야.	5726188
k:목표|target, goal	n	That's my {goal} today.	그게 내 오늘의 목표야.	8511292
k:몰다|drive	v	I didn't think Tom knew how to {drive}.	난 톰이 운전하는 법을 안다는 걸 몰랐어.	6244422
k:몰래|secretly, in secret	r	He has been {secretly} in love with her.		1493273
k:몸|body	n	My whole {body} hurts.	온 몸이 쑤신다.	7923942
k:몸무게|weight	n	I want to know how I can lose {weight}.	나는 살빼는 방법을 알고 싶다.	6248126
k:몸속|inside the body	n	The spirit {inside the body} is more important than the body.		10904872
k:몸짓|gesture	n	He tried to speak by word or {gesture}.		296111
k:몸통|body	n	I would like to have a {body} like that.		13214502
k:못|nail	n	The {nail} tore his jacket.	못이 그의 자켓을 찢었다.	278607
k:못나다|ugly, bad-looking	v	I don't think Tom and Mary are {ugly}.		6518138
k:못되다|nasty, naughty	a	She said some {nasty} things about him.		8520320
k:못생기다|ugly-looking, homely	v	Tom is a very {homely} person.		10651678
k:못지않다|no less than, as good as	a	{No less than} 1,000 people came to the party.		73495
k:못하다|be incapable, fail to	v	If you {fail to} plan, you plan to fail.		4282329
k:못하다|worse than, not as good as	v	The situation is {worse than} we believed.	상황은 우리가 생각했던 것보다 나쁘다.	2426
k:몽골|Mongolia	n	How long will you stay in {Mongolia}?		9757504
k:묘사|description, portrayal	n	That's not in my job {description}.		12210286
k:무|radish	n	How do I make a salad with just one {radish}?		10640755
k:무게|weight	n	I must have lost some {weight}.	난 살이 좀 빠졌나 봐.	6874012
k:무관심|indifference, disinterest	n	It is a matter of {indifference} to him.		42176
k:무관하다|irrelevant, unrelated	a	What you just said is {irrelevant}.		8057335
k:무너지다|collapse	v	The whole thing is about to {collapse}.		10320564
k:무늬|pattern	n	She thought that she saw a {pattern}.		7395511
k:무대|stage	n	Would you lend me your guitar to use tonight on {stage}?	오늘밤 무대에서 쓸 기타좀 빌려줄래?	8366696
k:무더위|scorching heat	n	How long until we can escape this {scorching heat}?		6219097
k:무덥다|sultry, sweltering	a	There is often {sultry} weather in summer.		7935436
k:무려|as many as, whopping	r	{As many as} ten people saw the accident.		73411
k:무료|free, no charge	n	It can be {free}.	무료로 그것을 얻을 수 있다.	5099639
k:무릎|knee	n	She hurt her {knee} when she fell down.		7388618
k:무리|too much	n	I ate {too much} food yesterday.	어제는 너무 많이 먹었어.	244618
k:무사히|safely	r	Make sure Tom and Mary get home {safely}.		6514759
k:무서워하다|be afraid, be scared	v	Don't {be afraid} to try new things.		269230
k:무슨|what	n	{What} language do they speak in your country?	네 나라에서는 무슨 언어로 말해?	460335
k:무시|disregard, neglect	n	You often {disregard} what I tell you.		13053821
k:무역|trade, commerce	n	They could make no money without {trade}.		802413
k:무조건|unconditional	n	Do you believe in {unconditional} love?		12777391
k:무조건|unconditionally	n	A dog will always love you {unconditionally}.		8138439
k:무지개|rainbow	n	Did you see the {rainbow} this morning?		3738029
k:무책임|irresponsibility	n	He lost his job through his {irresponsibility}.		1902442
k:무척|very, extremely	r	When I got home, I was {very} hungry.	집에 도착했을 때, 나는 너무 배고팠어	24210
k:묵다|stay, lodge	v	I hope you enjoy your {stay} in Boston.	보스턴에서 머무르시는 동안 즐거운 시간 보내시기 바랍니다.	5937095
k:묵묵히|silently, quietly	r	They walked {silently} through the park.		12634181
k:묶이다|be tied, be bound	v	I don't want to {be tied} to one company.		256038
k:문득|suddenly	r	Why did he leave Algeria so {suddenly}?		8183230
k:문명|civilization	n	How long will our {civilization} last?		2115878
k:문방구|stationery	n	All of this {stationery} is his.		727807
k:문법|grammar	n	I'm having a hard time with German {grammar}.	독일어 문법에 어려움을 겪는 중이야.	1894029
k:문서|document	n	Don't sign the {document} until you've read it.	서류를 읽기 전에는 사인하지 마세요	7097443
k:문의|inquiry	n	Thank you for your {inquiry}.		12010575
k:문장|sentence	n	What do you think this {sentence} means?	이 문장이 무슨 뜻인 것 같아?	4197704
k:문제|problem, question	n	Have you been told about the {problem}?	그 문제에 대해 얘기해 본 적 있어요?	953278
k:문제점|problem, drawback	n	I don't think that it's a big {problem}.	이게 큰 문제일 것 같진 않은데.	7231478
k:문학|literature	n	I am interested in American {literature}.	나는 미국문학에 관심이 있다.	253022
k:문화|culture	n	Can you tell me more about your {culture}?		11698654
k:문화재|cultural asset	n	This building is a national {cultural asset}.		13714058
k:문화적|cultural	n	It must be a {cultural} difference.		10915641
k:묻다|ask, inquire	v	Do you think I {ask} too many questions?	제가 질문을 너무 많이 했다고 생각하세요?	6741750
k:묻히다|be covered, be hidden	v	With winter coming on, the mountains will soon {be covered} with snow.		279604
k:물가|riverside, waterside	n	We can go take a walk on the {riverside}.		6900555
k:물가|prices	n	Gas {prices} are up.	기름값이 올랐다.	5369029
k:물고기|fish	n	He caught a {fish}.	그가 물고기 한 마리 잡았어.	8480646
k:물기|wetness, moisture	n	Yes, it is. There's a lot of {moisture} in the air.	네, 그래요. 공기 중에 습기가 너무 많아요.	331284
k:물러나다|step aside, step back	v	I think it's time for me to {step aside}.		903874
k:물러서다|step aside, step back	v	All I have to do now is {step aside}.		13816794
k:물론|of course	n	{Of course} I can drive a car very well.		30549
k:물속|underwater	n	He can stay {underwater} for a long time.		9960753
k:물어보다|ask, inquire	v	I wasn't able to {ask} for your phone number again.	또 너에게 번호를 물어보지 못했어.	6483540
k:물음|question	n	The {question} is who is going to tell him.	문제는 누가 그에게 말할 것이냐다.	276375
k:물질|material, substance	n	Food and drink are {material} needs.		268779
k:뭉치다|unite, band together	v	They also helped {unite} the country.		802359
k:뭐|what	n	I just don't know {what} to say.	뭐라고 말해야 할지 정말 모르겠어...	1288
k:뮤지컬|musical	n	Do they come from a {musical} family?		2804532
k:미국|the United States	n	We do business with {the United States}.		29172
k:미끄럽다|slippery	a	It's still really {slippery} here.		3168564
k:미니|mini	n	There's a {mini} mall on Park Street.		3023987
k:미디어|media	n	Social {media} is a waste of time.	소셜 미디어는 시간 낭비야.	6058254
k:미래|future, days ahead	n	We study the past for the sake of the {future}.	우리는 미래를 위해 과거를 공부해.	249397
k:미루다|put off, delay	v	You shouldn't {put off} getting married.		1140005
k:미리|in advance, ahead of time	r	Why didn't you tell it to me {in advance}?		24650
k:미만|under, less than	n	My daughter is still {under} three years old.	내 딸은 아직 3 살 아래야.	8366702
k:미성년자|minor	n	She didn't know that she was a {minor}.		9634609
k:미소|smile	n	I want to see you {smile}.	난 당신이 웃는 걸 보고 싶어요.	2952577
k:미술|art, fine art	n	Music is an {art}, not a science.	음악은 예술이지, 과학이 아니야.	8219004
k:미술관|art museum, art gallery	n	How do I get to the {art museum} by bus?		10735967
k:미안|sorry	n	I'm {sorry} I can't tell you more about it.	미안한데 더 자세히는 이야기 못 해줘.	3204117
k:미용사|beautician, hairdresser	n	I'm on my way to the {beautician}.		10675912
k:미용실|beauty parlor	n	She went to the {beauty parlor}.		2520306
k:미인|beauty, beautiful woman	n	She is a real {beauty}.	그녀는 정말이지 아름답다.	317049
k:미장원|beauty parlor	n	There's a {beauty parlor} next to the station.		10918350
k:미지근하다|lukewarm, tepid	a	I don't like {lukewarm} coffee.		6665343
k:미치다|go mad, lose one's mind	v	Can a person {go mad} like this?		448746
k:미혼|single	n	Are you still {single}?	너 아직 솔로야?	5852727
k:믿다|believe, trust	v	You won't {believe} what I found.	너 내가 뭘 찾았는지 절대 못 믿을걸?	2541603
k:믿음|belief, trust	n	What's the difference between faith and {trust}?	믿음과 신뢰의 차이점은 무엇입니까?	2904402
k:밀가루|wheat flour	n	This {wheat flour} is made in Algeria.		8579027
k:밀다|push	v	Give the car a {push} for me, will you?		2890306
k:밑|bottom	n	She is always at the {bottom} of the class.	그녀는 항상 반에서 꼴찌입니다.	310387
k:밑바닥|bottom	n	He was at the {bottom} of the class.	그는 반에서 꼴찌였습니다.	289741
k:밑줄|underline	n	We should {underline} every important word.		9583769
k:바구니|basket	n	There are some apples in the {basket}.	바구니에 사과 몇 개가 있다.	63765
k:바깥|outside	n	I don't want to go {outside}.	밖으로는 나가고 싶지 않아.	1186462
k:바깥쪽|outside, exterior	n	Do you know who is calling me from {outside}?	밖에서 저를 부르고 있는 사람이 누군지 알아요?	9294778
k:바꾸다|change, exchange	v	What convinced you to {change} your mind?	뭐가 네 마음을 바꾸게 했어?	8532651
k:바뀌다|be changed, be replaced	v	This must {be changed}.		504297
k:바늘|needle	n	Get that {needle} away from me!		9280551
k:바닥|floor, bottom	n	I don't like sitting on the {floor}.	난 바닥에 앉는 건 별로야.	8813301
k:바닷가|beach, coast	n	Let's go to the {beach}.	바닷가로 가자.	34867
k:바닷물|sea water, salt water	n	Most people know that you can't drink {sea water}.		12781995
k:바둑|game of go	n	Father goes in for the {game of Go}.		319124
k:바라다|want, hope	v	I {hope} Tom knows what to say.	톰이 어떤 말을 해야할지 알고있길 바라.	6228161
k:바람직하다|desirable	a	It is {desirable} that nobody should be hurt.		276573
k:바래다주다|see off	v	I'm sorry, I have to {see off} the guests now.		531833
k:바로|right away, directly	r	We must leave {right away}.	지금 당장 떠나야돼.	2137248
k:바로잡다|straighten, adjust	v	Did you {straighten} everything out?		12526486
k:바보|idiot, fool	n	I acted like a {fool}.	나는 바보같이 굴었어.	7733753
k:바이올린|violin	n	Who's playing the {violin}?	누가 바이올린을 연주하고 있어?	7429650
k:바치다|give, offer	v	I have to {give} this book to Tom.	톰에게 이 책을 줘야 합니다.	6845040
k:바퀴|wheel	n	Are you going to take the {wheel} off?		10534788
k:바탕|foundation, basis	n	Family is the {foundation} for everything.		10756908
k:박물관|museum	n	Do you want to go to a {museum} with me?		2025826
k:박수|applause, clapping	n	Thank you for your kind {applause}.		9662684
k:박스|box	n	There's something in this {box}.	이 상자 안에 뭔가 들어 있어.	3286970
k:밖|outside	n	I met Tom {outside}.	난 톰을 밖에서 봤어.	8398952
k:반|half	n	I quit smoking {half} a year ago.	반년 전부터 금연하고 있다.	895805
k:반|class	n	Tom is bigger than all the other boys in his {class}.	톰은 반에 있는 남자애들 중에서 가장 커.	6234528
k:반갑다|glad (to see)	a	I'm {glad} that you're back in Boston.	네가 보스턴으로 돌아와서 기쁘다.	7136891
k:반값|half price	n	These are {half price} today.		5851197
k:반기다|rejoice, be pleased	v	I {rejoice} to see you in good health.		7849432
k:반대|opposite, contrary	n	I meant the {opposite}.	내 의도는 그 반대였다.	2387117
k:반대말|antonym	n	Don't you know an {antonym} for 'relief'?		1209042
k:반대쪽|other side, opposite side	n	What's on the {other side} of this door?		11016775
k:반드시|without fail, certainly	r	I'll come {without fail} tomorrow morning.		323040
k:반면|opposite, contrast	n	As you can see, I'm doing the {opposite}.		8735544
k:반바지|short pants, shorts	n	I've never seen Tom in {short pants}.		9681920
k:반발|opposition, resistance	n	I don't understand your {opposition}.		7836915
k:반복|repetition	n	{Repetition} is the mother of learning.		1802930
k:반응|reaction, response	n	Did you see Mary's {reaction} when she saw the spider?	너 마리가 거미 봤을 때의 반응을 봤어?	5355020
k:반지|ring	n	Hey, where's your {ring}?	어, 반지는 어쨌어?	3575397
k:반짝거리다|twinkle, glitter	v	There was a happy {twinkle} in her eyes.		313584
k:반짝반짝|sparkling	r	Do you drink {sparkling} water?		13249858
k:반짝이다|twinkle, glitter	v	She has a {twinkle} in her eye.		9203734
k:반찬|side dish	n	What is your favorite {side dish}?		10062776
k:반팔|short-sleeved shirt	n	I have a {short-sleeved shirt}.		3188831
k:받다|receive, get	v	Did you {get} my message?	내 메세지 받았어?	2891050
k:받아들이다|accept	v	Tom and Mary said they couldn't {accept} the job.	톰과 메리는 그 일을 받아들일 수 없었다고 말했다.	7436236
k:받아쓰다|write down	v	I'll {write down} my address and phone number.	내 주소와 전화번호를 적어 드리겠어요.	13149000
k:발가락|toe	n	I am dressed in red from head to {toe}.		5674767
k:발견|discovery, detection	n	I do not make much of that {discovery}.		254613
k:발달|development, growth	n	Algeria is a country in {development}.		10105278
k:발명|invention	n	He has been working on a new {invention}.		12942196
k:발목|ankle	n	What happened to your {ankle}?		3023204
k:발생|occurrence, outbreak	n	That is the common {occurrence} in Japan.		42196
k:발음|pronunciation	n	Please correct my {pronunciation}.	제 발음을 고쳐 주세요.	38823
k:발자국|footprint, footmark	n	Tom studied the {footprint}.		9237891
k:발전|development, advancement	n	No one can stop the {development} of Berber.		8222669
k:발표|announcement, presentation	n	Did you hear the {announcement}?	그 발표 들었니?	4017240
k:발표회|meeting, conference	n	Can you come to the {meeting} tomorrow afternoon?	내일 오후 미팅에 오실 수 있으세요?	6871349
k:발행|publication	n	The book is now ready for {publication}.		681582
k:밝다|dawn, get light	v	He came at {dawn}.	그는 새벽에 왔다.	1536008
k:밝혀내다|reveal, disclose	v	He didn't {reveal} his secret.	그는 자신의 비밀을 밝히지 않았다.	302963
k:밝혀지다|come to light	v	The new fact has {come to light}.		269290
k:밝히다|light up, brighten up	v	You {light up} just at the thought of her.		13681631
k:밟다|step on	v	I'm sorry. I didn't mean to {step on} you.		1126755
k:밤낮|all day, day and night	n	I thought we could stay here {all day}.		1961560
k:밤낮|always, around the clock	n	Why do I {always} get up at this time?	나는 왜 항상 이 시간에 일어날까?	3227477
k:밤늦다|late at night	a	It was {late at night} when we got back.		2267395
k:밤새|overnight	n	Nothing is going to happen {overnight}.		8017502
k:밤새다|stay up	v	I used to {stay up} long into the night.		706664
k:밤색|chestnut, nutbrown color	n	The {chestnut} horse is fast.		10880187
k:밤중|midnight	n	Meet me there at {midnight}.	한밤중에 거기서 나랑 만나자.	1991814
k:밥솥|rice cooker	n	Do you have a {rice cooker} at home?		6388627
k:방|room	n	There were a few children in the {room}.	몇 명의 아이들이 방에 있었다.	319495
k:방면|direction, side	n	I do not know the {direction} they took.		10257251
k:방문|door	n	He tried to open the {door}.	그가 문을 열려고 하였다.	290510
k:방문|visit	n	Spring is the best season to {visit} Boston.	봄은 보스턴을 방문하기 가장 좋은 계절이다.	11104795
k:방바닥|room floor	n	Tom sat on the living {room floor}.		9180384
k:방법|way, means	n	That was the only {way} we could do that.	그게 우리가 할 수 있는 유일한 방법이었습니다.	6845026
k:방송|broadcasting	n	I want to go into sports {broadcasting}.		5725473
k:방식|way, means	n	Tom doesn't like the {way} Mary makes coffee.	톰은 메리가 커피 만드는 방식을 좋아하지 않는다.	6265011
k:방안|way, measure	n	How could things have happened this {way}?	설마 일이 이렇게 될 줄이야.	3953907
k:방지|prevention	n	This week is Fire {Prevention} Week.		702200
k:방학|vacation	n	I still have some {vacation} days left.	아직 방학이 조금 남았다.	9488841
k:방해|disturbance	n	Our journey was quiet, without any {disturbance}.		5973467
k:방향|direction, side	n	We don't know which {direction} to take.		13437935
k:배|abdomen, belly	n	He's got a {belly}.	그는 배가 나왔다.	12049927
k:배|boat, ship	n	Remember that we're all in the same {boat}.	우리 모두가 같은 한 배를 탔다는 걸 기억해라.	6688148
k:배|pear	n	He didn't just eat one {pear}, but three.		13576475
k:배|double, two times	n	{Double} it and give it to the next person.		11897885
k:배경|background	n	Can you give me some {background} on Tom?		5726570
k:배고프다|hungry	a	I don't want pizza. I'm not {hungry}.	피자는 됐어. 배고프지 않아.	2323284
k:배구|volleyball	n	Tom doesn't like {volleyball} very much.	톰은 배구를 별로 좋아하지 않는다.	6661702
k:배꼽|navel, belly button	n	Is the pain above or below the {navel}?		10800844
k:배낭|backpack	n	What have you got in your {backpack}?		8777399
k:배낭여행|backpacking	n	We went {backpacking} around the world.		12887810
k:배다|permeate, soak into	v	Hatred seems to {permeate} every corner of society these days.		13631302
k:배달|delivery	n	How long do I have to wait for {delivery}?		953333
k:배드민턴|badminton	n	I want to learn how to play {badminton}.		6246424
k:배려|consideration	n	I took that into {consideration} as well.		9419344
k:배송|delivery	n	The {delivery} person came to the back door.		10771985
k:배우|actor, actress	n	I have never heard of this {actor}.	이 배우는 들어본 적이 없다.	1479257
k:배우다|learn	v	I don't really want to {learn} French.	나는 프랑스어를 진짜 배우고 싶지 않아.	5817946
k:배우자|spouse	n	Would you like to be my {spouse}?		8232302
k:배웅|send-off	n	We gave him a royal {send-off} at the airport.		307795
k:배치|arrangement, placement	n	I'll be no party to this {arrangement}.		58687
k:배탈|upset stomach	n	I think that I have an {upset stomach}.		8297806
k:배터리|battery	n	The {battery} gave out.	배터리가 방전됐어.	35147
k:백|bag	n	That man stole my {bag}.	저 남자가 내 가방을 훔쳤다.	10604818
k:백|hundred	n	There are a {hundred}.	백 있어.	13557577
k:백만|million	n	The population of Japan is about 120 {million}.	일본의 인구는 약 1억 2000만명이다.	281431
k:백만|a million, one million	n	What would you do if you had {a million} dollars?		30630
k:백화점|department store	n	Which one is the {department store}?	어느것이 백화점입니까?	3649468
k:뱀|snake	n	This is where I saw a {snake} yesterday.		6048447
k:버릇|habit	n	He has the {habit} of reading the newspaper while he eats.	그 사람 밥 먹는 중에 신문 읽는 버릇이 있어.	2394000
k:버리다|throw away, dump	v	{Throw away} anything you don't need.		14077772
k:버섯|mushroom	n	This {mushroom} is not good to eat.	이 버섯은 먹을 것이 못 된다.	61203
k:버터|butter	n	I need more {butter}.	버터가 더 필요하다.	2387497
k:버튼|button	n	Make sure you hit that like {button}.		10822469
k:버티다|bear, endure	v	I don't know how long I can {bear} this.		12206343
k:번갈다|take turns	v	We could {take turns}.		3819034
k:번개|lightning	n	The {lightning} turned night into day.		9489157
k:번거롭다|inconvenient, cumbersome	a	They came at an {inconvenient} time.		292813
k:번역|translation	n	This {translation} is difficult to read.	이 번역 읽기 힘드네.	10643191
k:번지|house number	n	I got the {house number} wrong.		3079933
k:번호|number	n	I already gave her your {number}.	이미 그녀에게 당신의 번호를 전했어요.	3916542
k:벌|bee	n	My father is busy as a {bee} every day.		251736
k:벌|punishment, penalty	n	I'll get off with very light {punishment}.		2254132
k:벌다|make, earn	v	I'd like to {earn} more money.	더 많은 돈을 벌고 싶습니다.	8267322
k:벌떡|suddenly	r	It's {suddenly} become cold, hasn't it?		11982648
k:벌레|worm, bug	n	I don't think I could ever eat a {worm}.		6660603
k:벌써|so soon	r	I'm surprised to see you again {so soon}.		2230422
k:벌어지다|widen	v	They're trying to {widen} the road to the village.		8777605
k:벌어지다|be held, be thrown	v	Tell me where the meeting will {be held}.		38175
k:벌이다|kick off, start	v	I didn't know where to {start}.	나는 어디서부터 시작해야할지 몰랐다.	3820617
k:범위|scope, range	n	We need to understand the {scope} of the problem.		10164884
k:범인|criminal, offender	n	People would think he's a {criminal}.		8376694
k:범죄|crime	n	I don't think this is a {crime}.	나는 이것이 범죄라고 생각하지 않는다.	11104780
k:법|law, act	n	Everybody is equal before the {law}.	법 이전에 모두는 평등해.	51719
k:법률|law	n	All men are equal under the {law}.	모든 사람은 법 아래에 동등해.	321019
k:법원|court of law	n	Tom was ordered to go to the {court of law}.		10001684
k:법적|legal	n	Is it {legal} to do that in Australia?		7213047
k:법적|legal, legalistic	n	I don't think what you're doing is {legal}.		6970452
k:법칙|rule, law	n	This is the {law} of the jungle.	이것이 정글의 법칙이야.	545601
k:벗기다|take off	v	Please {take off} your shoes at the door.		3041638
k:벗다|take off	v	You might want to {take off} your shoes.		2033725
k:벗어나다|get out of, escape	v	I want you to help me {get out of} here.		2025901
k:베개|pillow	n	What are you doing with this {pillow}?		8390527
k:베란다|veranda	n	Why don't we go out on the {veranda}?		9986233
k:베트남|Vietnam	n	I live in {Vietnam} and my nationality is Vietnamese.	나는 베트남에 살고 있고, 국적은 베트남이야.	11362819
k:베풀다|give, bestow	v	Why should I {give} this to you?	왜 내가 이걸 너한테 줘야 해?	6796655
k:벤치|bench	n	He is still sitting on the {bench}.	그는 아직 벤치에 앉아있다.	292840
k:벨트|belt	n	Did you forget your {belt} at home?		11893064
k:벽|wall	n	Tom is building a {wall}.	톰은 벽을 세우고 있다.	1662824
k:벽시계|wall clock	n	The {wall clock} doesn't work.		9668418
k:벽지|wallpaper	n	Do you like this {wallpaper}?		12139319
k:변경|change, alteration	n	Why did you {change} your mind?	너 왜 생각을 바꿨니?	1841519
k:변덕스럽다|whimsical, changeable	a	The weather is {changeable} here.	여긴 날씨가 변덕스러워.	61926
k:변동|change, fluctuation	n	People are afraid of {change}.	사람들은 변화를 두려워한다.	4665752
k:변명|excuse, justification	n	That's a pathetic {excuse}.	구차한 변명이네요.	3680300
k:변비|constipation	n	Do you suffer from {constipation}?		3411685
k:변하다|change, turn	v	How can I {change} your mind?	어떻게 하면 네 마음을 바꿀 수 있을까?	1134497
k:변호사|lawyer	n	I know a good {lawyer} who can help you.	당신을 도와줄 수 있는 괜찮은 변호사를 알고 있습니다.	1586726
k:변화|change	n	Tom noticed a {change} in Mary.	톰은 메리의 변화를 눈치챘다.	1028269
k:별다르다|particular, special	a	I don't want to go there in {particular}.		259728
k:별도|separate one, extra one	n	Do you have an {extra one}?		3168280
k:별명|nickname	n	Do you have a {nickname}?	별명 있어요?	3788775
k:별일|unusual thing	n	This is an extremely {unusual thing}.		9967970
k:병|disease	n	{Disease} is a threat to human beings.	질병은 인류에게 있어서 위협이야.	318462
k:병|bottle	n	She couldn't open that {bottle}.	그녀는 그 병을 열 수 없었다.	5099489
k:병들다|fall ill, become sick	v	I don't want you to {fall ill}.		12579570
k:보고|report	n	I went over his {report}, but couldn't find any mistakes.	그의 보고서를 검토했지만 실수를 찾을 수 없었다.	260537
k:보기|example	n	Can you give me an {example}?	예를 하나 들 수 있어요?	490674
k:보내다|send	v	I'll {send} it to you tomorrow.	내일 보내줄게.	4726425
k:보너스|bonus	n	You're going to get a {bonus}.		10356317
k:보도|news, report	n	I heard the {news} that our team had won.	나는 우리팀이 우승했다는 소식을 들었다.	247399
k:보람|worth, reward	n	I think it's definitely {worth} it.	이건 확실히 가치 있는 것 같아.	6089109
k:보름|fifteen days	n	I received it {fifteen days} ago.		11733006
k:보름달|full moon	n	There's a {full moon} tonight.	오늘밤은 보름달이 떴어.	3675901
k:보리|barley	n	{Barley} bread is good for health.		12565476
k:보리차|barley tea	n	Will you drink {barley tea}?		11009267
k:보물|treasure, jewel	n	Where the {treasure} is hidden is still a mystery.	보물이 어디 묻혀 있는지는 아직도 미스터리다.	320981
k:보살피다|take care of, look after	v	You said you want to {take care of} me.		3722662
k:보상|compensation	n	I promise you every possible {compensation}.		39493
k:보안|security	n	You need to work on your {security}.		3360491
k:보이다|show, reveal	v	I want Tom to {show} you how to do that.	난 톰이 너한테 하는 방법을 알려줬으면 좋겠어.	8416717
k:보장|guarantee	n	I can {guarantee} we won't do that again.		7516191
k:보전|preservation, conservation	n	What is your opinion about language {preservation}?		2372556
k:보존|preservation	n	The forest is in a better state of {preservation}.		1488845
k:보충|supplement, replenishment	n	I'm looking for an easy way to {supplement} my income.		11699269
k:보통|ordinary	n	That was no {ordinary} storm.	평범한 폭풍이 아니었다.	42675
k:보통|usually, in general	n	{Usually}, things don't work like that.	보통은 그런 식으로 돌아가지 않죠.	9064006
k:보험|insurance	n	I hope you have {insurance}.	당신이 보험이 있기를 바랍니다.	2360972
k:보호|protection	n	I didn't know that I needed {protection}.		7111567
k:복|luck, fortune	n	Wish you good {luck} on the exam.	시험 잘쳐.	4910952
k:복도|corridor, hallway	n	The door is at the end of the {corridor}.	문은 복도 끝에 있다.	2632236
k:복사|copy	n	Could you make a {copy} of this for Tom?		3405298
k:복사기|copier	n	Do you know what's wrong with the {copier}?		12277696
k:복숭아|peach	n	This is a {peach} tree. It's very pretty.		3177272
k:복잡하다|complex, complicated	a	That was a very {complicated} situation.	상황이 정말 복잡했다.	12255879
k:복통|stomachache, bellyache	n	No, she doesn't have a {stomachache}.		13895523
k:볶음밥|fried rice	n	She likes to eat {fried rice} for dinner.		11291335
k:본능|instinct	n	My {instinct} said I could trust you.		12463366
k:본부|headquarters	n	Our new {headquarters} are in Boston.		4493879
k:볼|cheek	n	She kissed him on the {cheek}.	그녀는 그의 뺨에 키스했다.	887258
k:볼링|bowling	n	When was the last time you went {bowling}?		6912375
k:볼일|business, things to do	n	I came on {business}.	사업 때문에 왔어요.	13198856
k:볼펜|ballpoint pen	n	I need a red {ballpoint pen}.	빨간색 볼펜이 필요해.	6806561
k:봉투|envelope	n	Do you need an {envelope}?	봉투 필요하세요?	1037336
k:뵈다|meet, see	v	What time tomorrow should we {meet} up?	내일 몇 시에 만날까요?	8850284
k:뵙다|see, meet	v	Pleased to {meet} you.	처음 뵙겠습니다.	456635
k:부|division, department	n	What {division} are you from?		10131109
k:부|wealth, fortune	n	How did they come by all that {wealth}?		38640
k:부근|neighborhood, vicinity	n	I've been to this {neighborhood} before.		13237523
k:부끄러움|shyness	n	I like him all the better for his {shyness}.		301474
k:부끄러워하다|be ashamed of	v	Your body is nothing to {be ashamed of}.		727288
k:부담|burden, obligation	n	We don't want to be a {burden} to you.		13453907
k:부담스럽다|burdensome	a	The tax is {burdensome} for the companies.		10839329
k:부대|military unit	n	The entire {military unit} was put on alert.		10241516
k:부동산|property, real estate	n	I have a lot of {property} in Australia.		7164406
k:부드럽다|soft, smooth	a	I just want to sleep in a nice {soft} bed.		2033738
k:부러워하다|envy, covet	v	I have to say I {envy} you.	네가 부럽다고 말해야할 것 같아.	3729263
k:부럽다|envious of	a	It was me who was {envious of} Tom.		8365966
k:부모|parents	n	I wanted Tom to meet my {parents}.	난 톰이 내 부모님을 만났으면 했어.	8363050
k:부모님|parents	n	I met your {parents} yesterday.	어제 너희 부모님을 만났다.	63320
k:부문|division, section	n	What {division} of the company do you work in?		2549884
k:부부|couple, married couple	n	Did you think Tom and I were a {couple}?		9779503
k:부분|part	n	I just don't want to be a {part} of it.		3330393
k:부분적|partial	n	The play was only a {partial} success.		46884
k:부상|injury	n	What were you doing to get that {injury}?		9992897
k:부서|department, division	n	I've been working in another {department}.		12391859
k:부엌|kitchen	n	Look! There's a cat in the {kitchen}.	봐봐! 고양이가 부엌에 있어.	33146
k:부인|wife	n	Will Tom come with his {wife}, or alone?	톰이 자기 아내랑 올까, 아니면 혼자 올까?	7033468
k:부인|woman	n	The girl gave her seat to an old {woman} in the bus.	그 여자아이는 버스 안에서 노부인에게 자리를 내주었다.	6964584
k:부자|father and son	n	They are like {father and son}.		10502442
k:부자|the rich, the wealthy	n	{The rich} are not always happy.		18514
k:부작용|side effect, byproduct	n	What's the {side effect}?		687478
k:부잣집|rich family	n	Tom grew up in a {rich family}.	톰은 부유한 집안에서 자랐다.	3737334
k:부정|negation	n	In English, there's no double {negation}.		12537139
k:부정적|negative	n	His reply was {negative}.	그의 대답은 부정적이었다.	287490
k:부족|shortage, lack	n	{Lack} of sleep can gradually affect health.	수면 부족이 점차 건강에 영향을 미친다.	3659328
k:부족|tribe	n	This {tribe} lives deep in the forest.		11844407
k:부주의|carelessness	n	All of this is because of your {carelessness}.		13497734
k:부지런하다|diligent, industrious	a	I didn't think Tom would be so {diligent}.		6657710
k:부지런히|diligently	r	Your job is to learn {diligently}.		8869312
k:부채|fan	n	This is a Chinese {fan}.	이것은 중국의 부채입니다.	426810
k:부치다|send	v	Is there anything you want us to {send} you from home?	우리가 집에서 너에게 보내줬으면 하는 거 없니?	2034069
k:부친|father	n	How is your {father} doing these days?	당신의 아버님은 요즘 어떠십니까?	8861380
k:부탁|request	n	Do you think the {request} will go through?		2662338
k:북|north	n	The boys have gone {north}.	그 소년들은 북쪽으로 갔다.	1174862
k:북미|North America	n	He wants to live in {North America}.		2280878
k:북부|northern part	n	Where is the {northern part} of the city?		11230938
k:북쪽|north	n	How long are you going to be up {north}?		11952996
k:분노|rage, fury	n	Where does all this {rage} come from?		8390970
k:분량|quantity	n	I prefer quality to {quantity}.	나는 양보다 질을 선호해.	262238
k:분류|sorting, classification	n	I don't feel like {sorting} clothes right now.		3729364
k:분리|separation	n	The father and son met after a long {separation}.		269766
k:분명|clearly, surely	r	Can you see it {clearly}?	잘 보이나요?	13535334
k:분명히|clearly	r	They {clearly} didn't want to be there.		10788170
k:분석|analysis	n	This is a good place to start the {analysis}.		55905
k:분수|fountain	n	The water in this {fountain} is very cold.		2268646
k:분식|snack food	n	What's your favorite {snack food}?		906970
k:분실|loss	n	Do you know how much of a {loss} it was?		3818690
k:분야|field, sphere	n	Many people work in this {field} now.		239590
k:분위기|mood	n	I'm not in the {mood}.	그럴 기분 아니야.	20410
k:분필|chalk	n	Go get me some {chalk} from the next room.		11188319
k:분홍색|pink	n	Would you mind if I took the {pink} one?		3168062
k:불|fire	n	Tom sat down by the {fire}.	톰은 불 옆에 앉았다.	2644820
k:불가|impossible	n	I knew it would be {impossible} for me to win.	내가 이기기 불가능할 거라는 건 알고 있었어.	2952307
k:불가피하다|inevitable, unavoidable	a	It was {inevitable}, wasn't it?	어쩔 수 없었지 않니?	5085931
k:불구하다|despite	v	It must keep going {despite} everything!		5162720
k:불균형|imbalance	n	The trade {imbalance} between two nations should be improved.		72881
k:불리|disadvantage	n	You have me at a {disadvantage}, Tom.		3724847
k:불만|dissatisfaction	n	Can you explain your {dissatisfaction}?		11155397
k:불만족|dissatisfaction	n	I am writing to express my {dissatisfaction}.		1590833
k:불만족스럽다|unsatisfying	a	My life is comfortable, but {unsatisfying}.		6018452
k:불빛|light, glow	n	The {light} went out.	전등이 꺼졌다.	3413024
k:불쌍하다|pitiful, pathetic	a	The economy was in a {pitiful} state.		9060158
k:불안|uneasiness, anxiety	n	I could see a little {anxiety} in his eyes.		11633616
k:불어|French	n	I heard that Tom is studying {French}.	톰이 불어를 공부한대.	2952235
k:불어오다|blow from	v	Where does the wind {blow from}?		6142491
k:불완전|imperfection	n	{Imperfection} is part of being human.		12990579
k:불이익|disadvantage, penalty	n	Is there a {disadvantage} as well?		13149101
k:불충분|insufficiency, deficiency	n	The drought led to an {insufficiency} of food.		326626
k:불친절|unkindness, unfriendliness	n	His {unkindness} made them angry.		8198601
k:불쾌|unpleasant	n	He has an {unpleasant} look in his eyes.		67960
k:불편|inconvenience	n	Don't you feel any {inconvenience} living abroad?	외국에서 살면서 좀 불편한 건 없었어?	21945
k:불평|complaint, grumbling	n	I haven't had one {complaint} about Tom.		4499521
k:불필요|unnecessary	n	It was {unnecessary} for you to do that.		6793063
k:불행|unhappiness, misery	n	One who knows no love knows no {unhappiness}.		460088
k:불확실|uncertain	n	I am {uncertain} when he will come next.		283649
k:붉다|red	a	Your blood is {red}.	너의 피는 붉다.	5332083
k:붐비다|be crowded	v	The store happened to {be crowded} yesterday.		44878
k:붓다|swell, be swollen	v	His feet {swell} when he gets nervous.		8377394
k:붓다|pour	v	{Pour} me some coffee so I can drink it.		13373255
k:붙다|stick to, cling to	v	He can't {stick to} anything very long.		294332
k:붙잡다|hold, grasp	v	{Hold} on a second.	잠깐만 기다려.	1120399
k:붙잡히다|be caught	v	The thief is certain to {be caught} eventually.		278627
k:뷔페|buffet	n	Is there a {buffet} car on the train?		13450036
k:블라우스|blouse	n	It is best you put on the blue {blouse}.		12129297
k:비교|comparison	n	I don't like that {comparison}.		12256157
k:비교적|comparative	n	{Comparative} studies are now making rapid progress.		317784
k:비교적|relatively, rather	n	Tom is {relatively} fit and healthy.	톰이 상대적으로 가장 알맞고 건강하다.	5649229
k:비극|tragedy	n	We need to put the {tragedy} behind us.		3896736
k:비난|blame, condemnation	n	It was Tom's idea, not mine. Don't {blame} me.	그건 내 생각이 아니라 톰의 생각이었어. 내 탓 하지 마.	2057858
k:비누|soap	n	Tom used {soap} and water to wash his hands.	톰은 손을 씻으려고 비누랑 물을 썼다.	2538316
k:비닐|vinyl	n	I haven't got any more {vinyl}.		9476351
k:비디오|video	n	Let's play {video} games or something.	비디오 게임 이나 해요.	961713
k:비로소|only then	r	{Only then} did I realize what he meant.		47002
k:비록|even though, although	r	{Although} he is busy, he can come.	그가 바쁘지만, 올 수 있다.	7999684
k:비롯되다|originate, begin	v	I didn't know where to {begin}.	나는 어디서부터 시작해야할지 몰랐다.	3826261
k:비만|obesity, fatness	n	We have an {obesity} problem in this country.		5288288
k:비밀|secret, covertness	n	You can't keep this a {secret}.	너는 이걸 비밀로 할 수는 없어.	1952035
k:비밀번호|password, PIN number	n	I never should have told Tom my {password}.		6868965
k:비법|secret, magic formula	n	They didn't let me in on their {secret}.		7473971
k:비비다|rub	v	Come over here. I'll {rub} your back.		5774444
k:비빔밥|bibimbap	n	Come to think of it, I don't think I've ever had {bibimbap}.		12089769
k:비상|emergency, contingency	n	Should I tell Tom it's an {emergency}?		3202179
k:비상구|emergency exit	n	There's an {emergency exit} in the back.		8439964
k:비상하다|unusual	a	I heard an {unusual} sound.	나는 이상한 소리를 들었다.	321714
k:비슷하다|similar	a	Tom and his brother look quite {similar}.	톰이랑 톰네 형은 진짜 닮았어.	2641011
k:비용|cost, expense	n	The {cost} of the book is five dollars.	이 책의 가격은 5 달러야.	2163155
k:비유|metaphor, analogy	n	I thought that it was just a {metaphor}.		7174543
k:비율|ratio, proportion	n	The Golden {Ratio} is found everywhere in nature.		7762169
k:비자|visa	n	I have a student {visa}.	나는 학생 비자가 있다.	256694
k:비키다|step aside	v	You're getting in my way, please {step aside}.		12567740
k:비타민|vitamin	n	Oranges contain a lot of {vitamin} C.	오렌지는 많은 비타민C를 함유하고 있다.	64781
k:비틀거리다|falter, totter	v	We can't allow ourselves to {falter}.		12198186
k:비판|criticism	n	We got a lot of {criticism} for doing that.		6241501
k:비하다|compare, be comparable	v	Don't {compare} yourself to anyone else.		12621017
k:비행|flight, flying	n	I was late, so I missed my {flight}.	내가 늦었기 때문에 비행기를 놓쳤어.	8365403
k:비행기|plane, airplane	n	How long does it take to get to Boston by {plane}?	비행기로 보스턴까지 가는 데 얼마나 걸립니까?	6340691
k:비행장|airport, airfield	n	How do I get to the {airport}?	공항에 어떻게 가요?	1655867
k:빈자리|empty seat	n	There's an {empty seat} over there.		12475884
k:빌다|pray, wish	v	I {wish} that Tom was more like you.	톰이 좀 더 너네들 같았으면 좋겠어.	7537893
k:빌딩|building	n	No one lives in that {building}.	저 빌딩에는 아무도 살지 않는다.	397848
k:빌리다|borrow, rent	v	If you need to {borrow} some money, let me know.	만약 돈을 빌려야 되면, 나한테 알려줘.	6565786
k:빗다|comb	v	Would you like me to {comb} your hair?		10004618
k:빗물|rainwater	n	What do you do with the {rainwater} you catch, Tom?		10171134
k:빚|debt, loan	n	He has gone into {debt}.	그는 빚을 지게 되었다.	2197935
k:빛깔|color, hue	n	I don't really have a favorite {color}.	특별히 좋아하는 색깔같은 건 딱히 없어.	8340605
k:빠져나가다|get out, escape	v	Do you want to {get out} of here or not?		2025823
k:빠져나오다|get out of	v	You need to {get out of} the house more.		2282067
k:빠지다|fall out, slip out	v	Your hair will start to {fall out}.		3831446
k:빨강|red	n	That {red} sweater looks good on you.	그 빨강 스웨터가 너한테 잘 맞아 보인다.	68038
k:빨갛다|red	a	The apples are {red}.	사과가 빨갛다.	2221049
k:빨개지다|turn red, blush	v	These green leaves {turn red} in the fall.		55046
k:빨래|washing, laundry	n	The {washing} machine is out of order.	세탁기가 고장났다.	45721
k:빨리|quickly	r	He made up his mind {quickly}.	그는 재빨리 마음을 먹었다.	962513
k:빵집|bakery	n	Do you want anything from the {bakery}?		8584416
k:빼놓다|leave out, omit	v	{Leave out} this word.		57957
k:빼앗기다|be taken away, be stolen	v	Your camera may {be stolen} if you leave it there.		63559
k:빼앗다|take away, steal	v	You can't {take away} these books.		56926
k:뺏다|snatch, deprive	v	Did he {snatch} it?		12202562
k:뻗다|stretch, extend	v	I want to get out of the car and {stretch}.		3060654
k:뼈|bone	n	The dog ate the {bone}, which I gave him.		3970461
k:뽀뽀|kiss, kissing	n	Give me a {kiss}.	뽀뽀해줘.	1844204
k:뽑다|pull, pick	v	Help me {pull} weeds.	잡초 좀 뽑는 거 도와줘.	10553445
k:뿌리|root	n	We must get to the {root} of the problem.		6063889
k:뿌리다|sprinkle, scatter	v	Do not {sprinkle} them with water.		12667661
k:삐다|sprain	v	How did you {sprain} it?		13895473
k:사|four	n	Five is the number between {four} and six.	오는 사와 육 사이의 숫자이다.	13018114
k:사거리|crossroads, intersection	n	An accident happened in the {intersection}.	사거리에서 사고가 발생했어요.	8861373
k:사건|incident, event	n	What do you know about the {incident}?		12063101
k:사계절|four seasons	n	I like summer best of the {four seasons}.	나는 사계절 중에 여름을 제일 좋아해.	257933
k:사고|accident	n	There has been an {accident}.	사고가 벌어졌다.	463076
k:사고방식|way of thinking, mindset	n	You'd better change your {way of thinking}.		5195571
k:사교적|sociable	n	They aren't very {sociable}, are they?		7441238
k:사교적|sociable, outgoing	n	I've been trying my best to be {sociable}.		4427113
k:사귀다|get along with	v	I don't think I can {get along with} him.		284397
k:사기|swindling, fraud	n	I know {fraud} when I see it.		6590474
k:사내|man	n	The {man} spoke with a small voice.	그 남자는 작은 목소리로 말했다.	3954027
k:사냥|hunting	n	Tom and Mary went {hunting}.	톰과 메리는 사냥하러 갔어.	8364529
k:사라지다|disappear, vanish	v	Where did all the children {disappear}?		8730245
k:사랑스럽다|lovely, adorable	a	They will say your car is very {lovely}.		306340
k:사례|example, case	n	Show me another {example}.	다른 예를 드세요.	320313
k:사로잡다|capture, catch alive	v	We were never able to {capture} him.		10512896
k:사막|desert	n	He is looking for water in the {desert}.		11909952
k:사무|office work, clerical work	n	I am doing {office work} now.		11960589
k:사무소|office	n	She ought to be at the {office} by now.	그녀는 지금쯤 사무실에 도착해 있어야 해.	312326
k:사무실|office, place of business	n	Tom and Mary work in the same {office}.	톰과 메리는 같은 사무실에서 일한다.	3975728
k:사무직|office job	n	I have a 9-5 {office job}.		11109492
k:사물|object, thing	n	Never in my life have I heard such a {thing}.	지금까지 한 번 도 그런 걸 들어본 적이 없어.	55345
k:사생활|privacy, private life	n	Could we please have a little {privacy}?		4013659
k:사설|editorial, column	n	It was an excellent {editorial}.		5732864
k:사소하다|trivial	a	He gets angry over {trivial} things.		296674
k:사실|fact	n	The {fact} Tom did that can't be denied.	톰이 그걸 했다는 사실은 부인할 수 없는 사실이야.	7221742
k:사실|actually	n	I'm {actually} very interested in doing that.	난 사실 그걸 하는 것에 관심이 많아.	7134484
k:사십|forty	n	My father will soon be {forty} years old.		319055
k:사업|business	n	This is my {business}.	이건 내 사업이야.	2647582
k:사업가|businessperson	n	Is your father a {businessperson}?		1098159
k:사업자|businessperson	n	I am not a {businessperson}.		1098219
k:사연|story, backstory	n	His {story} turned out to be true.	그의 이야기는 사실로 드러났다.	287921
k:사용|use, usage	n	In Austria, you have to pay to {use} the highway.	오스트리아에서는 고속도로 사용을 위해서 통행료를 지불해야 한다.	3691714
k:사우나|sauna	n	Tom is in the {sauna}.	톰은 사우나에 있어.	7737469
k:사위|son-in-law	n	My {son-in-law} is coming over tomorrow.		8321468
k:사이즈|size, measurement	n	I think that we're out of your {size}.		8282134
k:사이트|site	n	This {site} is useful.	이 사이트는 유용합니다.	6728432
k:사인|signature	n	I know that that isn't Tom's {signature}.		7515783
k:사자|lion	n	Tom saw a {lion} at the zoo.	톰은 동물원에서 사자를 봤다.	6982716
k:사적|personal	n	She didn't want to know anything about his {personal} life.	그 여자는 그 남자의 사생활에 대해 전혀 알고 싶어하질 않던데.	4519843
k:사적|personal, private	n	He told her something really {personal}.		8614202
k:사전|prior	n	{Prior} to the meeting, they had dinner.	미팅에 앞서 사람들은 만찬을 했다.	22576
k:사전|dictionary	n	Is this the {dictionary} you're looking for?	이게 당신이 찾던 사전입니까?	1474246
k:사정|situation, circumstances	n	She is in a difficult {situation}.	그녀는 어려운 상황에 처했다.	9143924
k:사진첩|photo album	n	He made me look through his {photo album}.		8664967
k:사촌|cousin	n	She's married to a {cousin} of mine.	그녀는 내 사촌과 결혼한다.	462420
k:사춘기|adolescence, puberty	n	{Adolescence} comes with many physical changes.		13131179
k:사탕|candy	n	What kind of {candy} is your favorite?	네가 제일 좋아하는 사탕 종류는 뭐야?	7046356
k:사태|situation, state	n	Let me explain the {situation} to you.	제가 상황 설명해드릴게요.	6661384
k:사투리|dialect	n	They speak their own Berber {dialect}.		8772985
k:사표|resignation	n	Did you hear about Tom's {resignation}?		1103748
k:사항|matters, things	n	There are a lot of {things} we need to do.	우리가 해야할 일이 많이 있어.	9689418
k:사회|society	n	She will do what is best for {society}.		11928553
k:사회생활|social life, work life	n	I don't have much of a {social life}.		7134562
k:사회적|social	n	Is it a {social} problem?	이거 사회적인 문제야?	3214500
k:사흘|three days	n	He left {three days} ago.	그는 사흘 전에 떠났다.	296990
k:삭제|deletion, removal	n	This one is ready for {deletion}.		472111
k:산길|mountain path	n	We walked carefully down the steep {mountain path}.		11016776
k:산꼭대기|mountaintop, peak	n	They set up a tent on the {mountaintop}.		306618
k:산불|bush fire, forest fire	n	A {forest fire} broke out in this area.		57937
k:산속|in the mountains	n	I was {in the mountains}.	나는 산에 있었어.	1290
k:산업|industry	n	She left the {industry} after 30 years.		12849311
k:산책|walk, stroll	n	Do you want to go on a {walk}?	너 산책하고 싶니?	7342515
k:살|flesh, weight	n	I want to lose some {weight}.	살을 좀 빼고 싶어요.	13128391
k:살다|live, be alive	v	How many years did you {live} in Boston?	보스턴에서 몇 년 동안 살았어?	8424473
k:살림|housekeeping	n	She was doing the {housekeeping}.		2209138
k:살아가다|live	v	I don't want to {live} my life like this.	나는 이런 인생 살고 싶지 않다.	2026374
k:살아남다|survive	v	If it were not for water, humans could not {survive}.	만약 물이 없었다면, 인간은 살아남지 못했다.	30750
k:살아오다|live	v	Do you still {live} where you used to?	너 아직도 전에 살았던 곳에 살아?	8250862
k:살짝|stealthily, secretly	r	The black cat {stealthily} crossed the street.		12079653
k:살찌다|gain weight	v	I don't want to {gain weight}.	살 찌고 싶지 않아.	8769845
k:삶|life	n	I want to live a happy {life}.	나는 행복한 삶을 살고 싶어요.	257387
k:삼|three	n	It's been {three} years since I began studying French.	내가 프랑스어 공부를 시작한지 삼 년이 됐어.	2712535
k:삼십|thirty	n	Tom washes his hands more than {thirty} times a day.	톰은 하루에 삼십 번 이상 손을 씻어.	8524945
k:삼월|March	n	My birthday is on {March} 22.	내 생일은 3월 22일이다.	251418
k:삼촌|uncle, paternal uncle	n	I want Tom to go to Australia to visit his {uncle}.	난 톰이 삼촌네에 방문하러 호주에 갔으면 좋겠어.	8532686
k:상|table	n	Maybe I left it on the {table}.	탁자 위에 놓고 온 것 같아.	1348060
k:상|prize, award	n	Tom got first {prize}, didn't he?	톰이 1등했지, 그치?	37400
k:상관|relation, concern	n	What is your {relation} to him?		10098044
k:상관없다|not matter	a	It does {not matter} to me whether you come or not.		17703
k:상관없이|regardless of	r	{Regardless of} everything, I'll do it.		13836732
k:상금|prize, reward	n	I've won first {prize}!	내가 1등을 했어!	73092
k:상담|consultation, counseling	n	She's in {consultation} with the doctor right now.		5377775
k:상담원|counselor, advisor	n	I don't want to talk to a {counselor}.		3726741
k:상당하다|considerable	a	He is a man of {considerable} means.		289563
k:상당히|fairly, pretty	r	Tom looks {pretty} sleepy.	톰은 상당히 졸려 보인다.	3409236
k:상대|opponent, partner	n	He got the better of his {opponent}.		300852
k:상류|upstream	n	They were going {upstream}.		9460290
k:상사|superior, boss	n	She was my {boss}.	그는 내 상사였다.	2797242
k:상상|imagination	n	I have a bad {imagination}.	저는 나쁜 상상력을 가지고 있습니다.	2358652
k:상상력|imaginative power	n	It's a book of incredible {imaginative power}.		2083127
k:상식|common sense	n	You have to have some {common sense}.		13290820
k:상업|commerce, trade	n	The English language is good for {commerce}.		12917130
k:상영|screening, showing	n	There's a good movie {screening} today.		3932254
k:상자|box	n	Would you like to open that black {box} with me?	그 검은 상자를 저와 함께 열어요.	11106606
k:상점|store, shop	n	I don't like this {store}.	이 가게 마음에 안들어.	1579432
k:상징|symbol, emblem	n	It's a {symbol} of friendship.	이건 우정의 표시야.	7258001
k:상처|wound, scar	n	He is the one who took care of his {wound}.		3004010
k:상추|lettuce	n	Who has been eating all that {lettuce}?		12033803
k:상쾌하다|refreshing	a	I want to drink something {refreshing}.		9328278
k:상태|condition, state	n	The goods arrived in good {condition}.	상품은 좋은 상태로 도착했다.	318493
k:상품|product, goods	n	I'm sure that the {product} will do well.		8394086
k:상하|top and bottom	n	Remember to brush every tooth, {top and bottom}.		11891633
k:상하다|go bad, spoil	v	In the summer, eggs {go bad} quickly.		2404963
k:상황|situation, condition	n	I understand your {situation}.	네 상황을 이해해.	4499668
k:새기다|carve, engrave	v	Who taught you to {carve}?		11927769
k:새끼|cub	n	The bear {cub} is just learning to walk.		6331210
k:새로|newly	r	Not far from us is a {newly} opened school.		9448062
k:새로이|newly	r	The {newly} married couple walked hand in hand.		46094
k:새벽|dawn	n	We woke up at the crack of {dawn}.	우리 새벽에 일어났어요.	2834019
k:새삼|anew, afresh	r	I had to start everything {anew}.		14133654
k:새우|shrimp, prawn	n	This food doesn't have any {shrimp} in it.		8593665
k:새집|new house	n	I bought a {new house}.	나는 새집을 샀어.	5958253
k:새해|new year	n	It was three days into the {new year}.		5876285
k:색|color, tint	n	What {color} is your new car?	너 새차 색깔이 뭐야?	6267279
k:색깔|color, hue	n	What {color} do you like?	무슨 색이 좋아?	3765018
k:색다르다|unusual, unconventional	a	Is there anything {unusual} about that?		3287235
k:샌드위치|sandwich	n	I made a really big {sandwich} for Tom.	난 톰을 위해서 아주 큰 샌드위치를 만들었어.	5326093
k:샌들|sandals	n	Will you wear {sandals} in the summer?		11892579
k:생각나다|come to mind	v	The first thing to {come to mind} was her face.		309127
k:생겨나다|emerge, occur	v	The secret will {emerge} in due course of time.		317860
k:생기다|be formed, come into being	v	When did the world {come into being}?		58253
k:생김새|appearance, looks	n	People are more than their {appearance}.		10485193
k:생년월일|date of birth, birth date	n	Please write your {date of birth} here.		4632208
k:생략|omission, deletion	n	Tom made one serious {omission}.		5734999
k:생머리|straight hair	n	He has short {straight hair} and blue eyes.		8313932
k:생명|life	n	He said there was no {life} on Mars.	그는 화성에는 생명이 없다고 말했다.	2854236
k:생방송|live broadcast	n	Is this a {live broadcast}?		8307691
k:생산|production	n	A lot of water is used in paper {production}.		11023105
k:생생하다|fresh	a	I opened the windows to let some {fresh} air in.	나는 신선한 공기를 들이려고 창문을 열었다.	14027579
k:생신|birthday	n	What did Tom give you for your {birthday}?	톰이 너한테 생일 선물로 뭘 줬어?	4016933
k:생활|life	n	Is there a woman in your {life}?	네 인생에 여자가 있어?	1110752
k:생활비|living expenses	n	You'd better cut down your {living expenses}.		8980310
k:샤워|shower, shower bath	n	I'm taking a {shower} right now.	난 지금 샤워하고 있어.	797562
k:샴푸|shampoo	n	They told me they never use {shampoo}.		7444445
k:서너|three or four	n	I go to Boston {three or four} times a year.	나는 일년에 서너번 보스톤에 간다.	6240649
k:서두르다|hurry, rush	v	{Hurry} up, or you'll miss your plane.	서둘러, 비행기 놓치겠어.	19674
k:서랍|drawer	n	I think what you want is in the {drawer}.		2026399
k:서럽다|sad, sorrowful	a	This is such a {sad} story.	참 슬픈 이야기다.	1898
k:서로|each other, one another	r	Seems like we do know {each other}.	우리 서로 아는 사이인 것 같네요.	9401987
k:서류|document, papers	n	I want a better look at this {document}.		2025881
k:서른|thirty	n	There are {thirty} students in my class.	내 수업에는 서른 명의 학생이 있어.	8436243
k:서명|signature	n	May I have your {signature} here, please?		632859
k:서부|western part	n	He lives in the {western part} of town.		301605
k:서비스|service	n	Is there bus {service} to the airport?	공항까지 가는 버스가 있나요?	456071
k:서서히|gradually, steadily	r	My father is {gradually} getting better.		7916609
k:서양|the West	n	A long train of camels was moving to {the west}.		29816
k:서운하다|sad, disappointed	a	I am really {disappointed}.	정말 서운해요.	2654671
k:서울|Seoul	n	How far away is {Seoul}?	서울은 얼마나 멉니까?	8613100
k:서적|books, publications	n	There are many {books} in my room.	내 방에는 책이 정말 많아.	251756
k:서점|bookstore	n	I want a book. Where is the {bookstore}?		437015
k:서투르다|clumsy, unskilled	a	You are really {clumsy}, aren't you!		68931
k:서툴다|clumsy, unskilled	a	I know that Tom is a very {clumsy} guy.		7517150
k:석유|oil, petroleum	n	Tom made a fortune in {oil}.	톰은 석유로 크게 벌었다.	3054184
k:섞다|mix	v	{Mix} flour with two eggs.	밀가루와 계란 두 알을 섞으세요.	2835471
k:선|line	n	Tom crossed the {line}.	톰은 선을 넘었다.	5105747
k:선글라스|sunglasses	n	You should wear a hat and {sunglasses}.	모자와 선글라스를 쓰는 것이 좋다.	11104744
k:선물|gift, present	n	That would make a great {gift}.	좋은 선물이 되겠다.	4500920
k:선배|senior, veteran	n	We look up to him as a good {senior}.		22721
k:선수|athlete, player	n	Who's your favorite tennis {player}?	어떤 테니스 선수가 가장 좋아?	8045467
k:선전|advertisement	n	I see the {advertisement}.		9982337
k:선정|selection, choice	n	Why is Tom a better {choice} than Mary?	왜 톰이 메리보다 더 좋은 선택이야?	8348664
k:선택|choice, selection	n	Actually, we don't have a {choice}.	사실 우리는 선택의 여지가 없다	4497659
k:선풍기|electric fan	n	It is hot. Bring the {electric fan}.		7265339
k:선호|preference	n	I don't really have a {preference}.	난 딱히 선호하는 건 없어.	5805994
k:설|Lunar New Year	n	Happy {Lunar New Year}!		7765025
k:설날|Lunar New Year	n	{Lunar New Year} is a big holiday in Vietnam.		11325035
k:설득|persuasion	n	Finally, he gave in to my {persuasion}.		39913
k:설레다|flutter	v	You make my heart {flutter}.		13218797
k:설명|explanation, account	n	Their {explanation} was confusing.	그들의 설명은 모호했다.	6829698
k:설명서|directions, instructions	n	Please read the {instructions} in detail.	사용설명서 자세히 읽으시요.	1225930
k:설문|survey	n	What are you going to make a {survey} of?		277962
k:설문지|questionnaire	n	I've filled out the {questionnaire}.		6252937
k:설사|diarrhea	n	I've had {diarrhea} since yesterday.		2609963
k:설치|installation	n	The {installation} is now complete.		4496764
k:섬|island	n	The small {island} came into sight.	이 작은 섬이 시야에 들어왔다.	46544
k:섭섭하다|sad, disappointed	a	I am so {disappointed}.	정말 섭섭해.	2654449
k:섭씨|Celsius	n	What's the temperature in {Celsius}?		9439949
k:성격|personality, character	n	He had a good {personality} and handsome too!	성격도 좋은 데다가 얼굴도 잘생겼어!	10272886
k:성공|success	n	Why are you so sure of his {success}?	왜 그의 성공을 그렇게 확신하고 있는 거지?	36355
k:성공적|successful	n	I don't think that Tom was {successful}.		7228913
k:성과|result, outcome	n	When can you let me know the {result}?		66015
k:성당|Catholic church	n	There is a {Catholic church} very near here.		3260482
k:성립|formation, establishment	n	Today we are going to study the {formation} of the Earth.		1439111
k:성명|full name	n	Can you give me your {full name}, please?		3154054
k:성별|sex, gender	n	Some fish are able to change their {gender}.		560498
k:성숙|maturity, ripeness	n	Age doesn't lead to {maturity}, unless you're a cheese.		1537180
k:성실|faithfulness, sincerity	n	Nothing is more important than {sincerity}.		271966
k:성인|adult, grown-up	n	Tom is an {adult}, but he doesn't act like one.	톰은 어른이면서도 어른답게 행동을 안 해.	7540749
k:성적표|report card	n	Come here and show me your {report card}.		10990209
k:성질|character, personality	n	I don't like people without {character}.		8986736
k:성함|name	n	I don't like your {name}.	나는 네 이름이 마음에 들지 않는다.	1016963
k:세|three	n	I've worked {three} hours already.	난 이미 세 시간을 일했어.	3826779
k:세계적|worldwide	n	How many languages are there {worldwide}?		12224619
k:세계적|worldwide, global	n	This is a problem {worldwide}.		5736354
k:세금|tax	n	The price includes {tax}.	그 가격에는 세금이 포함되어 있다.	45249
k:세기|century	n	How many years are there in a {century}?		1821144
k:세다|strong, powerful	v	He is short but {strong}.	그는 키가 작지만 세다.	453525
k:세대|generation	n	I don't understand your {generation}.		2276253
k:세대|household	n	How many people are in your {household}?		7795888
k:세로|vertical	n	Tom has a {vertical} garden in his kitchen.		5834842
k:세모|triangle	n	Please find the area of the {triangle}.		244978
k:세미나|seminar	n	Will I be able to speak at the {seminar}?		6244148
k:세일|sale	n	Tom's house is for {sale}.	톰은 집을 내놓았다.	1023844
k:세제|detergent, cleanser	n	We have some {detergent} left.		12882494
k:세차|car wash	n	I will wash my car in a hand {car wash} today.		535809
k:세탁기|washing machine	n	When did you buy this {washing machine}?		9800234
k:세탁물|laundry	n	I don't have time to do the {laundry}.		1655807
k:센터|center	n	What hours is the shopping {center} open?	그 쇼핑센터는 몇 시에 열어?	61014
k:셋|three	n	One, two, {three}, four, five, six, seven, eight, nine, ten.	하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열.	413731
k:셋째|third	n	It's October the {third}.	10월 3일이다.	398977
k:셔츠|shirt	n	I'm going to change my {shirt}.	나는 셔츠를 바꿀 것이다.	321632
k:소|cow	n	I am so hungry that I could eat a {cow}.		895864
k:소감|thoughts, feelings	n	Can you give us your {thoughts} on that?		5195249
k:소개|introduction	n	What did you write in the {introduction}?		11387145
k:소개팅|blind date	n	Have you ever been on a {blind date}?	소개팅 해본 적 있어?	6252084
k:소고기|beef	n	I asked you to buy {beef}, not pork.	내가 돼지고기 말고 소고기 사야한다고 했지.	10775083
k:소극적|passive	n	He is {passive} in everything.		294316
k:소금물|salt water	n	Is it possible to drink {salt water}?		1689861
k:소나무|pine tree	n	He looked at the {pine tree} behind the house.		12744205
k:소녀|girl	n	She is more beautiful than any other {girl}.	그녀는 누구보다도 아름다워요.	312167
k:소년|boy	n	You're a good {boy}.	넌 착한 소년이야.	2548892
k:소독약|disinfectant	n	Sunlight is the best {disinfectant}.		6763400
k:소득|income	n	She could not make both ends meet on her {income}.	그녀는 그녀의 수입으로는 생활을 꾸릴 수가 없었다.	308683
k:소리|sound, noise	n	We heard a {sound}.	우리는 어떤 소리를 들었다.	11104063
k:소리치다|yell, shout	v	I don't want you to {yell} at Tom again.		3826897
k:소문|rumor, hearsay	n	I don't know who started the {rumor}.	누가 소문을 내기 시작했는지 난 몰라.	6251772
k:소방관|firefighter	n	How long have you been a {firefighter}?		11111101
k:소방서|fire station	n	The {fire station} is next to the police station.	소방서가 경찰서 옆에 있다.	268172
k:소방차|fire engine, fire truck	n	The people there made way for the {fire engine}.		50987
k:소변|urine	n	When did you last have a {urine} test?		10663409
k:소비|consumption	n	These aren't for human {consumption}.		5725737
k:소설|novel	n	I'm reading a French {novel}.	난 프랑스 소설을 읽고 있어.	8407370
k:소설가|novelist	n	My goal in life is to be a {novelist}.	제꿈은 작가가 되는 것입니다.	251268
k:소설책|novel	n	His new {novel} is worth reading.	그의 새로운 소설은 읽을만한 가치가 있다.	286824
k:소수|minority	n	I think you're in the {minority} there.		13735527
k:소스|sauce	n	Can I have the {sauce} on the side, please?		13632878
k:소시지|sausage	n	Have you ever seen {sausage} being made?		4285675
k:소식|news	n	She hasn't heard the {news} yet.	그녀는 아직 소식을 듣지 못했다.	575333
k:소아과|pediatrics	n	Tom is studying {pediatrics}.		9836795
k:소용없다|useless, fruitless	a	The data was completely {useless}.	그 데이터는 완전히 쓸모없었어.	50246
k:소유|ownership, possession	n	This is his only {possession}.		12664125
k:소음|noise, racket	n	You'll soon get used to the {noise}.	넌 곧 소음에 익숙해질거야.	2712855
k:소재|material	n	We're going to test the new {material}.		2270087
k:소지품|possessions	n	They gave up all their {possessions}.		8794312
k:소파|sofa, couch	n	The boy tried to move the heavy {sofa}.	그 소년은 무거운 소파를 움직이려고 했다.	11104729
k:소포|package, parcel	n	I'd like to mail this {package} to Australia.	이 소포를 오스트레일리아에 보내고 싶습니다.	11104540
k:소풍|trip, picnic	n	Is there anything more romantic than a {picnic}?	소풍하는 것보다 더 로맨틱한 것이 있긴 해?	6373689
k:소형|small	n	She lives with him in a {small} apartment.	그녀는 작은 아파트에서 그와 함께 살고 있어요.	887275
k:소홀하다|negligent	a	You are too {negligent} of those around you.		16002
k:소화|digestion	n	A walk after eating is good for {digestion}.		5823281
k:속|inside	n	He turned his coat {inside} out.	그는 코트를 뒤집었다.	289811
k:속눈썹|eyelashes	n	Mary has long {eyelashes}.		5337466
k:속다|be deceived	v	She was clever enough not to {be deceived} by him.		317394
k:속담|adage, old saying	n	I know the old {adage}.		12913956
k:속도|speed	n	I feel the need, the need for {speed}!		12766210
k:속마음|true feelings	n	Everyone knew Tom's {true feelings}.		6818674
k:속상하다|upset	a	I don't know what Tom is so {upset} about.	톰이 뭐 때문에 그렇게 화났는지 모르겠어.	2318341
k:속옷|underwear	n	I don't have any more clean {underwear}.		12188300
k:속이다|deceive	v	He would be the last to {deceive} you.		288760
k:속하다|belong	v	Does this book {belong} to you?	이 책은 당신 소속인가?	57052
k:손가락|finger	n	I have cut my {finger}.	나는 손가락을 베었다.	1208123
k:손가방|handbag, purse	n	Have you looked in your {handbag}?		12184714
k:손끝|fingertip	n	They took a little blood from my {fingertip}.		10665486
k:손녀|granddaughter	n	I need to speak with my {granddaughter}.		9700513
k:손님|visitor, caller	n	He let the {visitor} into the living room.		305854
k:손목|wrist	n	I broke my {wrist} when I fell on it.		279032
k:손목시계|wristwatch	n	What have you done with that {wristwatch}?		67774
k:손발|hands and feet	n	My {hands and feet} always feel cold.		6568010
k:손뼉|clap	n	You can't {clap} with just one hand.		2563315
k:손수건|handkerchief	n	Do you have a {handkerchief} for me?		9647132
k:손쉽다|easy	a	I thought it would be {easy} to do that.	난 이게 하기 쉬울 줄 알았어.	6118729
k:손자|grandson	n	I didn't know Tom was your {grandson}.		6245459
k:손잡다|hold hands	v	Let's just all {hold hands} and be friends.		5725311
k:손톱|fingernail	n	I broke my {fingernail}.		3000867
k:손해|damage	n	How much {damage} is there to the car?		680623
k:솔직하다|frank, honest	a	I haven't been {honest} with you.	지금까지 너에게 솔직하지 못했어.	3729067
k:솔직히|frankly, honestly	r	{Honestly}, Tom, I can't remember. It was more than 10 years ago.	솔직히 말이야, 톰, 난 기억이 안 나. 10년도 더 된 일이잖아.	3469919
k:솜씨|skill, dexterity	n	Do Tom and Mary have the {skill} to do that?		6512324
k:솟다|soar	v	The birds {soar} in the air.		4736908
k:송별회|farewell party	n	Are you going to Tom's {farewell party}?		3206262
k:송아지|calf	n	I've never seen a {calf} being born.		7733097
k:쇠고기|beef	n	I don't eat as much {beef} as I used to.		8359764
k:쇼핑|shopping	n	You want to come {shopping} with us?	우리랑 쇼핑 갈래?	12896303
k:쇼핑센터|shopping center	n	What time does the {shopping center} open?		11858754
k:수|number, figure	n	A human body consists of a countless {number} of cells.	인간의 몸은 수많은 세포들로 구성되어 있어.	270630
k:수건|towel	n	Can you pass me the {towel}?	수건 좀 주시겠습니까?	4573443
k:수년|number of years	n	Tom has been doing that for a {number of years}.		6238199
k:수다|prattle, chatter	n	You can't {chatter} during class.	수업시간에 떠들면 안 돼요.	13128369
k:수도|water supply, waterworks	n	They stopped the drinking {water supply}.		12655360
k:수도|capital	n	Paris is the {capital} of France.	파리는 프랑스의 수도다.	35027
k:수도꼭지|faucet, tap	n	The {faucet} hasn't been used for years.		11212202
k:수돗물|tap water	n	You shouldn't drink the {tap water} here.		6243985
k:수량|amount, quantity	n	The {amount} you gave me wasn't enough.		7123621
k:수리|repair, fixing	n	The house is old and in need of {repair}.		13585376
k:수많다|numerous	a	I've been to Australia {numerous} times.		7156967
k:수면|sleep	n	Why is Tom afraid to go to {sleep}?	왜 톰은 자는 것을 두려워할까?	3177841
k:수면제|sleeping pill	n	Have you tried taking a {sleeping pill}?		3177982
k:수명|lifespan, lifetime	n	It took him a {lifetime} to learn English.		11487578
k:수박|watermelon	n	Have you bought a {watermelon}?	너는 수박을 샀니?	52452
k:수백|hundreds	n	Strictly speaking, Chinese consists of {hundreds} of dialects.	엄밀히 말하자면, 중국어는 수백 개의 방언들로 구성되어 있어.	239509
k:수백|hundreds of	n	{Hundreds of} people eat here every day.		6699037
k:수사|investigation	n	I'd like Tom to do this {investigation}.		7735335
k:수상|prime minister	n	The {prime minister} does not know English.		11528443
k:수선|mending, repair	n	These new shoes already need {mending}.		55567
k:수속|procedure	n	You know the {procedure}, don't you?		2540325
k:수수께끼|riddle	n	This {riddle} will have to wait for now.		11223209
k:수술|surgery, operation	n	When are you going to have {surgery}?		9927163
k:수시로|frequently	r	I used to go to Boston quite {frequently}.	난 보스턴에 꽤 자주 갔었어.	6243251
k:수십|dozens	n	I met old friends by the {dozens}.		35705
k:수십|dozens of	n	He has {dozens of} books about Japan.		294353
k:수업|class, lesson	n	Tom and I had French {class} together.	난 톰이랑 같이 프랑스 수업을 들었어.	8361689
k:수영|swimming	n	Have you ever gone {swimming} with Tom?	톰이랑 한번이라도 수영하러 간 적 있어?	6343618
k:수영복|swimsuit, bathing suit	n	Do you have your {swimsuit} with you?		8969952
k:수영장|swimming pool	n	I didn't know Tom had a {swimming pool}.		6802679
k:수요일|Wednesday	n	We usually went to the zoo on {Wednesday}.	우리는 보통 수요일에 동물원에 갔다.	1826206
k:수용|acceptance	n	I want to read to you my {acceptance} speech.		8394896
k:수입|earning, income	n	I always had trouble {earning} a living.		7913165
k:수입|import	n	We {import} flour from America.	우리는 미국에서 밀가루를 수입한다.	247874
k:수입품|imports	n	They sell {imports} at that store.		67912
k:수준|standard, norm	n	His work has come up to the {standard}.		286436
k:수집|collection	n	What do you think of our {collection}?		2892552
k:수천|thousands	n	There were {thousands} of people there.		6247715
k:수천|thousands of	n	{Thousands of} people are looking for work.		9028531
k:수출|export	n	The {export} business isn't doing well.		324275
k:수학|mathematics	n	Physics is more difficult than {mathematics}.	물리는 수학보다 훨씬 더 어려워.	1499872
k:수행|fulfillment, execution	n	Work with meaning brings {fulfillment}.		12766884
k:숙녀|lady	n	This is the {lady} who wants to see you.		826042
k:숙박|lodging, staying	n	How long will you be {staying} there?	거기에 얼마나 머무르실 건가요?	8416881
k:숙박비|room charge	n	The {room charge} is 100 dollars a night.		29559
k:숙소|lodging	n	The old man went back to his {lodging}.		2755389
k:숙이다|bow, bend	v	I don't want to {bow} down to him.		285158
k:숙제|homework	n	Today, I have a lot of {homework}.	오늘 숙제가 너무 많아요.	472895
k:순간|moment	n	Take advantage of the {moment}!	그 순간을 기회로 활용하세요.	6168872
k:순간적|momentary	n	That thought was {momentary}.		1109695
k:순수하다|pure	a	Many people think it's the {pure} truth.		13339021
k:순식간|instant, moment	n	School years come and go in an {instant}.		13206994
k:순위|ranking	n	He finished with a high {ranking}.		13825712
k:순하다|meek, mild	a	She is too {meek}.		4614560
k:숟가락|spoon	n	I gave Tom a {spoon} to eat with.		8827720
k:술|alcohol, liquor	n	That would be great with some {alcohol}.		12946055
k:술잔|wineglass, wine cup	n	The lady who dropped her {wineglass} seemed embarrassed.		6230463
k:술집|bar, pub	n	Tom was at the {pub} with his friends last night.	톰은 어젯밤에 친구랑 술집에 있었어.	8416242
k:숨|breath	n	Take a deep {breath} in.	숨을 깊게 들이쉬세요.	10869967
k:숨기다|hide	v	You can {hide} in here.	여기에 숨어도 돼.	8406046
k:숨다|hide	v	I want to {hide} under a rock.	쥐구멍으로 숨고 싶어.	2819635
k:숫자|number, figure	n	I don't have her phone {number}.	나한테 그 사람 번호는 없어.	7584268
k:숲|forest	n	Wild animals live in the {forest}.	숲에는 야생동물들이 있다.	324123
k:쉬다|rest, repose	v	You really should {rest}.	넌 좀 쉬어야 해.	6099536
k:쉬다|breathe	v	Please {breathe} through your nose.	숨은 코로 쉬어라.	318197
k:쉰|fifty	n	She already looks like she's {fifty}.		12850943
k:슈퍼|supermarket, grocery store	n	What a big {supermarket}!	슈퍼마켓 진짜 크다!	24880
k:스무|twenty	n	She became a teacher when she was {twenty}.	그녀는 스무 살에 선생님이 되었다.	388588
k:스물|twenty	n	{Twenty} police have arrived on the scene.	그 현장에 경찰 스무 명이 도착했다.	72961
k:스스로|oneself	n	To know {oneself} is to know the world.		12773338
k:스스로|by oneself, for oneself	n	One should do one's homework {by oneself}.		264753
k:스웨터|sweater	n	How much do you think is this {sweater}?		5957272
k:스카프|scarf	n	How much did you pay for that {scarf}?		11679470
k:스커트|skirt	n	She doesn't like the look of the {skirt}.		7767701
k:스케이트|skate	n	I can {skate}, but not as well as Tom.		7737549
k:스케줄|schedule	n	We have nothing on our {schedule} today.		9173053
k:스키|ski	n	I'd like to learn how to {ski}.	나는 스키타는 법을 배우고 싶어.	6579321
k:스키장|ski resort	n	His hotel is near a {ski resort}.		8680663
k:스타|star	n	Tom is the {star} of the football team.	톰은 축구팀의 스타이다.	8378612
k:스타일|style	n	This skirt fits your {style} perfectly.	이 치마는 네 스타일(분위기)에 딱 맞는다.	8828101
k:스타킹|stockings, pantyhose	n	Don't forget to put on your {stockings}.		9803804
k:스트레스|stress	n	Common causes of {stress} are work and human relationships.	스트레스의 일반적 원인은 업무와 인간 관계에 있어.	51878
k:스파게티|spaghetti	n	I like the way you make {spaghetti}.		7736434
k:스포츠|sports	n	I plan on driving my {sports} car today.	나는 오늘 내 스포츠카를 운전할 계획이야.	6430925
k:슬리퍼|slipper	n	The boy lost the {slipper}.		10921665
k:슬쩍|stealthily, secretly	r	What have you two been {secretly} up to?		2659558
k:슬퍼하다|be sad	v	Please don't {be sad} any more.		54877
k:슬픔|sadness, sorrow	n	I can't describe my {sadness}.	나의 슬픔을 뭐라 표현할 수가 없네.	5737382
k:습관|habit	n	He has a bad {habit} of drinking too much wine.	그는 너무 많은 와인을 마시는 나쁜 습관을 가지고 있다.	5331123
k:습기|moisture, humidity	n	The {humidity} is very high, isn't it?	습도가 매우 높네요.	3002987
k:습도|humidity	n	The {humidity} is very high.	습도가 매우 높네요.	3002983
k:습하다|damp, humid	a	It is {damp} and cold today, isn't it?		242645
k:승객|passenger	n	She opened the {passenger} door for him.		8519196
k:승낙|approval, consent	n	I won't hire anyone without your {approval}.	너의 동의 없이는 난 아무도 고용하지 않을 것이다.	3417734
k:승리|victory	n	The {victory} is ours.	승리는 우리의 것이다.	659536
k:승용차|car	n	I think I'll buy a new {car}.	차를 바꿔야겠다.	1318679
k:승진|promotion, advancement	n	You're up for a {promotion}, aren't you?		6898919
k:승차|riding, boarding	n	He was {riding} our bus every morning.		8614458
k:승차권|ticket	n	I lost my {ticket}. What should I do?	티켓을 잃어버렸어요. 어떻하면 좋죠?	272491
k:승패|victory or defeat	n	The chances of {victory or defeat} are even.		267363
k:시|o'clock, hour	n	I get up at 6 {o'clock} every morning.	매일 아침 6시에 일어나요.	1596466
k:시|poem, poetry	n	We both love {poetry}.	우리 둘 다 시를 좋아해.	6608757
k:시각|time, hour	n	What {time} are you going to work?	몇시에 일하러 가?	2304085
k:시각|viewpoint, perspective	n	From my {perspective}, this sort of approach may not be wise.	내 시각으로 이런 식의 대처는 현명하지 않을 수도 있다.	11489679
k:시골|rural area, countryside	n	Have you ever lived in a {rural area}?		681978
k:시금치|spinach	n	Tom knows I hate {spinach}.	톰은 내가 시금치를 싫어한다는 것을 알고 있다.	6842708
k:시기|time, period	n	Almost everyone arrived on {time}.	거의 다 제 시간에 도착했다.	434192
k:시내|downtown	n	It's the last time I'm going {downtown}.		7782717
k:시다|sour	a	Don't make such a {sour} face.		41546
k:시도|try, attempt	n	Would you like to {try} doing that?	그걸 시도해보고 싶니?	8279305
k:시들다|wilt	v	This weather is making the flowers {wilt}.		11766230
k:시디|compact disc	n	She gave me this {compact disc}.		308314
k:시력|eyesight, vision	n	Tom lost his {eyesight}.	톰은 시력을 잃어버렸다.	1093248
k:시리즈|series	n	It's the first in a long {series}!		5674298
k:시멘트|cement	n	The {cement} will set in a couple of hours.		51280
k:시민|citizen	n	Are you a Canadian {citizen}?	당신은 캐나다 시민입니까?	4666071
k:시부모|parents-in-law	n	Your brother went to see his {parents-in-law}.		11669886
k:시설|facility, installation	n	This is a great {facility}.		5057507
k:시스템|system	n	We need to change the {system}.	우리는 체제를 바꿔야 한다.	4665391
k:시아버지|father-in-law	n	My {father-in-law} has an important job.		6836625
k:시야|visibility, sight	n	We watched him until he was out of {sight}.	우리는 시야 밖으로 벗어날 때까지 그를 바라보았다.	247243
k:시어머니|mother-in-law	n	She doesn't like her {mother-in-law}.		13540330
k:시외|suburbs	n	Tom grew up in the {suburbs}.	Tom은 교외에서 자랐다.	5986870
k:시월|October	n	We've been here since {October}.	우린 10월부터 여기에 있었어.	5535782
k:시인|poet	n	Tom is a pretty good {poet}.	톰은 꽤 괜찮은 시인이야.	8226748
k:시일|time, period	n	I don't have {time} for you.	너랑 있을 시간 없어.	713809
k:시작|start, beginning	n	I'm not sure where to {start}.	어디서부터 시작할지 잘 모르겠어.	2543511
k:시장|mayor	n	Do you know who the {mayor} of Boston is?		3024441
k:시장|market	n	The {market} is held every Monday.	시장은 월요일마다 열립니다.	246123
k:시절|days, the time	n	I was pretty young back in those {days}.	그 때는 꽤 어렸었는데.	7965139
k:시점|point in time	n	I really did love Tom at one {point in time}.		3722897
k:시집가다|get married	v	She's too young to {get married}.	그녀는 결혼하기엔 너무 어리다.	954977
k:시청|city hall	n	There is a large parking lot in front of the {city hall}.	시청 앞에는 큰 주차장이 있다.	7999777
k:시청|watching	n	I enjoy {watching} children play.	나는 아이들이 노는 것을 보는 게 즐겁다.	245680
k:시합|match, game	n	I watch a football {match} on television with my friend.	친구와 같이 텔레비전에서 축구시합을 봅니다.	7342160
k:시행|carrying out	n	{Carrying out} the plan was easy.		48486
k:시험|test, exam	n	I should've done better on the {test}.	시험을 더 잘 봤어야 했는데.	7965152
k:시험지|test paper	n	He carefully checked his {test paper}.		12080258
k:식구|family member	n	Which {family member} do you like the most?		13817231
k:식기|dishes, tableware	n	It seems Mom is doing the {dishes}.	엄마 설겆이 하시나 봐.	3659306
k:식량|food	n	He gave me {food} and money as well.	그는 나에게 먹을 것은 물론 돈도 주었다.	299774
k:식료품|food	n	The {food} isn't very good here.	여기 음식은 별로 좋지 않다.	280019
k:식물|plant	n	Do you know what kind of {plant} this is?		11876523
k:식빵|sliced bread	n	{Sliced bread} was first sold in 1928.		8318730
k:식욕|appetite	n	I really don't have an {appetite} today.		12407782
k:식용유|cooking oil	n	They make used {cooking oil} into soap at that factory.		68401
k:식중독|food poisoning	n	It's probably just {food poisoning}.		4013701
k:식초|vinegar	n	Have we got any {vinegar} left?		11943148
k:식품|food	n	I should have bought more {food}.	내가 먹을 것을 더 샀어야 했는데.	6868206
k:식품점|grocery store	n	I need money to go to the {grocery store}.		10249762
k:식히다|cool down	v	{Cool down} and think it over again.		433530
k:신|shoes, footwear	n	Tom wasn't able to find his {shoes}.	톰은 자기 신발을 못 찾았다.	6915574
k:신고|declaration	n	How beautiful a {declaration} of love!		2940552
k:신기하다|amazing, marvelous	a	You should have come. It was {amazing}.		6215291
k:신나다|excited	v	Tom and Mary are pretty {excited} about that.	톰이랑 메리는 그 일에 꽤 들떠 있어.	6510422
k:신념|belief, faith	n	My {belief} is that you are right.		246843
k:신랑|bridegroom	n	He is the {bridegroom}.		8935593
k:신문지|newspaper	n	This is a {newspaper}.	이것은 신문입니다.	3578020
k:신부|bride	n	You're going to be a beautiful {bride}.		2045843
k:신분|status, rank	n	Do you know his {status} in the company?		60011
k:신분증|identification card	n	Do you have your student {identification card}?		9402022
k:신비|mystery	n	Don't tell me the end of the {mystery}.	그 미스터리(불가사의)의 끝을 나에게 알려주지 말아줘.	49858
k:신상품|new product	n	A young man came for the {new product}.		265796
k:신선하다|fresh	a	{Fresh} fruit is good for your health.	신선한 과일은 당신의 건강에 좋습니다.	387571
k:신세|circumstances, condition	n	You have to know all the {circumstances}.		3217580
k:신세대|new generation	n	She belongs to the {new generation} of rock.		1047494
k:신용|confidence, trust	n	He said that he had {confidence} in her.		8515026
k:신입|newcomer	n	Are you a {newcomer}, too?		12598525
k:신입생|freshman	n	I know that Tom is a {freshman}.		7520506
k:신제품|new product	n	I was disappointed with the {new product}.		269312
k:신중|caution, prudence	n	Shall we move forward with {caution}?		12773788
k:신청|application	n	Did you get your {application} in?		12302691
k:신청서|application form	n	May I have an {application form} in Japanese?		281658
k:신호|signal	n	The {signal} turned green.	신호는 초록색으로 바뀌었어.	268840
k:신호등|traffic light	n	Take a right at the next {traffic light}.		10646839
k:신혼여행|honeymoon	n	Where are you going on your {honeymoon}?		2892767
k:신화|myth, mythology	n	That's nothing more than a {myth}.		13649097
k:실|thread	n	Where is the other end of this {thread}?		2169848
k:실내|interior of a room, indoor	n	How do you take care of {indoor} plants?		5956071
k:실력|ability, capability	n	I don't have the {ability} to do that.		6250150
k:실례|rudeness, impoliteness	n	I couldn't put up with his {rudeness}.		260640
k:실례|example, instance	n	For {example}, this is a pen.	예를 들어서, 이게 펜이다.	326004
k:실망|disappointment	n	To her {disappointment}, she was not there.		245283
k:실수|mistake	n	Do you want to know where you made your {mistake}?	네가 어디서 실수 했는지 알고싶어?	2032002
k:실시|execution, operation	n	The {execution} of the project took two months.		6866418
k:실업|unemployment	n	{Unemployment} is a major problem.	실업은 주요한 문제야.	8352117
k:실용적|practical	n	You should try to see things from the {practical} point of view.	실용적 관점으로 보려고 노력해야 할 것 같아.	319966
k:실은|in fact, to speak honestly	r	{In fact}, he even loved her.		65828
k:실장|section chief	n	The {section chief} accepted the offer.		958823
k:실제|really, actually	n	Do ghosts {really} exist?	귀신이 실제로 존재합니까?	324444
k:실제로|actually	r	I've never {actually} seen a giraffe.	난 실제로 기린을 본 적이 없어.	6812225
k:실종|disappearance, missing	n	Everyone looked for the {missing} kid.	모두 미아를 찾아 봤다.	2833951
k:실체|substance, entity	n	Tell me the {substance} of his speech.		285360
k:실패|failure	n	His {failure} has nothing to do with me.		286555
k:실험|experiment	n	I have an {experiment} I need help with.		3724259
k:싫증|boredom, weariness	n	I'm going to go crazy from {boredom}.		9453022
k:심각하다|serious, grave	a	Tom's injuries aren't very {serious}.	톰 다친 곳은 그다지 심각하지 않네.	5229976
k:심다|plant	v	Would you help me {plant} these?	이걸 심는 걸 도와줄래?	6680098
k:심리|mentality	n	You need to change your {mentality}.		8391915
k:심리적|psychological	n	I worry about his {psychological} well-being.		13011238
k:심리적|mental	n	Do Tom and Mary have {mental} problems?		6517387
k:심부름|errand	n	I went there on an {errand} for Father.		321952
k:심사|examination, evaluation	n	My brother has to take an {examination}.		251529
k:심심하다|bored	a	I didn't think Tom would get {bored}, but I was wrong.	나는 톰이 지루해할 줄은 몰랐는데, 내가 틀렸어.	6230954
k:심지어|even	r	I wasn't {even} here.	난 심지어 여기에 없었어.	2548832
k:심판|referee, umpire	n	It isn't easy to be a {referee} today.		12340214
k:심하다|severe, harsh	a	He was {severe} with his children.		297156
k:십|ten	n	It's {ten} to nine.	아홉시 십분 전이에요.	456177
k:십만|hundred thousand	n	It cost me three {hundred thousand} dollars.		13056735
k:십이월|December	n	I made a lot of money in {December}.		12931832
k:십일월|November	n	My birthday is {November} 10th.	내 생일은 11월 10일이다.	456405
k:싱싱하다|fresh	a	These apples look very {fresh}.	이 사과는 매우 신선해 보인다.	682172
k:싸우다|fight, quarrel	v	Where was Tom during the {fight}?	싸우는 동안 톰은 어디 있었는가?	9432637
k:싸움|fight, quarrel	n	I think that Tom and Mary had a {fight}.		7168087
k:싼값|low price	n	I bought this dress at a {low price}.		253723
k:쌀|rice	n	Do the people of your country eat {rice}?		763883
k:쌀쌀하다|chilly, rather cold	a	You're right, it is quite {chilly} today.		13108024
k:쌍|pair	n	Tom is wearing a {pair} of old shoes.	톰은 낡은 신발을 신고 있어.	8355640
k:쌍둥이|twin	n	I can't tell one {twin} from the other.		45620
k:썩|exceedingly, greatly	r	I thought that went {exceedingly} well.		1961413
k:썰렁하다|chilly	a	It's {chilly} this morning, isn't it?		10886101
k:쏟다|pour, spill	v	You should {pour} yourself another drink.		11654864
k:쏟아지다|spill	v	Did you {spill} something on my book?		10005492
k:쑤시다|ache	v	I {ache} all over.	온 몸이 쑤신다.	63521
k:쑥스럽다|awkward, shy	a	I don't want to make you {awkward}.		10684141
k:쓰기|writing	n	Parks are ideal for {writing}.	공원은 글을 쓰기 딱 좋은 곳이야.	545575
k:쓰다듬다|stroke, pet	v	Don't {stroke} the cat the wrong way.		1439042
k:쓰러지다|fall, collapse	v	If I {fall}, I won't be able to get up.		10798076
k:쓰레기|rubbish, trash	n	They collect our {rubbish} every Monday.	매주 월요일에 쓰레기 수거가 있습니다.	6172198
k:쓰레기통|trash can	n	The cat is sitting on the {trash can}.		10100202
k:쓰이다|be written	v	Must this letter {be written} in English?		58659
k:쓴맛|bitter taste	n	This beer has a rather {bitter taste}.		12287236
k:쓸다|sweep	v	Did you {sweep} the back of the house?		11887599
k:쓸데없이|needlessly, uselessly	r	Stop worrying yourself {needlessly}.	쓸데없는 걱정 좀 그만하세요.	11461309
k:쓸쓸하다|lonesome, solitary	a	The child is {lonesome} for its mother.		245986
k:씨|seed	n	The small {seed} became a large tree.		2761307
k:씩씩하다|brave, spirited	a	I don't think Tom and Mary are {brave}.		6517238
k:씹다|chew, masticate	v	You might as well {chew} your food well.		268666
k:씻기다|be washed, be cleaned	v	The dishes can {be washed} in half an hour.		244967
k:씻다|wash	v	Did you {wash} the dishes?	설거지 했어?	9687042
k:아|oh, ah	n	{Oh}, Mary! Tom was just looking for you.	아, 메리! 톰이 널 찾고 있었어.	2592576
k:아가|baby	n	The {baby} can stand but can't walk.	그 아기는 설 수는 있으나 걷지 못한다.	45852
k:아가씨|young lady, Miss	n	This is the {young lady} you asked to see.		3173336
k:아기|baby	n	I don't want to have a {baby}, ever.	난 아기를 안 낳고 싶어, 절대로.	3572020
k:아깝다|regrettable	a	It is {regrettable} that I can't go with you.		54521
k:아끼다|save, cut back on	v	Since I don't have a job, I can't {save} money.	일을 안하니까, 돈을 못 모으겠어.	331941
k:아나운서|announcer	n	The mother of that child is an {announcer}.		68343
k:아내|wife	n	Do you love your {wife}?	아내를 사랑하십니까?	2260545
k:아니|no, nope	n	{No}, he's not my new boyfriend.	아니야, 새 남자친구가 아니야.	1427
k:아니다|not	a	English is {not} my first language.	영어는 내 첫 번째 언어가 아니야.	460306
k:아동|child	n	I could swim well when I was a {child}.	나는 내가 어릴 때 수영을 잘할 수 있었다.	487901
k:아드님|your son	n	Have you ever heard from {your son}?		274379
k:아들|son	n	Your {son} isn't like you.	네 아들은 너를 닮지 않았다.	10004505
k:아래층|downstairs	n	I don't think that Tom was {downstairs}.		7228997
k:아랫사람|subordinate, junior	n	He's only a {subordinate}.		1237879
k:아랫집|downstairs neighbor	n	Who's your {downstairs neighbor}?		11856577
k:아르바이트|part-time job, side job	n	Do you have a {part-time job}?	너는 아르바이트를 해요?	70222
k:아름답다|beautiful, pretty	a	The woman is {beautiful}.	여자는 아름답습니다.	752469
k:아마|maybe, likely	r	{Maybe} Tom doesn't remember me.	아마 톰은 날 기억하지 않아.	3822630
k:아마도|maybe, likely	r	{Maybe} it's not as hard as it looks.	보기보다 어렵지는 않을 거야.	1533064
k:아무|anybody, anyone	n	I don't want to see {anybody} today.	나는 오늘 아무도 만나고 싶지 않다.	242926
k:아무|any	n	Are there {any} questions?	아무 질문이라도?	1553537
k:아무개|so-and-so	n	Mr {So-and-so} called today.		1370384
k:아무것|anything	n	They haven't paid me {anything} yet.	그들은 나한테 아직도 아무것도 갚지 않았는데.	3185882
k:아무래도|probably, after all	r	I will {probably} get up early tomorrow.	내익 일찍 일어날 거예요.	962002
k:아무런|any, no	n	Do you believe this has {any} use?	이게 쓸모가 있을거라고 생각해?	3627320
k:아무리|no matter how	r	{No matter how} bad you feel, don't give up.		2826615
k:아무튼|in any case, anyway	r	{Anyway}, that must have been good.	아무튼 좋았겠다.	4573421
k:아버님|father	n	How is your {father} doing lately?	당신의 아버님은 요즘 어떠십니까?	8861379
k:아빠|dad, daddy	n	{Dad} wasn't in at the time.	아빠는 그 때 집에 없었어요.	12114712
k:아쉬움|frustration, regret	n	I can understand Tom's {frustration}.		4915756
k:아쉽다|regrettable	a	I think that's very {regrettable}.		3821219
k:아시아|Asia	n	People of {Asia} must work together.		71858
k:아울러|also, besides	r	He can speak not only English, but {also} French.	그는 영어뿐만 아니라 프랑스어도 할 수 있다	7772365
k:아이고|oh my	n	{Oh my}, you're right, I didn't know that at all.		329049
k:아이디어|idea	n	I used Tom's {idea}.	톰의 아이디어를 썼어.	8398992
k:아이스크림|ice cream	n	An {ice cream}, please.	아이스크림 주세요.	12212628
k:아저씨|mister	n	You forgot your change, {mister}!		13385123
k:아주|very, so	r	Tom and Mary became {very} good friends.	톰과 메리는 아주 좋은 친구가 되었다더라.	1029882
k:아주머니|ma'am	n	I'm sorry {ma'am}, is there a problem?		4780833
k:아줌마|ma'am, auntie	n	Good morning, {ma'am}, how are you?		13885749
k:아직|yet, still	r	I can't tell you much {yet}.	아직은 많은 것을 말해 줄 수는 없어.	3200361
k:아침저녁|morning and evening	n	We run {morning and evening}.		12565473
k:아파트|apartment	n	I live in a small {apartment}.	나는 작은 아파트에 살아요.	4262909
k:아프리카|Africa	n	We don't know much about {Africa}.	우리는 아프리카에 대해서 많이는 알지 못한다.	13008079
k:아픔|pain, ache	n	Let me get you something for the {pain}.		3287259
k:아하|aha	n	{Aha}! So that's what's going on!		2258100
k:아홉|nine	n	It is already {nine} o'clock.	벌써 아홉시다.	863626
k:아홉째|ninth	n	Tell me the name of the {ninth} month.		276028
k:아흔|ninety	n	He is likely to live to be {ninety}.		288663
k:악기|musical instrument	n	Learning a {musical instrument} trains the mind.	악기를 배우는 건 정신을 훈련시킬 수 있어.	1327841
k:악몽|nightmare, bad dream	n	It was only a {nightmare}.	그냥 악몽이었어.	1585199
k:악수|handshake	n	What does your {handshake} say about you?		6911834
k:악취|odor, stink	n	The flowers give off a strong {odor}.		2254426
k:안|inside	n	Have you ever been {inside} this cave?	이 동굴 안에 들어가본 적 있어?	4016751
k:안개|fog, mist	n	{Fog} hung over the lake.	호수 위로 안개가 꼈다.	9445080
k:안내|guidance, information	n	This {information} is very important to us.	이 정보는 우리한테 많이 중요해.	8543086
k:안내서|handbook	n	This is a good {handbook}.		2017721
k:안내소|information desk	n	The {information desk} is over there.		6583349
k:안내원|guide, docent	n	{Guide} dogs help blind people.	안내견은 맹인을 돕는다.	323560
k:안내판|notice board	n	Please put this notice on the {notice board}.		12476370
k:안녕|hello, hi	n	{Hello}, how are you doing?	안녕! 잘 지내?	505657
k:안녕히|safely, in peace	r	I just want to get Tom home {safely}.		3729834
k:안되다|fail, not go well	v	It looked like you were going to {fail}.		10744555
k:안방|main bedroom	n	The {main bedroom} and the living room get the lovely morning sun.		8826804
k:안부|news, regards	n	Give my {regards} to Tom.	톰한테 안부 전해 주세요.	1852287
k:안색|complexion	n	Neither Tom nor Mary has a dark {complexion}.		7541355
k:안전|safety	n	Tom broke several {safety} rules.	톰은 안전 수칙 여러 개를 어겼다.	13996593
k:안전띠|safety belt	n	This {safety belt} will keep you from falling off.		8779375
k:안정|stability, equilibrium	n	You gave me a home and {stability}.		11819597
k:안타까워하다|feel sorry	v	I really {feel sorry} for Tom.	나는 톰한테 너무 미안해.	5840376
k:안타깝다|feeling sorry	a	I could not help {feeling sorry} for him.		285322
k:않다|do not	v	I {do not} watch television.	나는 텔레비전을 보지 않는다.	255121
k:알|egg, spawn	n	Everything that lives comes from an {egg}.		10606011
k:알다|know, understand	v	How did you {know} we were here?	우리가 여기 온 것을 어떻게 알았습니까?	1553496
k:알레르기|allergy	n	I can't have a cat because I have cat {allergy}.		11086167
k:알려지다|become known	v	The event has {become known} to the public.		47212
k:알리다|inform, tell	v	I'll {inform} Tom about our decision.	우리 결정 톰한테 알려줄게.	2540162
k:알맞다|appropriate, proper	a	I don't think that that's {appropriate}.		7226765
k:알아내다|find out	v	Tom will {find out} sooner or later.	톰은 곧 알거에요.	2641805
k:알아듣다|understand (hearing)	v	There's so much I don't {understand}.	내가 이해하지 못하는 것이 너무 많아	9688159
k:알아보다|investigate, examine	v	I'm going down now to {investigate} it.		10981477
k:알아주다|appreciate, recognize	v	I really {appreciate} all your help.	도와 주셔서 아주 고맙습니다.	1196919
k:알차다|substantial	a	I finally ate something {substantial}.		5725666
k:앓다|be sick, suffer	v	The teacher turned out to {be sick}.		45784
k:암기|learning by heart	n	{Learning by heart} is not the best way how to remember things.		4404711
k:압력|pressure	n	When the {pressure} is lower, the boiling point is lower.	압력이 낮으면, 끓는 점도 낮다.	1582790
k:앗|eek, yikes	n	{Yikes}, and he's your doctor?		6586937
k:앞날|future, days to come	n	What do you want to do in the {future}?		15992
k:앞머리|bangs	n	Do my {bangs} look good like this?		10921686
k:앞서|before, earlier	r	Have you ever been in Australia {before}?	호주에 가본 적 있어?	7191425
k:앞서다|go ahead, head	v	He was wrong to {go ahead} with the plan.		283097
k:앞쪽|front, forward	n	Tom stood in {front} of Mary.	톰은 메리 앞에 섰다.	1877552
k:애|child, kid	n	I know Tom is a lazy {kid}.	난 톰이 게으른 애라는 걸 알고 있어.	7521648
k:애쓰다|try hard	v	The reason why you failed is you didn't {try hard} enough.	네가 실패한 이유는 노력이 부족했기 때문이다.	10561127
k:애완동물|pet	n	She told me that she wanted a {pet} dog.		454414
k:애인|lover, one's beloved	n	Many people want to have a good {lover}.		13724568
k:액세서리|accessories	n	{Accessories} are sometimes important.		12169554
k:액자|picture frame	n	This is a {picture frame} made of plastic.		55844
k:앨범|album, photo album	n	But what do you think of that new {album}?		4877393
k:야|hey	n	{Hey}, you! Come here.	야, 너! 이리 와 봐.	2592855
k:야간|night	n	I didn't sleep at all last {night}.	나는 지난밤에 전혀 자지 못했다.	2811557
k:야경|night view, nightscape	n	The {night view} of Tokyo is wonderful.	도쿄는 야경이 끝내줘.	279771
k:야구|baseball	n	What's so interesting about {baseball}?	야구의 뭐가 그렇게 재미있어?	3380565
k:야근|working overtime	n	I don't plan on {working overtime} today.		11605660
k:야단|uproar, tumult	n	The whole town was in an {uproar}.		503814
k:야옹|meow	r	Do you know how to {meow} like a cat?		12753182
k:야채|vegetable	n	What's the name of this {vegetable}?		12469669
k:약|medicine, medication	n	I have to take my {medicine} every six hours.	나는 약을 여섯 시간마다 먹어야 해.	497663
k:약|about, approximately	n	The population of Canada is {about} 26 million.	캐나다의 인구는 약 2600만명이다.	63637
k:약간|little, bit	n	Tom seems a {little} dangerous.	톰은 약간 위험해 보여.	2713146
k:약간|a little, a bit	n	Can you help me {a little}?	조금 도와주실 수 있습니까?	39986
k:약사|pharmacist	n	Why does Tom want to be a {pharmacist}?		6343101
k:약속|promise, appointment	n	I kept my {promise} to him.	나는 그와의 약속을 지켰다.	4568123
k:약점|weakness, shortcoming	n	He broke them in a moment of {weakness}.		13645519
k:약품|medicine, drug	n	Tom took the {medicine} right away.	톰은 약을 바로 복용했다.	13005146
k:약하다|weak	a	Tom said he's {weak}.	톰은 자신이 약하다고 말했다.	6274684
k:약혼|engagement, betrothal	n	I'd already heard about her {engagement}.		12983780
k:약혼자|fiance, fiancee	n	I talked to my {fiance} last night.		5836116
k:얇다|thin	a	They aren't as {thin} as they used to be.		7473677
k:양|sheep	n	Is this a {sheep} or a goat?	이건 양이야 염소야?	1635342
k:양|quantity, amount	n	What {quantity} of paper do you need?		36866
k:양국|both countries	n	{Both countries} are now at peace.		325609
k:양념|seasoning	n	The {seasoning} is just right.		66735
k:양력|solar calendar	n	Ancient Egypt used a {solar calendar} with 365 days in a year.		2693495
k:양말|sock	n	I found one {sock}, but not the other.		12484239
k:양배추|cabbage	n	He wants to eat {cabbage}.		11939498
k:양보|concession, yielding	n	That isn't a {concession}.		12640495
k:양복|suit	n	Tom didn't wear a {suit} today.	톰은 오늘 정장을 입지 않았어.	5640448
k:양산|parasol	n	I'm thinking about buying a new {parasol}.		6872977
k:양식|mode, form	n	I'm in a different {mode} now.		6583624
k:양심|conscience	n	I can't, in good {conscience}, do that.		8420327
k:양옆|both sides	n	I want to hear {both sides} of the story.		6244656
k:양쪽|both sides, both parties	n	{Both sides} will have to give a little.		9083959
k:양파|onion	n	How can you cut an {onion} without crying?		9334321
k:얕다|shallow	a	That's a really {shallow} thing to say.		1488438
k:얘기|story	n	Let's hear the rest of the {story}.	이야기를 마저 들어보자.	954152
k:어|oh, uh	n	{Oh}, I don't know.	아잉 몰라요.	7668688
k:어깨|shoulder	n	I don't need you looking over my {shoulder}.		3726310
k:어느|which	n	I didn't know {which} one would be good to buy.	어느 걸 사면 좋을 지 몰랐다.	3953982
k:어느덧|already, so soon	r	I wonder if Tom has {already} left.	Tom이 이미 떠난 건지 궁금해요.	6337045
k:어느새|already, so soon	r	There's {already} a plan in place.	이미 계획이 세워져 있어요.	9640687
k:어둠|darkness, dark	n	Tom sat in the {darkness}.	톰은 어둠 속에 앉아 있었어.	1867942
k:어둡다|dark, dim	a	The night is {dark} and cold.	밤은 어둡고 춥습니다.	13123017
k:어떠하다|how (is it)	a	Are you telling me {how} to do my job?	내 일을 어떻게 하면 되는지 나한테 말하고 있는거에요?	1855181
k:어떤|what	n	{What} kind of work do you do?	어떤 종류의 일을 하세요?	954567
k:어떻다|how (is it)	a	{How} can you tell good English from bad English?	좋은 영어와 나쁜 영어는 어떻게 해서 구별할 수 있나요?	325827
k:어려움|difficulty, trouble	n	Is this the only {difficulty} in the way?		53054
k:어른|adult	n	I may look like an {adult}, but I'm not.		10283431
k:어리다|young	a	Isn't she a little {young}?	그 여자애 좀 어리지 않아?	1981465
k:어리석다|silly, stupid	a	Don't be so {silly}.	실없게 굴지마.	1209940
k:어린아이|child, kid	n	I was able to swim well when I was a {child}.	나는 내가 어릴 때 수영을 잘할 수 있었다.	487903
k:어린애|child, kid	n	I wish I were an only {child}.	내가 외동이었으면 좋았을 텐데.	3054089
k:어린이|children, kids	n	{Children} need to be fed.	어린이들은 먹어야만 한다.	4904868
k:어머님|mother	n	Can your {mother} speak French, too?	어머님도 프랑스어 하셔?	6896476
k:어색하다|awkward, embarrassing	a	Do you think this sentence is {awkward}?		6218766
k:어서|quickly	r	You should go back home, {quickly}.	너 집으로 돌아가는 게 좋을 것 같아. 어서.	8533414
k:어울리다|suit, go well with	v	Those glasses {suit} you.	이 안경이 너에게 맞다.	893827
k:어저께|yesterday	n	You talked to Tom {yesterday}, didn't you?	네가 어제 톰에게 말했지?	3182014
k:어젯밤|last night	n	I spent two hours reading a book {last night}.	나는 어젯밤에 책을 읽느라 두 시간을 보냈어.	244816
k:어지럽다|dizzy	a	I feel {dizzy} every time I get up.	일어날 때 마다 어지러워.	2147931
k:어쨌든|anyway, anyhow	r	What were you doing with him, {anyway}?		4660553
k:어쩌다|accidentally, by chance	r	I met an old friend {by chance}.	우연히 옛날 친구를 만났어.	252236
k:어쩌면|maybe, perhaps	r	{Maybe} we should talk to him.	아무래도 걔한테 말해야겠어.	3906476
k:어쩐지|somehow	r	{Somehow} or other I found his house.		255330
k:어찌나|so	r	I shouldn't have stayed away {so} long.	내가 그렇게 오랫동안에 멀리 있지 않았어야 했어.	2406510
k:어차피|in any case, after all	r	{In any case}, I'll call you tomorrow.		37639
k:어휘|vocabulary, stock of words	n	Use the {vocabulary} you already know.		11543356
k:어휴|argh, augh	n	{Argh}, I was so embarrassed today. I wore my clothes inside-out.		3060462
k:억|hundred million	n	I'm worth about a {hundred million} dollars.		8382597
k:억양|intonation, accent	n	Try to change your {intonation}.		12975328
k:억지로|reluctantly, forcibly	r	They {reluctantly} did as they were told.		7409993
k:언급|mentioning, referring	n	I don't remember you {mentioning} that.		3280388
k:언니|older sister	n	I have an {older sister}.	나에게는 누나가 있다.	9186798
k:언덕|hill, slope	n	My car stopped on the way up the {hill}.		9668355
k:언어|language	n	What {language} do you speak at home?	집에서 무슨 언어로 말해?	4806945
k:언제나|always, all the time	r	His room is {always} tidy.	그의 방은 언제나 정돈이 잘 되어 있다.	287454
k:언젠가|someday	r	I'd like to be on television {someday}.	언젠가 텔레비전에 나오고 싶습니다.	12546857
k:얻다|get, receive	v	Did you {get} anything?	뭐라도 좀 얻었어?	2881845
k:얼굴|face	n	His {face} turned white.	그의 얼굴이 창백해졌다.	285827
k:얼다|freeze	v	Did you know it's going to {freeze} today?		12910654
k:얼룩|stain, spot	n	I don't think this {stain} will come out.		7231094
k:얼른|quickly, immediately	r	He washed his hands {quickly}.	그는 손을 재빨리 씻었다.	7391770
k:얼마간|some, somewhat	n	I had {some} things to work out.	해결해야 할 일이 조금 있었다.	3728866
k:얼마나|how	r	{How} long ago did the bus leave?	그 버스가 출발한 지 얼마나 지났습니까?	35315
k:얼음|ice	n	Please give me some {ice} for the water.		2267651
k:엄마|mom	n	My {mom} likes my brother more than me.	우리 엄마는 나보다 동생을 더 좋아해.	3419611
k:엄숙하다|solemn, grave	a	It was pretty {solemn}.		5753231
k:엄청나다|enormous, colossal	a	She lives in an {enormous} house.		9739300
k:업계|industry, business circles	n	Algeria already has good {industry}.		10114644
k:업무|work, task	n	He is absorbed in his {work}.	그는 업무에 정신이 없다.	297043
k:업적|achievement	n	That's a very important {achievement}.		4529367
k:없다|not exist, not have	a	I do {not have} much time.	시간이 단지 조금밖에 없어요.	67688
k:없애다|eliminate, get rid of	v	I can't {get rid of} my cold.	감기가 안나아.	63739
k:없어지다|be gone, disappear	v	By the time you come back, I'll {be gone}.		63276
k:없이|without	r	How long can a person live {without} water?	사람은 물 없이 얼마나 살 수 있어?	5297847
k:엉뚱하다|odd, absurd	a	Let me know if you see something {odd}.		12044525
k:엉망|mess, disaster	n	I'm the one who got us into this {mess}.		6660372
k:엉터리|nonsense, absurdity	n	What you said is complete {nonsense}.	당신이 말한 것은 완전히 말도 안 된다.	1009337
k:에너지|energy, power	n	I didn't have the {energy} to do that.		9999853
k:에스컬레이터|escalator	n	They are afraid of an {escalator}.		9290998
k:에어컨|air conditioner	n	Do Tom and Mary have an {air conditioner}?		6514325
k:엘리베이터|elevator	n	Tom got off the {elevator}.	톰은 엘리베이터에서 내렸다.	1093947
k:여가|leisure, spare time	n	I don't know what to do with my {leisure}.		321733
k:여건|conditions	n	I don't want to work under these {conditions}.	나는 이러한 조건에서 일하고 싶지 않다.	2439040
k:여관|inn	n	We found a room at the {inn}.		258538
k:여기다|regard, think	v	I {think} I've got something you might want.	내가 갖고 있는 게 어쩌면 네가 원하는 것일 수도 있어.	2062970
k:여기저기|here and there	n	We looked for it {here and there}.		23156
k:여덟|eight	n	I usually sleep for {eight} hours.	난 보통 여덟 시간 정도 자.	9202977
k:여덟째|eighth	n	His office is on the {eighth} floor.		286528
k:여드름|acne	n	She made fun of my {acne}.		2238894
k:여든|eighty	n	He is {eighty} years old.	여든이세요.	9336022
k:여러|several, many	n	I read {several} books a week.	난 일주일에 책을 여러 권 읽어.	8560376
k:여러분|everyone, everybody	n	{Everyone}, please show more courage.	여러분, 조금만 용기를 내주세요.	12385889
k:여럿|many, several	n	I have {many} French-speaking friends.	저에게는 프랑스어를 말하는 많은 친구들이 있습니다.	6845191
k:여름철|summer, summertime	n	How often did you go swimming last {summer}?	작년 여름에 몇 번이나 수영을 하러 갔었습니까?	244690
k:여름휴가|summer vacation	n	Where do you want to go this {summer vacation}?	이번 여름 휴가 때 어디 가고 싶어?	2794687
k:여보세요|hello, hi	n	He said {hello} to the woman.	그는 그 여자에게 인사를 건넸다.	383529
k:여섯|six	n	It will be ready by {six} this evening.	저녁 여섯 시까지는 준비될 거에요.	242635
k:여섯째|sixth	n	What day of the week is the {sixth}?		12022820
k:여성|woman	n	Who is that old {woman}?	저 늙은 여성은 누구인가?	67781
k:여유롭다|relaxed, easygoing	a	Look how happy and {relaxed} everyone is.		8409272
k:여인|woman, lady	n	This {woman} is very good looking.	이 여자 엄청 예쁘다.	1585198
k:여자|woman	n	She's a self-made {woman}.	그녀는 자수성가한 여자다.	2569141
k:여전히|still, as before	r	Are you {still} angry with me?	아직도 화났어?	2462034
k:여학생|female student	n	That {female student} is American.		2771164
k:여행|travel, trip	n	I like to {travel} alone.	나는 혼자 여행하는 것을 좋아해.	252478
k:여행사|travel agency	n	I'm looking for a {travel agency}.		8561799
k:여행지|travel destination	n	How do you choose your next {travel destination}?		11892570
k:역사|history	n	I'm really not interested in {history}.	역사에는 전혀 흥미가 없어.	2539445
k:역사가|historian	n	What kind of {historian} are you?		4011729
k:역사적|historical	n	What's your favorite {historical} movie?		906773
k:역사적|historic	n	Tomorrow will be a {historic} day.		8231378
k:역시|also, as well	r	I {also} want to be happy.	나도 행복하고 싶다.	3824173
k:역할|role, part	n	You need to accept your {role}.	넌 너의 역할을 받아들일 필요가 있어.	1586720
k:연|year	n	I don't know where Tom will live next {year}.	난 톰이 내년에 어디에 살 것인지는 모르겠어.	7610621
k:연간|annual, yearly	n	We always look forward to Tom's {annual} visit.		2450123
k:연결|connection	n	It has some {connection} to the problem.		12206777
k:연고|ointment	n	She put some of the {ointment} on her hands.		1168027
k:연관|relation, connection	n	What happened with your {relation} with him?		9131511
k:연구|research, study	n	The {study} lasted a little over three years.	그 연구는 3년 조금 넘게 계속되었다.	9838045
k:연구소|research institute	n	The {research institute} was established in the late 1960s.		48205
k:연구실|laboratory, office	n	This {laboratory} is where we work every day.	이 실험실은 우리가 매일 일하는 곳이다.	13575946
k:연구원|institute	n	He was my best friend at the {institute}.		12894520
k:연구자|researcher	n	My grandfather was a {researcher}.		11894990
k:연기|smoke	n	I was able to see the {smoke} from here.		253452
k:연기자|actor, actress	n	I've never heard of this {actor}.	이 배우는 들어본 적이 없다.	56631
k:연락|contact	n	I tried, but I wasn't able to {contact} him.	해 보기는 했는데 연락은 잡히지 않았어.	10816676
k:연락처|contact information	n	This is my {contact information}.	이게 제 연락처입니다.	11238385
k:연령|age	n	My son is small for his {age}.	내 아들은 또래에 비해 키가 작아.	274439
k:연못|pond	n	There is little water in the {pond}.	연못에 물이 거의 없어.	45114
k:연설|speech, address	n	Do you have to make a {speech}?	연설을 해야 하나요?	246621
k:연세|age	n	He looks old for his {age}.	톰은 나이에 비해 늙어 보여.	292584
k:연습|practice	n	I am busy this week because I {practice} driving.	이번 주는 운전연습을 하느라고 바빠요.	3120701
k:연애|romance, courtship	n	There is no room for {romance} in my life.		5644328
k:연예인|entertainer	n	She's an {entertainer}, isn't she?		8528102
k:연장|extension, prolongation	n	They built an {extension} to the office.		306753
k:연주회|concert, recital	n	What time is the {concert}?	그 연주회는 몇 시에 시작하니?	54822
k:연체|overdue, arrearage	n	The train is 30 minutes {overdue}.		326193
k:연체료|late fee	n	Is there a {late fee}?	지각비가 있나요?	11104364
k:연필|pencil	n	Can you give me a {pencil}?	연필 좀 줄 수 있어?	13889811
k:연합|union, association	n	There is no chance of a {union} between the two countries.	이 두 나라가 연합할 가능성은 없다.	44641
k:연휴|consecutive holidays	n	Next Monday and Tuesday are {consecutive holidays}.		328045
k:열|ten	n	Today, we turn {ten} years old.	오늘부로 우리는 열살이 되네.	464274
k:열|fever	n	I caught a cold, and I have a {fever}.	감기에 걸려서 열이 나.	319756
k:열기|heat, hotness	n	I wonder how long this {heat} will last.		9460391
k:열리다|open, be opened	v	What time do you {open}?	몇 시에 문을 열어요?	631033
k:열매|fruit, berry	n	He eats nothing other than {fruit}.	그는 과일 외에는 아무것도 먹지 않았다.	1362583
k:열심히|hard, diligently	r	If you study {hard}, you'll pass the exam.	공부를 열심히 하면 시험에 통과할 거야.	5137178
k:열정|passion	n	You really have a {passion} for food.		15983
k:열째|tenth	n	Today is what, the {tenth} already?		13504127
k:열차|train	n	I missed the {train} by two minutes.	나는 2분 차이로 열차를 놓쳤다.	259781
k:열흘|ten days	n	It took me {ten days} to get over my cold.		261582
k:염색|dyeing	n	When did you start {dyeing} your hair?		6436140
k:엽서|postcard	n	I'm going to write a {postcard} to Tom.	나는 톰에게 엽서를 쓸 거야.	6335898
k:영|zero	r	I had no money, I had to start from {zero}.		13873810
k:영국|England	n	A week from today, I'll be in {England}.	오늘부로 일주일 후, 난 영국에 있을 거야.	498114
k:영리하다|clever, bright	a	I think Kate is also a {clever} person.	케이트도 영리한 사람인 것 같아.	62671
k:영상|picture, image	n	Do you have the {picture}?	사진 갖고 있어?	2645535
k:영양|nutrition, nutrient	n	You should pay more attention to {nutrition}.		2961432
k:영어|English	n	I speak Japanese, {English}, and French.	저는 일본어, 영어, 프랑스어를 할 수 있습니다.	259822
k:영업|business	n	That would be a good {business} for you.		12179708
k:영역|territory, domain	n	He wanted even more {territory}.		803014
k:영웅|hero	n	I think Tom is a {hero} for what he did.		8813634
k:영원|eternity	n	Live not for time but for {eternity}.		5785976
k:영원히|eternally, everlastingly	r	I'm {eternally} grateful to you for that.		13423379
k:영향|influence	n	In no way did I want to {influence} you.		11828471
k:영혼|soul, spirit	n	Open a book and it will open your {soul}.		1012341
k:영화감독|movie director	n	Who's your favorite {movie director}?		908726
k:영화관|movie theater	n	Why don't you go to the {movie theater}?		10806713
k:옆|side	n	This building looks large from the front, but not from the {side}.	그 건물은 앞에서 보면 커 보이지만 옆에서 보면 그렇지 않다.	59442
k:옆집|house next door	n	Who lives in the {house next door}?		325942
k:예|old times	n	Let's get together and talk about {old times}.		266448
k:예|example	n	Could you give us an {example}, please?		3154047
k:예|politeness, courtesy	n	We look up to him because of his {politeness}.		262255
k:예감|premonition, presage	n	My {premonition} turned out to be right.		1311911
k:예고|previous notice	n	My cousin took me by surprise by coming without {previous notice}.		65947
k:예금|deposit, making a deposit	n	I want to {deposit} some money.		324789
k:예방|prevention	n	This is Fire {Prevention} Week.		242104
k:예보|forecast	n	The weather {forecast} was right.	일기예보가 맞았어.	278892
k:예비|reserve, stock	n	We should hold some food in {reserve}.	음식을 좀 남겨 놓아야 해요.	262782
k:예쁘다|pretty, beautiful	a	She is very {pretty}.	그녀는 정말 예쁘다.	311741
k:예산|budget	n	That looks like it's out of our {budget}.		10004470
k:예순|sixty	n	You'll get your money in {sixty} days.		10922932
k:예술|art	n	When are you going to work on your {art}?		6583728
k:예술가|artist	n	He is a famous {artist}.	그는 유명한 아티스트다.	304450
k:예술적|artistic	n	You don't seem to be as {artistic} as Tom.	넌 톰처럼 예술적으로 보이지는 않네.	6667141
k:예외|exception	n	I don't think we can make an {exception}.		2808218
k:예의|courtesy, manners	n	She didn't have time for {courtesy}.		7913066
k:예절|courtesy, manners	n	Very well, thank you for your {courtesy}.		10006158
k:예정|plan, expectation	n	I don't {plan} to go back to Boston.	나는 보스턴으로 돌아갈 계획이 없어.	8405289
k:예측|prediction	n	Would anybody like to make a {prediction}?		2026630
k:예컨대|for instance, such as	r	Take, {for instance}, your family problems.		40773
k:옛날|past, ancient times	n	It's a thing of the {past}.	이건 과거의 일이야.	3059868
k:옛날이야기|old story	n	My father told me an {old story}.		6258362
k:오|oh, ah	n	{Oh}, no! What am I going to say to Tom?		2745273
k:오|five	n	She has {five} older brothers.	그 여자는 오빠가 다섯명 있어.	308757
k:오가다|come and go	v	People {come and go} as they want.		5485103
k:오락|entertainment	n	There's no {entertainment} in the countryside.	시골에는 오락이 없다.	1771686
k:오락실|game arcade	n	He's playing at the video {game arcade}.		12926416
k:오래|long	r	It was not {long} before he got well.	그가 괜찮아지기까지 오래 걸리지 않았다.	294948
k:오래도록|long	r	We didn't expect it to take this {long}.	이렇게 오래 걸릴 줄은 몰랐어.	1893899
k:오랜|long	n	{Long} time no see!	오랜만이에요!	1230521
k:오랫동안|for ages	n	I have not seen you {for ages}.		259509
k:오렌지|orange	n	It's a cat, and an {orange} one at that.		11288165
k:오로지|solely, exclusively	r	One cannot live {solely} on air and love.		2951354
k:오르다|go up, get on	v	I don't want to {go up} there.		2012935
k:오른발|right foot	n	I couldn't move my {right foot}.		4665341
k:오른손|right hand	n	What do you have in your {right hand}?		2479358
k:오리|duck	n	Have you ever walked like a {duck}?		1728035
k:오빠|elder brother	n	He is rich while his {elder brother} is poor.		288114
k:오십|fifty	n	I will already be {fifty} next year.		8205276
k:오염|pollution, contamination	n	There is a lot of {pollution} in this city.		5991261
k:오이|cucumber	n	This {cucumber} is very long!		7794269
k:오전|morning	n	I get up every {morning} at six o'clock.	매일 아침 6시에 일어나요.	10953993
k:오직|just, only	r	This grocery store {only} sells organic food.	이 슈퍼마켓에선 오직 유기농 음식만 팔아.	4190431
k:오징어|squid	n	I want to eat {squid} this evening.		6007766
k:오토바이|motorcycle	n	I don't know how much this {motorcycle} is.	나는 이 오토바이가 얼마인지 모른다.	61300
k:오페라|opera	n	Do you want to go to the {opera} with me?		2026352
k:오피스텔|studio apartment	n	Tom lives in a {studio apartment}.		7451961
k:오해|misunderstanding	n	Tom came too early because of a {misunderstanding}.	톰은 오해 때문에 너무 일찍 왔어.	2774064
k:오후|afternoon	n	I'm going to be at home this {afternoon}.	난 오후에는 집에 있을려고.	6659978
k:오히려|on the contrary	r	You are young. I, {on the contrary}, am very old.		16013
k:옥수수|corn, ear of corn	n	Would you like some {corn}?		10054271
k:온|all, entire	n	I'm sore {all} over.	온 몸이 쑤신다.	1936577
k:온갖|all kinds of	n	There are {all kinds of} people in the world.		400565
k:온도|temperature	n	The {temperature} is rising.	온도가 올라가고 있다.	1662854
k:온라인|online	n	Where are you when you aren't {online}?		13684558
k:온몸|whole body	n	Does your {whole body} hurt, too?		13895517
k:온종일|all day	n	I haven't had anything to eat {all day}.		2192212
k:온종일|all day, the whole day	n	Did they have to stay there {all day}?		305414
k:온통|entirely, wholly	r	We're not {entirely} sure what happened.		2953925
k:올라가다|go up, rise	v	Come on, let's {go up}!		1506267
k:올라오다|come up, rise	v	Can you {come up} to my room and help me?		3096323
k:올리다|increase, raise	v	I asked my boss for a pay {increase}.		258384
k:올림픽|Olympics	n	There's a lot of money in the {Olympics}.		12613161
k:올바르다|proper, honest	a	I think that it's not {proper} to do that.		6243260
k:올여름|this summer	n	I want to know what you did {this summer}.		71441
k:올해|this year	n	We had a very hot summer {this year}.		243083
k:옮기다|move, take	v	Let's {move} the bed.	침대를 옮기자.	2007780
k:옳다|right, righteous	a	Tom was {right} about one thing.	톰은 한가지에 대해 옳았다	3723788
k:옷걸이|clothes hanger, hanger	n	Give me a {hanger}, please.		13565216
k:옷장|wardrobe	n	Everything in this {wardrobe} can go.		10520301
k:옷차림|outfit, attire	n	What do you think about this {outfit}?	이 겉옷 어떻게 생각해요?	4368168
k:와|wow	n	{Wow}! It's been a long time.	와! 이게 얼마 만이야.	417020
k:와이셔츠|dress shirt	n	Where's my white {dress shirt}?		10758795
k:와인|wine	n	Tom doesn't drink {wine} very often.	톰은 와인을 그렇게 자주 마시지는 않는다.	11104406
k:완벽|perfection	n	There's no such thing as {perfection}.		4765996
k:완성|completion	n	This building is near {completion}.		59444
k:완전히|completely, perfectly	r	You {completely} ignored me.	넌 날 완전히 무시했어.	3377135
k:왕|king	n	The queen stood by the {king}.	왕비가 왕 곁에 서 있었다.	14103242
k:왕복|round trip	n	A {round trip} to your place takes an hour.		6918906
k:왜|why	r	Can you tell me {why} Tom is doing that?	톰이 왜 저러는지 말해 줄 수 있어?	2436264
k:왜냐하면|because, since	r	We must call the doctor {because} I am sick.	나 아파서 의사를 불러야겠어.	3259481
k:왠지|somehow	r	I hope I'll be able to help you {somehow}.		12056744
k:외과|surgery	n	My father is going to have {surgery}.		11834479
k:외교|diplomacy	n	French was the language of {diplomacy}.		1628258
k:외교관|diplomat	n	He worked as a {diplomat} for many years.		1589742
k:외국|foreign country	n	Have you ever been to a {foreign country}?	외국에 나가본 적 있어?	69531
k:외국어|foreign language	n	Living abroad is the best way to learn a {foreign language}.	해외에서 사는 것은 외국어를 배우기에 최선의 방법이다.	21946
k:외국인|foreigner	n	You're a {foreigner}? Where are you from?		7063359
k:외로움|loneliness	n	I also often experience {loneliness}.		4806565
k:외롭다|lonely, solitary	a	Did you know Tom was {lonely}?	톰이 외롭다는 걸 알고 있었어?	3738909
k:외면|ignoring, turning away	n	I don't know why Tom is {ignoring} me.		6245300
k:외부|outside, exterior	n	It was raining {outside}.	밖에 비가 내리고 있었다.	10997006
k:외식|eating out	n	{Eating out} is something that I don't do very often.	외식은 내가 그렇게 자주 하는 것이 아니다.	9689416
k:외우다|memorize	v	You have to {memorize} this sentence.	문장을 외워야 합니다.	1577806
k:외출|going out	n	We're {going out} for lunch. Why don't you come along?	우리, 점심 먹으러 나갈 건데 같이 갈래?	249070
k:외치다|cry out, shout	v	You don't have to {cry out}. I can hear you.		41484
k:외투|coat, overcoat	n	The girl in a blue {coat} is my daughter.	파란색 코트를 입고 있는 여자아이는 제 딸입니다.	34116
k:외할머니|maternal grandmother	n	My {maternal grandmother} was born in Australia.		8405301
k:외할아버지|maternal grandfather	n	This is his {maternal grandfather}.		4287167
k:왼발|left foot	n	He hurt his {left foot} when he fell.		301898
k:왼손|left hand	n	What's that you have in your {left hand}?		4135405
k:왼편|left side	n	The door on the {left side} will be open.		7960964
k:요|mattress, sleeping mat	n	You want to see my new {mattress}?		14020041
k:요|this	n	Please explain {this} sentence to me.	이 문장을 설명해 주세요.	60278
k:요가|yoga	n	How old were you when you took up {yoga}?		7759674
k:요구|request, demand	n	I didn't {request} you to do that.		327127
k:요구르트|yogurt	n	How much {yogurt} do you want me to buy?		6435785
k:요금|fare, fee	n	How much is the {fare}?	요금이 얼마입니까?	13188507
k:요리|cooking	n	Do you like {cooking}?	요리 좋아해요?	953202
k:요리법|recipe	n	This is the {recipe} that I told you about.		10363497
k:요리사|cook, chef	n	Tom is a very good {cook}.	톰은 실력이 좋은 요리사다.	4081904
k:요새|these days, nowadays	n	Tom has been rather busy {these days}.	톰은 요즘 들어 꽤 바빴다.	6254152
k:요약|summary, summing-up	n	Give me a {summary} of the book.		8136722
k:요인|factor, cause	n	I don't think that that's a {factor}.		7226777
k:요즈음|nowadays, these days	n	Can you tell me where you are {nowadays}?		12925386
k:요즘|nowadays, these days	n	Cars built {nowadays} are different from the ones built in the 70's.	요즘 자동차들은 70년대의 자동차들과는 다르다.	7148571
k:요청|request, appeal	n	He said nothing as to my {request}.		298012
k:욕|foul language	n	Please stop using {foul language} around children.		10817981
k:욕망|desire, craving	n	I have no {desire} to do that right now.		10802317
k:욕실|bathroom	n	May I go to the {bathroom}?	화장실에 가도 괜찮을까요?	517397
k:욕심|greed, desire	n	He let his {greed} get the better of him.		298446
k:용|dragon	n	Have you ever seen a {dragon}?		12896358
k:용감하다|brave, courageous	a	I didn't think Tom would be so {brave}.		6664040
k:용건|business, things to do	n	I don't want to do {business} with Tom.		8123437
k:용기|courage, guts	n	I didn't have the {courage} to do that.		6113178
k:용돈|pocket money, allowance	n	How much {pocket money} do your parents give you?		5845921
k:용서|forgiveness	n	Tom asked Mary for {forgiveness}.	톰이 메리한테 용서해달라고 부탁하더라.	2796174
k:용어|term, terminology	n	There has to be a {term} for everything.		11741546
k:용품|goods, articles	n	The {goods} were sent out yesterday.		318490
k:우기다|insist, persist	v	Why would Tom {insist} that Mary do that?		6123984
k:우동|udon	n	Would you like to eat some {udon}?		1771901
k:우려|worry, concern	n	I didn't want Tom to {worry} about that.		6243408
k:우리|we, our	n	{We} talked over the phone.	우리는 전화로 대화했다.	249101
k:우리나라|our country	n	{Our country} has a rich history.	우리나라는 아름다운 역사를 지니고 있다.	1789179
k:우선|priority, preference	n	I'm not sure that's a {priority}.		11867371
k:우선|first of all	n	{First of all}, I want to tell you this.		276035
k:우수|excellence, superiority	n	I admit her {superiority} to others.		308407
k:우습다|funny	a	I didn't think what Tom did was {funny}.		6243417
k:우승|victory, championship	n	It's a nice {victory}, but it's not over yet.		3320216
k:우아하다|elegant, graceful	a	Where did you buy these {elegant} shoes?		13798103
k:우연|chance, accident	n	I knew that it wasn't an {accident}.	그게 우연이 아니었다는 것을 알고 있었어.	8264564
k:우연히|by chance, by accident	r	Didn't you see her {by chance} yesterday?		2156879
k:우정|friendship	n	I hope that this is the beginning of a beautiful {friendship}.	이게 아름다운 우정의 시작이길 바라.	8296962
k:우주|the universe	n	Our world is only a small part of {the universe}.		28881
k:우체국|post office	n	You can buy stamps at any {post office}.	우표는 어느 우체국에서라도 살 수 있습니다.	272462
k:우체통|postbox	n	I looked around for a {postbox}.		12438902
k:우편|mail	n	A book came for you in the {mail} today.		681413
k:우편물|mail	n	Is there any {mail} for me this morning?		62599
k:우편함|mailbox	n	Take everything out of the {mailbox}.		13582010
k:우회전|right turn	n	The car made a {right turn} over there.		46848
k:운|fate, destiny	n	I know that Tom doesn't believe in {fate}.		7170694
k:운동|exercise	n	I don't {exercise} a lot these days.	요즘에는 운동을 별로 안 해요.	1256117
k:운동복|sportswear, sweat suit	n	Does Tom often wear {sportswear}?		12114779
k:운동선수|sportsman, athlete	n	Tom is a great {sportsman}.		6787953
k:운동장|playground, sports field	n	He's at the {playground} with his friends.		5823012
k:운동화|running shoes, sneakers	n	Do you have {running shoes}?		11892842
k:운명|fate, destiny	n	I know Tom doesn't believe in {fate}.		2376195
k:운반|transportation, conveyance	n	How is public {transportation} in Japan?		10066819
k:운전|driving, operation	n	You should've been doing the {driving}.	운전하고 있었어야지.	8069859
k:운전기사|driver	n	I know that Tom is a very good {driver}.		7516529
k:운전면허|driver's license	n	Don't you have a {driver's license}?	운전 면허 없으세요?	3362172
k:운전사|driver, operator	n	I know Tom is a better {driver} than me.		7516707
k:울음|crying	n	Upon hearing the news, she broke down {crying}.	그녀는 그 소식을 듣자마자 울음을 터뜨렸다.	388690
k:움직이다|move, budge	v	I don't want to {move}.	움직이기 싫어.	6666960
k:웃기다|funny, make laugh	v	I don't think that this is very {funny}.		7231471
k:웃어른|elders, senior	n	You have to respect your {elders}.	어른들을 존경해야한다.	1869539
k:웃음소리|sound of laughter	n	The wind carried the {sound of laughter}.		11729397
k:워낙|too, excessively	r	I'm {too} tired to walk any more.	피곤해서 더 이상 걸을 수 없어.	317812
k:원래|originally, primarily	n	His father is from Algeria {originally}.		8299990
k:원리|principle, fundamental	n	For me, this is a matter of {principle}.		10669622
k:원숭이|monkey	n	The {monkey} came down.	원숭이가 내려왔다.	53937
k:원인|cause, reason	n	The {cause} of the fire is unknown.	화재의 원인은 알려지지 않았어.	3735154
k:원하다|want, wish	v	What do you {want} for Christmas?	너 크리스마스에 뭘 원해?	2014383
k:월|month	n	How much does he earn per {month}?	그 남자 월급이 얼마야?	1527380
k:월급|salary, monthly wage	n	My {salary} is 300,000 yen.	내 월급은 30만엔이다.	2950861
k:월드컵|World Cup	n	When is the next {World Cup}?	다음 월드컵은 언제입니까?	10075786
k:월세|monthly rent	n	How much is the {monthly rent} for this place?		7593085
k:월요일|Monday	n	I didn't go to school last {Monday}.	나는 지난 월요일에 학교에 가지 않았다.	1042300
k:웬일|what happened	n	Do you know {what happened}?	무슨 일인지 알고 계신가요?	25167
k:위대하다|great	a	Today will once again be remembered as a {great} day for us.	오늘은 다시 한 번 우리에게 위대한 날로 기억 될 것 입니다.	10151392
k:위로|consolation, comfort	n	That was our only {consolation}.		3752972
k:위반|violation	n	I didn't know it was a {violation}.		5726481
k:위아래|up and down	n	She was looking at us {up and down}.		2687503
k:위원회|committee, commission	n	I was the only woman on the {committee}.		11153289
k:위쪽|upper part, upward	n	The {upper part} of the mountain is covered with snow.		30211
k:위층|upper floor	n	My room is on the {upper floor}.		9360458
k:위치|location, situation	n	Nothing was found at this {location}.		10890094
k:위험|danger, hazard	n	That will put you in {danger}.	그러면 네가 위험해져.	43004
k:위험성|peril, dangerousness	n	Many wild animals are in {peril} of losing their lives.		274942
k:위협|threat, menace	n	We think that there is still a {threat}.		7136410
k:유난히|unusually, especially	r	It is {especially} cold this morning.	오늘 아침은 유독 춥다.	242223
k:유도|inducement, guidance	n	We're looking for some {guidance}.		11962465
k:유람선|cruise ship	n	Have you ever been on a {cruise ship}?		1963069
k:유럽|Europe	n	Have you ever been to {Europe}?	유럽에 가본 적 있어?	241898
k:유료|paid, fee-charging	n	I don't get {paid} very much to do that.		6246890
k:유리|advantageous	n	This could be {advantageous} to you.		11535041
k:유리|glass	n	The {glass} was broken by someone.	유리컵이 누군가에 의해 부서졌다.	5141991
k:유리창|window glass	n	She placed her hand on the {window glass}.		12768546
k:유머|humor, joke	n	It was nothing but a {joke}.	농담일 뿐이야.	42636
k:유명|famous	n	Her uncle is a {famous} doctor.	그녀의 삼촌은 유명한 의사입니다.	308970
k:유산|inheritance	n	What {inheritance} are you talking about?		6376540
k:유적지|historic site	n	A large number of people visit the {historic site}.		275770
k:유창하다|fluent	a	Do you think Tom is {fluent} in French?		8415693
k:유치원|kindergarten	n	I went to the same {kindergarten} as Tom.		10365371
k:유치하다|childish	v	You were very {childish} when you were younger.	너는 어릴 때 정말 유치했었어.	13997718
k:유통|distribution	n	The {distribution} of this product is a little slow.		9967775
k:유학|studying abroad	n	One of my friends is {studying abroad}.		4300494
k:유학생|international student	n	Mary is an {international student}.		6691456
k:유행|trend, fashion	n	I'm seeing a {trend} here.	나는 여기서 유행(경향)을 본다.	2545921
k:유형|type, category	n	What is your blood {type}?	네 혈액형이 뭐지?	372352
k:육|six	n	Come here at {six}, not before.	여섯시에 여기로 와, 그 전엔 말고.	326482
k:육군|army	n	I've been in the {army} for three years.		8440624
k:육십|sixty	n	I should think she is over {sixty}.		310197
k:육지|land	n	Does John know that you're on his {land}?		13824031
k:으악|eek, yikes	n	{Yikes}, how cold it is!		9663467
k:은|silver	n	{Silver} is worth less than gold.	은이 금보다 가치가 낮아.	8533311
k:음력|lunar calendar	n	In China, they celebrate New Year by the {lunar calendar}.		277480
k:음료|drink, beverage	n	What's Tom's favorite {drink}?	톰이 가장 좋아하는 음료는 뭐야?	6439038
k:음성|voice	n	I heard Tom's {voice}.	톰 목소리를 들었어.	2360790
k:음식|food	n	What kind of {food} do you usually cook?	어떤 종류의 음식을 주로 요리하세요?	4228302
k:음식물|food	n	Have you ever tried Japanese {food}?	일본 음식을 먹어본 적이 있나요?	3121931
k:음식점|restaurant, diner	n	This {restaurant} is busier on Saturdays.	이 음식점 토요일에는 더 붐벼.	2046888
k:음악가|musician	n	He must be a {musician}.	그 사람은 틀림없이 음악가일 거야.	8533255
k:음악회|music concert	n	We met each other at a classical {music concert}.		5966561
k:음주|drinking (alcohol)	n	You have to stop {drinking}.	당신은 그만 마셔야 한다.	1079088
k:응|yes	n	{Yes}, that's what I mean.	그래, 그게 내가 말하려던 것이었어.	7733548
k:응답|response	n	We need to come up with a {response}.		9525365
k:응시|taking an exam	n	He'll be {taking an exam} next week.		304584
k:응원|cheering	n	They never get tired of {cheering}.		10251680
k:의견|opinion	n	What's your {opinion} on that?	그것에 대한 당신의 의견은 무엇인가?	5094806
k:의논|discussion, consultation	n	Can we have a {discussion} about this?		6104451
k:의도|intention, purpose	n	I think it is his {intention}.	그것이 그의 목적이라고 생각해요.	7999698
k:의무|duty, responsibility	n	You must do your {duty}.	너는 네 의무를 다해야 한다.	20031
k:의무적|mandatory	n	It's not {mandatory} for us to do it that way.		9052378
k:의미|meaning, sense	n	Her words have a deeper {meaning}.	그녀의 말에는 깊은 의미가 담겨있다.	1226768
k:의사|doctor, physician	n	I thought that Tom was a {doctor}.	톰이 의사인 줄 았았다.	7172744
k:의상|clothes, garment	n	They don't have money for new {clothes}.		8808514
k:의식|consciousness	n	She almost lost {consciousness}.		9411032
k:의식|ceremony, function	n	The {ceremony} will take place tomorrow.		48757
k:의심|doubt, suspicion	n	I {doubt} Tom can do that without some help.	톰이 도움 없이 그걸 잘 해낼 수 있을지 모르겠다.	7514158
k:의외|unexpected	n	They just might do something {unexpected}.		4497517
k:의자|chair, stool	n	A cat was sitting on the {chair}.	고양이 한 마리가 의자 위에 앉아 있다.	35822
k:의존|dependence, reliance	n	We need to reduce our {dependence} on foreign oil.		11603037
k:의지|leaning, support	n	Tom is going to need some {support}.	톰은 도움이 좀 필요할 거야.	6437018
k:이|tooth	n	Did that help your {tooth}?		13437457
k:이|this	n	The students of {this} school are kind.	이 학교의 학생들은 친절하다.	59934
k:이거|this	n	I don't like {this}.	나는 이거 안 좋아해.	55767
k:이것|this	n	{This} is a very old book.	이것은 엄청 오래된 책이다.	55529
k:이곳|here	n	He left {here} a few days ago.	그는 며칠 전 이곳을 떠났다.	288470
k:이곳저곳|here and there	n	She looked for her bag {here and there}.		314644
k:이국적|exotic	n	What's the most {exotic} food you've tried?		12784250
k:이기다|win, beat	v	Tom said he knew that Mary wouldn't {win}.	톰은 메리가 이기지 못하리라는 것을 알았다고 말했다.	6355913
k:이기적|selfish	n	It is true that she is pretty, but she is {selfish}.	그사람이 예쁘다는 것은 사실이지만 근데 좀 이기적이야.	21690
k:이기적|selfish, self-centered	n	I don't think Tom and Mary are {selfish}.		6515157
k:이끌다|lead, guide	v	This would not {lead} to anything good.		10626207
k:이날|this day, that day	n	I couldn't speak well {that day}.		44596
k:이내|within, less than	n	This work must be done {within} a week.		13872847
k:이념|ideology	n	Science and {ideology} don't go together.		8172927
k:이달|current month	n	What is the {current month}?		9849476
k:이때|this time, this moment	n	Where will you be {this time} tomorrow?		68905
k:이런|this, such	n	{This} book is easy for me to read.	이 책을 읽는 것은 나에게 쉽다.	56938
k:이런저런|this and that	n	You have your choice between {this and that}.		56063
k:이렇다|so, like this	a	Why is French {so} difficult?	어째서 프랑스어는 이렇게나 어려울까?	3174092
k:이력서|curriculum vitae	n	How does one write a good {curriculum vitae}?		6177888
k:이론|theory	n	I think I have a {theory} about that.		1378
k:이롭다|beneficial, helpful	a	It is {beneficial} to have good friends.		9992947
k:이루어지다|be achieved, come true	v	Dreams sometimes {come true}.	꿈은 가끔 이루어져.	322760
k:이룩하다|achieve, accomplish	v	We have a lot more we need to {achieve}.		5618298
k:이르다|arrive, reach	v	I'll try my best to {arrive} early.	빨리 도착해 보도록 최선을 다하겠습니다.	3608018
k:이르다|early, premature	v	I wonder whether Tom left {early}.	톰이 일찍 떠났는지 궁금하네.	6336677
k:이름표|name tag	n	You can put your name on a {name tag}.		681541
k:이마|forehead	n	He kissed his daughter on the {forehead}.	그는 그의 딸 이마에 뽀뽀를 했다	304027
k:이메일|e-mail, electronic mail	n	You wrote to me last week by {e-mail}.		7563467
k:이모|aunt	n	How long will you stay with your {aunt}?		36868
k:이미|already	r	I {already} know you did that.	네가 그것을 했다는 것을 이미 알고 있다.	6353343
k:이미지|image	n	What does this {image} make you think of?		5619092
k:이발|haircut	n	Tom went to get a {haircut}, but he will be back soon.	톰은 이발하러 갔지만, 곧 돌아올 거예요.	14009333
k:이번|this time	n	What have you been doing all {this time}!		6032
k:이벤트|event	n	Do you know when the {event} took place?		69973
k:이별|parting, separation	n	The {parting} was hard for him.		9199702
k:이불|bedclothes, comforter	n	He didn't find the {bedclothes}.		991701
k:이상|or more, and over	n	That may take three {or more} days.		9026228
k:이상적|ideal	n	It is not {ideal}, but we will make do.		6687024
k:이성|reason	n	Man has {reason}, animals do not.	인간은 이성이 있지만 동물은 없다.	270206
k:이십|twenty	n	There were about {twenty} people there.		12455226
k:이야기|story	n	He told me an interesting {story}.	그는 나에게 흥미로운 이야기를 들려주었다.	297479
k:이외|except, other than	n	Everyone {except} Tom went to the party.	톰만 빼고 다들 파티에 갔어.	4013831
k:이용|use, utilization	n	Are you going to {use} this?	이걸 쓰실 겁니까?	6169118
k:이용자|user	n	You'll need to make a new {user} account.		11535896
k:이웃|neighbor	n	Tom is our next-door {neighbor}.	톰은 우리의 옆집 이웃이다.	3158721
k:이웃집|neighbor, house next door	n	I think Tom would be a good {neighbor}.		7517038
k:이월|February	n	Why does {February} only have 28 days?		10071501
k:이유|reason	n	We don't know the {reason}.	우리는 이유를 모른다.	8865760
k:이익|benefit, profit	n	This is going to {benefit} you in life.		11450225
k:이전|previous time, before	n	I remember seeing him {before}.	나는 이전에 그를 만났던 걸 기억한다.	273579
k:이전|move, shift	n	I don't want Tom to {move} to Boston.	나는 톰이 보스턴으로 이사하는 것을 원하지 않아.	6246206
k:이제|now	n	I think I understand {now}.	나 이제 이해한 것 같아.	2407840
k:이쪽|this side, this way	n	Is the school on {this side} of the river?		21513
k:이튿날|next day, following day	n	I should be back home the {next day}.		324976
k:이후|later time, the future	n	He can always come back at a {later time}.		12905015
k:익다|ripen	v	These apples don't go red when they {ripen}, but yellow.		11616732
k:익다|skilled, experienced	v	He's {skilled} at what he does.		11475264
k:익숙하다|familiar, used to	a	She's {used to} getting what she wants.	그녀는 원하는 걸 얻는 데 익숙해 있다.	1904441
k:익히다|cook, boil	v	I learned how to {cook} from Tom.	난 톰한테서 요리하는 법을 배웠어.	4665085
k:익히다|practice, learn	v	We need to {learn} to live with what we have.	우리는 우리가 가진것을 가지고 사는 법을 배울 필요가 있다.	9688156
k:인간|human, human being	n	I am a {human} being.	나는 인간이야.	2297306
k:인간성|human nature, humanity	n	You're the last hope for {humanity}.	넌 인류의 마지막 희망이야.	1657703
k:인격|personality, individuality	n	I had already got used to his {personality}.		10555441
k:인공|artificial	n	Why do you learn {artificial} languages?		12991200
k:인구|population	n	More than a third of the world {population} lives near a coast.	세계 인구의 3분의 1 이상이 해안 근처에 살고 있습니다.	518301
k:인기|popularity	n	{Popularity} has nothing to do with it.		2439900
k:인도|sidewalk	n	They saw her walking along the {sidewalk}.		7653674
k:인도네시아|Indonesia	n	Tom doesn't know much about {Indonesia}.		1026098
k:인력|manpower	n	Is there enough {manpower} in the kitchen?		10506536
k:인류|mankind, human race	n	That can be said of {mankind} at large.		50413
k:인물|person, man	n	What kind of {person} do you want to be?	어떤 사람이 되고 싶어요?	10089250
k:인사|greetings	n	{Greetings} to you from Algeria.		9967720
k:인삼|ginseng	n	Many think {ginseng} is good for your health.		7780304
k:인상|impression	n	What was your first {impression} of London?	런던에 대한 첫인상이 어땠어?	29304
k:인상적|memorable	n	What happened on that {memorable} day?		972097
k:인상적|impressive	n	What Tom did was pretty {impressive}.		9052466
k:인생|life	n	{Life} is like a game of chess.	인생은 체스 한 판과도 같다.	3349500
k:인스턴트|instant	n	How often do you drink {instant} coffee?		7735801
k:인식|recognition, awareness	n	You won't get any {recognition} from Tom.		13866542
k:인심|generosity, kindness	n	We won't ever forget your {generosity}.		11641875
k:인용|quotation, citation	n	Could you give me a {quotation}?		14010895
k:인원|personnel	n	It's a {personnel} matter.		4500994
k:인재|talented person	n	You're a very {talented person}.		6259736
k:인정|human feelings	n	Love and hate are {human feelings}.		10915581
k:인정|recognition	n	It is not easy to find {recognition}.		2143510
k:인정받다|be recognized	v	Can you say how employees may {be recognized} for excellent performance?		688337
k:인체|human body	n	The head is a part of the {human body}.		2687340
k:인터넷|Internet	n	I like surfing on the {internet}.	나는 인터넷에 들어가 서핑하기를 좋아한다.	7999826
k:인터뷰|interview	n	I have a job {interview} in the morning.		11135496
k:인하|decrease, reduction	n	Travel by train has been on the {decrease}.		326186
k:인하다|result from, be caused by	v	Two things {result from} this fact.		7799809
k:인형|doll	n	This is a {doll} which she made herself.		55427
k:일|work, labor	n	I want you to {work} with Tom.	난 네가 톰이랑 같이 일했으면 좋겠어.	2013021
k:일|day	n	Which {day} of the week is it?	무슨 요일이에요?	242792
k:일|one	n	My birthday is {one} month from today.	내 생일은 오늘부터 한달 후야.	251417
k:일곱|seven	n	He's {seven} years old.	일곱 살이에요.	13120160
k:일곱째|seventh	n	The {seventh} child in our family is a boy.		12875097
k:일기|diary, journal	n	I usually keep a {diary} when I travel.	나는 여행 중에 보통 일기를 쓴다.	255509
k:일대|whole area, whole region	n	We don't have time to search the {whole area}.		11850289
k:일반|general, ordinary	n	In {general}, she doesn't eat very much.		312092
k:일반인|layperson, ordinary person	n	He is just an {ordinary person}.		273662
k:일반적|general, popular	n	I think I understand the {general} idea.		6809005
k:일본어|Japanese	n	I have to learn {Japanese}.	일본어를 배워야 해요.	453392
k:일부|part, some	n	{Some} children do not like vegetables.	일부 애들은 야채를 안좋아해.	324117
k:일부러|specially, expressly	r	Thanks for coming {specially} to see me off.		10936891
k:일부분|part, some	n	You don't have to be a {part} of this.		10785158
k:일상|everyday life, routines	n	She wanted to get away from {everyday life}.		316072
k:일상생활|everyday life, daily life	n	I want to change my {everyday life}.		13033649
k:일상적|ordinary	n	It was an {ordinary} day like any other.		11677858
k:일상적|ordinary, usual	n	I'll be waiting for you at the {usual} place.	평소와 같은 곳에서 기다리고 있을게.	66102
k:일생|life, lifetime	n	She's had a hard {life}.	그녀는 힘든 삶을 살았다.	462418
k:일시|date and time	n	I need to know the exact {date and time}.		3122977
k:일시적|momentary	n	My joy was {momentary}.		11531380
k:일시적|temporary, transient	n	They said this was just {temporary}.		802355
k:일식|Japanese food	n	What do you think of {Japanese food}?		281805
k:일식집|Japanese restaurant	n	Let's go to a {Japanese restaurant}!	일식집 가자.	2880172
k:일어|Japanese	n	I don't speak {Japanese}.	저는 일본어를 못 해요.	1482
k:일어서다|stand up	v	He was told to {stand up}, and he did so.		304645
k:일요일|Sunday	n	{Sunday} is the last day of the week.	일요일은 일주일의 마지막 날이다.	281873
k:일월|January	n	I got to know Tom in {January} this year.		5692911
k:일일이|one at a time, separately	r	I will answer this question {separately}.		13055982
k:일자리|job	n	He is looking for a {job}.	그는 구직 중이다.	297077
k:일정표|schedule	n	Everything will work out on {schedule}.		2100054
k:일종|kind, sort	n	We're always in some {kind} of danger.	우리는 항상 어떠한 위험 속에 처해 있다.	11104325
k:일주일|one week	n	I have been here for {one week}.		2168970
k:일찍|early	r	You look tired, so you should go to bed {early}.	피곤해 보이니까 일찍 자는 것이 좋겠다.	3709608
k:일찍이|early	r	I got up {early} yesterday.	어제는 일찍 일어났어요.	257789
k:일체|all, everything	n	{All} I can do is to do my best.	내가 할 수 있는 건 최선을 다하는 것 뿐이야.	249724
k:일체|entirely, wholly	n	I didn't do that {entirely} on my own.		6740642
k:일출|sunrise	n	The {sunrise} is beautiful this morning.		4936871
k:일흔|seventy	n	This house is almost {seventy} years old.		8281468
k:읽기|reading	n	I wonder what Tom is {reading}.	나는 톰이 뭘 읽고 있는지 궁금해.	6888005
k:잃다|lose	v	How much money did you {lose} today?	오늘은 얼마나 잃었어?	5850541
k:잃어버리다|lose	v	Did you {lose} it?	그거 잃어버리셨나요?	12506753
k:임금|wage, pay	n	Every job should have a living {wage}.		10748231
k:임무|mission, duty	n	We carried out our {mission} successfully.	우린 임무를 성공적으로 수행했어.	22655
k:임시|provisional	n	I've got a {provisional} licence.		993256
k:임신|pregnancy	n	Today I am very happy with my {pregnancy}.		868785
k:입구|entrance, entry	n	The {entrance} door of the house was open.		9438640
k:입금|deposit	n	I will go to the back and {deposit} some money.		13107990
k:입다|wear, be dressed	v	Tom likes to {wear} dark colors.	톰은 검은색 옷을 입는 걸 좋아해.	3479980
k:입력|input, entry	n	I'd really love your {input}.		12520702
k:입맛|appetite, taste	n	I don't have much of an {appetite} today.		6245053
k:입술|lips	n	Your {lips} are red.	네 입술 빨개.	1454989
k:입시|entrance examination	n	I have to take the {entrance examination} today.		257566
k:입원|hospitalization	n	Serious cases may require {hospitalization}.		13031132
k:입장|admission, entrance	n	{Entrance} is free of charge.	입장은 무료입니다.	4573431
k:입장|position, situation	n	If I were in your {position} I wouldn't do that job.	네 입장이라면 나는 그 일을 하지 않겠다.	1256177
k:입장권|admission ticket	n	Please show me your {admission ticket}.		9726751
k:입장료|admission fee	n	You must pay the {admission fee} here.		61617
k:입학식|entrance ceremony	n	The {entrance ceremony} will be held at 10 o'clock.		281931
k:잇다|connect, link	v	Will you please {connect} me with Tom?		7112729
k:있다|be, stay	v	Will you {stay} at home or go to school today?	오늘 집에 있겠습니까, 학교에 가겠습니까?	3778979
k:있다|exist, have	v	Do you {have} any children?	자식이 있으신가요?	64467
k:잊다|forget, be forgetful of	v	Please {forget} what we talked about earlier.	우리가 전에 한 말은 그냥 잊어버려.	897679
k:잊어버리다|forget, be forgetful of	v	I'm beginning to {forget} my French.	난 프랑스어를 잊어버리기 시작했어.	8366724
k:잊히다|be forgotten	v	His name will soon {be forgotten}.		287634
k:자|ruler	n	When was the last time you used a {ruler}?		6343460
k:자|come on	n	{Come on}. Give it a try.	괜찮아. 한 번 해봐.	1860743
k:자격증|license, certificate	n	They should take Tom's {license} away.		9024728
k:자기|oneself	n	One must take good care of {oneself}.		269831
k:자기|himself, herself	n	He always wanted to call attention to {himself}.	그는 항상 자기 자신이 집중 받기를 원했다.	2266041
k:자꾸|frequently, repeatedly	r	People around here {frequently} do that.		6245983
k:자꾸만|frequently, repeatedly	r	He very {frequently} does that by himself.		8536026
k:자녀|children	n	Do you have {children}?	자녀가 있습니까?	434570
k:자동|automatic	n	This is an {automatic} door.	이것은 자동문이다.	55596
k:자동판매기|vending machine	n	You can buy the ticket from the {vending machine} too.	차표는 자동판매기에서도 구할 수 있습니다.	1577690
k:자라나다|grow	v	I want to {grow} old with you.	너와 함께 늙어가고 싶어.	3449396
k:자라다|grow	v	Nothing seems to {grow} in this soil.	이 흙에서는 아무것도 자라지 않는 것으로 보인다.	57684
k:자랑|boast, brag	n	Don't {boast} too much about that.		67731
k:자랑스럽다|proud	a	He is {proud} of being a doctor.	그는 의사가 된 것이 자랑스럽다.	293613
k:자료|material, data	n	It's easy to use this {material}.		10851134
k:자르다|cut, sever	v	I need a knife to {cut} the rope.	밧줄을 자르기 위한 칼이 필요하다.	13897743
k:자리|seat, place	n	Please take me to my {seat}.	제 자리로 데려다 주세요.	251302
k:자막|subtitles, caption	n	Does this movie have French {subtitles}?		10290547
k:자매|sisters	n	Did you know Mary and Alice were {sisters}?	메리와 앨리스가 서로 자매라는 것을 알고 있었어?	6242471
k:자부심|pride	n	Don't let them take away your {pride}.		10749610
k:자세|posture, pose	n	Use good {posture} while eating.		13726684
k:자세히|in detail, minutely	r	Please tell me the story {in detail}.		43264
k:자식|child, kid	n	Didn't you know Tom lived in Boston when he was a {child}?	톰이 어렸을 때 보스턴에 산 줄도 몰랐어?	7194010
k:자신|self, oneself	n	He doesn't seem to know his real {self}.		303831
k:자신|confidence	n	I don't have the {confidence} to do that.		5613122
k:자연|nature	n	Let's keep beautiful {nature} around us.		247559
k:자연스럽다|natural, unaffected	a	It's quite {natural} for him to think so.		283062
k:자연히|naturally	r	You had better speak more {naturally}.		16365
k:자유|freedom	n	You wanted to tell me about {freedom}?		1410
k:자유롭다|free	a	All Tom wanted was some {free} time.	오직 톰이 원하는 것은 약간의 자유 시간뿐이다.	6123228
k:자존심|pride, self-respect	n	Don't you guys have any {self-respect}?	너희는 자존심도 없어?	3731717
k:자주|often, frequently	r	I {often} play tennis with Tom.	나는 톰과 테니스를 자주 한다.	5774060
k:자주색|purple	n	Does this look {purple} to you?		7733323
k:자판기|vending machine	n	This {vending machine} isn't working.		58870
k:작가|writer, author	n	Who is your favorite {author}?	당신이 가장 좋아하는 작가는 누구입니까?	70681
k:작곡|composition	n	Your {composition} is as good as ever.		17139
k:작곡가|composer	n	Who's your favorite {composer}?	네가 가장 좋아하는 작곡가는 누구야?	5930392
k:작년|last year	n	They started studying English {last year}.	그들은 작년부터 영어를 공부하기 시작했다.	306361
k:작문|writing, composition	n	What are you {writing} about?	뭐에 대해 쓰고있어?	4017403
k:작성|writing, filling in	n	I'm {writing} this letter to him.	나는 이 편지를 그에게 쓰고 있어.	3907194
k:작업|work	n	Who else does Tom {work} with?	또 누가 톰이랑 일해?	3403138
k:작은아버지|uncle	n	My {uncle} has made me what I am today.		246765
k:작전|maneuver, tactics	n	We need to change our {tactics}.		9612974
k:잔|cup	n	Please give me another {cup} of coffee.	커피 한 잔 더 부탁드릴게요.	2450033
k:잔돈|small change	n	I don't have any {small change} on me.		6162638
k:잔디밭|lawn	n	I water our {lawn} several times a week.		5937005
k:잔뜩|full, fully	r	The bag is {full}.	가방이 가득합니다.	2478232
k:잔소리|nagging	n	You're always {nagging} about something.		12175564
k:잔치|party, feast	n	I wish I could go to the {party} with you.	너랑 같이 파티 갔으면 좋았을텐데	17612
k:잘|well	r	It's too dark so I can't see very {well}.	너무 어두워서 잘 볼 수 없다.	7148576
k:잘나다|good-looking, fine-looking	v	Tom is very {good-looking}.	톰은 매우 잘생겼어요.	3442356
k:잘못|fault, mistake	n	Tom said it was your {fault}.	톰이 그거 네 잘못이라고 했어.	2643916
k:잘못|wrongly, incorrectly	n	I thought {wrongly} that he was my brother.		12901569
k:잘못되다|go wrong	v	Everything seemed to {go wrong} with me.		24828
k:잘못하다|make a mistake	v	Tom is likely to {make a mistake}.	톰이 실수를 할 것 같아.	4014360
k:잘생기다|good-looking, handsome	v	Don't you think Tom is {good-looking}?		2396037
k:잘하다|be good at	v	Oh, you must {be good at} sports.		34041
k:잠|sleep	n	Tom wasn't able to {sleep} on the bus.	톰은 버스에서 잠을 잘 수가 없었다.	4077315
k:잠그다|lock	v	Be sure to {lock} the door before you go to bed.	침대에 눕기 전에 꼭 문을 잠궈 두시기 바랍니다.	268905
k:잠기다|be locked	v	Get back before midnight or you will {be locked} out.		269606
k:잠깐|while, moment	n	We haven't seen you in a {while}.	우리 한동안 못 봤지!	1532995
k:잠깐|for a moment	n	I'd like to speak to you {for a moment}.		40081
k:잠들다|fall asleep	v	It took me a long time to {fall asleep}.		2499041
k:잠시|moment, short while	n	Please wait a {moment}.	잠시만 기다려 주세요.	430067
k:잠시|for a while	n	That is the way things went {for a while}.		263777
k:잠자다|sleep, have a sleep	v	Where am I supposed to {sleep}?	내가 어디서 자기로 되어 있어?	3177849
k:잠자리|dragonfly	n	The fly was eaten by a {dragonfly}.		6973355
k:잡수시다|eat, have	v	Can I stay here to {eat} something?	여기서 뭘 좀 먹어도 될까요?	1137969
k:잡지|magazine	n	Why didn't you read the {magazine}?	왜 잡지를 읽지 않은 거야?	882551
k:장갑|glove	n	Why does she have only one {glove} on?		7449536
k:장기간|long term	n	We're in it for the {long term}.		5731826
k:장기적|long term	n	What are your {long term} plans?		5096583
k:장기적|long-term	n	What kind of events go in the {long-term} memory?		6907633
k:장난|prank, mischief	n	That child is full of {mischief}.	그 아이는 장난이 심하다.	68326
k:장난감|toy	n	Did you see what Tom did to my {toy}?		13636064
k:장남|eldest son	n	My {eldest son} is studying right now.		408213
k:장단점|pros and cons	n	There are {pros and cons} to anything.		35998
k:장래|future	n	What do you want to be in the {future}?		267477
k:장르|genre	n	I think any {genre} of music can be good.		13927148
k:장마|rainy season	n	The {rainy season} has started.	장마철이 시작되었어요.	2243173
k:장마철|rainy season	n	The {rainy season} has set in.	장마철이 시작되었어요.	26682
k:장면|scene	n	The {scene} before me was very beautiful.		251988
k:장모|mother-in-law	n	Mary is Tom's {mother-in-law}.	메리는 톰의 장모이다.	1030065
k:장미|rose	n	He was looking at your beautiful {rose}.		11615939
k:장수|longevity	n	The secret of {longevity} is to choose your parents carefully.		3801991
k:장식|decoration	n	This isn't just for {decoration} here.		8122165
k:장애|obstacle	n	I saw an {obstacle} in the street.		7900246
k:장애인|disabled person	n	Tom is a {disabled person}.		7978580
k:장인|father-in-law	n	My {father-in-law} is coming over tomorrow.		8321457
k:장하다|admirable, praiseworthy	a	You've done an {admirable} job.		4529715
k:장학금|scholarship	n	John was sure he would get a {scholarship}.		11530475
k:재능|talent	n	He had a {talent} for painting.	그는 그림에 재능이 있었다.	1079599
k:재떨이|ashtray	n	The can will do for an {ashtray}.		48863
k:재료|material, ingredient	n	This {material} will wear very well.		2268954
k:재미|fun, interest	n	I knew that today would be {fun}.	오늘은 재미있는 날이 될 줄 알고 있었다.	2068
k:재미없다|not interesting	a	Her story was {not interesting}.		309889
k:재빨리|quickly	r	I want to do this as {quickly} as I can.		5193444
k:재산|asset, property	n	She is an {asset} to the company.		4391638
k:재수|luck	n	You don't have as much {luck} as he does.		8243615
k:재주|talent	n	There is no question as to her {talent}.		309304
k:재채기|sneeze	n	I've seen my dog {sneeze} but never my cat.		665508
k:재킷|jacket	n	Which {jacket} is Tom's?	어느 자켓이 톰 꺼야?	6659652
k:재학|enrollment	n	{Enrollment} will be free.		5746933
k:재활용|recycling	n	What do you think about {recycling}?		6594835
k:저|I, me	n	Please don't mind {me}.	저한테 신경 쓰지마세요	38850
k:저|that	n	I think it's dangerous to climb {that} mountain alone.	저 산에 혼자서 등반하는 건 위험한 것 같아.	27658
k:저|um, uh	n	{Um}, there's something I want to ask you about.		4717556
k:저곳|that place	n	My father wanted me to go and see {that place}.		251654
k:저금|saving, savings	n	I'm {saving} up money to go to Australia.		7633325
k:저기|that place	n	I'm afraid {that place} is a little too expensive.		71759
k:저기|um, uh	n	{Um}, what was I going to say?		7910957
k:저녁|evening	n	It'll be ready by six this {evening}.	오늘 저녁 6시까지 준비될 것이다.	11104850
k:저녁때|evening	n	We spent the {evening} playing chess.	우리는 체스를 하며 저녁을 보냈다.	9811991
k:저러다|behave that way	v	What could make Tom {behave that way}?		10781291
k:저렴하다|cheap	a	That was {cheap}, but I couldn't eat it.		9257580
k:저리|over there, that way	r	If you're going to smoke, smoke {over there}.	담배를 피울 거면, 저리 가서 피워.	8080404
k:저만큼|that much	n	We'll get along without {that much} money somehow.		41551
k:저번|last time	n	When was the {last time} you found money on the street?	마지막으로 길바닥에서 돈 찾았던 게 언제야?	1747966
k:저자|author	n	Have you met the {author} of that book?		14040006
k:저장|storage	n	Most of my stuff is still in {storage}.		6628006
k:저절로|by oneself, by itself	r	It will go away {by itself} in two weeks.		72856
k:저희|we, our (humble)	n	{We} will never be able to finish this work by tomorrow.	저희 이 일 내일까지 절대 못 끝낼걸요.	37751
k:적|enemy	n	I can be your best friend or your worst {enemy}.	나는 너의 가장 친한 친구도 가장 나쁜 적도 될 수 있어.	1410193
k:적극적|active	n	I didn't think Tom would be so {active}.		6663126
k:적다|write, write down	v	You should {write} it down before you forget it.	까먹기 전에 적어두는 것이 좋겠다.	321162
k:적다|little, a little	v	I speak French a {little}.	저는 프랑스어를 조금 합니다.	2451625
k:적당하다|adequate	a	Do you have {adequate} money for the trip?		325548
k:적당히|adequately	r	You must be {adequately} prepared.		12857137
k:적성|aptitude	n	I have no {aptitude} for that.		8152770
k:적어도|at least	r	My brother is very important. {At least} he thinks he is.	남동생은 매우 중요한 인물이야. 적어도 그 녀석은 그렇게 생각하고 있어.	2162
k:적용|application	n	Have you sent in your {application} yet?		5170067
k:적응|adaptation, adjustment	n	It's only a matter of {adaptation}.		1176294
k:적자|deficit, loss	n	If there's a {deficit}, we'll make it up.		12971657
k:적히다|be written, be listed	v	Does the letter need to {be written} in English?		528086
k:전|before, previous	n	We'll never get to Boston {before} dark.	우린 어두워지기 전에 보스턴에 다다르지 못할 거야.	6660333
k:전|all	n	{All} of the children had gone to bed before it got dark.	아이들 모두 어두워지기 전에 침대에 갔었어.	246063
k:전|former	n	I just ran into one of my {former} students.		2372877
k:전개|development, unfolding	n	He became part of the {development} team.		12903157
k:전공|major, specialty	n	I {major} in economics.	난 경제학을 전공하고 있어.	238003
k:전기|electricity	n	There is no {electricity} in the room.		3256299
k:전날|previous day	n	She said she had met him on the {previous day}.		315484
k:전문|specializing, specialty	n	What are you {specializing} in?		12167775
k:전문가|expert, specialist	n	She said that she's no {expert}.	그녀는 자기가 전문가가 아니라고 말했다.	7401874
k:전문적|professional	n	That would not be very {professional}.		5276028
k:전문직|profession	n	How did you get into that {profession}?		4811063
k:전부|everything	n	Her husband eats {everything} she puts in front of him.	그녀의 남편은 그녀가 내놓은 것이라면 전부 먹는다.	953319
k:전부|all	n	His money was {all} gone.	그 사람 돈이 모두 사라졌어.	285284
k:전설|legend	n	The {legend} gave the name to the place.		45117
k:전시|exhibition	n	We have been to see the {exhibition}.		278989
k:전시장|showroom, exhibition hall	n	Welcome to our {showroom}.		12072639
k:전시회|exhibition	n	Are you going to the {exhibition}?		12964678
k:전원|all members	n	{All members} have access to these books.		51768
k:전자|electron	n	The {electron} shell is full.		6013078
k:전자레인지|microwave oven	n	I don't think Tom has a {microwave oven}.		6342282
k:전제|assumption, condition	n	We can't make that {assumption}.		1954640
k:전체|whole	n	The {whole} time, all I thought about was that.	그 모든 시간 동안 그것만 생각하고 있었어.	11489673
k:전체적|overall	n	Was it a good time {overall}?		1207457
k:전통|tradition, heritage	n	This is a Turkish {tradition}.	이건 터키 전통이야.	545534
k:전통적|traditional	n	She has a {traditional} food business.		12209293
k:전하다|deliver, convey	v	It is difficult to {convey} the meaning exactly.	의미를 정확하게 전달하는 것은 어렵다.	28194
k:전화|phone call	n	Can I make a {phone call}?	전화 좀 써도 되겠습니까?	434374
k:전화기|telephone	n	Unfortunately, the {telephone} was out of order.	안타깝게도 전화기는 고장나 있었다.	26622
k:전화번호|phone number	n	What is your {phone number}?	전화번호가 뭐예요?	687372
k:절|Buddhist temple	n	A new {Buddhist temple} is being built in the town.		13247208
k:절|bow	n	I don't want to {bow} down to Tom.		10563881
k:절|paragraph, passage	n	I just want to get this {paragraph} right.		3728228
k:절대|absolute	n	But my {absolute} favorite is not there.		3361767
k:절대|absolutely, never	n	{Absolutely} not. It's too cold today.	절대 안 돼요. 오늘 너무 추워요.	272621
k:절대로|never, absolutely	r	Tom will {never} forgive you.	톰은 절대로 당신을 용서하지 않을 것이다.	1867710
k:절대적|absolute, complete	n	Don't make everything {absolute}.		10489867
k:절망|despair	n	Don't {despair}! There's always a way out!		6982270
k:절반|half	n	{Half} of the apples are rotten.	사과 중 절반이 썩었다.	29627
k:절약|savings, reduction	n	He used up all his {savings} for that car.		11063600
k:절차|procedure	n	You don't understand the {procedure}.		2283689
k:젊다|young	a	You are only {young} once.	젊은 시절은 한 번 뿐이다.	265742
k:젊은이|young man, young woman	n	What are you doing here, {young man}?		11244351
k:젊음|youth	n	{Youth} comes but once in life.	젊은 시절은 한 번 뿐이다.	27588
k:점검|inspection	n	The building did not pass a fire {inspection}.		48311
k:점수|score	n	One must work hard to get a good {score}.		2665788
k:점심|lunch	n	I want Tom to eat {lunch} with me.	난 톰이 나랑 점심 먹었으면 좋겠어.	8361694
k:점심때|lunchtime, noon	n	We should get to Boston by {lunchtime}.		10287582
k:점심시간|lunchtime	n	I should get to Boston by {lunchtime}.		3024269
k:점원|clerk	n	I couldn't find a {clerk} to wait on me.		250042
k:점잖다|dignified, gentle	a	You're so much more {dignified} than I am.		5825820
k:점점|gradually	r	He {gradually} came to love his father.		299477
k:점차|gradually	n	I'm {gradually} getting better at French.		6659951
k:점퍼|jacket	n	This is Tom's {jacket}. Why is it here?		8311681
k:접근|access, approach	n	You don't have the right to {access} it.		11669753
k:접다|fold	v	Can you help me {fold} the clothes?		8204493
k:접시|plate	n	This {plate} isn't very clean.	이 접시는 그다지 깨끗하지 않아.	2480045
k:접촉|contact	n	In case something is not clear, please {contact} us.	혹시 불분명한 점이 있을 경우 연락 주십시오.	1577697
k:접하다|encounter, come into contact	v	I hope I won't {encounter} Tom there.		10072493
k:젓가락|chopsticks	n	Do you know how to eat with {chopsticks}?		3122651
k:정|affection	n	Who doesn't want love and {affection}?		4017364
k:정거장|stop, station	n	I arrived at the bus {stop} just after the bus left.	난 막 버스가 떠난 후에야 버스 정류장에 도착했지 뭐야.	252188
k:정답|correct answer	n	Tell me the {correct answer}.	정답 알려주세요.	792839
k:정당|political party	n	He started a {political party}.		12931138
k:정리|organizing	n	Thank you for {organizing} the party.		11172788
k:정말|truth	n	I want Tom to tell the {truth}.	나는 톰이 진실을 털어놓기를 바란다.	8978732
k:정말|really	n	Tom {really} is a nice person, isn't he?	톰은 정말 좋은 사람이지?	3417005
k:정말로|really, truly	r	Do you {really} think I can do this?	너 내가 그걸 할 수 있다고 진짜로 생각해?	3360369
k:정문|main gate	n	This is the {main gate} to their house.		681417
k:정보|information, data	n	You have all the {information} you need.		3822106
k:정상|normality, normalcy	n	Everything returned to {normalcy}.		11470193
k:정상적|normal	n	She did not act like a {normal} girl.	그 아이는 보통 여자들과 행동이 달랐다.	2654415
k:정성|sincerity, devotion	n	You have my word on her {sincerity}.		309514
k:정수기|water purifier	n	Somebody bought me a new {water purifier}.		10250702
k:정식|formal, official	n	You don't have to be so {formal}.		239894
k:정신|spirit, mind	n	A language is the {spirit} of a people.		13526538
k:정신없다|hectic, frantic	a	That week in Boston was pretty {hectic}.		5725452
k:정신없이|frantically	r	{Frantically}, Tom looked around the room.		7131873
k:정신적|mental	n	He seems to be in better {mental} health.		8695642
k:정오|noon	n	It was almost {noon} when I woke up.	깨어나 보니 정오가 다 되어 있었다.	323705
k:정원|garden	n	The cat is playing in the {garden}.	고양이가 정원에서 놀고 있습니다.	6588373
k:정육점|meat shop, butcher shop	n	This used to be a {butcher shop}.		5906408
k:정의|definition	n	I think my {definition} is better.		13495910
k:정작|actually	r	I {actually} wasn't asleep, and heard everything.	사실 난 잠자고 있지 않았고, 모든 것을 듣고 있었다.	13019250
k:정장|formal wear, suit	n	Do you sell {formal wear}?		434616
k:정지|halt	n	{Halt}! You are not allowed to park here!		7350663
k:정직|honesty, integrity	n	How can we be sure of his {honesty}?		283934
k:정책|policy	n	What do you think of the new {policy}?		11522962
k:정치|politics	n	Are you interested in {politics}?	정치에 관심 있어요?	69172
k:정하다|decide	v	I don't think it's up to us to {decide}.		7231175
k:정확|accuracy	n	I doubt the {accuracy} of the report.		6891698
k:정확히|accurately	r	Answer {accurately} in one go.		534632
k:젖|milk, breast milk	n	I like {milk} in my coffee.	나는 커피에 우유를 타는 게 좋다.	11165286
k:젖다|get wet	v	Try not to {get wet} because of the rain.		662595
k:제공|offer	n	I had to refuse her {offer}.	나는 그 여자의 제안을 거절해야만 했어.	542922
k:제과점|bakery	n	I used to come here when it was a {bakery}.		8303764
k:제대로|properly	r	I don't always eat {properly}.	난 항상 제대로 챙겨 먹는 건 아니야.	8817065
k:제때|on time	n	Will we arrive {on time}?	우리가 제 시간에 도착할까?	248799
k:제목|title	n	Do you remember the {title} of that book?		5190603
k:제발|please	r	Can you pay attention, {please}?	제발 집중 좀 해 줄래?	3185865
k:제법|quite, fairly	r	Tom has {quite} a lot of money.	톰은 돈을 꽤 많이 갖고 있어.	1025314
k:제시|presentation, showing	n	Did you work on your {presentation}?		12284572
k:제안|suggestion	n	I'm all for your {suggestion}.	난 너의 제안에 전적으로 동의한다.	70455
k:제약|constraint	n	Following the rules was a {constraint} on my creativity.		10284726
k:제외|exclusion	n	His {exclusion} was decided by vote.		9572944
k:제일|most	n	I like autumn {most}.	가을을 제일 좋아해요.	251229
k:제작|production	n	This is necessary for {production}.		10086837
k:제품|product	n	What do you think about this new {product}?		11698910
k:제한|limit	n	There is no {limit} to human desire.	인간의 욕구는 끝이 없어.	2976604
k:조|trillion	n	One {trillion} is a very large number.		12616806
k:조각|piece, slice	n	He threw a {piece} of meat to a dog.	그는 개에게 고기 조각을 던졌다.	293775
k:조건|condition	n	I'll go on {condition} that you go, too.		10995188
k:조그맣다|small, tiny	a	My brother lives in a {small} village.	내 동생은 한 작은 마을에 살고 있어.	250687
k:조금|a little, little	n	Please wait just a {little} more.	조금만 더 기다려 줘.	5099604
k:조금|a little	n	You have only to give him {a little} help.		15839
k:조금씩|little by little	r	He will get better {little by little}.		299572
k:조깅|jogging	n	I don't want to go {jogging} with you.		2018773
k:조르다|beg, pester	v	I'm not going to {beg} you to do that.		6346295
k:조리|cooking	n	I'm good at {cooking}.	나는 요리를 잘한다.	1728865
k:조명|lighting	n	The {lighting} here isn't very good.		12084330
k:조미료|condiment	n	Failure is the {condiment} that gives success its flavor.		6047198
k:조사|poll, survey	n	The {poll} was taken yesterday.		279687
k:조심스럽다|careful, cautious	a	You should be {careful} what you say.	말 조심해야 한다.	239681
k:조언|advice	n	I need your {advice} on what I should do next.	다음으로 뭘 해야 할지 당신의 조언이 필요하다.	2387830
k:조용히|quietly	r	Please leave as {quietly} as you can.		11608968
k:조절|control	n	You always want to {control} everything.		3527151
k:조정|adjustment, change	n	It has been an {adjustment}.		5740775
k:조카|nephew, niece	n	My {nephew} is getting married tomorrow.		4132508
k:조화|harmony	n	People should live together in {harmony}.		13902773
k:존경|respect	n	I want to be a leader that people can {respect}.	난 사람들이 존경할 수 있는 지도자가 되고 싶어.	5193405
k:존재|existence	n	I almost forgot about Tom's {existence}.		8581477
k:존중|respect	n	He has absolutely no {respect} for other people's feelings.	그는 타인의 기분은 전혀 존중하지 않는다.	292912
k:졸다|doze off	v	The teacher makes them {doze off} in class.		10013222
k:졸업|graduation	n	What will you do after {graduation}?	졸업 후에 무엇을 할래?	274531
k:졸업식|graduation ceremony	n	I went to Tom's {graduation ceremony}.		7828059
k:졸음|drowsiness	n	It's supposed to cause {drowsiness}.		8674960
k:좀|a little	r	{A little} more to the right, just like so!		31281
k:좀처럼|rarely, hardly	r	I {rarely} make a mistake.	나는 거의 실수를 하지 않아.	5916499
k:좁다|narrow	a	The path was {narrow}.	그 길은 좁았다.	3729429
k:좁히다|narrow	v	The room is getting too {narrow} for him.		13101751
k:종교|religion	n	Do you believe in any {religion}?	종교를 가지고 계십니까?	69620
k:종교적|religious	n	I know Tom isn't a very {religious} man.		7516644
k:종류|kind, sort	n	What's your favorite {kind} of cheese?	어떤 종류의 치즈를 가장 좋아해?	8039978
k:종업원|employee, staff	n	I was {employee} of the year for three years.		2952599
k:종이컵|paper cup	n	I don't like drinking coffee out of a {paper cup}.		6657104
k:종일|all day long	n	Being young, he can work {all day long}.		265695
k:종종|occasionally	r	I do {occasionally} sleep very well.		10221617
k:종합|aggregate	n	Simply put, a human being is an {aggregate} of many cells.		2095724
k:좌석|seat	n	Please take a {seat}.	앉으세요.	38593
k:좌우|left and right	n	He looked {left and right}.		4351264
k:좌회전|turning left	n	{Turning left} you will find the bus stop.		243555
k:죄|guilt, sin	n	He just stayed with her out of {guilt}.		8409434
k:죄송하다|sorry	a	I'm {sorry}, but I don't understand.	죄송하지만, 무슨 말인지 모르겠어요.	2361909
k:주|week	n	I have time to do that this {week}.	나는 이번주에 저걸 할 시간이 있어.	6255399
k:주간|week	n	You should've been in Boston last {week}.	네가 지난주에 보스턴에 있었어야 하는데.	12308889
k:주고받다|exchange	v	Can you {exchange} it for another one?		1153914
k:주관적|subjective	n	But maybe all this is {subjective}.		13898208
k:주로|usually	r	I {usually} get home by six o'clock.	나는 보통 여섯 시에 집에 온다.	261502
k:주말|weekend	n	What do you want to eat this {weekend}?	이번 주말에 뭐 먹고 싶어요?	961916
k:주머니|pocket	n	What have you got there in your {pocket}?		2259868
k:주목|attention	n	I just wanted to get Tom's {attention}.		3330674
k:주무시다|sleep (honorific)	v	I want to go to {sleep}.	나 자러 가고 싶어.	2011674
k:주문|order	n	Did they ever come and take our {order}?		12927486
k:주민|resident	n	I know Tom is a long-time Boston {resident}.		7514035
k:주방|kitchen	n	I'm drinking water in the {kitchen}.	내가 부엌에서 물을 마시고 있어요.	2900385
k:주변|surroundings	n	He soon got used to the new {surroundings}.		290229
k:주부|homemaker	n	Mary is a full-time {homemaker}.		11151025
k:주사|injection	n	I'm going to give you an {injection}.		11586374
k:주소|address	n	She asked me if I knew his {address}.	그녀는 나에게 이 주소를 아는지 물어봤다.	314257
k:주스|juice	n	Two glasses of apple {juice}, please.	사과 주스 두 잔 주세요.	2833972
k:주어지다|be given, be endowed	v	What name will {be given} to the child?		435434
k:주요|main, major	n	That isn't the {main} reason Tom and Mary need to do that.	그게 톰이랑 메리가 그걸 해야 하는 주된 이유는 아니야.	6501741
k:주위|surrounding area	n	The {surrounding area} was very quiet.		433992
k:주유소|gas station	n	There used to be a {gas station} here.		9344299
k:주인|owner	n	We spoke to the {owner} of the house.	우린 집주인이랑 얘기했어.	12321871
k:주인공|main character	n	You are the {main character} in your own movie.		11500488
k:주일|week	n	How many times a {week} do you play tennis?	일주일에 몇 번 테니스 쳐?	8529558
k:주장|assertion	n	That's not a question, that's an {assertion}.		10068663
k:주제|subject	n	I don't know much about this {subject}.		3273356
k:주차|parking	n	I can never find {parking} by my house.		2638733
k:주차료|parking fee	n	Without a smart phone you can't pay the {parking fee}.		12539146
k:주택|house	n	I think this is Tom's {house}.	이건 톰의 집인 것 같아.	6812086
k:죽|porridge	n	I like eggs for breakfast. My sister prefers {porridge}.	나는 아침으로 달걀을 좋아해. 우리 언니는 죽을 더 좋아하고.	12245560
k:줄|rope, string	n	Ask Mary what she needs the {rope} for.		6422895
k:줄거리|plot, outline	n	I didn't like the {plot} of that movie.		8200826
k:줄곧|all along, continuously	r	They must have known it {all along}.		305885
k:줄넘기|jump rope	n	All the kids love to play {jump rope}.		12008456
k:줄다|shrink, diminish	v	Is it just me, or did Tom {shrink}?		9331128
k:줍다|pick up	v	I'll {pick up} a little something for you.		6659560
k:중|monk, Buddhist monk	n	I think that I want to be a {monk}.		8182036
k:중간|middle	n	I was in the {middle} of my holiday.	나는 휴가중이었어.	3953919
k:중고|secondhand	n	I don't usually buy {secondhand} things.		3150775
k:중고차|secondhand car	n	He advised me not to buy a {secondhand car}.		8451991
k:중국|China	n	I wanted to go to {China}.	중국에 가고 싶었어요	961954
k:중국어|Chinese	n	I want to learn {Chinese} next year.	나는 내년에 중국어를 배우고 싶다.	409536
k:중국집|Chinese restaurant	n	I was invited to an expensive {Chinese restaurant}.	비싼 중국식당에 초대받았어요.	8828108
k:중급|intermediate	n	My English is at {intermediate} level.		3622367
k:중소기업|small company	n	I used to work for a {small company} in Boston.		3024241
k:중식|Chinese food	n	Tom doesn't like {Chinese food}.	톰은 중국요리를 좋아하지 않는다.	1026049
k:중심|center	n	Please, how can I get to the {center}?		456633
k:중심지|center, hub	n	We are a long way from the {center}.		12151821
k:중앙|middle	n	A round light is hanging from the {middle} of the ceiling.	천장 중앙에 둥근 전등이 매달려 있다.	3652057
k:중얼거리다|mumble	v	I heard him {mumble} to himself.		259993
k:중요|importance	n	What he says is of no {importance} to me.		286043
k:중요성|importance	n	I understand the {importance} of change.		12168873
k:중학교|middle school	n	He hasn't changed since {middle school}.		12920499
k:중학생|middle school student	n	I'm a second year {middle school student}.		1191299
k:쥐|mouse, rat	n	The quiet cat caught the {mouse}.	조용한 고양이가 쥐를 잡는다.	3858098
k:쥐다|clench	v	{Clench} your teeth together, please.		263592
k:즉석|on the spot	n	I paid him {on the spot} for his work.		260306
k:즉시|immediately	n	You don't have to do that {immediately}.		6344650
k:즐거움|joy, pleasure	n	What a {joy} that must have been for you.		6400519
k:즐거워하다|be pleased, be delighted	v	He will {be pleased} to help you.		295043
k:즐기다|appreciate, enjoy	v	I hope that you {enjoy} your stay in Boston.	보스턴에서 머무르시는 동안 즐거운 시간 보내시기 바랍니다.	7167961
k:증거|evidence	n	We have no {evidence} that such a virus exists.	우리에겐 그런 종류의 바이러스가 존재하는지 증거가 없어.	3727637
k:증명|verification	n	Tom asked for {verification}.		5744556
k:증상|symptom	n	Do you have this {symptom} often?		29986
k:증세|symptom	n	Is this the first time you've had this {symptom}?		58447
k:지각|perceptivity, awareness	n	We need to spread more {awareness}.		5099065
k:지각|tardiness	n	You must forgive me for my {tardiness}.		11063496
k:지겹다|boring, tedious	a	Staying at home is {boring}.	집에서 머무르는 것은 지루하다.	1046417
k:지구|Earth	n	The {earth} is far bigger than the moon.	지구는 달보다 훨씬 커.	277127
k:지극히|extremely	r	I think that we're doing {extremely} well.		6877312
k:지금껏|until now, so far	r	I've never heard of him {until now}.		13236491
k:지급|payment	n	The {payment} didn't go through.		10944377
k:지나치다|extreme, severe	a	They're having {extreme} money problems.		680917
k:지난날|past, old times	n	I've learned a lot in the {past} three months.	지난 석 달 간 많이 배웠습니다.	14027678
k:지난달|last month	n	I think Tom went to Boston {last month}.		6243047
k:지난번|last time, the other day	n	When was the {last time} you were here?		3737884
k:지난주|last week	n	I just saw her {last week}.	나는 지난주에 그녀를 보았다.	3910521
k:지난해|last year	n	How many concerts did you go to {last year}?	지난해에 콘서트를 몇 번이나 갔어?	4208072
k:지내다|live	v	How many years did you {live} in Australia?	몇년 동안 호주에 살았어?	8529560
k:지능|intelligence	n	I don't love him for his {intelligence}.		11812241
k:지다|lose	v	Tom doesn't like to {lose}.	톰은 지는 것을 싫어한다.	3123351
k:지다|carry	v	Do you want me to {carry} that for you?		4011606
k:지도자|leader, head	n	A wise {leader} knows when to listen.	지혜로운 리더는 언제 들어야 할지를 안다.	4949478
k:지루하다|boring, tedious	a	Korea is never {boring}, it's always exciting.	한국은 절대 지루하지 않는다. 항상 신난다.	5964233
k:지르다|yell, shout	v	I heard Tom {shout}.	난 톰이 소리지르는 걸 들었어.	8398934
k:지름길|shortcut	n	I knew a {shortcut} to Tom's house.	난 톰 집의 지름길을 알고 있었어.	2374747
k:지방|area, district	n	Do you live in the {area}?	이 지역에 사세요?	3343239
k:지방|fat	n	If you eat too much, you will get {fat}.		268645
k:지불|payment, disbursement	n	Please make your {payment} in dollars.		8134896
k:지붕|roof	n	How are you going to get up to the {roof}?		3821108
k:지시|instruction, order	n	He could learn without {instruction}.		297199
k:지식|knowledge	n	Life experience is the chief body of {knowledge}.	삶의 경험은 중요한 지식체계이다.	2847924
k:지식인|intellectual	n	Are you an {intellectual}?		11932395
k:지역|area, region	n	The number is 932-8647, but I don't know the {area} code.	번호는 932-8647인데, 지역 코드는 몰라.	282833
k:지옥|hell	n	Is it so difficult to choose between heaven and {hell}?	천국과 지옥을 선택하는 것이 그렇게 어렵나요?	2788047
k:지우개|eraser	n	You're not allowed to use an {eraser}.		9704274
k:지우다|erase	v	You can't {erase} the past.	과거를 지울 순 없어.	1112564
k:지원|support, aid	n	We can't do that without your {support}.		12090075
k:지원|application	n	He has looked at your {application}.		12125782
k:지저분하다|messy	a	I know that Tom isn't a {messy} person.		7517130
k:지적|pointing out	n	Thanks for {pointing out} the mistake.		12091519
k:지진|earthquake	n	Did you feel an {earthquake} last night?		244786
k:지치다|be tired, be exhausted	v	He must {be tired} after such hard work.		27564
k:지켜보다|observe	v	You can {observe} a lot just by looking.		6558829
k:지키다|guard, defend	v	I want to learn to {defend} myself.	나는 내 자신을 방어하는 법을 배우고 싶어.	8015409
k:지퍼|zipper	n	The {zipper} is stuck.	지퍼가 고장났다.	1848936
k:지하|basement	n	It's dark in the {basement}.	지하실은 어두워.	3736686
k:지하도|underpass	n	The {underpass} is closed.		8960691
k:지하실|basement	n	I know you went down to the {basement}.		11634037
k:지하철|subway	n	I want to get there by {subway}.	지하철로 가고 싶어.	277074
k:지하철역|subway station	n	I live very close to the {subway station}.	난 지하철 역에서 아주 가까운 곳에 살아.	3549617
k:지혜|wisdom	n	Where did you get all this {wisdom}?		2607207
k:지혜롭다|wise	a	I don't think that that would be {wise}.		7226800
k:직선|straight line	n	Stand in a {straight line}.		8886750
k:직업|occupation, job	n	What is your {occupation}?	직업이 뭐예요?	731142
k:직원|employee	n	I was talking to another {employee}.		12391982
k:직장|workplace	n	I was told not to eat in the {workplace}.		8129156
k:직장인|office worker	n	My father is an {office worker}.		251666
k:직접|directly	n	Why not talk to her about it {directly}?		36492
k:직접|in person	n	I'm afraid you'll have to go {in person}.		237737
k:직접적|direct	n	I didn't think Tom would be so {direct}.		6663078
k:직진|going straight	n	Keep {going straight} through the village.		1673337
k:직후|right after	n	Please come home {right after} school.		6529260
k:진단|diagnosis	n	They both have the same {diagnosis}.		10237161
k:진동|vibration	n	Did you feel a {vibration}?		6577004
k:진리|truth	n	You should've told the {truth}.	네가 진실을 말했어야지.	2719583
k:진술|statement	n	Where did you get this {statement} from?		6360022
k:진실|truth	n	We'll learn the {truth} soon.	우리는 곧 진실을 알게 될거야.	5077300
k:진심|truth, sincerity	n	I know you're telling the {truth}.	나는 네가 진실을 말하는걸 안다.	2376699
k:진정하다|calm down	a	It would be good for you to {calm down}.		13674162
k:진지하다|serious	a	This is a {serious} problem.	이건 중대한 문제야.	8340953
k:진짜|authentic	n	It's not {authentic}, Tom.		3724833
k:진짜|genuinely, really	n	You're not {really} worried, are you?	진짜로 걱정 안 하지?	2712817
k:진찰|checkup, examination	n	I had a {checkup} the week before last.		2331560
k:진통제|painkiller, pain reliever	n	Give me a {painkiller}, please.		3332913
k:진하다|thick, strong	a	How do you know how {thick} it is?		3592235
k:진행|progress	n	That is the only way to make {progress}.		12268234
k:질|quality	n	These products are of the same {quality}.	이 제품들은 같은 품질이다.	55147
k:질문|question	n	It is difficult for me to answer the {question}.	나로서는 그 질문에 대답하기 어렵다.	46918
k:질병|illness	n	Is it true you've never had a serious {illness}?	네가 중병에 걸린 적이 없다는 게 사실이야?	8186059
k:질투|jealousy	n	I care about you, but {jealousy} has to go.		13200723
k:짐승|animal, beast	n	Man is the only {animal} that can speak.		270275
k:짐작|guess	n	That's just my {guess}.	그건 단지 내 추측이야.	8511267
k:집단|group, body	n	She has something to do with the {group}.		311096
k:집들이|housewarming party	n	Let's have a {housewarming party}.		8839435
k:집안|family, household	n	My {family} goes to Australia every year.	우리 가족은 매년 오스트레일리아에 간다.	11104477
k:집안일|housework	n	Today, I do not have {housework} to do.		6579304
k:집어넣다|put in	v	You get out only what you {put in}.		1538923
k:집중|concentration	n	I immediately lost my {concentration}.		328958
k:집중적|intensive	n	He is in hospital in {intensive} care.		10694400
k:짖다|bark	v	Does Tom's dog {bark} as much as Mary's?		10961050
k:짙다|dark, thick	a	Because of the {thick} fog, we could not see the signs clearly.	짙은 안개때문에, 우리는 도로표시를 잘 볼 수 없었다.	7999724
k:짚다|lean on	v	I know that Tom is a guy you can {lean on}.		7514659
k:짜다|salty	v	It was so {salty} I almost got sick.		6583629
k:짜증|irritation	n	There was no {irritation} on his part.		284401
k:짜증스럽다|irritating	a	What you're doing now is {irritating}.		11948526
k:짝|couple, pair	n	Even a straw shoe belongs to a {pair}.	짚신도 짝이 있다	3657943
k:짝수|even number	n	It's an {even number}.		9165314
k:쪽|page	n	Open your book to {page} nine.	그 책 9쪽을 펴시오.	18406
k:쫓겨나다|be expelled, be kicked out	v	If you are caught cheating, you'll {be expelled} from school.		953939
k:쫓다|follow, pursue	v	How did you know I'd {follow} you here?		4015355
k:쫓아다니다|follow	v	I never thought Tom would {follow} me here.		2388220
k:쭉|straight, all along	r	She has got to go {straight} to school.		10861442
k:찌개|jjigae, stew	n	I think that Tom didn't like the {stew}.		7168183
k:찌다|gain weight	v	I want to know how I can {gain weight}.		6248129
k:찌푸리다|frown	v	What Tom said made Mary {frown}.		9278757
k:찡그리다|frown, scowl	v	He looked at me with a {frown}.		9372029
k:차갑다|cold	a	Tom seems {cold} to me lately.	요즘 톰이 나한테 차갑게 구는 것 같은 느낌이 들어.	4530317
k:차다|be full	v	Your stomach won't {be full} from promises.		749610
k:차다|kick	v	{Kick} as hard as you can.	최대한 세게 차.	3825923
k:차다|wear	v	You're not going to {wear} that, are you?		3103477
k:차다|cold	v	My feet are {cold}.	나는 발이 차다.	1567850
k:차도|road	n	I really need to get back on the {road}.		3721426
k:차라리|rather	r	Would you {rather} Tom didn't come here?		12202929
k:차량|vehicle	n	Which {vehicle} do you like the most?		13699375
k:차례|order, turn	n	It's my {turn} today.	오늘은 제 차례입니다.	13187952
k:차로|road	n	This is the {road} that I told you about.		10363498
k:차리다|set the table	v	Can you please help me {set the table}?		6829860
k:차림표|menu	n	What do you have on the {menu} today?		3071400
k:차마|can't bear to	r	I {can't bear to} deal with her anymore.		1663262
k:차별|discrimination	n	What is this, {discrimination}?		13581924
k:차원|level	n	Their love has gone to the next {level}.		11291137
k:차이|difference	n	What is the {difference} between A and B?	A와 B의 차이가 뭐예요?	72257
k:차이점|difference	n	What's the {difference} between religion and philosophy?	종교와 철학의 차이점은 무엇입니까?	2921288
k:차차|gradually	r	{Gradually}, things are getting better.		9337520
k:차츰|gradually	r	Things are {gradually} getting better.		8950506
k:착각|illusion, delusion	n	Everything you saw was an {illusion}.		3962752
k:찬물|cold water	n	This is where the {cold water} is.		12816898
k:찬성|agreement, consent	n	I think that Tom and I are in {agreement}.		7110906
k:참|truly	r	Tell me {truly} what you think about it.		50461
k:참가|participation	n	Thank you very much for your {participation}!		7795820
k:참고|reference	n	I want to look at the {reference} books.		245047
k:참기름|sesame oil	n	Ivan is allergic to {sesame oil}.		11830080
k:참다|endure, withstand	v	I can {endure} a lot, but now it's enough.		12569497
k:참석|attendance	n	There were 500 people in {attendance}.		12455229
k:참석자|participant	n	Yuri became a {participant} on the show.		11941966
k:참여|participation, involvement	n	Thank you for your {participation}.		11787668
k:참으로|truly, sincerely	r	I need someone who will {truly} love me.		2936453
k:참조|reference	n	I want to look at my {reference} books.		10287627
k:창|window	n	Please open the {window}.	창문을 열어주세요.	274213
k:창가|by the window	n	Could we have a table {by the window}?		274245
k:창고|warehouse, storage	n	There used to be a {warehouse} here.		8406097
k:창구|counter, window	n	Three men were sitting at the {counter}.		12076124
k:창밖|outside the window	n	Don't leave your hands {outside the window}.		2927013
k:창작|creation	n	Do we live in a world of our own {creation}?		12778541
k:창조|creation	n	Is fear a {creation} of the mind?		12777881
k:창피|embarrassment, shame	n	Her face turned red with {embarrassment}.		14070843
k:찾아내다|find, spot	v	I think I know how to {find} Tom.	톰을 찾을 방법을 알 것같아.	3724982
k:채널|channel	n	Welcome to my {channel}.	제 채널에 오신 것을 환영합니다.	7701941
k:책상|desk	n	This {desk} is too small for Tom.	이 책상은 톰에게 너무 작다.	1027275
k:책임|duty, responsibility	n	I am left with all the {responsibility}.	나는 모든 책임을 안은 채 남겨졌다.	259144
k:책임감|sense of responsibility	n	He has a {sense of responsibility}.		8884621
k:책임자|person in charge	n	He's the {person in charge}, isn't he?		8529465
k:책임지다|be in charge	v	She's going to {be in charge}.		308390
k:책장|bookshelf	n	There are only books on the {bookshelf}.		397360
k:챔피언|winner, champion	n	I knew that Tom wouldn't be the {winner}.		7170571
k:처녀|young woman, maiden	n	The {young woman} came up with an idea.		8096346
k:처리|handling	n	I think that Tom is {handling} it well.		7168648
k:처방|prescription	n	To get a {prescription}, go to a doctor.		1341356
k:처방전|prescription	n	He got a {prescription} for that.		8396171
k:처벌|punishment, penalty	n	What {punishment} should Tom get?		5731762
k:처음|first, beginning	n	I wasn't attracted to her at {first}.	나는 처음에는 그녀에게 매력을 느끼지 않았다.	8130518
k:천|thousand	n	There were about one {thousand} people.		949153
k:천둥|thunder	n	There was a lot of {thunder} last night.		2833363
k:천만|ten million	n	Tokyo has a population of over {ten million}.		279763
k:천사|angel	n	Her words were like those of an {angel}.		309257
k:천장|ceiling	n	The restaurant has a white {ceiling}.		13839567
k:천재|genius	n	He is a {genius}, if ever there is one.		284368
k:천천히|slowly	r	Can you speak {slowly}, please?	천천히 말씀해 주실수 있읍니까?	2703770
k:철|season	n	Strawberries are in {season} now.	요즘 딸기가 제철입니다.	66417
k:철저히|thoroughly	r	I wonder if they know him {thoroughly}.		12587132
k:첨부|attachment	n	Please see the {attachment} below for the schedule.	일정은 아래의 첨부파일을 확인해 주십시오.	11489695
k:첫|first	n	For the {first} time in ages, I slept late.	오랜만에 늦게까지 잤는데.	3932232
k:첫날|first day	n	Today is Tom's {first day} back at work.		3449352
k:첫눈|first sight	n	That was almost love at {first sight}.		5857128
k:첫눈|first snow	n	The {first snow} came before long.		32447
k:첫사랑|first love	n	You can never forget your {first love}.		9445016
k:첫인상|first impression	n	What was your {first impression} of me?		4635403
k:청년|young person, youth	n	A {young person} wants to see you.		64435
k:청바지|jeans	n	Tom is wearing blue {jeans}.	톰은 파란색 바지를 입고 있어.	7733100
k:청소|cleaning	n	I've been {cleaning} the house all day.		6247964
k:청소기|vacuum cleaner	n	I got this {vacuum cleaner} for nothing.		253706
k:청소년|teenager	n	I know that Tom is already a {teenager}.		7516509
k:청하다|request, appeal	v	He turned down her {request} for a day off.		293796
k:청혼|marriage proposal	n	It was a beautiful {marriage proposal}.		2167686
k:체력|physical strength	n	I don't have the {physical strength} to do that.		8816318
k:체온|body temperature	n	Your {body temperature} has finally dropped.		10571569
k:체육관|gym, gymnasium	n	Do you want to go to the {gym} with me?		2019109
k:체조|gymnastics	n	You're supposed to do {gymnastics} now!		13246892
k:체중|weight	n	I want to lose {weight}.	살을 좀 빼고 싶어요.	259295
k:체험|experience	n	Tom has some {experience} in teaching French.	톰은 프랑스어를 가르친 경험이 있어.	4663338
k:쳐다보다|look at, stare	v	Here, {look at} this.	자, 이거 좀 봐.	1911974
k:초가을|early autumn	n	It rains in {early autumn}.		680302
k:초기|beginning, start	n	Why don't we go back to the {beginning}?		13007055
k:초대|invitation	n	Unfortunately I must decline your {invitation}.	유감스럽게도 저는 당신의 초대를 거절해야 합니다.	1256184
k:초대장|invitation	n	Where did you put your {invitation}?		10071610
k:초등학교|elementary school	n	Was your {elementary school} a large school?	네가 다니던 초등학교는 큰 학교야?	6938714
k:초등학생|elementary school student	n	Tom is an {elementary school student}.		6253897
k:초록|green	n	Tom dyed his hair {green}.	톰은 머리를 초록색으로 염색했어.	5486530
k:초록색|green	n	You have to wait for it to turn {green}.		12885103
k:초보|first step, beginner level	n	The {first step} is the most difficult.		3690799
k:초보자|beginner, novice	n	You're still a {beginner}.	너는 아직도 초보야.	7837510
k:초봄|early spring	n	The flower comes out in {early spring}.		49206
k:초승달|crescent moon	n	There was a {crescent moon} that night.		11227498
k:초저녁|early evening	n	Tom is almost always free in the {early evening}.		3426354
k:초점|focus	n	That's my only {focus}.	그게 내 유일한 관심사야.	8511330
k:초조|nervousness	n	I feel your {nervousness}.		12095085
k:초청장|invitation card	n	William has just received an {invitation card} to a conference.		11607991
k:초콜릿|chocolate	n	I can't believe that you used to hate {chocolate}.	네가 초콜릿을 싫어했었다니 믿기지가 않아.	10744603
k:총|total	n	In {total} there are 9 people in my family.		724469
k:총리|prime minister	n	He is the {prime minister} of this country.		3713332
k:촬영|shooting	n	We're almost done {shooting} this movie.		12089802
k:최고|the highest, top	n	He had to work his way to the {top}.		12856230
k:최대|the largest, the most	n	London is among {the largest} cities in the world.		29265
k:최대한|to the hilt, fully	r	I don't {fully} understand it myself.		9233005
k:최선|the best	n	What is {the best} way to learn English?		26225
k:최종|the last, the final	n	He changed a lot since {the last} time.		2414
k:최초|the first	n	Well do I remember {the first} day we met.		29955
k:추가|adding, addition	n	I am {adding} salt to my food.	음식에 소금 좀 넣고있어요.	1788202
k:추다|dance	v	I'm too old to {dance}.	난 춤을 추기엔 너무 늙었어.	4890328
k:추억|memory	n	I don't have any {memory} of doing that.		8070016
k:추위|cold, chill	n	It isn't as {cold} today as it was yesterday.	오늘은 어제만큼 춥지 않다.	7198672
k:추천|recommendation	n	That wouldn't be my {recommendation}.		4664318
k:추천서|letter of recommendation	n	Could you write me a {letter of recommendation}?		11228599
k:추측|guess	n	Can you {guess} what that was all about?		5725482
k:축구|soccer	n	{Soccer} is the best sport of the world!	축구는 세계 제일의 스포츠야!	10735533
k:축구공|soccer ball	n	I got Tom a {soccer ball} for his birthday.		2329650
k:축구장|soccer field	n	The {soccer field} is where Gustavo feels alive.		11766884
k:축소|reduction	n	It isn't about cost {reduction}.		7198729
k:축하|congratulations	n	You're doing so well! {Congratulations}!		2417872
k:출구|exit, way out	n	Excuse me, where is the {exit}?	실례합니다. 출구가 어디인가요?	11160036
k:출국|departure	n	Do you know why he put off his {departure}?		283253
k:출근길|way to work	n	His car broke down on the {way to work}.		286586
k:출발|departure, leaving	n	Tom told me Mary is {leaving} tomorrow.	톰이 메리가 내일 떠난다고 나한테 말했어.	6646378
k:출산|childbirth	n	Last time it was a natural {childbirth}.		272672
k:출석|attendance	n	What we need most is your {attendance}.		247211
k:출신|origin, background	n	This word is also French in {origin}.		59337
k:출입|going in and out, entry	n	It says no {entry} here.		13742960
k:출장|business trip	n	I was on a {business trip} all last week.		6244617
k:출퇴근|commuting	n	I spend a lot of money {commuting}.		5817201
k:출판|publishing	n	That {publishing} company is in the black.		68264
k:출현|appearance	n	Do you think Tom will make an {appearance}?		5726477
k:춤|dance	n	Will you {dance} with me right now?	너 나랑 지금 춤출래?	7342516
k:충격|impact	n	You need to make a high {impact} at work.		10856234
k:충격적|shocking	n	I wish I could say this was {shocking}.		5725555
k:충고|advice	n	Tom gave me both money and {advice}.	톰은 나한테 돈도 주고 조언도 해줬어.	8588933
k:충분하다|sufficient, enough	a	Would 1000 yen be {sufficient}?	1000엔으로 충분한가요?	11165307
k:충분히|enough, sufficiently	r	You will know soon {enough}.	곧 충분히 알게 될거야.	1581964
k:취미|hobby	n	What is your {hobby}?	취미가 뭡니까?	6616325
k:취소|cancellation	n	It was a late {cancellation}.		10636956
k:취업|getting a job	n	You finally succeeded in {getting a job}.	당신은 마침내 취직에 성공했다.	16102
k:취직|getting a job	n	I'm planning on {getting a job} in Boston.		3725821
k:취하다|be drunk, be intoxicated	v	If you keep on drinking like that, you'll {be drunk} very soon.		455973
k:측면|side	n	Tom and Mary said they were on our {side}.	톰과 메리는 우리의 편이라고 말했어.	2640875
k:층|floor, story	n	What {floor} is the computer on?	컴퓨터는 몇 층에 있어요?	11489751
k:치과|dentist, dental clinic	n	I didn't know that you were a {dentist}.		7516796
k:치다|hit, strike	v	They {hit} the mark three times.	그들은 3번 적중을 했다.	2259569
k:치료|cure, treatment	n	She's the only one who can {cure} you.		12226836
k:치료법|cure, treatment	n	There will soon be a {cure} for everything.		8963458
k:치르다|pay	v	Can I {pay} with a credit card?	카드로도 지불할 수 있어요?	434376
k:치마|skirt	n	I think that your {skirt} is too long.		8555500
k:치수|size, measurement	n	Can you tell me what {size} this is?		56114
k:치약|toothpaste	n	I've used up all the {toothpaste}.		6349393
k:치우다|clean up, put away	v	Don't make me {clean up} after you again.		11512856
k:치즈|cheese	n	Which {cheese} is best for pizza?	무슨 치즈가 피자에 가장 어울리나요?	8039981
k:치킨|fried chicken	n	I've had too much {fried chicken}.		8672125
k:친딸|biological daughter	n	Mary isn't Tom's {biological daughter}.		5125798
k:친아버지|biological father	n	Is Tom's {biological father} known?		12384343
k:친어머니|biological mother	n	Did you know my {biological mother}?		12082889
k:친절|kindness, hospitality	n	He had the {kindness} to find me a job.		300040
k:친척|relative	n	I know that Tom is a {relative} of Mary's.		7515144
k:친하다|close	a	We are {close} like family.	우리는 가족같이 친해요.	13187811
k:칠|seven	n	Five times {seven} is thirty-five.	5 곱하기 7은 35다.	673868
k:칠월|July	n	I haven't heard from Tom since {July}.		2359858
k:칠판|blackboard	n	Look at the {blackboard}.	칠판을 보세요.	241500
k:침묵|silence	n	There was a long {silence} between them.		7451584
k:침실|bedroom	n	The woman sleeps in the {bedroom}.	여자가 침실에서 잠을 잔다.	463004
k:칫솔|toothbrush	n	This is my {toothbrush}.	이것은 나의 칫솔입니다.	13457625
k:칭찬|praise, compliment	n	Parents always {praise} their own children.		13902708
k:카레|curry	n	That was the first time I ever made {curry}.		8997537
k:카메라|camera	n	This is the {camera} I bought yesterday.	이게 내가 어제 산 카메라야.	1397834
k:카페|cafe, coffee shop	n	I will be waiting for you at the {cafe}.		11259649
k:칸|compartment, box	n	I'm going back to my {compartment}.		11886364
k:칼|knife	n	Will you lend me your {knife}?	네 나이프좀 빌려줄래?	36537
k:칼국수|kalguksu, noodle soup	n	Tom had a {noodle soup}.		1485294
k:캄캄하다|very dark, pitch-dark	a	It was {very dark}.		433381
k:캐나다|Canada	n	Have you ever been to {Canada}?	캐나다에 가본 적 있어?	63642
k:캠페인|campaign	n	How do you think the {campaign} is going?		7126071
k:커다랗다|huge	a	Does she live alone in that {huge} house?		9723706
k:커지다|get bigger, grow	v	When I {grow} up, I want to be like you.		10359572
k:커트|haircut	n	I think that you should get a {haircut}.		9807476
k:커튼|curtain, drapes	n	He came out from behind the {curtain}.		289512
k:커피숍|coffee shop	n	We had a good time at a {coffee shop}.		248562
k:컵|cup	n	Can I have this {cup}?	이 컵 가져도 돼요?	7999602
k:코끼리|elephant	n	I want to be friends with an {elephant}.		11717703
k:코너|corner	n	I just live right around the {corner}.		2372776
k:코미디|comedy	n	How long have you been in {comedy}?		7127002
k:코트|overcoat, coat	n	The girl in the blue {coat} is my daughter.	파란색 코트를 입고 있는 여자아이는 제 딸입니다.	1449345
k:코피|nosebleed	n	Have you ever had a {nosebleed} in summer?		1725320
k:콜라|cola, Coke	n	What's the best {cola} you've ever drunk?		11459098
k:콧노래|humming	n	The {humming} and music started again.		11431891
k:콧물|runny nose	n	Sorry, I have a {runny nose}.		13855380
k:콩나물|kongnamul, bean sprouts	n	{Bean sprouts} are eaten as a salad in America.		67627
k:쾌적하다|pleasant	a	It was very {pleasant} to talk with him.		10530773
k:쿵|thump, thud	r	I heard a {thump}.		2360718
k:크기|size	n	Maybe you should try a different {size}.		10241937
k:크리스마스|Christmas Day	n	Many people eat turkey on {Christmas Day}.	많은 사람들은 크리스마스 때 칠면조를 먹어.	7653870
k:크림|cream	n	Please put a lot of {cream} in my coffee.		62242
k:큰돈|big money	n	He made {big money}.		2694212
k:큰딸|eldest daughter	n	It is her {eldest daughter} that he loves most.		283370
k:큰소리|shouting, yelling	n	Tom is {shouting} something.	톰은 뭔가를 외치고 있어.	8366865
k:큰아들|eldest son	n	How old is your {eldest son}?		12429366
k:큰아버지|uncle	n	The man you saw yesterday is my {uncle}.		387552
k:큰어머니|aunt	n	He's talking on the phone to his {aunt}.		12888205
k:큰일|big trouble	n	I thought that Tom was in {big trouble}.		7172876
k:클래식|classical music	n	Do Tom and Mary like {classical music}?		6517381
k:키|height	n	I think that Tom is about the same {height} as you.	나는 톰이 네 키와 거의 비슷한 것 같다고 생각해.	7508450
k:키|key	n	Could you please tell me again where you put the {key}?	키를 어디다 뒀는지 다시 얘기해 주시겠어요?	953169
k:키스|kiss	n	If I were you, I'd {kiss} Tom.	내가 너라면 톰에게 키스할 거야.	5837895
k:키우다|grow, raise	v	How many kinds of vegetables do you {grow} in your garden?	정원에서 키우는 야채의 종류가 얼마나 되나요?	953342
k:타다|ride, get on	v	Tom wants to learn how to {ride} a bicycle.	톰은 자전거를 타는 방법을 배우고 싶어한다.	7423340
k:타오르다|blaze up, flare up	v	A fire was seen to {blaze up} far away.		25836
k:타인|another person, stranger	n	It could have been {another person}.		6440779
k:탁구|table tennis	n	I don't play tennis, but I play {table tennis}.	나 테니스는 못 치는데 탁구는 할줄 알아.	6912645
k:탁자|table	n	The {table} is long.	그 탁자는 길다.	8767099
k:탄생|birth	n	He is German by {birth}.	그는 출생지로 따지면 독일인입니다.	300466
k:탈출|escape	n	Make sure that the dog does not {escape}.		48292
k:탑|tower	n	You can see the {tower} from here.	여기에서 타워가 보여.	10326084
k:탑승객|passenger	n	He opened the {passenger} door for her.		8519195
k:태국|Thailand	n	Taiwan is not {Thailand}.	대만은 태국이 아닙니다.	6013131
k:태권도|taekwondo	n	William used his {taekwondo} skills.		11607912
k:태도|attitude	n	Tom's {attitude} has changed.	톰의 태도가 변했어.	4496409
k:태어나다|be born	v	Genius must {be born}, and never can be taught.		278967
k:태풍|typhoon	n	We couldn't go out because of the {typhoon}.		400156
k:택하다|select, choose	v	{Choose} either one or the other.	둘 중 하나를 선택하세요.	72931
k:터널|tunnel	n	This {tunnel} must be the only way out.		11715083
k:터미널|terminal	n	Go out of the {terminal} and turn right.		41243
k:터지다|burst, explode	v	I thought that my head would {explode}.	머리가 터질 거 같아	7173969
k:턱|chin	n	Keep your {chin} up! Everything will be better soon.		14008622
k:털|hair, fur	n	Tom cut his own {hair}.	톰은 자신의 머리를 잘랐다.	9826443
k:털다|shake off	v	I can't seem to {shake off} this cold.		7791558
k:텅|empty	r	The house is {empty}.	집이 비어 있다.	3426308
k:테니스|tennis	n	I don't play {tennis} after school.	나는 방과후에 테니스를 치지 않는다.	2152605
k:테니스장|tennis court	n	Are you on your way to the {tennis court}?		1299381
k:테스트|test	n	Is this a {test}?	이거 테스트야?	2573686
k:테이프|tape	n	You can keep this {tape} until tomorrow.		323329
k:토끼|rabbit	n	Next year is the year of the {rabbit}.		684674
k:토론|discussion, debate	n	We need to have a {discussion} about this.		7541841
k:토마토|tomato	n	I became as red as a {tomato}.		13119194
k:토요일|Saturday	n	Every {Saturday} we clean the whole house.	매주 토요일마다 우린 대청소를 해.	682425
k:토의|discussion, debate	n	Last night I had a {discussion} with her.		11790063
k:토하다|vomit, throw up	v	It looked like Tom was about to {vomit}.		7516386
k:통|completely	r	I thought I was {completely} over Mary.		1961292
k:통|container, barrel	r	I can't get this {container} open...		3844581
k:통계|statistics	n	I'm going to talk about {statistics} today.		11274377
k:통과|pass	n	Tom gave Mary some advice on how to {pass} multiple-choice tests.	탐은 메리에게 선다형 시험에 통과하는 방법에 대해 조언했다.	1028877
k:통신|communication	n	You and I have a {communication} problem.		11565055
k:통역|interpretation	n	There can be only one {interpretation}.		3214409
k:통증|pain, ache	n	You look like you're in a lot of {pain}.		6245674
k:통통하다|chubby	a	I know that Tom is a little {chubby}.		7518320
k:통하다|flow, pass	v	We're just going with the {flow}.		5729658
k:통행|passing, passage	n	No one can stop the time from {passing}.		1509854
k:통화|phone call	n	There's a {phone call} for you from Tom.		7120475
k:퇴근|leaving work	n	Are you really {leaving work} early today?		1886323
k:퇴원|leaving the hospital	n	He was {leaving the hospital}.		12835639
k:퇴직|retirement	n	You should think about your {retirement}.		3364236
k:투자|investment	n	I don't think it is a good {investment}.		5403699
k:투표|vote, ballot	n	I don't know who I'm going to {vote} for.		12362948
k:튀김|fried food	n	Don't eat too much {fried food}.		11935507
k:트럭|truck	n	I used to drive a {truck}.	나는 트럭을 운전했었다.	5189378
k:특기|specialty, one's skill	n	That is a {specialty} of my country.		10620877
k:특별하다|special	a	They must've hidden it somewhere very {special}.	그들은 아주 특별한 곳에 숨겨둔 것이 틀림없어	8619776
k:특수|unusual	n	It's not {unusual} for people to do that.		10763166
k:특정|specific	n	You have to be more {specific} than that.		2954552
k:튼튼하다|strong	a	Tom is tall and {strong}.	톰은 키도 크고 힘도 세다.	1692631
k:틀다|turn on, play	v	Please teach me how to {play} this game.	게임 어떻게 하는지 가르쳐주세요.	4678409
k:틀리다|be wrong, be incorrect	v	Something seems to {be wrong} with this watch.		58934
k:틀림없다|sure enough	a	You said it would rain and {sure enough} it did.		3060958
k:틈|gap, crack	n	I sense a {gap} between me and my family.		13002108
k:티셔츠|T-shirt	n	You had the same {T-shirt} on yesterday.		12188299
k:팀|team	n	What's your favorite {team}?	가장 좋아하는 팀은 어떤 팀이야?	8355346
k:파란색|blue	n	The girl wearing the {blue} coat is my daughter.	파란색 코트를 입고 있는 여자아이는 제 딸입니다.	2349317
k:파랑|blue	n	The {blue} roses are very beautiful.	파란 장미는 아주 아름답습니다.	981045
k:파랗다|blue	a	Tom is wearing a {blue} coat.	톰은 파란 코트를 입고 있어.	8351441
k:파일|file, binder	n	Give me the {file}.	나한테 파일 줘.	3151478
k:파출소|police box	n	Ask at the {police box} over there.		240629
k:파트너|partner	n	I know that Tom would be a good {partner}.		7515060
k:파티|party	n	You should've gone to Tom's {party}.	톰 파티에 갔었어야지.	6345163
k:판단|judgment, decision	n	It's not my {decision}.	내가 결정한 게 아니다.	2713638
k:판매|sale, selling	n	This house is not for {sale}.	이 집은 팔려고 내놓은 집 아니에요.	60133
k:팔|arm	n	He broke his left {arm}.	그는 왼팔을 부러뜨렸다.	296680
k:팔|eight	n	I got married {eight} years ago.	8년 전에 결혼했어요.	5156879
k:팔꿈치|elbow	n	She hurt her {elbow} when she fell down.		310866
k:팔리다|be sold	v	This is a house to let, not to {be sold}.		55537
k:팔십|eighty	n	Not a few people live to be over {eighty}.		72336
k:팔월|August	n	Where were you in {August} last year?		6389644
k:패션|fashion	n	I've always wanted to work in {fashion}.		10775847
k:패스트푸드|fast food, junk food	n	Tom is addicted to {junk food}.	톰은 패스트푸드 중독자야.	5817754
k:팬|fan	n	When was the last time you used a {fan}?		6344680
k:퍼지다|spread out, flare out	v	The fire quickly {spread out}.		11196551
k:퍽|quite, very much	r	I've never seen anything {quite} like this.	이런 거 한 번도 본 적이 없어.	2585749
k:페이지|page	n	I can't find the {page} I'm looking for.		8584163
k:펴내다|publish	v	Are you going to {publish} that?		11940516
k:펴다|open, spread out	v	Do you want to {open} up your own restaurant?	식당을 열고 싶으신가요?	6169347
k:편견|prejudice, bias	n	Sometimes the {prejudice} isn't so clear.		7911989
k:편리|convenience, handiness	n	You can come at your {convenience}.		279441
k:편안|comfort, ease	n	That doesn't give me a lot of {comfort}.		9072878
k:편의|convenience	n	Please visit us at your {convenience}.		54350
k:편하다|comfortable, easy	a	Tom didn't seem to be {comfortable}.	톰은 편해 보이지 않았다.	7131803
k:편히|comfortably, easily	r	To live {comfortably}, he needed money.		12926576
k:펼쳐지다|be opened, be spread out	v	The door could not {be opened}.		39051
k:펼치다|open, spread out	v	Leave the door {open}.	문을 열어둬.	1033665
k:평|criticism, comment	n	She doesn't take {criticism} well.		11427576
k:평가|evaluation	n	The {evaluation} could take months.		4664611
k:평균|average, mean	n	What is the {average} height of the players?	선수들의 평균 신장은 어느 정도입니까?	45646
k:평등|equality	n	There is no {equality} in nature.		9049470
k:평범하다|ordinary, usual	a	This is something out of the {ordinary}.		2784292
k:평생|entire life	n	You have your {entire life} before you.		6407730
k:평소|usual, usually	n	He arrived earlier than {usual}.	그 사람은 평소보다 일찍 도착했어.	289079
k:평일|weekday	n	She works 9-5 every {weekday}.		2463505
k:평화|peace	n	He lives in {peace}.	그는 평화 속에 살고 있다.	300547
k:평화롭다|peaceful	a	The scenery is beautiful and my mind is {peaceful}.	풍경은 아름답고 마음은 평화롭습니다.	7342510
k:폐지|abolishment, repeal	n	I think they should {repeal} that law.		4499559
k:포근하다|cozy, mild	a	He lives in a little {cozy} house.		299322
k:포기|giving up	n	I didn't know what I was {giving up}.		1887189
k:포도|grape	n	That's not wine, but just {grape} juice.		10008262
k:포도주|wine	n	She drinks a little {wine} at times.	걔는 가끔 와인을 좀 마셔.	311710
k:포장|wrapping, gift-wrapping	n	Have you been {wrapping} everything?		9444551
k:포장지|wrapping paper, wrapper	n	She went and bought {wrapping paper}.		13823827
k:포크|fork	n	You're supposed to eat it with a {fork}.		12331417
k:포함|inclusion, coverage	n	Everyone has medical {coverage}.		5733183
k:폭넓다|wide, broad	a	The door is {wide} open for everyone.		12205520
k:폭발|explosion	n	She said that she heard an {explosion}.		7392914
k:폭설|heavy snow, high snowfall	n	In the morning, there was {heavy snow}.		12094835
k:폭우|heavy rain, downpour	n	They say we're going to get {heavy rain}.		275558
k:폭포|waterfall, falls	n	That {waterfall} is really something.		5942242
k:표면|surface	n	That's just how it looks on the {surface}.		10506112
k:표시|indication, marking	n	There was no {indication} that anything was wrong.		3638379
k:표정|facial expression	n	She stared at him without any {facial expression}.		10701427
k:표준|standard, criterion	n	We tried to come up to the {standard}.		263261
k:표현|expression, representation	n	That's my favorite {expression}.	이게 바로 내가 가장 좋아하는 표현이야.	5760331
k:푸르다|blue, green	a	The sky is {blue}.	하늘은푸른이에요.	18275
k:푹|soundly	r	I hope that you are able to sleep {soundly}.		6887287
k:풀|grass, herb	n	Please don't walk on the {grass}.	잔디를 밟지 마세요.	6845171
k:풀다|untie	v	They started to {untie} their shoes.		7407147
k:품|bosom, arms	n	He was happy in the {bosom} of his family.		24083
k:품다|embrace, brood	v	Let's {embrace} each day for what it is.		11467208
k:품질|quality	n	What is more important than {quality}?		12156621
k:풍경|scenery, scene	n	I could really use a change in {scenery}!		620598
k:풍기다|smell, give off	v	This water doesn't {smell} like anything.		10501739
k:풍부하다|rich, abundant	a	I hear you're very {rich}.	당신이 돈이 많다고 들었다.	69118
k:풍속|custom	n	This {custom} should be done away with.		59907
k:풍습|manners and customs	n	This book is on the {manners and customs} of America.		57039
k:프라이팬|frying pan	n	I think we should buy a new {frying pan}.		10444905
k:프랑스|France	n	{France} is in Western Europe.	프랑스는 서유럽에 있습니다.	1518705
k:프로|professional, specialist	n	Do you think you need {professional} help?		6713446
k:프로그램|program, list of shows	n	What {program} did you make that with?		9640880
k:프린터|printer	n	I hardly ever use my {printer} anymore.	난 요즘 프린터를 거의 안 써.	6345782
k:플라스틱|plastic	n	Would you like a {plastic} or paper bag?		6759897
k:피곤|tiredness, exhaustion	n	I noticed their {tiredness}.		13668572
k:피다|bloom, blossom	v	These flowers are just about to {bloom}.		5812886
k:피로|tiredness, exhaustion	n	We'll get rid of our {tiredness} when we arrive home.		12966559
k:피서|summer vacation	n	Where did you spend your {summer vacation}?	여름방학을 어디서 보내셨어요?	2613706
k:피아노|piano	n	I don't play the {piano} as often as I used to.	나는 피아노를 예전만큼 자주는 안 쳐.	7734559
k:피자|pizza	n	Where did you learn to make {pizza}?	피자 만드는 법을 어디서 배웠어?	6563567
k:피하다|avoid	v	That is something we can't {avoid} doing.		10075254
k:피해|harm, damage	n	I don't think there was any {harm} done.		2323158
k:필수|essentials, requirements	n	I'm not quite sure if we can meet your {requirements}.	우리가 당신의 요구를 충족시켜 드릴 수 있을지 모르겠네요.	6872944
k:필수적|essential	n	Food is {essential} for living things.		12169301
k:필수품|essentials, necessities	n	He packed his bag with {essentials}.		13218404
k:필요|need, necessity	n	Why should we {need} more money?	왜 우리 돈이 더 필요해?	3822288
k:필요성|necessity, need	n	There is no {necessity} for you to do that.		71574
k:필통|pencil case	n	The {pencil case} is now under the table.		12245747
k:하긴|in fact, in truth	r	It is {in fact} your fault.		42337
k:하나|one	n	Let me buy you a new {one}.	내가 새 걸로 하나 사줄게.	280280
k:하나하나|one at a time, separately	n	He lives {separately} from his family.		12500644
k:하루|day	n	I work on the computer all {day}.	나는 하루 종일 컴퓨터로 일한다.	5696499
k:하숙|boarding house, lodging	n	Could you recommend a cheap {boarding house}?		4823574
k:하얀색|white	n	We have a {white} cat.	우린 하얀색 고양이를 가지고 있어.	1045519
k:하양|white	n	She has a cat. The cat is {white}.	그 사람은 고양이를 키워. 그 고양이는 흰색 고양이야.	316114
k:하얗다|white	a	Tom painted his room {white}.	톰은 자기 방을 하얗게 칠했어.	3170601
k:하여튼|in any case, anyway	r	We made up our mind to come {in any case}.		36972
k:하지만|but, however	r	I'm sorry, {but} I can't.	죄송하지만 못하겠어요.	489424
k:하차|getting off, alighting	n	I'll be {getting off} at the next stop.		8216159
k:하품|yawn	n	It looks like you're trying not to {yawn}.		5936814
k:하하|ha-ha	r	Funny how? Funny {ha-ha} or funny odd?		2079448
k:학기|semester, term	n	I'm thinking about learning Korean next {semester}.	다음 학기에 한국어를 배울까 생각해요	8710015
k:학년|school year	n	This happened at the end of the {school year}.		8495303
k:학력|level of education	n	What's your highest {level of education}?		14011208
k:학문|learning, study	n	I'm not very interested in {learning} French.	프랑스어 배우는 것은 그다지 관심 없어.	6743545
k:학부모|parents	n	I want to meet Tom's {parents}.	나는 톰의 부모를 만나고 싶어.	6227757
k:학비|tuition, school expenses	n	My parents pay my college {tuition}.		9694588
k:학습|learning, study	n	Tom has a {learning} disorder.	톰은 학습 장애가 있어.	2060077
k:학용품|stationery	n	He bought some {stationery} at the school store.		294817
k:학자|scholar	n	We all took him to be a great {scholar}.		248322
k:한|one	n	He only speaks {one} language.	그는 한 가지 언어만 말할 수 있다.	2344739
k:한|resentment, grief	n	They may feel some {resentment}.		5731949
k:한|limit, end	n	After all, everything has a {limit}.		13336522
k:한가운데|middle, center	n	We're in the {middle} of something here.		3114014
k:한가하다|leisurely, unhurried	a	In the morning, I just want to have a {leisurely} start.		328331
k:한겨울|midwinter	n	It happened at some point in {midwinter}.		4459981
k:한결|better, more	r	I hope you feel {better} soon.	빨리 나아지길 바라요.	5250540
k:한계|limit, boundary	n	There is a {limit} to everything.		67411
k:한국말|Korean, Korean language	n	You understand {Korean}, don't you?	한국말을 이해하시지요?	961732
k:한국어|Korean, Korean language	n	I have been studying {Korean} for 1 year.	한국어를 1년 째 공부하고 있습니다.	8629195
k:한국인|Korean, Korean people	n	Does John want to see a {Korean} movie?	존이 한국 영화를 보고 싶어해요?	961938
k:한국적|Korean, Korean style	n	I want to eat {Korean} food.	한국 음식을 먹고 싶어요.	961889
k:한국적|Korean	n	How do you say it in {Korean}?	한국어로 어떻게 말해요?	13192529
k:한낮|midday, noon	n	Will you be at home at {midday} today?		13731442
k:한눈|a glance	n	At {a glance} I knew that he was tired.		27193
k:한동안|for a while	n	Wait {for a while}. I'll make you some.		40101
k:한두|one or two	n	My watch may be {one or two} minutes fast.		251024
k:한둘|one or two	n	My watch might be {one or two} minutes fast.		2283176
k:한때|one time, once	n	I used to go swimming {once} a week, but I don't anymore.	한때 일주일에 한번 수영하러 가곤 했었는데, 이젠 더 이상 안 가.	6947061
k:한때|temporarily, briefly	n	The beach is about to {temporarily} close.		10025319
k:한마디|one word, single word	n	In {one word}, he made a lot of money.		2660317
k:한밤중|midnight	n	I've got to get back home by {midnight}.		1972586
k:한순간|instant, moment	n	The world will change in an {instant}.		271097
k:한숨|sigh	n	She came, she saw, she let out a {sigh}.		10320808
k:한식|Korean food	n	I like {Korean food}.	전 한국 요리를 좋아해요.	2263576
k:한식집|Korean restaurant	n	We had dinner at a {Korean restaurant}.		12481129
k:한여름|midsummer	n	There are often many parties around {Midsummer}.		6135573
k:한자|Chinese characters	n	How many {Chinese characters} did you learn?	한자를 몇 개 배웠어요?	10204028
k:한잔|a cup of, a drink	n	Have {a cup of} milk. It will do you good.		32208
k:한쪽|one side, one part	n	The news report only told {one side} of the story.		1114962
k:한참|for a while	n	Why don't you have a rest {for a while}?		53406
k:한창|peak, height	n	Summer wasn't at its {peak} yet.		11686587
k:한창|at the peak, in bloom	n	The flowers are still {in bloom}.		23755
k:한층|more, much more	r	I want to know {more} about them.	그들에 대해 더 알고 싶다.	3920812
k:할머니|grandmother, granny	n	You were with my {grandmother} all day.		9684657
k:할부|installments	n	Will we take it in {installments}?		11169008
k:할아버지|grandfather, grandpa	n	I can't believe Tom is a {grandfather}.	톰이 할아버지라니 믿을 수 없어.	8222871
k:할인|discount, reduction	n	Are there any {discount} tickets for me?	저에게 해당되는 할인 티켓은 없나요?	25180
k:함께|together, along with	r	I'm happy we're working {together}.	같이 일할 수 있어서 행복해.	2540935
k:함부로|thoughtlessly, carelessly	r	Your money shouldn't be spent {carelessly}.		11441387
k:합리적|rational	n	Man is a {rational} animal.	인간은 이성이 있는 동물이에요.	3114635
k:합리적|rational, reasonable	n	I like to think I'm a {rational} person.		6038082
k:합의|agreement, consensus	n	I'm sure we can come to an {agreement}.		1891138
k:합치다|combine, unite	v	It's hard to {combine} study and work.		7426176
k:합하다|combine, put together	v	I'm trying to {combine} them all.		12293159
k:항공|aviation	n	{Aviation} does not forgive mistakes.		10289585
k:항상|always, all the time	r	I {always} do that when I'm nervous.	난 불안할 때 항상 그걸 해.	6716076
k:항의|protest, complaint	n	They no longer felt a need to {protest}.		802400
k:해|sun	n	It won't be long before the {sun} rises.	해가 뜨기까지는 그리 오래 걸리지 않을 것이다.	11104871
k:해|harm, damage	n	Do you see any {harm} in me doing that?		6248865
k:해결|solution, settlement	n	I don't think this is a good {solution}.		13824012
k:해결책|solution, answer	n	Are you sure that's the only {solution}?		10018504
k:해내다|accomplish	v	I think Tom won't {accomplish} anything.		1027496
k:해당|applicable	n	This law is {applicable} in every case.		5194230
k:해돋이|sunrise	n	Did you see the {sunrise} this morning?		3096138
k:해롭다|harmful, bad	a	Too much of anything is {harmful}.		13688391
k:해마다|every year, each year	r	Tom goes to Boston {every year}.	톰은 매년 보스턴에 가요.	1025676
k:해물|seafood	n	He has never had a problem with {seafood}.		8593647
k:해변|beach, coast	n	Have you ever been to this {beach} before?	이 해변에 와본 적 있어?	8462511
k:해산물|seafood	n	Both Tom and Mary like {seafood}.		6525156
k:해석|interpretation	n	What is your {interpretation} of that?		3888527
k:해설|explanation	n	I do not have an {explanation} for that.		9701909
k:해소|resolution, relief	n	This medicine will give you some {relief}.	이 약이 좀 편하게 해줄거에요.	56564
k:해수욕장|beach	n	My house is near the {beach}.	우리 집은 해안가에 있다.	8336492
k:해안|coast, seaside	n	How far is it from here to the {coast}?		7847597
k:해외|foreign country, overseas	n	I am all alone in a {foreign country}.		256615
k:해치다|damage, ruin	v	Hasn't Tom done enough {damage} already?		4850066
k:핸드백|handbag, purse	n	You've put too many things in your {handbag}.		10091549
k:햄버거|hamburger	n	Did you say you wanted a {hamburger}?		12278720
k:햇볕|sunshine, sunlight	n	This room doesn't get much {sunshine}.		57299
k:햇빛|sunlight	n	This room doesn't get enough {sunlight}.		10191192
k:햇살|sunlight, sunshine	n	This room doesn't get much {sunlight}.		944543
k:행동|action, behavior	n	He is a man of {action}.	그는 행동력 있는 사람이다.	296362
k:행사|event, occasion	n	I don't know everything about the {event}.		254412
k:행사장|venue, stage	n	Where is the {venue} for the meeting?		3221535
k:행운|luck, fortune	n	She was jealous of her neighbor's good {fortune}.	그는 이웃주민의 행운을 부러워했다.	317465
k:행위|act, action	n	Many people {act} like that.	많은 사람들이 저런 식으로 행동해.	3986996
k:향|incense	n	What kind of {incense} is this?		12086370
k:향기|scent, fragrance	n	I can't forget the {scent} of his hair.		1992973
k:향상|improvement, enhancement	n	There's a lot of room for {improvement}.		5852088
k:향수|perfume	n	Did Mary like the {perfume} Tom gave her?		12288914
k:허가|permission, approval	n	How did you get {permission} to do that?		6345194
k:허락|approval, consent	n	I won't do that without Tom's {approval}.		3417729
k:허리|waist, lower back	n	This is a bit too loose around my {waist}.	이건 허리가 좀 너무 크네.	673753
k:허리띠|belt	n	I like the one with a white {belt}.		282572
k:허용|permission, allowing	n	Do we need to get {permission} from Tom?		10648959
k:허허|ha-ha, ho-ho	r	{Ha-ha}, you always stretch when class is over don't you?		328220
k:험하다|rough, rugged	a	Things are a little {rough} right now.		5933682
k:헤매다|wander, roam	v	Come {wander} around the world with me.		10569396
k:헤엄치다|swim	v	I saw her {swim}.	나는 그녀가 헤엄치는 것을 봤다.	261029
k:헬스클럽|gym	n	She told me she was going to the {gym}.		7392486
k:혀|tongue	n	Language is the music of the {tongue}.		13891990
k:현관|entrance, porch	n	Tom is sitting on the {porch}.	톰은 현관에 앉아 있어.	8366851
k:현대인|modern people	n	{Modern people} cannot do without cars.		239638
k:현대적|modern	n	You need to understand the {modern} world.		10316033
k:현대적|modern, modernistic	n	{Modern} languages change all the time.		10157012
k:현상|phenomenon	n	It's a {phenomenon} I've never seen before.	본 적 없는 현상이야.	13155892
k:현실|reality	n	The only truth is {reality}.	단 하나의 진실은 현실이다.	6305186
k:현실적|realistic	n	I don't think that this is {realistic}.		7231526
k:현실적|realistic, practical	n	We need to be more {realistic} than that.		5620254
k:현재|now, present	n	At {present}, he is in Canada.	현재, 그 사람은 캐나다에 있어.	323799
k:현재|currently, now	n	Tom {currently} lives alone in a small apartment.	탐은 현재 작은 아파트에서 혼자 살고 있다.	1095007
k:협력|cooperation, collaboration	n	To do that, I'll need your {cooperation}.		9142155
k:협조|cooperation, help	n	Could you {help} me find my dog?	내 강아지 찾는 걸 도와줄 수 있어?	4016340
k:형|older brother	n	Where is your {older brother} right now?		3054336
k:형님|older brother	n	You look just like your {older brother}.		1396428
k:형제|brothers	n	My mother has four {brothers}.	우리 어머니는 남자 형제가 넷이다.	320580
k:형편|circumstances	n	The {circumstances} were different then.		4493841
k:혜택|benefit, advantage	n	Doing things in this way has no {benefit}.		997909
k:호감|good feeling	n	I have a very {good feeling} about this.		2358839
k:호기심|curiosity, inquisitiveness	n	Just out of {curiosity}, what would you do?		2953164
k:호두|walnut	n	The tree by the river is a {walnut} tree.		13585322
k:호랑이|tiger	n	Have you ever seen a {tiger} around here?		2641043
k:호박|pumpkin	n	Why didn't you eat the {pumpkin} he gave you?		11998576
k:호수|lake	n	I went skating on the {lake}.	나는 호수에 스케이트를 타러 갔다.	253989
k:호실|room	n	There was almost nothing in the {room}.	방 안에 남는 게 거의 없었다.	44245
k:호주머니|pocket	n	He took something out from his {pocket}.		3120173
k:호흡|breathing, breath	n	I'm having trouble {breathing}.	숨쉬기가 힘들어.	3619010
k:혹시|by any chance	r	Would your name be Tom, {by any chance}?		2847803
k:혹은|or, if not	r	Are you going to do this {or} what?	너 이걸 할 거야 뭐야?	8532888
k:혼나다|get scolded	v	He may well {get scolded} for doing that.		283162
k:혼내다|scold, rebuke	v	He couldn't bring himself to {scold} her.		8521611
k:혼자|alone	n	I think Tom is {alone} in his room.	톰은 혼자 자기 방에 있을 것 같아.	7519282
k:홀수|odd number	n	It's an {odd number}.		10241764
k:홍차|black tea	n	I like coffee better than {black tea}.		2201119
k:화|anger, fury	n	She went out of the room in {anger}.	그녀가 화나서 방에서 나갔다.	315967
k:화가|painter, artist	n	Didn't you know that Tom was a {painter}?		6242592
k:화나다|get angry, be furious	v	Don't {get angry}. It won't help you.		63661
k:화려하다|colorful, flashy	a	Love makes the world more {colorful}.		11523942
k:화분|flower pot, plant pot	n	The {flower pot} was broken.		12365351
k:화요일|Tuesday	n	Let's meet on {Tuesday}.	화요일에 만나요.	961663
k:화장대|dressing table	n	Ivan sat at the {dressing table}.		11830368
k:화장지|toilet paper	n	There's no {toilet paper} in the bathroom.	화장실에 휴지가 없다.	12462044
k:화장품|cosmetics, makeup	n	I wish to buy some {cosmetics}.		12705727
k:화재|fire	n	Where were you at the time of the {fire}?		2892822
k:화제|topic	n	I think that it won't even be a {topic}.		7110977
k:화창하다|fine, sunny	a	It was a beautiful {sunny} day.	아름답고 화창한 날이었다.	318154
k:화폐|currency, money	n	That will cost you a lot of {money}.	아주 많은 돈이 들 거야.	3698150
k:화해|reconciliation	n	Is there hope for {reconciliation}?		12774864
k:확|suddenly	r	Why did you {suddenly} change your mind?		10827869
k:확보|securing, obtaining	n	There's no way of {securing} it.		6576556
k:확산|spread, dispersion	n	English has {spread} all over the country.		26253
k:확신|belief, conviction	n	I have no great {belief} in my doctor.		258259
k:확실히|certainly, surely	r	It had {surely} been a hard life.	힘든 삶이었던 것이 틀림없다.	13117326
k:확인|check, affirmation	n	Please {check} the attached file.	첨부파일을 확인해 주십시오.	1577693
k:환경|environment	n	Do you like the work {environment} here?		11892080
k:환불|refund, money back	n	We're still waiting for the {refund}.		7116951
k:환상|illusion, fantasy	n	Is love real or is it just an {illusion}?		3976756
k:환상적|illusionary, dreamy	n	Her voice now took on a {dreamy} quality.		9139941
k:환영|welcome	n	You're {welcome} here any time you like.		8185284
k:환영회|welcome party, reception	n	We had a {welcome party} for her.		309124
k:환율|exchange rate	n	What is the {exchange rate} today?		242502
k:환자|patient, sick person	n	The {patient} looked healthy.	환자 분은 건강해 보였습니다.	8826685
k:환하다|bright, light	a	It's still {bright} outside.	밖은 아직 환해요.	4573423
k:활기|vitality, energy	n	It came back to life with even more {vitality}.		10275087
k:활동|activity, movement	n	The more fun the {activity}, the better.		10946163
k:활동적|active	n	Some animals are {active} at night.	어떤 동물들은 야행성이야.	324016
k:활동적|active, energetic	n	Do you think that Tom is still {active}?		7129630
k:활발하다|lively, cheerful	a	You don't look very {lively} today.		12927002
k:활발히|vigorously, energetically	r	He walked {vigorously} ahead of us.		293451
k:활용|use, utilization	n	I {use} this all the time.	나는 항상 이걸 쓴다.	5207754
k:활짝|wide open	r	I keep my eyes {wide open} all the time.		13010256
k:회|raw fish	n	You don't like {raw fish}, do you?		9725220
k:회담|talk, meeting	n	Why don't you ever {talk} to Tom?	왜 너는 톰에게 말조차 안 하려고 하는 거야?	5937933
k:회복|recovery, revitalization	n	There is little hope of his {recovery}.		283475
k:회비|membership fee, dues	n	How much is the {membership fee}?		9806964
k:회사원|employee, office worker	n	I'd like to be an {employee} in a company.		1546057
k:회색|gray	n	Not all of my cats are {gray}.	우리 고양이들 모두가 회색인 건 아니야.	8032415
k:회원|member	n	I'm still a {member}.	난 아직도 회원이야.	5166512
k:회의|meeting, conference	n	The {meeting} ended at noon.	그 회의는 정오에 끝났다.	22566
k:회의실|meeting room	n	The door of the {meeting room} is open.		1651507
k:회화|talk, dialogue	n	You need to {talk} to Tom in person.	넌 톰한테 직접 대화할 필요가 있어.	7806269
k:횟수|number of times, frequency	n	I've been to Boston a {number of times}.		12816180
k:횡단보도|crosswalk, crossing	n	I saw him {crossing} the road.	그가 거리를 건너는 것을 보았다.	260129
k:효과|effect, efficacy	n	His words had a great {effect} on my life.		286160
k:효과적|effective	n	I know a very {effective} way to do that.		6244791
k:효과적|effective, effectual	n	Do you want to be more {effective}?		10873353
k:효율적|efficient	n	You should study in an {efficient} manner.	너는 더 능률적으로 공부해야 된다.	320421
k:효율적|efficient, effective	n	I am not so {efficient} as I used to be.		8067479
k:후|after, later	n	I'll be back {after} lunch.	점심 후에 돌아오겠다.	2545509
k:후반|second half, latter part	n	They did not manage to keep it up in the {second half}.		3361621
k:후배|junior	n	I know that Tom is in {junior} high school.		11934178
k:후보|candidate, candidacy	n	Tom considers himself a worthy {candidate}.	톰은 자신이 좋은 후보라고 생각한다.	3723469
k:후식|dessert	n	Tom doesn't eat {dessert}.	톰은 디저트를 안 먹는다.	6825807
k:후추|pepper	n	There's way too much {pepper} in this.		9289005
k:후회|regret, remorse	n	Don't say something you'll {regret} later.	네가 나중에 후회할 만한 말은 하지마.	3050622
k:후회스럽다|regretful, remorseful	a	He is {regretful} that he couldn't go.		296353
k:훈련|training, drill	n	One should not confuse education with job {training}.	교육과 직업 훈련을 혼동해서는 안 된다.	544646
k:훌륭하다|great, excellent	a	This is a {great} book.	이것은 훌륭한 책이다.	1616980
k:훔치다|steal, rob	v	How do I know that you won't {steal} it?		7516823
k:훨씬|by far, much	r	I feel {much} better.	기분이 훨씬 낫다.	358061
k:휴가철|holiday season	n	I hope you enjoy this {holiday season}.		7673565
k:휴게실|lounge, waiting room	n	How many people are in the {lounge}?		9837108
k:휴대|portable	n	Who has a {portable} computer?		12563606
k:휴식|break, rest	n	Let's have a 10-minute {break}.	10분간 쉬죠.	10209430
k:휴양지|resort, getaway	n	There were very few people at the {resort}.		11893681
k:휴지|tissue	n	Do you have a {tissue} for me?		8453829
k:휴지통|trash can	n	Put the trash in the {trash can}.		13892504
k:휴학|leave of absence	n	I'm taking a {leave of absence}.		2542311
k:흉내|imitation, mimicry	n	I don't care for {imitation}.		261961
k:흐르다|flow, run	v	We need to just go with the {flow}.		10564317
k:흐름|flow, stream	n	Let the water {flow}, will you!		12664703
k:흐리다|cloudy	a	The sky is {cloudy} today.	오늘 하늘은 흐렸다.	3071532
k:흑백|black and white	n	Things are not always {black and white}.		5319756
k:흔들다|wave, sway	v	There's a big {wave} coming.		12916710
k:흔들리다|wave, sway	v	A cold {wave} passed over Japan.		21120
k:흔적|trace, mark	n	The police will be able to {trace} the number.		11645552
k:흔하다|common, commonplace	a	Tom is a {common} name.	톰은 흔한 이름이다.	3413332
k:흔히|often, commonly	r	I {often} borrow books from the library.	나는 도서관에서 종종 책을 빌린다.	6845074
k:흘러가다|flow, run	v	I'm going with the {flow}.		7590583
k:흘러나오다|come out, ooze	v	Would you like to {come out} and play?		1886413
k:흘러내리다|flow down, roll down	v	Though tears may {flow down} your face, I won't look back.		4094882
k:흘리다|spill	v	Did you {spill} something on yourself?		12282073
k:흙|soil	n	Children love to play in the {soil}.		11505157
k:흡수|absorption, intake	n	Where does food {absorption} take place?		10856494
k:흥미|interest, curiosity	n	I know that this doesn't {interest} you.		2631442
k:흥미롭다|interesting, exciting	a	I've read your book. It was very {interesting}.	당신 책을 읽어봤었어요. 꽤 흥미롭더라구요.	6845039
k:흥분|excitement, thrill	n	I've had enough {excitement} for a while.		2359822
k:흩어지다|scatter, disperse	v	Don't {scatter} your things about.		64293
k:희다|white	a	It is {white} as snow.	눈처럼 하얘.	272579
k:희생|sacrifice	n	I will {sacrifice} everything for you.		12274289
k:흰색|white	n	Brown rice is boring. Serve {white} rice!	현미는 지긋지긋해. 백미밥을 줘!	10228712
k:힘|strength, power	n	That job takes a lot of {strength}.	그 일은 많은 힘이 필요하다.	2418455
k:힘들다|strenuous, laborious	a	Don't do anything {strenuous} tonight.		2285815
k:힘쓰다|work hard, try hard	v	My father said that I must {work hard}.		319162
k:힘차다|strong, powerful	a	I don't think Tom and Mary are {strong}.		6516199
`;export{e as SENT_RAW};