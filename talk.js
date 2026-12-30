/* Talking: nobody starts by himself, you do. Strange people with secrets, treasures, a hidden car, and being hit by a car. */

/* ---------- small talk. a: the answer to "what's up?", o: what you can say next and what comes back ---------- */
const TALK=[
 {a:"b|Tired, man. I work three jobs, and one of them is looking for a fourth.",o:[["c|Which one pays the most?","t|The one where I do nothing. It's called sleeping at work."],["h|You should sleep more.","t|I tried. My boss called it Monday."]]},
 {a:"m|My car's gone. I parked it right here yesterday.",o:[["t|What color was it?","s|Why? Why do you ask? Was it you?"],["c|Maybe you forgot where you parked.","b|That's what my wife said. Then I forgot her birthday too."]]},
 {a:"h|I'm great! I found twenty dollars this morning!",o:[["c|Where did you find it?","w|In my brother's jacket. Don't tell him."],["h|What will you buy with it?","h|A burger. And the rest I'll invest in fries."]]},
 {a:"t|Living the dream. The one where you're late and have no pants.",o:[["t|I know that dream.","t|Everybody does. It's the only thing this city agrees on."],["c|Late for what?","b|Life, mostly. And the dentist."]]},
 {a:"w|Shh. I'm hiding from my landlord.",o:[["c|How much do you owe him?","w|Let's just say he named his boat after me."],["t|Is he the big guy behind you?","s|Where? Where? Oh, come on. Not funny, man."]]},
 {a:"c|Can't complain. Well, I can. But nobody listens.",o:[["c|I'm listening.","c|Okay. My knee hurts, the coffee is cold, and pigeons follow me. Thanks. I feel better."],["t|Try a louder voice.","s|Like this? Wow! That does feel good!"]]},
 {a:"h|Pretty good! I'm on a diet. Day one.",o:[["t|Is that a burger in your pocket?","m|It's for later. It's called planning."],["h|Good for you!","b|Don't say that. Now I have to do it."]]},
 {a:"m|Don't ask. My ex just drove by in a new car.",o:[["t|Was it a nice car?","m|It was a beautiful car. That's the problem."],["c|You're better off.","c|Yeah. You're right. I got to keep the toaster."]]},
 {a:"t|Same as always. No money, no plan, good hair.",o:[["c|Have you tried the Job Center?","t|Once. They offered me work. I ran."],["c|Buy some stocks.","b|I bought Potato Coin. I don't want to talk about it."]]},
 {a:"h|It's my birthday!",o:[["h|Happy birthday! How old are you?","t|Twenty nine. Again. Fifth year in a row."],["t|I didn't bring a present.","h|You said hi. That's more than my brother did."]]},
 {a:"w|Not good. I think my neighbor is a robot.",o:[["t|Why do you think so?","w|He goes to bed at ten, and he never complains. That's not human."],["c|Maybe he's just nice.","w|Nice? In this city? Come on."]]},
 {a:"c|I'm just out for some fresh air. My kids are inside.",o:[["h|How many kids do you have?","b|Two. But it sounds like nine."],["t|Do they know you're out here?","w|No. And you never saw me."]]},
 {a:"h|I'm in love, man!",o:[["h|Who's the lucky one?","h|The cashier at the market. I got a receipt and a smile!"],["t|It never ends well.","c|Let me have this. Just until Friday."]]},
 {a:"b|Waiting for the bus. I think it died.",o:[["c|How long have you been waiting?","b|What year is it?"],["c|Call a cab.","t|With what money? You see these shoes?"]]},
 {a:"m|Somebody ate my lunch at work. It had my name on it!",o:[["t|What was the name?","m|Lunch. Okay, I see it now."],["c|What was it?","w|My mother's soup. This is war."]]},
 {a:"h|I just quit my job! I feel amazing!",o:[["c|What are you going to do now?","w|I didn't get that far yet."],["t|Are they hiring?","t|They are now!"]]},
 {a:"t|I'm good. I'm always good. It's the city that's crazy.",o:[["c|What happened?","w|Yesterday a tank drove past my window. A tank! With the blinker on."],["c|You get used to it.","t|That's the scary part."]]},
 {a:"c|Thinking about getting a dog.",o:[["h|Do it! Dogs are great.","c|Yeah, but then I have to walk it. And I don't even walk myself."],["t|Get a fish.","t|I had a fish. It looked at me like my father."]]},
 {a:"b|My feet hurt, my back hurts, and the day isn't even over.",o:[["c|Go see a doctor.","t|I did. He said, drink water. I said, that's it? He said, that's eighty dollars."],["t|You're getting old.","m|I'm getting experienced. There's a difference."]]},
 {a:"h|Top of the world! I won at cards last night.",o:[["c|How much did you win?","h|A sandwich and a chair. But it's a really good chair."],["c|Be careful with that.","t|Careful is for people with bad cards."]]},
 {a:"w|I've got a date tonight. Do I look okay?",o:[["h|You look great!","h|Really? Okay! I'm just gonna be myself. Oh no. That's the problem."],["t|Are those the shoes you're wearing?","w|What's wrong with the shoes? Oh no. I'm going home."]]},
 {a:"m|The noise, man! Cars, horns, music, all night long!",o:[["c|Buy some earplugs.","s|What? I can't hear you! See? That's what I'm talking about!"],["c|Move to the hills.","t|And leave all this? Never."]]},
 {a:"t|I'm people watching. You're my favorite so far.",o:[["t|What did I do?","t|You talked to a stranger. Nobody does that. Respect."],["w|That's a little creepy.","c|Yeah, I heard it when I said it."]]},
 {a:"c|Good, good. I gave up coffee.",o:[["h|How do you feel?","s|Fantastic! Never better! Why is everything so loud?"],["t|I give you two days.","b|It's been one hour."]]}];
