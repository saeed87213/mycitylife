/* Playing with other people. Everybody sends where they are and what they do about 12 times a second, and draws the others a
   blink later so they move smoothly. The person who was here first also runs the police and the computer players. */
const NMAX=12,NEVERY=.082,NLATE=150,NGUN=Object.keys(GUNS),nowMs=()=>performance.now(),fin=(v,d=0)=>typeof v==='number'&&isFinite(v)?v:d,r1=v=>Math.round(v*10),r2=v=>Math.round(v*100);
const hash=s=>{let a=0x811c9dc5,b=5381;for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=Math.imul(b,33)^s.charCodeAt(i)}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const PUBS=['Harbor','Sunset','Palm Beach','Downtown','Old Town','Neon Street','Desert','Night City'].map((n,i)=>({id:'pub'+(i+1),name:n,lock:'',pub:1}));
const NOROOM=c=>`<b>Online can't connect here.</b><br>Check your internet, then close the game completely and open it again.<small> Code ${c}</small>`,NOWRITE=c=>`<b>Almost there!</b><br>The owner has to give you one more right: open Share, tap “Commenter” next to your name and choose “Editor”.<br>Then close the game completely and open it again from your invitation.<small> Code ${c}</small>`;
const NET={state:'off',why:'',room:null,rm:null,sv:PUBS[0],lp:[],id:hash(String(Math.random())+Date.now()).slice(0,5),born:Date.now(),t:0,ev:[],seq:1,hit:{},pl:new Map(),host:true,hostId:'',solo_:false,on:false,
 async open(){if(this.room){this.state='ok';this.lobby();return}if(this.state==='wait')return;this.state='wait';this.w0=nowMs();drawStart();let r=null;try{r=await linkOpen()}catch(e){LNK.code+=' '+clean(e&&(e.code||e.message),20)}
  const bad=e=>{this.room=null;if(!this.on){this.state='none';this.why=LNK.db&&!LNK.w?NOWRITE(LNK.code):NOROOM(LNK.code+(e?' '+clean(e.code,16):''));drawStart()}};if(!r)return bad();this.room=r;try{r.onPeers(c=>{this.lp=c.peers},bad)}catch(e){return bad(e)}this.state='ok';this.lobby();drawStart()},
 /* what everybody in the start menu can see: which server you are on */
 lobby(){if(!this.room)return;const s=this.on||this.rm?this.sv:null;this.room.presence({sv:s?[s.id,s.name,s.lock||'',s.o|0]:null,id:this.id}).catch(()=>{})},
 servers(){const n={},L=PUBS.map(s=>({...s,n:0}));for(const p of this.lp){const s=p.presence&&p.presence.sv;if(!Array.isArray(s)||p.sameTab)continue;const id=String(s[0]).slice(0,12);let q=L.find(x=>x.id===id);if(!q&&!/^pub/.test(id)){q={id,name:clean(s[1],22)||'Server',lock:typeof s[2]==='string'?s[2].slice(0,20):'',n:0,own:1,o:Number.isInteger(s[3])?s[3]&3:0};L.push(q)}if(q)q.n++}void n;return L.sort((a,b)=>(b.n>0)-(a.n>0)||(b.own|0)-(a.own|0)||b.n-a.n)},
 check:(s,pw)=>hash('check'+s.id+pw)===s.lock,
 create(name,pw,o=0){const id=hash(name+Math.random()+Date.now()).slice(0,8);const s={id,name:clean(name,22),lock:pw?hash('check'+id+pw):'',own:1,o};svSave(s,pw);STG.new=null;this.join(s,pw)},
 async join(s,pw){STG.tip='Finding the other players…';goPage('load',clean(s.name,22));prog(.3);try{const rm=await this.room.join((s.pub?'mcl-':'mcp-')+(pw?hash(s.id+'|'+pw):s.id)+'-v1');this.rm=rm;this.sv=s;rm.onPeers(c=>this.hear(c.peers),()=>this.lost());rm.presence({i:null}).catch(()=>{});this.lobby()}catch(e){goPage('srv');const c=clean(e&&(e.code||e.message),24);if(/not_permitted|not_granted|revoked/.test(c)){this.state='none';this.why=NOROOM('R3 '+c)}else this.state='ok';STG.html='';drawStart();toast('This server does not answer. Try another one.',2);return}prog(.8);await new Promise(r=>setTimeout(r,1100));STG.html='';goPage('team')},
 solo(){this.state='solo';this.solo_=true;this.rm=null;this.sv={id:'solo',name:'Training',lock:''}},
 leave(){try{this.rm&&this.rm.leave()}catch(e){}this.rm=null;this.lobby()},
 lost(){this.rm=null;if(this.on)toast('The connection is gone. The computer plays on.',3)},
 roster(){const L=[[],[]];if(this.rm)for(const p of this.rm.peers()){const i=p.presence&&p.presence.i;if(p.sameTab||!Array.isArray(i))continue;L[i[2]?1:0].push((i[4]?'['+clean(i[4],4)+'] ':'')+(clean(i[1])||'Player'))}return L},
 say(t,...a){this.ev.push({t:nowMs(),e:[this.seq++,t,...a]});if(this.ev.length>(this.slow?34:16))this.ev.shift()},
 /* all you hit since the last message, added up for each target */
 hurt(id,d,head,gun){const h=this.hit[id]||(this.hit[id]=[0,0,0]);h[0]+=d;h[1]|=head?1:0;h[2]=gun},
 players(){return[...this.pl.values()].filter(r=>!r.stale)},
 name(id){if(id===this.id)return clean(SET.nm);const r=this.pl.get(id);if(r)return r.name;const u=UN.get(+id);return u?u.name:''},
 team(id){if(id===this.id)return ME_T;const r=this.pl.get(id);if(r)return r.team;const u=UN.get(+id);return u?u.team:-1}};
