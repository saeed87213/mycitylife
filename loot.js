/* ================= Taking the money =================
   The right hand goes to the money that really lies there, closes around it, carries it over the bag and lets it fall in. The left hand
   holds the bag open at your side. One place for all of it: the big vault, the gold, the boxes in the wall, cash boxes in shops, houses.
   LK[kind](g): {T: seconds for one, x,z,h: where you stand, at(v): where the next piece lies, prop(), take(): its dollars, add(v), more(), end()} */
/* the hand from above around a stack: the stack lies across, 0,0,0 is its middle */
HPOSE.cash=()=>{const X=[.031,.0105,-.0105,-.030],r=[.0094,.0097,.0094,.0084],y=[-.001,.001,0,-.002],l=[0,.003,.001,-.005],W=[-.004,.070,-.106],f=X.map((x,i)=>[[x*.86,.056+y[i],-.014,r[i]*1.13],[x,.0585+y[i],.029+l[i],r[i]],[x*1.03,.037+y[i],.0475+l[i]*.4,r[i]*.94],[x*1.03,.0135+y[i],.0425,r[i]*.86]]);
 return{at:[0,0,0],palm:[0,-1,0],f,t:[[.022,.050,-.080,.0142],[.040,.036,-.066,.0118],[.0385,.015,-.0535,.0100],[.026,-.002,-.0445,.0086]],
  p:[...f.map((q,i)=>[...W,.0170,q[0][0],q[0][1]+.001,q[0][2]-.006,.0128]),[W[0]+.006,W[1]-.006,W[2]+.012,.0165,.022,.048,-.074,.0140],[.010,.054,-.076,.0135,.030,.050,-.034,.0100]],
  w:W,e:[-.012,.105,-.350],flat:[0,1,0],mid:(q,i)=>[q[3][0],.0,0],nail:0,S:.0026,len:.06}};
const lkG={},lkGeo=(k,f)=>lkG[k]||(lkG[k]=f()),LTG={on:0,m:null,fl:null,hk:null,cr:0,ln:0,tw:0},_lk=new T.Vector3(),_lk2=new T.Vector3(),_lk3=new T.Vector3();
/* bank: four bands of 130 one-dollar bills. b5: two bands of 100 fives. t: bands of 100 hundreds. n: some loose twenties */
const lkBrick=()=>lkGeo('cash',()=>{const m=new MnG();for(let i=0;i<4;i++)m.stack(((i*5)%3-1)*.0016,i*.0183,((i*7)%3-1)*.0012,1,((i*5)%7-3)*.009,1,130);return m.geo()}),
 lkProp={cash:()=>[lkGeo('cash1',()=>lkBrick().clone().translate(0,-.0366,0)),MNM],box:()=>[lkGeo('box',()=>{const m=new MnG();m.stack(0,-.0145,0,1,.02,5);m.stack(.001,0,0,1,-.02,5);return m.geo()}),MNM],
 hun:n=>[lkGeo('hun'+n,()=>{const m=new MnG();for(let i=0;i<n;i++)m.stack(i*.001,-n*.0072+i*.0144,0,1,i%2?.02:-.015,100);return m.geo()}),MNM],
 bills:n=>{n=clamp(Math.round(n),2,45);return[lkGeo('b'+n,()=>{const m=new MnG(),h=n*.00014;m.box(0,-h/2,0,.156,Math.max(.0012,h),.0664,0,mnTile(20),MNEDGE);for(let i=0;i<4;i++)m.bill((i-1.5)*.006,h/2+.001+i*.0012,(i%2-.5)*.008,1,(i-1.5)*.10,20,.003);return m.geo()}),MNM]},
 gold:()=>[lkGeo('gold',()=>{const m=new Merge();m.add(BOX,'#c98d14',0,-.024,0,.23,.006,.088);m.add(BOX,'#eab02c',0,-.006,0,.222,.034,.080);m.add(BOX,'#ffd75a',0,.0135,0,.212,.012,.070);m.add(BOX,'#c98d14',0,.0202,0,.09,.002,.030);return m.geo()}),PAINT]};
