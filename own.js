/* ================= cars that are really yours =================
   S.gar: your cars and bikes. A car is yours when you bought it, when it is written on your name in the car shop (that costs money),
   or when you park it in the garage of a house that has one. The first house has no garage: your cars stand on the parking places next to it.
   Everything in S.gar waits for you when you come back. st: 1 = it was stolen once, so it is worth less */
XT.init.push(()=>{for(const g of S.gar)if(g&&!g.own){g.own=1;if(g.col&&CARS[g.k]&&CARS[g.k].p>0)g.st=1}});
/* nobody needs a list: they stand there. You get in and drive, and the big door opens by itself */
garageSheet=function(){};estGarage=function(){};
const HOMEN=8,ownN=id=>S.gar.filter(g=>(g.at||'home')===id).length;
/* the first house: two more cars fit on the path beside it */
{const g0=garageFill;garageFill=function(){if(STR.on)return g0();for(let i=cars.length;i--;)if(cars[i].gar&&!cars[i].eh&&cars[i]!==P.car)delCar(cars[i]);if(!GAR.r||S.hso||esOff()&&!HPARK.length)return;const out=cars.filter(c=>c.gi!==undefined).map(c=>c.gi),L=S.gar.map((g,i)=>i).filter(i=>!out.includes(i)&&!S.gar[i].at&&!CARS[S.gar[i].k].heli&&!CARS[S.gar[i].k].plane).slice(0,HPARK.length);
 L.forEach((i,n)=>{const g=S.gar[i],p=HPARK[n],c=newCar(g.k,g.col||null,p.x,p.z,PI);c.y=groundY(p.x,p.z);c.g.position.y=c.y;c.mine=true;c.gi=i;c.gar=true;carLoad(c,g)});for(const e of ESTS)if(e===EST_P)estFill(e)}}
/* parking: in the garage of a house it becomes yours for free. At the first house only cars that are yours already stay */
{const p0=parked;parked=function(c){const n=S.gar.length;if(c.spec.tank||c.unit||c.k===12)return;p0(c);const g=S.gar[c.gi];if(!g)return;if(S.gar.length>n){g.own=1;if(!c.bt0)g.st=1;toast(T_(CARS[c.k].n)+': '+T_('This is your car now'),2.6);save()}
 if(!STR.on&&g.at&&!S.hso&&HPARK.some(p=>hyp(p.x-c.x,p.z-c.z)<2.6)&&ownN('home')<HOMEN){delete g.at;save()}}}
/* ---------- what it costs ---------- */
const carVal=c=>c.spec.p||0,regP=c=>Math.max(300,Math.round(carVal(c)*.45/50)*50),
 /* bought cars bring half of the price, stolen ones much less. A broken car is worth less */
 sellP=c=>{const g=garOf(c),st=!g||g.st,x=['eg','ni','ty','ex','wg'].reduce((a,k)=>a+(c[k]||0)*(st?40:220),0);return Math.max(50,Math.round((carVal(c)*(st?.14:.5)+x)*(1-.55*fxBad(c))/10)*10)},
 ownWhy=c=>{const g=garOf(c);if(g&&(g.k===K_GHOST||g.nos))return'A car like this is never for sale';if(c.unit||c.patrol||c.cp||c.k===12||c.spec.tank)return'This is a police car. Get it out of here!';if(!g&&(c.mine||c.keep||carVal(c)<=0))return'This car belongs to somebody who needs it back';return''};
const ownHot=()=>S.hot&&S.hot.d===S.day&&S.hot.n>=2;
function ownReg(c){S.gar.push({k:c.k,col:c.col||c.spec.c,own:1,st:1,s:1,...(hmMain()!=='home'&&!STR.on?{at:hmMain()}:{})});c.gi=S.gar.length-1;c.mine=true;S.car=c.gi;myCar=c;carKeep(c);S.regN=(S.regN||0)+1;save()}
function ownDel(i){S.gar.splice(i,1);for(const c of cars)if(c.gi>i)c.gi--;S.car=S.gar.length?clamp(S.car-(S.car>i?1:0),0,S.gar.length-1):-1}
/* sold: the screen goes dark, you stand outside, the car stays */
function ownSell(c){const v=sellP(c),g=garOf(c),i=c.gi;if(!g||g.st)S.hot={d:S.day,n:(S.hot&&S.hot.d===S.day?S.hot.n:0)+1};FXS.st='sold';FXS.on=0;P.busy=true;sfx.deal();showClose();sheet=null;$('app').classList.remove('sh');engine(false);layout();const f=$('fade');f.textContent='';f.style.opacity=1;
 setTimeout(()=>{leaveCar(1);if(i!==undefined)ownDel(i);delCar(c);if(myCar===c)myCar=null;const x=FIXR.x+2.4,z=FIXR.r.z+FIXR.r.d/2+3.4;P.x=x;P.z=z;P.y=standY(x,z,1);P.h=yaw=0;P.v=0;P.hum.g.position.set(x,P.y,z);garageFill();lookBack()},430);
 setTimeout(()=>{f.style.opacity=0;FXS.st='';FXS.cd=2.5;FXS.c=null;P.busy=false;view=null;layout();earn(v,'for the car');save()},1080)}
