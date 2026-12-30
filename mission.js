/* A job went wrong: everybody can see it, and it starts again by itself. After ten times you may also leave the job out:
   two buttons stay at the bottom right until you go on or skip it. */
const MSN={f:{},wait:null,ask:0};
/* which jobs are part of the story (the big robberies with a team have their own rules) */
const msStory=M=>!!M&&!M.hz&&!M.xw&&TALE.includes(M);
const msCnt=M=>(S.sto.fc&&S.sto.fc[0]===M.k?S.sto.fc[1]:0);
function msFail(M,why){const n=msCnt(M)+1,B=$('stoB');if(B){B.classList.remove('on');B.hidden=true}S.sto.fc=[M.k,n];save();MSN.wait={M,t:0,n,why};sfx.no();
 msShow(why,n>=10?'':'It starts again…');MSN.ask=n>=10?1:0;msAsk()}
/* the two buttons at the bottom right */
function msAsk(){let e=$('msA');const on=MSN.ask&&MSN.wait&&!sheet&&!P.down&&!P.bustT&&!P.busy&&!STG.on&&S.sto.n<TALE.length;if(!on){if(e)e.hidden=true;$('app').classList.toggle('msa',false);return}
 if(!e){e=document.createElement('div');e.id='msA';e.innerHTML='<button data-m="skip">Skip</button><button data-m="try" class="y">Try again</button>';$('app').append(e);e.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;ev.stopPropagation();wake();sfx.tap();b.dataset.m==='try'?msTry():msSkip()});e.addEventListener('pointerdown',ev=>ev.stopPropagation())}
 e.hidden=false;$('app').classList.toggle('msa',true)}
function msHide(){const e=$('msF');if(e&&!e.hidden&&!e.classList.contains('off')){e.classList.add('off');setTimeout(()=>{if(e.classList.contains('off')){e.hidden=true;e.classList.remove('on')}},450)}}
/* once more from the start: you stand in front of the person who gave you the job */
function msTry(){const w=MSN.wait;if(!w)return;MSN.ask=0;MSN.wait=null;msAsk();msHide();if(STQ||stNow()!==w.M)return;const go=()=>{if(W.n||W.pend){noStars(1);W.pend=null}if(P.car)leaveCar(1);if(P.gun)equip(null);const a=stAt(w.M.w),f=fwd(a.h||0);P.x=a.x+f.x*2.6;P.z=a.z+f.z*2.6;pushOut(P,.4);P.y=standY(P.x,P.z,2);P.vy=0;P.v=0;P.h=Math.atan2(a.x-P.x,a.z-P.z);yaw=P.h;P.hp=Math.max(P.hp,80);camOff=-1;stGo(w.M)};
 if(dist(stAt(w.M.w),P)<14&&!P.car)go();else fadeDo(go)}
/* leave it out: the next one can come. No reward for this one */
function msSkip(){const w=MSN.wait;if(!w)return;MSN.ask=0;MSN.wait=null;msAsk();msHide();if(STQ||stNow()!==w.M)return;S.sto.n=TALE.indexOf(w.M)+1;S.sto.fc=null;S.sto.m=0;if(w.M.k==='gold')S.sto.gd=S.day;if(w.M.k==='boss')setTimeout(endStart,1700);stoSkip();stoLater();mark=null;sfx.good();stBanner('Skipped: '+w.M.n,'The next one comes tomorrow',1);save();hud();layout()}
{const f0=stFail;stFail=function(t){const Q=STQ;if(!Q)return;const M=Q.M;if(NETM)return f0(t);if(!msStory(M)){f0(t);$('toast').style.opacity=0;return msShow(t,'')}f0(t);$('toast').style.opacity=0;/* the text without "talk to … again": you do not have to walk back */msFail(M,String(t).replace(/\s*\.?\s*Talk to [^.]*$/,'').replace(/^The police have you$/,'The police have you'))};
 const g0=stGo;stGo=function(M){if(MSN.wait){MSN.wait=null;MSN.ask=0;msAsk();msHide()}return g0(M)};
 const w0=stWin;stWin=function(){S.sto.fc=null;return w0()}}
