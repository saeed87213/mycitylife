/* Better police. They come from the police station and drive the whole way. Somebody has to see what you did and call them, and the radio
   says what really happened. They only shoot when there is a reason, when they can see you and when nobody stands in the way. */
/* ---------- is it serious enough to shoot? ---------- */
const lethal=()=>NETM||!!P.gun||W.shot<14||W.n>2||W.n>1&&W.cv>0;
/* does an officer see it with his own eyes? A shot is also heard */
function copSees(k){const r=k==='shot'||k==='boom'?48:36,see=o=>dist(o,P)<r&&Math.abs((o.y||0)-P.y)<9&&(r>40||canSee({x:o.x,y:o.y||0,z:o.z},P,1.45,1.2));return peds.some(q=>(q.f||q.cop)&&q.act!=='dead'&&!q.foeS&&see(q))||cars.some(c=>c.patrol&&c.ai&&see(c))}
/* how often somebody takes the phone out for it */
const CRCALL={shot:.12,hurt:.35,run:.4,car:.3,ram:.6};
/* may he pull the trigger right now? */
function mayShoot(p,D){const dy=P.y-(p.y||0);if(Math.abs(dy)>15||Math.hypot(D,dy)>52)return false;if(p.net)return true;
 if(p.cop){if(!lethal())return false;/* you are in a building and he is not: he does not shoot through the windows, he comes in */if(roomIn&&W.shot>3&&roomIn.inside&&!roomIn.inside(p,.2))return false}
 /* somebody stands in the way */const dx=(P.x-p.x)/D,dz=(P.z-p.z)/D;for(const q of peds){if(q===p||q.act==='dead'||!q.hum.g.visible)continue;const ax=q.x-p.x,az=q.z-p.z,t=ax*dx+az*dz;if(t<.4||t>D-.5||Math.abs((q.y||0)-(p.y||0))>1.8)continue;if(Math.abs(ax*dz-az*dx)<.42){if(p.f)p.f.sd=(ax*dz-az*dx)>0?-1:1;return false}}
 return true}
/* you are high up in the air: they look at you and wait, bullets do not reach you */
function skyWatch(p,dt){const f=p.f,h=p.hum,D=dist(p,P),dy=P.y-(p.y||0);h.g.visible=D<125;setLod(h,lodAt(D,p));f.los=false;if((f.se-=dt)<0){f.se=.4;if(!P.down&&Math.hypot(D,dy)<70&&canSee(p,P,1.55,1)){LAST.t=0;LAST.x=P.x;LAST.y=P.y;LAST.z=P.z}}
 let run=0;if(D>22){const q=flowDir(p);if(q){moveP(p,q.x,q.z,3.4,dt);run=1}else p.v=0}else p.v=Math.max(0,(p.v||0)-14*dt);p.y=mix(p.y||0,footY(p),Math.min(1,dt*14));p.h=turnTo(p.h,run?p.mv??p.h:Math.atan2(P.x-p.x,P.z-p.z),dt*6);h.gun.aim=false;pose(h,p.v>.3?'walk':'idle',dt,{sp:p.v});if(!run)h.head.rotation.x=mix(h.head.rotation.x,-.5,.3);h.g.position.set(p.x,p.y,p.z);h.g.rotation.y=p.h;f.t=.2;if(f.st!=='draw')f.st='draw'}
/* ---------- back into the car, when you got away ---------- */
function boardUnit(u){const c=u.c;u.st='board';u.bt=0;u.bn=0;for(const p of peds)if(p.unit===u&&p.f&&p.act!=='dead'){p.f.st='board';p.f.t=9}callOut(peds.find(p=>p.unit===u&&p.act!=='dead')||{x:1e6,z:0},'move',.6)}
function reBoard(p,dt){const u=p.unit,c=u&&u.c,f=p.f,h=p.hum;if(!c||c.burnt||!cars.includes(c)||c===P.car){f.st='draw';f.t=.2;return}const D=dist(p,P);h.g.visible=D<125;setLod(h,lodAt(D,p));const l=rgt(c.h),s=((p.x-c.x)*l.x+(p.z-c.z)*l.z)<0?-1:1,x=c.x+l.x*s*(c.spec.w/2+.55),z=c.z+l.z*s*(c.spec.w/2+.55),d=moveP(p,x,z,5.4,dt);f.t-=dt;p.y=mix(p.y||0,footY(p),Math.min(1,dt*14));p.h=turnTo(p.h,p.mv??p.h,dt*10);h.gun.aim=false;pose(h,p.v>.3?'walk':'idle',dt,{sp:p.v});h.g.position.set(p.x,p.y,p.z);h.g.rotation.y=p.h;
 if(d<.7||f.t<0&&D>30){if(D<60)sfxAt(c,'door');u.bn++;dropPed(p)}}