for(const t of TALK){t.a=ln_(t.a);t.o=t.o.map(ln_)}
const HIQ=ln_(["h|Hi, what's up?","c|Hey, how's it going?","h|Hi there!","c|Hello. How are you?","c|Hey. Nice day, right?","c|Excuse me, do you have a second?","h|Good to see you.","t|What's good?","c|Yo. How you doing?"]),
BYEQ=ln_(["c|Alright, see you around.","h|Take care!","c|I've got to go."]),BYE=ln_(["c|See you.","h|Take care, man.","t|Later. Don't get arrested.","c|Alright. Be safe out there.","b|Yeah, yeah. Bye.","h|Nice talking to you!","t|Finally. I mean, bye."]),
ASKQ={new:ln_("c|What else is new?"),more:ln_("c|What else?"),sec:ln_("w|Heard any secrets?")},TIPL=ln_(["w|Psst. I saw somebody hide a bag. I'll show you where, on your map.","t|If I did, I wouldn't tell you."]);
const wNum=w=>+String(w||'0').replace(/\D/g,'')||0,byeOf=w=>BYE[(wNum(w)*3+String(w).charCodeAt(0))%BYE.length],
 /* which small talk somebody knows */
 talksOf=p=>p.ci===undefined?null:p.ci<24?[TALK[p.ci],TALK[(p.ci+11)%24]]:p.ci<40?[TALK[(p.ci*5+3)%24]]:null,duoTalk=w=>TALK[(wNum(w)*7+5)%24];
const byeO=(w)=>({q:pick(BYEQ),a:byeOf(w),end:1});
function chatOf(p){if(p.who&&p.who[0]==='m'&&MYS[p.who])return mystTalk(p.who);const T=p.duo?[duoTalk(p.who)]:talksOf(p);
 if(T){p.tn=(p.tn??(Math.random()<.5?0:1))+1;const t=T[p.tn%T.length],L=t.o.map(([q,a])=>({q,a}));if(p.ci!==undefined&&p.ci<24){L.push({q:ASKQ.new,a:nextLine(p,crowdSet(p.ci).chat)});L.push({q:ASKQ.sec,go(){if(S.stash||S.day===p.tipD||Math.random()<.45)return{t:TIPL[1]};p.tipD=S.day;return{t:TIPL[0],f:stashNew}}})}L.push(byeO(p.who));return{n:'',hi:t.a,L}}
 if(p.qa){const i=p.li=((p.li??-1)+1)%p.qa.length,t=p.qa[i];return{n:'',hi:t[0],L:[{q:t[1],a:t[2]},byeO(p.who)]}}
 const N0=p.lines||(p.cop?COPL[wNum(p.who)%8]:null);if(N0&&N0.length){const i=p.li=((p.li??-1)+1)%N0.length,rest=N0.filter((_,j)=>j!==i);const mk=()=>({q:ASKQ.more,go(){return{t:rest.shift(),f(){if(rest.length&&CALL)CALL.c.L.splice(-1,0,mk())}}}});return{n:'',hi:N0[i],L:[...(rest.length?[mk()]:[]),byeO(p.who)]}}
 const S0=sayset(p);return{n:'',hi:seq(S0.hi),L:[byeO(p.who)]}}
