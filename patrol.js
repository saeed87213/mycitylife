/* The work of a police officer. Handcuffs, the way to the car, the ride to the station and the cell. And a little boy who should not go with a stranger.
   CP: what happens right now. CP.men: who you have caught, they walk with you and sit in your car */
const CPL=ln_(["c|You are under arrest. Hands behind your back.","m|Police! Let the boy go!","c|Get in the car. Watch your head.","h|Thank you. I'm just doing my job.","c|Where did you see him the last time?","c|Stay calm. I will find him."]),
 CPP=ln_(["h|Good job! One less on the street.","h|That was fast. You have to teach me how you do that.","h|The coffee is on me today. Great work!","t|Another one? We need a bigger cell!"]),
 CPR=ln_(["","h|You're an officer now. A real one. Here, this is your own pistol. Don't drop it.","h|Sergeant! I like how that sounds. A new car waits outside for you. It's fast. Very fast.","t|Captain! That's my title too. Should I be worried? You get the fastest car we have.","h|Chief of police. So I work for you now. Please don't make me wash the cars."]),
 CPG=[null,'owl','zip','longday','boss'];
let CPF=null,CELL=null;
/* the door of the first cell. It slides to the side */
function cellDoor(r){const m=new Merge(),c='#5a636a';for(let i=7;i<11;i++)m.add(CYL,c,(i-8.5)*.29,1.5,0,.026,2.86,.026);for(const y of[.12,.8,1.6,2.88])m.add(BOX,c,0,y,0,1.24,.08,.06);for(const e of[-1,1])m.add(BOX,c,e*.6,1.5,0,.05,2.84,.06);m.add(BOX,'#3a4248',.5,1.12,.05,.16,.26,.07);m.add(CYL,'#c9a227',.5,1.12,.09,.022,.02,.022,PI/2);const g=m.mesh(VC,true);g.position.set(r.X(-14.8+.3+8.5*.29),r.yb,r.Z(-4.72));g.rotation.y=r.R?r.R(0):0;scene.add(g);INSIDE.push({m:g,x:r.x,z:r.z,far:40});CELL={g,r,o:0,x:-14.8+.3+8.5*.29}}
const cellPut=o=>{CELL.o=o;CELL.g.position.x=CELL.r.X(CELL.x-o*1.16);CELL.g.position.z=CELL.r.Z(-4.72+(o>0?.07:0))};
/* two rings and a little chain */
let CUFG=null;function cuffs(){if(!CUFG){const m=new Merge();for(const e of[-1,1]){m.add(TOR,'#c9d1d6',e*.052,0,0,.036,.036,.05);m.add(BOX,'#aab3b9',e*.052,-.036,0,.022,.018,.014)}for(let i=0;i<3;i++)m.add(TOR,'#9aa4aa',(i-1)*.013,0,0,.008,.006,.02,i%2?PI/2:0);CUFG=m.geo()}return new T.Mesh(CUFG,VCS)}
/* hands on the back */
function cuffArms(p,w=1){const h=p.hum;h.g.updateMatrixWorld(true);const a=torWorld(h,-.055,-.30,-.185,new T.Vector3()),b=torWorld(h,.055,-.30,-.185,new T.Vector3());handAt(h,1,a.x,a.y,a.z,w);handAt(h,0,b.x,b.y,b.z,w)}
/* ---------- people who go with you, on foot and in the car ---------- */
function cpSeat(p,c){const s=carPlace(c,p.seat_??1)||carPlace(c,0),h=p.hum;if(h.g.parent!==c.g){c.g.add(h.g);p.car=c;cabFor(h,c);sfx.door()}p.x=c.x;p.z=c.z;p.y=c.y;p.inCar=1;h.g.visible=!!s&&!c.spec.ride;if(s){h.g.position.set(s.x,c.seat.y-.93*h.s+s.y,s.z);h.g.rotation.set(0,0,0);setLod(h,1);pose(h,'drive',.016,{st:0,sp:.1});if(!p.cuf)for(const i of[0,1]){h.arm[i].a.rotation.set(-.55,0,i?.12:-.12);h.arm[i].f.rotation.set(-.95,0,0)}else for(const i of[0,1]){h.arm[i].a.rotation.set(.42,0,i?.1:-.1);h.arm[i].f.rotation.set(-.5,0,0)}}}
function cpOut(p){const o=p.car,l=rgt(o.h),e=(p.seat_??1)===1?1:-1;p.car=null;scene.add(p.hum.g);p.hum.cab=null;p.hum.b.position.set(0,.93,0);p.x=o.x+l.x*(o.spec.w/2+.8)*e;p.z=o.z+l.z*(o.spec.w/2+.8)*e;pushOut(p,.35);p.y=standY(p.x,p.z,o.y+.5);p.inCar=0;p.hum.g.visible=true}
/* the walk of somebody who belongs to you now */
function cpWith(p,dt){const c=P.car,D=dist(p,P);if(c&&!c.spec.plane&&(p.car===c||D<13&&Math.abs(c.v)<4||D>30)){cpSeat(p,c);return}if(p.car)cpOut(p);p.fast=p.cuf?clamp(P.v+.5,2.2,5.6):clamp(P.v+.4,2.4,5.6);let v=0;const s=p.cuf?1:-1,f=fwd(P.h),r=rgt(P.h),T_={x:P.x-f.x*1.0+r.x*s*.75,z:P.z-f.z*1.0+r.z*s*.75},d=hyp(T_.x-p.x,T_.z-p.z);
 if(D>28){p.x=P.x-f.x*3;p.z=P.z-f.z*3;pushOut(p,.3)}else if(d>.45){v=Math.min(p.fast,(d-.3)*2.4);p.h=turnTo(p.h,Math.atan2(T_.x-p.x,T_.z-p.z),dt*8);p.x+=Math.sin(p.h)*v*dt;p.z+=Math.cos(p.h)*v*dt;pushOut(p,.28,p.y)}else p.h=turnTo(p.h,P.h,dt*5);
 p.v=v;const g=footY(p);p.y+=(g-p.y)*Math.min(1,dt*12);pose(p.hum,v>.15?'walk':'idle',dt,{sp:v});p.hum.g.position.set(p.x,p.y,p.z);p.hum.g.rotation.y=p.h;if(p.cuf)cuffArms(p)}
