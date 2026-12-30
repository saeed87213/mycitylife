/* When you die. The world slows down and loses its colours, the camera circles above you, and a neon sign says it. */
const DIE={on:0,t:0,k:1,why:'',from:null,a:0,sk:0,bill:0};
const DWHY={energy:'No energy left. Your heart gave up.',cops:'The police got you',shot:'Somebody shot you',car:'Hit by a car',boom:'Blown up',crash:'You crashed',cold:'That hurt too much'};
/* what did it? */
{const h0=hurtMe;hurtMe=function(d,from,...a){if(!P.down){DIE.from=from||null;DIE.why0=!from?(P.car?'crash':'boom'):from.cop||from.unit||from.team===2?'cops':from.spec?'car':from.hum?'shot':'cold'}return h0(d,from,...a)};
 const e0=explode;explode=function(...a){DIE.bm=performance.now();return e0(...a)};
 const c0=carHit;carHit=function(...a){DIE.rd=performance.now();return c0(...a)};
 const g0=goDown;goDown=function(...a){const n=performance.now(),was=P.down,w=P.cause||(n-(DIE.bm||-1e9)<350?'boom':n-(DIE.rd||-1e9)<2500?'car':DIE.why0||'cold');P.cause='';const r=g0(...a);if(P.down&&!was)dieGo(w);return r}}
function dieGo(w){const e=$('dead');DIE.a=yaw+PI;dieSide();Object.assign(DIE,{on:1,t:0,why:w,sk:0,sg:0,bill:NETM?0:Math.min(S.cash,3000,Math.round(S.cash*.1)+20)});$('app').classList.add('dead');e.hidden=false;e.className='';$('deadW').textContent='';$('deadB').textContent='';
 /* a deep hit, then the heart gets slower and stops */
 play('thud',.9,.45);tone(92,34,1.9,'sine',.3);tone(46,30,2.6,'triangle',.16,.05);for(const[t,v]of[[.62,.2],[.78,.13],[1.75,.15],[1.93,.1]])tone(62,44,.16,'sine',v,t)}
function dieSign(){DIE.sg=1;$('dead').className='on';$('deadW').textContent=NETM?(NB.kb?NB.kb+' took you down':'You are down'):DWHY[DIE.why]||DWHY.cold;$('deadB').textContent=NETM?'':'Hospital bill: '+money(DIE.bill);play('thud',.8,.62);tone(118,118,.5,'sawtooth',.018);tone(236,232,.8,'triangle',.03,.02);tone(55,41,1.4,'sine',.24)}
function dieOff(){if(!DIE.on)return;DIE.on=0;DIE.k=1;$('app').classList.remove('dead');$('dead').hidden=true}
/* how fast the world runs: slow at first, then a little more so nobody gets bored */
function dieSlow(raw){if(!DIE.on)return 1;DIE.t+=Math.min(raw,.1);const t=DIE.t;if(t>.75&&!DIE.sg)dieSign();if(NETM)return 1;return DIE.k=t<2.6?mix(.2,.34,t/2.6):.5}
/* above and around you, never through a wall */
const dieV=new T.Vector3();
const dieFree=(o,a,y,d)=>{for(let s=.6;s<=d;s+=.3){const x=o.x+Math.sin(a)*s,z=o.z+Math.cos(a)*s;for(const w of near(x,z))if(w.h>y-.2&&w.b<y&&x>w.x0-.55&&x<w.x1+.55&&z>w.z0-.55&&z<w.z1+.55)return Math.max(.5,s-.45)}return d};
/* the side with the most room, so no tree or wall comes in the way */
function dieSide(){let b=-1,w=DIE.a;for(let i=0;i<14;i++){const a=yaw+PI+i*PI/7;let q=0;for(let j=0;j<5;j++)q+=dieFree(P,a+j*.22,P.y+2,4.2);q-=Math.min(i,14-i)*.12;if(q>b){b=q;w=a}}DIE.a=w}
function dieCam(){const o=P.hum.tor?P.hum.tor.getWorldPosition(dieV):dieV.set(P.x,P.y+.4,P.z),u=EASE(clamp(DIE.t/3.2,0,1)),a=DIE.a+DIE.t*.17;let d=mix(2.2,3.5,u);const y=o.y+mix(1.05,3.1,u);d=dieFree(o,a,y,d);want.set(o.x+Math.sin(a)*d,y,o.z+Math.cos(a)*d);if(roomIn){const r=roomIn;want.y=Math.min(want.y,(r.y0||0)+r.h-.3)}look3.set(o.x,o.y+mix(.1,VW<VH?.35:.7,u),o.z);return DIE.t<.4?5:3.4}
downStep=function(dt){const t0=DIE.tp||0,t=DIE.t;DIE.tp=t;P.down+=dt;pose(P.hum,DIE.f===-1?'idle':'dead',dt,{side:1});if(!P.hum.rag){P.y=footY(P);P.hum.g.position.set(P.x,P.y,P.z)}
 const end=DIE.sk?DIE.sk:4.9;if(t0>t)DIE.tp=0;if(t>end&&!DIE.f){DIE.f=t;$('dead').className='on off';$('fade').textContent='';$('fade').style.opacity=1;tone(180,40,.5,'sawtooth',.02)}
 if(DIE.f&&t>DIE.f+.75&&DIE.f!==-1){DIE.f=-1;DIE.f2=t;const c=DIE.bill,p=PLACES.find(p=>p.k==='hosp');S.cash-=c;P.bill=c;P.x=p.x;P.z=p.z+p.f*1.6;P.h=yaw=p.f>0?0:PI;pitch=.2;P.hp=100;P.hum.b.rotation.set(0,0,0);P.hum.b.position.set(0,.93,0);P.y=.15;P.cr=0;if(P.hum.rag)ragEnd(P.hum);P.v=0;P.hum.g.position.set(P.x,P.y,P.z);P.hum.g.rotation.set(0,P.h,0);bagLost();noStars(true);BANK.lost=1;mark=null;goal('');for(const q of peds.slice())if(q.cop&&!q.npc&&q.act!=='dead')dropPed(q);S.energy=Math.max(S.energy,45);S.food=Math.max(S.food,40);save();hud();dieOff();DIE.gone=t;P.down=.2;const f=fwd(yaw);camP.set(P.x-f.x*3,P.y+2.2,P.z-f.z*3);camL.set(P.x,P.y+1.3,P.z)}
 if(DIE.f===-1&&!DIE.on){DIE.w=(DIE.w||0)+dt;if(DIE.w>.35){DIE.w=0;DIE.f=0;P.down=0;$('fade').style.opacity=0;toast(P.bill?'The hospital patched you up':'The hospital patched you up',2.6);equip(null);layout()}}};
/* online: the same picture, with the seconds until you are back */
{const n0=netDown;netDown=function(dt){n0(dt);$('ndead').hidden=true;if(P.down){const t='Back in '+Math.max(1,Math.ceil(NB.rt));if(DIE.sg&&$('deadB').textContent!==t)$('deadB').textContent=t}else dieOff()};const s0=spawnMe;spawnMe=function(...a){dieOff();return s0(...a)}}
$('dead').addEventListener('click',()=>{if(!NETM&&DIE.t>2.2&&!DIE.f&&!DIE.sk)DIE.sk=DIE.t});
