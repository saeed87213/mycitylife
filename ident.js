/* Who are you? What the police know about you: your face, your clothes, your mask, your car. Hide it and you can walk right past them.
   Also: putting the mask on and off, buying masks, and the page where you make your own person. */
if(!S.msks)S.msks=['ski'];if(!S.msk)S.msk=S.msks[0];
const IDK={face:0,top:new Set(),bot:new Set(),mask:new Set(),car:null,t:0,L:null,lt:0,near:0,free:0,key:''};
const HSF=['Side bob','Long and straight','Ponytail','Short bob','Curls','Bob with a fringe','Long and wild','Top bun','Middle bob','Long waves'],EYN=['Brown','Blue','Green','Dark brown','Grey','Hazel'];

/* ---------- what somebody can see of you right now ---------- */
function idNow(){const t=performance.now();if(IDK.L&&t-IDK.lt<220)return IDK.L;const l=look();IDK.lt=t;return IDK.L={top:[l.shirt,l.jacket,l.stripe,l.num,l.hood,l.bare,l.top0,l.long].join(),bot:[l.pants,l.shorts].join(),mask:l.mk||(l.mask?'cloth':0),hat:l.hat}}
const idMasked=()=>!!idNow().mask,idCar=()=>!!(P.car&&IDK.car&&IDK.car.c===P.car&&IDK.car.col===P.car.col);
/* how far away an officer still knows that it is you, in metres. 0: he has no idea */
function idRange(){if(NETM||P.down||P.bustT||P.fly)return 999;const n=idNow();if(P.car){const s=P.car.spec;if(s.tank||s.heli||idCar())return 999;return IDK.mask.has(n.mask)&&n.mask?16:n.mask?9:IDK.face?9:IDK.top.has(n.top)?8:0}
 let r=0;if(IDK.top.has(n.top))r=n.mask?IDK.mask.has(n.mask)?60:34:IDK.face?48:24;else if(IDK.bot.has(n.bot))r=6;if(n.mask)r=Math.max(r,IDK.mask.has(n.mask)?50:15);else if(IDK.face)r=Math.max(r,n.hat==='shades'||n.hat==='cap'?9:16);if(BAG.v)r=Math.max(r,34);if(P.gun||P.nadeOut||W.shot<2)r=Math.max(r,70);return r}