/* somebody was talking, and you just talked too */
const INTR=ln_(["b|Hey, I didn't finish!","m|Let me finish, please.","t|Wow. I wasn't even done.","b|I'm still talking here!","m|Do you always interrupt people?"]),LEFT=ln_(["t|Okay. Bye to you too.","b|Hey! I was talking to you!","t|Nice talk. Very short.","m|And just like that, gone."]),SORRY=ln_(["w|Oh, sorry. Go ahead.","c|My bad. What were you saying?","w|Sorry, sorry. Please, finish."]);
/* these lines exist in twelve voices. Everybody gets the one that is closest */
function talkVox(p){const w=p.who,v=VOX[w];pack('tale3').catch(()=>{});if(!v||v.t3)return;v.t3=1;const L=TV3[(p.hum.L&&p.hum.L.fem?'f':'m')+(wNum(w)*7+w.charCodeAt(0))%6];if(L)for(const t in L)if(!v.l[t])v.l[t]=L[t]}
/* he wants to finish: "I didn't finish!" - "Sorry." - and then he says it */
function talkCut(then){const c=CALL;c.sub=null;callSay(seq(INTR),()=>{if(CALL!==c)return;c.o={go:then};sayMine(seq(SORRY))})}
/* you hear two people, or somebody who is still busy with a line */
const talking=p=>(voxBusy()&&talk.o===p)||(p.hum.talk||0)>.45||(p.room&&p.room.duo&&p.room.live.some(q=>(q.hum.talk||0)>.45));
function talkGo(p){if(!p||CALL)return;if(sheet)close();const c=chatOf(p),cut=talking(p)&&!STW[p.who];if(convo)convo=null;talkVox(p);quiet();TUT.k=1;if(P.v<.4)P.h=Math.atan2(p.x-P.x,p.z-P.z);P.skate=false;setBoard();CALL={k:'talk',free:1,p,c,who:p,used:[],o:{q:P.hq||HIQ[0],a:c.hi},st:'mine',t:0,mine:1};if(cut)CALL.o={q:P.hq||HIQ[0],go(){talkCut(()=>({t:c.hi}));return false}};p.tk=1;p.v=0;p.stay=1;p.hum.phone=0;voxWarm(p.who);voxWarm('me');$('call').hidden=false;sayMine(CALL.o.q);layout()}
function talkEnd(){const c=CALL;CALL=null;$('app').classList.remove('clo','clp');$('call').hidden=true;hush();subHush();if(c&&c.p){c.p.stay=.4;c.p.gt=6;if(c.p.ci!==undefined&&ONPHONE[c.p.ci]&&c.p.hum.phoneM&&c.p.act!=='dead')c.p.hum.phone=1}P.hum.talk=0}
function sayMine(q){const c=CALL;c.st='mine';c.txt=q;c.mine=1;c.t=Math.max(voice(P,q,true),.7+q.length*.045)+.15;P.hum.talk=c.t;callDraw()}
/* while you talk: stop when something bad happens */
function talkStep(dt){const c=CALL;if(!c||!c.p)return;const p=c.p;if(p.act||p.st==='panic'||p.hum.dead||DANGER>0||P.down||P.ko||P.car||P.gun||P.match||gym||sheet||P.fly||!sameRoom(p)){close();return}
 /* you walk away: he stops. Sometimes he has an opinion about it */if(dist(p,P)>4.7){const s=c.st==='say'&&!c.end,f=c.f;close();if(f)f();if(s&&Math.random()<.65){say(p,seq(LEFT),2);p.stay=2.4}return}
 if(P.v<.25&&!(inp.x||inp.y)){const a=Math.atan2(p.x-P.x,p.z-P.z);P.h=turnTo(P.h,a,dt*4)}p.stay=1;p.v=0;p.hum.lookY=0;if(p.pose!=='sit'&&!p.anim||p.st==='walk')p.h=turnTo(p.h,Math.atan2(P.x-p.x,P.z-p.z),dt*5)}

