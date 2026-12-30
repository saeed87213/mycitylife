/* Body, food, sleep, shops, jobs and the gym. */
const ITEMS={sx:{c:'s',n:'No shirt',p:0,l:{top0:1}},
 s0:{c:'s',n:'White tee',p:0,l:{shirt:'#f3f3f0'}},s1:{c:'s',n:'Red tee',p:25,l:{shirt:'#a3231d'}},s2:{c:'s',n:'Striped tee',p:40,l:{shirt:'#1f3f73',stripe:'#e6e4de'}},s3:{c:'s',n:'Tank top',p:45,l:{shirt:'#22282e',bare:1}},s4:{c:'s',n:'Football shirt',p:80,l:{shirt:'#ffc61a',num:1}},s5:{c:'s',n:'Purple hoodie',p:110,l:{shirt:'#4f3a86',long:1,hood:1}},s6:{c:'s',n:'Leather jacket',p:320,l:{shirt:'#f3f3f0',jacket:'#22282e',long:1}},s7:{c:'s',n:'Gold jacket',p:1500,l:{shirt:'#22282e',jacket:'#ffc61a',long:1}},
 p0:{c:'p',n:'Blue jeans',p:0,l:{pants:'#33435c'}},p1:{c:'p',n:'Black shorts',p:30,l:{pants:'#22282e',shorts:1}},p2:{c:'p',n:'Cargo pants',p:60,l:{pants:'#7c7350'}},p3:{c:'p',n:'Track pants',p:85,l:{pants:'#8d2b25'}},p4:{c:'p',n:'White pants',p:140,l:{pants:'#f1f1ec'}},
 f0:{c:'f',n:'White sneakers',p:0,l:{shoes:'#f3f3f0'}},f1:{c:'f',n:'Black boots',p:70,l:{shoes:'#22282e'}},f2:{c:'f',n:'Red runners',p:120,l:{shoes:'#e5342b'}},f3:{c:'f',n:'Gold kicks',p:600,l:{shoes:'#ffc61a'}},
 h0:{c:'h',n:'Nothing',p:0,l:{hat:0}},h1:{c:'h',n:'Red cap',p:35,l:{hat:'cap',hatC:'#e5342b'}},h2:{c:'h',n:'Beanie',p:40,l:{hat:'beanie',hatC:'#0b62e6'}},h3:{c:'h',n:'Sunglasses',p:90,l:{hat:'shades'}},h4:{c:'h',n:'Crown',p:5000,l:{hat:'crown'}},
 s8:{c:'s',n:'Black suit',p:900,l:{shirt:'#eef0f2',jacket:'#1b1f24',long:1}},s9:{c:'s',n:'White suit',p:1200,l:{shirt:'#22282e',jacket:'#f1efe8',long:1}},s10:{c:'s',n:'Army hoodie',p:160,l:{shirt:'#4d5a3a',long:1,hood:1}},s11:{c:'s',n:'Pink tee',p:35,l:{shirt:'#ff8fc0'}},s12:{c:'s',n:'Beach stripes',p:55,l:{shirt:'#22c1a0',stripe:'#ffe9a8'}},
 p5:{c:'p',n:'Black suit pants',p:220,l:{pants:'#1b1f24'}},p6:{c:'p',n:'White suit pants',p:260,l:{pants:'#e9e6dc'}},p7:{c:'p',n:'Red shorts',p:45,l:{pants:'#c0392b',shorts:1}},
 p8:{c:'p',n:'Swim shorts',p:35,l:{pants:'#1f9e9a',shorts:1}},f6:{c:'f',n:'Barefoot',p:0,l:{shoes:'#f3f3f0',bf:1}},
 f4:{c:'f',n:'Blue runners',p:110,l:{shoes:'#0b62e6'}},f5:{c:'f',n:'Brown shoes',p:180,l:{shoes:'#5a3a22'}},
 h5:{c:'h',n:'Black cap',p:35,l:{hat:'cap',hatC:'#15181b'}},h6:{c:'h',n:'Yellow beanie',p:40,l:{hat:'beanie',hatC:'#ffc61a'}}};