/* they see you: now they know what you look like. From far away they cannot see a face */
function idLearn(d=0){const n=idNow(),was=IDK.face+IDK.top.size+IDK.mask.size+(IDK.car?1:0);if(P.car&&!P.car.spec.tank&&!P.car.spec.heli){if(!idCar())IDK.car={c:P.car,col:P.car.col}}if(!P.car||d<11){IDK.top.add(n.top);IDK.bot.add(n.bot);if(n.mask)IDK.mask.add(n.mask);else if(d<26&&!IDK.face){IDK.face=1;if(W.n>0&&d>0)toast('They saw your face!',2)}}if(IDK.face+IDK.top.size+IDK.mask.size+(IDK.car?1:0)!==was)idHud()}
/* an officer has a clear view of you, D metres away. Does he know that it is you? While they are after you they keep their eyes on you */
function idSee(D){const r=LAST.t<1.5?999:idRange();if(D>r){if(D<26)IDK.near=2.5;return false}idLearn(D);return true}
function idForget(){IDK.face=0;IDK.top.clear();IDK.bot.clear();IDK.mask.clear();IDK.car=null;IDK.free=0;IDK.near=0;idHud()}
/* do they have nothing at all on the person they would see now? */
const idClean=()=>W.n>0&&LAST.t>1.5&&idRange()<=6;
const IDI={face:'<circle cx="12" cy="8" r="4.500"/><path d="M3.500 21a8.500 8.500 0 0 1 17 0z"/>',mask:'<path fill-rule="evenodd" d="M12 2.500c5 0 8 2.500 8 7.500 0 6-4 11.500-8 11.500S4 16 4 10c0-5 3-7.500 8-7.500zM6.800 10.200c1.500-1.300 3-1.200 4 .3-.8 1.500-3.300 1.600-4-.3zm10.400 0c-1.500-1.300-3-1.200-4 .3.800 1.500 3.300 1.600 4-.3z"/>',clo:'<path d="M8.500 3 3 6l1.800 5 2.700-1v11h9V10l2.700 1L21 6l-5.500-3a3.600 3.600 0 0 1-7 0z"/>',car:'<path fill-rule="evenodd" d="M3 17v-5l2.500-6h13L21 12v5h-1.500v2h-3v-2h-9v2h-3v-2zM5.500 11.500h13L17 8H7z"/>',bag:'<path d="M9 3h6l-1.500 3.500C18 9 20 13 20 17c0 3-2 4-4 4H8c-2 0-4-1-4-4 0-4 2-8 6.500-10.500z"/>'};
/* small signs under the stars. Bright: they know it and they can see it on you. Dark: they know it, but you do not look like that any more */
function idHud(){const e=$('idk');if(!e)return;const q=!(W.n>0)||!!P.match||NETM;let h='';if(!q){const n=idNow(),L=[];if(IDK.face)L.push(['face','Face',!n.mask]);if(IDK.mask.size)L.push(['mask','Mask',IDK.mask.has(n.mask)]);if(IDK.top.size)L.push(['clo','Clothes',IDK.top.has(n.top)]);if(IDK.car)L.push(['car','Car',idCar()]);if(BAG.v)L.push(['bag','Money bag',true]);const c=idClean();h=L.map(([k,t,on])=>`<i class="${on?'on':''}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IDI[k]}</svg>${t}</i>`).join('')+(c?'<b>They do not know you</b>':'')}if(h!==IDK.key){IDK.key=h;e.innerHTML=h;e.hidden=!h}}
function idStep(dt){maskStep(dt);if((IDK.t-=dt)<0){IDK.t=.3;IDK.L=null;if(W.n<1&&(IDK.face||IDK.top.size||IDK.car||IDK.mask.size))idForget();idHud()}if(W.n<1)return;if(IDK.near>0){IDK.near-=dt;if(idClean()&&!IDK.free&&!P.busy){IDK.free=1;toast('They do not know you. Just keep walking.',2.6)}}else if(!idClean())IDK.free=0}

/* ---------- the mask in your hands ---------- */
let MSK=null;
const maskCan=()=>S.msks.length>0&&!NETM&&!MK&&!DUTY&&!P.match&&!P.down&&!P.fly;
function maskSwap(on){const seen=W.n>0&&LAST.t<1.5;S.maskOn=on?1:0;IDK.L=null;redress();save();play('cloth',.7,1.2);if(W.n>0&&!on&&!seen)toast(IDK.face?'They already know your face':'Nobody saw your face',2);idHud();layout()}
function maskGo(on=!S.maskOn){if(MSK||OFF||!maskCan())return;if(!MASKS[S.msk])S.msk=S.msks[0];if(P.car||P.sit||P.sw||P.bed){maskSwap(on);return}MSK={on,t:0,ch:0};if(on)maskTile(S.msk);play('cloth',.4,1.4)}
function maskStep(dt){const o=MSK;if(!o)return;o.t+=dt;const u=o.t/1.05;P.hum.mka=clamp(u,.001,.999);if(!o.ch&&u>.46){o.ch=1;maskSwap(o.on)}if(u>=1||P.down||P.car){if(!o.ch)maskSwap(o.on);P.hum.mka=0;MSK=null}}
/* both hands go up to the face, hold the edge of the mask and pull */
function maskArms(h,A){const u=h.mka;if(!(u>0))return 0;const a=EASE(clamp(u/.3,0,1))*(1-EASE(clamp((u-.72)/.28,0,1))),b=Math.sin(clamp((u-.3)/.4,0,1)*PI);for(let i=0;i<2;i++){A[i][0]=mix(A[i][0],-1.42-.34*b,a);A[i][1]=mix(A[i][1],-.12-.06*b,a);A[i][2]=mix(A[i][2],2.18+.06*b,a)}return a}

