/* Cars that hit cars. Every car is a real box, as long, as wide and as turned as it looks, so the bumper hits first and not the seat.
   The push goes to the place where they touch: a hit on the corner turns the other car around. */
const BMF=[1,-1],carMass=c=>{const s=c.spec;return s.tank?60:s.ride?(s.ride===1?.35:.55):Math.max(.8,s.l*s.w*.115*(s.bh>1.2?1.25:1))},carFix=c=>!!(c.show||c.net||c.dr||c.spec.plane&&!c.v&&c!==P.car),carFly=c=>c.spec.heli||c.spec.plane;
/* do the two boxes touch? n goes from b to a, p is how deep, x z is the place */
function carBox(a,b){const A=a.spec,B=b.spec,dx=b.x-a.x,dz=b.z-a.z,la=A.l/2-.04,wa=A.w/2-.05,lb=B.l/2-.04,wb=B.w/2-.05;if(dx*dx+dz*dz>(la+wa+lb+wb)**2)return null;const f=fwd(a.h),g=fwd(b.h),X=[[f.x,f.z],[f.z,-f.x],[g.x,g.z],[g.z,-g.x]];let best=null;
 for(const[x,z]of X){const d=dx*x+dz*z,e=la*Math.abs(f.x*x+f.z*z)+wa*Math.abs(f.z*x-f.x*z)+lb*Math.abs(g.x*x+g.z*z)+wb*Math.abs(g.z*x-g.x*z),p=e-Math.abs(d);if(p<=0)return null;if(!best||p<best.p-.02)best={p,nx:d>0?-x:x,nz:d>0?-z:z}}
 /* the corners that stand inside the other one */let n=0,sx=0,sz=0;const add=(o,q,l,w,r,h,l2,w2)=>{for(const i of BMF)for(const j of BMF){const x=o.x+q.x*l*i+q.z*w*j,z=o.z+q.z*l*i-q.x*w*j,ex=x-r.x,ez=z-r.z;if(Math.abs(ex*h.x+ez*h.z)<l2+.03&&Math.abs(ex*h.z-ez*h.x)<w2+.03){sx+=x;sz+=z;n++}}};add(a,f,la,wa,b,g,lb,wb);add(b,g,lb,wb,a,f,la,wa);if(n){best.x=sx/n;best.z=sz/n}else{best.x=(a.x+b.x)/2;best.z=(a.z+b.z)/2}return best}
const carVel=c=>{const f=fwd(c.h),v=c.v||0,l=c===P.car?c.vl||0:0,b=c.bmp;return{x:f.x*v+f.z*-0+(l?rgt(c.h).x*l:0)+(b?b.x:0),z:f.z*v+(l?rgt(c.h).z*l:0)+(b?b.z:0)}};
/* a push at a place: forward stays in the wheels, sideways it slides, and it turns */
function carShove(c,jx,jz,x,z,m){const f=fwd(c.h),r=rgt(c.h),ax=jx/m,az=jz/m,al=ax*f.x+az*f.z,rx=x-c.x,rz=z-c.z,I=m*(c.spec.l**2+c.spec.w**2)/12,w=clamp((rz*jx-rx*jz)/I*.62,-2.6,2.6);
 if(c===P.car){c.v+=al;c.vl=clamp((c.vl||0)+ax*r.x+az*r.z,-14,14);c.spin=clamp((c.spin||0)+w,-2.6,2.6);return}
 const b=c.bmp||(c.bmp={x:0,z:0,w:0});if(c.ai||c.unit||Math.abs(c.v||0)>2){c.v=clamp((c.v||0)+al,-4,60);b.x+=ax-f.x*al;b.z+=az-f.z*al;if(Math.abs(al)>3){b.x+=f.x*al*.25;b.z+=f.z*al*.25}}else{b.x+=ax;b.z+=az}b.w=clamp(b.w+w,-2.8,2.8);c.bk=0}
/* they are never inside each other: the light one makes room, and never into a wall */
function carApart(a,b,k){const fa=carFix(a),fb=carFix(b);if(fa&&fb)return;const ma=carMass(a),mb=carMass(b),s=fa?0:fb?1:mb/(ma+mb),p=k.p+.01;const mv=(c,x,z)=>{const x0=c.x,z0=c.z;c.x+=x;c.z+=z;const f=fwd(c.h);for(const e of BMF){const q={x:c.x+f.x*e*(c.spec.l/2-.85),z:c.z+f.z*e*(c.spec.l/2-.85)},ax=q.x,az=q.z;if(pushOut(q,c.spec.w/2,Math.max(.3,(c.y||0)+.3))){c.x+=q.x-ax;c.z+=q.z-az}}return{x:c.x-x0-x,z:c.z-z0-z}};
 if(s<1){const r=mv(b,-k.nx*p*(1-s),-k.nz*p*(1-s));const left=r.x*k.nx+r.z*k.nz;if(left>.01&&!fa){a.x+=k.nx*left;a.z+=k.nz*left}}if(s>0){a.x+=k.nx*p*s;a.z+=k.nz*p*s}}