const CATS={s:'Tops',p:'Bottoms',f:'Shoes',h:'Hats'};
const BOARDS=[{n:'Street board',p:150,sp:9.5,c:'#c98a4b',t:'#e5342b',d:'Faster than running.'},{n:'Ice board',p:500,sp:12.5,c:'#a9ecff',t:'#ffffff',d:'Leaves a trail of frost.',tr:0xc9f6ff},{n:'Fire board',p:1200,sp:16,c:'#ff5a1f',t:'#ffd02e',d:'Leaves a trail of fire.',tr:0xff8a1f}];
function look(over={}){const l={skin:SKIN[S.skin??1],hair:HAIRP[S.hair??0],hs:S.hs??0,beard:S.beard??1,fat:Math.round(S.fat/4)*4,mus:Math.round(S.muscle/4)*4};if(S.fem){l.fem=1;l.beard=0}/* your face is yours: it never changes with the eyes or with your weight */if(S.face===undefined)S.face=(S.skin??1)>2?1:0;l.face=S.face;if(S.eye!==undefined)l.eye=EYES[S.eye];for(const k in S.wear)Object.assign(l,ITEMS[S.wear[k]].l);if(S.maskOn&&S.msk&&!NETM&&!DUTY&&!MK&&!(P.bed&&P.bed.bf))l.mk=S.msk;if(S.armor>0){const q=ARMOR[S.armorL||1];Object.assign(l,{vest:q.v,vestC:q.c,vestT:q.t})}if(S.tm&&S.tm.on&&!NETM)Object.assign(l,tmKit());if(DUTY)Object.assign(l,DLOOK[DUTY.k]);if(MK)Object.assign(l,MKLOOK);if(P.gun)l.grip=1;if(P.bed&&P.bed.bf)Object.assign(l,{bf:1,vest:0,hat:0});if(NETM)Object.assign(l,teamLook({},ME_T,S.armor>0?S.armorL||1:0));return Object.assign(l,over)}
/* what you would look like with this on: like really wearing it, so no old jacket, vest or team shirt over it */
function lookTry(cat,k){const w=S.wear,tm=S.tm&&S.tm.on,ar=S.armor;S.wear={...w,[cat]:k};if(tm&&cat!=='h')S.tm.on=0;if(cat==='s')S.armor=0;const l=look();S.wear=w;if(tm)S.tm.on=tm;S.armor=ar;return l}
let lastLook='';function redress(over,full){const l=full||look(over),k=JSON.stringify(l);if(k!==lastLook){lastLook=k;dress(P.hum,l,true)}}
const bodySpeed=()=>clamp(1.05+S.muscle*.0014-S.fat*.0034,.68,1.2)*(S.energy<8?.72:1);
const bodyWord=()=>{const f=S.fat,m=S.muscle;return f>60?(m>50?'Big and strong':'Very chubby'):f>38?(m>50?'Strong with a belly':'Chubby'):m>75?'Super muscular':m>50?'Muscular':m>30?'Fit':'Skinny'};
function stat(k,d){S[k]=clamp(S[k]+d,0,100)}
function earn(n,why){S.cash+=n;n>60?sfx.cash():sfx.coin();toast('+'+money(n)+(why?' '+why:''),1.6);save();hud()}
function spend(n){if(S.cash<n){sfx.no();toast('You need '+money(n-S.cash)+' more',1.4);return false}S.cash-=n;sfx.spend();save();hud();return true}
function sport(p,e){S.sport+=p;stat('energy',-e);stat('food',-e*.45);stat('fat',-p*.55)}

/* ---------- sheet ---------- */
let sheet=null;
function open(title,body,acts={},o={}){if(PH.on||CALL)close();showO=null;$('show').hidden=true;$('menu').hidden=true;$('app').classList.remove('shw');sheet={acts,o};$('sheet').innerHTML=`<header><h2>${title}</h2>${o.noClose?'':'<button data-a="x">Close</button>'}</header>${body}`;if($('sheet').hidden)sfx.open();$('sheet').hidden=false;$('app').classList.add('sh');layout()}
function close(){if(!sheet){if(CALL&&CALL.free)(CALL.p?talkEnd:callEnd)();return}if(sheet.map){closeMap();return}const f=sheet.o.onClose;sheet=null;sure=false;showO=null;$('show').hidden=true;$('app').classList.remove('shw');$('sheet').hidden=true;$('app').classList.remove('sh');view=null;if(f)f();layout();save()}
$('sheet').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||!sheet)return;wake();const [a,v]=b.dataset.a.split(':');if(a==='x')return close();sfx.tap();sheet.acts[a]?.(v)});
const item=(n,d,a,t,o='')=>`<div class="it"><b>${n}</b><small>${d}</small><button data-a="${a}" ${o}>${t}</button></div>`;
const meter=(n,v)=>`<div class="meter"><span>${n}</span><i><b style="width:${clamp(v,0,100)}%"></b></i></div>`;

