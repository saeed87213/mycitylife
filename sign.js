/* Buying a house: the seller sits down at the dining table of the house (a home in a tower: at the table in the hall downstairs), asks you to sit,
   both write their name with a real pen, you get the paper, fold it and put it in your pocket. Then the house is in the Houses app of your phone */
Object.assign(NEG,{sit:ln_(["h|Come in, come in. Please, sit down."]),paper:ln_(["h|This paper is yours now. Put it in your pocket."])});
const SGH=.24,SGL=.336,_sa=new T.Vector3(),_sb=new T.Vector3();
/* the two seats opposite each other that were kept free for this */
function signSeats(e){const L=SEATS.filter(s=>s.tb&&(e.tw?s.room&&s.room.k==='tower'&&(e.id==='marisol'?s.room.tag==='mar':s.room.sky):s.x>e.pad[0]&&s.x<e.pad[1]&&s.z>e.pad[2]&&s.z<e.pad[3]));if(L.length<2)return null;const a=L[0],b=L.find(s=>s.room===a.room&&Math.abs(hyp(s.x-a.x,s.z-a.z)-1.5)<.45&&Math.abs(adiff(s.h,a.h))>2.8);if(!b)return null;/* you sit with your back to the wall that is closer */const r=a.room,d=s=>Math.min(r.w/2-Math.abs(s.x-r.x),r.d/2-Math.abs(s.z-r.z));return d(a)<d(b)?[a,b]:[b,a]}
/* shared with glass.js */
function signDress(h,on){const L={...h.L};if(on){L.hp='pen';L.grip=0;L.ph=0}else delete L.hp;h.L=L;h.lod=-1}
function signGo(e,d){if(SGN)return;const n=e.ag.npc[0],p=e.ag.live[0],S2=signSeats(e);if(!S2){estBuy(e,d.p,d.car);sfx.deal();toast('The '+e.n+' is yours!',3.4);return}
 P.v=0;P.skate=false;setBoard();equip(null);
 fadeDo(()=>{handGeo('pen');const[me,he]=S2,cx=(me.x+he.x)/2,cz=(me.z+he.z)/2,h=Math.atan2(he.x-me.x,he.z-me.z),G=new T.Group(),tx=new T.CanvasTexture(SGNT);tx.encoding=T.sRGBEncoding;tx.anisotropy=4;
  /* the paper: two halves with a fold in the middle */const pm=new T.MeshPhongMaterial({map:tx,shininess:6,side:T.DoubleSide}),bk=new T.MeshPhongMaterial({color:0xf4efe0,shininess:4}),half=u=>{const g=new T.PlaneGeometry(SGH,SGL/2),a=g.attributes.uv;for(let i=0;i<4;i++)a.setY(i,u/2+a.getY(i)/2);g.translate(0,u?SGL/4:-SGL/4,0);const m=new T.Mesh(g,pm),b=new T.Mesh(g,bk),q=new T.Group();b.scale.z=1;b.position.z=-.0006;q.add(m,b);return q},lo=half(0),up=half(1),pa=new T.Group();pa.add(lo,up);pa.children.forEach(q=>q.children.forEach(m=>m.castShadow=true));G.add(pa);
  /* a leather folder that stays on the table */const fm=new Merge();fm.add(SOFT,'#3a2219',0,.004,0,.31,.009,.42);fm.add(BOX,'#c9a65a',0,.0088,.19,.25,.001,.002);fm.add(BOX,'#c9a65a',0,.0088,-.19,.25,.001,.002);const fo=fm.mesh(VC);fo.receiveShadow=true;G.add(fo);scene.add(G);
  const pen=penMesh();G.add(pen);const q=SGN={e,p:d.p,car:d.car,t:0,a:0,b:0,tx,G,pa,lo,up,fo,pen,me,he,h,x:cx,z:cz,Y:me.y,top:me.tb,ped:p,sh:-1,n,room:me.room,f:fwd(h),fl:[me.fl,he.fl],g:[pm,bk]};
  /* the side of the table with more room for the camera */const free=s=>{let k=0;for(const l of[1,1.6,2.2,2.8]){const x=cx+rgt(h).x*s*l,z=cz+rgt(h).z*s*l;if(!q.room.inside({x,z},.5))break;k=l;const o={x,z};if(!pushOut(o,.2,me.y))k+=.3}return k};/* the rest of the table, or a chair at its end */const side=s=>{const d=(me.tx-cx)*rgt(h).x*s+(me.tz-cz)*rgt(h).z*s;return free(s)+(d>.2?(me.te?4:-.4):0)};q.o=hyp(he.x-me.x,he.z-me.z)/2-.675;q.sd=side(1)>=side(-1)?1:-1;q.far=Math.min(2.5,Math.max(1.5,free(q.sd)));
  signDraw(q);if(p){p.anim0=p.anim;p.anim=signMan;p.act=null;signDress(p.hum,1)}redress({hp:'pen',ph:0,grip:0});P.hum.hold=false;signAt(q);view={bed:{cam:new T.Vector3(),at:new T.Vector3(),k:3,cut:1},fov:48};$('app').classList.add('cupw','podm');setTimeout(()=>{if(SGN===q){P.busy=true;layout()}},0)},e.n)}