/* one hit. Gives back how hard it was */
function carHitCar(a,b,k){const va=carVel(a),vb=carVel(b),vn=(va.x-vb.x)*k.nx+(va.z-vb.z)*k.nz;carApart(a,b,k);if(vn>=-.05)return 0;const fa=carFix(a),fb=carFix(b),ma=carMass(a),mb=carMass(b),im=(fa?0:1/ma)+(fb?0:1/mb);if(!im)return 0;const j=-vn*1.18/im;let tx=(va.x-vb.x)-vn*k.nx,tz=(va.z-vb.z)-vn*k.nz;const tl=hyp(tx,tz),fr=tl>.1?Math.min(.22*j,tl*.4/im)/tl:0,jx=k.nx*j-tx*fr,jz=k.nz*j-tz*fr;if(!fa)carShove(a,jx,jz,k.x,k.z,ma);if(!fb)carShove(b,-jx,-jz,k.x,k.z,mb);return-vn}
const carNear=(o,c)=>o!==c&&!o.dying&&Math.abs((o.y||0)-(c.y||0))<1.5&&!(carFly(o)&&(o.y||0)>1.2)&&!twCar(o)&&!twCar(c)&&o!==CL.hold;
/* your car, after every small step it drives */
function carBumps(c){const sp=c.spec;let out=0;for(const o of cars){if(!carNear(o,c))continue;const k=carBox(c,o);if(!k)continue;const now=performance.now();
  if(sp.tank&&!o.show&&!o.net&&!o.burnt&&!o.spec.tank&&Math.abs(c.v)>1&&!(o.tkT>now)){o.tkT=now+120;hurtCar(o,160)}
  const v0=Math.abs(c.v),i=carHitCar(c,o,k);if(i<=0)continue;out=Math.max(out,i);if(sp.tank)continue;
  if(i>1.2&&i<=4.6&&!((o.nuT||0)>now)){o.nuT=now+350;play('thud',.2+i*.05,1.15)}
  if(i>4.6){wild=75;shake=Math.max(shake,Math.min(.5,i*.016));if((c.crT||0)<now)setTimeout(()=>me('hit',.4),450);if(!o.show&&(o.crT||0)<now){dentCar(o,k.x,k.z,-k.nx,-k.nz,clamp((i-4)/22,0,1));o.crT=now+400}crashAt(c,k.x,k.z,k.nx,k.nz,i)}
  if(i>8&&!o.show&&!(o.hT>now)){o.hT=now+700;hurtCar(o,i*1.6);hurtCar(c,i*.5,true);if(o.patrol||o.unit)crime('ram')}
  if(o.ai&&i>4&&Math.random()<.35){say(o,wl(o,'hit'),2,true);sfx.horn()}
  if(sp.ride===1&&v0>14&&i>11&&!NETM)return-v0}return out}
/* the police and the others */
function carBumpU(c,dt){const sp=c.spec;for(const o of cars){if(!carNear(o,c)||o.show)continue;const k=carBox(c,o);if(!k)continue;const mine=o===P.car;if(sp.tank&&!mine&&!o.burnt)hurtCar(o,900*dt+40);const i=carHitCar(c,o,k);if(i<=0)continue;if(mine&&i>4&&!(c.crT>0)){c.crT=1;sfx.crash();shake=Math.max(shake,Math.min(.4,i*.03));hurtCar(o,sp.tank?90:Math.min(16,4+i*.7));dentCar(o,k.x,k.z,-k.nx,-k.nz,clamp((i-4)/24,0,.6))}if(!mine&&i>4){dentCar(c,k.x,k.z,k.nx,k.nz,clamp((i-4)/24,0,.5))}}}
/* a pushed car slides, turns, and stops. And two cars in the street never stand inside each other */
XT.step.push(dt=>{for(const c of cars){const b=c.bmp;if(!b)continue;if(c===P.car||c.net||c.dying){c.bmp=null;continue}const s=hyp(b.x,b.z);if(s<.06&&Math.abs(b.w)<.03){c.bmp=null;continue}
   const n=Math.ceil(s*dt/.4)||1,f0=fwd(c.h);for(let i=0;i<n;i++){c.x+=b.x*dt/n;c.z+=b.z*dt/n;c.h+=b.w*dt/n;const f=fwd(c.h);for(const e of BMF){const q={x:c.x+f.x*e*(c.spec.l/2-.85),z:c.z+f.z*e*(c.spec.l/2-.85)},ax=q.x,az=q.z;if(pushOut(q,c.spec.w/2,Math.max(.3,(c.y||0)+.3))){c.x+=q.x-ax;c.z+=q.z-az;const nx=q.x-ax,nz=q.z-az,l=hyp(nx,nz)||1,vn=(b.x*nx+b.z*nz)/l;if(vn<0){b.x-=nx/l*vn*1.2;b.z-=nz/l*vn*1.2;b.w*=.6}}}
    for(const o of cars){if(!carNear(o,c)||o===P.car)continue;const k=carBox(c,o);if(k)carHitCar(c,o,k)}if(!c.bmp)break}
   if(!c.bmp)continue;/* rolling forward costs less than sliding sideways */const al=b.x*f0.x+b.z*f0.z,sx=b.x-f0.x*al,sz=b.z-f0.z*al,sl=hyp(sx,sz),a2=Math.sign(al)*Math.max(0,Math.abs(al)-dt*(c.drvN?9:5.5)),s2=sl?Math.max(0,sl-dt*9)/sl:0;b.x=f0.x*a2+sx*s2;b.z=f0.z*a2+sz*s2;b.w*=Math.max(0,1-dt*3.2)}
 if(NETM)return;const L=cars.filter(c=>!carFly(c)&&Math.abs(c.x-P.x)<90&&Math.abs(c.z-P.z)<90&&!c.dying&&(c.y||0)<30);for(let i=0;i<L.length;i++){const a=L[i],ma=a.ai||a.bmp;for(let j=i+1;j<L.length;j++){const b=L[j];if(!(ma||b.ai||b.bmp)||a===P.car||b===P.car||a.unit&&!a.ai&&b.unit)continue;if(Math.abs(a.x-b.x)+Math.abs(a.z-b.z)>9||!carNear(a,b))continue;const k=carBox(a,b);if(k){k.p*=.5;carApart(a,b,k)}}}});