/* ---------- places ---------- */
const USE={
 jobs(){open('Job Center',job?`<p>You are working right now.</p><div class="ro"><button class="r f" data-a="q">Quit this job</button></div>`:item('Pizza delivery','Bring 4 pizzas to people. Go by foot, board or car. Fast ones get tips.','j:pizza','Start','class="y"')+item('Taxi driver','You get a cab. Pick people up and drop them off. Long rides pay more.','j:taxi','Start','class="y"')+item('Policeman','People come to the station and ask for help. Catch thieves, find children.','w:police','Show me','class="y"')+item('Nurse','Sick people come in. Read the note and help them.','w:hosp','Show me','class="y"')+item('Supermarket','Sit at the checkout or fill the shelves. Give the right change.','w:market','Show me','class="y"')+item('Street cleaner','Pick up 10 bags of trash on foot. Counts as light exercise.','j:clean','Start','class="y"'),{w(k){const p=PLACES.find(p=>p.k===k);close();setMark(p.x,p.z,'#5ad0ff');mark.way=1;goal('Go to the '+(k==='police'?'police station':k==='market'?'supermarket':'hospital'));toast(k==='market'?'Go to the yellow desk inside':'Talk to them inside',2)},j(k){close();startJob(k)},q(){endJob();close()}})},
};
let showCar=null;
let CAR4SALE=[];

/* ---------- your cars and the garage ---------- */
let myCar=null;function bringCar(x,z,h){const g=S.gar[S.car];if(!g)return null;if(P.car&&P.car.gi===S.car)return P.car;for(let i=cars.length;i--;)if(cars[i].gi===S.car&&cars[i]!==P.car)delCar(cars[i]);myCar=newCar(g.k,g.col||null,x,z,h);myCar.mine=true;myCar.gi=S.car;carLoad(myCar,g);return myCar}
/* the garage shows up to three of your cars that are not out on the street */
function garageFill(){for(let i=cars.length;i--;)if(cars[i].gar)delCar(cars[i]);const out=cars.filter(c=>c.gi!==undefined).map(c=>c.gi),L=S.gar.map((g,i)=>i).filter(i=>!out.includes(i)).sort((a,b)=>(b===S.car)-(a===S.car)).slice(0,3);L.forEach((i,n)=>{const g=S.gar[i],c=newCar(g.k,g.col||null,GAR.r.x+[0,-4.3,4.3][n],GAR.r.z-.3,PI);c.mine=true;c.gi=i;c.gar=true;carLoad(c,g)})}
function garageSheet(){view=null;const v=g=>Math.round((CARS[g.k].p||1500)*(g.col&&!g.own?.3:.6));open('Garage',S.gar.length?S.gar.map((g,i)=>`<div class="it"><b>${CARS[g.k].n}</b><small>${g.col&&!g.own?'Not bought. Sells':'Sells'} for ${money(v(g))}</small><span class="two"><button data-a="o:${i}" class="y">Drive</button><button data-a="s:${i}">Sell</button></span></div>`).join('')+'<p>Park any car in here to keep it.</p>':'<p>It is empty. Buy a car at the Car Dealer, or park any car in here to keep it.</p>',
 {o(i){if(P.car)return;S.car=+i;const c=bringCar(GAR.r.x,GAR.r.z-9.5,PI);garageFill();save();close();if(c)toast(CARS[c.k].n+' is on the driveway',1.6)},s(i){i=+i;const g=S.gar[i];for(let j=cars.length;j--;)if(cars[j].gi!==undefined&&cars[j]!==P.car&&(cars[j].gar||cars[j].gi===i))delCar(cars[j]);S.gar.splice(i,1);for(const c of cars)if(c.gi>i)c.gi--;S.car=S.gar.length?Math.min(Math.max(0,S.car-(S.car>i?1:0)),S.gar.length-1):-1;if(myCar&&!cars.includes(myCar))myCar=null;earn(v(g));garageFill();garageSheet()}})}
