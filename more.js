/* One place where all the newer parts of the city hang themselves in: things to press, buttons, things that happen every moment.
   XT.top: before everything else (return null = no button at all, undefined = not mine). XT.ctx: on foot and free. XT.car: in your car.
   XT.btn: the big buttons, returns a list or nothing. XT.do: what the buttons do. XT.tap: what a tap on the phone does. XT.step: every moment */
const XT={top:[],ctx:[],car:[],btn:[],do:{},tap:{},step:[],pins:[],dots:[],init:[]};
const xCtx=L=>{for(const f of L){const q=f();if(q!==undefined)return q}return undefined},xBtns=()=>{for(const f of XT.btn){const q=f();if(q)return q}return null},xStep=dt=>runAll(XT.step,dt);
{const t0=phoneTap;phoneTap=function(a,v){const f=XT.tap[a];if(!f)return t0(a,v);sfx.tap();f(v)}}
{const s0=stoInit;stoInit=function(){s0();for(const f of XT.init)f()}}
/* a pose you do for a while: wave, cheer, dance. It ends when you walk */
/* things where you stand still but the stick moves something else */const stkOn=()=>!sheet&&!!(typeof ARM==="object"&&ARM.on||BLM&&BLM.site==='lot'||P.boat&&!FSH.on||DV.on||BXF.on);
const EMO={p:null,t:0};function emoGo(p,t=3){if(P.car||P.sw||P.v>1)return;EMO.p=p;EMO.t=t}
{const p0=pose;pose=function(h,p,dt,o){if(EMO.p&&h===P.hum&&p==='idle')p=EMO.p;return p0(h,p,dt,o)}}
XT.step.push(dt=>{if(EMO.p&&((EMO.t-=dt)<0||P.v>1.2||P.car||P.down))EMO.p=null});
/* asks for some words, with the real keyboard */
function xType(title,val,f,max=60){if(sheet)close();typeBox(title,val||'',{max},v=>{if(v)f(v)})}