/* ---------- a case with a bad man ---------- */
const KSP=[{n:'the Skate Shop',x:127,z:14.5,i:0},{n:'the gym',x:67,z:14.5,i:2},{n:'the bank',x:9,z:-40,i:3},{n:'the clothes shop',x:-67,z:46.5,i:4},{n:'the Car Center',x:189,z:15,i:5}];let kspN=-1;
function cpGo(c){const d=DUTY;c.car=d.car&&cars.includes(d.car)&&!d.car.burnt?d.car:(d.car=jbCar('cop'));c.car.mine=true;if(c.k==='thief'){const q=duSpot(60,125),b=c.b=duMan('d4',q.x,q.z,{spd:1.5}),g=new Merge();g.add(SOFT,'#8a2f3a',0,.1,-.2,.34,.3,.16);g.add(TOR,'#5a1f28',0,.3,-.2,.1,.12,.12);b.bag=g.mesh(VC);b.hum.tor.add(b.bag);b.k=0;b.q=q;b.mv=thiefMove;return}
 /* the boy: you ask her, she tells you where */kspN=(kspN+1+Math.floor(rnd(4)))%5;const s=c.sp=KSP[kspN];c.ask=1;say(P,CPL[4],2.2,true)}
/* the strange man pulls the boy to his van */
function cpKidnap(c){const s=c.sp,q=nearRoad(s),n=hyp(q.x-s.x,q.z-s.z)||1,dx=(q.x-s.x)/n,dz=(q.z-s.z)/n;c.van=newCar(CARS.findIndex(k=>k.n==='Bread Box'),'#17191c',q.x,q.z,q.h);c.van.keep=1;c.vp={x:q.x-dx*2.3,z:q.z-dz*2.3};const m=c.b=duMan('dk',s.x,s.z,{spd:.5}),k=c.m=duMan('d5',s.x-dx*.75,s.z-dz*.75,{spd:.5});k.seat_=0;m.q=duSpot(1,300);m.k=0;c.pull=1;const dir=Math.atan2(dx,dz);
 m.mv=(p,dt)=>{const D=hyp(c.vp.x-p.x,c.vp.z-p.z),near=dist(p,P)<55,v=D>.6&&near?(Math.sin(c.t*2.1)>-.3?.62:.12):0;p.h=turnTo(p.h,dir,dt*5);p.x+=Math.sin(dir)*v*dt;p.z+=Math.cos(dir)*v*dt;return v};
 k.mv=(p,dt)=>{const v=m.v||0;p.x=m.x-dx*.74+dz*.18;p.z=m.z-dz*.74-dx*.18;p.h=turnTo(p.h,dir,dt*5);return v};
 /* he holds the boy by the hand, and the boy leans back */const hold=()=>{m.hum.g.updateMatrixWorld(true);k.hum.g.updateMatrixWorld(true);const x=mix(m.x,k.x,.52),z=mix(m.z,k.z,.52),y=m.y+.80;handAt(m.hum,0,x,y,z);handAt(k.hum,1,x,y,z)};k.fix=()=>{k.hum.b.rotation.x=-.26+Math.sin(c.t*5)*.04;k.hum.g.position.set(k.x,k.y,k.z);k.hum.g.rotation.y=k.h;hold()}}
