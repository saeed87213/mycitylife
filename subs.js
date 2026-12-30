/* Subtitles. Everything somebody says goes through voice(), so everything can be read: "Name: text".
   SET.sb = {on, n: with names, f: letters 0-2, s: size 0-2, c: color 0-4}. The page opens before you play for the first time. */
const SBF=[['Modern','Rubik,sans-serif'],['Book','"Lora",Georgia,"Times New Roman",serif'],['Comic','"Patrick Hand","Comic Sans MS",cursive']],SBS=[['Small',15],['Medium',19],['Large',25]],
 /* text, name of others, your name, line around the letters */SBC=[['White','#ffffff','#ffb14a','#63cdff','#000'],['Yellow','#ffe14a','#ffffff','#63cdff','#000'],['Black','#0b0f13','#b3300b','#0b57b5','#fff'],['Blue','#8fdcff','#ffb14a','#a6ff8a','#000'],['Green','#9dff9a','#ffffff','#ffd24a','#000']];
const SB0={on:1,n:1,f:0,s:1,c:0},sbo=()=>({...SB0,...(SET.sb&&typeof SET.sb==='object'?SET.sb:{})});
/* people have names now. The same person always has the same one */
const NMM='Marcus Leo Omar Jake Carlos Tyler Hassan Victor Danny Andre Luis Kevin Sergio Theo Malik Ryan Diego Frank Oscar Ali Bruno Jamal Eddie Paul Mateo Karim Will Tony Max Ray'.split(' '),NMF='Maya Lena Rosa Chloe Amira Jade Sofia Tina Grace Bella Yasmin Kate Luna Vera Nora Carmen Zoe Leila Emma Ruby Dana Mia Clara Ivy Sara Alice Hana Eva Nadia June'.split(' '),
 NMK='Miller Hayes Brooks Stone Rivera Cole Foster Grant'.split(' ');
const VNM={jb0:'Gino',jb1:'Rosa',jb2:'Walter',jb3:'Nadia',jb4:'Captain Reed',jb5:'Doctor Lind',jb6:'Your coach',jb7:'Your coach',jb8:'Officer Cole',d5:'Little boy',d1:'Mother',dk:'Strange man',d4:'Thief',farm:'Farmer',ann:'Announcer',bre:'Referee',bco:'Your coach',hz:'Driver'};
function nameOf(o){if(!o)return'';if(o===P)return clean(SET.nm)||'You';const w=String(o.who||'');if(VNM[w])return VNM[w];if(CALL&&!CALL.p&&CALL.who&&w===CALL.who.who)return CALL.c.n;if(STW[w])return STW[w].n;if(w.slice(0,3)==='pl_')return PAL[w.slice(3)].n;if(MYS[w])return MYS[w].n;if(o===P.cap)return'Pilot';if(w==='disp')return'Police radio';if(w==='heli')return'Police helicopter';if(SAMP.q&&w===SAMP.q.who)return'Sam';const i=wNum(w);if(w[0]==='k'&&w.length===2)return'Officer '+NMK[i%8];if(w[0]==='g'&&w[1]!=='z')return'Guard';if(w[0]==='r')return'Reporter';if(o.hum&&o.hum.L){const L=o.hum.L.fem?NMF:NMM;return L[(i*7+w.charCodeAt(0)*5+(w.charCodeAt(1)>>5)*11)%L.length]}return'Somebody'}
const SUBS=[];
function subStyle(e,q=sbo()){const c=SBC[q.c]||SBC[0],o=c[4];e.style.cssText=`--sn:${c[2]};--sm:${c[3]};color:${c[1]};font-family:${(SBF[q.f]||SBF[0])[1]};font-size:${(SBS[q.s]||SBS[1])[1]}px;text-shadow:-1px -1px 0 ${o},1px -1px 0 ${o},-1px 1px 0 ${o},1px 1px 0 ${o},0 2px 5px ${o}${o==='#000'?'':'c'}`}
const subLine=(n,me,t)=>`<p>${sbo().n&&n?`<b class="${me?'m':''}" translate="no"><bdi>${n}</bdi>:</b> `:''}<span>${t}</span></p>`;
function subDraw(){const e=$('sub');e.hidden=!SUBS.length;if(!SUBS.length)return;subStyle(e);e.innerHTML=SUBS.map(s=>subLine(s.n,s.me,s.x)).join('')}
/* at most two lines at once: who speaks now, and who spoke before */
function subShow(o,txt,t,n){if(!txt||!sbo().on)return;const i=SUBS.findIndex(s=>s.o===o),q={o,n:n??nameOf(o),me:o===P,x:TRL(txt),t,p:0};if(i>=0)SUBS.splice(i,1);SUBS.push(q);if(SUBS.length>2)SUBS.shift();subDraw()}
function subHush(){if(SUBS.length){SUBS.length=0;subDraw()}}
function subStep(dt){let c=0;for(let i=SUBS.length;i--;)if((SUBS[i].t-=dt)<=0){SUBS.splice(i,1);c=1}if(c)subDraw()}
{const v0=voice;voice=function(o,txt,loud){const was=voxBusy()&&!loud,len=v0(o,txt,loud);if(NETM||!txt)return len;const d=o===P.car||o===P?0:dist(o,P);if(d<=(loud?16:HEAR)&&!(was&&SUBS.length))subShow(o,txt,Math.max(len+.3,1.1+txt.length*.045));return len};
 /* the white bubble is only there when you cannot hear or read it another way */
 const s0=say;say=function(o,txt,t=2,loud=false){if(NETM||o===P.car)return s0(o,txt,t,loud);if(o!==P.car&&dist(o,P)>SEE)return 0;const d=voice(o,txt,loud);if(d)t=d+.35;if(o.hum)o.hum.talk=t;const heard=d&&AC&&AC.state==='running'&&SET.voc;if(!sbo().on&&!heard){const el=document.createElement('div'),old=says.find(s=>s.o===o);if(old){old.el.textContent=TRL(txt);old.t=t;return t}if(says.length>4)return t;el.className='say';el.textContent=TRL(txt);el.style.display='none';$('says').append(el);says.push({o,el,t})}return t};
 const c0=capSay;capSay=function(who,txt){c0(who,txt);if(!NETM&&txt){if(sbo().on)subShow({who,cap:1},txt,Math.max(3,1.2+txt.length*.05),who==='disp'?'Police radio':'Police helicopter');$('cap').hidden=true}};
 const q0=quiet;quiet=function(){q0();subHush()}}
