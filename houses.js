/* The house you live in. You wake up there when the game starts, all your cars stand there, and the other houses are empty: you can sell them.
   S.mh: the house you live in ('home' or an id from ESTS), S.hso: the first cabin is sold, S.sal={id:{d:day,o:offer}}: the ones with a sign in front */
const HMO=['home','family','villa','mansion','beach','palm','lodge','hill','sky10','marisol'],HMP0=9000;
if(!S.sal||typeof S.sal!=='object')S.sal={};
const hmHas=id=>id==='home'?!S.hso:!!(S.est&&S.est.includes(id)),
 hmMain=()=>esOff()?'home':S.mh&&hmHas(S.mh)?S.mh:S.est&&S.est.length?S.est[S.est.length-1]:'home',
 hmName=id=>id==='home'?HOUSES[0].n:estBy(id).n,hmPrice=id=>id==='home'?HMP0:estBy(id).p,
 hmMine=()=>HMO.filter(hmHas),hmCars=id=>S.gar.filter(g=>(g.at||'home')===id).length,
 hmPic=(id,big)=>{const i=HMO.indexOf(id);return`<u class="hpic${big?' b':''}" style="background-position:${i%2*100}% ${(i>>1)*25}%"></u>`};
EXTRA.hou={n:'House office',c:'#b5552f'};
/* move in: the cars come with you, the house before stays empty */
function hmUse(id,say){const was=hmMain();S.mh=id;for(const g of S.gar){delete g.hm;g.s=1;if(id==='home')delete g.at;else g.at=id}
 for(let i=cars.length;i--;)if(cars[i].gar&&cars[i]!==P.car)delCar(cars[i]);if(CL.car&&!cars.includes(CL.car))CL.car=null;delete S.sal[id];hmSigns();garageFill();const e=id!=='home'&&estBy(id);if(e&&e.built&&(!e.tw||P.y>e.y0-3))estFill(e);save();
 if(say)toast('You live in the '+hmName(id)+' now'+(S.gar.length?'. All your cars are there':''),3.2);
 if(was!==id&&hmHas(was)&&say)msg('hou',`You moved to the ${hmName(id)}. The ${hmName(was)} is empty now. You can sell it: open Houses on your phone.`)}
/* the sign in front of the first cabin */
let hmSg=null;
function hmSigns(){for(const e of ESTS)if(e.built)estMark(e);const on=!!S.sal.home;if(on&&!hmSg){const g=hmSg=new T.Group(),a=signM('FOR SALE',2.5,.62,'#c0272d','#fff'),b=signM(money(HMP0),2.5,.62,'#f4f6f7','#15181b'),k=new Merge();a.position.set(0,2.06,-.06);b.position.set(0,1.44,-.06);a.rotation.y=b.rotation.y=PI;for(const v of[-1.3,1.3])k.add(BOX,'#59626a',v,1.2,0,.09,2.4,.09);k.add(BOX,'#23282d',0,1.75,0,2.6,1.34,.06);g.add(a,b,k.mesh(VC));const p=PLACES.find(p=>p.k==='home');g.position.set(p.x-3.2,.17,p.z-3.2);scene.add(g)}
 if(hmSg)hmSg.visible=on;for(const d of DOORS)if(d.room&&d.room.k==='home')d.lock=!!S.hso||esOff();gridDirty=true}
{const m0=estMark;estMark=function(e){m0(e);if(e.sign&&estOwn(e)&&S.sal[e.id])e.sign.visible=true}}
{const h0=hsHomes;hsHomes=function(all){const L=h0(all);return S.hso&&!all?L.filter(h=>h.id!=='home'):L}}
{const g0=garageSheet;garageSheet=function(){if(S.hso){sfx.no();return toast('You sold this house',1.8)}g0()}}
{const p0=parked;parked=function(c){const n=S.gar.length;if(S.hso&&GAR.r&&GAR.r.inside(c,-.6))return;p0(c);const g=S.gar[c.gi];if(g&&S.gar.length>n)g.s=1}}
/* selling */
function hmSell(id,v){if(hmMine().length<2){sfx.no();return toast('You need a place to sleep. Buy another house first',2.6)}
 const in_=roomIn&&(id==='home'?roomIn.k==='home'||roomIn.k==='garage':roomIn.est===estBy(id)),o=S.hm[id],e=id!=='home'&&estBy(id);let back=0;if(o){back=Math.round((o.t||0)+(o.v||0)+(o.g||0)*hsGold());o.t=o.v=o.g=0}
 if(id==='home')S.hso=1;else S.est=S.est.filter(q=>q!==id);delete S.sal[id];if(S.deal)delete S.deal[id];const nx=hmMain();for(const g of S.gar)if((g.at||'home')===id){if(nx==='home')delete g.at;else g.at=nx}
 if(S.mh===id||!hmHas(S.mh))S.mh=nx;if(e){if(e.ag)e.ag.R1=60;for(let i=cars.length;i--;)if(cars[i].eh===id&&cars[i]!==P.car)delCar(cars[i])}
 hmSigns();garageFill();HMS.re=1;if(in_&&!P.car){const p=e?e.at:PLACES.find(p=>p.k==='home');P.x=p.x;P.z=p.z-(e?0:3);P.y=e?e.tw?.17:e.g:.17;P.vy=0}
 earn(v,'for the '+hmName(id));if(back)setTimeout(()=>{S.cash+=back;hud();toast('You took '+money(back)+' out of the house',2.6);save()},1800);save();sfx.deal()}