function cpFree(c){const m=c.b,k=c.m;c.pull=0;k.fix=0;k.hum.b.rotation.x=0;k.mv=null;k.anim=cpWith;say(P,CPL[1],2.2,true);m.mv=thiefMove;m.run=1;m.a=Math.atan2(m.x-P.x,m.z-P.z);setTimeout(()=>{if(c.b===m&&DUTY)duSay(m,1,2.4)},1500);setTimeout(()=>{if(c.m===k&&DUTY)duSay(k,2,3)},4200);c.st=3;c.t=0}
/* what you can do */
function cpCtx(c){const b=c.b;if(b&&!b.cuf&&!c.pull&&b.act!=='dead'&&dist(b,P)<2.4&&!CPF&&(c.k==='thief'||c.st===3))return{t:'Arrest',f(){cpArrest(c)}};return null}
/* the light and the text on top */
function cpGoal(c){const s=dStation(),dz=s.z+(s.f||1)*2.6,go=(t,x,z,col,close)=>{goal(t);setMark(x,z,col);if(close)mark.close=1;else mark.way=1},far=q=>hyp(q.x-P.x,q.z-P.z),K=c.car;const need=t=>!P.car&&t&&far(t)>42&&K&&!K.burnt&&cars.includes(K)&&far(K)<60;
 if(c.st<3&&c.k==='kid'){const s0=c.sp;if(need(s0))return go('Get into your police car',K.x,K.z,'#5ad0ff',1);if(!c.b||c.pull&&far(c.b)>26)return go('Drive to '+s0.n+'. Look for a boy with a yellow shirt',s0.x,s0.z,'#5ad0ff');return go('That man takes the boy! Go to them',c.b.x,c.b.z,'#ff5a4a',1)}
 if(c.b&&!c.b.cuf){if(need(c.b)&&!c.b.run)return go('Get into your police car',K.x,K.z,'#5ad0ff',1);return go(far(c.b)<14&&!P.car?'Run close to him and tap Arrest':'Follow the red light. Catch the man'+(c.k==='thief'?' with the bag':''),c.b.x,c.b.z,'#ff5a4a')}
 const D=hyp(P.x-s.x,P.z-dz);if(!P.car&&D>34&&K&&cars.includes(K)&&!K.burnt)return go(c.b?'Take him to your police car':'Go to your police car. The boy comes with you',K.x,K.z,'#5ad0ff',1);
 if(!c.home2)return go(P.car?'Drive back to the station':c.k==='kid'?'Bring the boy to his mother':'Give the bag back',c.home[0],c.home[1],'#5ad0ff');go(P.car?'Stop at the station and get off':'Take him inside, to the cell',s.x,dz,'#5ad0ff')}
