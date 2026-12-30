/* The north of the city: low green land with a real rocky coast, a road, a lighthouse you can climb, and rocks where the beaches end.
   CAVE is the keeper's house now (the old name stays, other files ask for it). */
/* a smooth line through points */
function smoothWay(R,n=6){const o=[],c=(a,b,d,e,t)=>.5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t*t*t);for(let i=0;i<R.length-1;i++){const A=R[Math.max(0,i-1)],B=R[i],D=R[i+1],E=R[Math.min(R.length-1,i+2)];for(let k=0;k<n;k++)o.push([0,1,2].map(j=>c(A[j],B[j],D[j],E[j],k/n)))}o.push(R[R.length-1].slice());return o}
const LHX=60,LHZ=-426.5,LHY=19.3,ROADUP=smoothWay([[0,-270,0],[0,-292,.3],[13,-318,1.5],[35,-342,2.3],[52,-368,2],[60,-390,.9],[60,-407,.05]]),CAVE={x:LHX,z:-418,r:null},TOPV={x:LHX,z:-440};
/* where the land ends. d>0: on the land */
const capeZ=x=>-400-14*Math.sin(x*.021+.6)-8*Math.sin(x*.053+2)-3*Math.sin(x*.19)-44*Math.exp(-(((x-LHX)/36)**2))-46*Math.exp(-(((x+255)/64)**2))-96*EASE(clamp((x-212)/84,0,1)),
 capeD=(x,z)=>Math.min(z-capeZ(x),x+329+4*Math.sin(z*.09)+2.5*Math.sin(z*.23)),
 capeRoad=(x,z,R)=>{let bd=1e9,by=0;for(let k=1;k<R.length;k++){const[a,b,c]=R[k-1],[d,e,f]=R[k],l=(d-a)**2+(e-b)**2;if(Math.abs(x-a)>90||Math.abs(z-b)>90)continue;const t=clamp(((x-a)*(d-a)+(z-b)*(e-b))/l,0,1),q=hyp(a+(d-a)*t-x,b+(e-b)*t-z);if(q<bd){bd=q;by=mix(c,f,t)}}return[bd,by]};
function hillShape(){const e0=estBy('hill');if(!e0.sm){e0.sm=1;e0.road=smoothWay(e0.road)}const H=HL;H.y=new Float32Array(H.w*H.h);H.rd=new Float32Array(H.w*H.h);const sm=t=>EASE(clamp(t,0,1)),hr=estBy('hill').road;
 for(let j=0;j<H.h;j++)for(let i=0;i<H.w;i++){const x=H.x0+i*H.s,z=H.z0+j*H.s,d=capeD(x,z),n1=vnoise(x*.013+3,z*.013),n2=vnoise(x*.045,z*.045+9);
  let h=(1.3+(1.2+6.2*n1*n1+1.5*n2)*sm((d-3)/34))*sm((-283-z)/34)*sm((306-x)/40);if(x<-276)h=Math.max(h,1.2*sm((-283-z)/10));
  const[bd,by]=capeRoad(x,z,ROADUP);h=mix(by,h,sm((bd-4.6)/13));
  {const cx=Math.max(0,Math.abs(x-LHX)-9),cz=Math.max(0,Math.abs(z+420)-13);h=mix(0,h,sm((hyp(cx,cz)-1)/20))}
  h=EST_L(x,z,h);
  /* the edge: a short steep step, then stones and sand down under the water */
  if(d<4)h=mix(h,-1.5,sm((4-d)/5.5));if(d<-1.5)h=-1.5-(-1.5-d)*.2-clamp((-d-14)/20,0,1)*1.6+.35*Math.sin(x*.3+z*.2)*sm((-d-2)/5);h=Math.max(h,-9);
  if(z>-284)h=x<-275?Math.min(0,coastH(Math.max(0,-276-x),x,z)):0;else if(x<-276&&z>-292)h=mix(coastH(-276-x,x,-280),h,sm((-284-z)/8));
  H.y[j*H.w+i]=h;H.rd[j*H.w+i]=Math.min(bd,capeRoad(x,z,hr)[0])}}