/* ---------- strange people ---------- */
const mq=(q,a,o={})=>({q:ln_(q),a:ln_(a),...o}),MYS={
 m0:{n:'The man in the black suit',x:2.9,z:-99.6,h:0,pose:'idle',fem:0,W:{shirt:'#eef0f2',jacket:'#14171b',long:1,hood:0,pants:'#14171b',shoes:'#0c0e10',hat:'shades',fat:20,mus:34},
  0:{hi:"w|Keep your voice down. You don't know me. But I'm the president.",L:()=>[mq("t|The president of what?","m|Of everything. But today I'm on holiday."),mq("c|Okay, Mister President. What do you need?","w|I hid a bag in the old lighthouse, up north. There's a lot of money in it. Bring it to me, and half of it is yours.",{sub:[mq("h|I'll get it for you.","w|Good. Walk slowly, and talk to nobody.",{end:1,f:()=>secGo('m0')}),mq("c|No. Find somebody else.","m|Then we never met.",{end:1})]}),mq("t|You're crazy. Bye.","t|That's what they said before I won.",{end:1})]},
  1:{hi:"w|Do you have my bag?",L:()=>[mq("c|Not yet.","m|The lighthouse, up north. Hurry. My holiday ends soon.",{end:1})]},
  2:{hi:"w|Do you have my bag?",L:()=>[mq("h|Here it is. All of it.","h|An honest person! In this city! Here, this is your part.",{end:1,f:()=>secGive('m0')}),mq("w|No. There was nothing in there.","m|Nothing? I'll remember your face.",{end:1,f:()=>secKeep('m0')})]},
  3:{hi:"t|I've never seen you before in my life.",L:()=>[mq("t|Of course, Mister President.","h|Good answer.",{end:1})]},
  4:{hi:"m|You took my bag. I know people, you know. I am people!",L:()=>[mq("t|Prove it.","m|Enjoy it while you can.",{end:1}),mq("w|I'm sorry!","m|Sorry doesn't buy an island.",{end:1})]}},
 m1:{n:'The old lady',x:98,z:98,h:PI,pose:'idle',fem:1,W:{hair:'#d8d6d2',hs:2,shirt:'#6b4a7a',jacket:'#3f2f4a',long:1,hood:0,pants:'#2e2a34',shoes:'#22262b',hat:0,fat:34,mus:8},
  0:{hi:"c|Oh, hello dear. You look like somebody who can drive.",L:()=>[mq("t|I drive a little.","c|My husband was fast. Too fast. The police sent him a card every year."),mq("c|Why do you ask?","w|My husband hid a car. The fastest one in the country. It sleeps in the container yard, behind the airport. In a box without a name.",{sub:[mq("h|Can I have it?","h|Here is the key, dear. The yard is a mess. You will have to move a few things.",{end:1,f:()=>secGo('m1')}),mq("c|That's too much for me.","c|Well, it isn't going anywhere.",{end:1})]}),mq("c|Have a nice day.","c|You too, dear.",{end:1})]},
  1:{hi:"c|Did you find the box, dear?",L:()=>[mq("c|Where was it again?","c|In the container yard, behind the airport. A box without a name. He hated names.",{end:1})]},
  3:{hi:"h|I heard it last night! That sound! He would be so happy.",L:()=>[mq("h|Thank you for the car.","t|Drive carefully, dear. No, don't. He never did.",{end:1})]}},
 m2:{n:'The old sailor',x:-284,z:34,h:PI/2,pose:'idle',fem:0,W:{hair:'#cfcac2',hs:1,beard:1,shirt:'#e9e6de',stripe:'#23406b',jacket:0,long:1,hood:0,pants:'#2d3a4d',shoes:'#4a3626',hat:'beanie',hatC:'#23406b',fat:44,mus:26},
  0:{hi:"b|Do you smell that? Salt. Gold. And a little bit of fish.",L:()=>[mq("t|That's just the fish.","m|It's never just the fish!"),mq("c|What gold?","w|My captain buried a box on this beach, far up north, by the rocks. My back is broken. You dig it up, and seventy percent is yours.",{sub:[mq("h|Deal.","h|Ha! Dig where the sand looks wrong!",{end:1,f:()=>secGo('m2')}),mq("c|I don't dig holes.","b|Then somebody else will be rich.",{end:1})]}),mq("c|Goodbye, captain.","b|I was never the captain. That's the whole problem.",{end:1})]},
  1:{hi:"b|Did you dig yet?",L:()=>[mq("c|Not yet.","b|The beach, up north. Before the sea takes it.",{end:1})]},
  2:{hi:"w|Is that the box? Is that really the box?",L:()=>[mq("h|It is. Here you go.","h|Forty years! Forty years I waited! Take your part, friend!",{end:1,f:()=>secGive('m2')}),mq("w|No. That's my lunch.","m|That's a big lunch. Liar!",{end:1,f:()=>secKeep('m2')})]},
  3:{hi:"h|There he is! The best digger on this beach!",L:()=>[mq("h|What did you buy?","h|A boat! A small one. It has two holes, but it's mine.",{end:1})]},
  4:{hi:"m|The lunch man. The sea never forgets!",L:()=>[mq("c|I don't know what you mean.","m|The fish know. The fish know everything.",{end:1})]}},
 m3:{n:'The man in leather',x:200,z:-157.5,h:0,pose:'idle',fem:0,W:{shirt:'#1a1d21',jacket:'#2a2019',long:1,hood:0,pants:'#1b1f24',shoes:'#15181b',hat:'cap',hatC:'#15181b',fat:22,mus:58,beard:1},
  0:{hi:"m|You look like somebody who can keep quiet.",L:()=>[mq("c|Depends. What is it?","w|There's a man in a white suit. He took my money, my house, and my dog. I want him gone. Six thousand dollars.",{sub:[mq("c|Okay. I'll do it.","m|He's at the plaza, in the west. Don't call me. I'll know.",{end:1,f:()=>secGo('m3')}),mq("s|I don't kill people!","m|Then you never saw me. Walk.",{end:1})]}),mq("t|I talk a lot, actually.","b|Then walk a lot. That way.",{end:1})]},
  1:{hi:"m|Is it done?",L:()=>[mq("c|Not yet.","m|White suit. The plaza. What's so hard about that?",{end:1})]},
  2:{hi:"c|I heard. Good work. Here's your money.",pay:1,L:()=>[mq("c|We're done here.","m|We were never here.",{end:1})]},
  3:{hi:"m|Keep walking. We don't know each other.",L:()=>[mq("c|Right.","b|Good.",{end:1})]},
  4:{hi:"m|He left the city. Somebody warned him. Was it you?",L:()=>[mq("t|Me? No way.","m|Hm. I don't like your face.",{end:1}),mq("m|Yes. It was me.","m|You've got guts. Stupid, but guts. Get lost.",{end:1})]}},
 m4:{n:'The traveler',x:281,z:23.5,h:-PI/2,pose:'idle',fem:1,W:{hair:'#b8dfe0',hs:3,shirt:'#d9dde0',jacket:'#5f6d78',long:1,hood:0,pants:'#aab4bb',shoes:'#e9edf0',hat:'shades',fat:14,mus:24},
  0:{hi:"w|Excuse me. What year is it?",L:()=>[mq("t|The same as yesterday.","w|Oh no. I'm too early."),mq("c|Where are you from?","c|From later. My favorite place is the top of the lighthouse. There's something up there for you. You left it there. Well, you will.",{sub:[mq("h|I'll go and look.","h|You already did. It was great.",{end:1,f:()=>secGo('m4')}),mq("t|You need some sleep.","t|I slept for two hundred years. I'm good.",{end:1})]}),mq("c|I've got a plane to catch.","t|I know. It's late.",{end:1})]},
  1:{hi:"c|Did you go up the lighthouse yet? I forget when we are.",L:()=>[mq("c|Not yet.","c|Then I'll see you before that.",{end:1})]},
  3:{hi:"h|See? I told you tomorrow!",L:()=>[mq("h|Thank you. How did you know?","t|You told me. Next week. Don't forget.",{end:1})]}},
 m5:{n:'The man in the white suit',x:-180,z:66,h:0,pose:'idle',fem:0,W:{shirt:'#22282e',jacket:'#f1efe8',long:1,hood:0,pants:'#e9e6dc',shoes:'#f3f3f0',hat:'shades',fat:40,mus:22},
  0:{hi:"h|What a beautiful day! Don't you think?",L:()=>[...(secOf('m3').st===1?[mq("w|Somebody paid me to kill you.","w|What? Who? Here, take this. Three thousand dollars. You never saw me!",{end:1,f:secWarn})]:[]),mq("c|It is. Enjoy it.","h|I will! I always do!",{end:1})]}}};
