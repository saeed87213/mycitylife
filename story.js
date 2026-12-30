/* ================= the story =================
   Ten jobs in a row, from people who know each other: Vera, Rico, Coach Dee, Nina and Detective Cole. They use everything the city has:
   deliveries, driving, a race, a game in the park, the police job, the bank, a fight, a robbery. Every job opens something new.
   tales.js holds the words. S.sto: n = which job is next, ch = your choice at the end. STQ = the job you are on right now. */
if(!S.sto)S.sto={n:0};
for(const m of TALE)for(const k of['ask','wait','end'])if(m[k]){m[k].hi=ln_(m[k].hi);for(const o of m[k].L){o[0]=ln_(o[0]);o[1]=ln_(o[1])}}
for(const k in TIDLE)TIDLE[k]=ln_(TIDLE[k]);TMORE.hi=ln_(TMORE.hi);for(const o of TMORE.L){o[0]=ln_(o[0]);o[1]=ln_(o[1])}TBYE[0]=ln_(TBYE[0]);TBYE[1]=ln_(TBYE[1]);
let STQ=null,stoT=0,stoW=34;
CARS.push({n:'Gold Truck',p:0,c:'#39454c',l:6.1,w:2.2,bh:1.06,cab:[-2.85,1.75,-2.8,1.15],rh:1.06,lift:.16,wr:.46,top:29,acc:11,hp:900,d:'Steel, steel and more steel. And gold.'});
const K_GOLD=CARS.length-1;CAB[K_GOLD]={...CAB[K_AMB],s:'#2b3136',a:'#c9a227'};BST[K_GOLD]={...BST[K_AMB]};
CARS[K_GOLD].more=(m,pm,K,{yr,t0,t1})=>{const Y=q=>mix(K.b,K.y1,q);sideOn(m,K,'#c9a227',-K.L+.35,K.L-.5,Y(.5),Y(.6),.008,12,1);sideOn(m,K,'#e8c65a',-K.L+.35,K.L-.5,Y(.64),Y(.67),.008,12,1);const zf=.35,zr=-K.L+.1,hh=yr-K.y1+.1;m.add(BOX,'#39454c',0,K.y1+hh/2-.04,(zf+zr)/2,K.W*2+.02,hh,zf-zr);m.add(BOX,'#2b3439',0,yr+.07,(zf+zr)/2,K.W*2-.1,.04,zf-zr-.1);for(const e of[-1,1])for(let i=0;i<4;i++){m.add(BOX,'#2b3439',e*(K.W+.015),K.y1+hh/2-.04,zr+.25+i*(zf-zr-.5)/3,.02,hh-.12,.07);if(i<3)m.add(BOX,'#c9a227',e*(K.W+.02),K.y1+hh*.52,zr+.25+(i+.5)*(zf-zr-.5)/3,.015,.12,.42)}for(const e of[-1,1]){m.add(BOX,'#23282d',e*.55,yr*.62,-K.L-.03,1.0,1.35,.05);m.add(BOX,'#8f979d',e*.12,yr*.62,-K.L-.07,.05,.34,.05)}m.add(BOX,'#15181b',0,.42,-K.L-.09,2.1,.2,.16);m.add(BOX,'#15181b',0,.5,K.L+.05,2.1,.3,.16);for(let i=0;i<5;i++)m.add(BOX,'#59626a',0,yr+.05,-2+i*.7,1.7,.04,.08);m.add(CYL,'#ff9a3a',0,yr+.12,t1-.3,.1,.16,.1)};
/* ---------- where they stand ---------- */
const STP={w1:{x:131,z:45.5,h:PI,pose:'idle',fem:1,W:{hair:'#5a3a26',hs:21,shirt:'#c9793a',jacket:'#6b4a2f',long:1,hood:0,pants:'#2f3d52',shoes:'#4a3626',hat:0,fat:30,mus:16,dress:0,skirt:0,shorts:0}},
 w2:{x:193.5,z:16.5,h:0,pose:'idle',fem:0,W:{shirt:'#15181b',jacket:'#c8201a',long:1,hood:0,stripe:0,pants:'#1b1f23',shoes:'#e9e6de',hat:'shades',fat:14,mus:38}},
 w3:{x:18.8,z:-18.8,h:PI/4,pose:'idle',fem:1,W:{hs:2,shirt:'#f2efe2',jacket:'#1f7a5c',long:1,hood:0,pants:'#1b2a26',shoes:'#f2f2f2',hat:'cap',hatC:'#1f7a5c',fat:16,mus:46,dress:0,skirt:0,shorts:0}},
 w4:{x:-73.5,z:42.6,h:PI,pose:'idle',fem:1,W:{hair:'#17130f',hs:2,shirt:'#17191d',jacket:'#2d2438',long:1,hood:0,pants:'#17191d',shoes:'#0c0e10',hat:'shades',fat:14,mus:22,dress:0,skirt:0,shorts:0,slacks:1}},
 w5:{x:108.5,z:-45.5,h:0,pose:'idle',fem:0,W:{old:1,hair:'#8d8a86',hs:1,beard:1,shirt:'#e6e3da',jacket:'#8a7a5c',long:1,hood:0,pants:'#4a4438',shoes:'#3a2a1f',hat:0,fat:36,mus:24}}};