function parked(c){if(!GAR.r||!GAR.r.inside(c,-.6))return;if(c.gi===undefined){if(S.gar.length>=8){toast('Your garage is full',1.5);return}S.gar.push({k:c.k,col:c.col});c.gi=S.gar.length-1;toast(CARS[c.k].n+' saved in your garage',2);sfx.good()}c.mine=true;S.car=c.gi;myCar=c;carKeep(c);save()}
function homeSheet(){view={house:1};const late=S.hour>=19||S.hour<5;open(HOUSES[0].n,`<p>${HOUSES[0].d}</p>`+item(late?'Go to bed':'Take a nap',late?(S.hour>=19?'Good sleep helps your muscles grow.':'It is late, so you will not sleep as well.'):'Three hours. Real sleep starts at 19:00.','z',late?'Sleep':'Nap','class="b"'),{z(){if(W.n){sfx.no();toast('Lose the police first',1.5);return}sheet.o.onClose=null;close();sleep()}})}
/* how good the house is where you sleep: 0 the cabin ... 4 the best */
const bedGood=()=>{const e=BED.r&&BED.r.est;return e?(e.good||(e.p<5e4?1:e.p<1.5e5?2:e.p<4e5?3:4)):0};
function kitchenSheet(){view=null;open('Kitchen',meter('Food',S.food)+[['chicken',6],['salad',4],['water',0]].map(([k,p])=>item(k==='water'?'Glass of water':'Cook '+EAT[k].n.toLowerCase(),k==='water'?'Free.':'Cheaper than the shop.','c:'+k,p?money(p):'Take','class="y"')).join(''),{c(k){const p={chicken:6,salad:4,water:0}[k];if(S.bag.length>=8){toast('Your bag is full',1.2);return}if(p&&!spend(p))return;S.bag.unshift(k);holdUpdate();close();toast('Press '+(EAT[k].dr?'Drink':'Eat'),1.2)}})}
/* every night: water, light and tax for all your houses, and something for every car */
const billOf=()=>10+(esOff()?[]:S.est||[]).reduce((a,id)=>{const e=estBy(id);return a+(e?e.p*.002:0)},0)+S.gar.length*8;
function billNight(){const b=Math.round(billOf());let n=b;S.bill=0;const c=Math.min(S.cash,n);S.cash-=c;n-=c;if(n>0&&S.acct&&S.acct.open){const k=Math.min(S.acct.bal,n);S.acct.bal-=k;n-=k}S.bill=b-n;return S.bill?`You paid ${money(S.bill)} for your ${S.est&&S.est.length?'houses':'house'}${S.gar.length?' and cars':''}.`:''}
/* once a day: how you lived changes your body */
function newDay(slept,early){cupDay();const a=[],m0=S.muscle,f0=S.fat;if(S.sport>=2){const g=Math.min(7,S.sport)*(S.good>0?1.25:.7)*(slept?(early?1.3:1):.6);stat('muscle',g);stat('fat',-Math.min(7,S.sport)*.9);a.push(S.good>0?'You trained and ate well.':'You trained, but good food would help more.')}else{stat('muscle',-1.5);stat('fat',S.junk?3:1);a.push('No sport yesterday.')}
 gymGate();
 if(S.junk){stat('fat',S.junk*1.4);a.push('Fast food went to your belly.')}if(slept)a.push(early?'You slept great.':'You went to bed late.');else a.push('You did not sleep.');{const n=bankNight().trim();if(n)a.push(n)}{const b=billNight();if(b)a.push(b)}
 S.sport=S.good=S.junk=0;S.day++;redress();save();return a.join(' ')+(S.muscle>m0+.5?' More muscle!':'')+(S.fat>f0+1.5?' You got a bit chubbier.':S.fat<f0-1?' You lost some fat.':'')}