XT.step.push(dt=>{const w=MSN.wait;if(!w){/* ten times or more: the buttons are also there after a new start of the game */if(frameN%60===0&&!STQ&&!NETM&&!STG.on&&S.sto.fc&&S.sto.fc[1]>=10&&!P.match&&!job){const M=stNow();if(M&&M.k===S.sto.fc[0]){MSN.wait={M,t:9,n:S.sto.fc[1]};MSN.ask=1}}return}if(P.down||P.bustT||P.busy||sheet){msAsk();return}w.t+=dt;if(STQ||stNow()!==w.M||P.match||job){MSN.wait=null;MSN.ask=0;msAsk();msHide();return}if(MSN.ask){if(w.t>4)msHide();msAsk();return}if(w.t>3.4)msTry()});
function msShow(a,b){const e=$('msF')||(()=>{const e=document.createElement('div');e.id='msF';$('app').append(e);return e})();e.innerHTML=`<b>Mission failed</b><span>${a}</span><small>${b}</small>`;e.hidden=false;e.className='';void e.offsetWidth;e.classList.add('on');if(!b)setTimeout(()=>{if(!MSN.wait||MSN.ask)msHide()},4200)}
/* ---------- it worked: a card, and below it what you got ---------- */
const MSW={L:[],r:''};
{const g0=stGift;stGift=function(k){const c0=S.cash,g=S.gar.length,e=(S.est||[]).length,r=g0(k),L=[];for(const id of(S.est||[]).slice(e)){const q=estBy(id);if(q)L.push([q.p||1e6,q.n])}for(const c of S.gar.slice(g))L.push([(CARS[c.k].p||2e4),CARS[c.k].n]);if(S.cash>c0)L.push([S.cash-c0,money(S.cash-c0)]);/* what is worth the most stands first, and there is only room for two */MSW.L=L.sort((a,b)=>b[0]-a[0]).slice(0,2).map(q=>q[1]);if(MSW.add&&MSW.L.length<2)MSW.L.push(MSW.add);MSW.r=String(r||'');return r};
 const b0=stBanner;stBanner=function(a,b,win){if(win&&/^Done: /.test(a))return msWin(a.slice(6),MSW.L.length?MSW.L:[String(MSW.r||b).replace(/^You got (?=\$)/,'')]);return b0(a,b,win)};
 const w0=stWin;stWin=function(){const Q=STQ,c0=S.cash,m=Q&&Q.M===goldJob()&&S.sto.n>=STN1;w0();if(m)msWin('The gold truck',[money(Math.max(0,S.cash-c0))])}}
function msWin(n,L){const e=$('msF')||(()=>{const e=document.createElement('div');e.id='msF';$('app').append(e);return e})();const b=$('stoB');if(b){b.classList.remove('on');b.hidden=true}e.className='w';e.innerHTML=`<b>Mission completed</b><span>${n}</span>${L.map(t=>`<small>+ <i>${t}</i></small>`).join('')}`;e.hidden=false;void e.offsetWidth;e.classList.add('on');toastT=.01;setTimeout(()=>toastT=Math.min(toastT,.01),30);clearTimeout(MSN.wt);MSN.wt=setTimeout(()=>{if(e.classList.contains('w'))msHide()},5600)}
/* ---------- a call in the middle of a job: both talk by themselves, you go on driving ---------- */
let CSPK=0;const PHC={L:null,i:0,t:0,w:'',v:null};
function phCall(w,L){phStop();Object.assign(PHC,{L,i:-1,t:1.9,w,r:0});pack('vera2').catch(()=>{});pack('more1').catch(()=>{});if(!P.car)P.hum.phone=true}
function phStop(){if(PHC.v){try{PHC.v.stop(AC.currentTime+.05)}catch(e){}PHC.v=null}if(PHC.L&&!P.car)P.hum.phone=false;PHC.L=null}
/* a voice out of the phone */
function phVoice(w,t){const c=VOX[w]&&VOX[w].l[t],n=c?c[2]:Math.max(1.4,t.length*.06);subShow({who:w,cap:1},t,n+.5,STW[w]?STW[w].n:'');if(c&&AC&&SET.voc&&AC.state==='running')lineBuf(w,c).then(b=>{if(!PHC.L)return;const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter(),q=AC.createBiquadFilter();f.type='highpass';f.frequency.value=320;q.type='lowpass';q.frequency.value=CSPK?7000:3600;PHC.q=q;PHC.g=g;s.buffer=b;g.gain.value=CSPK?1.5:.95;s.connect(f).connect(q).connect(g).connect(BUS.voc);s.start();PHC.v=s;s.onended=()=>{if(PHC.v===s)PHC.v=null}}).catch(()=>{});return n}
XT.step.push(dt=>{const c=PHC;if(!c.L)return;if(P.down||P.bustT||!STQ){phStop();return}if(c.i<0&&(c.r-=dt)<0&&c.t>.9){c.r=9;tone(425,425,.7,'sine',.05);tone(480,480,.7,'sine',.03)}if((c.t-=dt)>0)return;c.i++;const l=c.L[c.i];if(!l){tone(480,300,.16,'sine',.05);phStop();return}
 /* 1 is the other one, 0 is you. In the list the order is as they speak */c.t=(l[0]?phVoice(c.w,l[1]):say(P,l[1],Math.max(1.6,l[1].length*.06),true))+.25});
