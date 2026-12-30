/* Sam, your neighbor. He lives in his own house across the street behind yours. Sometimes he walks over and knocks on your door,
   gives you his number, and from then on he writes to you. */
if(!S.sam)S.sam={no:0,v:0,d:-9};
const SB={st:'in',t:0,cd:150,r:null,q:null,path:null,i:0,to:null,x:0,z:0,h:0},SAMQ=o=>({q:ln_(o[0]),a:ln_(o[1]),...(o[2]||{})});
const samNumber=()=>{if(S.sam.no)return;S.sam.no=1;save();setTimeout(()=>{toast('You have Sam\'s number now',2.2);sfx.good();msgT=Math.min(msgT,9)},900)};
/* what he says at your door. The first time he tells you who he is */
const SAMV=[
 {hi:"h|Yo! It's me, Sam! I live right across the street, the house behind yours.",L:[["c|So you're my neighbor?","h|Yeah, man. Same street, same noise, same bad internet."],["c|Give me your number.","h|I'm typing it in your phone right now. I text a lot. Don't say nobody told you.",{f:samNumber}],["t|Do you always knock like the police?","t|Only when I'm hungry."],["c|I have to go, Sam.","h|Cool, cool. Wait, here's my number. Now you have a friend in this city.",{end:1,f:samNumber}]]},
 {hi:"c|Hey. Do you have some sugar? And maybe a sandwich around the sugar?",L:[["h|Sure, take something.","h|You're a real one. Here's twenty bucks. Don't tell my mom.",{f(){setTimeout(()=>earn(20,'from Sam'),700)}}],["b|No. Go shopping, man.","b|Wow. I walked all the way across the street for this."],["c|See you, Sam.","h|Later, neighbor.",{end:1}]]},
 {hi:"w|Did you hear? Somebody took all the money from the bank. Nobody knows who.",L:[["w|Crazy story.","t|You're sweating, man."],["c|Why are you looking at me?","t|No reason. Nice bag, by the way."],["c|I'm busy, Sam.","t|Yeah, I bet you are.",{end:1}]]},
 {hi:"h|I saw your car. Can I drive it? Just one time. Or two.",L:[["b|No way.","b|I drove a bus once. For four whole minutes!"],["t|One day, maybe.","h|I'm writing that down. With the date."],["c|Bye, Sam.","c|Think about it, okay?",{end:1}]]},
 {hi:"c|You know they sell houses all over the place, right? Never pay the first price, man.",L:[["c|How do I get it cheaper?","c|Just ask the seller. A little down, not crazy. And ask for a car, too. Good house, good car."],["t|Did you buy your house like that?","t|I asked for a car. I got a bicycle."],["c|Thanks, Sam.","h|Anytime. That's what neighbors are for.",{end:1}]]},
 {hi:"h|There's a game at the stadium! You buy the ticket inside now. Who do you like?",L:[["h|The home team, of course.","h|That's what I wanted to hear! Buy the shirt, wear the shirt!"],["t|I like the hot dogs.","t|Nobody can beat the hot dogs."],["c|Maybe later.","c|Fine. I'll shout loud enough for both of us.",{end:1}]]},
 {hi:"t|My television died last night. What's on yours?",L:[["h|Come in and watch.","h|Best neighbor ever. I'll come back with chips."],["t|Nothing. It's off.","b|Then turn it on, man! That's what it's for!"],["c|Good night, Sam.","c|It was a good television. It was only nineteen years old.",{end:1}]]}];
const SAMBIG={hi:"h|No way. This is YOUR house? I have to clean my shoes for this one.",L:[["h|Come in any time.","h|Careful, man. I'll be here for breakfast."],["t|It was cheap.","t|Cheap! My whole street is cheaper than this door."],["c|Talk later, Sam.","h|Look at you. I knew you when you had one bed and a guitar.",{end:1}]]};
for(const v of[...SAMV,SAMBIG]){v.hi=ln_(v.hi);v.L=v.L.map(SAMQ)}
{const co=chatOf;chatOf=function(p){if(p.npc&&p.npc===SAMP.q&&SB.v){const v=SB.v;SB.met=1;return{n:'Sam',hi:v.hi,L:v.L.map(o=>({...o}))}}return co(p)}}
/* his house, and the way to your door */
placeSam=function(){if(!SAMP.q)return;if(!SB.r){const r=ROOMS.find(r=>r.k==='house'&&Math.abs(r.x-10.4)<4&&Math.abs(r.z-109.4)<4);if(r){const o=r.npc[0]||{x:r.x,z:r.z,h:0,pose:'idle'};SB.r=r;SB.q={x:o.x,z:o.z,h:o.h,pose:o.pose==='no'?'idle':o.pose,up:o.up,L:SAMP.q.L,who:SAMP.q.who,lines:SAM};const i=NPCS.indexOf(o);if(i>=0)NPCS[i]=SB.q;else NPCS.push(SB.q);r.npc.splice(0,1,SB.q);if(r.near)emptyRoom(r)}
  SAMP.q.anim=samWalk;SAMP.r.R1=0}};