function sleep(){bedGo(S.hour>=19||S.hour<5)}
/* what a night or a nap does */
function sleepNow(late){const early=S.hour>=19;let msg='';if(late){msg=newDay(true,early);S.hour=7;S.slept=S.day;stat('energy',100);S.energy=Math.min(100,(early?88:72)+bedGood()*3);stat('food',-22)}else{S.hour+=3;stat('energy',30+bedGood()*5);stat('food',-8)}save();return msg}
let sure=false;
function nearRoad(p){let b=null;for(let i=0;i<=N;i++){const a=nodeC(i),t=clamp(p.z,-260,260),u=clamp(p.x,-260,260);for(const q of[{x:a-3.4,z:t,h:0},{x:u,z:a+3.4,h:PI/2}]){const d=dist(q,p);if(d>3&&(!b||d<b.d))b={...q,d}}}return b}

/* ---------- jobs ---------- */
let job=null,mark=null;
function setMark(x,z,c='#ffc61a',txt=''){mark={x,z,c,txt}}
function goal(t,fixed){$('goal').hidden=!t;if(t){$('goalT').textContent=t;$('goalX').hidden=!!fixed;$('goalX').textContent=t===BACK?'Keep it all':'Quit'}}
$('goalX').addEventListener('click',()=>{if($('goalT').textContent===BACK&&carrying())return secKeep(carrying());if(gym)gymEnd();else if(P.match)quitMatch();else if(job)endJob();else{mark=null;goal('')}});
function curb(px,pz,min,max){for(let t=0;t<60;t++){const w=Math.ceil(max/60)+1,bx=clamp(blockI(px)+Math.round(rnd(-w,w)),0,N-1),bz=clamp(blockI(pz)+Math.round(rnd(-w,w)),0,N-1),s=pick([-1,1]),o=pick([-1,1])*rnd(5,9),v=Math.random()<.5,p={x:blockC(bx)+(v?s*22.6:o),z:blockC(bz)+(v?o:s*22.6),h:v?s*PI/2:(s>0?0:PI)};const D=hyp(p.x-px,p.z-pz);if(D>min&&(D<max||t>40))return p}return{x:22,z:98,h:0}}
let jobN=0;function fixedPed(p,ps){let i=40+(jobN++)%8;const q=newPed(CROWD[i],p.x,p.z,i);q.st='fixed';q.h=p.h;q.pose=ps;return q}
const dropPed=q=>{const i=peds.indexOf(q);if(i>=0)peds.splice(i,1);scene.remove(q.hum.g);q.hum.dead=1;q.hum.sk.dispose()};
function startJob(k){job={k,n:0,pay:0,t:0};S.board>=0&&setBoard();if(k==='pizza'){job.car=jbCar('pizza');pzNext()}if(k==='taxi'){job.car=jbCar('taxi');job.car.mine=true;setMark(job.car.x,job.car.z);job.st='cab';goal('Get in your cab')}
 if(k==='clean'){job.bags=[];const g=new Merge();g.add(SPH,'#22282e',0,.26,0,.3,.28,.3);g.add(CON,'#22282e',0,.6,0,.1,.2,.1);for(let i=0;i<10;i++){const c=curb(P.x,P.z,8+i*5,40+i*7),m=g.mesh(VC);m.position.set(c.x,WALK,c.z);scene.add(m);job.bags.push({x:c.x,z:c.z,m})}goal('Trash bags left: 10')}}