/* ---------- the people of the story are only there when there is something to do. After a job they walk away ---------- */
const WKP={},WKT={t:0};
function wkNeed(k){if(NETM)return true;const Q=STQ,q=STP[k].q;/* only when the message was there */if(!Q)return stWho()===k&&!!S.sto.m;if(Q.M.w===k)return true;const h=STHOME[k];if(h&&hyp(q.x-h[0],q.z-h[1])>3)return true;let a=null;try{a=Q.step&&Q.step.at&&Q.step.at(Q)}catch(e){}return!!a&&hyp(a.x-q.x,a.z-q.z)<3}
/* a free way along the street */
function wkWay(q){let b=null;for(const a of[q.h+PI/2,q.h-PI/2,q.h+PI*.75,q.h-PI*.75,q.h]){const f=fwd(a);let n=0;for(let i=1;i<=20;i++){const o={x:q.x+f.x*i*2,z:q.z+f.z*i*2};if(pushOut(o,.4,.3)||cars.some(c=>hyp(c.x-o.x,c.z-o.z)<2.6&&(c.park||c.mine)))break;n=i}if(!b||n>b.n+3)b={n,h:a,x:q.x+f.x*n*2,z:q.z+f.z*n*2}}return b}
function wkAnim(p,dt){const k=p.who,m=WKP[k],q=STP[k].q;if(!m||m.st!=='go'&&m.st!=='come'){p.anim=null;return}const T=m.st==='go'?m.w:q,d=hyp(T.x-m.x,T.z-m.z),stop=m.d>0||hyp(P.x-m.x,P.z-m.z)<.85&&!P.car||CALL&&CALL.p===p;if(m.d>0)m.d-=dt;
 if(!stop&&d>.12){const a=Math.atan2(T.x-m.x,T.z-m.z);m.h=turnTo(m.h,a,dt*6);const v=1.55*dt*(Math.abs(adiff(m.h,a))<.7?1:.15);m.x+=Math.sin(m.h)*Math.min(v,d);m.z+=Math.cos(m.h)*Math.min(v,d)}else if(d<=.12)m.end=1;
 p.x=m.x;p.z=m.z;p.y=footY(p);p.h=m.h;const g=p.hum.g;g.position.set(p.x,p.y,p.z);g.rotation.y=p.h;pose(p.hum,stop||d<=.12?'idle':'walk',dt,{sp:1.55})}
