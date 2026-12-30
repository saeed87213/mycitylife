/* How bodies move: walking, running, jumping, skating, flying, falling, and placing hands and feet exactly where they belong. */

/* the recorded steps for walking and running are in gait.js */
const _c=[0,0],HEEL=-.088,BALL=.122;
/* lowest point of a foot under the hips, and where it is. th, kn, ft are joint angles. The toes bend, so the ball is the front end */
function footLow(th,kn,ft){const s1=th,s2=th+kn,s3=s2+ft,ky=-.02-.42*Math.cos(s1),kz=-.42*Math.sin(s1),ay=ky-.415*Math.cos(s2),az=kz-.415*Math.sin(s2),c=Math.cos(s3),s=Math.sin(s3);let ly=9,lz=0;for(let i=0;i<2;i++){const z=i?BALL:HEEL,y=ay-.075*c-z*s;if(y<ly){ly=y;lz=az-.075*s+z*c}}_c[0]=ly;_c[1]=lz;return _c}

/* ---------- hands and feet to an exact point ----------
   Bends a limb of two parts so its end reaches a point, measured in the space of the body part it hangs from.
   s = 1: a leg, "hint" is where the knee points. s = -1: an arm, "hint" is where the elbow points. w blends from the current pose */
const _d=new T.Vector3(),_h=new T.Vector3(),_u=new T.Vector3(),_y=new T.Vector3(),_z=new T.Vector3(),_x=new T.Vector3(),_mm=new T.Matrix4(),_qa=new T.Quaternion(),_qb=new T.Quaternion(),_qc=new T.Quaternion(),_e=new T.Euler();
function limb(a,f,la,lb,t,hint,s=1,w=1){_d.copy(t).sub(a.position);const L=clamp(_d.length(),.14,(la+lb)*.998);_d.normalize();_h.copy(hint).addScaledVector(_d,-hint.dot(_d));if(_h.lengthSq()<1e-6)_h.set(0,0,1);_h.normalize();const ca=clamp((la*la+L*L-lb*lb)/(2*la*L),-1,1),sa=Math.sqrt(1-ca*ca);_u.copy(_d).multiplyScalar(ca).addScaledVector(_h,sa);_y.copy(_u).negate();_z.copy(_h).multiplyScalar(ca).addScaledVector(_d,-sa).multiplyScalar(s);_x.crossVectors(_y,_z);_qa.setFromRotationMatrix(_mm.makeBasis(_x,_y,_z));const b=s*(PI-Math.acos(clamp((la*la+lb*lb-L*L)/(2*la*lb),-1,1)));
 if(w>=1){a.quaternion.copy(_qa);f.rotation.set(b,0,0)}else{a.quaternion.slerp(_qa,w);f.quaternion.slerp(_qb.setFromEuler(_e.set(b,0,0)),w)}}
/* a foot at a point of the body's own space (x left, z ahead), pointing along "ang", with the heel raised by "pit" */
const _t=new T.Vector3(),_k=new T.Vector3(),_ib=new T.Quaternion();
function footTo(h,i,x,y,z,ang,pit,knee){const l=h.leg[i];_ib.copy(h.b.quaternion).invert();_t.set(x,y,z).sub(h.b.position).applyQuaternion(_ib);_k.set(Math.sin(knee),.05,Math.cos(knee)).applyQuaternion(_ib);limb(l.a,l.f,.42,.415,_t,_k,1);_qc.copy(h.b.quaternion).multiply(l.a.quaternion).multiply(l.f.quaternion).invert();_qa.setFromEuler(_e.set(pit,ang,0,'YXZ'));_e.order='XYZ';l.c.quaternion.copy(_qc).multiply(_qa);l.t.rotation.set(-clamp(pit,0,.9),0,0)}

/* everybody walks a little differently: arm swing, hips, how far the feet turn out, how straight the back is */
function styleOf(L){const s=JSON.stringify([L.shirt,L.pants,L.hair,L.skin,L.fat|0,L.shoes]);let n=7;for(let i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))%99991;const r=()=>(n=(n*7919+13)%99991)/99991,f=(L.fat||0)/100,w=L.fem?1:0;return{arm:mix(.7,1.25,r()),el:mix(.12,.42,r()),sway:(w?1.5:.75)*mix(.8,1.25,r())+f*.9,out:mix(.03,.17,r())+f*.08,wide:mix(-.028,.004,r())+f*.06-w*.01,lean:mix(-.035,.06,r()),head:mix(-.03,.09,r()),bob:mix(.7,1.4,r()),late:mix(.02,.06,r()),one:r()<.16?.35:1,set:(L.fem?['F','B','F','F','C']:['A','B','C','A','B'])[Math.floor(r()*5)]}}

/* ---------- sitting ----------
   the hips rest on the seat, both feet stand on the floor and the hands lie on the legs. fl: the floor, measured from the usual one
   (a high stool: the feet go to its ring). There are four ways to sit; people keep theirs, you change yours from time to time */
const SITW=[{lean:-.05,look:.02,h:[[.31,.02,.128],[.28,.02,.128]],f:[.1,-.06]},{lean:-.08,look:0,h:[[.16,-.07,.15],[.23,-.045,.125]],f:[.3,.12]},{lean:.5,look:-.12,h:[[.35,-.1,.13],[.33,-.115,.105]],f:[-.05,.1],w:.1},{lean:-.11,look:.02,h:[[.29,.015,.128],[.17,-.04,.14]],f:[.42,-.12]}],_sW={G:null,lean:0,look:0},_sp=new T.Vector3(),_sq=new T.Quaternion(),_so=new T.Vector3();
const sitOf=(h,t,o)=>o.way??(h.own?[0,1,0,2,3,0][Math.floor(t/11)%6]:(h.sw0??(h.sw0=h.L&&h.L.fem?[0,1,3,1][Math.floor(h.ph*7)%4]:[0,1,2,3,0][Math.floor(h.ph*7)%5])));
function sitWay(h,t,o){const W=SITW[h.siw=o.rec?[0,1,3][sitOf(h,t,o)%3]:sitOf(h,t,o)],s=h.s||1,fl=clamp((o.fl??h.fl??0)/s,-.75,.25),d0=.565-.078-fl,G=[];
 for(let i=0;i<2;i++){let d=d0,f=W.f[i],th;if(d>.62){d=Math.max(.5,d-.24);f=i?-.18:.02}/* a ring or a bar under a high seat */
  if(d>.445){th=Math.acos(clamp((d-.405)/.42,-.1,.42));const r=clamp((d-.42*Math.cos(th))/.415,0,1),a=Math.acos(r),sh=f>=0?Math.max(a,0):-a;G.push([-th,(W.w||0)+.075,th-sh,0,.09])}
  else{/* a low seat: the knees come up, the feet go forward */th=Math.min(1.95,1.46+(.445-d)*1.5);const a=Math.acos(clamp((d-.42*Math.cos(th))/.415,.15,1));G.push([-th,(W.w||0)+.075,th-a,0,.09])}}
 _sW.G=G;_sW.lean=o.rec?-o.rec:W.lean;_sW.look=W.look;return _sW}