/* the car is far away after a long run: a colleague brings it */
function cpBring(c){const K=c.car;if(P.car||c.br)return;const D=K&&cars.includes(K)&&!K.burnt?dist(K,P):1e3;if(D<48)return;c.br=1;const q=nearRoad(P);if(K&&cars.includes(K)&&!K.burnt&&K!==P.car){K.x=q.x;K.z=q.z;K.h=q.h;K.v=0;K.y=standY(q.x,q.z,1)}else{c.car=DUTY.car=newCar(copCarK(),null,q.x,q.z,q.h);c.car.mine=true;c.car.keep=1}toast('Your partner brought your car',2.2)}
function cpStep(c,dt,done){const d=DUTY;if(CPF)return;
 if(c.ask){if(c.ask===1&&c.t>2){c.ask=2;c.t2=c.t+(say(c.a,DUTL.d1[c.sp.i],5,true)||4)}else if(c.ask===2&&c.t>c.t2){c.ask=3;c.t2=c.t+(say(c.a,DUTL.d1[6],4,true)||4)}else if(c.ask===3&&c.t>c.t2){c.ask=0;say(P,CPL[5],2,true)}}
 if(c.k==='kid'&&!c.b&&hyp(P.x-c.sp.x,P.z-c.sp.z)<75)cpKidnap(c);
 if(c.pull){const D=dist(c.b,P);if(D<34&&(c.lt=(c.lt||0)-dt)<0){c.lt=5.5;c.ln=(c.ln||0)+1;c.ln%2?duSay(c.b,0,3):duSay(c.m,0,2.6)}if(D<(P.car?8:7.5)&&(!P.car||Math.abs(P.car.v)<9))cpFree(c)}
 if(c.b&&!c.b.cuf&&!c.pull&&c.k==='kid'&&dist(c.b,P)>120){toast('He is gone. But the boy is safe!',2.6);duDrop(c.b);c.b=null}
 if(frameN%12===0)cpGoal(c);
 if((c.b?c.b.cuf:c.k==='kid'&&c.st===3)&&!c.home2&&!P.car&&dist(P,c.a)<4.4){/* the bag or the boy is back */c.home2=1;if(c.k==='kid'){const k=c.m;k.anim=duMove;k.mv=null;k.look=c.a;c.a.look=k;duGo(k,[[c.a.x+(P.x>c.a.x?.7:-.7),c.a.z+.3]],()=>{k.look=c.a});duSay(k,1,2.6);setTimeout(()=>{if(DUTY===d&&d.c===c){duSay(c.a,1,4);c.a.ps='cheer';setTimeout(()=>{c.a.ps='idle'},2400)}},2700)}else{duSay(c.a,1,4);c.a.ps='cheer';setTimeout(()=>{c.a.ps='idle'},2400)}if(!c.b){c.st=2;done(c.a,90);return}}
 const s=dStation();if(c.home2&&c.b&&c.b.cuf&&!P.car&&!P.busy&&!says.some(q=>q.o===c.a||q.o===c.m)&&hyp(P.x-s.x,P.z-s.z-(s.f||1)*2)<3.6)cpCell(c)}
function cpEnd(){if(CPF)cpStop();const c=DUTY&&DUTY.c;if(c&&c.van){c.van.keep=0;c.van=null}if(CPX){if(peds.includes(CPX))dropPed2(CPX);CPX=null}}
/* he gets hurt, but nobody dies because of a small bump. And no police comes for a colleague at work */
{const h0=hurtPed;hurtPed=function(p,d,from,o={}){if(p.duty&&DUTY){p.hp=p.hp??100;if(o.run||p.who==='d5'||p.who==='d1')d=Math.min(d,Math.max(0,p.hp-20));if(p.who==='d5'&&o.mine&&!voxBusy())duSay(p,3,2)}return h0(p,d,from,o)};
 const c0=crime,soft={hurt:1,run:1,ram:1,car:1,shot:1,runcop:1,copcar:1};crime=function(k,p){if(DUTY&&DUTY.k==='cop'&&soft[k])return;return c0(k,p)}}