const samHome=on=>{if(!SB.q)return;SB.q.gone=!on;if(SB.r.near)emptyRoom(SB.r)};
const samDoor=e=>e?{x:e.x,z:e.F-1.3,e}:{x:HOMEP.x,z:HOMEP.f-1.3};
function samPath(e){const d=samDoor(e);if(e)return[[e.x,e.pad[2]-4],[d.x,d.z]];const h=SB.r?SB.r.x:10.4;return[[h,103.4],[h,97.6],[22.4,97.6],[22.4,37.6],[d.x,37.6],[d.x,d.z]]}
/* your first minutes in the game: he sees you from his house, and after a while he walks over to say hi */
function samFirst(){samGo(null);const p=[22.4,74];Object.assign(SB,{v:SAMV[0],first:1,i:3,x:p[0],z:p[1],h:PI});samShow()}
function samShow(){Object.assign(SAMP.r,{x:SB.x,z:SB.z,R1:80});Object.assign(SAMP.q,{x:SB.x,z:SB.z,h:SB.h})}
function samGo(e){samHome(0);const p=samPath(e),n=S.sam.v,late=e?0:Math.min(3,Math.random()*4|0);void late;Object.assign(SB,{st:'come',t:0,met:0,first:0,path:p,i:1,x:p[0][0],z:p[0][1],h:0,to:e||null,v:n===0||!S.sam.no?SAMV[0]:e&&S.sam.big!==e.id?SAMBIG:SAMV[1+(n-1)%(SAMV.length-1)]});if(SB.v===SAMBIG)S.sam.big=e.id;samShow()}
function samHide(){SB.st='in';SB.cd=rnd(330,560);SAMP.r.R1=0;if(SAMP.r.near)emptyRoom(SAMP.r);samHome(1)}
function knock(){for(const w of[0,.19,.38]){tone(150,82,.07,'sine',.34,w);tone(420,170,.035,'triangle',.13,w)}play('thud',.18,1.6)}
/* your own house, if you are in one */
const myRoom=()=>{const r=roomIn;if(!r)return null;if(r.k==='home')return{};if(r.est&&estOwn(r.est)&&(r.k==='house'||r.k==='house2'))return{e:r.est};return null};
function samStep(dt){if(NETM||!SB.r)return;const b=SB,ped=SAMP.r.live[0];
 b.tw=(b.tw||0)+dt;if(b.st==='in'&&b.call&&SET.tut<4){if(b.tw>26&&!sheet&&!P.match&&!NETM){b.call=0;samFirst()}return}
 if(b.st==='in'){if(SET.tut<4||W.n||P.car||P.match||gym||sheet||CALL||P.busy||P.bed||S.hour<8||S.hour>22)return;const m=myRoom();if(!m||m.e&&(m.e.isl||m.e.zone||m.e.id==='lodge'))return;if((b.cd-=dt)<0)samGo(m.e);return}
 b.t+=dt;const D=hyp(b.x-P.x,b.z-P.z),talking=CALL&&CALL.p&&CALL.p===ped;
 if(b.st==='come'||b.st==='back'){const q=b.path[b.i],d=hyp(q[0]-b.x,q[1]-b.z);if(!(b.st==='back'&&talking)){const sp=1.75*dt;if(d<sp+.05){b.i+=b.st==='come'?1:-1;if(b.st==='come'&&b.i>=b.path.length){b.i=b.path.length-1;b.st='door';b.t=0;b.k=0}else if(b.st==='back'&&b.i<0)return samHide()}else{b.x+=(q[0]-b.x)/d*sp;b.z+=(q[1]-b.z)/d*sp;b.h=turnTo(b.h,Math.atan2(q[0]-b.x,q[1]-b.z),dt*7);b.mv=1}}else b.mv=0;if(b.st==='back'&&D>95)return samHide();SAMP.r.x=b.x;SAMP.r.z=b.z;return}
 if(b.st==='door'){b.mv=0;SAMP.r.x=b.x;SAMP.r.z=b.z;const d=samDoor(b.to);b.h=turnTo(b.h,D<4.5&&(!roomIn||Math.abs(P.z-b.z)<3.4)?Math.atan2(P.x-b.x,P.z-b.z):b.first?PI:0,dt*6);
  if(!b.first&&!b.met){if((b.k-=dt)<=0){b.k=6.5;b.kn=.62;if(D<26){knock();if(b.t<5)toast('Somebody knocks on your door',2.4)}}if(b.kn>0)b.kn-=dt;
   /* you open: he starts to talk */if(ped&&D<2.9&&!CALL&&!sheet&&!P.busy&&!P.bed&&!P.sit&&!P.car&&!W.n&&(P.z-d.z)*(P.z-d.z)<9&&(!roomIn||DOORS.some(q=>q.k==='wood'&&q.o>.5&&hyp(q.x-P.x,q.z-P.z)<2.6)))talkGo(ped);
   if(b.t>48){b.st='back';b.i=b.path.length-1;b.mv=1;if(S.sam.no)setTimeout(()=>msg('sam','I knocked for ten minutes. My hand hurts. Where are you??'),4000);return}}
  if(b.first&&!b.met&&SET.tut>=4&&b.t>40&&D>16){b.first=0;b.st='back';b.i=b.path.length-1;return}
  if(b.met&&!talking){b.bye=(b.bye||0)+dt;if(b.bye>(b.first?6:1.6)){b.bye=0;if(!S.sam.no)samNumber();S.sam.v++;S.sam.d=S.day;save();b.st='back';b.i=b.path.length-1;b.first=0}}}}