/* a point near the table: a = to your right, u = to the seller */
const signPt=(q,a,y,u,v)=>{const r=rgt(q.h);u+=clamp(u/.2,-1,1)*(q.o||0);return v.set(q.x+r.x*a+q.f.x*u,q.top+y,q.z+r.z*a+q.f.z*u)};
function signAt(q){P.x=q.me.x;P.z=q.me.z;P.y=q.Y;P.h=q.h}
const sgK=(t,a,b)=>EASE(clamp((t-a)/(b-a),0,1));
/* somebody walks to the chair and sits down. s: the seat, a..b: when */
function signSit(h,s,t,a,b,sx,dt,fl){const k=clamp((t-a)/(b-a),0,1),e=EASE(k),r=rgt(s.h),f=fwd(s.h),w=1-e,x=s.x+(r.x*.62*sx-f.x*.12)*w,z=s.z+(r.z*.62*sx-f.z*.12)*w;h.tor.rotation.x-=h.sgt||0;h.head.rotation.x-=h.sgh||0;h.sgt=h.sgh=0;pose(h,k<=0?'idle':k<.45?'walk':'sit',dt,{sp:k<.45?.8:0,fl,way:0});h.g.position.set(x,s.y,z);h.g.rotation.set(0,s.h+sx*.9*Math.sin(Math.min(1,k*1.3)*PI)*(k<.75?1:0),0);return[x,z]}
/* writing: the chest comes forward a little, the eyes go to the paper, the head only bows a bit */
function signWrite(h,x,y,z,w,yaw0,palm=[.80,-.60,0]){if(w<=0)return;h.sgt=.3*w;h.sgh=.1*w;h.tor.rotation.x+=h.sgt;h.head.rotation.x+=h.sgh;h.head.rotation.y*=1-w*.8;h.g.updateMatrixWorld(true);holdAt(h,'pen',x,y,z,palm,ELR,w)}
/* the left hand lies on the edge of the paper */
function signLeft(h,x,y,z,w){if(w>0)handAt(h,0,x,y+.02,z,w)}
function signMan(p,dt){const q=SGN;if(!q)return;const h=p.hum,t=q.t,s=q.he;const at=signSit(h,s,t,.35,1.5,1,dt,q.fl[1]);p.x=at[0];p.z=at[1];p.y=s.y;p.h=s.h;h.g.visible=true;
 
 /* shows you the chair */const ask=sgK(t,1.3,1.8)*(1-sgK(t,2.7,3.2));if(ask>0){signPt(q,-.05,.2,.05,_sa);handAt(h,0,_sa.x,_sa.y,_sa.z,ask)}
 const w=Math.max(q.w1||0,q.g1||0);if(w>0){const v=q.g1>q.w1?q.gp:q.pp;signWrite(h,v.x,v.y,v.z,w)}
 if(q.w1>0){signPt(q,.2,0,.3,_sb);signLeft(h,_sb.x,_sb.y,_sb.z,q.w1*(1-sgK(q.t,6.7,7)))}}