/* the bag at your side: how much you see in it is how much is in it */
function lkBag(k){const o=BAG.o;if(!o)return;const q=o.children[0];if(!q)return;if(!q.lk){q.geometry=q.geometry.clone();q.lk=1}if(!(BAG.v>0))BAG.gd=0;const g=Math.min(BAG.gd||0,4),n=BAG.v-(BAG.gd||0)*900>0&&k>0?clamp(Math.ceil(k*16),1,16):0;q.visible=n>0;q.geometry.setDrawRange(0,n*72);/* gold bars lie in it as gold */if(g&&!o.gd){o.gd=[0,1,2,3].map(i=>{const m=new T.Mesh(...lkProp.gold());m.position.set((i%2-.5)*.24,.035+(i>>1)*.04,.02+(i%2)*.03);m.rotation.y=i*.35-.4;o.add(m);return m})}if(o.gd)o.gd.forEach((m,i)=>m.visible=i<g)}
{const b0=bagWear;bagWear=function(dt,k,busy,q,gold){const on=LTG.on&&BAG.m;b0(dt,k,busy,on?undefined:q,gold);if(!BAG.m)return;lkBag(k);if(on){const e=EASE(clamp(BAG.w,0,1)),f=Math.max(0,S.fat-20)/80,a=S.armor>0?.03:0;BAG.o.position.set(.335+f*.07+a,-.13-(1-e)*.12,.05);BAG.o.rotation.set(0,PI/2,.0);BAG.o.scale.set(.92,.92,.92);if(LTG.pl>0)BAG.o.scale.y*=1+.10*Math.sin(LTG.pl*PI)}}}
/* one arm movement. c: 0-1 of the whole circle, A: over the bag, B: the money. Gives the point and how far the hand is at the money */
function lkPath(c,A,B,v){const up=EASE(clamp(c/.38,0,1)),bk=EASE(clamp((c-.50)/.34,0,1)),r=c<.44?up:1-bk;v.copy(A).lerp(B,r);v.y+=(c<.38?Math.sin(up*PI)*.10+(1-up)*.02:c>.5?Math.sin(bk*PI)*.13:0)+(c>.38&&c<.5?Math.max(0,(c-.45)/.05)*.03:0);if(c>.84)v.y-=Math.sin((c-.84)/.16*PI)*.035;return r}
/* h: a person. pt: the point in the world, r: how far forward, bag: the left hand holds it here */
function lkArms(h,pt,r,bag,w=1){h.g.updateMatrixWorld(true);holdAt(h,'cash',pt.x,pt.y,pt.z,[.0,-1,-.12],ELR,w);if(bag)handAt(h,0,bag.x,bag.y,bag.z,w)}
/* where the camera stands: at the left side, so you see the hand, the money and the bag */
function lkCam(K,B){const h=K.h,f=fwd(h),l={x:Math.cos(h),z:-Math.sin(h)},y=P.y,free=(x,z)=>{for(let i=1;i<=6;i++){const o={x:P.x+(x-P.x)*i/6,z:P.z+(z-P.z)*i/6};if(i>1&&pushOut(o,.16,y+.9))return false}return!roomIn||P.y<-1.5||Math.abs(x-roomIn.x)<roomIn.w/2-.3&&Math.abs(z-roomIn.z)<roomIn.d/2-.3};
 let c=null;for(const[a0,b]of[[1.6,-.12],[1.5,-.45],[1.25,-.3],[1.3,-.8],[-1.6,-.1],[-1.4,-.4],[1.2,-1.2],[-1.2,-1.1],[1,-.6],[-.9,-.6],[.75,-1.4],[.45,-1.2],[.5,-.75]]){const a=a0*(K.side||1),x=P.x+l.x*a+f.x*b,z=P.z+l.z*a+f.z*b;if(free(x,z)){c=[x,z];break}}if(!c)return null;
 return{bed:{cam:new T.Vector3(c[0],y+1.72,c[1]),at:new T.Vector3(P.x+f.x*.30,y+clamp((B.y-y)*.55+.52,.9,1.4),P.z+f.z*.30),k:6},any:1,lk:1}}