for(const k in MYS)for(let i=0;i<5;i++){const q=MYS[k][i];if(q)q.hi=ln_(q.hi)}
/* what is hidden where. a: how much, cut: your part */
const SECP={m0:{x:63.6,z:-420.3,a:[7000,12000],cut:.5,t:'Look behind the barrels'},m2:{x:-291,z:-214,a:[5000,9000],cut:.7,dig:1},m4:{x:60.8,z:-429.1,y:19.3,a:[2500,3500],cut:1}},BARN={x:330,z:190};
function secOf(k){S.sec=S.sec||{};return S.sec[k]||(S.sec[k]={st:0})}
function mystTalk(k){const q=secOf(k),d=MYS[k][q.st]||MYS[k][0];if(k==='m3'&&q.st===2){const a=6000;q.st=3;q.day=S.day;setTimeout(()=>earn(a,'for the job'),2600);save()}return{n:MYS[k].n,hi:d.hi,L:d.L()}}
const pinTo=(x,z,t)=>{if(job)return;setMark(x,z,'#a03be8');mark.way=1;navT=0;goal(t)};
function secGo(k){const q=secOf(k);q.st=1;q.day=S.day;if(SECP[k])q.a=Math.round(rnd(...SECP[k].a)/100)*100;save();sfx.good();if(k==='m1')pinTo(YD.x-YD.w/2+4,YD.z,'The container yard');else if(k==='m3'){MYS.m5.gone=0;pinTo(MYS.m5.x,MYS.m5.z,'The man in the white suit')}else pinTo(SECP[k].x,SECP[k].z,k==='m0'?'The bag in the lighthouse':k==='m2'?'The box on the beach':'Something on the lighthouse');toast('It is written in the notes on your phone',2)}
function secFound(k){const q=secOf(k),s=SECP[k];sfx.box();sfx.good();if(s.cut===1){q.st=3;q.day=S.day;earn(q.a,'from the future');mark=null;goal('');save();return}q.st=2;q.day=S.day;save();pinTo(MYS[k].x,MYS[k].z,BACK);toast('You have it: '+money(q.a)+'. Bring it back, or keep it all.',3.2);layout()}
const BACK='Bring the money back',carrying=()=>Object.keys(SECP).find(k=>S.sec&&S.sec[k]&&S.sec[k].st===2);
function secGive(k){const q=secOf(k),c=SECP[k].cut;q.st=3;q.day=S.day;mark=null;goal('');earn(Math.round(q.a*c),'your part, '+Math.round(c*100)+'%');layout()}
function secKeep(k){const q=secOf(k);q.st=4;q.day=S.day;mark=null;goal('');earn(q.a,'and all of it is yours');setTimeout(()=>msg('unk',k==='m0'?'I know what you did. Presidents never forget.':'The sea saw you. The sea is angry.'),14000);layout()}
function secWarn(){const q=secOf('m3');q.st=4;q.day=S.day;earn(3000,'to forget his face');mark=null;goal('');MYS.m5.gone=1;const p=peds.find(p=>p.who==='m5');if(p){p.st='panic';p.t=9;p.h=Math.atan2(p.x-P.x,p.z-P.z);p.temp=1}save()}
function secKilled(p){const k=p.who;if(!MYS[k])return;if(k==='m5'){const q=secOf('m3');MYS.m5.gone=1;if(q.st===1){q.st=2;q.day=S.day;mark=null;setTimeout(()=>{msg('unk',"It's done. I saw it. Come and get your money.");pinTo(MYS.m3.x,MYS.m3.z,'Get your money')},5000)}}else{const q=secOf(k);if(q.st===1)q.st=0;if(q.st===2)secKeep(k)}save()}
/* a bag somebody hid in the city */
function stashNew(){const c=curb(P.x,P.z,60,170);S.stash={x:c.x,z:c.z,a:Math.round(rnd(3,14))*50};pinTo(c.x,c.z,'The hidden bag');save()}
const bagGeo=()=>{const m=new Merge();m.add(CYL,'#3f4a38',0,.17,0,.17,.62,.17,0,0,PI/2);for(const s of[-1,1]){m.add(CYL,'#2c3427',s*.31,.17,0,.172,.02,.172,0,0,PI/2);m.add(TOR,'#22281e',s*.12,.33,0,.1,.12,.18,0,PI/2)}m.add(BOX,'#c9a227',0,.335,0,.4,.012,.03);m.add(BOX,'#77b87a',.05,.345,.06,.16,.03,.08,0,.4);m.add(BOX,'#77b87a',-.09,.345,-.05,.16,.03,.08,0,-.3);return m.geo()},
 sandGeo=()=>{const m=new Merge();m.add(SPH,'#b99f6a',0,-.05,0,1,.2,.8);m.add(BOX,'#6b4a30',.2,.14,.1,.08,.02,.9,0,.6);m.add(BOX,'#6b4a30',.2,.15,.1,.08,.02,.9,0,-.7);for(let i=0;i<7;i++)m.add(SPH,'#a58c5a',Math.cos(i*.9)*1.1,.02,Math.sin(i*.9)*.9,.16,.08,.14);return m.geo()};