/* ---------- stones: cut by flat sides like real ones, darker below, a little moss on top ---------- */
function stoneGeo(seed,det,moss=1){let q=seed;const R=()=>(q=q*16807%2147483647)/2147483647;const g=flat(new T.IcosahedronGeometry(1,det)),p=g.attributes.position,cut=[];for(let i=0;i<11;i++){const u=R()*2-1,a=R()*6.283,s=Math.sqrt(1-u*u);cut.push([Math.cos(a)*s,u*.85,Math.sin(a)*s,.58+R()*.3])}
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);for(const[a,b,c,d]of cut){const k=x*a+y*b+z*c-d;if(k>0){x-=a*k*.94;y-=b*k*.94;z-=c*k*.94}}const n=1+.05*Math.sin(x*7.3+seed)*Math.sin(y*6.1+z*5.3)+.03*Math.sin(x*17+z*13+y*15);p.setXYZ(i,x*n*1.12,y*n*.92,z*n*1.12)}
 g.computeVertexNormals();const N0=g.attributes.normal;{const H={},K=i=>Math.round(p.getX(i)*400)+','+Math.round(p.getY(i)*400)+','+Math.round(p.getZ(i)*400);for(let i=0;i<p.count;i++){const q=H[K(i)]||(H[K(i)]=[0,0,0]);q[0]+=N0.getX(i);q[1]+=N0.getY(i);q[2]+=N0.getZ(i)}const V=new T.Vector3();for(let i=0;i<p.count;i++){const q=H[K(i)],l=Math.hypot(...q)||1;V.set(N0.getX(i)*.3+q[0]/l*.7,N0.getY(i)*.3+q[1]/l*.7,N0.getZ(i)*.3+q[2]/l*.7).normalize();N0.setXYZ(i,V.x,V.y,V.z)}}
 const c=new Float32Array(p.count*3),base=C('#8d877c'),dk=C('#57524b'),wt=C('#3d423f'),ms=C('#66743f'),lt=C('#a9a294');
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ny=N0.getY(i),f=Math.floor(i/3),st=.5+.5*Math.sin(y*13+x*2.2+z*1.4+seed),h=Math.sin(f*12.9898+seed)*43758.5453,r=h-Math.floor(h);let k=[0,0,0];const o=['r','g','b'];for(let e=0;e<3;e++){const w=o[e];let v=mix(base[w],st>.78?dk[w]:lt[w],st>.78?.4:st*.22);v=mix(v,dk[w],clamp(.25-y*.55,0,.7));v=mix(v,ms[w],moss*clamp((ny-.62)*2.4,0,1)*clamp(y*2,0,1)*(.35+.5*r));v=mix(v,wt[w],clamp((-y-.35)*2.2,0,.75));k[e]=v*(.88+r*.22)}c.set(k,i*3)}
 g.setAttribute('color',new T.BufferAttribute(c,3));return g}
const STONES=[];/* {m,x,z,r}: shown only when you are near enough */
/* L: x,y,z,size,turn,flat,kind. big ones are drawn finer */
function stonesPut(L,far=330){const G=[stoneGeo(11,3),stoneGeo(47,3),stoneGeo(83,3),stoneGeo(29,1),stoneGeo(61,1)],B={};for(const s of L){const big=s[3]>1.7,k=(big?(s[6]??0)%3:3+(s[6]??0)%2)+'|'+Math.round(s[0]/110)+'|'+Math.round(s[2]/110);(B[k]=B[k]||[]).push(s)}
 const col=new T.Color();for(const k in B){const[g,a,b]=k.split('|').map(Number),A=B[k],m=new T.InstancedMesh(G[g],VC,A.length);A.forEach((s,i)=>{_o.position.set(s[0],s[1],s[2]);_o.rotation.set((s[4]*1.7)%.5-.25,s[4],(s[4]*2.3)%.5-.25);_o.scale.set(s[3],s[3]*(s[5]||.85),s[3]*(.85+(s[4]%1)*.3));_o.updateMatrix();m.setMatrixAt(i,_o.matrix);const v=.86+((s[4]*7.7)%1)*.3;m.setColorAt(i,col.setRGB(v,v*.985,v*.96))});m.castShadow=g<3;m.receiveShadow=true;m.frustumCulled=false;scene.add(m);STONES.push({m,x:a*110,z:b*110,far})}
 _o.rotation.set(0,0,0);_o.scale.set(1,1,1)}