/* every new day somebody may come and look at the houses with a sign */
{const d0=newDay;newDay=function(a,b){const r=d0(a,b);for(const id in S.sal){const q=S.sal[id];if(!hmHas(id)){delete S.sal[id];continue}if(q.o)continue;q.n=(q.n||0)+1;if(q.n>2||rnd()<.6){q.o=Math.round(hmPrice(id)*rnd(.72,1.03)/100)*100;msg('hou',`Somebody wants to buy the ${hmName(id)}. They pay ${money(q.o)}. Open Houses on your phone to say yes or no.`)}}return r}}
/* where a house is */
const hmAt=id=>{if(id==='home'){const p=PLACES.find(p=>p.k==='home');return{x:p.x,z:p.z}}const e=estBy(id);if(e.isl||e.st==='lodge'){const z=e.isl?ISL:SNO;return zoneOf(P.x,P.z)===z?{x:e.x,z:e.pad[2]+1}:{no:e.isl?'It is on Sunny Island. Take the plane at the airport':'It is on Snow Mountain. Take the plane at the airport'}}const p=PLACES.find(p=>p.k==='est_'+id);return e.at||p||{x:e.gx,z:e.gz}};
/* ---------- the app ---------- */
APPS.hou=['Houses','#b5552f','M12 3 2.500 11h3v9.500h5V14.500h3v6h5V11h3z'];APPO.splice(3,0,'hou');
let hmId='home',hmSure=0;
const hmState=id=>id===hmMain()?'You live here':S.sal[id]?S.sal[id].o?'Somebody pays '+money(S.sal[id].o):'For sale':'Empty';
PAGE.hou=()=>{const M=hmMine(),a=hmMain(),B=HMO.filter(i=>!hmHas(i)),c=(id,t,k)=>`<button class="hcd ${k||''}" data-p="hou_i:${id}">${hmPic(id)}<span><b>${hmName(id)}</b>${t}</span></button>`;
 return`<h2>Houses</h2><div class="ph-l hl" data-keep="hou">${c(a,'You live here. '+hmCars(a)+(hmCars(a)===1?' car':' cars'),'on')}${M.filter(i=>i!==a).map(i=>c(i,hmState(i))).join('')}<p>You can buy</p>${B.map(i=>c(i,money(hmPrice(i)))).join('')||'<p class="em">You own every house!</p>'}</div>`};