/* the hands go to a point on the thighs. A hand that is busy (food, phone, talking) stays free */
function sitHands(h,dt,o){const W=SITW[h.siw||0],w=EASE(h.pt/.35)*(o.w??1),B=h.sb||(h.sb=[1,1]);h.arm.forEach((a,i)=>{const busy=i?h.hold&&!h.em||h.phone||emBusy(h,1)||h.gun||h.talk>0:emBusy(h,0)||h.talk>0;B[i]=mix(B[i],busy?0:1,Math.min(1,dt*6));if(B[i]<.02)return;const l=h.leg[i],q=W.h[i];_sp.set(l.s*q[1],-q[0],0).applyQuaternion(l.a.quaternion).add(l.a.position);_sp.y+=q[2];_sp.sub(h.tor.position).applyQuaternion(_sq.copy(h.tor.quaternion).invert());limb(a.a,a.f,RIG.ua,RIG.fa+.05,_sp,i?ELR:ELL,-1,w*B[i])})}

/* poses: a table of target joint angles. A new pose is eased into, a running cycle is followed exactly */
/* both legs of a recorded step: hips stand where they belong, now the feet go to their places.
   k<1: coming from another pose. Then the feet go on from where they were (_gl), not the angles, so no foot sinks into the ground */
const _gl=[{},{}];
function gaitLegs(h,k){for(let i=0;i<2;i++){const l=h.leg[i],f=h.gf[i],o=_gl[i],m=(a,b)=>k<1?a+(b-a)*k:b,a=k<1?o.a+adiff(o.a,f.a)*k:f.a,t0=l.t.rotation.x;footTo(h,i,m(o.x,f.x),m(o.y,f.y),m(o.z,f.z),a,m(o.p,f.p),a*.55);
 /* the toes stay flat until the shoe has left the ground */const so=h.gse;l.t.rotation.x*=f.u<so?1:Math.max(.12,1-(f.u-so)/.14);if(k<1)l.t.rotation.x=t0+(l.t.rotation.x-t0)*k}}