/* the body: a little forward, down for what lies low. Ends with the point of the hand in _lk3 */
function lkUndo(h){h.tor.rotation.x-=h.lkL||0;h.tor.rotation.y-=h.lkY||0;h.head.rotation.x-=h.lkH||0;h.lkL=h.lkY=h.lkH=0}
function lkBody(h,c,Bp,t){const low=clamp((1.02-(Bp.y-P.y))/.5,0,1),A=torWorld(h,.27,.20,.10,_lk),r=lkPath(c,A,Bp,_lk3);h.lkL=(.05+low*.42+clamp((hyp(Bp.x-P.x,Bp.z-P.z)-.45)*.9,0,.3))*(.35+.65*r);h.lkY=mix(.16,-.10,1-r);h.lkH=.16+low*.12;h.tor.rotation.x+=h.lkL;h.tor.rotation.y+=h.lkY;h.head.rotation.x+=h.lkH;h.g.updateMatrixWorld(true);
 /* the bag moved with the body, so ask again */torWorld(h,.27,.20,.10,_lk);lkPath(c,_lk,Bp,_lk3);const w=EASE(clamp(t/.25,0,1)),px=_lk3.x,py=_lk3.y,pz=_lk3.z,b=torWorld(h,.40,-.02,-.05,_lk);_lk3.set(px,py,pz);lkArms(h,_lk3,r,b,w)}
/* the hand opens over the bag, and the money falls in */
function lkDrop(h){LTG.m.visible=false;LTG.pl=1;LTG.fv=0;if(!LTG.fl){LTG.fl=new T.Mesh(LTG.m.geometry,LTG.m.material);h.tor.add(LTG.fl)}LTG.fl.position.copy(h.tor.worldToLocal(_lk2.copy(_lk3)));LTG.fl.rotation.set(0,PI/2,0);LTG.fl.visible=true}
function lkFall(dt){if(LTG.pl>0)LTG.pl=Math.max(0,LTG.pl-dt*4);const q=LTG.fl;if(q&&q.visible){LTG.fv+=dt*5;q.position.y-=LTG.fv*dt*1.6;q.rotation.x+=dt*3;if(q.position.y<-.04)q.visible=false}}
function lkHand(p){LTG.on=1;LTG.cr=0;LTG.pl=0;bagShow();handSoon2('cash');if(LTG.hk===null){LTG.hk=P.hk||'';P.hk='cash'}redress();const M=LTG.m=new T.Mesh(p[0],p[1]);M.castShadow=true;M.visible=false;holdPut(P.hum,'cash',M)}
function lkStart(g){const K=g.K=LK[g.s.k](g);g.c=0;g.hs=g.hs??P.hp;if(!(BAG.v>0))BAG.v=0;lkHand(K.prop());K.at(_lk);const v=!view&&lkCam(K,_lk);if(v)view=v}
/* everything goes back to normal, however it ended */
function lkOff(){const h=P.hum;LTG.on=0;for(const k of['m','fl'])if(LTG[k]){if(LTG[k].parent)LTG[k].parent.remove(LTG[k]);LTG[k]=null}if(LTG.hk!==null){if(LTG.hk)P.hk=LTG.hk;else delete P.hk;LTG.hk=null}if(h&&h.lkL)lkUndo(h);redress();if(view&&view.lk)view=null}
{const e0=grabEnd;grabEnd=function(){const g=P.grab;if(g&&g.K&&g.pend){const v=g.pend;g.pend=0;g.K.add(v)}e0();if(LTG.on)lkOff()}}
XT.step.push(dt=>{for(const q of REG)if(q.ry0!==undefined&&!(P.grab&&P.grab.s.q===q)&&(q.back=(q.back||0)+dt)>2.5){q.g.rotation.y=turnTo(q.g.rotation.y,q.ry0,dt*3);if(Math.abs(adiff(q.g.rotation.y,q.ry0))<.01){q.g.rotation.y=q.ry0;delete q.ry0;q.back=0}}
 if(LTG.on&&!(P.grab&&P.grab.K)&&!NETM)lkOff()});