/* ---------- the page before the game ---------- */
const sbRows=()=>{const q=sbo(),r=[['Language',LANGS.length,Math.max(0,LANGS.findIndex(l=>l[0]===LG.k)),LANGS.find(l=>l[0]===LG.k)[1],j=>langSet(LANGS[j][0])],['Subtitles',2,q.on?0:1,q.on?'On':'Off',j=>sbSet({on:j?0:1})]];if(!q.on)return r;return[...r,['Names',2,q.n?0:1,q.n?'With names':'Without names',j=>sbSet({n:j?0:1})],['Letters',3,q.f,SBF[q.f][0],j=>sbSet({f:j})],['Size',3,q.s,SBS[q.s][0],j=>sbSet({s:j})],['Color',5,q.c,SBC[q.c][0],j=>sbSet({c:j})]]};
function sbSet(o){SET.sb={...sbo(),...o};saveSet()}
const sbTry=()=>{const e=document.createElement('div');subStyle(e);return `<div class="sb-try" style='${e.style.cssText.replace(/'/g,'"')}'>${subLine(clean(SET.nm),1,TRL("Hey, what's up?"))}${subLine('Sam',0,TRL("Hey neighbor! Beautiful day, huh? Okay, it's always a beautiful day."))}</div>`};
PGS.sub=()=>{const q=sbo();return `<h2>Subtitles</h2><div class="mk-r">${sbRows().map(([n,c,i,v],r)=>`<p><small>${n}</small><button data-go="sb_${r}_-1" aria-label="${n}: before">${mkArr(-1)}</button><b${n==='Language'?' translate="no"':''}>${v}</b><button data-go="sb_${r}_1" aria-label="${n}: next">${mkArr(1)}</button></p>`).join('')}</div><div class="st-f"><button class="y" data-go="sb_ok">Start</button><button data-go="sb_nm"><span>Your name</span>: <b translate="no">${clean(SET.nm)}</b></button></div>${q.on?sbTry():''}`};
Object.assign(STG_GO,{sb_nm(){askText('Your name',clean(SET.nm),'sub',v=>{SET.nm=clean(v)||SET.nm;saveSet();goPage('sub')})},sb_ok(){sbSet({});SET.sbok=1;saveSet();sfx.good();const f=STG.sbNext;STG.sbNext=null;f?f():STG_GO.mode()},sub(){goPage('sub')}});
$('start').addEventListener('click',e=>{const b=e.target.closest('[data-go^="sb_"]');if(!b||STG.sc)return;const m=b.dataset.go.match(/^sb_(\d)_(-?1)$/);if(!m)return;const w=sbRows()[+m[1]];w[4]((w[2]+ +m[2]+w[1])%w[1]);drawStart()},true);
for(let r=0;r<6;r++)for(const d of[-1,1])STG_GO[`sb_${r}_${d}`]=()=>{};
{const g0=goOffline;goOffline=async function(){if(S.made&&!SET.sbok&&!started){STG.sbNext=goOffline;goPage('sub');return}return g0()};
 const o0=goOnline;goOnline=async function(t){return o0(t)}}
/* the same in the phone */
const sbPhone=()=>{const q=sbo(),L=a=>a.map((n,i)=>[i,n[0]]);return seg('Subtitles','sbon',[[1,'On'],[0,'Off']],q.on)+(q.on?seg('Names','sbn',[[1,'On'],[0,'Off']],q.n)+seg('Letters','sbf',L(SBF),q.f)+seg('Size','sbs',L(SBS),q.s)+seg('Color','sbc',L(SBC),q.c):'')};
const lgPhone=()=>`<div class="sb" translate="no">${LANGS.map(l=>`<button data-p="lg:${l[0]}" class="${LG.k===l[0]?'y':''}" dir="auto">${l[1]}</button>`).join('')}</div>`;
{const t0=phoneTap;phoneTap=function(a,v){if(/^sb(on|n|f|s|c)$/.test(a)){sbSet({[a.slice(2)]:+v});sfx.tap();subShow(P,"Hey, what's up?",2.6);return phoneDraw()}if(a==='lg'){sfx.tap();langSet(v,()=>phoneDraw());return phoneDraw()}return t0(a,v)}}