const NOFLOOR={carin:1,lounge:1,towel:1,belly:1,beachsit:1,bedrest:1,drive:1,sit:1,bench:1,jump:1,dive:1,fly:1,dead:1,slide:1,knees:1};
const EASE=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function pose(h,p,dt,o={}){if(p==='skate')return skatePose(h,dt,o);
 let gl=0,k=Math.min(1,dt*12),tx=0,ty=0,tz=0,by=.93,bx=0,trz=null,cr=0,pv=0,px=0,pz=0,lift=0,fly=0,hx=0,hy=0,hz=0,toe=.35,A=[[0,0,.35],[0,0,.35]],G=[[0,0,0],[0,0,0]]; // arm: x,z,elbow; leg: x,z,knee,foot pitch,turned out
 const t=h.t=(h.t||0)+dt,ab=h.abd,sp=o.sp||0,s0=h.s||1,st=h.own?OWNSTYLE:h.sty||(h.sty=styleOf(h.L));if(p!==h.pp){h.pp=p;h.pt=0}h.pt+=dt;
 /* speeding up leans you forward, stopping leans you back */
 h.vs=mix(h.vs??sp,sp,Math.min(1,dt*7));const acc=clamp((sp-h.vs)*.05,-.16,.13);
 const gait=(sp,ex=1)=>{const v=sp/s0,g0=h.gp||0,first=!h.go9&&h.pt<=dt*1.01;/* people change from walking to running all at once, and not back at the same speed */
  h.gr=!o.cr&&v>(h.gr?2.15:2.5)?1:0;h.gw=first||h.gw===undefined?h.gr:clamp(h.gw+(h.gr?dt:-dt)*4.2,0,1);const w=EASE(h.gw),Q=gaitMix(st.set||'A',v,w);let dir=o.dir||0,rev=1;if(Math.abs(dir)>1.85){dir-=Math.sign(dir)*PI;rev=-1}
  /* sideways and backwards the steps are shorter, and the hips turn only half of the way */const sd=(1-.36*Math.abs(Math.sin(dir)))*(rev<0?.82:1),hd=dir*.5;
  /* out of standing still: the weight is on one leg and the other one leaves the ground first */
  if(first&&v<2.2)h.gp=Math.floor(g0)+Q.so+.05+(Math.floor(g0*2)%2?.5:0);h.go9=1;
  const g1=h.gp||0;h.gp=g1+rev*dt*v/(Q.L*sd);if(h.gp<0)h.gp+=100;if(h.onStep&&Math.floor(h.gp*2)!==Math.floor(g1*2))h.onStep(Math.floor(h.gp*2)%2,v);
  const g=h.gp,V=(c,x=g,s)=>gaitV(Q,GTC[c],x,s),sy=mix(st.sway,1,w),am=mix(st.arm,1,w)*ex;h.gse=Q.so;
  /* hips, chest and head */
  bx=V('bx');pv=V('by',g,.6);tz=V('bz',g,.6)*sy;px=V('sway',g,.4)*mix(sy,1,.6);pz=V('fwd',g,1);by=gaitH(Q,g)+(mix(st.bob,1,w)-1)*(gaitH(Q,g)-gaitH(Q,g+.25))*.5;
  tx=V('tx')+st.lean*(1-w)+acc;ty=V('ty',g,.6);trz=V('tz',g,.6)*mix(sy,1,.4);hx=V('hx')+mix(st.head,0,w)-(tx-V('tx'))*.8+(p==='walk'?tx*.8:0);hy=V('hy',g,.6);hz=V('hz',g,.6);
  /* arms */
  for(let i=0;i<2;i++){const q=g+i*.5,one=i?1:mix(st.one,1,w),x0=gaitM(Q,GTC.ax),x=gaitV(Q,GTC.ax,q,0),e=V('el',q);A[i]=[x0*mix(.85,1,w)+(x-x0)*am*one*Math.min(1,.35+v*.65),ab*mix(.95,.8,w)+V('az',q)*mix(.7,.9,w)-.04,mix(e*mix(.8,1,Math.min(1,am*one))+(st.el-.24)*.4,e*.95,w),V('ay',q)*.7]}
  /* where both feet go, seen from the middle of the body */
  const F=h.gf||(h.gf=[{},{}]);for(let i=0;i<2;i++){const s=i?-1:1,q=g+i*.5,f=F[i],X=s*(V('x',q)+mix(st.wide,0,w)),Z=V('z',q,1)*sd;f.x=X;f.z=Z;f.y=V('y',q);f.p=V('fp',q);f.a=s*(mix(st.out,.05,w)+V('fy',q))+hd;f.u=((q%1)+1)%1;if(dir){const c=Math.cos(dir),n=Math.sin(dir);f.x=X*c+Z*n;f.z=-X*n+Z*c}
   /* the same as angles, for everything that bends the legs a little more (crouching, landing) */
   const dx=X-s*.1-px,dy=f.y-by+.02,dz=Z-pz,l=clamp(Math.hypot(dx,dy,dz),.2,.834),al=Math.acos(clamp((.42*.42+l*l-.415*.415)/(.84*l),-1,1)),kn=PI-Math.acos(clamp((.42*.42+.415*.415-l*l)/(2*.42*.415),-1,1));G[i]=[-(Math.atan2(dz,-dy)+al)-bx,s*Math.atan2(dx,-dy)-s*tz,kn,f.p,mix(st.out,.05,w)]}
  if(dir){const c=Math.cos(dir),n=Math.sin(dir),a=px,b=pz;px=a*c+b*n;pz=-a*n+b*c}
  pv+=hd;ty-=hd;k=h.pt>.32?1:Math.min(1,dt*(5+h.pt*h.pt*560));toe=1;gl=1;return w};
 if(p==='walk'){if(sp>.12){gait(sp);/* first the eyes go into the curve, then the chest */const r=h.fs?h.fs.tr||0:0;hy+=clamp(r*.13,-.5,.5);ty+=clamp(r*.045,-.2,.2)}else{G=[[0,.05,.04],[0,.05,.04]];A=[[0,ab,.22],[0,ab,.22]]}tz+=o.lean||0;ty+=(o.lean||0)*-1.2}
 else if(p==='idle'){ /* breathing, and the weight goes from one leg to the other */
  const br=Math.sin(t*1.5),v=Math.floor((t+h.ph*4)/8)%6,q=Math.sin((t+h.ph)*.42),c=EASE((q+.55)/1.1)*2-1,a=Math.abs(c);tx=br*.014+st.lean*.5+acc;px=c*.045;tz=c*.035;ty=c*.05;A=[[br*.03-.02,ab,.2+st.el*.35],[-br*.03-.02,ab,.2+st.el*.35]];for(let i=0;i<2;i++){const f=clamp((i?1:-1)*c,0,1);G[i]=[-.17*f,.05+px*(i?1:-1)*-.6+f*.05,.04+f*.34,f*.12,st.out+f*.18]}hy=Math.sin(t*.5+h.ph)*.3;hx=st.head*.6;hz=-tz*.5;
  if(!h.own&&!h.hold){if(v===2){hx=.12;hy=-.3}if(v===4)A=[[-.62,-.28,1.62],[-.55,-.3,1.72]]}}
 else if(p==='panic'){gait(Math.min(6,o.sp||6));const q=Math.floor(h.ph*7)%4;/* everybody runs away in their own way */if(q===0)for(let i=0;i<2;i++)A[i]=[-2.6+Math.sin(t*21+i*2)*.4,.35,.4];else if(q===1)for(let i=0;i<2;i++)A[i]=[-2.25+Math.sin(t*9+i*2)*.08,.62,2.2];else if(q===2)A[1]=[-2.2,.6,2.1];tx+=.12;if(q)hx+=.1}
 else if(p==='carry'){if(sp>.12)gait(sp,.92);else G=[[0,.05,.04],[0,.05,.04]];A=[[-.85,.02,.75],[-.85,.02,.75]];tx=-.05}
 else if(p==='dribble'){if(sp>.4){gait(sp,.95);tx=.22}else{G=[[-.55,.1,.8],[-.3,.1,.72,.15]];tx=.26}A=[[-.75,ab+.55,1.05],[-.6,ab+.1,.7]];hx=-.18}
 else if(p==='plane'){gait(Math.max(sp,.3));A=[[.05,1.45+Math.sin(t*3)*.12,.12],[.05,1.45-Math.sin(t*3)*.12,.12]];tz+=Math.sin(t*2.2)*.12;hx=-.1}
 else if(p==='sad'){if(sp>.2)gait(sp,.8);else G=[[-.02,.07,.05],[-.02,.07,.05]];A=o.v?[[-.12,.72,1.75],[-.12,.72,1.75]]:[[-2.35,.75,2.35],[-2.35,.75,2.35]];tx=o.v?.1:-.03;hx=o.v?.38:.12}
 else if(p==='gkhold'){if(sp>.2)gait(sp,.9);else G=[[-.08,.07,.16],[-.05,.07,.14]];A=[[-.78,-.1,1.72],[-.78,-.1,1.72]];tx=.05}
 else if(p==='drive'&&h.cab){const D=h.cab,s=o.st||0;carPose(h,D,s,A,G,o);A=[[-1,.1,.8],[-1,.1,.8]];tx=-D.rec;hx=D.rec*.78+.02;hy=-s*.3;tz=-s*.05*(o.sp||0);toe=0}
 else if(p==='drive'&&h.ride){const D=h.ride,s=o.st||0;ridePose(h,D,o,G);A=[[-1,.2,.6],[-1,.2,.6]];tx=D.tx;hx=-D.tx*.82+.04;hy=-s*.22;toe=0}
 else if(p==='drive'){const s=o.st||0;A=[[-1.05-s*.3,.1,.75],[-1.05+s*.3,.1,.75]];G=[[-1.56,.1,.66],[-1.56,.1,.7]];tx=-.1;hx=.08;hy=-s*.35}
 /* getting in and out: q 0 standing beside the open door, 1 sitting on the edge of the seat with the legs outside. u: the knees come up to go over the edge */
 else if(p==='carin'){const q=o.q||0,u=o.u||0;const hp=o.hp??.93,al=Math.max(Math.acos(clamp((hp/s0-.505)/.42,-.8,1)),q*1.42*clamp((hp-.75)/.2,0,1));G=[[-al-u*.5,.1,al*.97+.03+u*.75],[-al*.96-u*.5,.1,al*.92+.03+u*.75]];A=[[mix(-.1,-.55,q),mix(ab,.3,q),mix(.3,.7,q)],[mix(-.1,-.35,q),mix(ab,.35,q),mix(.3,.6,q)]];tx=(o.ln??.5)*q+.35*Math.sin(q*PI);hx=-tx*.5;by=.93;toe=.2;k=Math.min(1,dt*20)}
 else if(p==='jump'){ /* push off, pull the knees up, reach for the ground. A running jump splits the legs */
  const a=h.pt,vy=o.vy??0,r=clamp((sp-2.4)/2.6,0,1),up=clamp(vy/7,0,1),dn=clamp(-vy/6.5,0,1),of=1-EASE(a/.13),ap=1-Math.max(up*up,dn),i0=(h.jl??(h.jl=Math.floor((h.gp||0)*2+.5)%2)),m=(x,y,z)=>x*of+(1-of)*(y*(1-dn)+z*dn);
  const S=[[m(.14,-1.12,-.4),.07,m(.03,1.5,.5),m(1.05,.4,.12)],[m(.14,-.8,-.22),.09,m(.03,1.35,.36),m(1.05,.6,.2)]],R=[[m(-1.15,-1.35,-.72),.02,m(1.35,1.05,.38),m(.5,.05,-.12)],[m(.34,.5,.1),.02,m(.1,.95,1.15),m(1.05,1.25,.7)]];for(let i=0;i<2;i++){const q=i===i0?0:1;G[i]=S[q].map((v,n)=>mix(v,R[q][n],r))}
  const sw=EASE(a/.22);for(let i=0;i<2;i++){const f=i===i0?1:-1;A[i]=[mix(mix(.85,-1.5+ap*.25+dn*1.05+i*.12,sw),f>0?.75-dn*.45:-1.2+dn*.55,r),ab+mix(.16+ap*.4+dn*.5,.28+dn*.4,r),mix(mix(.35,.95,sw)-dn*.3,1.3,r)-dn*.15]}tx=mix(of*-.04+ap*.3+dn*.2,.18+dn*.12,r);hx=-.06+dn*.28;bx=.05*r;k=Math.min(1,dt*24)}
 else if(p==='kick'){const q=o.q||0;G=[[mix(.7,-1.3,q),0,mix(1.1,.05,q),.5],[.08,0,.15]];A=[[.6,ab+.2,.4],[-.7,ab+.35,.4]];tx=-.1+q*.1;k=1}
 else if(p==='shoot'){A=[[-2.75,.12,.35],[-2.7,.1,.6]];G=[[.1,0,.3,.5],[.1,0,.3,.5]]}
 else if(p==='aim'){A=[[-2.1,.05,1.6],[-2.1,.05,1.6]];G=[[-.5,0,.9],[-.5,0,.9]]}
 else if(p==='guard'){ /* low, on the front of the feet, ready to go. Sideways steps: one foot reaches out, the other one follows */
  const v=clamp(sp/2.6,0,1),sd=Math.sin(o.dir||0),q=h.gd=((h.gd||0)+dt*(1.15+v*1.35))%1,bo=Math.abs(Math.sin(q*PI*2))*.05*(1-v),hi=o.hi||0;
  for(let i=0;i<2;i++){const lead=(i?-1:1)*(sd||1)>0,u=(q+(lead?0:.5))%1,st_=u<.5?Math.sin(u*2*PI):0,ab_=v*(lead?Math.sin(q*2*PI)*.2+.06:Math.sin(q*2*PI)*.14-.02);G[i]=[-.62-bo-st_*.34*v,.17+ab_,1.05+bo*1.8+st_*.55*v,.12+st_*.5*v,.2]}
  const wv=Math.sin(t*2.3+h.ph)*.07;A=hi?[[-1.25+wv,.75,.75],[-2.0-wv,.5,.65]]:[[-.62+wv,.62,.95],[-.62-wv,.62,.95]];tx=.3+bo;hx=-.24;lift=0;k=Math.min(1,dt*16);trz=0;tz=-sd*v*.05}
 else if(p==='hands'){A=[[-2.5,.5,1.3],[-2.5,.5,1.3]];tx=.05;hx=.25}
 else if(p==='point'){A=[[-1.35+Math.sin(t*8)*.12,.1,.3],[-.4,.3,1.2]];tx=.1}
 else if(p==='clap'){const q=Math.abs(Math.sin(t*9+h.ph));A=[[-1.12,-.38-q*.0,1.25],[-1.12,-.38,1.25]];A[0][1]+=q*.16;A[1][1]+=q*.16;G=[[0,.06,.05],[0,.06,.05]];tx=.03;hx=.06}
 else if(p==='give'){A=[[-1.5,-.02,.3],[-1.5,-.02,.3]];tx=.14;hx=.1}
 else if(p==='ready'){const q=Math.sin(t*23+h.ph)*.12;A=[[-.95+q,.12,.35],[-.95-q,.12,.35]];G=[[-.75,.12,1.15],[-.75,.12,1.15]];tx=.45;hx=-.25}
 else if(p.startsWith('self')){const b=p[4]==='b',n=+p.slice(b?5:4),u=Math.sin(t*1.7)*.02;A=[[0,ab,.15],[0,ab,.15]];G=[[0,.1,.1],[0,.1,.1]];if(!b)A[1]=[-1.38+u,.12,.06];/* the free arm */const L=b?1:0;if(n===0)A[L]=b?[-2.6+u*3,.42,.35]:[-.95+u,.32,2.05];else if(n===1)A[L]=[-.85+u,.12,1.25];else if(n===2)A[L]=b?[-.2,.5,.5]:[-1.4,.95,2.15];else if(n===3)A[L]=[-2.95,.35+u*4,.12];else A[L]=[-.35,.62,1.9];hz=b?.06*(n%2?1:-1):.05;tx=b?.03:-.02}
 else if(p==='petdog'){A=[[-.55,.1,.5],[-1.05-Math.sin(t*7)*.12,.02,.25]];G=[[0,.1,.1],[0,.1,.1]]}
 else if(p==='throw'){const q=clamp(t*3,0,1);A=[[-.5,.1,.4],[-2.6+q*1.7,.1,.5-q*.3]];G=[[0,.1,.1],[0,.1,.1]]}
 else if(p==='hug'){A=[[-1.35,-.42,1.05],[-1.15,-.5,1.2]];G=[[0,.1,.1],[0,.1,.1]]}
 else if(p==='five'){A=[[-.15,.1,.2],[-2.35,.12,.25]];G=[[0,.1,.1],[0,.1,.1]]}
 else if(p==='cheer'){A=[[-2.9+Math.sin(t*9)*.2,.3,.15],[-2.9-Math.sin(t*9)*.2,.3,.15]];lift=Math.abs(Math.sin(t*7))*.2;G=[[0,.1,.1],[0,.1,.1]]}
 else if(p==='wave'){A=[[0,ab,.2],[-2.8,.25+Math.sin(t*8)*.3,.3]];G=[[0,.05,.04],[0,.05,.04]]}
 else if(p==='bench'){const q=o.q||0;bx=-PI/2;by=.64;A=[[-1.57+.25*(1-q),.15+(1-q)*.8,(1-q)*1.5],[-1.57+.25*(1-q),.15+(1-q)*.8,(1-q)*1.5]];G=[[.35,.25,1.2],[.35,.25,1.2]];k=1}
 else if(p==='curl'){const q=o.q||0;A=[[-.15-q*.25,ab,.1+q*2.2],[-.15-q*.25,ab,.1+q*2.2]];G=[[-.1,.12,.18],[-.1,.12,.18]];tx=-.04;k=1}
 else if(p==='squat'){const q=1-(o.q??1);G=[[-q*1.5,.2,q*2.1],[-q*1.5,.2,q*2.1]];tx=.05+q*.62;A=[[.35,.75,2.3],[.35,.75,2.3]];k=1}
 else if(p==='box'){const r=boxPose(h,t,o,A,G);tx=r.tx;ty=r.ty;tz=r.tz;pv=r.pv;hx=r.hx-(o.sn||0)*.75;hy=r.hy+(o.hd||0);px=r.px;k=Math.min(1,dt*34)}
 else if(p==='punch'){const q=o.q||0,r=o.side||0;A=[[-1.05,.05,2],[-1.05,.05,2]];A[r]=[mix(-1.05,-1.55,q),.02,mix(2,.05,q)];ty=(r?1:-1)*q*.45;G=[[-.3,.1,.35],[.25,.12,.35,.25]];tx=.1;k=Math.min(1,dt*30)}
 else if(p==='sit'){const Z=sitWay(h,t,o);G=Z.G;A=[[-.5,.12,.7],[-.5,.12,.7]];tx=Z.lean+Math.sin(t*1.3)*.012;hx=-Z.lean*.72+Z.look;by=.585;hy=Math.sin(t*.4+h.ph)*.25;toe=0}
 else if(p==='cook'){const q=h.cook||0,u=Math.sin(q*7);A=[[-.95,.02,.75],[-1.15-Math.max(0,Math.sin(q*3.2))*.35,.08,.95+u*.12]];tx=.16;hx=.3;ty=Math.sin(q*3.2)*.08}
 else if(p==='bedrest'){bx=-PI/2;by=.12;tx=Math.sin(t*1.25)*.012;G=[[-.05,.07,.1,.45],[-.07,.09,.13,.4]];A=[[.02,.2,.28],[-.02,.17,1.32]];hx=.2;hy=Math.sin(t*.3)*.3;toe=0}
 /* on the beach: in a deck chair, on the back, on the belly, sitting in the sand; and a man with a fishing rod */
 else if(p==='lounge'){/* back against the raised end (bk = how steep it is, 0 = a flat bed), legs along the seat, one hand on the belly */const q=Math.sin(t*1.2)*.012,bk=o.bk??.72;bx=bk-PI/2;by=o.by??.472;tx=.03+q;G=[[-bk*.98+.03,.07,.05,.5],[-bk*.98-.33,.1,.66,.3]];A=[[mix(.1,.16,bk),.2,.22],[.1,.2,1.2]];hx=mix(.2,.34,bk);hy=Math.sin(t*.27+h.ph)*.3;toe=0}
 else if(p==='towel'){const q=Math.sin(t*1.1+h.ph)*.01;bx=-PI/2;by=.17;pz=.05;tx=q;G=[[-.06,.09,.1,.6],[-.85,.1,1.5,.2]];A=[[-2.7,.55,2.3],[.02,.32,.35]];hx=.12;hy=Math.sin(t*.2+h.ph)*.4;toe=0}
 else if(p==='belly'){const q=Math.sin(t*1.5+h.ph);bx=PI/2-.1;by=.17;pz=-.1;tx=-.34;G=[[.02,.09,.12,1.3],[.02,.1,1.25+q*.25,1.2]];A=[[-2.35,.42,1.75],[-2.35,.42,1.75]];hx=-.75;hy=Math.sin(t*.3+h.ph)*.35;toe=0}
 else if(p==='beachsit'){bx=-.36;by=.2;tx=.1+Math.sin(t*1.2)*.012;G=[[-1.28,.2,1.05,.25],[-1.62,.14,1.8,.2]];A=[[.72,.42,.12],[.66,.42,.16]];hx=.2;hy=Math.sin(t*.3+h.ph)*.45;toe=0}
 else if(p==='fish'){A=[[-.95+Math.sin(t*.7)*.04,-.05,.75],[-.8+Math.sin(t*.7)*.04,-.1,1.05]];tx=.03;hx=.12;hy=Math.sin(t*.3)*.2}
 else if(p==='snip'){const q=Math.sin(t*13)*.05;A=[[-1.45+Math.sin(t*2.1)*.12,.1,.95+q],[-1.5-Math.sin(t*1.7)*.14,.06,.85-q]];tx=.1;hx=.22}
 else if(p==='wash'){const q=t*8.5,a=Math.sin(q)*.07,b=Math.cos(q*1.1)*.09;A=[[-.93+a,-.2,.52+b],[-.93-a,-.2,.52-b]];tx=.2;hx=.32}
 else if(p==='dry'){const q=t*7,a=Math.sin(q)*.06;A=[[-.9+a,-.2,.95-a],[-.9-a,-.2,.95+a]];tx=.06;hx=.25}
 else if(p==='desk'){A=[[-.75,.05,.95+Math.sin(t*6)*.05],[-.75,.05,.95+Math.sin(t*7+1)*.05]];tx=.06;hx=.12}
 else if(p==='no'){A=[[-1.15,.35,1.25+Math.sin(t*9)*.25],[-1.15,.35,1.25+Math.sin(t*9)*.25]]}
 /* hands up, and hiding from trouble */
 else if(KF[p]){const K=KF[p],a=o.a??h.pt,F=K.dyn?K.f(a,o):kfAt(K,a);A=[[F[0],F[1],F[2]],[F[3],F[4],F[5]]];G=[[F[6],F[7],F[8],F[9],F[10]],[F[11],F[12],F[13],F[14],F[15]]];tx=F[16];ty=F[17];tz=F[18];pv=F[19];hx=F[20];hy=F[21];lift=F[22];bx=F[23];if(NOFLOOR[p])by=F[24];pz=F[25];trz=0;k=a>.09||h.pt>.09?1:Math.min(1,dt*22)}
 else if(p==='hands'){const q=Math.sin(t*17+h.ph)*.03;A=[[-2.35+q,.5,1.05],[-2.35-q,.5,1.05]];G=[[-.1,.08,.22],[-.1,.08,.22]];tx=.04+q*.4;hx=.05}
 else if(p==='cower'){const q=Math.sin(t*19+h.ph)*.025;A=[[-2.55+q,.32,2.25],[-2.55-q,.32,2.25]];G=[[-1.85,.18,2.4,.35],[-1.7,.2,2.45,.45]];tx=.62+q;hx=.5;k=Math.min(1,dt*9)}
 /* falling down: the knees give way, then the body goes over. side 1 = on the back, -1 = on the face */
 else if(p==='dead'){const a=h.pt,d=o.side||1,q=EASE(a/.32),f=EASE((a-.12)/.5),b=a>.6?Math.max(0,Math.sin((a-.6)*15))*Math.exp(-(a-.6)*9)*.05:0;bx=-d*1.52*f;by=mix(mix(.93,.62,q),d>0?.125:.135,f)+b;pz=-d*mix(0,.32,f);tx=d>0?mix(.35*q,-.03,f):mix(.2*q,.02,f);G=[[mix(-.7*q,-.12,f)*(d>0?1:.4),.14,mix(1.35*q,d>0?.42:.12,f),d>0?.6:1.3],[mix(-.5*q,.02,f),.2,mix(1.2*q,.14,f),d>0?.5:1.3]];A=[[mix(-.5*q,d>0?-.15:-2.3,f),mix(ab,1.05,f),mix(.9,.55,f)],[mix(-.2*q,d>0?.1:-.5,f),mix(ab,.75,f),mix(.9,1.0,f)]];hx=mix(.35*q,d>0?-.05:-.25,f);hy=f*.6;hz=f*.12;toe=0;k=Math.min(1,dt*20)}
 /* taking things from a shelf: one hand reaches out, the other one goes to the bag on your back */
 else if(p==='grab'){const q=o.q||0,hi=o.hi||0,u=q%1,s=Math.floor(q)%2,re=Math.sin(Math.min(1,u*1.25)*PI),bk=1-re,up=mix(-.75,-1.75,hi),low=mix(.5,.05,hi);A=[[0,ab,.4],[0,ab,.4]];A[s]=[mix(-.2,up,re),mix(.35,.04,re),mix(1.7,.3,re)];A[1-s]=[mix(up,.45,re),mix(.04,.5,re),mix(.3,1.9,re)];G=[[-.16-low*.9,.08,.3+low*1.5],[-.05-low*.75,.08,.26+low*1.6]];tx=mix(.32,.06,hi)+low*.35;ty=(s?1:-1)*mix(-.12,.28,re);hx=.12-hi*.2;k=Math.min(1,dt*20)}
 /* flying: upright while you hover, stretched out when you are fast */
 else if(p==='fly'){const w=EASE((sp-1)/11),q=Math.sin(t*2.1);bx=mix(.06+q*.02,1.38,w);by=.93;tx=mix(.02,-.12,w);A=[[mix(-.25+q*.05,-3,w),mix(ab+.38,.1,w),mix(.4,.06,w)],[mix(-.2-q*.05,.12,w),mix(ab+.34,.1,w),mix(.45,.15,w)]];G=[[mix(-.32,.07+q*.05,w),.05,mix(.62,.06,w),mix(.9,1.5,w)],[mix(.02,.1-q*.05,w),.05,mix(.42,.1,w),mix(1,1.5,w)]];hx=mix(.12,-1.02,w);tz=o.lean||0;toe=0;k=Math.min(1,dt*7)}
 if(p!=='jump')h.jl=undefined;if(!gl)h.go9=0;
 /* crouching, getting ready for a jump and landing: the hips go down, but both feet stay exactly where they are.
    One foot flat in front, the other one on its toes behind; while you move the real step goes on, only lower */
 const LOW=p==='walk'||p==='idle'||p==='carry';h.cr=mix(h.cr||0,o.cr&&!NOFLOOR[p]?1:0,Math.min(1,dt*7.5));if(h.cr<.004)h.cr=0;
 let ld=0;if(h.land>0&&!NOFLOOR[p]){h.land=Math.max(0,h.land-dt*(2.9-(h.ld||.6)));const u=1-h.land;ld=(u<.2?EASE(u/.2):1-EASE((u-.2)/.8))*(h.ld||.6)}
 h.dp=mix(h.dp||0,o.pre&&LOW?1:0,Math.min(1,dt*30));if(h.dp<.01)h.dp=0;
 if(LOW&&(h.cr||ld||h.dp)){const c=EASE(h.cr),w=h.mvw=mix(h.mvw??0,gl?1:0,Math.min(1,dt*8)),q=Math.max(ld,h.dp*.62);
  if(!gl){const F=h.gf||(h.gf=[{},{}]),B=Math.sin(t*1.5)*.006*c;h.gse=.5;for(let i=0;i<2;i++){const f=F[i],s=i?-1:1,pt=(i?.92:0)*c+(i?.3:.12)*q*(1-c);f.x=s*mix(.115,i?.15:.13,c);f.z=mix(i?-.05:.05,i?-.33:.2,c);f.y=.075*Math.cos(pt)+.12*Math.sin(pt);f.p=pt;f.a=s*mix(.12,.16,c);f.u=pt>.3?.9:0}h.go9=0;by=mix(.925,.5,c)+B;pz=mix(pz,-.05,c);px*=1-c;tz*=1-c;pv*=1-c;gl=1;if(h.pt>.3)k=Math.min(1,dt*22)}
  else{const F=h.gf;by-=.27*c;pz-=.07*c;for(let i=0;i<2;i++){F[i].x+=(i?-1:1)*.035*c;F[i].y+=Math.max(0,F[i].y-.09)*.35*c}}
  by-=.34*q*(1-c*.6);pz-=.1*q;tx+=mix(mix(.2,.5,w)*c,.55,q*(1-c));hx-=mix(mix(.1,.42,w)*c,.3,q*(1-c));ty*=1-c*.4;
  for(let i=0;i<2;i++){const a=A[i],n=i?[-.42,.2,.95]:[-.85,.16,.75],m=[a[0]*.6-.32,a[1]+.1,.95];for(let j=0;j<3;j++)a[j]=mix(a[j],mix(n[j],m[j],w),c);a[0]=mix(a[0],h.dp>.02?.85:.35,q*.85);a[1]+=(ld?.42:.12)*q;a[2]+=(ld?.5:.2)*q}
  if(ld||h.dp)k=Math.max(k,Math.min(1,dt*28))}
 else{h.mvw=0;if(h.cr>.01&&!gl){const c=h.cr;for(let i=0;i<2;i++){const g=G[i],kn=i?[.2,.1,1.8,1.2,.1]:[-1.66,.13,1.72,0,.12];for(let j=0;j<5;j++)g[j]=mix(g[j]||0,kn[j],c)}tx+=.12*c}else if(gl&&h.cr)by-=.25*h.cr;
  if(ld){if(gl)by-=.22*ld;else for(const g of G){g[0]-=.82*ld;g[2]+=1.5*ld;if(sp<1)g[3]=(g[3]||0)*(1-ld)}tx+=.42*ld;hx-=.2*ld;for(let i=0;i<2;i++){A[i][0]=mix(A[i][0],.55,ld*.8);A[i][1]+=.4*ld;A[i][2]+=.4*ld}k=Math.max(k,Math.min(1,dt*26))}}
 /* the recorded step holds for legs that do nothing else */if(gl){if(NOFLOOR[p])gl=0;else fly=1}
 /* a long gun: the left shoulder comes forward, the head keeps looking ahead */
 if(h.gun&&h.gun.s.t!=='pistol'&&!h.gun.s.hip&&!NOFLOOR[p]){const a=EASE(h.gun.w)*.46;ty-=a;hy+=a}
 if(h.em)hx+=h.em.hd||0;
 /* on top of the legs: holding food, eating, talking with the hands */
 if(h.hold&&!h.em){A[1]=[-.55,.06,1.05];if(h.eat>0){const q=Math.min(1,h.eat*3)*(.86+.14*Math.sin(t*9));A[1]=[mix(-.55,-1.2,q),mix(.06,-.42,q),mix(1.05,2.25,q)];hx-=.12}}
 if(h.strip>0&&!NOFLOOR[p]){const q=stripArms(h,A);tx-=.1*q;hx+=.3*q;k=Math.max(k,Math.min(1,dt*20))}
 if(h.mka>0&&!NOFLOOR[p]){const q=maskArms(h,A);hx+=.16*q;k=Math.max(k,Math.min(1,dt*18))}
 if(h.phone&&p!=='dead'&&p!=='cower'){A[1]=[-.95,.1,2.42];hx+=.05;if(h.talk>0){A[0]=[-.5-Math.sin(t*3.1+h.ph)*.3,.16,.9+Math.sin(t*4.3)*.4];h.talk-=dt}}
 else if(h.talk>0){h.talk-=dt;const e=Math.min(1,h.talk*3),u=t*2.3+h.ph;if(h.nog){}else if(p==='idle'||p==='desk'||p==='sit'||p==='no'||p==='wave'){A[0]=[mix(A[0][0],-.62-Math.sin(u*1.3)*.28,e),mix(A[0][1],.12+Math.sin(u)*.14,e),mix(A[0][2],1.15+Math.sin(u*1.7)*.4,e)];if(Math.sin(u*.6)>-.2)A[1]=[mix(A[1][0],-.55-Math.sin(u*1.1+2)*.3,e),mix(A[1][1],.14,e),mix(A[1][2],1.1+Math.sin(u*1.9+1)*.42,e)]}hx+=Math.sin(u*3.1)*.055*e;hy=mix(hy,0,e)}
 if(h.hurt>0){h.hurt=Math.max(0,h.hurt-dt*4);const q=Math.sin(h.hurt*PI)*.35;tx+=q*(h.hurtF?1:-1);ty+=q*.5;hx+=q*.4}
 if(gl&&k<1)for(let i=0;i<2;i++)ftAt(h,i,_gl[i]);
 const e=(r,ax,v,q=k)=>r[ax]+=(v-r[ax])*q,kh=gl?Math.max(.4,Math.min(1,dt*16)):Math.min(1,dt*9);e(h.b.rotation,'x',bx);e(h.b.rotation,'y',pv);e(h.b.rotation,'z',tz);e(h.b.position,'x',px);e(h.b.position,'z',pz);e(h.tor.rotation,'x',tx);e(h.tor.rotation,'y',ty);e(h.tor.rotation,'z',NOFLOOR[p]?0:trz??-tz*1.05);e(h.head.rotation,'x',hx-(p==='walk'?tx*.8:0),kh);e(h.head.rotation,'y',h.lookY??hy,p==='walk'?k:kh);e(h.head.rotation,'z',hz,kh);
 h.arm.forEach((a,i)=>{e(a.a.rotation,'x',A[i][0]);e(a.a.rotation,'y',(A[i][3]||0)*a.s);e(a.a.rotation,'z',a.s*A[i][1]);e(a.f.rotation,'x',-A[i][2]);e(a.f.rotation,'y',0);e(a.f.rotation,'z',0)});
 let low=9,li=0;if(!gl)h.leg.forEach((l,i)=>{const g=G[i],w=g[3]===undefined?0:g[3];e(l.a.rotation,'x',g[0]);e(l.a.rotation,'y',l.s*(g[4]||0));e(l.a.rotation,'z',l.s*g[1]);e(l.f.rotation,'x',g[2]);e(l.f.rotation,'y',0);e(l.f.rotation,'z',0);e(l.c.rotation,'x',clamp(w-g[0]-g[2],-.85,1.1));e(l.c.rotation,'y',0);e(l.c.rotation,'z',0);const y=footLow(l.a.rotation.x,l.f.rotation.x,l.c.rotation.x)[0];if(y<low){low=y;li=i}});
 /* toes stay flat while the heel comes up */
 if(!gl)h.leg.forEach((l,i)=>{const s=l.a.rotation.x+l.f.rotation.x+l.c.rotation.x;e(l.t.rotation,'x',-clamp(s,0,.95)*(i===li&&!NOFLOOR[p]?toe:.3*toe),Math.min(1,dt*30))});
 /* the lower foot always stands exactly on the ground */
 if(!NOFLOOR[p])by=fly>0?mix(-low,by,fly):-low+Math.max(0,lift);e(h.b.position,'y',by,NOFLOOR[p]||gl?k:Math.min(1,dt*30));if(gl)gaitLegs(h,k);if(h.gun&&p!=='dead'&&p!=='drive')holdGun(h,dt);else if(h.em)eatHands(h,dt);if(LOW&&h.cr>.05&&!h.gun&&!h.em&&!(h.talk>0)&&p==='idle'){const l=h.leg[0],a=h.arm[0];_sp.set(.0,-.35,0).applyQuaternion(l.a.quaternion).add(l.a.position);_sp.y+=.1;_sp.z+=.06;_sp.sub(h.tor.position).applyQuaternion(_sq.copy(h.tor.quaternion).invert());limb(a.a,a.f,RIG.ua,RIG.fa+.03,_sp,ELL,-1,EASE((h.cr-.3)/.7)*(1-(h.mvw||0)))}if(p==='sit')sitHands(h,dt,o);else if(p==='lounge'||p==='bedrest'){/* one hand lies on the belly */const a=h.arm[1];_sp.set(a.s*.05,.17,.15+(h.abd-.1)*.5);limb(a.a,a.f,RIG.ua,RIG.fa+.05,_sp,_so.set(-1,-.9,-.1),-1,EASE(h.pt/.5))}if(p==='drive'&&h.cab)wheelHands(h,h.cab,o.sw??-(o.st||0));else if(p==='drive'&&h.ride)rideHands(h,h.ride,-(o.st||0));eyeStep(h,dt,p)}