const SEC={o:{},g:{},t:0};
function secMesh(id,on,geo,x,y,z,ry=0){let m=SEC.o[id];if(!on){if(m)m.visible=false;return}if(!m){m=SEC.o[id]=new T.Mesh(SEC.g[geo.name]||(SEC.g[geo.name]=geo()),VC);m.castShadow=true;scene.add(m)}m.visible=true;m.position.set(x,y,z);m.rotation.y=ry}
function secretCtx(){if(P.car||P.dig)return null;for(const k in SECP){const s=SECP[k],q=S.sec&&S.sec[k];if(q&&q.st===1&&dist(s,P)<2.4&&Math.abs((s.y??P.y)-P.y)<2&&(k!=='m0'||roomIn&&roomIn.k==='cave'))return s.dig?{t:'Dig here',f(){P.dig={t:0,k};P.v=0;P.skate=false;setBoard();if(P.gun)equip(null);layout()}}:{t:k==='m4'?'Open the bag':'Take the bag',f(){secFound(k)}}}
 if(S.stash&&dist(S.stash,P)<2.1)return{t:'Take the bag',f(){const a=S.stash.a;S.stash=null;mark=null;goal('');sfx.zip();earn(a,'in the hidden bag')}};return null}
function digStep(dt){const d=P.dig;d.t+=dt;P.v=0;pose(P.hum,'grab',dt,{q:d.t*1.5,hi:-.55});P.y=footY(P);P.hum.g.position.set(P.x,P.y,P.z);P.hum.g.rotation.y=P.h;if((d.p=(d.p||0)-dt)<0){d.p=.33;puff(P.x+Math.sin(P.h)*.7,P.y+.15,P.z+Math.cos(P.h)*.7,[0xc9b07a,0xb59a62],7,2.6,.5,.1,-7);sfxG('case',.25,.35)}if(d.t>3.4){P.dig=null;secFound(d.k)}}
/* the hidden car: black, gold and far too fast. In a barn in the fields */
CARS.push({n:'Midnight Ghost',p:0,c:'#0d0f14',l:4.7,w:2.04,bh:.45,cab:[-1.25,1.05,-.55,.15],low:1,wing:2,glow:1,wr:.36,st:'#e0b030',top:62,acc:34,d:'Nobody knows who built it.'});const K_GHOST=CARS.length-1;CAB[K_GHOST]={s:'#14110c',s2:'#e0b030',d:'#0f0e0c',p:'#1a1712',a:'#e0b030',w:'#c9a227',k:'bucket',neon:'#ffc861'};
function barn(){const m=new Merge(),X=BARN.x,Z=BARN.z,g=groundY(X,Z),B=(c,x,y,z,a,b,d,rx=0,ry=0,rz=0)=>m.add(BOX,c,X+x,g+y,Z+z,a,b,d,rx,ry,rz),w='#7a3d2c',w2='#6b3325',wh='#d9d2c2';B('#8a744e',0,.02,0,13,.06,10.6);/* open towards the city */
 for(const s of[-1,1])for(let i=0;i<13;i++)B(i%2?w:w2,-6+i,2.1,s*5,.98,4.2,.14);for(let i=0;i<10;i++)B(i%2?w:w2,6.45,2.1,-4.5+i,.14,4.2,.98);for(const s of[-1,1]){B(i2(s),-6.45,2.1,s*4,.14,4.2,2);B(wh,-6.54,2.1,s*3,.08,4.2,.16);for(let i=0;i<5;i++)B(i%2?w:w2,-6.4-.02,1.95,s*(3.05+1.6)+(i-2)*.0,.01,.01,.01)}
 function i2(s){return s>0?w:w2}
 for(const s of[-1,1])for(let k=0;k<2;k++){const a=k?.42:1.02,ln=k?2.9:3.1,y=k?6.35:5.15,z=s*(k?1.32:3.75);B(k?'#4a4f55':'#555b61',0,y,z,13.8,.12,ln,s*a)}
 for(const e of[-6.42,6.42]){for(let i=0;i<5;i++)B(i%2?w:w2,e,4.5+i*.45,0,.13,.46,8.6-i*(i>2?2.1:.95))}B(wh,-6.55,5.1,0,.06,1.3,1.3);B('#241a14',-6.59,5.1,0,.05,1.1,1.1);
 for(const s of[-1,1]){/* the doors stand open */B('#8a4632',-8,2,s*3.05,2.9,3.9,.12,0,s*.25);B(wh,-8,2,s*3.13,2.9,.14,.05,0,s*.25,.9*s)}
 for(let i=0;i<9;i++){const x=[3.9,3.9,5.2,5.2,3.9,4.6,-3.8,-3.8,-2.6][i],z=[-3.9,-2.7,-3.9,-2.7,-3.3,-3.6,3.9,3.9,3.9][i],y=[.35,.35,.35,.35,1.05,1.75,.35,1.05,.35][i];B('#cdaa55',x,y,z,1.15,.66,.85,0,i*.13);B('#8a6f35',x,y,z,.04,.68,.87,0,i*.13)}
 m.add(CYL,'#8f9b45',X+1,g+3.4,Z,.03,1.4,.03);m.add(SPH,'#fff0b0',X+1,g+2.7,Z,.12);const q=m.mesh(VC);q.castShadow=q.receiveShadow=true;scene.add(q);for(const s of[-1,1]){solid(X,Z+s*5,13,.3,g+5);solid(X-6.45,Z+s*4,.3,2,g+5);solid(X-8,Z+s*3.2,2.7,.35,g+4)}solid(X+6.45,Z,.3,10,g+5);solid(X+4.6,Z-3.3,2.6,2.2,g+2);solid(X-3.2,Z+3.95,2.6,1,g+1.4);
 const L=new T.PointLight(0xffd9a0,0,14);void L}