/* cameras. a: to the side with room, y: over the table, u: to the seller */
function signShot(n,a,b,fov){const q=SGN,V=view&&view.bed;if(!V)return;signPt(q,a[0]*q.sd,a[1],a[2],V.cam);signPt(q,b[0]*q.sd,b[1],b[2],V.at);view.fov=fov;if(q.sh!==n){V.cut=1;q.sh=n}}
/* where a point of the paper is. c: the middle, h: who reads it */
function signOn(q,X,Yc,u,h,v){const r=rgt(h),f=fwd(h),lx=(X/300-.5)*SGH,ly=(.5-Yc/420)*SGL;signPt(q,0,.0105,u,v);v.x+=r.x*lx+f.x*ly;v.z+=r.z*lx+f.z*ly;return v}
function signStep(dt){const q=SGN;if(!q)return false;const t=q.t+=dt,e=q.e,h=P.hum,K=(a,b)=>sgK(t,a,b);
 /* the names: first the seller, then you */const A=clamp((t-4.7)/1.6,0,1),B=clamp((t-9)/1.7,0,1);if(A!==q.a||B!==q.b){q.a=A;q.b=B;signDraw(q);if((q.pn=(q.pn||0)-dt)<0){q.pn=.11;play('page',.07,2.4)}}
 if(t>.5&&!q.s0){q.s0=1;if(q.ped)say(q.ped,NEG.sit[0],2.6)}
 /* the paper goes over the table to you and turns around */const U=K(6.9,7.8),pu=mix(.19,-.2,U),ph=q.h+PI*(1-U),w1=K(3.6,4.6)*(1-K(8,8.5)),w2=K(8,8.9)*(1-K(10.9,11.3));q.w1=w1;
 /* where the pen is */const pp=q.pp||(q.pp=new T.Vector3()),lift=Math.max(1-K(4.4,4.7),K(6.35,6.6)*(1-U*0));{const s=sigP(A,1);signOn(q,60+s[0]*170,300-6-s[1]*22,pu,ph,pp);const give=K(6.9,7.9);signPt(q,-.06,.13,.0,_sa);if(t<4.7){signPt(q,.0,.05,.24,_sb);pp.lerp(_sb,1-K(4.2,4.7));pp.y+=.012*(1-K(4.5,4.7))}pp.y+=.02*lift*(t>6?1:0);pp.lerp(_sa,give)}
 const p2=q.p2||(q.p2=new T.Vector3());{const s=sigP(B,2);signOn(q,60+s[0]*170,364-6-s[1]*22,-.2,q.h,p2);signPt(q,-.05,.13,-.03,_sa);p2.lerp(_sa,1-K(8.3,8.95));p2.y+=.02*(1-K(8.7,8.98))+.02*K(10.75,10.95);signPt(q,.27,.004,-.16,_sb);p2.lerp(_sb,K(10.95,11.3)*0)}
 /* the paper changes hands. gp: the edge the seller holds, mp: the edge you hold */const up=K(12,12.7),me=K(12.6,13),g1=K(11.5,12)*(1-K(13.1,13.6)),g2=K(12.5,13);q.g1=g1;const gp=q.gp||(q.gp=new T.Vector3()),mp=q.mp||(q.mp=new T.Vector3());
 const near=K(13.1,13.9),look=K(13.6,14)*(1-K(14.4,14.8)),F1=K(14.5,15),F2=K(15,15.4),pk=K(15.4,16);
 {const c=signPt(q,mix(0,-.04,near),mix(.0105,mix(.2,.25,near),up),mix(-.2,mix(-.12,-.34,near),up),_sa),ti=mix(0,mix(.62,.95,near),up);
  q.pa.visible=t<16.05;const tor=torWorld(h,-.21,.03,.07,_sb);c.lerp(tor,pk);q.pa.position.copy(c);q.pa.rotation.order='YXZ';q.pa.rotation.set(-PI/2+ti-pk*.5,ph+PI,0);if(pk>0)q.pa.rotation.x=mix(-PI/2+ti,-.2,pk);if(up<=0){signPt(q,0,.0098,pu,_sa);q.pa.position.copy(_sa)}
  q.lo.rotation.x=0;q.up.rotation.x=PI*.985*F1;q.pa.scale.set(1-F2*.5,1,1);
  q.pa.updateMatrixWorld(true);gp.set(.02,SGL/2-.012,.002).applyMatrix4(q.pa.matrixWorld);mp.set(.055*(1-F2*.6),-SGL/2+mix(.02,.05,F1),.002).applyMatrix4(q.pa.matrixWorld)}
 /* the folder lies under the paper */signPt(q,0,.0,mix(.19,-.2,U),_sb);q.fo.position.copy(_sb);q.fo.rotation.y=ph;
 /* you */const at=signSit(h,q.me,t,2.2,3.5,-1,dt,q.fl[0]);P.x=at[0];P.z=at[1];P.y=q.Y;P.h=q.h;h.g.visible=true;
 if(w2>0){signWrite(h,p2.x,p2.y,p2.z,w2);signPt(q,-.2,0,-.3,_sb);signLeft(h,_sb.x,_sb.y,_sb.z,K(8.6,9)*(1-K(10.8,11.2)))}
 const w3=g2*(1-K(16.1,16.6));if(w3>0){h.sgh+=.22*Math.max(look,F1*(1-pk)*.8);h.head.rotation.x+=.22*Math.max(look,F1*(1-pk)*.8);h.head.rotation.y*=1-w3;h.g.updateMatrixWorld(true);holdAt(h,'pen',mp.x,mp.y,mp.z,mix2([.75,-.2,.62],[.2,-.2,.95],pk),ELR,w3);const l=K(13.8,14.3)*(1-K(15.2,15.5));if(l>0){_sb.set(-SGH/2+.015,-SGL/2+mix(.06,.09,F1),0).applyMatrix4(q.pa.matrixWorld);handAt(h,0,_sb.x,_sb.y-.02,_sb.z,l)}}
 /* the pen: on the table, in the hand of the seller, in your hand, on the table */const ps=t<4.05?0:t<8.25?1:t<11.05?2:3;if(ps===1&&q.ped)holdPut(q.ped.hum,'pen',q.pen);else if(ps===2)holdPut(h,'pen',q.pen);else{if(q.pen.parent!==q.G)q.G.add(q.pen);signPt(q,ps?.24:.0,.006,ps?-.2:.36,_sb);q.pen.position.copy(_sb);q.pen.quaternion.setFromUnitVectors(PENDIR,_sa.set(q.f.z,0.02,-q.f.x).normalize())}
 /* the pictures of your car and your house are taken from the street */if(t>17.2){P.x=q.n.x;P.z=q.n.z-1.4;P.y=q.n.y||0;h.g.position.set(P.x,P.y,P.z);h.g.visible=false}
 if(t>11.6&&!q.said){q.said=1;if(q.ped)say(q.ped,NEG.paper[0],3)}
 if(t>14.5&&!q.f1){q.f1=1;play('page',.5,.9)}if(t>15&&!q.f2){q.f2=1;play('page',.45,1.1)}if(t>15.6&&!q.f3){q.f3=1;play('cloth',.5)}
 const T0=17.2;if(t>16.3&&!q.got){q.got=1;estBuy(e,q.p,q.car);sfx.deal();toast('The '+e.n+' is yours!',2.6);if(q.ped)say(q.ped,NEG.done[0],3);setTimeout(()=>toast('You find it in your phone, in Houses',3),2700)}
 const D=q.far;
 if(t<4)signShot(0,[D-t*.03,.62,-.35+t*.03],[0,.18,.06],D>2?46:58);
 else if(t<6.9)signShot(1,[.5,.5,-.34],[.02,.12,.3],44);
 else if(t<8.5)signShot(2,[Math.min(D,1.5),.42,-.1],[0,.1,0],44);
 else if(t<11.4)signShot(5,[.55,.42,.42],[-.02,.12,-.34],44);
 else if(t<13.2)signShot(6,[Math.min(D,1.7),.5,.1],[0,.2,-.05],44);
 else if(t<T0)signShot(7,[Math.min(D,1.25),.42,.42],[-.03,.1,-.62],44);
 else if(q.car>=0&&t<T0+3.3){const c=cars.find(c=>c.eh===e.id&&c.k===q.car)||e.sp[0],V=view&&view.bed;if(q.sh!==3)toast(CARS[q.car].n+' stands in the garage',3);const a=.9+(t-T0)*.16;if(V){V.cam.set(c.x+Math.sin(a)*(e.tw?-4.1:4.1),e.g+1.6,c.z+Math.cos(a)*4.7*-1);V.at.set(c.x,e.g+.62,c.z);view.fov=62;if(q.sh!==3){V.cut=1;q.sh=3}}}
 else{const V=view&&view.bed,k=t-T0-(q.car>=0?3.3:0);if(V){if(e.tw){e.shot?V.cam.set(e.shot[0]-k*1.6,e.shot[1]+k*2,e.shot[2]):V.cam.set(e.x-34+k*2,26+k*2,e.pad[2]-66);V.at.set(e.x,e.shot?40:23,e.z);view.fov=e.shot?66:56}else{V.cam.set(e.x-7+k*1.1,e.g+4.2+k*.5,e.pad[2]-7);V.at.set((e.x+e.E)/2+2,e.g+3,e.z);view.fov=58}if(q.sh!==4){V.cut=1;q.sh=4}}}
 if(t>T0+(q.car>=0?7:3.6)||q.skip)signEnd();return true}