PAGE.hou1=()=>{const id=hmId,e=id!=='home'&&estBy(id),own=hmHas(id),live=own&&id===hmMain(),q=S.sal[id],o=S.hm[id],in_=o?(o.t||0)+(o.v||0):0,n=hmMine().length,bt=(p,t,k)=>`<button class="bt ${k||''}" data-p="${p}">${t}</button>`;
 return`<button class="bk2" data-p="hou_i:">Back</button>${hmPic(id,1)}<h2>${hmName(id)}</h2><p>${e?e.ds:HOUSES[0].d.split('. ').slice(0,2).join('. ')+'.'}</p>${own?`<p><b>${live?'You live here. The game starts here, and your cars are here.':hmState(id)+'.'}</b>${in_?' '+money(in_)+' is inside.':''}</p>`:`<p><b>${money(hmPrice(id))}</b></p>`}<div class="hb">${own?`${live?'':bt('hou_l:'+id,'Live here now','y')}${q&&q.o?bt('hou_y:'+id,'Yes, sell it for '+money(q.o),'y')+bt('hou_n:'+id,'No, thank you'):''}${bt('hou_w:'+id,'Show me the way')}${n>1&&!(q&&q.o)?q?bt('hou_r:'+id,'Take the sign away'):bt('hou_f:'+id,'Put a FOR SALE sign'):''}${n>1?bt('hou_s:'+id,hmSure===id?'Tap again to sell it':'Sell today for '+money(hmPrice(id)*.6),'r'):''}`:id==='home'?bt('hou_b:','Buy it back','y')+bt('hou_w:home','Show me the way'):bt('hou_w:'+id,'Show me the way','y')}</div>`};
const hmGo=()=>{PH.app='hou1';PH.det=0;phoneDraw()};
Object.assign(XT.tap,{hou_i(v){sfx.tap();hmSure=0;if(!v){PH.app='hou';return phoneDraw()}hmId=v;hmGo()},hou_l(id){if(P.busy)return;hmUse(id,1);sfx.good();hmGo()},hou_f(id){S.sal[id]={d:S.day,n:0};hmSigns();save();sfx.good();toastP('Wait a day or two for a buyer');hmGo()},hou_r(id){delete S.sal[id];hmSigns();save();sfx.tap();hmGo()},hou_n(id){S.sal[id]={d:S.day,n:0};save();sfx.tap();toastP('Maybe tomorrow somebody pays more');hmGo()},hou_y(id){const q=S.sal[id];if(q&&q.o)hmSell(id,q.o);hmGo()},
 hou_s(id){if(hmSure!==id){hmSure=id;sfx.tap();return hmGo()}hmSure=0;hmSell(id,hmPrice(id)*.6);hmGo()},hou_b(){if(!spend(HMP0))return;delete S.hso;hmSigns();save();sfx.deal();hmGo()},
 hou_w(id){const a=hmAt(id);if(a.no){sfx.no();return toastP(a.no)}close();setMark(a.x,a.z,'#b5552f');goal(hmName(id));sfx.good()}});