/* ---------- the first page of the car shop ---------- */
{const d0=fxDraw;fxDraw=function(){const c=FXS.c;if(!c||!cars.includes(c)||fxPg==='cat'||FXS.fixT)return d0();fxLook(c,'home');
 const bad=fxBad(c),broken=bad>.02,g=garOf(c),bike=!!c.spec.mk,why=ownWhy(c),no=t=>()=>{sfx.no();toast(t,1.8)},pg=p=>()=>{fxPg=p;sfx.open();fxDraw()},eg=c.eg||0,
  B={title:FXNAME,out:1,shop:1,onClose(){engine(false);FXS.on=0;fxPut(c,FXS.own);showClose();if(FXS.st==='menu')fxOut()},left:[['Car',(1-bad)*100],['Speed',Math.round(c.spec.top*(1+eg*.09)*4.2)+' km/h'],['Pickup',clamp(c.spec.acc*(1+eg*.17)/45*100,4,100)],['Grip',40+(c.ty||0)*30]]};
 if(fxPg==='sell'){const v=sellP(c);return showcase({...B,name:T_('Sell')+': '+T_(c.spec.n),text:T_('Are you sure?')+' '+T_('You get')+' '+money(v)+'.',back:pg('home'),big:[['Yes, sell it',money(v),'sel',()=>ownSell(c)],['No','','no',pg('home')]]},1)}
 if(fxPg==='reg'){const v=regP(c);return showcase({...B,name:T_(c.spec.n),text:bike?'In your name: this bike is yours. It waits for you every time you play.':'In your name: this car is yours. It waits for you every time you play.',back:pg('home'),big:[['Yes, make it mine',money(v),'doc',()=>{if(!spend(v))return;ownReg(c);sfx.deal();fxPg='home';fxDraw();toast('This is your car now',2.4);const p=fxMan();if(p&&p.hum)p.hum.talk=1}],['No','','no',pg('home')]]},1)}
 const L=[['Repair',broken?money(fxFix(c)):'Like new','fix',broken?()=>fxRepair(c):no('Nothing is broken'),broken?'y':'off'],['Customize','','cus',broken?no('Repair it first'):()=>{fxPg='cat';sfx.open();fxDraw()},broken?'off':'y']];
 if(!why&&!g)L.push(['Make it mine',money(regP(c)),'doc',S.gar.length>=GMAX()?no('You have too many cars. Sell one first'):pg('reg'),'r']);
 L.push(['Sell',why?'Not for sale':money(sellP(c)),'sel',why?no(why):(!g||g.st)&&ownHot()?no('Nobody buys another stolen car today'):pg('sell'),why?'off':'r'],['Drive out','','out',close,'r']);
 return showcase({...B,name:c.spec.n,text:broken?'It is broken. Repair it first, then you can change it.':g?(g.k===K_GHOST||g.nos?'Yours forever.':bike?'This is your bike.':'This is your car.'):why?'':bike?'This bike is not in your name.':'This car is not in your name.',big:L},1)}}
/* ---------- a good car gets stolen: the police look for it at once ---------- */
const OWNA={c:null,t:0,n:0};
{const t0=takeOver;takeOver=function(c){const hot=!c.mine&&c.gi===undefined&&!c.show&&!c.net&&!c.foe&&!c.unit&&!c.patrol&&!c.spec.tank&&!c.spec.heli&&!c.spec.plane&&(c.spec.p||0)>=14000&&!NETM&&!job&&!DUTY&&!STQ&&!RACE&&!MK&&!(S.ap.on&&S.ap.nw);t0(c);if(hot&&!c.al){c.al=1;Object.assign(OWNA,{c,t:0,n:0})}}}
XT.step.push(dt=>{const A=OWNA,c=A.c;if(!c)return;if(!cars.includes(c)||NETM){A.c=null;return}A.t+=dt;if(Math.floor(A.t/.55)>A.n&&A.t<6){A.n=Math.floor(A.t/.55);if(near3(c,40)>.03){tone(A.n%2?880:690,A.n%2?870:700,.3,'square',.045*near3(c,40))}c.bl=A.n%2}if(A.t>2.2&&!A.d&&P.car===c){A.d=1;doCrime('car');toast('Expensive car, loud alarm. The police are coming!',2.8)}if(A.t>6){A.c=null;A.d=0}});

/* repair, customize, sell, make it mine: only inside the car shop, never at home */
{const m0=fxMenu;fxMenu=function(c){if(!FIXR.r||!FIXR.r.inside(c,-1)){FXS.st='';FXS.c=null;P.busy=false;return}m0(c)}}