/* blinking, and eyes that look around. h.shut keeps them closed (sleeping), h.eyeT: where to look [side, up] */
function eyeStep(h,dt,p){if(!h.own&&h.lod!==0)return;const shut=h.shut??(p==='dead'?1:0);h.bl-=dt;if(h.bl<-.17)h.bl=rnd(1.4,5.2);let c=h.bl<0?1-Math.abs(h.bl+.085)/.085:0;c=Math.max(c,shut);h.lc=mix(h.lc||0,c,Math.min(1,dt*(shut?5:40)));h.lid.rotation.x=.52*Math.max(0,h.lc);
 h.sc=(h.sc??0)-dt;if(h.sc<0){h.sc=rnd(.5,2.4);h.ex=rnd()<.45?[0,0]:[rnd(-.3,.3),rnd(-.1,.1)]}const e=h.eyeT||h.ex,k=Math.min(1,dt*26),y=h.eyL.rotation.y+(clamp(e[0],-.5,.5)-h.eyL.rotation.y)*k,x=h.eyL.rotation.x+(clamp(e[1],-.3,.3)-h.eyL.rotation.x)*k;h.eyL.rotation.set(x,y,0);h.eyR.rotation.set(x,y,0)}
const OWNSTYLE={arm:1,el:.24,sway:.85,out:.1,wide:.004,lean:.012,head:.02,bob:1,late:.04,one:1};

