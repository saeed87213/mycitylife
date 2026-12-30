/* ================= being hit and falling =================
   A shot has a place: head, chest, one arm or one leg, and people show it. Whoever goes down falls with real weight:
   the body becomes points with bones between them, that hit the ground, walls and kerbs, so no two falls are the same.
   People without a gun hide behind cars and walls. Nobody bleeds. */
const RAGS=[],_rv=new T.Vector3(),_rq=new T.Quaternion(),_rq2=new T.Quaternion(),_rm=new T.Matrix4(),_rX=new T.Vector3(),_rY=new T.Vector3(),_rZ=new T.Vector3(),_rA=new T.Vector3(),_rB=new T.Vector3(),_rC=new T.Vector3();
/* the points: hips left/right/front, waist, shoulders, chest, head, elbows, hands, knees, feet */
const RP={hL:0,hR:1,pf:2,w:3,sL:4,sR:5,cf:6,hd:7,eL:8,eR:9,wL:10,wR:11,kL:12,kR:13,fL:14,fR:15},RR=[.11,.11,.1,.1,.1,.1,.11,.115,.05,.05,.045,.045,.065,.065,.055,.055];
function ragLinks(h){const o=h.o||{sh:.17,hip:.09},s=h.s,R=[[o.hip,.91,0],[-o.hip,.91,0],[0,.93,.12],[0,1.13,-.02],[o.sh,1.38,0],[-o.sh,1.38,0],[0,1.29,.12],[0,1.655,.02]],L=[],q=RP;
 const add=(a,b,lo=1,hi=1,k=1,d)=>{const n=(d??Math.hypot(...R[a].map((v,i)=>v-R[b][i])))*s;L.push([a,b,n*lo,n*hi,k])};
 for(const g of[[q.hL,q.hR,q.pf,q.w],[q.sL,q.sR,q.cf,q.w]])for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)add(g[i],g[j]);
 add(q.hd,q.sL,.9,1.06,.8);add(q.hd,q.sR,.9,1.06,.8);add(q.hd,q.cf,.86,1.06,.8);add(q.hd,q.w,.9,1.02,.8);add(q.cf,q.pf,.62,1.18,.7);add(q.sL,q.hL,.78,1.08,.7);add(q.sR,q.hR,.78,1.08,.7);add(q.sL,q.hR,.8,1.12,.7);add(q.sR,q.hL,.8,1.12,.7);
 for(const[S0,E,W,H0,K,F]of[[q.sL,q.eL,q.wL,q.hL,q.kL,q.fL],[q.sR,q.eR,q.wR,q.hR,q.kR,q.fR]]){add(S0,E,1,1,1,RIG.ua);add(E,W,1,1,1,RIG.fa);add(S0,W,.3,.98,.8,RIG.ua+RIG.fa);add(H0,K,1,1,1,.42);add(K,F,1,1,1,.415);add(H0,F,.42,.99,.8,.835);add(K,q.cf,1,9,.5,.3);add(W,q.hd,1,20,.5,.13);add(W,q.pf,1,20,.4,.13);add(F,q.hd,1,9,.5,.82);add(F,q.w,1,9,.5,.42)}
 add(q.kL,q.kR,1,6,.6,.13);add(q.fL,q.fR,1,8,.6,.12);return L}