let ghost=null;
function mystInit(){barn();for(const k in MYS){const d=MYS[k],q={x:d.x,z:d.z,h:d.h,pose:d.pose,lines:[d[0].hi],who:k,L:{...plain(castLook(300+wNum(k)*7,d.fem)),...d.W}},r={k:'out',x:d.x,z:d.z,near:false,npc:[q],live:[],inside:()=>false,my:k};d.q=q;OUTS.push(r)}}
function secStep(dt){if(P.dig&&(P.down||P.ko||P.car))P.dig=null;if((SEC.t-=dt)>0)return;SEC.t=.4;for(const k in MYS)MYS[k].q.gone=!!MYS[k].gone;const s=S.sec||{};
 for(const k in SECP){const q=s[k],p=SECP[k],on=q&&q.st===1&&dist(p,P)<70;secMesh(k,on,p.dig?sandGeo:bagGeo,p.x,on?standY(p.x,p.z,k==='m4'?47:P.y):0,p.z,.6)}
 secMesh('st',S.stash&&dist(S.stash,P)<70,bagGeo,S.stash?S.stash.x:0,WALK,S.stash?S.stash.z:0,1);
 for(const k in s){const q=s[k];if((q.st===3||q.st===4)&&k!=='m1'&&k!=='m4'&&S.day-(q.day||0)>=2){q.st=0;if(k==='m3')MYS.m5.gone=0}}
}
/* the notes on the phone */
function secretNotes(){const L=[],s=S.sec||{},A=(k,n,t,o,g)=>L.push({n,t,...(o||{}),g});const q=k=>s[k]||{st:0};
 if(q('m0').st===1)A('m0','The president\'s bag','It is in the old lighthouse up north. Half is yours if you bring it back.',{x:SECP.m0.x,z:SECP.m0.z});if(q('m0').st===2)A('m0','You have the president\'s bag',money(q('m0').a)+'. Bring it to him in the park, or keep it.',{x:MYS.m0.x,z:MYS.m0.z});
 if(q('m1').st===1)A('m1','The hidden car','In the container yard behind the airport. It is in a box without a name. You have the key.',{x:YD.x-YD.w/2+4,z:YD.z});
 if(q('m2').st===1)A('m2','The captain\'s box','Under the sand on the beach, far up north. Dig where the sand looks wrong.',{x:SECP.m2.x,z:SECP.m2.z});if(q('m2').st===2)A('m2','You have the captain\'s box',money(q('m2').a)+'. Bring it to the sailor on the beach, or keep it.',{x:MYS.m2.x,z:MYS.m2.z});
 if(q('m3').st===1)A('m3','The man in the white suit','He is at the plaza in the west. $6,000 when he is gone. You can also warn him.',{x:MYS.m5.x,z:MYS.m5.z});if(q('m3').st===2)A('m3','Get your money','The man in leather waits by the warehouses in the north.',{x:MYS.m3.x,z:MYS.m3.z});
 if(q('m4').st===1)A('m4','A gift from the future','On the very top of the lighthouse up north.',{x:SECP.m4.x,z:SECP.m4.z});if(S.stash)A('st','A hidden bag','Somebody left it on the sidewalk.',{x:S.stash.x,z:S.stash.z});
 for(const[k,n]of[['m0','The president'],['m1','The hidden car'],['m2','The old sailor'],['m3','The man in leather'],['m4','The traveler']]){const v=q(k).st;if(v===3)L.push({n,t:'Done.',done:1});if(v===4)L.push({n,t:'He is angry with you.',done:1});}return L}
/* the strange people are a secret: they are on no map. You have to see them yourself */
const MYPINS=()=>stPins();

