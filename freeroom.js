/* Playing together outside Claude: every player sends where he is through free public message servers.
   It gives the game the same "room" it had before, so nothing else in the game changes. */
(()=>{if(window.claude&&window.claude.use)return;
const BASE='mycitylife-q7v3k9x2/',URLS=window.FREE_URLS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],ME=Math.random().toString(36).slice(2,10);
let cl=null,opening=null;const rooms=new Map();
function open(){if(opening)return opening;cl=URLS.map(u=>{const c=mqtt.connect(u,{clientId:'mcl'+ME+Math.random().toString(36).slice(2,6),clean:true,reconnectPeriod:3000,connectTimeout:8000,keepalive:30});
  c.on('connect',()=>{for(const r of rooms.values())r.sub(c)});c.on('message',(t,m)=>{const k=t.slice(BASE.length).split('/'),r=rooms.get(k[0]);if(r&&k[1]!==ME)r.hear(k[1],m.toString())});c.on('error',()=>{});return c});
 return opening=new Promise((ok,no)=>{let n=0;const to=setTimeout(()=>{opening=null;cl.forEach(c=>c.end(true));no(Object.assign(new Error('no server'),{code:'no_server'}))},12000);
  cl.forEach(c=>c.once('connect',()=>{if(!n++){clearTimeout(to);ok()}}))})}
function room(name){let mine={},seq=0,last=0,tm=0,gone=false;const P=new Map(),F=[];let fireT=0;
 const send=text=>{for(const c of cl)if(c.connected)c.publish(BASE+name+'/'+ME,text,{qos:0})};
 const push=()=>{tm=0;if(gone)return;last=Date.now();send(JSON.stringify({s:++seq,p:mine}))};
 const soon=()=>{if(!tm)tm=setTimeout(push,Math.max(0,85-(Date.now()-last)))};
 const list=()=>[{peer:ME,presence:mine,sameTab:false,isSelf:true},...[...P].map(([id,o])=>({peer:id,presence:o.p,sameTab:false}))];
 const fire=()=>{if(!fireT)fireT=setTimeout(()=>{fireT=0;if(!gone){const l=list();for(const f of F)f({peers:l})}},30)};
 const R={sub(c){c.subscribe(BASE+name+'/+',{qos:0},()=>{seq++;soon()})},
  hear(id,text){if(gone||text.length>9000)return;let m;try{m=JSON.parse(text)}catch(e){return}if(!m)return;if(m.bye){if(P.delete(id))fire();return}if(typeof m.s!=='number'||!m.p||typeof m.p!=='object')return;let o=P.get(id);if(!o){if(P.size>=40)return;o={s:0,p:{}};P.set(id,o);soon()}o.at=Date.now();if(m.s<=o.s)return;
   /* what did not change stays the same thing, so the game does not read it again */const p={};for(const k in m.p)p[k]=k in o.p&&JSON.stringify(o.p[k])===JSON.stringify(m.p[k])?o.p[k]:m.p[k];o.s=m.s;o.p=p;fire()}};
 const beat=setInterval(()=>{if(Date.now()-last>1900)push();for(const[id,o]of P)if(Date.now()-o.at>15000){P.delete(id);fire()}},1000);
 const bye=()=>{if(!gone)send('{"bye":1}')};addEventListener('pagehide',bye);
 const api={presence(patch){for(const k in patch)if(patch[k]===null)delete mine[k];else mine[k]=patch[k];soon();fire();return Promise.resolve()},peers:list,onPeers(f){F.push(f);fire()},
  leave(){bye();gone=true;clearInterval(beat);clearTimeout(tm);removeEventListener('pagehide',bye);rooms.delete(name);for(const c of cl)if(c.connected)c.unsubscribe(BASE+name+'/+');return Promise.resolve()}};
 rooms.set(name,R);for(const c of cl)if(c.connected)R.sub(c);return{R,api}}
let main=null;
window.claude={use:async n=>{if(n!=='room')return null;try{await open()}catch(e){return null}if(!main){main=room('lobby').api;main.join=async name=>{const id=String(name).replace(/[^a-z0-9-]/gi,'');const old=rooms.get(id);if(old)old.api.leave();const r=room(id);r.R.api=r.api;return r.api}}return main}};
})();