const STHOME=Object.fromEntries(Object.entries(STP).map(([k,d])=>[k,[d.x,d.z,d.h]])),STBARN=[318.5,193.5,-PI/2];
function stoInit(){for(const k in STP){const d=STP[k],q={x:d.x,z:d.z,h:d.h,pose:d.pose,lines:[TIDLE[k][0]],who:k,L:{...plain(castLook(900+wNum(k)*13,d.fem)),...d.W}},r={k:'out',x:d.x,z:d.z,near:false,npc:[q],live:[],inside:()=>false,st:k};d.q=q;d.r=r;pushOut(q,.35);r.x=q.x;r.z=q.z;OUTS.push(r)}stoHooks()}
/* main.js comes later, so its functions are wrapped when the city is ready */
function stoHooks(){const f0=findCtx;findCtx=function(){if(STQ&&!P.match&&!P.busy&&!FL.on&&!DUTY){const c=storyCtx();if(c)return c}return f0()};const m0=matchOver;matchOver=function(m){if(STQ&&STQ.M.k==='game'&&STQ.i===0&&!m.big&&m.score[m.me.t]>m.score[1-m.me.t])STQ.won=1;return m0(m)};}
function stPut(k,x,z,h){const d=STP[k];if(!d.q)return;if(hyp(d.q.x-x,d.q.z-z)<.5)return;d.q.x=x;d.q.z=z;d.q.h=h;d.r.x=x;d.r.z=z;if(d.r.near)emptyRoom(d.r)}
const stAt=k=>STP[k].q||STP[k],stNow=()=>TALE[S.sto.n],stMore=()=>S.sto.n>=STN1&&S.sto.gd!==S.day;
/* who waits for you: the next person of the story */
const stWho=()=>STQ||!stoDue()?null:stNow()?stNow().w:stMore()?'w4':null;
/* ---------- talking ---------- */
const stOpt=(M,o)=>{const[q,a,k]=o,e={q,a};if(!k)return e;e.end=1;if(k==='go')e.f=()=>stGo(M);else if(k==='win')e.f=()=>stWin();else if(k==='give'||k==='keep')e.f=()=>{S.sto.ch=k;STQ=STQ||{M,i:0,steps:[],men:[],cars:[],obj:[]};stWin()};return e};
function stTalk(w){const n=STW[w].n,A=STQ&&STQ.M.w===w?STQ:null,mk=(M,t)=>({n,hi:t.hi,L:t.L.map(o=>stOpt(M,o))});
 if(A)return mk(A.M,A.step&&A.step.talk&&A.M.end?A.M.end:A.M.wait);const M=stNow();if(!STQ&&M&&M.w===w)return mk(M,M.ask);if(!STQ&&w==='w4'&&stMore())return mk(goldJob(),TMORE);
 return{n,hi:seq(TIDLE[w]),L:[{q:TBYE[0],a:TBYE[1],end:1}]}}
{const co=chatOf;chatOf=function(p){return p&&STW[p.who]?stTalk(p.who):co(p)}}
/* ---------- one job: a list of steps ---------- */
/* g: what stands on the screen, at: where to go, r: close enough, foot: you have to be on foot, talk: they pay you when you talk to them,
   free: another part of the game leads you for now, on: once, do: every moment (true = done) */