const lkPop=()=>{hud();const b=$('bag');b.classList.remove('up');void b.offsetWidth;b.classList.add('up')};
const LK={
 cash(g){const s=g.s,x=BANK.r.X(s.sx+s.e*.93),z=BANK.r.Z(s.sz);return{T:.78,x,z,h:Math.atan2(BANK.r.X(s.sx)-x,0),prop:lkProp.cash,snd:()=>play('cloth',.35,1.5),at(v){const p=s.P[Math.max(0,s.left-1)];return v.set(BANK.r.X(p[0]),UG.y+p[1]+.037,BANK.r.Z(p[2]))},take(){if(s.left<1)return 0;s.left--;lootDraw(s);return s.v},add(v){BAG.v+=v;BANK.took+=v;lkPop()},more:()=>s.left>0,end(){sfx.cash();bankGoal();lkAll()}}},
 gold(g){const s=g.s,x=BANK.r.X(s.sx),z=BANK.r.Z(s.sz-.90);return{T:.95,x,z,h:Math.atan2(0,BANK.r.Z(s.sz)-z),prop:lkProp.gold,snd:()=>play('clank',.22,2.1),fall:()=>play('clank',.16,1.5),at(v){const p=s.P[Math.max(0,s.left-1)];return v.set(BANK.r.X(p[0]),UG.y+p[1]+.027,BANK.r.Z(p[2]))},take(){if(s.left<1)return 0;s.left--;lootDraw(s);return s.v},add(v){BAG.v+=v;BAG.gd=(BAG.gd||0)+1;BANK.took+=v;lkPop()},more:()=>s.left>0,end(){sfx.cash();bankGoal();lkAll()}}},
 box(g){const s=g.s,G=s.door.parent,q=G.rotation.y,n=fwd(q);return{T:1.05,x:G.position.x+n.x*.72,z:G.position.z+n.z*.72,h:q+PI,prop:lkProp.box,snd:()=>play('cloth',.35,1.5),at:v=>v.set(G.position.x+n.x*.015,G.position.y-.292,G.position.z+n.z*.015),pre(dt){s.door.rotation.y=mix(s.door.rotation.y,-2.7,Math.min(1,dt*9))},take(){if(!s.left)return 0;s.left=0;s.inm.visible=false;return s.v},add(v){BAG.v+=v;BANK.took+=v;lkPop()},more:()=>s.left>0,end(){sfx.cash();bankGoal();lkAll()}}},
 till(g){const s=g.s,q=s.q,h=Math.atan2(s.x-P.x,s.z-P.z);return{T:.72,x:P.x,z:P.z,h,prop:()=>lkProp.bills(s.v/20),/* you turn the cash box around, so its drawer opens to you */w0:.5,pre(dt){if(q.ry0===undefined){q.ry0=q.g.rotation.y;play('slide',.4,1.2)}q.g.rotation.y=turnTo(q.g.rotation.y,Math.atan2(P.x-q.g.position.x,P.z-q.g.position.z),dt*8)},snd:()=>play('page',.4,1.4),at(v){q.g.updateMatrixWorld(true);return q.B.localToWorld(v.set(((s.left*7)%4-1.5)*.08,.05,.03))},take(){if(s.left<1)return 0;s.left--;return s.left?Math.round(s.v):Math.max(1,Math.round(q.v-Math.round(s.v)*(s.n-1)))},add(v){BAG.v+=v;BAG.shop=1;lkPop()},more:()=>s.left>0,bad(){if(s.n-s.left>0)S.robT[q.id]=S.day},end(){S.robT[q.id]=S.day;S.shops=(S.shops||0)+1;sfx.cash();goal('Get away from the police',1)}}},
 fstake(g){const s=g.s,l=s.l,vt=()=>l.vt,room=()=>SAFEMAX-BAG.v,I0=()=>vt()&&(s.m==='t'?vt().nt:vt().vn),ok=()=>vt()&&FSR&&FSR.l===l,n=2;return{T:.95,/* the open door of the safe hangs on the left */side:s.m==='v'?-1:1,x:P.x,z:P.z,h:s.h,prop:()=>lkProp.hun(n),snd:()=>play('cloth',.35,1.5),ok,at(v){const I=I0(),f=fwd(s.h),q=I&&I.count>0&&(s.m==='t'?HMN:vt().sl.N)[I.count-1];if(q){I.parent.updateMatrixWorld(true);I.parent.localToWorld(v.set(q[0],q[1]+.01,q[2]));/* deep inside: as far as the arm goes */const dx=v.x-P.x,dz=v.z-P.z,d=hyp(dx,dz),m=.66;if(d>m){v.x=P.x+dx/d*m;v.z=P.z+dz/d*m}return v}return v.set(P.x+f.x*.55,P.y+.86,P.z+f.z*.55)},
  take(){const q=vt(),a=Math.min(q[s.m],room(),n*1e4);if(!(a>0))return 0;q[s.m]-=a;q.tk=nowMs();FSR[s.m==='t'?'gt':'gv']+=a;fsVtShow(l);return a},add(v){BAG.v+=v;BAG.hm=0;BAG.qt=0;lkPop()},more:()=>vt()&&vt()[s.m]>0&&room()>0,bad:0,end(){sfx.cash();toast(BAG.v>=SAFEMAX?'Your bag is full. Get away!':'You took everything. Get away!',2.2);goal('Get away with the bag',1)}}}
};
const lkAll=()=>{if(!SPOTS.some(q=>q.left)){toast('You took everything!',2.4);setTimeout(()=>say(P,seq(ME.rich),2),500)}};
{const g0=grabStep;grabStep=function(dt){const g=P.grab,s=g&&g.s;if(!s||!LK[s.k]||s.k==='box'&&s.t<1)return g0(dt);if(!g.K)lkStart(g);const K=g.K,h=P.hum;g.t+=dt;P.v=0;
 if(K.ok&&!K.ok()){g.pend=0;grabEnd();return false}
 if(hyp(inp.x,inp.y)>.4&&g.t>.25||inp.fire||P.down||P.hp<g.hs-14&&s.k==='fstake'){if(K.bad)K.bad();grabEnd();return false}
 const m=Math.min(1,dt*8);P.x+=(K.x-P.x)*m;P.z+=(K.z-P.z)*m;P.h=turnTo(P.h,K.h,dt*10);P.y=footY(P);if(K.pre)K.pre(dt);
 /* the first time you turn to the money before the hand goes out */if(g.t>(K.w0||.22))g.c+=dt/K.T;const c=g.c%1,B=K.at(_lk2);
 if(g.c>=.45&&!g.got){g.got=1;const v=K.take();if(!v){finish();return false}g.pend=v;LTG.m.visible=true;if(LTG.fl)LTG.fl.visible=false;K.snd();(g.B=g.B||new T.Vector3()).copy(B0(B))}
 function B0(b){return g.at||b}if(!g.got)(g.at=g.at||new T.Vector3()).copy(B);const Bp=g.at;
 function finish(){K.end();grabEnd()}
 lkUndo(h);const low=clamp((1.02-(Bp.y-P.y))/.5,0,1);LTG.cr=mix(LTG.cr,low>.55?1:0,Math.min(1,dt*6));pose(h,'idle',dt,{cr:LTG.cr>.5?1:0});h.g.position.set(P.x,P.y,P.z);h.g.rotation.y=P.h;lkBody(h,c,Bp,g.t);
 if(g.got===1&&g.c>=.84){/* the hand opens over the bag */g.got=2;const v=g.pend;g.pend=0;K.add(v);sfxG('bag',.5,rnd(.9,1.15));if(K.fall)K.fall();lkDrop(h)}
 lkFall(dt);
 if(g.c>=1){g.c-=1;g.got=0;if(!K.more()){finish();return false}}
 return true}}

