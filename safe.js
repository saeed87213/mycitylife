/* ================= The game keeps going =================
   One broken part must never stop the whole city: every part runs on its own, a part that fails rests for a moment and tries again.
   When a player is stuck in a broken game or sheet, he is taken out of it. When the phone takes the graphics away (little memory, another
   app), the game saves, starts again by itself and puts you back where you were. */
const SFE={L:[],bad:0,res:0,lost:0};
/* remember what happened, so it can be repaired */
function oops(e,w){const s=String(e&&e.message||e).slice(0,120),q=String(e&&e.stack||'').match(/([\w]+\.js):(\d+)/),k=(w||'')+' '+(q?q[1]+':'+q[2]:'')+' '+s,o=SFE.L.find(x=>x.k===k);if(o){o.n++;return}SFE.L.push({k,n:1,at:Date.now()});if(SFE.L.length>12)SFE.L.shift();if(errN++<12)console.error(e);try{localStorage.setItem('mcl-err',JSON.stringify(SFE.L))}catch(x){}}
/* runs a list of parts */
function runAll(L,dt){for(let i=0;i<L.length;i++){const f=L[i];if(f.off>0){f.off-=dt;continue}try{f(dt);if(f.e)f.e=Math.max(0,f.e-.02)}catch(e){oops(e,'part '+i);f.e=(f.e||0)+1;if(f.e>12){f.e=6;f.off=4;rescue(1)}}}}
/* out of everything that can hold you */
function rescue(soft){const t=f=>{try{f()}catch(e){}};if(typeof ARM!=='undefined'&&ARM.on){t(()=>{ARM.G=ARM.G||{s:0,d:1};arEnd()});ARM.on=0;t(()=>scene.remove(ARM.m,ARM.deck));t(()=>$('app').classList.remove('arcm'));P.busy=false;view=null;toast('The machine is broken. Try another one',2)}
 if(soft)return;SFE.res++;t(()=>close());t(()=>gym&&gymEnd());t(()=>BXF.on&&bxEnd());t(()=>FRI.ride&&frOut());gym=null;view=null;P.busy=false;P.grab=null;P.watch=null;P.bed=null;P.steal=null;P.dig=null;P.ko=0;P.sit=null;if(typeof CKG!=='undefined'&&CKG){t(()=>scene.remove(CKG.g));CKG=null}t(()=>barShow(false));t(()=>layout())}
/* the picture is gone: save, and come back */
const BACKK='mcl-back';
function comeBack(){try{save()}catch(e){}try{const on=!!(P.hum&&started===1),o={t:Date.now(),on:on?1:0,x:P.x,z:P.z,y:P.y,h:P.h,n:(SFE.nb||0)+1};if(on&&typeof FRI!=='undefined'&&FRI.sv&&FRI.rm){o.sv=FRI.sv;o.pw=FRI.pw||''}sessionStorage.setItem(BACKK,JSON.stringify(o))}catch(e){}halted=true;const go=()=>location.reload();$('boot').hidden=false;$('bootT').textContent=TRL('One moment, the picture comes back…');$('lb').hidden=true;$('play').hidden=false;$('play').textContent=TRL('Play');$('play').onclick=go;if(!document.hidden)setTimeout(go,900);else document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(go,300)})}
function ctxGuard(){cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(SFE.lost++)return;setTimeout(comeBack,60)},false)}
/* the last script makes the city, so this waits until the first page */
function backHook(){const b0=bootCity;bootCity=async function(p){await b0(p);const o=SFE.to;SFE.to=null;if(!o||!(Math.abs(o.x)<4e3)||!(Math.abs(o.z)<4e3))return;try{if(o.x<-700||o.y<-1||o.y>60)return;P.x=o.x;P.z=o.z;P.h=yaw=o.h||0;pushOut(P,.4,Math.max(0,o.y));P.y=standY(P.x,P.z,o.y+.6);if(!isFinite(P.y))P.y=0;P.v=P.vy=0;camP.set(P.x,P.y+3,P.z+4)}catch(e){oops(e,'back')}}}
{const s0=startMenu;startMenu=async function(){ctxGuard();backHook();await s0();let o=null;try{o=JSON.parse(sessionStorage.getItem(BACKK)||'null');sessionStorage.removeItem(BACKK)}catch(e){}if(!o||!o.on||!(Date.now()-o.t<9e5)||o.n>3)return;SFE.nb=o.n;SET.sbok=1;S.made=1;setTimeout(()=>SFE.nb=0,12e4);SFE.to=o;/* a lighter picture needs less memory */if(SET.gfx==='auto'&&(SET.level|0)<2){SET.level=(SET.level|0)+1;saveSet()}
 if(o.sv){try{await new Promise(r=>{let n=0;const f=()=>NET.room||n++>40?r():setTimeout(f,150);NET.open();f()});if(NET.room)return frJoin(o.sv,o.pw)}catch(e){}}goOffline()}}