function boardAll(u,dt){u.bt+=dt;const c=u.c,L=peds.filter(p=>p.unit===u&&p.act!=='dead');if(!c||c.burnt||!cars.includes(c)||c===P.car){for(const p of L)if(p.f){p.f.st='draw';p.f.t=.2}u.st='out';return}
 /* you came back: out again */if(L.length&&LAST.t<1&&dist(c,P)<24&&!(P.car&&Math.abs(P.car.v)>6)){for(const p of L)if(p.f){p.f.st='draw';p.f.t=.2}u.st='out';return}
 if(!L.length){u.men=u.bn;if(!u.men){u.st='out';return}if(!c.drv)c.drv=crewFig(c,copLook(copI%8,u.F.t));u.st='drive';u.rt=0;u.path=null;u.clear=false;c.siren=true;c.bad=0}}
{const f0=fightStep;fightStep=function(p,dt){const f=p.f;if(p.cop&&!p.net&&!f.post){if(f.st==='board')return reBoard(p,dt);if(!NETM&&!roomIn&&P.y-(p.y||0)>15&&!P.down&&!P.busy)return skyWatch(p,dt)}return f0(p,dt)}}
/* ---------- where they come from ---------- */
const stFar=()=>STAT.x===undefined?0:hyp(P.x-STAT.x,P.z-STAT.z);
/* a free place on the street in front of the station */
function stOut(){if(STAT.x===undefined)return null;for(const k of[0,1,-1,2,-2]){const q=nearRoad({x:STAT.x+k*10,z:STAT.z+30});if(q&&!cars.some(c=>dist(c,q)<7.5))return q}return null}
/* you are next to the station: they walk out of the door */
function copsOut(F){const r=ROOMS.find(r=>r.k==='police');if(!r)return null;for(const e of[-1,1]){const gun=F.g[Math.floor(rnd(F.g.length))],p=newCop(r.X(e*1.1),r.Z(4.6+e*.5),r.R?r.R(0):0,F.t==='army'?'vest':F.t,gun);pushOut(p,.34);fighter(p,{gun,acc:[0,.5,.6,.7,.82,.9][W.n]||.6})}return{}}
{const s0=sendUnit;sendUnit=function(F,at=LAST){if(P.x<-700||zoneOf(P.x,P.z))return null;
 /* the island of your friends has its own guards at the bridge */if(STR.on&&at.x<-255){const q=roadSpot(at,110,190);if(!q||hyp(q.x-P.x,q.z-P.z)<80)return null;const c=newCar(F.k,null,q.x,q.z,q.h);c.v=12;return manUnit(c,F)}
 if(stFar()<75)return copsOut(F);const q=stOut();if(!q)return null;const c=newCar(F.k,null,q.x,q.z,q.h);c.v=5;return manUnit(c,F)}}
/* the helicopter starts on the roof of the station, the tank drives like everybody else */
heavyCall=function(F){if(P.x<-700||zoneOf(P.x,P.z))return;const st=STAT.x!==undefined&&!(STR.on&&P.x<-255);
 if(F.heli&&!foeH&&!(W.hc>0)&&!P.down){const a=Math.atan2(STAT.x-P.x,STAT.z-P.z);if(st)for(let i=cars.length;i--;)if(cars[i]!==P.car&&cars[i].spec.heli&&hyp(cars[i].x-STAT.x-3,cars[i].z-STAT.cz)<5)delCar(cars[i]);
  const x=st?STAT.x+3:clamp(P.x+190,WB.x0,WB.x1),z=st?STAT.cz:clamp(P.z,WB.z0,WB.z1),c=newCar(W.n>4?K_HAWK:K_BUG,W.n>4?null:'#1c2a44',x,z,a+PI);c.y=st?5.6:60;c.foe=true;c.eng=1;c.unit={heli:1,st:'fly'};c.gnd=st?5.5:0;c.hp=c.spec.hp;c.a=a;c.dir=pick([-1,1]);c.gt=2;c.drv=crewFig(c,copLook(copI%8,W.n>4?'army':'vest'));foeH=c;hlT=3}
 if(F.tank&&!foeT&&!(W.tc>0)){const q=stFar()>90&&st?stOut():roadSpot(LAST,120,230);if(q){const c=newCar(K_TANK,null,q.x,q.z,q.h);c.foe=true;c.unit={tank:1,st:'drive'};c.hp=c.spec.hp;c.rl=3;foeT=c;foeT.u={rt:0,path:null}}}};
/* ---------- the words on the radio ---------- */
const RADIOK=ln_(["c|A driver just hit somebody and drove on. One car, go and take a look.","m|We have a person down on the street. One car, go there now.","c|Somebody got beaten up out there. One car, go and take a look.","c|A car was just stolen. One car, keep your eyes open.","m|Somebody just drove into a police car. Stop that driver.","m|He is not stopping. Send another car.","m|A driver just hit an officer. I need more cars.","m|He attacked an officer. I need more cars.","c|Somebody is robbing a shop. Two cars, go.","m|Somebody took one of our cars. Yes, you heard me. One of our own cars."]);
function radioFor(n){const k=W.why;if(n===1)return{run:RADIOK[0],runk:RADIOK[0],kill:W.shot<20?RADIOP[0]:RADIOK[1],hurt:W.shot<20?RADIOP[0]:RADIOK[2],car:RADIOK[3],ram:RADIOK[4]}[k]||RADIOP[0];
 if(n===2)return{rob:RADIOK[8],copcar:RADIOK[9],runcop:RADIOK[6],runcopk:RADIOK[6],car:RADIOK[5],run:RADIOK[5],runk:RADIOK[5],ram:RADIOK[5],flee:RADIOK[5]}[k]||(W.shot<20?RADIOP[1]:/cop/.test(k||'')?RADIOK[7]:RADIOK[5]);return RADIOP[n-1]}
{const r0=radioSay;radioSay=function(k){if(typeof k!=='number'||NETM)return r0(k);const t=radioFor(k);setTimeout(()=>{if(W.n===k)capSay('disp',t)},1400)}}