/* the papers in the house */
{const s0=estSheet;estSheet=function(e){if(!estOwn(e))return s0(e);const id=e.id,q=S.sal[id],live=id===hmMain(),n=hmMine().length;view=null;open(e.n,`<p>${e.ds}</p><p>${live?'You live here. The game starts here, and your cars are here.':'This house is empty. You live in the '+hmName(hmMain())+'.'}</p>`+(live?'':item('Live here','All your cars come here too.','l','Move in','class="y"'))+(n<2?'':q&&q.o?item('Somebody pays '+money(q.o),'You can say yes or no.','y','Yes','class="y"'):q?item('The sign stands outside','A buyer comes in a day or two.','r','Take it away'):item('Put a FOR SALE sign','A buyer comes in a day or two, and pays more.','f','Do it'))+(n<2?'':item('Sell this house today','You get '+money(e.p*.6)+'.','s','Sell')),{l(){close();hmUse(id,1);sfx.good()},y(){close();hmSell(id,q.o)},r(){delete S.sal[id];hmSigns();save();estSheet(e)},f(){S.sal[id]={d:S.day,n:0};hmSigns();save();sfx.good();estSheet(e)},s(){if(e.sure){e.sure=0;close();hmSell(id,e.p*.6)}else{e.sure=1;toast('Tap again to sell it',2);setTimeout(()=>e.sure=0,3500)}}})}}
/* a new house: you move in right away. A new car: it belongs to the house you live in */
let hmL=null,hmT=0;
XT.step.push(dt=>{if(NETM||esOff()||(hmT-=dt)>0)return;hmT=.6;if(SGN||P.busy)return;const L=(S.est||[]).slice();if(hmL){const n=L.find(i=>!hmL.includes(i));if(n&&n!==S.mh){hmL=L;hmUse(n,1);return}}hmL=L;const m=hmMain();for(const g of S.gar)if(!g.s){g.s=1;if(!g.at&&m!=='home')g.at=m}});
/* the game starts in your house, next to the bed */
function hmSpawn(){const old=S.mh===undefined&&S.est&&S.est.length,id=hmMain();if(esOff())return;if(old)hmUse(id);S.mh=id;hmL=(S.est||[]).slice();hmSigns();const e=id!=='home'&&estBy(id);if(e&&(e.isl||e.st==='lodge')){zoneIn(e.isl?ISL:SNO);flyFog()}
 const h=hsHomes().find(h=>h.id===id);if(!h)return;const u=USES.find(u=>u.t==='Go to sleep'&&h.R.some(r=>Math.abs(u.x-r.x)<r.w/2&&Math.abs(u.z-r.z)<r.d/2&&Math.abs((u.y||0)-(r.y0||0))<2)),r=h.R[0],q=u?{x:u.x,z:u.z,y:(u.y||0)+.19}:{x:r.x,z:r.z,y:(r.y0||0)+.19};
 for(let i=0;i<8&&pushOut(q,.32,q.y);i++);P.x=q.x;P.z=q.z;P.y=standY(q.x,q.z,q.y+.3);P.vy=0;P.v=0;const R=h.R.find(r=>Math.abs((r.y0||0)-(u&&u.y||0))<2)||r;P.h=yaw=Math.atan2(R.x-P.x,R.z-P.z);pitch=.12;camP.set(P.x-Math.sin(yaw)*1.5,P.y+1.8,P.z-Math.cos(yaw)*1.5);garageFill()}

/* ---------- your car waits for you ---------- */
/* nobody has to walk: the first car is a present */
function carGift(){if(S.gar.length||S.cg||S.oh&&S.oh.gift)return;S.cg=1;if(S.oh)S.oh.gift=1;const k=CARS.reduce((b,c,i)=>c.p>0&&!c.mk&&!c.heli&&!c.plane&&!c.tank&&!c.ride&&!c.nowh&&(b<0||c.p<CARS[b].p)?i:b,-1);if(k>=0){S.gar.push({k,col:'#2f6fb3',own:1});S.car=0;save()}}
/* when the game starts your car stands outside, next to the house you live in */
function carWait(){if(NETM||P.car)return;carGift();if(!S.gar.length)return;if(STR.on)return;
 const id=hmMain(),at=i=>S.gar[i]&&(S.gar[i].at||'home')===id;let i=S.car;if(!at(i))i=S.gar.findIndex((g,j)=>at(j));if(i<0)return;const e=id!=='home'&&estBy(id);if(e&&(e.tw||!e.built||e.isl||e.st==='lodge'))return;S.car=i;
 const c=e?bringCar(e.gx-e.GW/4,e.F-6,PI):bringCar(GAR.r.x,GAR.r.z-9.5,PI);if(c&&e){c.y=e.g;c.g.position.y=e.g}garageFill();if(e)estFill(e)}
/* a mission needs a car: yours comes to the street next to you. Without one of your own you get one for the mission */
function carCome(){const q=nearRoad(P);let c=null;if(S.gar[S.car]&&!CARS[S.gar[S.car].k].heli&&!CARS[S.gar[S.car].k].plane){for(let i=cars.length;i--;)if(cars[i]!==P.car&&!cars[i].mine&&dist(cars[i],q)<6)delCar(cars[i]);c=bringCar(q.x,q.z,q.h);garageFill()}else{c=newCar(1,'#2f6fb3',q.x,q.z,q.h);c.mine=true;c.keep=1}if(c)toast('Your car is here',2);return c}