let ME_T=0;/* your team */
const LKEY={skin:'c',hair:'c',shirt:'c',pants:'c',shoes:'c',stripe:'c',jacket:'c',hatC:'c',eye:'c',hs:'n',beard:'n',fat:'n',mus:'n',bare:'n',num:'n',long:'n',hood:'n',shorts:'n',face:'n',s:'n',fem:'n',hat:'w',kit:'c',numC:'c',kp:'k'};
/* clothes from somebody else: only colours and small numbers are let through */
function lookIn(o){const l={skin:SKIN[1],hair:HAIR[0],hs:0,beard:0,shirt:'#f3f3f0',pants:'#33435c',shoes:'#f3f3f0'};if(o&&typeof o==='object')for(const k in LKEY){const v=o[k];if(v===undefined)continue;if(LKEY[k]==='c'&&/^#[0-9a-f]{6}$/i.test(v))l[k]=v;if(LKEY[k]==='n'&&typeof v==='number'&&isFinite(v))l[k]=k==='s'?clamp(v,.85,1.12):clamp(Math.round(v),0,100);if(LKEY[k]==='k'&&KITP.includes(v))l[k]=v;if(LKEY[k]==='w'&&/^(cap|beanie|shades|crown)$/.test(v))l[k]=v}return l}
const lookOut=()=>{const l=look(),o={};for(const k in LKEY)if(l[k])o[k]=l[k];return o},TVEST=['#8d2019','#1b4699'],teamLook=(l,t,ar)=>({...l,top0:0,...(ar?{vest:ARMOR[ar].v,vestC:lum(TVEST[t],.8),vestT:'#f2efe2'}:{vest:1,vestC:TVEST[t],vestT:'#f2efe2'})});

/* ---------- hearing the others ---------- */
NET.hear=function(L){if(!this.on)return;const seen=new Set();for(const p of L){if(p.sameTab||!p.presence)continue;const d=p.presence,i=d.i;if(!Array.isArray(i)||!Array.isArray(d.s))continue;const id=String(i[0]).slice(0,8);if(id===this.id)continue;seen.add(id);let r=this.pl.get(id);if(!r){if(this.pl.size>=NMAX+4)continue;r={id,buf:[],ev:null,off:undefined,hp:100,fl:0,k:0,d:0,sc:0,at:nowMs(),cars:new Map()};this.pl.set(id,r)}
  if(r.ri!==i){r.ri=i;r.name=clean(i[1])||'Player';const t=i[2]?1:0;if(r.team!==t){r.team=t;r.lk=null}r.join=fin(i[3],9e15);r.clan=clean(i[4],4);const lk=JSON.stringify([lookIn(i[5]),t,i[6]|0]);if(r.lk!==lk){r.lk=lk;const l=teamLook(lookIn(i[5]),t,clamp(i[6]|0,0,3));if(!r.p){r.p=netPed(l,t);r.p.pl=r;feed(r.name+' joined '+TN[t],t)}else dress(r.p.hum,l)}}
  if(r.rs!==d.s){r.rs=d.s;const s=d.s,t=fin(s[0]),n=nowMs(),o=n-t;r.iv=mix(r.iv||90,clamp(n-r.at,20,1600),.12);r.late=clamp(r.iv*1.7+55,NLATE,1500);r.at=n;if(r.off===undefined||o<r.off||o-r.off>1500)r.off=o;else r.off+=(o-r.off)*.015;const q={t,x:fin(s[1])/10,z:fin(s[2])/10,y:fin(s[3])/10,h:fin(s[4])/100,pi:fin(s[5])/100,v:fin(s[6])/10};const lb=r.buf[r.buf.length-1];if(!lb||t>lb.t){r.buf.push(q);if(r.buf.length>12)r.buf.shift()}else if(lb.t-t>3e3)r.buf=[q];r.fl=s[7]|0;r.gun=NGUN[(s[8]|0)-1]||null;r.hp=clamp(fin(s[9],100),0,100);const sc=s[10]|0;if(r.sc0===undefined)r.sc0=sc;r.sc=sc;r.bag=Math.max(0,fin(s[11]));r.k=s[12]|0;r.d=s[13]|0;r.cv=s[14]||0}
  if(d.c!==r.rc){r.rc=d.c;netCars(r,Array.isArray(d.c)?d.c:[])}
  if(d.w!==r.rw){r.rw=d.w;if(d.w&&typeof d.w==='object')r.w=d.w}
  if(d.v!==r.rv){r.rv=d.v;if(d.v)voxHear(r,d.v)}
  if(d.e!==r.re){r.re=d.e;const E=Array.isArray(d.e)?d.e:[];if(r.ev===null)r.ev=E.reduce((a,e)=>Math.max(a,fin(e&&e[0])),0);else for(const e of E)if(Array.isArray(e)&&fin(e[0])>r.ev){r.ev=e[0];try{netEvent(r,e)}catch(x){if(errN++<3)console.error(x)}}}}
 for(const[id,r]of this.pl)if(!seen.has(id))dropPl(r)};
function dropPl(r){if(r.name&&!r.gone)feed(r.name+' left',r.team);r.gone=1;if(r.p){if(r.p.car)r.p.car=null;dropPed(r.p)}for(const q of r.cars.values())delCar(q.c);voxGone(r);if(r.tag)r.tag.remove();NET.pl.delete(r.id)}
/* one more person in the world. foe: you can shoot them */
function netPed(l,t){const p=newPed(l,0,-300);p.net=1;p.st='net';p.team=t;p.foe=t!==ME_T;p.y=0;p.who=undefined;return p}
const dropPed_=null;
/* between two messages */
const _sm={x:0,z:0,y:0,h:0,pi:0,v:0,mv:0,sp:0};
function sample(b,rt){const n=b.length;if(!n)return null;let i=n-1;while(i>0&&b[i].t>rt)i--;const a=b[i],c=b[i+1];if(!c){const p=b[i-1];Object.assign(_sm,a);_sm.mv=0;_sm.sp=0;if(p&&a.t>p.t){const k=(a.t-p.t)/1000,vx=(a.x-p.x)/k,vz=(a.z-p.z)/k,vy=(a.y-p.y)/k,e=clamp((rt-a.t)/1000,0,.16);if(hyp(vx,vz)<70){_sm.x+=vx*e;_sm.z+=vz*e;_sm.y+=vy*e;_sm.sp=hyp(vx,vz);_sm.mv=Math.atan2(vx,vz)}}return _sm}
 const k=(c.t-a.t)/1000||.08,u=clamp((rt-a.t)/(c.t-a.t||1),0,1),vx=(c.x-a.x)/k,vz=(c.z-a.z)/k,far=hyp(c.x-a.x,c.z-a.z)>9&&hyp(vx,vz)>70;_sm.x=far?c.x:mix(a.x,c.x,u);_sm.z=far?c.z:mix(a.z,c.z,u);_sm.y=far?c.y:mix(a.y,c.y,u);_sm.h=a.h+adiff(a.h,c.h)*u;_sm.pi=mix(a.pi,c.pi,u);_sm.v=mix(a.v,c.v,u);_sm.sp=far?0:hyp(vx,vz);_sm.mv=Math.atan2(vx,vz);_sm.a=a;_sm.c=c;_sm.u=u;return _sm}

/* ---------- what you tell the others ---------- */
/* flags: 1 crouch, 2 aims, 4 in the air, 8 runs, 16 down, 32 in a car, 64 reloads, 128 hands busy, 256 just woke up, 512 talks */
NET.send=function(dt){this.t+=dt;if(this.t<NEVERY)return;this.t=Math.min(this.t-NEVERY,NEVERY);const n=nowMs();for(const id in this.hit){const h=this.hit[id];this.say('h',id,Math.round(h[0]*10)/10,h[1],h[2]+1)}this.hit={};this.slow=!!(this.rm&&this.rm.slow&&this.rm.slow());if(!this.rm){this.ev.length=0;return}
 const g=P.hum.gun,c=P.car,fl=(P.cr?1:0)|(g&&g.aim?2:0)|(P.air?4:0)|(P.sprint?8:0)|(P.down?16:0)|(c?32:0)|(P.rl>0?64:0)|(NB.act?128:0)|(P.prot>0?256:0)|(voxMine()?512:0);
 const o={s:[Math.round(n)%1e7,r1(P.x),r1(P.z),r1(P.y),r2(((P.h%(2*PI))+2*PI)%(2*PI)),r2(g?g.pitch:0),r1(P.v),fl,P.gun?NGUN.indexOf(P.gun)+1:0,Math.round(P.hp),(P.shots||0)%1000,Math.round(BAG.v),NB.k,NB.d,c?c.vid:0]};
 while(this.ev.length&&n-this.ev[0].t>(this.slow?4500:1300))this.ev.shift();o.e=this.ev.map(q=>q.e);o.c=carsOut();o.v=voxOut();o.w=this.host?worldOut():null;const i=[this.id,clean(SET.nm),ME_T,this.born,clean(SET.clan,4),lookOut(),S.armor>0?S.armorL|0:0],k=JSON.stringify(i);if(k!==this.ik||(this.in_=(this.in_||0)+1)%60===0){this.ik=k;o.i=i}
 this.last=JSON.stringify({...o,i}).length;if(this.last>3950){o.v=null;if(this.last-JSON.stringify(o.v||'').length>3950&&o.w)o.w.u=o.w.u.slice(0,8)}this.rm.presence(o).catch(()=>{})};
/* who runs the computer players: the one who has been here longest */
NET.pickHost=function(){let id=this.id,b=this.born;for(const r of this.pl.values()){r.stale=nowMs()-r.at>Math.max(2600,(r.iv||0)*7);if(!r.stale&&r.p&&(r.join<b||r.join===b&&r.id<id)){b=r.join;id=r.id}}const was=this.hostId;this.hostId=id;this.host=id===this.id;if(this.host&&was&&was!==this.id)hostTake(was);return id};

/* ---------- the others, every frame ---------- */
function netPeople(dt){for(const r of NET.pl.values()){const p=r.p;if(!p)continue;const h=p.hum,s=sample(r.buf,nowMs()-r.off-(r.late||NLATE));if(!s||r.stale){h.g.visible=false;p.act='dead';p.x=0;p.z=-300;continue}p.act=null;const D=hyp(s.x-P.x,s.z-P.z),dead=!!(r.fl&16);r.prot=!!(r.fl&256);
  if(r.gun!==(h.gun?h.gun.id:null))giveGun(h,dead?null:r.gun);p.foe=p.team!==ME_T&&!dead&&!r.prot;
  const car=r.fl&32?findVid(r.cv):null;if(car&&!dead){if(p.car!==car){p.car=car;car.g.add(h.g);cabFor(h,car)}h.g.position.set(car.seat.x,car.seat.y-.93*h.s,car.seat.z);h.g.rotation.set(0,0,0);p.x=car.x;p.z=car.z;p.y=car.y;if(h.gun)h.gun.m.visible=false;h.g.visible=!car.spec.tank&&D<120;if(h.g.visible){setLod(h,lodAt(D,p));pose(h,'drive',dt,{st:0,sp:Math.abs(car.v||0)>.5?.4:0})}p.inCar=1;netShots(r,p,s,D,car);continue}
  if(p.car){p.car=null;scene.add(h.g);h.b.position.set(0,.93,0)}p.inCar=0;if(h.gun)h.gun.m.visible=!(r.fl&128);p.x=s.x;p.z=s.z;p.y=s.y;p.h=s.h;h.g.visible=D<150;if(h.g.visible)netPose(p,r.fl,s,dt,D,dead);netBag(p,r.bag);if(!dead)netShots(r,p,s,D)}}
function netPose(p,fl,s,dt,D,dead){const h=p.hum;setLod(h,lodAt(D,p));if(dead){if(!p.dd){p.dd=1;p.side=rnd()<.5?1:-1}pose(h,'dead',dt,{side:p.side});h.g.position.set(p.x,footY(p),p.z);h.g.rotation.y=p.h;return}if(p.dd){p.dd=0;h.b.rotation.set(0,0,0)}
 if(h.gun){h.gun.aim=!!(fl&2);h.gun.pitch=mix(h.gun.pitch||0,s.pi,Math.min(1,dt*16));if(fl&64){h.gun.rl=h.gun.rl>0?Math.min(.99,h.gun.rl+dt/h.gun.s.rl):.001}else h.gun.rl=0}
 p.v=mix(p.v||0,s.sp,Math.min(1,dt*12));const far=D>45;if(far&&(frameN+(p.ph_||(p.ph_=peds.indexOf(p)+1)))%2)dt=0;if(dt||!far)pose(h,fl&128?'grab':fl&4?'jump':p.v>.35?'walk':'idle',far?dt*2:dt,{sp:Math.min(p.v,11),dir:p.v>.4?clamp(adiff(p.h,s.mv),-PI,PI):0,cr:fl&1,vy:0,lv:.6});h.g.position.set(p.x,p.y,p.z);h.g.rotation.y=p.h}
/* somebody else shoots: the flash, the sound and the line of the bullet */
function netShots(r,p,s,D,car){let n=(r.sc-r.sc0+1000)%1000;if(!n)return;r.sc0=r.sc;if(n>400)return;n=Math.min(n,3);shotFx(p,r.gun,s.h,s.pi,n,D,car)}
function shotFx(p,gun,h,pi,n,D,car){const G=GUNS[gun]||GUNS.owl;if(car){car.g.updateMatrixWorld(true);car.g.localToWorld(_M.set(0,.62,2.6))}else{if(!p.hum.gun)return;if(p.hum.g.visible)muzzle(p.hum,_M);else _M.set(p.x,p.y+1.4,p.z);p.hum.gun.rec=1}const M=_M.clone();gunAt(p,car?'heavy':G.snd,.8);if(D>150)return;if(!G.rocket&&!G.lob||car)for(let i=0;i<n*(G.pel?3:1);i++){const e=(G.sp||1)*PI/260,a=h+rnd(-e,e),b=pi+rnd(-e,e),c=Math.cos(b);_D.set(Math.sin(a)*c,Math.sin(b),Math.cos(a)*c);const d=_D.clone(),t=Math.min(rayWalls(M,d,110),90),q=M.clone().addScaledVector(d,t);tracer(M,q,G.beam||'#ffe2a0',G.beam?1.9:1);if(t<90&&D<60)puff(q.x,q.y,q.z,[0xcfc8bc],2,1.5,.3,.07,-6);/* it flies close past your head */if(!P.down){const u=(P.x-M.x)*d.x+(P.y+1.5-M.y)*d.y+(P.z-M.z)*d.z;if(u>2&&u<t+1&&p.foe){const w=Math.hypot(M.x+d.x*u-P.x,M.y+d.y*u-P.y-1.5,M.z+d.z*u-P.z);if(w<1.3)sfxG('whiz',.35)}}}
 if(!G.beam)flame(M.x,M.y,M.z,'#ffd070',.42,.06,.06,0,0)}
/* the bag with money on somebody's back */
function netBag(p,v){const h=p.hum;if(!v){if(p.bagM){h.tor.remove(p.bagM);p.bagM=null}return}if(!p.bagM){p.bagM=new T.Mesh(packG(),VC);p.bagM.castShadow=true;h.tor.add(p.bagM)}const q=mix(.62,1.35,Math.sqrt(clamp(v/4e4,0,1)));p.bagM.scale.set(1,1,q);p.bagM.position.set(0,.3,-.2-q*.09)}

/* ---------- what happens ---------- */
function netEvent(r,e){const t=e[1];if(t==='h'){const id=String(e[2]),d=clamp(fin(e[3]),0,2000),g=NGUN[(e[5]|0)-1];if(id===NET.id){if(r.team!==ME_T&&!P.down)hitBy(r.id,d,r.p,g,e[4])}else if(id[0]==='v')carHurt(id.slice(1),d,r.id);else if(id[0]==='g'){if(NET.host)gateHurt(+id[1],d,r.id)}else if(NET.host){const u=UN.get(+id);if(u)unitHurt(u,d,r.id,e[4],g)}}
 else if(t==='d')someDown(String(e[2]),r.id,NGUN[(e[3]|0)-1],e[4]);
 else if(t==='k')unitDownFx(e);
 else if(t==='r')netShell(r,e);
 else if(t==='b')bankMsg(r,e);
 else if(t==='o')dropMsg(e);
 else if(t==='q'){if(r.team===ME_T||e[3])chatIn(r,QUICK[e[2]|0]||'')}
 else if(t==='u'&&String(e[2])===NET.id)hitBy(String(e[4]),clamp(fin(e[3]),0,400),UN.get(+e[4])&&UN.get(+e[4]).p,null,0);
 else if(t==='n')netNote(e)}
/* you were hit by somebody */
function hitBy(id,d,from,gun,head){if(P.prot>0||P.down)return;P.lastBy=[id,gun,head];if(P.car){if(P.car.spec.tank)return;hurtMe(d*.3,from||P);return}hurtMe(d,from||P)}
/* your shot hit somebody: they are told, and lose health on their own side */
function netHurt(p,d,from,o={}){if(!p.foe&&!(p.unit&&p.team===2))return;const q=d*(o.head?2:1);p.hum.hurt=1;p.hum.hurtF=Math.abs(adiff(p.h,Math.atan2(from.x-p.x,from.z-p.z)))>1.6;puff(p.x,(p.y||0)+(o.head?1.65:1.15),p.z,[0xf3ede2,0xd9cfc0],4,2,.35,.09,-4);if(d>=.5)hitMark(o.head);const g=Math.max(0,NGUN.indexOf(P.gun));if(p.unit){if(NET.host)unitHurt(p.unit,q,NET.id,o.head,P.gun);else NET.hurt(p.unit.id,q,o.head,g)}else NET.hurt(p.pl.id,q,o.head,g)}
/* things that fly: everybody sees them, only the one who threw them counts the damage */
function shellsOut(){for(const s of SHELLS)if(!s.net&&!s.sent){s.sent=1;const o=s.own;NET.say('r',s.k==='rocket'?0:s.k==='pop'?1:2+Object.keys(NADES).indexOf(s.id),r1(s.x),r1(s.y),r1(s.z),r1(s.vx),r1(s.vy),r1(s.vz),Math.round(s.r||0),o&&o.spec&&o.spec.tank?1:0)}}
function netShell(r,e){const[, ,k,x,y,z,vx,vy,vz,R,tk]=e.map((v,i)=>i<2?v:fin(v)),b={x:x/10,y:y/10,z:z/10,vx:vx/10,vy:vy/10,vz:vz/10,net:1,sent:1,team:r.team};if(!r.p||SHELLS.length>40)return;if(k===0){SHELLS.push({k:'rocket',...b,l:4,dmg:0,r:clamp(R,2,9),m:rocketMesh(),own:r.p.car||undefined});if(tk){const n=near3(r.p,110);sfxG('boom',.7*Math.max(.1,n),1.7,0,panOf(r.p),n<.5?1600:0)}else gunAt(r.p,'rocket',.8)}else if(k===1)SHELLS.push({k:'pop',...b,g:14,l:3,dmg:0,r:clamp(R,2,6),m:popMesh()});else{const id=Object.keys(NADES)[k-2],N0=NADES[id];if(!N0)return;const m=new T.Mesh(nadeGeo(id),VC);m.scale.setScalar(1.25);scene.add(m);SHELLS.push({k:'nade',id,N:N0,...b,g:15,l:N0.f||12,hops:N0.hops||0,m,spin:9})}}