addEventListener('error',e=>{if(e&&e.error)oops(e.error,'page')});addEventListener('unhandledrejection',e=>{const r=e&&e.reason;if(r instanceof Error&&!/abort|network|fetch|load|play\(\)/i.test(r.name+r.message))oops(r,'later')});
/* the black curtain must always open again: after 9 seconds without a reason it goes away by itself */
let fdN=0;setInterval(()=>{const f=$('fade');if(document.hidden||f.style.opacity!=='1'||typeof P==='undefined'||P.down||DIE.on||FL.on){fdN=0;return}if(++fdN<9)return;fdN=0;f.style.opacity=0;f.textContent='';P.busy=false;P.bustT=0;try{layout()}catch(e){}oops(new Error('curtain stayed closed'),'fade')},1000);
/* loading must never just sit there: if it is stuck, say so and say why */
const LDK='mcl-ld';let LERR='',ldN=0,ldBox=null,ldWait=false,ldMine=false,ldOld=null;
try{ldOld=JSON.parse(localStorage.getItem(LDK)||'null')}catch(e){}
addEventListener('error',e=>{if(e&&e.message)LERR=String(e.message).slice(0,140)+' ('+String(e.filename||'').split('/').pop()+':'+(e.lineno||0)+')'});
addEventListener('unhandledrejection',e=>{const r=e&&e.reason,q=String(r&&r.stack||'').match(/([\w]+\.js):(\d+)/);if(r instanceof Error)LERR=String(r.message).slice(0,140)+(q?' ('+q[1]+':'+q[2]+')':'')});
function ldPct(){const e=document.getElementById('lb2'),m=e&&e.firstChild&&String(e.firstChild.style.transform).match(/[\d.]+/);return m?Math.round(m[0]*100):0}
function ldShow(title,why,again){if(ldBox)ldBox.remove();const d=ldBox=document.createElement('div'),add=(tag,txt,css)=>{const x=document.createElement(tag);x.textContent=txt;x.style.cssText=css;d.appendChild(x);return x};
 d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#0f1f2ef5;color:#fff;border-radius:16px;padding:12px 14px;font:600 14px/1.35 sans-serif';
 add('div',title,'font-weight:800;font-size:16px');add('div','Take a picture of this and send it to Claude.','opacity:.85');add('div',why+' | screen '+innerWidth+'x'+innerHeight,'font-size:12px;margin:6px 0;word-break:break-word;color:#ffd24a');
 const css='min-height:44px;padding:0 18px;margin-right:10px;border:0;border-radius:22px;font:800 15px sans-serif';
 if(again)add('button','Try again',css).onclick=()=>location.reload();add('button','Close',css).onclick=()=>{d.remove();ldBox=null;ldWait=true};document.body.appendChild(d)}
/* every step of loading is written down at once: a phone that closes the page gives no time for anything else */
window.ldNote=v=>{try{ldMine=true;localStorage.setItem(LDK,JSON.stringify({p:Math.round(v*100),e:LERR}))}catch(e){}};
setInterval(()=>{try{if(typeof STG==='undefined'||typeof started==='undefined')return;
 if(!started||!STG.on){ldN=0;if(started&&ldMine){ldMine=false;localStorage.removeItem(LDK);if(ldBox){ldBox.remove();ldBox=null}}
  else if(STG.on&&ldOld&&!ldBox&&!ldWait){ldShow('Last time the city did not finish loading','stopped at '+ldOld.p+'% | '+(ldOld.e||'no error saved'),false);ldOld=null}return}
 if(document.hidden)return;ldN++;ldMine=true;localStorage.setItem(LDK,JSON.stringify({p:ldPct(),e:LERR}));
 if(!ldBox&&!ldWait&&((ldN>=8&&LERR)||ldN>=60))ldShow('The city is not loading','stuck at '+ldPct()+'% | '+(LERR||'no error, only very slow'),true)}catch(e){}},1000);