function ragStart(o,h,v0=[0,0,0]){h.g.updateMatrixWorld(true);const X=new Float64Array(48),V=(i,b,x,y,z)=>{b.localToWorld(_rv.set(x,y,z));X[i*3]=_rv.x;X[i*3+1]=_rv.y;X[i*3+2]=_rv.z},A=h.arm,G=h.leg,q=RP;
 V(q.hL,G[0].a,0,0,0);V(q.hR,G[1].a,0,0,0);V(q.pf,h.b,0,0,.12);V(q.w,h.b,0,.2,-.02);V(q.sL,A[0].a,0,0,0);V(q.sR,A[1].a,0,0,0);V(q.cf,h.tor,0,.36,.12);V(q.hd,h.head,0,.155,.02);V(q.eL,A[0].f,0,0,0);V(q.eR,A[1].f,0,0,0);V(q.wL,A[0].f,0,-RIG.fa,0);V(q.wR,A[1].f,0,-RIG.fa,0);V(q.kL,G[0].f,0,0,0);V(q.kR,G[1].f,0,0,0);V(q.fL,G[0].c,0,0,0);V(q.fR,G[1].c,0,0,0);
 const r=h.rag={o,h,X,O:X.slice(),L:ragLinks(h),t:0,still:0,slp:false,hitG:0};for(let i=0;i<16;i++)ragPush(r,i,v0[0],v0[1],v0[2]);RAGS.push(r);if(RAGS.length>9){const x=RAGS.shift();x.slp=true}return r}
const RDT=1/60;/* give one point a speed */
function ragPush(r,i,x,y,z){r.O[i*3]-=x*RDT;r.O[i*3+1]-=y*RDT;r.O[i*3+2]-=z*RDT}
function ragSim(r){const X=r.X,O=r.O,G=[],s=r.h.s;let mv=0;const air=Math.pow(.993,1);
 for(let i=0;i<16;i++){const j=i*3;for(let e=0;e<3;e++){let v=(X[j+e]-O[j+e])*air;v=clamp(v,-.36,.36);O[j+e]=X[j+e];X[j+e]+=v+(e===1?-11.6*RDT*RDT:0);mv=Math.max(mv,Math.abs(v))}G.push(standY(X[j],X[j+2],X[j+1]+.35))}
 const x0=(X[0]+X[3])/2,y0=(X[1]+X[4])/2,z0=(X[2]+X[5])/2;
 for(let n=0;n<9;n++){for(const[a,b,lo,hi,k]of r.L){const A=a*3,B=b*3,dx=X[B]-X[A],dy=X[B+1]-X[A+1],dz=X[B+2]-X[A+2],d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6,w=d<lo?lo:d>hi?hi:0;if(!w)continue;const m=(d-w)/d*.5*k;X[A]+=dx*m;X[A+1]+=dy*m;X[A+2]+=dz*m;X[B]-=dx*m;X[B+1]-=dy*m;X[B+2]-=dz*m}
  if(n%3===0){/* knees only bend to the front and elbows only to the back */ragAxes(r,0);for(const[H0,K,F]of[[0,12,14],[1,13,15]])hinge(X,H0,K,F,_rZ,.012);ragAxes(r,1);for(const[S0,E,W]of[[4,8,10],[5,9,11]])hinge(X,S0,E,W,_rZ,-.02)}
  for(let i=0;i<16;i++){const j=i*3,g=G[i]+RR[i]*s;if(X[j+1]<g){X[j+1]=g;if(n===8){const f=i<8?.62:.5;O[j]=X[j]-(X[j]-O[j])*f;O[j+2]=X[j+2]-(X[j+2]-O[j+2])*f;const vy=X[j+1]-O[j+1];if(i<8&&O[j+1]-X[j+1]>.03&&r.hitG<2&&r.t-(r.hT||-1)>.25){r.hitG++;r.hT=r.t;const D=r.o;playS('fall',near3(D,22)*(r.hitG>1?.5:.85),rnd(.9,1.1),panOf(D));if(Math.abs(vy)>.05)puff(X[j],G[i]+.05,X[j+2],0xcfc8bc,3,1.2,.35,.08)}O[j+1]=X[j+1]+Math.min(0,vy)*.0}}}}
 for(let i=0;i<16;i++){const j=i*3,q={x:X[j],z:X[j+2]};if(pushOut(q,.07,X[j+1])){X[j]=q.x;X[j+2]=q.z;O[j]=mix(O[j],X[j],.6);O[j+2]=mix(O[j+2],X[j+2],.6)}}
 r.t+=RDT;r.still=mv<.0042?r.still+RDT:0;if(r.still>.35||r.t>7)r.slp=true;return hyp(x0-r.x1||0,z0-r.z1||0)}