/* ---------- films ---------- */
function cpFilm(k,o){CPF={k,t:0,...o};P.busy=true;P.v=0;P.cr=0;P.skate=false;setBoard();if(P.gun)equip(null);mark=null;view={bed:{cam:new T.Vector3(),at:new T.Vector3(),k:4,cut:1},any:1,fov:46};$('app').classList.add('cupw','film');if(k==='cuff')for(const p of peds)if(!p.duty&&p!==o.b&&p.st!=='fixed'&&!p.act&&!p.inCar&&!p.keep&&dist(p,o.b)<4.5){const a=Math.atan2(p.x-o.b.x,p.z-o.b.z);p.x=o.b.x+Math.sin(a)*5;p.z=o.b.z+Math.cos(a)*5;pushOut(p,.3)}layout()}
function cpStop(){const o=CPF;if(!o)return;CPF=null;if(o.skip)subHush();P.busy=false;view=null;P.hum.nog=0;$('app').classList.remove('cupw','film');delete P.hk;redress();for(const m of[o.M])if(m&&m.parent)m.parent.remove(m);if(o.of)dropPed2(o.of);layout()}
function cpShot(n,c,a,f){const V=view&&view.bed;if(!V)return;V.cam.set(...c);V.at.set(...a);view.fov=f;if(CPF.sh!==n){V.cut=1;CPF.sh=n}}
const cpK=(a,b)=>sgK(CPF.t,a,b);
/* handcuffs: he turns round, you stand behind him, click, click */
function cpArrest(c){const b=c.b;b.run=0;b.way=[];b.mv=null;const h=Math.atan2(b.x-P.x,b.z-P.z);P.hk='cash';handSoon2('cash');redress();cpFilm('cuff',{c,b,h,x0:P.x,z0:P.z,bh:b.h,M:cuffs()});const o=CPF;o.M.visible=false;b.anim=()=>{};say(P,CPL[0],2.4,true)}
function cpCuffStep(o,dt){const t=o.t,b=o.b,h=P.hum,H=b.hum,f=fwd(o.h),r=rgt(o.h),w=cpK(0,.7),x=b.x-f.x*.60,z=b.z-f.z*.60;P.x=mix(o.x0,x,w);P.z=mix(o.z0,z,w);P.y=footY({x:P.x,z:P.z,y:(P.y||0)+.3});P.h=yaw=turnTo(P.h,o.h,dt*9);const mv=w<1?hyp(x-o.x0,z-o.z0)/.7:0;h.nog=1;pose(h,mv>.3?'walk':'idle',dt,{sp:mv});h.g.position.set(P.x,P.y,P.z);h.g.rotation.y=P.h;h.g.visible=true;h.g.updateMatrixWorld(true);
 /* hands up first, then on the back */H.nog=1;b.h=turnTo(b.h,o.h,dt*7);b.v=0;const down=cpK(1.15,1.75);pose(H,down<.5?'hands':'idle',dt);H.g.position.set(b.x,b.y,b.z);H.g.rotation.y=b.h;H.g.updateMatrixWorld(true);if(down>0)cuffArms(b,down);
 const back=torWorld(H,0,-.30,-.21,new T.Vector3()),rch=cpK(1.5,2.05)*(1-cpK(3.15,3.5));h.tor.rotation.x+=.16*rch;h.g.updateMatrixWorld(true);if(rch>0){for(const[i,e]of[[0,-1],[1,1]])handAt(h,i,back.x+r.x*e*.085-f.x*.05,back.y+.02,back.z+r.z*e*.085-f.z*.05,rch);h.head.rotation.x+=.3*rch}
 const M=o.M;M.visible=t>1.5;if(M.visible){if(M.parent!==scene)scene.add(M);M.position.copy(back);M.rotation.set(.3,o.h,0)}if(t>2.25&&!o.a){o.a=1;play('latch',.7,1.5)}if(t>2.7&&!o.b2){o.b2=1;play('latch',.7,1.7)}if(t>2.9&&!o.c2){o.c2=1;duSay(b,b.who==='dk'?2:1,3.4);if(b.bag){H.tor.remove(b.bag);b.bag=null}}
 if(t<1.35)cpShot(0,[b.x+r.x*2.3+f.x*1.3,P.y+1.62,b.z+r.z*2.3+f.z*1.3],[b.x-f.x*.25,P.y+1.2,b.z-f.z*.25],46);else if(t<2.95)cpShot(1,[b.x-r.x*1.5-f.x*.05,P.y+1.45,b.z-r.z*1.5-f.z*.05],[b.x-f.x*.27,P.y+1.05,b.z-f.z*.27],40);else cpShot(2,[b.x-r.x*1.5+f.x*1.9,P.y+1.6,b.z-r.z*1.5+f.z*1.9],[b.x-f.x*.2,P.y+1.26,b.z-f.z*.2],42);
 if(t>5.3||o.skip&&t>.2){b.cuf=1;H.nog=0;if(b.bag){H.tor.remove(b.bag);b.bag=null}b.anim=cpWith;b.seat_=1;/* the rings stay on his hands */const m=o.M;o.M=null;H.tor.add(m);m.visible=true;m.position.set(0,-.30,-.21);m.rotation.set(.3,0,0);b.cm=m;const c=o.c;cpStop();cpBring(c);say(P,CPL[2],2.2,true);toast('You got him!',1.6);cpGoal(c)}}