/* ---------- the page with masks: in the shop and at home ---------- */
function maskPage(shop,at,B){view={front:P,d:1.2,y:1.6};const L=Object.keys(MASKS).filter(k=>shop||S.msks.includes(k));if(!L.length)return showcase({...B,name:'No masks yet',text:'City Clothes sells them.'},1);let i=typeof at==='number'?at:Math.max(0,L.indexOf(S.msk));i=clamp(i,0,L.length-1);const k=L[i],M=MASKS[k],own=S.msks.includes(k),now=S.msk===k,go=d=>{sfx.cloth();maskPage(shop,(i+d+L.length)%L.length,B)};redress({mk:k});
 showcase({...B,name:M.n,text:M.d,count:`${i+1} of ${L.length}`,price:own?'':money(M.p),buy:!own?'Buy':now&&S.maskOn?'Take it off':'Wear it',more:own&&!now?[['Take it with me',()=>{S.msk=k;save();toast(M.n+' is in your pocket',1.4);maskPage(shop,i,B)}]]:[],left:[['You have',S.msks.length+' of '+Object.keys(MASKS).length],['Hides',M.half?'Half the face':M.full?'The whole head':'The face'],['In your pocket',MASKS[S.msk]?MASKS[S.msk].n:'Nothing']],prev:()=>go(-1),next:()=>go(1),go(){if(!own){if(!spend(M.p))return;S.msks.push(k);S.msk=k;sfx.good();toast('Press Mask when you need it',1.8)}else if(now&&S.maskOn)S.maskOn=0;else{S.msk=k;S.maskOn=1}save();sfx.cloth();IDK.L=null;maskPage(shop,i,B)}},1)}

/* ---------- make your own person ---------- */
const MKP={tab:'body',set:null,z:0};
const mkCan=k=>S.own.includes(k)||!S.made&&FRESH&&ITEMS[k].p<=60&&!ITEMS[k].fan,mkList=c=>Object.keys(ITEMS).filter(k=>ITEMS[k].c===c&&k!=='sx'&&k!=='f6'&&mkCan(k)),mkMasks=()=>Object.keys(MASKS).filter(k=>S.msks.includes(k)||!S.made&&MASKS[k].p<=180);
const BUILD=[['Slim',12,10],['Normal',22,18],['Strong',16,46],['Round',74,22]];
const mkTabs=[['body','Body'],['face','Face'],['hair','Hair'],['clo','Clothes'],['mask','Mask']];
/* every line: name, how many, which one now, what it is called, choose */
function mkRows(){const cl=(n,c)=>{const L=mkList(c),i=Math.max(0,L.indexOf(S.wear[c]));return[n,L.length,i,ITEMS[L[i]]?ITEMS[L[i]].n:'',j=>{S.wear[c]=L[j]}]},hs=S.fem?HSF:HSN,hI=S.fem?HCW:HCM,hP=Math.max(0,hI.indexOf(hsOk(S.fem,S.hs)));
 if(MKP.tab==='body')return[['I am',2,S.fem?1:0,S.fem?'A woman':'A man',j=>{S.fem=j;S.hs=j?1:0}],['Skin',SKIN.length,S.skin??1,['Light','Warm','Tan','Brown','Dark'][S.skin??1],j=>{S.skin=j}],...(FRESH&&!S.made?[['Build',4,MKP.b??1,BUILD[MKP.b??1][0],j=>{MKP.b=j;S.fat=BUILD[j][1];S.muscle=BUILD[j][2]}]]:[])];
 if(MKP.tab==='face')return[['Face',6,S.face??0,'Face '+((S.face??0)+1),j=>{S.face=j}],['Eyes',EYN.length,S.eye??0,EYN[S.eye??0],j=>{S.eye=j}],...(S.fem?[]:[['Beard',BDN.length,S.beard??1,BDN[S.beard??1],j=>{S.beard=j}]])];
 if(MKP.tab==='hair')return[['Style',hI.length,hP,hs[hI[hP]],j=>{S.hs=hI[j]}],['Color',HCN.length,S.hair??0,HCN[S.hair??0],j=>{S.hair=j}]];
 if(MKP.tab==='clo')return[cl('Top','s'),cl('Bottom','p'),cl('Shoes','f'),cl('Hat','h')];
 const L=mkMasks(),i=Math.max(0,L.indexOf(S.msk));return[['Mask',L.length,i,L.length?MASKS[L[i]].n:'No mask',j=>{S.msk=L[j]}]]}