function endJob(done){if(!job)return;if(job.k==='duty')dutyEnd();if(job.k==='mk')mkEnd();if(job.k==='pizza')pzEnd();if(job.ped)dropPed(job.ped);if(job.bags)job.bags.forEach(b=>scene.remove(b.m));box3.visible=false;if(job.car){job.car.mine=false}const p=job.pay;job=null;mark=null;goal('');if(p||done)toast('Job done. You made '+money(p),2.2)}
function jobStep(dt){if(!job)return;if(job.k==='duty')return dutyStep(dt);if(job.k==='mk')return mkStep(dt);job.t+=dt;const sp=P.car?Math.abs(P.car.v):0;
 if(job.k==='pizza')return pzStep(dt);
 if(job.k==='clean'){if(!P.car)for(let i=job.bags.length;i--;){const b=job.bags[i];b.m.rotation.y+=dt;if(dist(P,b)<1.5){scene.remove(b.m);job.bags.splice(i,1);job.pay+=9;earn(9);sport(.15,.7);goal('Trash bags left: '+job.bags.length)}}if(!job.bags.length)return endJob(true);let n=job.bags[0];for(const b of job.bags)if(dist(b,P)<dist(n,P))n=b;setMark(n.x,n.z,'#2fc46b')}
 if(job.k==='taxi'){if(P.car!==job.car){if(job.st!=='cab'){job.back=job.st;job.st='cab';goal('Get back in your cab')}setMark(job.car.x,job.car.z);return}
  if(job.st==='cab'){if(job.back==='drop'){job.st='drop';setMark(job.to.x,job.to.z,'#e5342b')}else if(job.back==='pick'){job.st='pick';setMark(job.ped.x,job.ped.z)}else{job.st='pick';const c=curb(P.x,P.z,35,110);job.ped=fixedPed(c,'wave');setMark(c.x,c.z);}goal(job.st==='pick'?'Pick up the passenger':'Drive to the red light')}
  else if(job.st==='pick'&&dist(P,job.ped)<7&&sp<2){sfx.door();job.pw=job.ped.ci;dropPed(job.ped);job.ped=null;job.to=curb(P.x,P.z,70,220);job.D=dist(job.to,P);job.t=0;job.st='drop';job.back=null;setMark(job.to.x,job.to.z,'#e5342b');goal('Drive to the red light');{const o=P.car,w=job.pw;o.who='c'+w;o.ci=w;say(o,wl(o,'tx'),2.4,true)}}
  else if(job.st==='drop'&&dist(P,job.to)<7&&sp<2){sfx.door();const fast=job.t<job.D/8,n=25+Math.round(job.D/3)+(fast?20:0);job.pay+=n;job.n++;earn(n,fast?'with a tip!':'');job.st='cab';job.back=null}}}

/* ---------- timing bar, shared by the gym and basketball ---------- */
const bar={on:false,v:0,d:1};
function barShow(on,a=.4,b=.62,sp=1.1,once=false){Object.assign(bar,{on,v:0,d:1,a,b,sp,once});$('meter').hidden=!on;const i=$('meter').children[0];i.style.left=a*100+'%';i.style.width=(b-a)*100+'%'}
function barStep(dt){if(!bar.on)return;bar.v+=bar.d*bar.sp*dt;if(bar.v>1){bar.v=1;if(!bar.once)bar.d=-1}if(bar.v<0){bar.v=0;bar.d=1}$('meter').children[1].style.left=bar.v*97+'%'}
const barHit=()=>bar.v>=bar.a-.02&&bar.v<=bar.b+.02;

