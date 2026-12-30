/* Living water. A net of 128 x 128 points around you holds the height of the water. Everything that touches it pushes it:
   you, your arms and legs, cars, other swimmers, rain, explosions. The waves run out, get weaker, and in a pool they come back from the walls. */
const WVN=WTR.N,WVM=WVN-1,wvH=new Float32Array(WVN*WVN),wvV=new Float32Array(WVN*WVN),wvF=new Float32Array(WVN*WVN),wvP=new Uint8Array(WVN*WVN*4).fill(128),WV={on:0,i:0,j:0,t:0,q:0,pool:0,e:0,net:null,gx:0,k:0};
WTR.S.value=(()=>{const t=new T.DataTexture(wvP,WVN,WVN,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t})();
/* the same slow swell as in the picture, so whoever swims goes up and down with it */
const seaSwell=(x,z)=>{const u=SEAU.value;return .075*Math.sin(x*.31+z*.19+u*1.15)+.05*Math.sin(-x*.23+z*.47+u*1.5)+.022*Math.sin(x*.83-z*.52+u*2.1)};
/* the fine net itself: close points near you, wide ones far away */
function wvNet(){const n=112,g=new T.BufferGeometry(),p=new Float32Array((n+1)*(n+1)*3),N=new Float32Array((n+1)*(n+1)*3),ix=[],f=u=>32*Math.sign(u)*(.17*Math.abs(u)+.83*Math.abs(u)**3);let k=0;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){p[k]=f(i/n*2-1);p[k+2]=f(j/n*2-1);N[k+1]=1;k+=3;if(i<n&&j<n){const a=j*(n+1)+i;ix.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setIndex(ix);const m=new T.Mesh(g,waterMat(0,1));m.frustumCulled=false;m.renderOrder=1;m.matrixAutoUpdate=true;scene.add(m);WV.net=m;WV.ms=[m.material,waterMat(1,1)]}
/* push the water at a place. a > 0 lifts it, a < 0 presses it down */
function wvPush(x,z,r,a,foam=0){if(!WV.on)return;const C0=WTR.C,R=Math.ceil(r*1.8/C0),ci=Math.round(x/C0),cj=Math.round(z/C0),h=WVN/2-3;if(Math.abs(ci-WV.i)>h||Math.abs(cj-WV.j)>h)return;const r2=r*r/(C0*C0);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const I=ci+i,J=cj+j;if(Math.abs(I-WV.i)>h||Math.abs(J-WV.j)>h)continue;const w=Math.exp(-(i*i+j*j)/r2),k=(J&WVM)*WVN+(I&WVM);wvV[k]+=a*w;if(foam)wvF[k]=Math.min(1.3,wvF[k]+foam*w)}}
/* something that moves through the water: a hill in front, a hole behind. That makes the wake */
function wvBody(x,z,h,v,r,s=1){const a=clamp(v,0,9)*.00042*s,f=fwd(h);wvPush(x+f.x*r,z+f.z*r,r,a);wvPush(x-f.x*r*.9,z-f.z*r*.9,r,-a,v>1?.02*s*Math.min(2,v*.5):0)}
function wvClear(){wvH.fill(0);wvV.fill(0);wvF.fill(0)}
function wvMove(ci,cj){const di=ci-WV.i,dj=cj-WV.j;if(!di&&!dj)return;if(Math.abs(di)>=WVN||Math.abs(dj)>=WVN)wvClear();else{const z=(I,J)=>{const k=(J&WVM)*WVN+(I&WVM);wvH[k]=wvV[k]=wvF[k]=0},h=WVN/2;for(let a=0;a<Math.abs(di);a++){const I=di>0?WV.i+h+a:WV.i-h-1-a;for(let J=0;J<WVN;J++)z(I,J)}for(let a=0;a<Math.abs(dj);a++){const J=dj>0?WV.j+h+a:WV.j-h-1-a;for(let I=0;I<WVN;I++)z(I,J)}}WV.i=ci;WV.j=cj}
/* one small step of time */
function wvStep(){const n=WVN,M=WVM,H=wvH,V=wvV,p=WV.pool,C0=WTR.C,K=.075,D0=p?.9945:.991;let e=0;
 if(p){/* inside the walls only. What hits a wall comes back */const i0=Math.max(Math.ceil(POOLR.x0/C0),WV.i-n/2+1),i1=Math.min(Math.floor(POOLR.x1/C0),WV.i+n/2-2),j0=Math.max(Math.ceil(POOLR.z0/C0),WV.j-n/2+1),j1=Math.min(Math.floor(POOLR.z1/C0),WV.j+n/2-2);
  for(let j=j0;j<=j1;j++){const r=(j&M)*n,u=(Math.max(j0,j-1)&M)*n,d=(Math.min(j1,j+1)&M)*n;for(let i=i0;i<=i1;i++){const c=i&M,k=r+c,h=H[k];V[k]=(V[k]+(H[r+(Math.max(i0,i-1)&M)]+H[r+(Math.min(i1,i+1)&M)]+H[u+c]+H[d+c]-4*h)*K-h*.002)*D0}}
  for(let j=j0;j<=j1;j++){const r=(j&M)*n;for(let i=i0;i<=i1;i++){const k=r+(i&M);let h=H[k]+V[k];if(h>.3||h<-.3){h*=.9;V[k]*=.6}H[k]=h;wvF[k]*=.982}}}
 else{for(let j=0;j<n;j++){const r=j*n,u=((j-1)&M)*n,d=((j+1)&M)*n,dj=Math.abs(((j-WV.j+n/2)&M)-n/2);for(let c=0;c<n;c++){const k=r+c,h=H[k];V[k]=(V[k]+(H[r+((c-1)&M)]+H[r+((c+1)&M)]+H[u+c]+H[d+c]-4*h)*K-h*.002)*D0}
   if(dj>n/2-12){const q=1-(dj-n/2+12)*.02;for(let c=0;c<n;c++){V[r+c]*=q;H[r+c]*=q}}}
  for(let c=0;c<n;c++){const di=Math.abs(((c-WV.i+n/2)&M)-n/2);if(di>n/2-12){const q=1-(di-n/2+12)*.02;for(let j=0;j<n;j++){V[j*n+c]*=q;H[j*n+c]*=q}}}
  for(let k=0;k<n*n;k++){let h=H[k]+V[k];if(h>.35||h<-.35){h*=.9;V[k]*=.6}H[k]=h;wvF[k]*=.985}}
 WV.e=e}
/* slopes, height and foam go into the picture. The root keeps small waves smooth */
function wvDraw(){const n=WVN,M=WVM,H=wvH,q=1/(2*WTR.C)/1.6,E=v=>{v=v>1?1:v<-1?-1:v;return 128+(v<0?-Math.sqrt(-v):Math.sqrt(v))*127};for(let j=0;j<n;j++){const r=j*n,u=((j-1)&M)*n,d=((j+1)&M)*n;for(let c=0;c<n;c++){const k=r+c,o=k*4;wvP[o]=E((H[r+((c+1)&M)]-H[r+((c-1)&M)])*q);wvP[o+1]=E((H[d+c]-H[u+c])*q);wvP[o+2]=E(H[k]/.6);wvP[o+3]=Math.min(255,wvF[k]*255)}}WTR.S.value.needsUpdate=true}
/* is there water close enough to look at? */
function wvWhere(){if(FL.on||NETM)return 0;if(POOLR.on&&hyp(clamp(P.x,POOLR.x0,POOLR.x1)-P.x,clamp(P.z,POOLR.z0,POOLR.z1)-P.z)<13&&Math.abs(P.y-POOLR.y)<9)return 2;return coastD(P.x,P.z)>12&&coastD(P.x,P.z)<190&&P.y<30&&(P.x<=277&&P.z>=-281)?1:0}
let wvLs=null;function waterStep(dt){const w=wvWhere(),o=P.car&&!P.car.spec.mk?P.car:P;WTR.P.value.w=w;if(!w){if(WV.on){WV.on=0;WTR.W.value.w=0;if(WV.net)WV.net.visible=false;wvClear()}return}if(!WV.net)wvNet();
 const pool=w===2?1:0;if(!WV.on||WV.pool!==pool){wvClear();WV.pool=pool;WV.on=1;WV.net.material=WV.ms[pool];WTR.W.value.w=1;WV.net.visible=true;wvLs=null}
 /* in a pool the net stays in the middle of the pool when it fits */const S0=WVN*WTR.C,cx=pool?POOLR.x1-POOLR.x0<S0-.6?(POOLR.x0+POOLR.x1)/2:clamp(P.x,POOLR.x0,POOLR.x1):P.x,cz=pool?POOLR.z1-POOLR.z0<S0-.6?(POOLR.z0+POOLR.z1)/2:clamp(P.z,POOLR.z0,POOLR.z1):P.z,ci=Math.round(cx/WTR.C),cj=Math.round(cz/WTR.C);wvMove(ci,cj);
 const X=ci*WTR.C,Z=cj*WTR.C;WTR.W.value.set(X,Z,S0,1);WTR.P.value.set(X,Z,32,w);WTR.Y.value=POOLR.y;WTR.R.value.set(POOLR.x0,POOLR.x1,POOLR.z0,POOLR.z1);WV.net.position.set(X,pool?POOLR.y:seaM?seaM.position.y:SEA_Y,Z);WV.net.updateMatrixWorld();
 WV.t=Math.min(WV.t+dt,.05);let n=0;const st=1/60;while(WV.t>=st&&n<3){WV.t-=st;n++;
  /* you */const s=surfAt(o.x,o.z),top=o===P?P.y+(P.sw?1.35:1.75):(o.y||0)+1.4,low=o===P?P.y:(o.y||0);if(s!==null&&low<s-.02&&top>s-.35){const v=Math.abs(o.v||0),hd=o===P?(P.sw?P.h:P.mv??P.h):o.v<0?o.h+PI:o.h;if(o!==P)wvBody(o.x,o.z,hd,v,1.05,1.5);else if(P.sw)wvBody(P.x,P.z,hd,v,.36,.7);else wvBody(P.x,P.z,hd,v,.22,1.25);if(v<.6&&o===P){WV.k+=st*(P.sw?7.2:2.2);wvPush(P.x,P.z,.34,Math.sin(WV.k)*(P.sw?.0021:.0004))}/* going up or down in the water */const vy=wvLs===null?0:(low-wvLs)/st;if(Math.abs(vy)>.8)wvPush(o.x,o.z,.5,clamp(vy,-6,6)*.004,.04);wvLs=low}else wvLs=null;
  /* other people in the water, and rain */for(const p of peds){if(p.npc&&p.sa!==undefined&&hyp(p.x-X,p.z-Z)<8)wvBody(p.x,p.z,p.h,1.6,.34,1.3)}
  if(RAIN.k>.1)for(let i=0;i<RAIN.k*9;i++)if(rnd()<.6)wvPush(X+rnd(-7,7),Z+rnd(-7,7),.13,-.011);if(!pool&&rnd()<.05)wvPush(X+rnd(-7,7),Z+rnd(-7,7),.5,rnd(-.004,.004));wvStep()}
 if(n)wvDraw()}
/* every splash in the game also makes real waves */
{const s0=splash;splash=function(x,y,z,n=4,v=1){wvPush(x,z,.16+.16*v,-.011*Math.min(16,n)**.6*v,.09*Math.min(10,n)*v);return s0(x,y,z,n,v)};
 const o0=swimOn;swimOn=function(){const v=Math.min(0,P.vy);o0();const a=clamp(-v,1.2,12);wvPush(P.x,P.z,.55,-.02*a,.5+.07*a);if(v<-3){const s=surfAt(P.x,P.z)??SEA_Y;for(let i=0;i<9;i++){const q=i*.7;splash(P.x+Math.cos(q)*.6,s+.08,P.z+Math.sin(q)*.6,2,1.1+a*.06)}}};
 const e0=explode;explode=function(x,y,z,r,d,m){const s=surfAt(x,z);if(s!==null&&y<s+2.5){wvPush(x,z,1.5,-.3,1.2);for(let i=0;i<12;i++)splash(x+rnd(-1.6,1.6),s+.1,z+rnd(-1.6,1.6),3,2.4)}return e0(x,y,z,r,d,m)};
 const t0=seaStep;seaStep=function(dt){t0(dt);waterStep(dt)}}