/* the cell. Who was in there before is gone */
let CPX=null;function cpCell(c){const r=CELL.r,b=c.b;P.busy=true;fadeDo(()=>{if(CPX&&peds.includes(CPX))dropPed2(CPX);CPX=null;b.anim=()=>{};if(b.car)cpOut(b);const n=(S.duty||{}).cop||0,up=RANKAT.includes(n+1)&&n>0?rankOf('cop')+1:0,L=up?{...plain(castLook(700+4*31,0)),fem:0,...JBOSS.cop.W0}:{...copLook(5,'cop')};const of=newPed(L,r.X(-8.9),r.Z(-3.2));Object.assign(of,{st:'fixed',keep:1,mute:1,safe:1,who:up?'jb4':'jb8',boss:1,anim(){},y:r.yb+.185,h:r.R(-PI/2)});cpFilm('cell',{c,b,r,of,up,Y:footY({x:r.X(-11),z:r.Z(-3.4),y:r.yb+.4}),n});cellPut(1)},'')}
JBOSS.cop.W0={...UNI,vest:0,hat:'police',hair:'#8b8780',beard:1,fat:26,mus:46};
function cpCellStep(o,dt){const t=o.t,r=o.r,b=o.b,H=b.hum,h=P.hum,Y=o.Y,pt=(p,h_,L,v)=>{/* walk along points from L[0], v m/s; gives distance left */let d=v;for(let i=1;i<L.length;i++){const[a,q]=[L[i-1],L[i]],l=hyp(q[0]-a[0],q[1]-a[1]);if(d<l){p.x=r.X(mix(a[0],q[0],d/l));p.z=r.Z(mix(a[1],q[1],d/l));p.h=turnTo(p.h,Math.atan2(r.X(q[0])-r.X(a[0]),r.Z(q[1])-r.Z(a[1])),dt*9);return 1}d-=l}const e=L[L.length-1];p.x=r.X(e[0]);p.z=r.Z(e[1]);p.h=turnTo(p.h,r.R(h_),dt*6);return 0};
 const put=(p,a,s)=>{p.y=Y;p.v=0;pose(p.hum,a?'walk':'idle',dt,{sp:a?s:0});p.hum.g.position.set(p.x,Y,p.z);p.hum.g.rotation.y=p.h;p.hum.g.visible=true};
 /* he walks in, you stay outside */const s1=1.35,a=pt(b,0,[[-9.6,-3.5],[-12.03,-3.6],[-12.03,-5.6],[-12.9,-6.2]],t*s1);H.nog=1;put(b,a,s1);const cu=1-cpK(5.2,5.7);cuffArms(b,cu);if(b.cm&&t>5.3){b.cm.parent&&b.cm.parent.remove(b.cm);b.cm=null}
 const s2=1.35,a2=pt(P,o.t>5.3?PI/2:PI+.25,[[-8.7,-3.3],[-10.9,-3.55]],Math.max(0,t*s2-.1));h.nog=1;put(P,a2,s2);const clo=cpK(3.75,4.55);cellPut(1-clo);if(clo>0&&clo<1){h.g.updateMatrixWorld(true);const g=CELL.g.position;handAt(h,1,g.x+.52*(r.s>0?1:-1),Y+1.12,r.Z(-4.6),cpK(3.55,3.8)*(1-cpK(4.4,4.7)))}
 if(t>3.75&&!o.s1){o.s1=1;play('slide',.6,.7)}if(t>4.5&&!o.s2){o.s2=1;play('clank',.8,.7);play('latch',.7,.8)}
 /* he holds the bars and has a question */if(t>4.9&&!o.s3){o.s3=1;o.e1=t+(duSay(b,b.who==='dk'?3:2,3)||2.6)}
 const F=o.of;pt(F,-PI/2,[[-7.4,-2.9],[-9.55,-3.35]],Math.max(0,(t-5.4)*1.5));put(F,t>5.4&&(t-5.4)*1.5<2.2,1.5);F.hum.g.visible=t>5.3;
 if(o.e1&&t>Math.max(o.e1,7)&&!o.e2)o.e2=t+(say(F,o.up?CPR[o.up]:CPP[o.n%4],4,true)||3.2);if(o.e2&&t>o.e2&&!o.e3)o.e3=t+(say(P,CPL[3],2.2,true)||2);
 const C=(n,c,q,f)=>cpShot(n,[r.X(c[0]),Y+c[1],r.Z(c[2])],[r.X(q[0]),Y+q[1],r.Z(q[2])],f);
 if(t<4.85)C(0,[-7.9+t*.06,1.95,-2.5],[-11.8,1.05,-4.7],50);else if(t<(o.e1||99))C(1,[-11.4,1.55,-3.0],[-12.75,1.32,-6.2],36);else if(!o.e2)C(2,[-12.3,1.62,-2.5],[-10.1,1.3,-3.5],44);else if(!o.e3)C(3,[-11.55,1.62,-2.75],[-9.6,1.42,-3.4],36);else C(4,[-8.95,1.62,-2.8],[-10.9,1.42,-3.55],36);
 if(o.e3&&t>o.e3+.2||o.skip)cpCellEnd(o)}