XT.step.push(dt=>{if((WKT.t-=dt)>0||ENDC)return;WKT.t=.25;for(const k in STP){const D=STP[k],q=D.q,r=D.r;if(!q||!r)continue;const need=wkNeed(k),m=WKP[k]||(WKP[k]={st:need?'on':'off',f:1}),live=r.live[0],d=dist(q,P);
  if(m.f){m.f=0;if(!need&&!q.gone){q.gone=true;if(r.near)emptyRoom(r)}}
  if(m.st==='on'&&!need){if(live&&live.act!=='dead'&&d<75&&live.hum.g.visible){const w=wkWay(q);Object.assign(m,{st:'go',x:live.x,z:live.z,h:live.h,w,d:1.6,end:0});r.R1=95;q.anim=live.anim=wkAnim}else{m.st='off';q.gone=true;if(r.near)emptyRoom(r)}}
  else if((m.st==='off'||m.st==='go')&&need){if(m.st==='go'){m.st='come';m.end=0}else if(d<48&&d>6){const w=wkWay(q);Object.assign(m,{st:'come',x:w.x,z:w.z,h:w.h+PI,d:0,end:0});r.R1=95;q.gone=false;q.anim=wkAnim;if(r.near)emptyRoom(r)}else{m.st='on';q.gone=false;q.anim=null;if(r.near)emptyRoom(r)}}
  else if(m.st==='go'){const e=hyp(m.x-P.x,m.z-P.z);if(e>60||m.end&&(e>16||!canSee({x:m.x,y:0,z:m.z},P,1.5,1.4))||!live){m.st='off';q.gone=true;q.anim=null;delete r.R1;if(r.near)emptyRoom(r)}}
  else if(m.st==='come'){if(m.end||!need||d>95){if(!need)continue;m.st='on';q.anim=null;delete r.R1;if(live)live.anim=null}}
  else if(m.st==='on'&&q.gone&&live===undefined&&d>30)q.gone=false}});
/* ---------- you come close: they start to talk, nothing to press ---------- */
const ATK={k:null};
XT.step.push(()=>{if(frameN%8)return;const Q=STQ,s=Q&&Q.step;if(ATK.k&&dist(STP[ATK.k].q,P)>8)ATK.k=null;if(CALL||sheet||P.car||P.busy||W.n||P.gun||P.match||gym||RACE||P.down||P.ko||P.fly||P.sit||PH.on||NETM||VC2||PHC.L||DUTY||job&&!Q)return;
 for(const k in STP){const D=STP[k],p=D.r&&D.r.live[0];if(!p||ATK.k===k||WKP[k]&&WKP[k].st!=='on')continue;if(Q?!(s&&s.talk&&Q.M.w===k):stWho()!==k||!S.sto.m)continue;if(dist(p,P)>2.9||!sameRoom(p)||Math.abs((p.y||0)-P.y)>2)continue;ATK.k=k;talkGo(p);const c=CALL;if(!c)return;quiet();c.mine=0;callSay(c.c.hi);return}});

/* ---------- a mission is a mission: nobody else writes or calls. What they wanted comes after it ---------- */
function msBusy(){return!!STQ||!!job||BG.on>0||!!BG.film||!!CKG}
const msMine=w=>w==='sec'||w==='sam'||(STQ?!!STW[w]||w==='gng':job?w==='work'||w==='unk':false);
let msQT=6;
{const m0=msg;msg=function(w,t,o={}){if(!o.me&&!NETM&&msBusy()&&!msMine(w)&&!(PH.on&&PH.app==='msg'&&PH.w===w)){const L=S.phn.hold||(S.phn.hold=[]);if(w==='bill')return;/* old news are no news */if(!L.some(q=>q[0]===w&&q[1]===t))L.push([w,t,o.s||0]);if(L.length>14)L.shift();msQT=6;return}return m0(w,t,o)}}
{const s0=msgStep;msgStep=function(dt){const L=S.phn&&S.phn.hold;if(msBusy()){msQT=Math.max(msQT,6);if(noteT>0&&(noteT-=dt)<=0)$('note').hidden=true;return}if(L&&L.length&&!CALL&&!view&&!RNG.on&&(msQT-=dt)<=0){msQT=3.5;const q=L.shift();msg(q[0],q[1],q[2]?{s:q[2]}:{})}return s0(dt)}}