function hinge(X,a,k,f,z,m){const A=a*3,K=k*3,F=f*3,d=(X[K]-(X[A]+X[F])/2)*z.x+(X[K+1]-(X[A+1]+X[F+1])/2)*z.y+(X[K+2]-(X[A+2]+X[F+2])/2)*z.z,w=m>0?Math.min(0,d-m):Math.max(0,d-m);if(!w)return;X[K]-=z.x*w*.7;X[K+1]-=z.y*w*.7;X[K+2]-=z.z*w*.7;const h=w*.35;for(const q of[A,F]){X[q]+=z.x*h;X[q+1]+=z.y*h;X[q+2]+=z.z*h}}
/* the directions left, up and front of the hips (0) or the chest (1) */
function ragAxes(r,c){const X=r.X,a=c?12:0,b=c?15:3,u=c?null:9;_rX.set(X[a]-X[b],X[a+1]-X[b+1],X[a+2]-X[b+2]).normalize();const mx=(X[a]+X[b])/2,my=(X[a+1]+X[b+1])/2,mz=(X[a+2]+X[b+2])/2;if(c)_rY.set(mx-X[9],my-X[10],mz-X[11]);else _rY.set(X[9]-mx,X[10]-my,X[11]-mz);_rZ.crossVectors(_rX,_rY).normalize();_rY.crossVectors(_rZ,_rX).normalize()}
/* from the points back to the skeleton */
function ragShow(r){const h=r.h,o=r.o,X=r.X,s=h.s,P3=(i,v)=>v.set(X[i*3],X[i*3+1],X[i*3+2]);o.x=(X[0]+X[3])/2;o.z=(X[2]+X[5])/2;const y=footY(o);h.g.rotation.order='YXZ';h.g.position.set(o.x,y,o.z);h.g.rotation.set(0,o.h,0);h.g.updateMatrix();
 const gq=h.g.quaternion.clone().invert(),loc=v=>v.sub(h.g.position).applyQuaternion(gq).divideScalar(s);
 ragAxes(r,0);_rm.makeBasis(_rX,_rY,_rZ);const bq=new T.Quaternion().setFromRotationMatrix(_rm).premultiply(gq);h.b.quaternion.copy(bq);_rA.set((X[0]+X[3])/2,(X[1]+X[4])/2,(X[2]+X[5])/2);loc(_rA);h.b.position.copy(_rA).add(_rB.set(0,.02,0).applyQuaternion(bq));const bp=h.b.position.clone(),bi=bq.clone().invert();
 /* the chest turns around the hips */ragAxes(r,1);_rY.set((X[12]+X[15])/2,(X[13]+X[16])/2,(X[14]+X[17])/2);loc(_rY).sub(bp).normalize();_rX.applyQuaternion(gq);_rZ.crossVectors(_rX,_rY).normalize();_rX.crossVectors(_rY,_rZ).normalize();_rm.makeBasis(_rX,_rY,_rZ);const tq=new T.Quaternion().setFromRotationMatrix(_rm);h.tor.quaternion.copy(bi).multiply(tq);const ti=tq.clone().invert();
 const nk=_rA.set(0,RIG.head,0).applyQuaternion(tq).add(bp).clone();P3(7,_rY);loc(_rY).sub(nk).normalize();_rZ.crossVectors(_rX,_rY).normalize();_rX.crossVectors(_rY,_rZ).normalize();_rm.makeBasis(_rX,_rY,_rZ);h.head.quaternion.copy(ti).multiply(_rq.setFromRotationMatrix(_rm));
 const lim=(L,la,lb,e,w,org,iq,sg)=>{P3(w,_rA);loc(_rA).sub(org).applyQuaternion(iq);P3(e,_rB);loc(_rB).sub(org).applyQuaternion(iq);_rC.copy(_rB).sub(L.a.position).addScaledVector(_rA.clone().sub(L.a.position),-.5);if(_rC.lengthSq()<.0004)_rC.set(0,0,sg);limb(L.a,L.f,la,lb,_rA,_rC,sg,1)};
 lim(h.arm[0],RIG.ua,RIG.fa,8,10,bp,ti,-1);lim(h.arm[1],RIG.ua,RIG.fa,9,11,bp,ti,-1);lim(h.leg[0],.42,.415,12,14,bp,bi,1);lim(h.leg[1],.42,.415,13,15,bp,bi,1);const k=clamp(r.t/.4,0,1);for(const l of h.leg){l.c.rotation.set(mix(l.c.rotation.x,.75,k*.2),0,0);l.t.rotation.set(0,0,0)}h.jaw.rotation.x=mix(h.jaw.rotation.x,.06,.1)}