const mkArr=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M15 4 7 12l8 8':'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
PGS.me=()=>`<h2>${S.made?'Your character':'Make your character'}</h2><div class="mk-t">${mkTabs.map(([k,n])=>`<button data-go="mk_t_${k}" class="${MKP.tab===k?'on':''}">${n}</button>`).join('')}</div><div class="mk-r">${mkRows().map(([n,c,i,v],r)=>`<p><small>${n}</small><button data-go="mk_${r}_-1" aria-label="${n}: before">${mkArr(-1)}</button><b>${v}</b><button data-go="mk_${r}_1" aria-label="${n}: next">${mkArr(1)}</button></p>`).join('')}${MKP.tab==='mask'?`<em>${MASKS[S.msk]?MASKS[S.msk].d:''} You carry it with you. Press Mask to put it on.</em>`:''}</div><div class="st-f"><button class="y" data-go="mk_ok">${MKP.next?'Start':'Done'}</button><button data-go="mk_any">Surprise me</button></div>${back('mode')}`;
const mkLook=()=>look({...(MKP.tab==='mask'&&MASKS[S.msk]?{mk:S.msk}:{mk:0}),...(MKP.tab==='hair'||MKP.tab==='face'?{hat:0}:{}),vest:0});
function mkShow(){dress(STG.hum,mkLook(),true);drawStart()}
STG_GO.me=()=>{MKP.next=0;MKP.tab='body';goPage('me');mkShow()};
{const go0=STG_GO.mode;STG_GO.mode=()=>{go0();dress(STG.hum,look(),true)}}
function mkAct(a){const q=a.slice(3);if(q==='ok'){for(const c in S.wear)if(!S.own.includes(S.wear[c]))S.own.push(S.wear[c]);if(!S.msks.includes(S.msk))S.msks=[S.msk];S.made=1;save();sfx.good();if(MKP.next){dress(STG.hum,look(),true);goOffline()}else STG_GO.mode();return}
 if(q==='any'){const R=n=>Math.floor(rnd(n));S.fem=R(2);S.skin=R(SKIN.length);S.face=R(6);S.eye=R(EYN.length);S.hs=pick(S.fem?HCW:HCM);S.hair=R(rnd()<.8?6:HCN.length);S.beard=R(BDN.length);for(const c of['s','p','f','h']){const L=mkList(c);if(L.length)S.wear[c]=pick(L)}const L=mkMasks();if(L.length)S.msk=pick(L);mkShow();return}
 if(q.startsWith('t_')){MKP.tab=q.slice(2);STG.h=MKP.tab==='body'||MKP.tab==='clo'?-.35:.02;mkShow();return}const[r,d]=q.split('_').map(Number),w=mkRows()[r];if(w&&w[1]){w[4]((w[2]+d+w[1])%w[1]);mkShow()}}
/* the picture comes closer when you look at the face */
{const st0=stageStep;stageStep=function(dt){st0(dt);const T1=STG.pg==='me'?{face:1,hair:1,mask:1,clo:.12}[MKP.tab]||0:0;MKP.z=mix(MKP.z,T1,Math.min(1,dt*5));const z=MKP.z;if(z<.004)return;const D=mix(3.3,1.22,z),a=.12+Math.sin(STG.t*.14)*.05;cam.setViewOffset(VW,VH,-VW*.235,0,VW,VH);cam.position.set(Math.sin(a)*D,mix(1.32,1.72,z),Math.cos(a)*D);cam.lookAt(0,mix(1.02,1.665,z),0);cam.updateProjectionMatrix()}}
/* the first time you play you make your person first */
{const go0=goOffline;goOffline=async function(){if(!S.made&&!started){MKP.next=1;MKP.tab='body';goPage('me');mkShow();return}return go0()}}
PGS.mode=()=>`<h2>How do you want to play?</h2><div class="st-m"><button data-go="off"><b>Offline mode</b><small>Your city, your home, your money</small></button><button data-go="srv"><b>Online mode</b><small>Two teams, one giant bank. Fight other players</small></button><button data-go="me"><b>Your character</b><small>Face, hair, clothes and mask</small></button></div>${back('home')}`;