/* ---------- a car hits you ---------- */
/* o: x, z where it comes from, h the way it drives, v how fast */
function carHit(o){if(P.car||P.match||P.ko||P.down||P.busy||P.steal||P.fly||P.bed||gym||P.koT>performance.now())return;const v=Math.abs(o.v),h=o.v<0?o.h+PI:o.h,f=fwd(h);if(v<3.4){P.kx=f.x*v*1.4;P.kz=f.z*v*1.4;return}if(P.dig)P.dig=null;if(sheet&&!sheet.map)close();if(P.grab)P.grab=null;const front=Math.abs(adiff(P.h,h+PI))<1.6;P.koT=performance.now()+4200;P.skate=false;setBoard();P.aimOn=false;if(P.gun)equip(null);P.cr=0;P.v=0;letGo();
 P.ko={t:0,vx:f.x*Math.min(15,v*.85),vz:f.z*Math.min(15,v*.85),vy:clamp(1.6+v*.27,2,7),side:front?1:-1,sp:clamp(v*.42,1.5,7)*(front?-1:1),land:0,rx:0};P.air=false;hush();sfx.crash?.();play('punch',.9,.7);shake=Math.max(shake,.7);puff(P.x,P.y+1,P.z,[0xffffff,0xe9e2d2],8,4,.4,.1);hurtMe((v-2.6)*9,{x:P.x-f.x*3,z:P.z-f.z*3});if(!P.down)setTimeout(()=>me('hurt'),900);layout()}
function koStep(dt){const k=P.ko,g=standY(P.x,P.z,P.y);k.t+=dt;P.x+=k.vx*dt;P.z+=k.vz*dt;if(pushOut(P,.36,P.y)){k.vx*=.4;k.vz*=.4}worldClamp(P);if(!k.land){k.vy-=17*dt;P.y+=k.vy*dt;k.rx+=k.sp*dt;if(P.y<=g&&k.vy<0){P.y=g;if(k.vy<-4.5&&!k.b){k.b=1;k.vy*=-.24;sfx.land();play('punch',.5,.6)}else{k.land=.001;sfx.land();puff(P.x,P.y+.05,P.z,0xcfc8bc,6,1.8,.4,.1)}}}else{k.land+=dt;P.y=g;const q=Math.max(0,1-dt*3.4);k.vx*=q;k.vz*=q}
 const up=!P.down&&k.land>1.5;if(up)pose(P.hum,'idle',dt*.45,{sp:0,cr:k.land<2.1});else pose(P.hum,'dead',dt,{side:k.side});const r=k.land?0:Math.sin(clamp(k.rx,-PI,PI))*.55;P.hum.g.rotation.order='YXZ';P.hum.g.rotation.set(mix(P.hum.g.rotation.x,r,Math.min(1,dt*10)),P.h,0);P.hum.g.position.set(P.x,P.y+(k.land?0:.25),P.z);
 if(P.down&&k.land>.35){P.ko=null;P.down=Math.max(P.down,.7);P.hum.g.rotation.x=0}else if(k.land>2.5){P.ko=null;P.hum.g.rotation.x=0;layout()}}
/* every car that moves can hit you */
function carsHitMe(){if(P.car||P.ko||P.down||P.koT>performance.now()||P.y>1.6&&P.z>-280)return;for(const c of cars){const v=Math.abs(c.v||0);if(v<2.6||c.show||c.burnt||c.spec.heli||Math.abs(c.x-P.x)>5||Math.abs(c.z-P.z)>5||Math.abs((c.y||0)-P.y)>1.5)continue;const f=fwd(c.h),s=Math.sign(c.v),dx=P.x-c.x,dz=P.z-c.z,al=(dx*f.x+dz*f.z)*s,la=Math.abs(dx*f.z-dz*f.x);if(al>0&&al<c.spec.l/2+.45&&la<c.spec.w/2+.3){carHit({x:c.x,z:c.z,h:c.h,v:c.v});if(c.ai&&P.ko){c.v*=.35;c.wait=-2;setTimeout(()=>{if(cars.includes(c)&&c.ai)say(c,wl(c,'hit'),2,true)},500)}return}}}
/* somebody is hit by your car: he flies, and that is it */
function pedFly(p,c){const v=Math.abs(c.v),h=c.v<0?c.h+PI:c.h,f=fwd(h);p.fl={vx:f.x*Math.min(17,v*.9)+rnd(-1,1),vz:f.z*Math.min(17,v*.9)+rnd(-1,1),vy:clamp(1.2+v*.24,1.5,7),y:0,rx:0,sp:rnd(3,7)*(rnd()<.5?-1:1)}}
function pedFlyStep(p,dt){const k=p.fl;if(!k)return;p.x+=k.vx*dt;p.z+=k.vz*dt;if(pushOut(p,.3)){k.vx*=.3;k.vz*=.3}if(k.y>0||k.vy>0){k.vy-=17*dt;k.y+=k.vy*dt;k.rx+=k.sp*dt;if(k.y<=0){k.y=0;if(k.vy<-4.5){k.vy*=-.22}else k.vy=0;playS('fall',near3(p,22)*.9,.9,panOf(p))}}else{const q=Math.max(0,1-dt*3.2);k.vx*=q;k.vz*=q;if(hyp(k.vx,k.vz)<.1){p.fl=null;p.hum.g.rotation.x=0;return}}p.hum.g.rotation.order='YXZ';p.hum.g.position.set(p.x,footY(p)+k.y+(k.y>0?.2:0),p.z);p.hum.g.rotation.set(k.y>0?Math.sin(k.rx)*.8:0,p.h,0)}