function ragStep(r,dt){if(r.slp)return;r.ac=(r.ac||0)+Math.min(dt,.05);let n=0;while(r.ac>=RDT&&n++<3){r.ac-=RDT;ragSim(r)}ragShow(r)}
function ragEnd(h){const r=h.rag;if(!r)return;h.rag=null;const i=RAGS.indexOf(r);if(i>=0)RAGS.splice(i,1);h.b.rotation.set(0,0,0);h.b.position.set(0,.93,0);for(const q of[h.tor,h.head,...h.arm.flatMap(a=>[a.a,a.f]),...h.leg.flatMap(l=>[l.a,l.f,l.c,l.t])])q.rotation.set(0,0,0);h.limp=null;h.hit=null;h.hitA=null}

/* ---------- where it hit ---------- */
function hitPlace(p,y,H,lx){const f=y/H;if(y>H-.3)return'h';if(f<.47&&p.act!=='cower'&&p.pose!=='sit')return lx>0?'l0':'l1';return Math.abs(lx)>.135?lx>0?'a0':'a1':'c'}
function flinch(h,z,wx,wz,ph,k){h.pain=.9;const c=Math.cos(ph),s=Math.sin(ph);h.hit={z,t:0,dx:wx*c-wz*s,dz:wx*s+wz*c,k};if(z[0]==='l'&&!h.own)h.limp={i:+z[1],t:rnd(9,16)}}
{const h0=hurtPed;hurtPed=function(p,d,from,o={}){if(p.act==='dead'||p.safe||p.net)return h0(p,d,from,o);const a=Math.atan2(p.x-from.x,p.z-from.z);p.hz=o.head?'h':o.z||'c';p.hD=d;h0(p,d*(o.z&&!o.head?o.z[0]==='c'?1:.72:1),from,o);if(p.act!=='dead'){flinch(p.hum,p.hz,Math.sin(a),Math.cos(a),p.h,clamp(.55+d/60,.6,1.3));if(p.f&&p.hum.gun)p.fls=p.hz==='a1'?.95:p.hz==='c'?.4:.55}};
 const k0=killPed;killPed=function(p,from,o={}){const was=p.act==='dead',v=p.v||0;k0(p,from,o);if(was||p.net||NETM||!p.hum.g.visible||dist(p,P)>70)return;ragPed(p,from,v)};
 function ragPed(p,from,v){const h=p.hum,f=fwd(p.h);h.hit=null;if(p.fl)p.fl=null;const r=ragStart(p,h,[f.x*v,0,f.z*v]),a=Math.atan2(p.x-from.x,p.z-from.z),X=Math.sin(a),Z=Math.cos(a),J=clamp((p.hD||30)/26,.9,3.6),z=p.hz||'c',q=(i,k,u=0)=>ragPush(r,i,X*J*k,u,Z*J*k),e=z[1]==='1'?1:0;
  if(z==='h'){q(7,2.1,.4);q(4,.7);q(5,.7)}else if(z[0]==='a'){q(4+e,2.3,.3);q(8+e,2);q(6,.6)}else if(z[0]==='l'){q(12+e,2.6);q(14+e,1.6);q(4,-.35);q(5,-.35)}else{q(4,1.25);q(5,1.25);q(6,1.4);q(7,.8);q(3,.9)}
  /* the knees give way to one side */const sd=rnd()<.5?1:-1;ragPush(r,12,f.x*rnd(.6,1.8)+f.z*sd*.5,0,f.z*rnd(.6,1.8)-f.x*sd*.5);ragPush(r,13,f.x*rnd(.2,1.4)+f.z*sd*.5,0,f.z*rnd(.2,1.4)-f.x*sd*.5);p.hD=0}
 /* thrown by a car: the legs go first and the body turns over */
 const f0=pedFly;pedFly=function(p,c){const r=p.hum.rag;if(!r)return f0(p,c);const v=Math.abs(c.v),h=c.v<0?c.h+PI:c.h,f=fwd(h),u=clamp(1+v*.17,1.4,5.5);for(let i=0;i<16;i++){const low=i<3||i>11;ragPush(r,i,f.x*v*(low?1.02:.72)+rnd(-.6,.6),u*(low?1.15:.8),f.z*v*(low?1.02:.72)+rnd(-.6,.6))}r.t=0;r.slp=false};
 const e0=explode;explode=function(x,y,z,r,d,mine){const n0=RAGS.length;e0(x,y,z,r,d,mine);for(const g of RAGS){const D=Math.hypot(g.X[0]-x,g.X[2]-z);if(D<r+2){const k=(1-D/(r+2))*9+2,dx=(g.X[0]-x)/(D||1),dz=(g.X[2]-z)/(D||1);g.slp=false;g.still=0;for(let i=0;i<16;i++)ragPush(g,i,dx*k+rnd(-1,1),k*.55*rnd(.7,1.2),dz*k+rnd(-1,1))}}};
 const m0=hurtMe;hurtMe=function(d,from,...a){const r=m0(d,from,...a);if(from&&d>1&&!P.car&&!P.down&&P.hum){const q=Math.atan2(P.x-from.x,P.z-from.z);flinch(P.hum,pick(['c','a0','a1','c']),Math.sin(q),Math.cos(q),P.h,clamp(.3+d/70,.35,.8));P.hF=q}return r};
 const g0=goDown;goDown=function(...a){const r=g0(...a);if(!NETM&&P.down&&!P.car&&P.hum&&!P.sw){const q=P.hF??P.h+PI,h=P.hum;h.hit=null;const g=ragStart(P,h,[Math.sin(P.h)*(P.v||0),0,Math.cos(P.h)*(P.v||0)]);for(const i of[4,5,6,7])ragPush(g,i,Math.sin(q)*2.2,0,Math.cos(q)*2.2);ragPush(g,12,Math.sin(P.h)*1.4,0,Math.cos(P.h)*1.4)}return r}}

