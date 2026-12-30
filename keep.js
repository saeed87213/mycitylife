/* ================= Your game is saved =================
   Everything you have is written down while you play: in this phone, and a second copy in your account (private, only for you).
   It also remembers where you stood and where you left your car, so you go on from there. */
const SVK={ref:null,read:null,ok:false,behind:false,ready:false,off:false,dirty:false,busy:false,up:0,last:''};
const svkWait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
const svkRead=(async()=>{try{const C=window.claude;if(!C||!C.use)return;const[db,user]=await Promise.all([C.use('db'),C.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const ref=db.doc('data/users/'+id+'/game'),s=await ref.get();
 if(!s.exists&&s.metadata&&s.metadata.fromCache)return;SVK.ref=ref;SVK.read={d:s.exists?s.data():null}}catch(e){}})();
function svkGood(d){try{const q=JSON.parse(d.s);return q&&typeof q.cash==='number'&&isFinite(q.cash)&&q.wear?q:null}catch(e){return null}}
/* the copy in your account is used when it is newer than the one in this phone */
async function svkTake(){await svkWait(svkRead,6000);if(NETM)return;const R=SVK.read;if(!R){/* no answer yet: look again later, and do not write over a copy nobody has seen */const was=S.t||0,fresh=FRESH;svkRead.then(()=>{const q=SVK.read;if(!q)return;if(q.d&&svkGood(q.d)&&(fresh||q.d.t>was))SVK.behind=true;else SVK.ok=true});return}
 const q=R.d&&svkGood(R.d);if(q&&(FRESH||R.d.t>(S.t||0))){Object.assign(S,q);S.t=R.d.t;FRESH=false}SVK.ok=true}
/* where you are, and where your car is */
function svkPlace(){if(!SVK.ready||NETM||STR.on||esOff()||P.busy||P.down||P.match||P.fly||P.watch||P.ko||gym||FL.on)return;const c=P.car,r=v=>Math.round(v*10)/10,air=o=>o.spec.heli||o.spec.plane;
 if(c&&air(c))return;if(!(P.y>-1&&P.y<60)||!isFinite(P.x+P.z))return;
 const o=c||P;S.at={x:r(o.x),z:r(o.z),y:r(o.y||0),h:r(o.h||0),in:c&&c.gi!==undefined?c.gi:-1};
 const m=c&&c.gi!==undefined?c:myCar;
 if(m&&cars.includes(m)&&m.gi!==undefined&&S.gar[m.gi]&&!m.gar&&!air(m))S.lc={i:m.gi,x:r(m.x),z:r(m.z),y:r(m.y||0),h:r(m.h)};else delete S.lc}
/* put back after loading */
function svkBack(){const a=S.at;if(!a||NETM||STR.on||esOff()||!(Math.abs(a.x)<4e3&&Math.abs(a.z)<4e3&&a.y>-1&&a.y<60))return;
 const z=zoneOf(a.x,a.z);if(a.x<-700&&!z)return;if(z){zoneIn(z);flyFog()}
 P.x=a.x;P.z=a.z;P.h=yaw=a.h||0;pushOut(P,.4,Math.max(0,a.y));P.y=standY(P.x,P.z,a.y+.6);if(!isFinite(P.y))P.y=0;P.v=P.vy=0;
 const l=S.lc,g=l&&S.gar[l.i];let c=null;
 if(g&&isFinite(l.x+l.z)){const was=S.car;S.car=l.i;c=bringCar(l.x,l.z,l.h);if(c){c.y=l.y;c.g.position.y=l.y}if(a.in!==l.i&&S.gar[was])S.car=was;garageFill()}
 if(c&&a.in===l.i){takeOver(c);P.car=c;P.v=0;putCar(c,c.seat.x,c.seat.y-.93*P.hum.s,c.seat.z,0);inDone(c);P.x=c.x;P.z=c.z;P.y=c.y;P.h=yaw=c.h}
 else if(c&&hyp(P.x-c.x,P.z-c.z)<1.6){P.x=c.x+Math.cos(c.h)*2.2;P.z=c.z-Math.sin(c.h)*2.2;pushOut(P,.4,Math.max(0,c.y));P.y=standY(P.x,P.z,c.y+.6)}
 camP.set(P.x-Math.sin(yaw)*3,P.y+2.6,P.z-Math.cos(yaw)*3)}
/* write it down when something changed */
function svkSend(now){if(SVK.off||!SVK.dirty||!SVK.ok||SVK.behind||SVK.busy||!SVK.ref||NETM)return;if(!now&&Date.now()-SVK.up<15e3)return;SVK.busy=true;SVK.dirty=false;SVK.up=Date.now();
 SVK.ref.set({t:S.t||Date.now(),s:JSON.stringify(S)}).then(()=>{SVK.busy=false},()=>{SVK.busy=false;SVK.dirty=true})}
const svkText=()=>{const t=S.t;delete S.t;const j=JSON.stringify(S);if(t!==undefined)S.t=t;return j};
function svkKeep(now){if(SVK.off||!SVK.ready||NETM)return;try{svkPlace();const j=svkText();if(j!==SVK.last){SVK.last=j;if(!SVK.behind)S.t=Date.now();SVK.dirty=true;save()}svkSend(now)}catch(e){oops(e,'keep')}}
setInterval(()=>{if(!document.hidden)svkKeep(false)},2000);
addEventListener('pagehide',()=>svkKeep(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)svkKeep(true)});
/* the button in the phone */
function svkNow(){if(NETM){save();return toast('Game saved',1.6)}SVK.up=0;SVK.dirty=true;svkKeep(true);save();toast(saveBad&&!(SVK.ok&&!SVK.behind)?'Your progress cannot be saved here':SVK.ok&&!SVK.behind?'Game saved, in your phone and your account':'Game saved in this phone',2.2)}
/* starting over takes the account copy away too */
async function svkErase(){SVK.off=true;window.KEEPOFF=1;if(SVK.ref)try{await svkWait(SVK.ref.delete(),4000)}catch(e){}}
{const s0=startMenu;startMenu=async function(){const b0=bootCity;bootCity=async function(p){try{await svkTake()}catch(e){oops(e,'keep')}await b0(p);try{if(!FRESH)svkBack()}catch(e){oops(e,'keep')}SVK.ready=true;if(!NETM)SVK.last=svkText()};await s0()}}