/* ---------- skateboard ----------
   Sideways on the board with bent knees; to go faster the back foot steps down and pushes along the ground; a jump pops the board up.
   o: v speed, go (thumb on the stick), turn (radians a second), air, vy. Everything is in the skater's space: board along z */
const SK={top:.165,ank:.24};
function skatePose(h,dt,o){const s=h.sk8||(h.sk8={yaw:0,y:.95,x:0,z:0,lean:0,u:-1,w:0,tw:0,hy:0,pit:0,L:[.1,.24,.2,0,0],R:[-.1,.075,-.1,0,0],A:[[0,.5,.4],[0,.5,.4]],tx:0,cool:0,air:0,dy:0});if(h.pp!=='skate'){h.pp='skate';h.pt=0;s.u=-1;s.cool=.15;s.y=h.b.position.y;s.x=s.z=0;s.yaw=h.b.rotation.y}h.pt+=dt;const t=h.t=(h.t||0)+dt,v=o.v||0,top=o.top||10,fast=clamp(v/top,0,1);h.vs=v;
 s.lean=mix(s.lean,clamp(-(o.turn||0)*v*.022,-.42,.42),Math.min(1,dt*7));s.cool-=dt;const land=h.land>0?(h.land=Math.max(0,h.land-dt*2.6),((u)=>(u<.2?EASE(u/.2):1-EASE((u-.2)/.8)))(1-h.land)*(h.ld||.7)):0;
 /* push again when the board is slower than you want */
 if(o.air){s.u=-1;s.air+=dt}else{s.air=0;if(s.u<0&&o.go&&s.cool<0&&v<top*.93){s.u=0;s.cool=0}}
 let k=Math.min(1,dt*13),Y,X=0,Z=0,L,R,yaw,tw,hy,tx,A,pit=0,dy=0;const br=Math.sin(t*2.2)*.01;
 if(s.u>=0){const u0=s.u;s.u+=dt*mix(1.35,1.75,fast);const u=s.u,a=x=>EASE(x);if(u0<.24&&u>=.24&&h.onPush)h.onPush();
  /* 0-.24 step down ahead, .24-.56 push back, .56-.8 swing through, .8-1 back onto the board */
  const on=u<.24?a(u/.24):u<.78?1:1-a((u-.78)/.22),gz=u<.24?mix(-.3,.3,a(u/.24)):u<.56?mix(.3,-.62,(u-.24)/.32):u<.82?mix(-.62,-.5,(u-.56)/.26):mix(-.5,-.3,a((u-.82)/.18)),gy=u<.24?mix(SK.ank,.078,a(u/.24))+Math.sin(u/.24*PI)*.05:u<.5?.078:u<.56?mix(.078,.14,(u-.5)/.06):u<.82?mix(.14,.36,Math.sin((u-.56)/.26*PI*.62)):mix(.33,SK.ank,a((u-.82)/.18)),heel=u<.3?-.12*(1-u/.3):u<.56?EASE((u-.36)/.2)*.95:u<.82?1.1:1.1*(1-a((u-.82)/.18));
  yaw=mix(-1.12,-.16,on);X=mix(0,-.035,on);Z=mix(-.02,.07-Math.sin(clamp((u-.24)/.4,0,1)*PI)*.03,on);Y=.955-.06*on-Math.sin(clamp(u/.3,0,1)*PI)*.05;L=[.0,SK.ank,mix(.27,.2,on),mix(-.75,-.12,on),0,mix(-.5,.02,on)];R=[mix(0,-.21,on),gy,gz,mix(-1.4,-.06,on),heel,mix(-1.7,-.1,on)];const sw=Math.cos(clamp((u-.1)/.75,0,1)*PI);tw=mix(.5,-.12*sw,on);hy=mix(.6,.12,on);tx=mix(.12,.34,on);A=[[mix(-.1,.75*sw,on),mix(.72,.3,on),.55],[mix(.05,-.95*sw-.1,on),mix(.66,.34,on),.75]];k=Math.min(1,dt*22);if(s.u>=1){s.u=-1;s.cool=o.go&&v<top*.8?.12:.9}}
 else if(o.air){ /* pop, slide, level, reach */
  const a=s.air,vy=o.vy||0,ap=EASE(clamp(1-Math.abs(vy-1)/6,0,1)),pop=a<.09?EASE(a/.09):1-EASE((a-.09)/.2);pit=-.62*pop+(vy<-2?.05:0);dy=.17*ap;yaw=-1.15;Y=.93-.02*ap;Z=-.02-.05*pop;L=[0,SK.ank+dy+Math.sin(.62*pop)*.24+.02*ap,mix(.27,.13,pop),-.85,-.35*pop,-.55];R=[0,SK.ank+dy-Math.sin(.62*pop)*.1+pop*.05,-.3,-1.4,.5*pop,-1.75];tw=.5;hy=.62;tx=.16+.16*ap;A=[[-.35,1.15+ap*.35,.45],[-.2,1.2+ap*.35,.4]];k=Math.min(1,dt*26)}
 else if(v<.35&&!o.go){ /* standing with one foot on the ground */
  yaw=-.42;Y=.955+br;X=-.1;Z=-.04;L=[.0,SK.ank,.16,-.3,0,-.2];R=[-.27,.078,-.12,-.5,0,-.35];tw=.12;hy=.25+Math.sin(t*.5)*.25;tx=.04;A=[[.02,.16,.3],[0,.18,.3]]}
 else{const c=.045*fast+land*.24,sw=Math.sin(t*1.7)*.05;yaw=-1.18;Y=.965-c+br;Z=-.025;L=[0,SK.ank,.275,-.78,0,-.52];R=[0,SK.ank,-.3,-1.42,0,-1.78];tw=.5;hy=.62;tx=.1+fast*.16+land*.35;const bal=Math.abs(s.lean)*1.1+land*.6;A=[[-.18+sw,.55+bal,.5],[.06-sw,.6+bal,.42]]}
 const E=(q,n)=>q+(n-q)*k;s.yaw=E(s.yaw,yaw);s.y=E(s.y,Y);s.x=E(s.x,X);s.z=E(s.z,Z);s.tw=E(s.tw,tw);s.hy=E(s.hy,hy);s.tx=E(s.tx,tx);s.pit=s.pit+(pit-s.pit)*Math.min(1,dt*34);s.dy=E(s.dy,dy);for(let i=0;i<6;i++){s.L[i]=E(s.L[i]??L[i],L[i]);s.R[i]=E(s.R[i]??R[i],R[i])}for(let i=0;i<2;i++)for(let j=0;j<3;j++)s.A[i][j]=E(s.A[i][j],A[i][j]);
 /* the whole body leans into the turn, the board tips a little */
 const ln=s.lean,off=x=>Math.sin(-ln)*x;h.b.position.set(s.x+off(s.y*.55),s.y-Math.abs(ln)*.06,s.z);_qa.setFromEuler(_e.set(0,0,ln*.8));_qb.setFromEuler(_e.set(0,s.yaw,0));h.b.quaternion.copy(_qa).multiply(_qb);
 h.tor.rotation.set(s.tx,s.tw,0);h.head.rotation.set(-s.tx*.55,s.hy,0);h.arm.forEach((a,i)=>{a.a.rotation.set(s.A[i][0],0,a.s*s.A[i][1]);a.f.rotation.set(-s.A[i][2],0,0)});
 footTo(h,0,s.L[0],s.L[1],s.L[2],s.L[3],s.L[4],s.L[5]);footTo(h,1,s.R[0],s.R[1],s.R[2],s.R[3],s.R[4],s.R[5]);h.pushing=s.u>.22&&s.u<.58;if(h.gun)holdGun(h,dt)}