function cpCellEnd(o){const b=o.b,c=o.c,d=DUTY,s=dStation(),k=c.k,up=o.up;hush();cellPut(0);b.hum.nog=0;if(b.cm){b.cm.parent&&b.cm.parent.remove(b.cm);b.cm=null}const r=o.r;b.x=r.X(-12.9);b.z=r.Z(-6.2);b.y=o.Y;b.mv=null;b.look=r.R(0);b.ps='idle';b.anim=(p,dt)=>{p.v=0;pose(p.hum,'idle',dt);p.hum.g.position.set(p.x,p.y,p.z);p.hum.g.rotation.y=p.h};const i=d.men.indexOf(b);if(i>=0)d.men.splice(i,1);CPX=b;c.b=null;
 $('fade').style.opacity=1;cpStop();P.x=s.x;P.z=s.z+(s.f||1)*2.6;P.y=footY({x:P.x,z:P.z,y:.2});P.h=yaw=(s.f||1)>0?0:PI;H_snap();P.busy=true;setTimeout(()=>{$('fade').style.opacity=0;P.busy=false;if(DUTY===d&&d.c===c)c.fin=1;layout()},380);c.pay=k==='kid'?180:120;
 /* paid, and the next case */c.st=9;c.t=0;c.men=d.men.slice();mark=null;goal('Good work! The next one is coming');dutyPaid(c.pay);if(c.van){c.van.keep=0;c.van=null}}
const H_snap=()=>{camP&&(view=null)};
/* a better title: a better car, a better weapon, and everybody says hello */
function d_up(r){const g=CPG[r];setTimeout(()=>{fanfare(1);capBig(RANKN.cop[r],g?'New weapon: '+GUNS[g].n+(r===2||r===3?', and a new car':''):'You are getting better');if(g)addGun(g,true);const k=copCarK(),K=DUTY&&DUTY.car;if(K&&K.k!==k&&K!==P.car){const x=K.x,z=K.z,h=K.h;if(dist(K,dStation())<40){jbCarGone();delCar(K)}else jbCarGone();const c=jbCar('cop');c.mine=true;DUTY.car=c;void x;void z;void h}save()},900)}
XT.step.push(dt=>{const o=CPF;if(!o)return;if(P.down||P.bustT||!DUTY){cpStop();return}o.t+=dt;o.k==='cuff'?cpCuffStep(o,dt):cpCellStep(o,dt)});
XT.btn.unshift(()=>CPF?[['x_cpsk','Skip','y']]:null);XT.do.cpsk=()=>{if(CPF)CPF.skip=1};
XT.top.push(()=>CPF?null:undefined);
/* respect: with a title, your colleagues say hello first */
const CPH=ln_(["h|Good to see you, officer! Great work this week.","h|Respect! Everybody talks about you."]),cpHi=new Map();
XT.step.push(()=>{if(frameN%20||!DUTY||DUTY.k!=='cop'||rankOf('cop')<1||P.busy||P.car||sheet||voxBusy())return;for(const p of peds){const w=String(p.who||'');if(!(w[0]==='k'&&w.length===2||/^p[0-3]$/.test(w))||p.act||p.f||p.inCar||dist(p,P)>3.6||Math.abs((p.y||0)-P.y)>1.5||(cpHi.get(w)??-99)>DUTY.t-90)continue;cpHi.set(w,DUTY.t);if(p.hum)say(p,CPH[(+w[1]+rankOf('cop'))%2],3);return}});