/* ---------- on top of every other movement ---------- */
{const p0=pose;pose=function(h,p,dt,o){if(h.rag){if(p==='dead'){ragStep(h.rag,dt);if(h.eyL)eyeStep(h,dt,p);return}ragEnd(h)}
 const U=h.hitA;if(U){for(let i=0;i<U.length;i+=3)U[i][U[i+1]]-=U[i+2];h.hitA=null}const r=p0(h,p,dt,o);const H=h.hit,M=h.limp;if(!H&&!M||p==='dead'||h.cab&&p==='drive')return r;const L=[],A=(q,x,v)=>{q[x]+=v;L.push(q,x,v)};
 if(H){H.t+=dt;const w=Math.min(1,H.t/.05)*Math.exp(-Math.max(0,H.t-.05)*5.2)*H.k;if(H.t>1)h.hit=null;else{const T_=h.tor.rotation,z=H.z,i=+z[1]||0,sg=i?-1:1;
  if(z==='h'){A(h.head.rotation,'x',H.dz*.75*w);A(h.head.rotation,'z',-H.dx*.6*w);A(T_,'x',H.dz*.35*w)}
  else if(z==='c'){A(T_,'x',H.dz*.5*w);A(T_,'z',-H.dx*.38*w);A(h.head.rotation,'x',-H.dz*.45*w+.12*w);A(h.b.position,'y',-.05*w);for(const l of h.leg){A(l.a.rotation,'x',-.28*w);A(l.f.rotation,'x',.5*w);A(l.c.rotation,'x',-.22*w)}if(!h.gun)for(const a of h.arm){A(a.a.rotation,'x',-.55*w);A(a.f.rotation,'x',-.9*w)}}
  else if(z[0]==='a'){A(T_,'y',-sg*H.dz*.6*w);A(T_,'z',-H.dx*.25*w);if(!h.gun||i){const a=h.arm[i];A(a.a.rotation,'x',(H.dz<0?.9:-.9)*w);A(a.a.rotation,'z',sg*.35*w)}}
  else{const l=h.leg[i],m=h.leg[1-i];A(h.b.position,'y',-.17*w);A(l.a.rotation,'x',-.8*w);A(l.f.rotation,'x',1.5*w);A(l.c.rotation,'x',-.5*w);A(m.a.rotation,'x',-.62*w);A(m.f.rotation,'x',1.15*w);A(m.c.rotation,'x',-.5*w);A(T_,'x',.4*w);A(T_,'z',sg*-.18*w)}}}
 if(M&&(M.t-=dt)<=0)h.limp=null;else if(M&&(o&&o.sp>.3||p==='panic')&&(p==='walk'||p==='panic')){const w=Math.max(0,Math.sin(((h.gp||0)+M.i*.5)*PI*2)),s=M.i?-1:1;A(h.b.position,'y',-.05*w);A(h.tor.rotation,'z',-s*.13*w);A(h.tor.rotation,'x',.1+.1*w);if(!h.gun&&!h.umb&&!h.hk){/* a hand on the leg that hurts */const a=h.arm[M.i];A(a.a.rotation,'x',-.25);A(a.f.rotation,'x',-.15)}}
 if(L.length)h.hitA=L;return r}}