function samWalk(p,dt){const b=SB;p.x=b.x;p.z=b.z;p.y=groundY(b.x,b.z);p.h=b.h;p.v=b.mv?1.75:0;const g=p.hum.g;g.position.set(p.x,p.y,p.z);g.rotation.y=p.h;pose(p.hum,b.mv?'walk':'idle',dt,{sp:p.v});if(!b.mv&&b.kn>0){const a=p.hum.arm[0],s=Math.sin((.62-b.kn)*33)*.2;a.a.rotation.set(-1.5,0,a.s*.1);a.f.rotation.x=-1.2+s}}
/* ---------- he writes about what is going on in the city ---------- */
{for(const m of TEXTS)if(m.w==='sam'){const w=m.when;m.when=()=>S.sam.no&&(!w||w())}
 const a=(t,r,when)=>TEXTS.push({w:'sam',t,r,when:()=>S.sam.no&&(!when||when())}),own=id=>esOff()||S.est&&S.est.includes(id);
 a("The house on top of the hill is still for sale. I looked at it for one hour. From outside. With a sandwich.",[["How much is it?","More than my kidneys. I asked."],["I'm going to buy it.","If you do, I'm your neighbor there too. Deal?"]],()=>!own('hill'));
 a("Bro they build a giant tower. The top home has a POOL. On the BALCONY.",[["Who needs that?","Me. I need that."],["I want to see it.","Take the elevator. My legs hurt just looking at it."]],()=>!own('sky10'));
 a("Tip from your boy Sam: tell the seller the price is too high. Look sad. Works every time.",[["Does it really?","It works a little. A little is a lot when it's a house."],["I never look sad.","Then look hungry."]],()=>S.day>1&&!esOff());
 a("There's a race over the bridge today. My money is on you. All eleven dollars.",[["I'll win it for you.","If you win I'll buy ice cream. One. We share."],["Keep your money.","Too late. I already told everybody."]],()=>S.gar.length>0);
 a("Safe at the bank is full again. I'm just saying. I'm not saying anything.",[["What are you saying?","NOTHING. Delete this."],["I'm an honest person.","Sure. And I'm a ballerina."]],()=>S.bankD!==undefined&&S.day>=S.bankD+3);
 a("I'm at the stadium. The guy next to me ate nine hot dogs. I respect him.",[["Is it a good game?","What game?"],["Bring me one.","I can carry two. I will eat both. Sorry."]],()=>S.day>1);
 a("My barber did something to me. I wear a hat now. Don't ask.",[["Send a picture.","NO."],["Go to the shop downtown.","That WAS the shop downtown."]],()=>S.day>1);
 a("Snow on the other island! I packed three jackets and zero socks.",[["Buy socks there.","Eleven dollars for socks?? My feet are fine."],["Take me with you.","Meet me at the airport. Bring socks."]],()=>S.day>2);
 a("Did you just walk past my house?",[["Yes. Nice curtains.","My mom made them. She'll love you."],["Wasn't me.","Then somebody has your face."]],()=>hyp(P.x-10,P.z-109)<60);
 a("They need people at the market. You put things on a shelf and they give you money. It's magic.",[["Sounds easy.","It is. I lasted two hours. The chips won."],["I have a job.","Wow. Look at Mister Office."]],()=>S.cash<3000);
 a("Rich people update: you now have more money than our whole street.",[["Do you need some?","I need a new TV. But I'm too proud. So maybe a small TV."],["Don't tell anybody.","I told four people. Sorry."]],()=>S.cash>1e6);
 a("The police drove around our block three times. Did you do something?",[["Maybe a little.","'A little' has five cars and a helicopter??"],["They like our street.","Everybody likes our street."]],()=>W.n>=2);
 a("I bought a plant. It died. I bought a plastic plant. My cat ate it.",[["Get a new cat.","The cat is fine. The cat is always fine."],["Poor plant.","I made a small funeral. Mom cried."]],()=>S.day>2)}
CALLS.sam.d='Your neighbor across the street';