const mix2=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
/* a point of somebody's chest in the world */
function torWorld(h,x,y,z,v){h.g.updateMatrixWorld(true);return h.tor.localToWorld(v.set(x,y,z))}
function signEnd(){const q=SGN;if(!q)return;SGN=null;if(!q.got)estBuy(q.e,q.p,q.car);if(q.pen.parent)q.pen.parent.remove(q.pen);q.pen.children[0].geometry.dispose();scene.remove(q.G);q.G.traverse(m=>m.geometry&&m.geometry.dispose());q.g.forEach(m=>m.dispose());q.tx.dispose();
 if(q.ped){const p=q.ped,n=q.n;p.anim=p.anim0;signDress(p.hum,0);p.x=n.x;p.z=n.z;p.y=n.y||0;p.h=n.h;p.hum.g.position.set(p.x,p.y,p.z);p.hum.g.rotation.set(0,n.h,0)}
 redress();P.busy=false;const s=q.me;P.h=yaw=q.h;pitch=.16;P.x=s.x;P.z=s.z;P.y=q.Y;P.sit={s,t:1,x:s.x-q.f.x*.1+rgt(q.h).x*-.8,z:s.z-q.f.z*.1+rgt(q.h).z*-.8,y:q.Y,h:q.h,k:1,fl:s.fl??seatFloor(s)};view=null;$('app').classList.remove('cupw','podm');
 if(q.skip){sfx.deal();toast('The '+q.e.n+' is yours!',3)}if(q.e.tw){const l=q.room.lf;if(l)setMark(q.room.X?q.room.X(l.x):l.x,q.room.Z(l.z)+0,q.e.c);if(mark)mark.close=1}layout()}