function stGo(M){if(STQ)return;if(W.n>0){sfx.no();return toast('Lose the police first',1.8)}if(job)endJob();if(P.match)quitMatch();STQ={M,i:-1,t:0,steps:STEPS[M.k](M),men:[],cars:[],obj:[]};sfx.good();stBanner(M.n,M.i,0);setTimeout(()=>{if(STQ&&STQ.M===M&&STQ.i<0)stNext()},900)}
function stNext(){const Q=STQ;if(!Q)return;Q.i++;Q.t=0;Q.gT=0;Q.step=Q.steps[Q.i];if(!job||mark&&mark.sto)mark=null;if(!Q.step)return stWin();if(Q.i>0)sfx.good();if(Q.step.on)Q.step.on(Q)}
function stClean(){const Q=STQ;if(!Q)return;STQ=null;for(const p of Q.men)if(peds.includes(p))dropPed2(p);for(const c of Q.cars)if(cars.includes(c)){if(c===P.car)c.mine=false;else delCar(c)}for(const o of Q.obj)scene.remove(o);if(Q.box)box3.visible=false;mark=null;goal('');layout()}
function stFail(t){if(!STQ)return;const M=STQ.M;stClean();sfx.no();toast(t,3);stoW=6;if(M.w==='w4'&&!STQ)stPut('w4',...STHOME.w4);save()}
function stWin(){const Q=STQ;if(!Q)return;const M=Q.M,again=M===goldJob()&&S.sto.n>=STN1;stClean();if(again){S.sto.gd=S.day;stPut('w4',...STHOME.w4);const a=S.sto.ch==='keep'?60000:30000;earn(a,'your part of the gold');sfx.cheer();save();return}
 S.sto.n=TALE.indexOf(M)+1;const r=stGift(M.k);sfx.cheer();stBanner('Done: '+M.n,r,1);stoSkip();stoLater();if(M.k==='gold')S.sto.gd=S.day;S.sto.m=0;save();hud()}
const stCar=(k,col)=>{S.gar.push({k,col:col||null,own:1});if(S.car<0)S.car=S.gar.length-1};
function stGift(k){if(k==='box'){earn(500,'from Vera');return'You got $500'}if(k==='hot'){stCar(8);return'The Bread Box van is yours'}if(k==='gray'){earn(2500,'from Vera');return'You got $2,500'}if(k==='rico'){stCar(33);return'The Red Arrow is yours'}
 if(k==='game')return'Strong legs: running costs half the energy';if(k==='blue')return'Police radio: you see police cars on the small map from far away';if(k==='eyes'){earn(5000,'from Nina');return'You got $5,000'}if(k==='fast'){stPut('w4',...STHOME.w4);stCar(5);return'The Purple Rocket is yours'}
 if(k==='gold'){stPut('w4',...STHOME.w4);earn(60000,'your part of the gold');return'You got $60,000. The truck comes back every day. Ask Nina'}
 if(S.sto.ch==='keep'){earn(40000,'from Nina');return'You kept the gold. The daily truck now pays $60,000'}
 S.cash=Math.max(0,S.cash-Math.min(30000,Math.round(S.cash*.5)));const e=['villa','family','beach'].map(estBy).find(e=>e&&!estOwn(e)&&!esOff());if(!e){earn(95000,'for the house');return'You own every house already, so you got $95,000'}
 S.est=[...(S.est||[]),e.id];if(S.deal)delete S.deal[e.id];estMark(e);estFill(e);return`The ${e.n} is yours. One star goes away quickly now`}