/* ---------- people without a gun look for something to hide behind ---------- */
function hideSpot(p,from){let best=null,b=11;const T1=(x,z,r)=>{const dx=x-from.x,dz=z-from.z,l=hyp(dx,dz)||1,q={x:x+dx/l*(r+.55),z:z+dz/l*(r+.55)},d=dist(q,p);if(d<b&&l>3){const t={x:q.x,z:q.z};if(!pushOut(t,.3,p.y||0)||dist(t,q)<.5){b=d;best=t}}};
 for(const c of cars)if(Math.abs(c.v)<.6&&!c.spec.heli&&!c.spec.plane&&Math.abs(c.y-(p.y||0))<1.2&&dist(c,p)<12){const f=fwd(c.h),a=Math.abs((c.x-from.x)*f.x+(c.z-from.z)*f.z)/(dist(c,from)||1);T1(c.x,c.z,mix(c.spec.w/2,c.spec.l/2,a))}
 for(const s of near(p.x,p.z)){const w=s.x1-s.x0,d=s.z1-s.z0;if(s.h-(p.y||0)<.85||s.b>.6||Math.max(w,d)>6||Math.max(w,d)<.45)continue;T1((s.x0+s.x1)/2,(s.z0+s.z1)/2,Math.max(w,d)/2)}return best}
{const n0=noise;noise=function(at,r){const was=new Set(peds.filter(p=>p.st==='panic'));n0(at,r);if(NETM)return;for(const p of peds)if(p.st==='panic'&&!was.has(p)&&!p.act&&!p.f&&rnd()<.55){const q=hideSpot(p,at);if(q)p.hide={...q,t:5}}}}
/* true: on the way to the hiding place */
function hideStep(p,dt){const q=p.hide;if(!q)return false;q.t-=dt;const d=dist(q,p);if(d<.35){p.hide=null;p.act='cower';p.actT=rnd(6,13);p.v=0;return true}if(q.t<0){p.hide=null;return false}p.h=turnTo(p.h,Math.atan2(q.x-p.x,q.z-p.z),dt*9);return true}