/* the same hand in the team battle for the bank. The camera stays behind you there, because the others can shoot */
{const d0=doStep,e0=doingEnd;doingEnd=function(){e0();if(LTG.on)lkOff()};
doStep=function(dt){const a=NB.act;if(!a||a.k!=='loot'&&a.k!=='till')return d0(dt);if(!a.lk){a.lk=1;const g=a.k==='loot'&&AR.loot[a.i].g;lkHand(g?lkProp.gold():a.k==='loot'?lkProp.box():lkProp.bills(30))}d0(dt);if(NB.act!==a||!LTG.m)return;
 const h=P.hum,f=fwd(P.h),y=P.y+(a.k==='till'?1.08:.42+.5*clamp((WD.amt[a.i]||0)/PILE[0],0,1)),B=(a.B=a.B||new T.Vector3()).set(P.x+f.x*.58,y,P.z+f.z*.58),c=Math.max(0,a.t-.1)/.84%1;lkBody(h,c,B,a.t);
 if(c>=.45&&c<.84){if(!LTG.m.visible){LTG.m.visible=true;if(LTG.fl)LTG.fl.visible=false}}else if(LTG.m.visible)lkDrop(h);lkFall(dt)}}
/* fight.js had an older one after this: the bag must open in the team battle too */
bagFit=function(){if(!BAG.m)return;const a=NB.act,b=a&&(a.k==="loot"||a.k==="till")?1:0;bagWear(1/30,clamp(BAG.v/4e4,0,1),b,0,0)};