/* the big card in the middle */
let stBT=0;function stBanner(a,b,win){let e=$('stoB');if(!e){e=document.createElement('div');e.id='stoB';$('app').append(e)}e.className=win?'w':'';e.innerHTML=`<b>${a}</b><span>${b}</span>`;e.hidden=false;void e.offsetWidth;e.classList.add('on');clearTimeout(stBT);stBT=setTimeout(()=>{e.classList.remove('on');setTimeout(()=>{if(!e.classList.contains('on'))e.hidden=true},400)},win?5200:3600)}
/* ---------- helpers ---------- */
const stBack=(w,g)=>({g:g||'Go back to '+STW[w].n,at:()=>stAt(w),talk:1,r:0}),stClock=t=>Math.floor(Math.max(0,t)/60)+':'+String(Math.floor(Math.max(0,t)%60)).padStart(2,'0');
/* a car that drives itself along the streets to a place */
function stDrive(c,tx,tz,want,dt){if((c.srT=(c.srT||0)-dt)<0||!c.srP){c.srT=1+rnd(.3);c.srP=findRoute(c,{x:tx,z:tz})}const q=c.srP;while(q.length>1&&dist(q[0],c)<8.5)q.shift();const w=q[0],a=Math.atan2(w.x-c.x,w.z-c.z),r=rgt(a),o=dist(w,c)>12&&q.length>1?2.6:0;carGo(c,w.x+r.x*o,w.z+r.z*o,dist(w,c)<20&&q.length>1?Math.min(want,15):want,dt);if(c.bad>3){c.bad=0;c.srP=null}}
const stNewCar=(k,col,x,z,h,drv=1)=>{const c=newCar(k,col,x,z,h);c.mine=true;if(drv)seatDriver(c);STQ.cars.push(c);return c};
/* a place on a street, about this far away, that you cannot see */
function stRoadFar(p,a,b){let g=null;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const x=nodeC(i),z=nodeC(j),d=hyp(x-p.x,z-p.z);if(d<a||d>b)continue;const s=rnd();if(!g||s>g.s)g={x,z,s}}return g||{x:nodeC(4),z:nodeC(4)}}
function stMen(x,z,n,gun,o={}){for(let i=0;i<n;i++){const a=i/n*6.28+.6,L={...plain(castLook(7700+i*31+(o.s||0),0)),shirt:'#1b1f23',jacket:o.c||'#23282d',long:1,hood:0,hat:i%2?'shades':'cap',hatC:'#15181b',pants:'#1b1f23',shoes:'#0c0e10',mus:46,fat:22},p=newPed(L,x+Math.cos(a)*(o.r||3.2),z+Math.sin(a)*(o.r||3.2));Object.assign(p,{st:'fixed',keep:1,mute:1,who:'b'+i,h:a>3?a:-a,pose:'idle',hp:o.hp||95,foeS:1});pushOut(p,.35);p.y=footY(p);giveGun(p.hum,gun);STQ.men.push(p)}}
const stUp=()=>STQ.men.filter(p=>peds.includes(p)&&p.act!=='dead');
function stAngry(acc){for(const p of stUp())if(!p.f){p.st='fixed';fighter(p,{gun:p.hum.gun?p.hum.gun.id:'owl',acc})}}
/* ---------- the ten jobs ---------- */
const STEPS={
 hot:M=>{const L=[];let p=P,D=0;for(let i=0;i<3;i++){const c=curb(p.x,p.z,70,150);D+=dist(c,p);L.push(c);p=c}const T0=D/6.5+45;const st=i=>({g:Q=>`Delivery ${i+1} of 3. ${stClock(Q.left)}`,at:()=>L[i],r:3.4,slow:1,on(Q){if(i===0){Q.left=T0;Q.box=1;toast('Go! The clock is running!',2)}const q=fixedPed(L[i],'wave');Q.men.push(q);Q.ped=q},do(Q,dt){box3.visible=!P.car;Q.left-=dt;if(Q.left<=0)return stFail('Too slow. Talk to Vera again')},end(Q){const q=Q.ped;q.pose='cheer';earn(40,'');say(q,wl(q,'ty'),2.2,true)}});return[st(0),st(1),st(2),{...stBack('w1'),on(){box3.visible=false}}]},
 gray:M=>[{g:'Get in a car',do:()=>!!P.car&&!P.car.spec.heli&&!P.car.spec.plane},{g:'Drive around until they find you',do(Q,dt){if(P.car&&Math.abs(P.car.v)>4)Q.t2=(Q.t2||0)+dt;return Q.t2>5}},
  {g:Q=>{const c=Q.car,d=c?dist(c,P):0;return !P.car?'Get in a car! They are close':d>115?'Stay away! '+Math.ceil(6-(Q.far||0)):'Shake off the gray car: '+Math.round(d)+' m'},on(Q){const f=fwd(P.car?P.car.h:P.h),b=onRoad({x:P.x-f.x*48,z:P.z-f.z*48}),c=Q.car=stNewCar(2,'#6f767c',b.x,b.z,Math.atan2(P.x-b.x,P.z-b.z));c.hp=300;c.v=12;toast('There they are! The gray car behind you!',2.6);sfx.horn&&sfx.horn()},
   do(Q,dt){const c=Q.car;if(!cars.includes(c)||c.burnt||c===P.car)return true;const D=dist(c,P),v=P.car?Math.abs(P.car.v):0;stDrive(c,P.x,P.z,D<14?Math.max(0,v-1):clamp(v*.82+1.5,9,28),dt);Q.far=D>115?(Q.far||0)+dt:0;return Q.far>6}},
  {...stBack('w1'),on(Q){toast('They are gone!',2);const c=Q.car;if(c&&cars.includes(c)&&c!==P.car&&!c.burnt&&dist(c,P)>60)delCar(c)}}],
 rico:M=>{const R=[[7,3],[6,3],[6,1],[4,1],[4,3],[3,3],[3,6],[5,6],[5,5],[7,5]].map(([i,j])=>({x:nodeC(i),z:nodeC(j)})),X=nodeC(7),Z=nodeC(5)-14;
  const prog=(o,q,i)=>i*1000-hyp(R[Math.min(i,R.length-1)].x-q.x,R[Math.min(i,R.length-1)].z-q.z);
  return[{g:'Bring a fast car to the start',at:()=>({x:X,z:Z}),r:7,car:1,slow:1},
  {g:Q=>Q.cd>0?'Get ready…':`${prog(0,P,Q.pi)>=prog(0,Q.car,Q.ri)?'You are first':'Rico is first'}. Corner ${Math.min(Q.pi+1,R.length)} of ${R.length}`,on(Q){const c=Q.car=stNewCar(33,'#d8232a',X-3.2,Z,PI);c.hp=2000;Q.cd=3.6;Q.pi=0;Q.ri=0;Q.n=9;const p=P.car;p.x=X+3.2;p.z=Z;p.h=PI;p.v=0;yaw=PI;delete c.gi},at:Q=>R[Math.min(Q.pi,R.length-1)],far:1,
   do(Q,dt){const c=Q.car;if(Q.cd>0){const n=Math.ceil(Q.cd-.6);if(n!==Q.n){Q.n=n;if(n>0){toast(String(n),.8);tone(440,440,.16,'square',.09)}}Q.cd-=dt;if(P.car){P.car.v=0;P.car.x=X+3.2;P.car.z=Z;P.car.h=PI}if(Q.cd<=0){toast('Go!',1);tone(880,880,.4,'square',.1)}return}
    if(!P.car&&(Q.out=(Q.out||0)+dt)>25)return stFail('Rico won. Talk to him again');if(P.car)Q.out=0;
    if(Q.pi<R.length&&dist(P,R[Q.pi])<12.5){Q.pi++;Q.gT=0;mark=null;sfx.coin();if(Q.pi>=R.length)return true}
    if(cars.includes(c)&&!c.burnt){const w=R[Q.ri],gap=prog(0,P,Q.pi)-prog(0,c,Q.ri),top=P.car?P.car.spec.top:30,base=clamp(top*.7,18.5,30);const n=R[Q.ri+1],d=dist(w,c);carGo(c,w.x,w.z,d<24&&n?Math.min(17,base):clamp(base+clamp(gap*.012,-9,7),13,38),dt);if(d<9.5){Q.ri++;if(Q.ri>=R.length)return stFail('Rico won this time. Talk to him again')}if(c.bad>2){c.bad=0;const u=Math.atan2(w.x-c.x,w.z-c.z);c.h=u}}}},
  {...stBack('w2','You won! Get your prize from Rico')}]},
 game:M=>[{g:'Join a game in the park and win it',at:()=>({x:0,z:23}),free:()=>!!P.match,r:0,do:Q=>Q.won},{...stBack('w3')}],
 blue:M=>[{g:'Take the police job at the station',at:()=>PLACES.find(p=>p.k==='police'),r:0,do:()=>DUTY&&DUTY.k==='cop'},
  {g:'Go back to work at the station',at:()=>PLACES.find(p=>p.k==='police'),r:0,free:()=>!!(DUTY&&DUTY.k==='cop'),on(){toast('Help two people. Then take a radio.',3)},do(Q){if(DUTY&&DUTY.k==='cop'){if(DUTY.n>(Q.n0||0)){Q.n2=(Q.n2||0)+1;if(Q.n2<2)toast('One more, then the radio',2.4)}Q.n0=DUTY.n}else Q.n0=0;return Q.n2>=2}},
  {g:'Take a radio from the desk at the station',at(){const p=PLACES.find(p=>p.k==='police');return{x:p.x+2.6,z:p.z+1.2}},act:'Take a radio',on(){if(job)endJob()}},{...stBack('w4','Bring the radio to Nina')}],
 eyes:M=>{const b=PLACES.find(p=>p.k==='bank'),A=[{x:b.x+7,z:b.z+9},{x:b.bx+24.5,z:b.bz+2},{x:b.bx-24.5,z:b.bz+2}].map(q=>{const o={...q};pushOut(o,.4);return o});return[...A.map((q,i)=>({g:Q=>W.n?'Lose the police first':`Picture ${i+1} of 3: ${['the front','the right side','the left side'][i]}`,at:()=>q,act:'Take a picture',look:b,no:()=>W.n>0})),stBack('w4')]},
 fast:M=>{let q=null;for(let i=0;i<60&&!q;i++){const x=240+rnd(-17,17),z=-180+rnd(-17,17),o={x,z};if(!pushOut(o,3.4)&&Math.abs(groundY(x,z)-.2)<.12)q={x,z}}q=q||{x:nodeC(8)-3.4,z:-180};return[{g:'Find the purple car',at:()=>q,r:15,on(Q){const c=Q.car=stNewCar(5,'#6a2fb0',q.x,q.z,rnd(6),0);c.hp=700;stMen(q.x,q.z,3,'owl',{s:3,r:3.6})},do(Q){if(stUp().some(p=>p.f))return true}},
  {g:Q=>P.car===Q.car?'Drive the purple car to the old barn':'Take the purple car',at:Q=>P.car===Q.car?{x:BARN.x-14,z:BARN.z}:Q.car,r:0,on(Q){stAngry(.55)},do(Q){const c=Q.car;if(!cars.includes(c)||c.burnt)return stFail('The purple car is gone. Talk to Nina again');if(P.car===c&&hyp(c.x-BARN.x,c.z-BARN.z)<17&&Math.abs(c.v)<3)return true}},
  {...stBack('w4','Talk to Nina'),on(Q){stPut('w4',...STBARN);Q.car.mine=true}}]},
 gold:M=>[{g:Q=>Q.car?`Stop the gold truck. It is ${Math.max(0,Math.round((Q.car.hp-300)/6))}% strong`:'Find the gold truck',at:Q=>Q.car,far:1,on(Q){const a=stRoadFar(P,130,260),c=Q.car=stNewCar(K_GOLD,null,a.x,a.z,0);c.hp=900;c.gold=1;Q.to=stRoadFar(c,110,240)},
   do(Q,dt){const c=Q.car;if(!cars.includes(c))return stFail('The truck got away. Talk to Nina again');if(c.hp<=305||c.burnt)return true;if(c===P.car)return true;if(dist(Q.to,c)<14)Q.to=stRoadFar(c,110,260);stDrive(c,Q.to.x,Q.to.z,c.hp<880?22:13,dt)}},
  {g:Q=>Q.op?'Opening the door: '+Math.round(Q.op*100)+'%':stUp().length?'Four guards! Fight them, or go to the back of the truck':'Go to the back of the truck',on(Q){const c=Q.car;c.v=0;c.stopd=1;if(c.drv){c.g.remove(c.drv);c.drv=null}playS('thud',1,.7);for(let i=0;i<9;i++)smoke(c.x+rnd(-1,1),1.4,c.z+rnd(-1,1),'#5a5f63',.5,1.9,2.2,.9);crime('bank');stMen(c.x,c.z,4,'zip',{s:60,r:3.8,c:'#39454c',hp:115});stAngry(.6)},
   at(Q){const c=Q.car,f=fwd(c.h),b=c.spec.l/2+1;return{x:c.x-f.x*b,z:c.z-f.z*b}},r:0,do(Q,dt){const c=Q.car;c.v=0;const f=fwd(c.h),b=c.spec.l/2+1,x=c.x-f.x*b,z=c.z-f.z*b;if(!P.car&&hyp(P.x-x,P.z-z)<2){if(!Q.op)sfxG('latch',.7,.8);Q.op=(Q.op||0)+dt/4.5;if(Q.op>=1)return true}else Q.op=0}},
  {g:'Lose the police',r:0,on(Q){bagShow();BAG.v+=60000;BAG.qt=0;BAG.hm=0;Q.bag=1;sfx.cheer();sfx.cash();toast('You have the gold! Now lose the police.',3)},do:()=>!W.n&&!W.pend},
  {...stBack('w4','Bring the gold to Nina at the old barn'),on(){stPut('w4',...STBARN)},do(Q){if(BAG.v>0)BAG.hm=0,BAG.qt=0;else stFail('The gold is gone. Talk to Nina again')}}],
 cole:M=>[]};