const stoneWall=(x,y,z,s,f=.85)=>{if(s>1)solid(x,z,s*1.45,s*1.45,y+s*f*.8,0,y-s*1.4)};
/* a road that lies exactly on the ground */
function roadOn(m,R,w,o={}){const c=C(o.c||'#50555a'),e=C(o.e||'#e9ecec'),n=8,pt=smoothWay(R.map(q=>q.slice()),Math.max(2,Math.round(24/R.length))+1),N=pt.map((q,i)=>{const a=pt[Math.max(0,i-1)],b=pt[Math.min(pt.length-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/l,-(b[0]-a[0])/l]}),V=(i,u,up)=>{const X=pt[i][0]+N[i][0]*u,Z=pt[i][1]+N[i][1]*u;return[X,hillY(X,Z)+up,Z]},quad=(i,u0,u1,up,q)=>{const p=[V(i,u0,up),V(i+1,u0,up),V(i+1,u1,up),V(i,u1,up)],f=(p[1][2]-p[0][2])*(p[2][0]-p[0][0])-(p[1][0]-p[0][0])*(p[2][2]-p[0][2])>0;for(const k of f?[0,1,2,0,2,3]:[0,2,1,0,3,2])m.vert(p[k][0],p[k][1],p[k][2],0,1,0,q.r,q.g,q.b)};
 for(let i=0;i<pt.length-1;i++){for(let j=0;j<n;j++)quad(i,-w/2+w*j/n,-w/2+w*(j+1)/n,.075,c);for(const s of[-1,1])quad(i,s*(w/2-.32)-.07,s*(w/2-.32)+.07,.09,e);if(i%2&&!o.nm)quad(i,-.07,.07,.09,e)}return{pt,N}}

const HILLM=[];let LHB=null;
function buildHills(){hillShape();const H=HL,CW=27,g1=C('#5f8543'),g2=C('#7a9a50'),g3=C('#94a45e'),sd=C('#c9b88c'),rk=C('#7d776d'),wet=C('#5b574f'),un=C('#4d5f5c');
 for(let c=0;c<6;c++){const i0=c*CW,i1=Math.min(H.w-1,i0+CW),p=[],k=[],ix=[],n=i1-i0+1;for(let j=0;j<H.h;j++)for(let i=i0;i<=i1;i++){const x=H.x0+i*H.s,z=H.z0+j*H.s,q=j*H.w+i,y=H.y[q],s=Math.hypot(hillY(x+2,z)-hillY(x-2,z),hillY(x,z+2)-hillY(x,z-2))/4;p.push(x,y-.02,z);const v=vnoise(x*.13,z*.13),w=vnoise(x*.028+7,z*.028),d=capeD(x,z),rr=clamp((s-.42)*3.4,0,1),sh=clamp((7-d)/5,0,1)*(y>-1?1:0),dr=clamp((5.4-H.rd[q])/1.6,0,1);for(const f of['r','g','b']){let a=mix(mix(g1[f],g2[f],v),g3[f],clamp((w-.45)*2.2,0,.8));a=mix(a,sd[f],Math.max(dr*.75,sh*.55));a=mix(a,rk[f],rr);if(y<-.5)a=mix(mix(sd[f],rk[f],.45),wet[f],clamp((-y-.5)/1.2,0,1));if(y<-1.6)a=mix(wet[f],un[f],clamp((-y-1.6)/3,0,1));k.push(a*(.9+v*.18))}}
  for(let j=0;j<H.h-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;ix.push(a,a+n,a+1,a+1,a+n,a+n+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(k,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,VCS);m.receiveShadow=true;scene.add(m);HILLM.push(m);m.hx=H.x0+(i0+i1)/2*H.s}
 let q=7;const r=()=>(q=q*16807%2147483647)/2147483647,free=(x,z,e=6)=>{const i=Math.round((x-H.x0)/H.s),j=Math.round((z-H.z0)/H.s);return H.rd[j*H.w+i]>e&&capeD(x,z)>7&&hyp(x-LHX,z+420)>19&&!estNear(x,z,6)};
 /* trees of the city, some dark pines, bushes, grass and flowers: one shape drawn many times */
 {const S=[],TM=[0,1,2,3,4].map(()=>new Merge()),tm=x=>TM[clamp(Math.floor((x+330)/128),0,4)];
  const pn=new Merge();pn.add(CYL,'#5e4028',0,1,0,.15,2.2,.15);for(let i=0;i<6;i++)pn.add(flat(new T.ConeGeometry(1,1,9)),['#2c4d2e','#325737','#3a633d'][i%3],0,1.9+i*.82,0,1.75-i*.26,1.35,1.75-i*.26,.03*(i%2),i*.7);S.push(pn.geo(false));
  const gt=new Merge(),BLD=flat(new T.ConeGeometry(1,1,3,1,true));for(let i=0;i<9;i++){const a=i*2.4,l=.32+(i%4)*.1;gt.add(BLD,['#6f9147','#829f52','#5f8240','#a3a865'][i%4],Math.cos(a)*.16,l/2-.02,Math.sin(a)*.16,.028,l,.012,Math.sin(a)*.4,a,-Math.cos(a)*.4)}S.push(gt.geo(false));
  const fl=new Merge();for(let i=0;i<6;i++){const a=i*1.9,l=.22+(i%3)*.07;fl.add(BLD,'#5f8240',Math.cos(a)*.2,l/2,Math.sin(a)*.2,.018,l,.018);fl.add(LOW,['#f4f1e4','#f0c33a','#d86a9a'][i%3],Math.cos(a)*.2,l,Math.sin(a)*.2,.05,.035,.05)}S.push(fl.geo(false));
  const L=S.map(()=>[]);for(let n=0,c=0;n<1500&&c<210;n++){const x=-318+r()*600,z=-292-r()*130,y=hillY(x,z);if(y<.7||!free(x,z,7)||vnoise(x*.022,z*.022+4)<.42)continue;const pine=r()<.42,s=pine?.95+r()*.9:1+r()*.5;if(pine){L[0].push([x,y,z,s,r()*6]);solid(x,z,.6,.6,y+5,0,y-1);MTREE.push([x,z,s*1.1])}else{const m=tm(x),n0=solids.length;tree(m.at(0,y-.06,0,0),x,z,s);if(m.lf)m.lf.base=null;m.base=null;solids.length=n0;solid(x,z,.6,.6,y+5,0,y-1)}c++}
  for(let n=0;n<170;n++){const x=-318+r()*600,z=-290-r()*135;if(free(x,z,5.5)){const m=tm(x),k=.75+r()*.7;bushG(m,x,hillY(x,z)+.42*k,z,1.05*k,.95*k,1.05*k)}}
  TM.forEach((m,k)=>{if(!m.k)return;const o=m.mesh(VCS);scene.add(o);HILLM.push(o);o.hx=-330+128*(k+.5);o.hr=430;o.hz=60})
  for(let n=0;n<2300;n++){const x=-318+r()*612,z=-289-r()*140;if(free(x,z,4.2))L[r()<.86?1:2].push([x,hillY(x,z),z,.8+r()*.8,r()*6])}
  S.forEach((g,k)=>{const nz=k?6:2;for(let h=0;h<nz;h++){const w=640/nz,x0=-330+h*w,P0=L[k].filter(a=>a[0]>=x0&&a[0]<x0+w);if(!P0.length)continue;const m=new T.InstancedMesh(g,VC,P0.length);P0.forEach((a,i)=>{_o.position.set(a[0],a[1]-.06,a[2]);_o.rotation.set(0,a[4],0);_o.scale.setScalar(a[3]);_o.updateMatrix();m.setMatrixAt(i,_o.matrix)});m.castShadow=!k;m.receiveShadow=!!k;m.frustumCulled=false;scene.add(m);HILLM.push(m);m.hx=x0+w/2;m.hr=k?w/2+120:420;m.hz=k?-190:60}});_o.scale.setScalar(1);_o.rotation.set(0,0,0)}
 /* stones along the whole shore, high ones out in the water, steep walls under the big house and at both beaches */
 {const L=[],A=(x,z,s,f=.85,up=.12)=>{const y=(x>-276&&z>276||x<-276&&z>-280?coastH(Math.max(-276-x,z-276,0),x,z):seaBed(x,z))+s*up;L.push([x,y,z,s,r()*6.28,f,Math.floor(r()*6)]);stoneWall(x,y,z,s,f)};
  for(let x=-326;x<300;x+=2.1){const e=capeZ(x);for(let k=0;k<2;k++){const o=-7+r()*9.5,s=.7+Math.pow(r(),2.2)*3.3;A(x+r()*2,e+o,s,.7+r()*.35,s>2?.2:.1)}}
  for(let z=-404;z<-284;z+=2.6)A(-329-r()*7,z,1+Math.pow(r(),1.8)*3.2,.8+r()*.3,.2);
  for(let n=0;n<26;n++){const x=-310+r()*590,s=2.4+r()*3.6;A(x,capeZ(x)-12-r()*22,s,1.1+r()*.9,.5)}
  for(let n=0;n<120;n++){const x=-318+r()*600,z=-290-r()*130;if(free(x,z,6)&&hillY(x,z)>.4)A(x,z,.35+r()*r()*1.6,.75,.15)}
  /* under the big house on the cliff */for(let n=0;n<70;n++){const e=n%2,x=e?-302-r()*13:-300+r()*86,z=e?-428+r()*68:-423-r()*14;if(H.rd[Math.round((z-H.z0)/4)*H.w+Math.round((x-H.x0)/4)]>6.5&&capeD(x,z)>1)A(x,z,1.6+r()*2.4,.95,.1)}
  /* round the lighthouse */for(let n=0;n<34;n++){const a=PI+(n/33)*PI,R1=13+r()*6;A(LHX+Math.cos(a)*R1,-426+Math.sin(a)*R1*.95,1+r()*2.1,.8,.2)}
  /* where the beach ends in the west: a long point of stone that goes out into the sea */for(let n=0;n<120;n++){const t=r(),x=-279-t*78,z=-281+(r()-.5)*(7+t*9)+4*Math.sin(t*5);A(x,z,.8+Math.pow(r(),1.5)*(2.2+t*2.4),.85+r()*.35,.22)}
  for(let n=0;n<46;n++){const t=r();A(-284-t*40,-272+r()*r()*16,.3+r()*r()*1.3,.75,.15)}
  /* and in the south */for(let n=0;n<120;n++){const t=r(),z=279+t*80,x=281+(r()-.5)*(7+t*9)+4*Math.sin(t*4);A(x,z,.8+Math.pow(r(),1.5)*(2.2+t*2.2),.85+r()*.35,.22)}
  for(let n=0;n<40;n++){const t=r();A(273-r()*r()*15,285+t*38,.3+r()*r()*1.2,.75,.15)}
  stonesPut(L)}
 /* the road, its wooden rail and small poles */
 const m=new Merge(),w=roadOn(m,ROADUP,6.4);for(let i=2;i<w.pt.length-3;i+=2)for(const s of[-1,1]){const X=w.pt[i][0]+w.N[i][0]*s*4.1,Z=w.pt[i][1]+w.N[i][1]*s*4.1;if(capeRoad(X,Z,estBy('hill').road)[0]<5)continue;const y=hillY(X,Z);m.add(CYL,'#e9ecec',X,y+.42,Z,.07,.9,.07);m.add(CYL,'#d8443a',X,y+.74,Z,.074,.14,.074)}
 {const e=estBy('hill').road,k=roadOn(m,e,6.4);let lx=0,lz=0;for(let i=4;i<k.pt.length-6;i++)for(const s of[-1,1]){const X=k.pt[i][0]+k.N[i][0]*s*4,Z=k.pt[i][1]+k.N[i][1]*s*4,y=hillY(X,Z);if(y<3.2||estPad(X,Z))continue;/* a rail where it is high */if(s>0&&hyp(X-lx,Z-lz)<12&&lx){const l=hyp(X-lx,Z-lz),h=Math.atan2(X-lx,Z-lz),y0=hillY(lx,lz);for(const v of[.42,.78])m.add(BOX,'#7d5a3a',(X+lx)/2,(y+y0)/2+v,(Z+lz)/2,.07,.13,l+.05,-Math.atan2(y-y0,l),h);solid((X+lx)/2,(Z+lz)/2,Math.abs(X-lx)+.2,Math.abs(Z-lz)+.2,y+1,0,y-1)}m.add(BOX,'#6b4a30',X,y+.45,Z,.13,.95,.13,0,Math.atan2(k.N[i][0],k.N[i][1]));if(s>0){lx=X;lz=Z}}}
 const o=m.mesh(VC);o.receiveShadow=true;scene.add(o);HILLM.push(o);o.hx=-90;o.hr=460;buildCave()}

/* ---------- the lighthouse and the house of the keeper ---------- */
const tubeG=(a,b,h,n=30,open=true)=>flat(new T.CylinderGeometry(a,b,h,n,1,open));
function buildCave(){const e=new Merge(),i=new Merge(),g=new Merge(),x=CAVE.x,z=CAVE.z,old=LAMP;LAMP=new Merge();const r=new Room('cave',x,z,1,10,8.6,3.1,{e,i,g,H:6,name:'The lighthouse',trim:'#6b4a30',cur:'#2f5f8f'});CAVE.r=r;
 r.shell({out:'#f1eee6',inn:'#e8e2d2',floor:'#9a7450',door:'wood',front:[{a:-4,b:-2.5,y0:.95,y1:2.25},{a:2.5,b:4,y0:.95,y1:2.25}],sideL:[{a:-1,b:.8,y0:.95,y1:2.25}],sideR:[],back:[]});
 /* outside: stone at the foot, a red roof with a chimney */
 for(let k=0;k<56;k++){const t=k/56*4,s=Math.floor(t),u=(t-s)*2-1,X=s<2?u*5.1:(s===2?-5.27:5.27),Z=s===0?-4.56:s===1?4.56:u*4.4;if(s===1&&Math.abs(X)<1.3)continue;e.at(x,0,z);e.add(ROCK,['#8a857b','#9a9488','#77726a'][k%3],X,.26+(k%2)*.2,Z,s<2?.4:.15,.24,s<2?.15:.4)}
 e.at(x,0,z);e.add(GAB,'#a83a2c',0,3.2,0,9.9,2.7,11.2,0,PI/2);e.add(GAB,'#f1eee6',0,3.22,0,8.9,2.2,10.3,0,PI/2);for(let k=0;k<9;k++)for(const s of[-1,1])e.add(BOX,'#8c2f23',0,3.42+k*.285,s*(4.62-k*.52),11.24,.05,.09,s*.5);e.add(BOX,'#8c2f23',0,5.95,0,11.3,.14,.3);e.add(BOX,'#8a857b',3.1,5.5,-.9,.8,2,.8);e.add(BOX,'#6b665e',3.1,6.55,-.9,.95,.14,.95);e.add(BOX,'#7d5a3a',0,2.72,4.95,2.7,.09,1.3,.16);for(const s of[-1,1])e.add(BOX,'#6b4a30',s*1.2,1.4,5.4,.1,2.6,.1);
 /* a bench, a boat, nets, a life ring, an anchor, a flag */
 e.base=null;bench(e,x-3.4,z+5.4,0);solid(x-3.4,z+5.4,1.9,.6,1);e.at(x+8.4,.05,z+3.2,.5);for(let k=0;k<9;k++){const u=k/8-.5,wd=1.25*Math.cos(u*2.7);e.add(BOX,k%2?'#2f6fb3':'#2a639f',0,.42,u*4.4,wd+.1,.62,.52);e.add(BOX,'#c79a68',0,.62,u*4.2,Math.max(.1,wd-.12),.3,.5)}for(const u of[-.9,.9])e.add(BOX,'#a8794c',0,.76,u,1.2,.05,.3);for(const s of[-1,1])e.add(BOX,'#f1eee6',s*.5,.77,0,.07,.07,2.6);for(const s of[-1.4,1.4])e.add(BOX,'#6b4a30',0,.08,s,1.5,.16,.22);e.at(x,0,z);solid(x+8.4,z+3.2,3,4,1);
 e.add(TOR,'#f4f1ea',-1.75,1.75,4.52,.34,.34,.6);for(let k=0;k<4;k++)e.add(BOX,'#d8443a',-1.75+Math.cos(k*PI/2+.78)*.34,1.75+Math.sin(k*PI/2+.78)*.34,4.53,.16,.16,.1,0,0,k*PI/2+.78);
 e.add(CYL,'#dfe3e5',-8.5,4.2,4.5,.06,8.4,.06);e.add(BOX,'#2f6fb3',-7.55,7.7,4.5,1.8,.4,.03);e.add(BOX,'#f4f1ea',-7.55,7.3,4.5,1.8,.4,.03);solid(x-8.5,z+4.5,.3,.3,8);
 for(let k=0;k<4;k++){e.add(CYL,['#7d5a3a','#8a6340'][k%2],6.1+(k%2)*.75,.5,-1.2-Math.floor(k/2)*.8,.34,.95,.34);for(const v of[.25,.75])e.add(CYL,'#3a3f44',6.1+(k%2)*.75,v,-1.2-Math.floor(k/2)*.8,.35,.05,.35)}solid(x+6.5,z-1.6,1.6,1.7,1);
 /* the way from the road and the place to stop */
 e.base=null;for(let k=0;k<30;k++){const a=k*2.4,R1=Math.sqrt(k/30);e.add(DISC,['#b5ad9b','#a9a18f','#beb6a5'][k%3],x+Math.cos(a)*R1*7,.045+k*.0004,z+10.2+Math.sin(a)*R1*3.6,2.2,.02,1.8,0,k)}
 /* the tower */
 const X=LHX,Z=LHZ,B=['#f3f0e9','#c0392b'],rr=y=>3.05-.95*(y/18.6);e.add(tubeG(3.5,3.8,.9),'#8a857b',X,.4,Z,1,1,1);for(let k=0;k<6;k++){const y0=.8+k*2.97,y1=y0+2.97;e.add(tubeG(rr(y1),rr(y0),2.97),B[k%2],X,(y0+y1)/2,Z,1,1,1);e.add(TOR,lum(B[k%2],.9),X,y0,Z,rr(y0)+.01,rr(y0)+.01,.4,PI/2)}
 for(let k=0;k<5;k++){const a=k*1.35+.6,y=3.6+k*3.2,R1=rr(y);for(const[c,w,h,d]of[['#6b665e',.86,1.36,.1],['#23303a',.6,1.1,.14]])e.add(BOX,c,X+Math.sin(a)*(R1-.02),y,Z+Math.cos(a)*(R1-.02),w,h,d,0,a);LAMP.add(BOX,'#ffdf9a',X+Math.sin(a)*(R1+.055),y,Z+Math.cos(a)*(R1+.055),.5,1,.02,0,a);e.add(BOX,'#f3f0e9',X+Math.sin(a)*(R1+.07),y,Z+Math.cos(a)*(R1+.07),.05,1.05,.03,0,a)}
 e.add(tubeG(3.45,2.15,.7),'#d9d4c8',X,18.75,Z,1,1,1);e.add(CYL,'#8f979c',X,19.2,Z,3.45,.2,3.45);for(let k=0;k<20;k++){const a=k/20*2*PI,b=(k+.5)/20*2*PI,l=2*3.3*Math.sin(PI/20)+.02;e.add(CYL,'#2b3238',X+Math.sin(a)*3.3,LHY+.55,Z+Math.cos(a)*3.3,.035,1.12,.035);for(const v of[.38,.74,1.1])e.add(BOX,v>1?'#c0392b':'#2b3238',X+Math.sin(b)*3.26,LHY+v,Z+Math.cos(b)*3.26,l,v>1?.07:.035,v>1?.07:.035,0,b)}
 /* the glass room on top */e.add(tubeG(1.55,1.62,.8),'#f3f0e9',X,LHY+.4,Z,1,1,1);for(let k=0;k<10;k++){const a=k/10*2*PI;e.add(BOX,'#2b3238',X+Math.sin(a)*1.5,LHY+1.75,Z+Math.cos(a)*1.5,.08,2,.08,0,a)}g.add(tubeG(1.47,1.47,1.95),'#fff',X,LHY+1.76,Z,1,1,1);e.add(CYL,'#2b3238',X,LHY+2.76,Z,1.68,.12,1.68);e.add(CON,'#a83a2c',X,LHY+3.4,Z,1.75,1.25,1.75);e.add(SPH,'#c9a65a',X,LHY+4.12,Z,.2);e.add(CYL,'#c9a65a',X,LHY+4.7,Z,.03,1.1,.03);e.add(CYL,'#59626a',X,LHY+1,Z,.3,1.1,.3);LAMP.add(EYE,'#fff3c4',X,LHY+1.8,Z,.55,.75,.55);for(let k=0;k<5;k++)e.add(TOR,'#c9a65a',X,LHY+1.3+k*.25,Z,.56,.56,.35,PI/2);
 e.add(BOX,'#5a3a22',X,LHY+.98,Z+1.56,.75,1.75,.08);e.add(SPH,'#c9a65a',X+.27,LHY+.95,Z+1.62,.045);
 solid(X,Z,5,5,19,0,-1);solid(X,Z,2.3,2.3,LHY+3,0,LHY-.3);FLOORS.push({x0:X-3.4,x1:X+3.4,z0:Z-3.4,z1:Z+3.4,y:LHY,ell:[X,Z,3.38,3.38]});for(let k=0;k<26;k++){const a=k/26*2*PI;solid(X+Math.sin(a)*3.45,Z+Math.cos(a)*3.45,.5,.5,LHY+1.15,0,LHY-.3)}
 /* inside: bed, stove, radio table, sea maps, barrels, and the iron stairs that go up into the tower */
 r.bed(-3.7,-2.6,1.3,'#35597f');r.solid(-3.7,-2.6,1.5,2.3,.8);r.rug(-.4,.6,2.6,1.8,'#7a3f35');r.table(2.9,2.5,1.7,.8,'#7d5a3a');r.chair(2.9,1.75,0,'#6b4a30');
 r.add(BOX,'#3a4148',3.3,.98,2.6,.6,.4,.36);for(let k=0;k<3;k++)r.add(CYL,'#c9a65a',3.12+k*.18,.92,2.41,.045,.03,.045,PI/2);LAMP.add(BOX,'#ffb35a',r.X(3.3),1.27,r.Z(2.415),.34,.08,.01);r.add(CYL,'#aeb6bb',3.52,1.45,2.6,.008,.7,.008);r.decor('mugs',2.5,.77,2.55,'#c0392b');r.decor('books',2.15,.77,2.4);
 r.add(BOX,'#2b2f33',4.3,.45,-.4,.75,.9,.8);r.solid(4.3,-.4,.9,.9,1);r.add(BOX,'#1c1f22',4.3,.93,-.4,.82,.06,.86);r.add(CYL,'#23272b',4.45,2,-.4,.09,2.1,.09);LAMP.add(BOX,'#ff8a3a',r.X(3.915),.5+.185,r.Z(-.4),.02,.26,.44);r.add(SPH,'#8a3f22',4.2,1.1,-.3,.17,.15,.17);r.add(CYL,'#59626a',3.95,1.14,-.3,.02,.16,.02,0,0,1.2);
 for(const[a,b,c]of[[-1.6,1.85,'#2f6fb3'],[.1,1.75,'#8a6a3a']]){r.pic(a-1.2,b,4.1,PI,c)}r.add(BOX,'#e8dcbc',-4.83,1.75,1.9,.02,1,1.5);for(let k=0;k<6;k++)r.add(BOX,'#7fa6b5',-4.815,1.5+k*.11,1.4+((k*7)%5)*.2,.012,.05,.5);
 for(const[a,b,s]of[[4.25,-3.4,1],[3.5,-3.55,.9],[4.3,-2.55,.85]]){r.add(CYL,'#7d5a3a',a,.48*s,b,.33*s,.95*s,.33*s);for(const v of[.24,.72])r.add(CYL,'#3a3f44',a,v*s,b,.342*s,.05,.342*s);r.solid(a,b,.66,.66,1)}
 r.add(TOR,'#c9b58a',1.8,.08,-3.6,.32,.32,.9,PI/2);r.add(TOR,'#c9b58a',1.8,.2,-3.6,.27,.27,.9,PI/2);
 /* the arch into the tower */r.add(BOX,'#6b665e',0,1.3,-4.12,1.75,2.6,.12);r.add(BOX,'#1c2024',0,1.2,-4.05,1.35,2.35,.06);for(let k=0;k<7;k++)r.add(BOX,'#8f979c',-.1+k*.05,.12+k*.3,-3.98+.0,1.2-k*.06,.05,.12);for(const s of[-1,1])r.add(CYL,'#59626a',s*.62,1.2,-3.95,.03,2.3,.03);r.solid(0,-4.15,1.8,.3,3);
 r.use(0,-3.5,1.7,'Climb the tower',()=>lhClimb(1));USES.push({x:X,z:Z+2.3,y:LHY,r:1.5,t:'Go down',f:()=>lhClimb(0)});
 const E=e.mesh(VCS),n=i.mesh(VC,false),gl=g.mesh(PANE,false);gl.renderOrder=3;const lm=LAMP.mesh(LAMPM,false);LAMP=old;scene.add(E,n,gl,lm);for(const o of[E,gl,lm]){HILLM.push(o);o.hx=LHX;o.hr=700}E.castShadow=true;INSIDE.push({m:n,x,z,far:60});
 /* the light that turns at night */
 {const q=new T.CylinderGeometry(.35,5.5,70,20,14,true);q.rotateZ(PI/2);q.translate(35.5,0,0);const p=q.attributes.position,c=new Float32Array(p.count*3);for(let k=0;k<p.count;k++){const v=Math.pow(clamp(1-p.getX(k)/70,0,1),2.8)*1.6;c.set([v,v,v*.8],k*3)}q.setAttribute('color',new T.BufferAttribute(c,3));const M=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});LHB=new T.Group();for(const s of[0,PI]){const o=new T.Mesh(q,M);o.rotation.y=s;LHB.add(o)}LHB.M=M;LHB.position.set(X,LHY+1.8,Z);LHB.visible=false;scene.add(LHB)}
 r.e=r.i=r.g=null}
function lhClimb(up){sfx.door&&sfx.door();fadeDo(()=>{if(up){P.x=LHX;P.z=LHZ+2.55;P.y=LHY;P.h=yaw=0}else{P.x=CAVE.x;P.z=CAVE.z-2.6;P.y=.19;P.h=yaw=0}P.vy=0;P.v=0;P.air=false;pitch=up?.05:.16;camP.set(P.x,P.y+2,P.z-3)},up?'Up the stairs…':'')}
function capeStep(dt){const f=scene.fog?scene.fog.far:340;for(const m of HILLM)if(m.hx!==undefined)m.visible=camP.z<(m.hz??90)+(P.y>14?200:0)&&Math.abs(camP.x-m.hx)<Math.max(m.hr||400,P.y>14&&!(m.hr<300)?f+100:0);
 if(frameN%12===5)for(const s of STONES)s.m.visible=hyp(camP.x-s.x,camP.z-s.z)<Math.min(s.far,f)+80;
 if(LHB){const on=night>.25&&!NETM&&hyp(camP.x-LHX,camP.z-LHZ)<620;LHB.visible=on;if(on){LHB.rotation.y+=dt*.55;LHB.M.opacity=.34*clamp((night-.25)*2,0,1)}}}
/* cars and people of the city do not run into the sea here */
const capeKeep=o=>{const e=capeZ(o.x)+6;if(o.z<e)o.z=e;if(o.x<-321)o.x=-321};