/* ---------- gym ---------- */
const box3=(()=>{const m=new Merge();m.add(BOX,'#e8d3ac',0,0,0,.44,.08,.44);m.add(BOX,'#e5342b',0,.045,0,.3,.01,.3);const a=m.mesh(VC);a.visible=false;scene.add(a);return a})();
const gymOk=()=>S.gym>=S.day,PASS=80;let gym=null;
function gymGate(){for(let i=solids.length;i--;)if(solids[i].tag==='gymgate')solids.splice(i,1);const r=ROOMS.find(r=>r.k==='gym');if(r&&!gymOk())r.solid(0,3.2,3.7,.2,1.4,'gymgate');gridDirty=true}
function gymDesk(){view={front:P,d:3.4,y:1};open('City Gym',(gymOk()?`<p>Your membership is good until day ${S.gym}.</p>`:'<p>You need a membership to go past the gate.</p>')+item('7 day membership','Use every machine as much as you want.','b',money(PASS),'class="y"')+meter('Muscle',S.muscle)+meter('Fat',S.fat),{b(){if(!spend(PASS))return;S.gym=(gymOk()?S.gym:S.day-1)+7;gymGate();save();sfx.good();close();toast('Welcome! The gate is open.',1.8)}})}
const WT=[['Light',1],['Medium',1.6],['Heavy',2.4]],LIFT={bench:'Bench press',squat:'Squats',curl:'Dumbbells'};
function gymStart(k,w){if(S.energy<8){sfx.no();toast('Too tired. Eat or sleep first.',1.6);return}if(!LIFT[k])return gymGo(k,w,1);view={front:P,d:3.8,y:1};open(LIFT[k],'<p>Hold Push to lift. Let go to bring it down. Ten reps is a full set.</p>'+WT.map((x,i)=>item(x[0],['Easy. Good for warming up.','The best choice for most days.','Slow and hard, but it builds the most.'][i],'w:'+i,'Lift','class="y"')).join(''),{w(i){close();gymGo(k,w,WT[i][1])}})}
function gymGo(k,w,kg){gym={k,w,kg,rig:mkRig(k,w.x,w.z,w.h),bx:P.x,bz:P.z,reps:0,q:k==='curl'?0:1,up:k!=='curl',hold:false,tire:0,t:0,sp:k==='run'?3.4:0,side:0,pq:0};P.x=w.x;P.z=w.z;P.h=w.h;P.v=0;P.skate=false;setBoard();if(handM)handM.visible=false;P.hum.hold=false;view={gym:1};goal(k==='run'?'Running':k==='bag'?'Hits: 0':'Reps: 0 of 10');layout();if(k==='run')toast('Just enjoy the run',1.4)}
function gymEnd(){const g=gym;if(!g)return;gym=null;g.rig.free();goal('');view=null;P.x=g.bx;P.z=g.bz;P.hum.g.rotation.y=P.h;P.hum.b.rotation.set(0,0,0);if(handM)handM.visible=true;P.hum.hold=!!S.bag.length;redress();save();hud();layout();if(LIFT[g.k]&&g.reps){view={front:P,d:3.6,y:1};open(g.reps>=10?'Full set done!':'Set done',`<p>${g.reps} reps. Eat well and sleep tonight, that is when muscles grow.</p>`+meter('Muscle',S.muscle)+meter('Fat',S.fat)+meter('Energy',S.energy)+`<div class="ro"><button class="y f" data-a="a">Another set</button></div>`,{a(){close();gymGo(g.k,g.w,g.kg)}})}else if(g.t>4)toast(g.k==='run'?`You ran ${Math.round(g.m||0)} m`:`${g.reps} hits`,1.8)}
function gymStep(dt){const g=gym;if(!g)return;g.t+=dt;const k=g.k;P.y=WALK;
 if(LIFT[k]){const v=Math.max(.3,(.75+S.muscle/65)/g.kg*(1-g.tire*.55));g.q=clamp(g.q+(g.hold?v:-1.15)*dt,0,1);if(!g.hold)g.tire=Math.max(0,g.tire-dt*.02);if(g.q>=.985&&!g.up){g.up=true;g.reps++;g.tire=Math.min(1,g.tire+.05*g.kg);sfx.clank();stat('muscle',.11*g.kg*(k==='curl'?.8:1));stat('fat',-.05*g.kg);sport(.17*g.kg,.8*g.kg);goal(`Reps: ${g.reps} of 10`);if(g.reps%4===2)me('gym');toast(g.reps+(g.reps===5?', halfway!':g.reps===9?', one more!':''),.7);if(g.reps>=10||S.energy<3)setTimeout(()=>gym===g&&gymEnd(),650)}if(g.q<=.06)g.up=false;const e=g.q*g.q*(3-2*g.q),sh=g.hold&&(g.tire>.45||g.kg>2)?Math.sin(g.t*38)*.008:0;rigPose(P.hum,g.rig,clamp(e+sh,0,1),dt)}
 else if(k==='run'){g.m=(g.m||0)+g.sp*dt;stat('fat',-dt*.028*g.sp);stat('energy',-dt*.09*g.sp);S.sport+=dt*.012*g.sp;stat('muscle',dt*.008);rigPose(P.hum,g.rig,0,dt,{sp:g.sp});if(Math.floor(g.t*2)!==g.lt){g.lt=Math.floor(g.t*2);goal(`Running: ${Math.round(g.m)} m`)}if(S.energy<4){toast('You are exhausted',1.6);gymEnd()}}
 else{g.pq=Math.max(0,g.pq-dt*4.2);rigPose(P.hum,g.rig,g.pq>.5?(1-g.pq)*2:g.pq*2,dt,{side:g.side})}}
function gymHit(s){const g=gym;if(!g||g.pq>.35)return;g.pq=1;g.side=s;g.reps++;setTimeout(()=>{if(gym===g){g.rig.vs=(g.rig.vs||0)+1.5+S.muscle*.02;sfx.punch()}},110);stat('fat',-.05);stat('muscle',.022);sport(.035,.22);goal('Hits: '+g.reps);if(S.energy<4){toast('You are exhausted',1.6);gymEnd()}}