/* gold goes to Nina, and your part comes back as money */
{const w0=stWin;stWin=function(){if(STQ&&STQ.bag){bagHide();BAG.hm=0;S.bagm=0}w0()}}
/* ---------- every moment ---------- */
function stStep(dt){if(NETM||FL.on)return;
 if(!STQ){if((stoT-=dt)>0)return;stoT=.5;const w=stWho();if(w&&AC&&dist(stAt(w),P)<30)pack('tale0').catch(()=>{});if(w&&!S.sto.m&&!job&&!P.match&&!RACE&&!sheet&&SET.tut>=4&&(stoW-=.5)<=0){S.sto.m=1;const M=stNow();msg(w,STMSG[M&&M.w===w?M.k:'gold']);if(!mark&&$('goal').hidden)pinTo(stAt(w).x,stAt(w).z,'Talk to '+STW[w].n);save()}return}
 const Q=STQ,s=Q.step;if(!s)return;if(s.talk&&AC&&frameN%60===0)pack('tale0').catch(()=>{});if(P.down||P.bustT){stFail(P.down?'You did not make it. Talk to '+STW[Q.M.w].n+' again':'The police have you. Talk to '+STW[Q.M.w].n+' again');return}if(sheet&&!sheet.live)return;Q.t+=dt;
 /* the shape of the guards: they shoot when you come close */
 if(Q.M.k==='fast'&&Q.i===0&&stUp().some(p=>dist(p,P)<13&&canSee(p,P)))stAngry(.55);
 if(s.do){const r=s.do(Q,dt);if(STQ!==Q)return;if(r){if(s.end)s.end(Q);return stNext()}}
 const at=s.at&&s.at(Q),D=at?hyp(at.x-P.x,at.z-P.z):99;
 if(at&&s.r>0&&!s.far&&D<(P.car&&!s.foot?s.r+3.2:s.r)&&!(s.foot&&P.car)&&!(s.car&&!P.car)&&!(s.slow&&P.car&&Math.abs(P.car.v)>4)){if(s.end)s.end(Q);return stNext()}
 if((Q.gT-=dt)>0)return;Q.gT=.3;if(sheet||P.match||job&&!(s.free&&s.free())||s.free&&s.free()||gym||RACE)return;const g=typeof s.g==='function'?s.g(Q):s.g;if($('goalT').textContent!==g||$('goal').hidden)goal(g);if(at){if(!mark||!mark.sto||hyp(mark.x-at.x,mark.z-at.z)>.8){const r=mark&&mark.sto&&mark.route,n=mark&&mark.sto&&mark.next;setMark(at.x,at.z,'#ff8a1f');mark.sto=1;if(r){mark.route=r;mark.next=n}else navT=0}}else if(mark&&mark.sto)mark=null}
/* a button for the small things: a picture, a radio */
function storyCtx(){const Q=STQ,s=Q&&Q.step;if(!s||!s.act||P.car||sheet||s.no&&s.no())return null;const a=s.at(Q);if(hyp(a.x-P.x,a.z-P.z)>2.6)return null;return{t:s.act,f(){if(s.look){P.h=Math.atan2(s.look.bx-P.x,s.look.bz-P.z);P.hum.phone=true;setTimeout(()=>{if(!sheet)P.hum.phone=false},1500);const e=$('stoF')||(()=>{const e=document.createElement('div');e.id='stoF';$('app').append(e);return e})();e.classList.remove('on');void e.offsetWidth;e.classList.add('on');play('tap',.8,1.6);tone(2400,1200,.05,'square',.05)}else sfx.box();stNext()}}}
$('goalX').addEventListener('click',e=>{if(STQ&&!P.match&&!job&&!gym&&!(STQ.step&&STQ.step.free&&STQ.step.free())){e.stopImmediatePropagation();const M=STQ.M;stClean();stPut('w4',...STHOME.w4);toast('You stopped. '+STW[M.w].n+' still waits for you.',2.6)}},true);
/* what the other parts of the game tell the story */
{const c0=crashAt;crashAt=function(c,x,z,nx,nz,v){return c0(c,x,z,nx,nz,v)};
 const h0=hurtCar;hurtCar=function(c,d,foe){if(c.gold&&!foe){if(c.stopd)return;c.hp=Math.max(302,c.hp);if(c.hp-d<=300){c.hp=300;return}}return h0(c,d,foe)};
 const s0=sport;sport=function(p,e){return s0(p,stoDid('game')?e*.5:e)}}
/* ---------- messages and the page in the phone ---------- */
const STMSG={box:'Hi, this is Vera. Sam gave me your number. I have a small job for you. I am in front of the Green Market.',hot:'Vera here. I need a driver. Now! Come to the market.',gray:'Something is wrong. A gray car. Please come, I do not want to write it down.',rico:'You drive okay. I drive better. Come to the garage, Car Center. Rico',game:'COACH DEE HERE. COME TO THE PARK IN THE MIDDLE OF THE CITY. BRING SHOES.',blue:'We should talk. I stand beside City Clothes. N.',eyes:'I have a new idea. Same place. N.',fast:'You were a good tourist. Now I need a driver. N.',gold:'It is time. Come and see me. N.',cole:'Good evening. This is Detective Cole. I am in front of the police station. I am not angry. I just have one question.'};
for(const k in STW)EXTRA[k]={n:STW[k].n,c:STW[k].c};
APPS.sto=['Story','#c2571f','M5 3h10l4 4v14H5zM14 4.500V8h3.500zM8 11h8v1.700H8zm0 3.500h8v1.700H8zM8 18h5v1.500H8z'];APPO.splice(0,0,'sto');
PAGE.sto=()=>{const n=S.sto.n,M=STQ?STQ.M:stNow();return`<h2>Story <small>${Math.min(n,TALE.length)} of ${TALE.length} done</small></h2>${!STQ&&M&&!stoDue()?`<div class="stN"><small>Next</small><b>Somebody will write to you tomorrow</b><p>The day is yours. Work, play, drive around, or sleep at home.</p></div>`:M?`<div class="stN"><small>${STQ?'You are on it':'Next'}: ${STW[M.w].n}</small><b>${M.n}</b><p>${M.i}</p><p>You get: ${M.r}</p>${STQ?'':`<button class="bt" data-p="sto:go">Show me ${STW[M.w].n}</button>`}</div>`:`<div class="stN"><b>${stMore()?'The gold truck is back':'All done'}</b><p>${stMore()?'Nina knows the way.':'The gold truck comes back tomorrow.'}</p>${stMore()?'<button class="bt" data-p="sto:go">Show me Nina</button>':''}</div>`}<div class="ph-l nw" data-keep="sto">${TALE.map((m,i)=>`<button data-p="no"><u style="background:${i<n?'#2f8a4a':i===n?STW[m.w].c:'#38424b'}">${i<n?'✓':i+1}</u><span><b>${i<n||i===n&&(STQ||stoDue())?m.n:'???'}</b>${i<n?m.r:i===n&&(STQ||stoDue())?m.i:'Not yet'}</span></button>`).join('')}</div>`};
{const t0=phoneTap;phoneTap=function(a,v){if(a==='sto'){const w=stWho();if(!w)return;close();if(job){toast('Finish your work first',1.6);return}pinTo(stAt(w).x,stAt(w).z,'Talk to '+STW[w].n);sfx.good();return}return t0(a,v)}}
/* the person who waits is on every map */
let stPins=()=>{const w=stWho();if(!w||NETM)return[];const q=stAt(w);return[{n:STW[w].n,l:'!',c:'#e06a14',x:q.x,z:q.z,bx:q.x,bz:q.z}]};
/* a friend of the police: one star does not last */
function stGood(dt){if((S.sto.ch==='give'&&S.sto.n>=STN1||S.sto.c2==='law'&&stoDid('raid'))&&W.n===1&&W.hid>1.2&&!NETM)noStars()}
