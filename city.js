/* The city: 9 x 9 blocks, 60 m apart, 12 m roads. A beach in the west and south, hills in the north, the airport in the east. +y up, metres. */
const scene=new T.Scene(),N=9,PITCH=60,HALF=24,EDGE=270,WALK=.15,WB={x0:-470,x1:640,z0:-480,z1:700},EX=636;
const blockC=i=>-240+i*PITCH,nodeC=i=>-EDGE+i*PITCH,blockI=x=>Math.round((x+240)/60);
const solids=[]; // {x0,x1,z0,z1: footprint, h: top, b: bottom, tag}
let solid=(x,z,w,d,h=9,tag,b=-1.2)=>solids.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h,tag,b});
/* the hills: heights every 4 m, and the drawn ground is made of exactly the same triangles */
const HL={x0:-336,z0:-484,s:4,w:162,h:51,y:null};
function hillY(x,z){const H=HL,u=(x-H.x0)/H.s,v=(z-H.z0)/H.s,i=Math.floor(u),j=Math.floor(v);if(!H.y||i<0||j<0||i>=H.w-1||j>=H.h-1)return 0;const a=u-i,b=v-j,k=j*H.w+i,A=H.y[k],B=H.y[k+1],C1=H.y[k+H.w],D=H.y[k+H.w+1];return a+b<1?A+(B-A)*a+(C1-A)*b:D+(C1-D)*(1-a)+(B-D)*(1-b)}
/* the coast in the west and the south: how far you are from the road, and how the sand goes down into the sea */
/* the street where friends live, only in the city with friends */const STR={on:0,L:[]};/* online the houses in the city are not there: everybody lives on the island */let esOff=()=>false;/* somebody is in a room under the ground there */let UND=()=>null,fsHot=()=>false,fsMine=()=>false;
const SEA_Y=-1.1,SEATS=[],POOLR={on:false,x0:0,x1:0,z0:0,z1:0,y:.06,a:-.85,b:-1.75},COAST=[[7,-.02],[14,-.14],[22,-.38],[30,-.72],[37,-1.06],[44,-1.62],[52,-2.5],[64,-4],[82,-6],[130,-8.5],[400,-9]];
const coastD=(x,z)=>z>276&&x>=-700&&onPark(x,z)||EPAD&&EPAD(x,z)?0:x<-700?z>0?isD(x,z):wetD(snoOutY(x,z)):x>276||z<-280?offD(x,z)>0?wetD(offY(x,z)):z<-284&&x<=308?wetD(hillY(x,z)):0:x>=-276&&z<=276?0:x<-276&&z>276?hyp(x+276,z-276):Math.max(-276-x,z-276);
/* the land in the north and the east ends in the sea too. offD: how far outside it you are, offY: the slope that goes down under the water */
const offA=(x,z)=>[clamp(x,-336,308),clamp(z,-483.9,-280)],offB=(x,z)=>[clamp(x,276,EX),clamp(z,-485,309)],offQ=(x,z)=>{const a=offA(x,z),b=offB(x,z),d=hyp(x-a[0],z-a[1]),e=hyp(x-b[0],z-b[1]);return d<=e?[d,a[0],a[1]]:[e,b[0],b[1]]},offD=(x,z)=>x>=276&&x<=EX&&z>=-485&&z<=309||x>=-336&&x<=308&&z>=-483.9&&z<=-280?0:offQ(x,z)[0],
 offY=(x,z)=>{const[d,a,b]=offQ(x,z),h=a<308&&b<=-280?hillY(a,b):0,w=26+h*1.35,u=clamp(d/w,0,1);return mix(h,-9,u*(.45+.55*u))+(h>4?Math.sin(u*PI)*(2.6*Math.sin(x*.09+z*.05)+1.7*Math.sin(z*.17-x*.12)):Math.sin(clamp(d/26,0,1)*PI)*(.8*Math.sin(x*.13+z*.09)+.6*Math.sin(z*.21-x*.16)))},wetD=y=>y>-1?0:37+(-1-y)*7;
function coastH(d,x,z){d=Math.min(d,399);if(d<5.4)return WALK;if(d<7)return d<5.8?WALK:-.02;let i=0;while(COAST[i+1][0]<d)i++;const a=COAST[i],b=COAST[i+1];let y=mix(a[1],b[1],(d-a[0])/(b[0]-a[0]));if(d<46){const k=Math.min(1,(d-7)/6)*Math.min(1,(46-d)/10);y+=k*.075*(Math.sin(x*.31+z*.17)+Math.sin(z*.43-x*.12)*.7)}return y}
const coastY=(x,z)=>coastH(coastD(x,z),x,z),poolY=x=>mix(POOLR.a,POOLR.b,clamp((x-POOLR.x0)/(POOLR.x1-POOLR.x0),0,1));
/* the exact height of what you walk on: floors inside, courts, paths, plazas. Rooms are sorted by block, so this stays quick */
const RGR={v:-1,m:null};let roomV=0;
function roomsAt(k){if(RGR.v!==roomV){RGR.v=roomV;RGR.m=new Map();for(const r of ROOMS){if(r.y0||r.k==='cave')continue;const q=blockI(r.x)*64+blockI(r.z);RGR.m.has(q)?RGR.m.get(q).push(r):RGR.m.set(q,[r])}}return RGR.m.get(k)}
const inRoomFlat=(L,x,z)=>{if(L)for(const r of L)if(Math.abs(x-r.x)<r.w/2-.02&&Math.abs(z-r.z)<r.d/2-.02)return true;return false};
function blockY(bx,bz,x,z){if(inRoomFlat(roomsAt(bx*64+bz),x,z))return .188;const k=KIND[bz]&&KIND[bz][bx],a=x-blockC(bx),b=z-blockC(bz),A=Math.abs(a),B=Math.abs(b);if(k==='gas'&&b>-15.6&&b<18.1&&(A>20.4||B>20.4))return .19;if(A>20.5||B>20.5)return k==='home'&&HOMEP.on&&x>HOMEP.g0&&x<HOMEP.g1&&b<-20?.2:WALK;
 if(k==='tower')return A<1.5&&B<20?.205:.17;if(k==='sky')return b<-8.2&&b>-20.4&&a>-19.6&&a<5.4?.21:a>12.5&&a<17.8&&b<-10?.215:.17;if(k==='plaza'||k==='ware'||k==='gas')return .2;if(k==='park')return A<2||B<2||hyp(a,b)<8?.212:.17;if(k==='football')return A<15.5&&B<20?.212:.17;if(k==='hoops')return A<7.5&&B<13?.226:A<8.5&&B<14.5?.21:.17;if(k==='fix')return A<6&&b>4.2&&b<19?.2:.17;if(k==='bank')return A<17.6&&b>9.4&&b<15.8?.23:A<17.6&&b>=15.8&&b<17.3?.21:.17;if(k==='home'&&HOMEP.on){if(x>HOMEP.g0&&x<HOMEP.g1&&z<HOMEP.gb)return .2;if(Math.abs(x-HOMEP.x)<1&&z<HOMEP.f)return .215}return .17}
const HOMEP={on:false,x:0,f:0,g0:0,g1:0};
function airY(x,z){if(z>-127&&z<-109&&(Math.abs(x-304)<11.4||Math.abs(x-330)<11.4))return .04;const u=x-AIR.x,v=z-AIR.z;if(Math.abs(u)<AIR.w&&Math.abs(v)<AIR.d)return .19;if(u<-AIR.w+.4&&u>-AIR.w-7.5&&Math.abs(v)<AIR.d+3)return .15;return Math.abs(x-AIR.rw)<16||x>AIR.ax&&x<AIR.rw-34&&z>-232&&z<98?.012:0}
let EST_G=null,EST_L=null,EPAD=null;
const groundY=(x,z)=>{if(NETM)return 0;if(EST_G){const e=EST_G(x,z);if(e!==null)return e}if(x<-700)return zoneY(x,z);if((z<-280||x>276)&&offD(x,z)>0)return offY(x,z);if(z<-280)return hillY(x,z);if(x<-276||z>276)return x>276?0:coastY(x,z);if(x>276||z<-276)return x>276?airY(x,z):0;if(POOLR.on&&x>POOLR.x0&&x<POOLR.x1&&z>POOLR.z0&&z<POOLR.z1)return poolY(x);const bx=blockI(x),bz=blockI(z);return Math.abs(x-blockC(bx))<HALF&&Math.abs(z-blockC(bz))<HALF?blockY(bx,bz,x,z):0};
/* where feet can stand: the ground, or a flat roof if you come from above */
/* the cellar of the bank: a floor deep down, and one long flight of stairs (from x1 at the top to x0 at the bottom) */
const UG={y:-6.2,x0:2,x1:14,z0:-79.1,z1:-75.9,top:.19,X0:-20,X1:20,Z0:-80.5,Z1:-50.5,on:false},inShaft=(x,z)=>x>UG.x0-.05&&x<UG.x1+.05&&z>UG.z0&&z<UG.z1;
function cellarY(x,z,y){if(!UG.on)return null;if(inShaft(x,z)&&y<2){const v=clamp((UG.x1-x)/(UG.x1-UG.x0),0,1)*22,i=Math.min(21,Math.floor(v));return Math.min(UG.top,(v>=21.98?0:.14)+UG.top+(UG.y-UG.top)/22*(i+1-clamp(1-(v-i)/.3,0,1)))}return y<-1&&x>UG.X0-1&&x<UG.X1+1&&z>UG.Z0-1&&z<UG.Z1+1?UG.y:null}
/* upper floors with a hole for the stairs, and the stairs themselves */
const FLOORS=[],STAIRS=[];
function platY(x,z,y,g){for(const f of FLOORS)if(y>f.y-(f.low||.9)&&!(f.ell&&((x-f.ell[0])/f.ell[2])**2+((z-f.ell[1])/f.ell[3])**2>1)&&!(f.h2&&x>f.h2[0]&&x<f.h2[1]&&z>f.h2[2]&&z<f.h2[3])&&x>f.x0&&x<f.x1&&z>f.z0&&z<f.z1&&!(f.hole&&x>f.hole[0]&&x<f.hole[1]&&z>f.hole[2]&&z<f.hole[3]))g=Math.max(g,f.y);for(const s of STAIRS)if(x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1){const u=clamp(s.x?(x-s.x0)/(s.x1-s.x0):(z-s.z0)/(s.z1-s.z0),0,1);let h=mix(s.a,s.b,u);if(s.n){/* real steps: flat, with a short rise at every edge */const v=(s.b>s.a?u:1-u)*s.n,i=Math.min(s.n-1,Math.floor(v));h=Math.min(s.a,s.b)+Math.abs(s.b-s.a)/s.n*Math.min(s.n,i+1+clamp((v-i-.7)/.3,0,1))}if(y>h-.9)g=Math.max(g,h)}return g}
const standY=(x,z,y)=>{const q=cellarY(x,z,y);if(q!==null)return q;let g=groundY(x,z);if(y>3)for(const r of ROOMS)if(r.top&&y>r.top-.8&&Math.abs(x-r.x)<r.w/2+.2&&Math.abs(z-r.z)<r.d/2+.2)g=Math.max(g,r.top);g=FLOORS.length?platY(x,z,y,g):g;return STADS.length&&!NETM?stadY(x,z,y,g):g};
/* the floor under somebody, wherever they are */
const footY=p=>standY(p.x,p.z,p.y||0);
/* solids sorted into 16 m squares, so each check only looks at what is close */
let gridDirty=true,grid=new Map();const NONE=[];
function near(x,z){if(gridDirty){gridDirty=false;grid=new Map();for(const s of solids)for(let i=Math.floor((s.x0-2)/16);i<=Math.floor((s.x1+2)/16);i++)for(let j=Math.floor((s.z0-2)/16);j<=Math.floor((s.z1+2)/16);j++){const k=i*1000+j;grid.has(k)?grid.get(k).push(s):grid.set(k,[s])}}return grid.get(Math.floor(x/16)*1000+Math.floor(z/16))||NONE}
function pushOut(o,r,y=0){let hit=false;for(const s of near(o.x,o.z)){if(y>s.h||y<s.b||o.x<s.x0-r||o.x>s.x1+r||o.z<s.z0-r||o.z>s.z1+r)continue;const cx=clamp(o.x,s.x0,s.x1),cz=clamp(o.z,s.z0,s.z1),dx=o.x-cx,dz=o.z-cz,d=hyp(dx,dz);
  if(d>=r)continue;hit=true;if(d>1e-4){o.x=cx+dx/d*r;o.z=cz+dz/d*r}else{const a=[o.x-s.x0,s.x1-o.x,o.z-s.z0,s.z1-o.z],m=a.indexOf(Math.min(...a));if(m===0)o.x=s.x0-r;if(m===1)o.x=s.x1+r;if(m===2)o.z=s.z0-r;if(m===3)o.z=s.z1+r}}
 worldClamp(o);return hit}

/* materials that change at night */
/* two kinds of front, 4 x 4 windows each: brick with sash windows, and office glass */
const FR=[0,1].map(k=>{const Z=512,q=Z/4,lit=(i,j)=>(i*7+j*5+i*j+k*3)%5<2,a=ctex(Z,Z,g=>{g.fillStyle=k?'#e9ecee':'#f1ece4';g.fillRect(0,0,Z,Z);if(!k){for(let y=0;y<Z;y+=8)for(let x=-16+(y/8%2)*8;x<Z;x+=16){const v=205+Math.random()*50|0;g.fillStyle=`rgb(${v},${v-6},${v-12})`;g.fillRect(x+.7,y+.7,14.6,6.6)}}
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*q,y=j*q;if(!k){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+27,y+104,76,8);g.fillStyle='#d9d3c8';g.fillRect(x+24,y+20,80,84);g.fillStyle='#c4beb2';g.fillRect(x+20,y+99,88,8);const l=g.createLinearGradient(0,y+26,0,y+98);l.addColorStop(0,'#1d2a33');l.addColorStop(.55,'#3f5a69');l.addColorStop(1,'#25333c');g.fillStyle=l;g.fillRect(x+30,y+26,68,72);if((i*3+j*7)%4<2){g.fillStyle='rgba(222,212,190,.75)';g.fillRect(x+30,y+26,68,20+((i*5+j*3)%4)*9)}g.fillStyle='#e4dfd5';g.fillRect(x+30,y+60,68,4);g.fillRect(x+62,y+26,4,72);if((i+j*3)%7===0){g.fillStyle='#b9bcbb';g.fillRect(x+38,y+72,50,28);g.fillStyle='#7f8483';for(let n=0;n<5;n++)g.fillRect(x+42,y+76+n*5,42,2)}}
   else{const l=g.createLinearGradient(x,y,x+q,y+q);l.addColorStop(0,'#5d7f93');l.addColorStop(.5,(i+j)%3?'#34505f':'#7f9fae');l.addColorStop(1,'#223845');g.fillStyle=l;g.fillRect(x+4,y+16,q-8,q-24);g.fillStyle='#8f979c';g.fillRect(x,y,4,q);g.fillRect(x+q-4,y,4,q);g.fillRect(x+q/2-2,y+16,4,q-24);g.fillStyle='#c5cacd';g.fillRect(x,y+q-10,q,10)}}}),
  b=ctex(Z,Z,g=>{g.fillStyle='#000';g.fillRect(0,0,Z,Z);for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(lit(i,j)){g.fillStyle=['#ffd07a','#ffb95a','#f4e6c0'][(i+j*2)%3];k?g.fillRect(i*q+6,j*q+18,q-12,q-30):(g.fillRect(i*q+31,j*q+27,30,32),g.fillRect(i*q+67,j*q+27,30,32),g.fillRect(i*q+31,j*q+65,30,32),g.fillRect(i*q+67,j*q+65,30,32))}});
 for(const t of[a,b])t.wrapS=t.wrapT=T.RepeatWrapping;return new T.MeshPhongMaterial({vertexColors:true,map:a,emissive:0xffffff,emissiveMap:b,emissiveIntensity:0,shininess:k?70:8,specular:k?0x666666:0x0a0a0a,envMap:k?ENV:null,reflectivity:.12,color:new T.Color().setScalar(k?1.15:1.4)})});
const BULB=basic({color:0xdfe6ec}),POOL=basic({color:0xffd890,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:T.AdditiveBlending,map:ctex(64,64,g=>{const r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(1,'#000');g.fillStyle=r;g.fillRect(0,0,64,64)})});
const signs=[];
function sign(txt,x,y,z,w,h,ry,bg,fg){const t=ctex(512,Math.round(512*h/w),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;let s=H*.68;g.font=`900 ${s}px Rubik,sans-serif`;const m=g.measureText(txt).width;if(m>W*.9)s*=W*.9/m;g.font=`900 ${s}px Rubik,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+s*.04)});
 const m=new T.Mesh(new T.PlaneGeometry(w,h),basic({map:t}));m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);signs.push(m);return m}

/* building blocks */
function winBox(w,x,z,bw,bd,h,c,y0=WALK){ // walls with windows
 const k=C(c),q=(ax,az,bx,bz,nx,nz,len)=>{const U=Math.round(len/3)/4,V=Math.round(h/3.2)/4,P=[[ax,y0,az,0,0],[bx,y0,bz,U,0],[bx,y0+h,bz,U,V],[ax,y0,az,0,0],[bx,y0+h,bz,U,V],[ax,y0+h,az,0,V]];for(const p of P)w.vert(p[0],p[1],p[2],nx,0,nz,k.r,k.g,k.b,p[3],p[4])};
 const a=x-bw/2,b=x+bw/2,c0=z-bd/2,d=z+bd/2;q(a,d,b,d,0,1,bw);q(b,c0,a,c0,0,-1,bw);q(b,d,b,c0,1,0,bd);q(a,c0,a,d,-1,0,bd)}
function tree(m,x,z,s=1,palm){MTREE.push([x,z,s,palm]);if(palm){m.add(CYL,'#a3764a',x,2.6*s,z,.17,5.2*s,.17,0,0,.06);for(let a=0;a<7;a++)m.add(CON,a%2?'#4d7a36':'#5e8c41',x-.15+Math.cos(a*.9)*1.05*s,5.1*s,z+Math.sin(a*.9)*1.05*s,.3*s,2.4*s,.1*s,0,-a*.9,-1.9);return}
 m.add(TAP(.6,1),'#7a5638',x,1.1*s,z,.17*s,2.2*s,.17*s);for(let i=0;i<9;i++){const a=i*2.4+x,r=(i%3)*.42*s;m.add(LOW,['#3d6b2f','#4c7d38','#335a28','#5a8a3f'][(i+Math.abs(x|0))%4],x+Math.cos(a)*r,(2.7+(i*.61)%1.5)*s,z+Math.sin(a)*r,(.75+(i%4)*.12)*s,(.62+(i%3)*.12)*s,(.75+(i%4)*.12)*s,i,i*2)}solid(x,z,.5,.5,3)}
function bench(m,x,z,r=0){const k=[Math.cos(r),Math.sin(r)];solid(x,z,Math.abs(k[0])>.7?1.9:.5,Math.abs(k[0])>.7?.5:1.9,.9);for(const e of[-.46,.46])SEATS.push({x:x+e*k[0]+k[1]*.04,z:z-e*k[1]+k[0]*.04,y:.15,h:r,k:'sit'});m.add(BOX,'#a8703d',x,.6,z,1.9,.1,.55,0,r);m.add(BOX,'#a8703d',x-k[1]*.27,.95,z-k[0]*.27,1.9,.45,.09,0,r);for(const s of[-.75,.75])m.add(BOX,'#39424b',x+s*k[0],.38,z-s*k[1],.09,.45,.5,0,r)}
const WALLS=['#cdb492','#b4705a','#b6c0c7','#cfc3ac','#a3614f','#a3b4bf','#d8c9a8','#bb978a'];
const PLACES=[]; // places you can use

function building(m,w,x,z,bw,bd,h,c,seed,b,cx){cx=inner(cx);const G=4.6;winBox(w,x,z,bw,bd,h-G,c,G+.1);const st='#7e776c';m.add(BOX,st,x,G,z,bw+.5,.35,bd+.5);m.add(BOX,'#4b5055',x,h+.2,z,bw+.1,.3,bd+.1);for(const e of[-1,1]){m.add(BOX,st,x,h+.55,z+e*(bd/2),bw+.5,1,.35);m.add(BOX,st,x+e*(bw/2),h+.55,z,.35,1,bd+.5)}
 m.add(BOX,'#8b9196',x+bw*.2,h+1.4,z-bd*.15,3,2,2.4);m.add(CYL,'#6b7176',x-2,h+1.1,z-3,.5,1.6,.5);for(let i=0;i<3;i++)m.add(BOX,'#a3a9ad',x-bw*.3+i*1.8,h+.8,z+bd*.3,1.2,.8,1.2);if(seed%3===0){m.add(CYL,'#6b4630',x-bw*.25,h+3,z+bd*.15,1.3,2.6,1.3);m.add(CON,'#54382a',x-bw*.25,h+4.8,z+bd*.15,1.5,1,1.5);for(const q of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])m.add(CYL,'#4a4f54',x-bw*.25+q[0],h+1,z+bd*.15+q[1],.07,1.8,.07)}
 const aw=['#7d2320','#1f3f5f','#2f5a42','#8a6a2a'][seed%4];m.add(BOX,aw,x,3.55,z+b*(bd/2+.85),4.6,.1,1.7,b*.14);for(const e of[-2.1,2.1])m.add(CYL,'#2b3035',x+e,1.8,z+b*(bd/2+1.5),.04,3.4,.04);
 const r=new Room('tower',x,z,b,bw,bd,4.3,{e:m,i:cx.i,g:cx.g,H:h});r.top=h+.36;towerLobby(r,seed);r.solid(0,-bd/2+.1,bw,.2,h);liftCut(r,[m,w,cx.i,cx.g,LAMP]);addRoomMesh(cx,x,z,44)}
/* seven kinds of neighbour houses. Laid out like a room: the street is on the +z side */
let houseN=0;
const WC=['#d9d3c4','#6f8aa0','#c9b06a','#8fa58c','#b9c4c9','#a9583f','#4e6072','#d8b9a0','#e3dfd4'],RC=['#4a4f54','#5e3a30','#6b5138','#3b444c','#7a3f2e'];
function house(m,x,z,f,cx){cx=inner(cx);const n=houseN++,st=n%7,v=Math.floor(n/7),seed=n,wh='#ece9e1',dk='#23282d',gl='#2c414d',
 [w,d]=[[11,8.6],[11.4,8.8],[12.4,9],[9.4,8.8],[8.8,9],[10,8.6],[11.6,8.8]][st],wm=[cx.sd,cx.bk,m,cx.sd,cx.sd,cx.sd,m][st],
 out=[WC[(3+v*4)%9],['#a0523c','#8f6a52','#b7a58e'][v%3],['#e9e8e3','#cfd2d2','#3d454c'][v%3],WC[(4+v*3)%9],['#7f93b0','#b58a9a','#8bab9b'][v%3],['#6b4a30','#7d5a3a','#54483c'][v%3],['#d8a86a','#e2c79a','#cc8a62'][v%3]][st],rc=[RC[(v+3)%5],RC[v%5],dk,RC[(v+1)%5],RC[(v+3)%5],RC[(v+2)%5],'#a2513a'][st],
 fr=st===2?dk:wh,ox=st===3?-2.4:0,r=new Room('house',x+f*ox,z,f,w,d,3.3,{e:m,ew:wm,i:cx.i,g:cx.g,H:7,wf:cx.wf,iw:st===5?cx.sd:0,trim:['#efe9da','#f1ece2','#d9dbdc','#ffffff','#4a3022','#5a3c26','#8a5a36'][st],cur:[['#a8b08a','#c9a27a','#9ab0b8'],['#7a2f36','#3f5a70','#8a7440'],0,['#e8b84a','#5a9ad0','#e07a5a'],['#5a3a6a','#2f5a4a','#7a2f3f'],['#8a3a2c','#5a6a40','#8a6a3a'],['#f2e6c8','#4a8a9a','#e0a070']][st]&&[['#a8b08a','#c9a27a','#9ab0b8'],['#7a2f36','#3f5a70','#8a7440'],[],['#e8b84a','#5a9ad0','#e07a5a'],['#5a3a6a','#2f5a4a','#7a2f3f'],['#8a3a2c','#5a6a40','#8a6a3a'],['#f2e6c8','#4a8a9a','#e0a070']][st][v%3]}),W=w/2,D=d/2,tf=cx.rf;
 const wd=(a,b,y0=.85,y1=2.3)=>({a,b,y0,y1,fr}),big=st===2,/* windows only where nothing stands in front of them */kk=v%2?-1:1,bw=[[-1.2,.4],[-1.35,-.45],[-1.3,.3],[-2.2,-.3],[.2,1.9],[.35,1.6],[-1.3,.2]][st],wl=st===3?[wd(.25,2.2)]:[wd(-.2,1.8)],wr=st===3?[]:st===5?[wd(2.5,3.7)]:[wd(-.2,1.8)];
 r.rc=rc;r.shell({out,inn:HOMELOOK[st].inn[v%3],floor:HOMELOOK[st].fl[v%3],tile:HOMELOOK[st].tile,ceil:st===5?'#8a6442':'#efefec',door:'wood',dw:1.15,front:big?[wd(-W+.6,-1.2,.2,2.8),wd(1.2,W-.6,.2,2.8)]:st===4?[wd(1.4,3.2)]:[wd(-W+1.1,-1.6),wd(1.6,W-1.1)],sideL:kk>0?wl:wr,sideR:kk>0?wr:wl,back:[kk>0?wd(bw[0],bw[1],1.1):wd(-bw[1],-bw[0],1.1)]});r.inn1=HOMELOOK[st].inn[v%3];houseRoom(r,seed,st,v);
 const B=[m,wm,tf];B.forEach(q=>q.at(r.x,0,z,f>0?0:PI));const a=(c,X,y,Z,sx,sy,sz,rx,ry,rz)=>m.add(BOX,c,X,y,Z,sx,sy,sz,rx,ry,rz),post=(X,y,Z,h,c=wh,t=.14)=>a(c,X,y,Z,t,h,t),
  win=(X,y,Z,ww=1.3,hh=1.4,sh)=>{const s=Math.sign(Z);a(fr,X,y,Z+s*.02,ww+.24,hh+.24,.1);a(gl,X,y,Z+s*.05,ww,hh,.1);a(fr,X,y,Z+s*.08,.06,hh,.08);a(fr,X,y,Z+s*.08,ww,.06,.08);if(sh)for(const e of[-1,1])a(sh,X+e*(ww/2+.36),y,Z+s*.03,.42,hh+.2,.09)},
  winS=(X,y,Z,ww=1.3,hh=1.4)=>{const s=Math.sign(X);a(fr,X+s*.02,y,Z,.1,hh+.24,ww+.24);a(gl,X+s*.05,y,Z,.1,hh,ww);a(fr,X+s*.08,y,Z,.08,hh,.06)},
  walk=(X=0,wd=1.5,c='#b0aca2')=>a(c,X,.163,(D+10.3)/2,wd,.05,10.3-D),chim=(X,Z,h,c)=>{const y0=Math.abs(X)<W?3.5:0;if(!y0)r.solid(X,Z,.95,.95,6);(c?cx.bk:m).at(r.x,0,z,f>0?0:PI);(c?cx.bk:m).add(BOX,c||'#8a5a46',X,(h+y0)/2,Z,.95,h-y0,.95);a('#4b4f52',X,h+.08,Z,1.15,.16,1.15)};
 walk(0,st===2?2.2:1.5,st===2?'#c9ccca':st===5?'#8f8878':'#b0aca2');
 if(st===0){ /* craftsman: low roof, deep porch */
  tf.add(GAB,rc,0,3.45,0,d+1.6,2.7,w+1.6,0,PI/2);for(const e of[-1,1])wm.add(GAB,out,e*(W-.06),3.4,0,d,2.45,.3,0,PI/2);a(wh,0,3.42,0,w+1.5,.16,d+1.5);
  a('#8a6442',0,.13,D+1.35,w,.14,2.6);tf.add(BOX,rc,0,3.05,D+1.4,w+.8,.14,3.1,.2);for(const X of[-W+.3,-1.7,1.7,W-.3]){cx.bk.at(r.x,0,z,f>0?0:PI).add(BOX,'#8b6a55',X,.6,D+2.4,.55,1.1,.55);post(X,1.95,D+2.4,1.7,wh,.24)}for(const e of[-1,1])for(let i=0;i<9;i++)a(wh,e*(1.95+i*.4),.72,D+2.4,.05,.7,.05);for(const e of[-1,1])a(wh,e*3.55,1.1,D+2.4,3.4,.07,.09);
  wm.add(BOX,out,0,4.9,D*.55,2.6,1.3,2);tf.add(GAB,rc,0,5.5,D*.55,3.2,1.1,2.5);win(0,4.95,D*.55+1,1.5,.8);chim(W-1.6,-1.6,6.6,'#8b6a55')}
 if(st===1){ /* two floors of brick, shutters, hip roof */
  wm.add(BOX,out,0,4.95,0,w+.28,3.1,d+.28);a(wh,0,3.45,0,w+.5,.2,d+.5);a(wh,0,6.5,0,w+.8,.2,d+.8);tf.add(HIP4,rc,0,6.6,0,w+1.4,2.5,d+1.4);const sh=['#23364a','#2f4a38','#5a2a26'][v%3];for(const X of[-3.8,0,3.8]){win(X,5,D+.14,1.2,1.6,X?sh:0);win(X,5,-D-.14,1.2,1.6)}for(const Z of[-2,2])for(const e of[-1,1])winS(e*(W+.14),5,Z,1.2,1.5);
  a(wh,0,2.95,D+1,3,.24,2);tf.add(GAB,rc,0,3.07,D+1,3.3,.9,2.2);for(const e of[-1.25,1.25])m.add(TAP(.85,1),wh,e,1.55,D+1.75,.15,2.6,.15);a('#b7b2a6',0,.14,D+1,3.2,.14,2);for(const e of[-1,1])chim(e*(W+.6),-3,9.3,out)}
 if(st===2){ /* modern box */
  a(dk,0,3.55,.5,w+1.4,.28,d+2.4);const c2=v%3===2?'#d9d6cc':'#5a4634',q=v%2?-1:1;cx.sd.at(r.x,0,z,f>0?0:PI).add(BOX,c2,q*1.6,5.2,-.3,w*.68,3.05,d*.82);a(dk,q*1.6,6.85,-.3,w*.68+1.1,.26,d*.82+1.1);a(gl,q*1.6,5.2,d*.41-.24,w*.6,2.1,.12);for(let i=0;i<5;i++)a(dk,q*1.6-w*.3+i*w*.15,5.2,d*.41-.18,.07,2.1,.1);a('#b9c4c8',-q*3.9,4.15,2.6,3.6,.9,.05);a(dk,-q*3.9,4.62,2.6,3.7,.05,.09);
  for(const e of[-W-.3,W+.3])post(e,1.75,D+1.4,3.4,dk,.12);for(let i=0;i<12;i++)a('#6b4a30',q*(W-.9)-.55+i*.1,1.75,D+.2,.05,3.2,.12);a('#3b4046',-q*(W-1),.5,D+1,1.6,.7,.7);for(let i=0;i<4;i++)m.add(LOW,'#4c7d38',-q*(W-1)-.6+i*.4,.95,D+1,.32)}
 if(st===3){ /* family house with its own closed garage */
  const g=W+2.5;wm.add(BOX,out,g,1.75,-.4,5,3.2,d-.8);a('#e4e2db',g,1.35,D-.78,3.8,2.5,.12);for(let i=1;i<5;i++)a('#c6c4bc',g,.15+i*.5,D-.7,3.8,.04,.05);r.solid(g,-.4,5,d-.8,6);a('#8f9294',g,.18,(D+9.6)/2,4,.05,10.6-D);
  tf.add(GAB,rc,g-2.2,3.4,-.4,d+.6,2.3,w*.5+6.6,0,PI/2);wm.add(GAB,out,g+2.42,3.35,-.4,d-.8,2.05,.2,0,PI/2);tf.add(GAB,rc,-.2,3.4,0,w+1.2,3.3,d+1.4);wm.add(GAB,out,-.2,3.42,D+.6,w+.2,2.95,.3);win(-.2,4.6,D+.75,1.4,1.1,rc);a(wh,-.2,3.4,D+.4,w+1,.14,.8);tf.add(GAB,rc,0,2.6,D+.9,2.6,.8,1.8);for(const e of[-1.05,1.05])post(e,1.4,D+1.6,2.5);chim(-W+1.4,-2,7)}
 if(st===4){ /* tall old house with a tower */
  wm.add(BOX,out,0,4.95,0,w+.28,3.1,d+.28);a(wh,0,3.45,0,w+.44,.18,d+.44);tf.add(GAB,rc,0,6.45,0,w+1,4.2,d+1.2);wm.add(GAB,lum(out,1.2),0,6.46,D+.48,w-.1,3.8,.34);win(.6,7.6,D+.65,1.1,1.3);for(const X of[-.4,2.6]){win(X,5,D+.14,1.1,1.7);win(X,5,-D-.14,1.1,1.7)}for(const Z of[-2,2])winS(W+.14,5,Z,1.1,1.6);
  /* the tower stands on the corner, outside: nothing of it comes into the room */const X=-W-1.25,Z=D+1.25;m.add(CYL,out,X,4.1,Z,1.75,8,1.75);for(const y of[3.45,6.6,8])m.add(CYL,wh,X,y,Z,1.86,.16,1.86);tf.add(CON,rc,X,9.9,Z,2.15,3.7,2.15);m.add(CYL,wh,X,11.9,Z,.03,.7,.03);for(const y of[2,5,7.3])for(const t of[-.55,.35,1.25]){const q=t-.35;a(wh,X+Math.sin(q)*1.72,y,Z+Math.cos(q)*1.72,.86,y>7?.9:1.5,.12,0,q);a(gl,X+Math.sin(q)*1.77,y,Z+Math.cos(q)*1.77,.66,y>7?.7:1.3,.12,0,q)}r.solid(X,Z,2.5,2.5,7);
  tf.add(BOX,rc,1.2,2.95,D+1,5.4,.12,2.2,.2);for(const e of[-1.1,.95,3.7]){m.add(TAP(.8,1),wh,e,1.45,D+1.9,.09,2.6,.09)}a('#b7b2a6',1.2,.13,D+1,5.4,.14,2)}
 if(st===5){ /* steep wooden cabin */
  for(const e of[-1,1])tf.add(BOX,rc,e*3.6,5.5,0,9.62,.2,d+1.9,0,0,-e*.711);wm.add(GAB,out,0,3.42,D+.72,11.7,5.05,.3);wm.add(GAB,out,0,3.42,-D-.02,11.7,5.05,.34);a(gl,0,4.7,D+.98,2.5,1.7,.1);m.add(GAB,'#d2b98d',0,5.56,D+.94,2.5,.95,.12);for(const X of[-1.25,0,1.25])a('#d2b98d',X,4.7,D+1.04,.1,1.7,.1);for(const y of[3.85,5.55])a('#d2b98d',0,y,D+1.04,2.7,.1,.1);chim(W+.6,-1.6,8.6,'#8d8a84');a('#7d5a3a',0,.13,D+1.3,w,.14,2.4);for(const e of[-1,1]){for(let i=0;i<4;i++)m.add(CYL,'#8a6440',e*(3.6)+(i%2)*.3-.15,.4+Math.floor(i/2)*.28,D+.6,.14,1.1,.14,0,0,PI/2);a('#d2b98d',e*3.4,1.05,D+2.4,3,.09,.09);for(const X of[2,3.4,4.8])post(e*X,.65,D+2.4,.9,'#d2b98d',.1)}}
 if(st===6){ /* warm plaster, clay tiles, corner tower */
  a(lum(out,.85),0,3.5,0,w+.4,.24,d+.4);tf.add(HIP4,rc,0,3.6,0,w+1.8,2,d+1.8);const X=W-1.7,Z=D-1.7;a(out,X,5.15,Z,3.6,3.4,3.6);a(lum(out,.85),X,6.8,Z,3.9,.18,3.9);tf.add(HIP0,rc,X,6.88,Z,4.6,1.5,4.6);win(X,5.5,Z+1.8,1,1.4);winS(X+1.8,5.5,Z,1,1.4);
  for(const e of[-1.5,1.5]){m.add(TAP(.85,1),lum(out,1.15),e,1.45,D+1.7,.2,2.6,.2);a(lum(out,1.1),e,2.85,D+1,.4,.3,1.9)}a(lum(out,1.1),0,2.95,D+1.7,3.5,.5,.4);tf.add(HIP4,rc,0,3.2,D+1,4,.8,2.4);a('#c98a62',0,.13,D+1,3.6,.14,2.2);for(const e of[-1,1]){m.add(TAP(1,.7),'#b5654a',e*2.6,.42,D+.8,.34,.55,.34);m.add(LOW,'#4c7d38',e*2.6,1,D+.8,.45,.6,.45)}for(const y of[0,1,2])a('#7a4a2c',-W+2.6+y*0-.95+y*.95,2.55,D+.16,.6,.1,.1)}
 post(1.35,.75,9.9,1.1,'#6b4a30',.09);a(['#23364a','#8d2b25','#2f4a38'][n%3],1.35,1.35,9.9,.24,.24,.45);B.forEach(q=>q.base=null);cx.bk.base=cx.sd.base=null;addRoomMesh(cx,r.x,r.z,40)}

/* the first city is in the middle (columns and rows 2 to 6). The streets around it use the same houses, towers and parks again,
   without costing any memory: only where they stand is new */
const KIND=[
 ['lot','houses','tower','houses','gas','houses','tower','houses','ware'],
 ['houses','tower','houses','tower','hosp','tower','houses','plaza','ware'],
 ['houses','park','tower','tower','park','tower','tower','houses','plaza'],
 ['gas','houses','houses','tower','bank','burger','police','tower','plaza'],
 ['tower','houses','tower','football','hoops','gym','skate','fix','tower'],
 ['houses','sky','houses','clothes','home','cars','market','barber','houses'],
 ['houses','tower','houses','park','houses','guns','houses','park','houses'],
 ['park','houses','houses','tower','houses','gas','houses','tower','houses'],
 ['houses','houses','lot','houses','houses','park','houses','houses','lot']];
const FLATQ=(()=>{const g=new T.PlaneGeometry(1,1);g.rotateX(-PI/2);return flat(g)})();
/* everything of one block: near = the real thing, far = a few boxes for when it is a long way off */
const BLK=[],LISTS=()=>[scene.children,solids,ROOMS,USES,DOORS,NPCS,INSIDE,FAR,FIRES,signs,SEATS,FLOORS];
function blockStep(){for(const b of BLK){const D=Math.max(Math.abs(b.x-camP.x),Math.abs(b.z-camP.z)),n=D<(b.isNear?152:142),f=!n&&D<(FL.on?640:390);if(b.isNear!==n){b.isNear=n;for(const m of b.near)m.visible=n}if(b.isFar!==f){b.isFar=f;if(b.far)b.far.visible=f}}}
/* the far version: ground, walls and roofs as plain boxes */
function proxy(k,x,z,rooms,c){const m=new Merge();m.add(BOX,'#c9ced3',x,.05,z,48,.2,48);m.add(BOX,c,x,.08,z,41,.18,41);for(const r of rooms){if(r.y0)continue;const H=r.top||(r.k==='house'?r.H>7?7:4:r.h);if(r.k==='tower'){m.add(BOX,'#59626a',r.x,2.3,r.z,r.w,4.6,r.d);m.add(BOX,'#8b9196',r.x,H+.3,r.z,r.w+.4,.9,r.d+.4)}else if(r.k==='house'){m.add(BOX,r.out||'#d9d3c4',r.x,1.8,r.z,r.w,3.6,r.d);m.add(GAB,r.rc||'#4a4f54',r.x,3.5,r.z,r.d+1,3,r.w+1,0,PI/2)}else{m.add(BOX,r.out||'#c9c2b4',r.x,H/2,r.z,r.w,H,r.d);m.add(BOX,(PLACE_DEF[r.k]||{}).c||'#59626a',r.x,H+1.2,r.z,r.w+.4,2.4,r.d+.4)}}return m.mesh(VC,false)}
const INNER={sky:'#a9adb0',lot:'#6fa04c',park:'#5b7a44',houses:'#617e49',football:'#547542',hoops:'#9ea3a6',home:'#617e49',hosp:'#a9b3a0',gas:'#7d8184',fix:'#8b8f92',ware:'#85888a',plaza:'#6d7276'};
async function buildCity(tick){
 const g=new Merge(),yel='#d9a92a',wh='#d5d6d4',Q=(c,x,y,z,w,d)=>g.add(FLATQ,c,x,y,z,w,1,d);
 /* land and roads */
 const sea=new T.Mesh(new T.PlaneGeometry(2600,2600),waterMat(0));sea.rotation.x=-PI/2;sea.position.set(70,SEA_Y,-70);sea.renderOrder=1;scene.add(sea);seaM=sea;
 g.add(BOX,'#42454a',0,-.06,0,552,.12,552);
 for(let i=0;i<=N;i++)for(let j=0;j<N;j++){const a=nodeC(i),b=blockC(j);for(let k=-3;k<4;k++){Q(yel,a,.022,b+k*5.6,.16,2.6);Q(yel,b+k*5.6,.022,a,2.6,.16)}
  for(const e of[-22,22])for(let k=-4;k<5;k++){Q(wh,a+k*1.25,.022,b+e,.62,2.6);Q(wh,b+e,.022,a+k*1.25,2.6,.62)}}
 scene.add(g.mesh(ROADM,false));
 LAMP=new Merge();
 /* street lamps look the same everywhere */
 const lampG=L=>{const bl=new Merge(),po=new Merge();for(const [lx,lz]of L){const dx=Math.abs(lx)>20?Math.sign(lx):0,dz=dx?0:Math.sign(lz);bl.add(BOX,'#fff',lx+dx*1.4,5.1,lz+dz*1.4,.5,.14,.5);po.add(DISC,'#fff',lx+dx*1.4,.25,lz+dz*1.4,5,5,1,-PI/2)}return[bl.geo(false),po.geo()]},LG0=lampG(LAMPS);
 const lamps=(x,z,near)=>{const L=lampsAt(x,z),[blG,poG]=L===LAMPS?LG0:lampG(L);const a=new T.Mesh(blG,BULB),b=new T.Mesh(poG,POOL);b.renderOrder=2;for(const m of[a,b]){m.position.set(x,0,z);scene.add(m);near.push(m)}};
 const rec={},all=[];for(let bz=2;bz<7;bz++)for(let bx=2;bx<7;bx++)all.push([bx,bz]);for(let bz=0;bz<N;bz++)for(let bx=0;bx<N;bx++)if(bx<2||bz<2||bx>6||bz>6)all.push([bx,bz]);
 const own=['hosp','gas','fix','ware','plaza','barber','lot','sky','mar','fire'];let n=0;NID=0;
 for(const[bx,bz]of all){const k=KIND[bz][bx],x=blockC(bx),z=blockC(bz),old=n<25;if(n===25)NID=300;reuseMerges();if(old||own.includes(k)||n%8===0)await tick(Math.min(1,n/50));n++;
  if(!old&&!own.includes(k)){const L=rec[k];stamp(L[(bx*5+bz*3)%L.length],x,z);const near=BLK[BLK.length-1].near;lamps(x,z,near);continue}
  const L0=LISTS().map(l=>l.length),m=new Merge(),w=new Merge(),cx={g:new Merge(),sd:new Merge(),bk:new Merge(),rf:new Merge()},sd=(bx-2)*7+(bz-2)*13,inner=INNER[k]||'#a9abaa',L1=LAMP;LAMP=new Merge();m.fd=new Merge();
  m.add(BOX,'#c9ced3',x,.05,z,48,.2,48);m.add(BOX,'#aab1b8',x,.04,z,48.4,.18,48.4);if(k!=='lot')m.add(BOX,inner,x,.08,z,41,.18,41);
  for(const [lx,lz]of lampsAt(x,z)){const a=x+lx,b=z+lz,dx=Math.abs(lx)>20?Math.sign(lx):0,dz=dx?0:Math.sign(lz);m.add(CYL,'#46525d',a,2.6,b,.075,5.2,.075);m.add(BOX,'#46525d',a+dx*.7,5.2,b+dz*.7,dx?1.5:.1,.1,dx?.1:1.5)}
  if(!['bank','football','hoops','ware','plaza','gas','fix','lot','sky','mar','fire','hosp'].includes(k))for(const [tx,tz]of[[-19.4,0],[19.4,0],[0,-19.4],[0,19.4]])if(((tx+tz+sd)%3||k==='park')&&!(k==='home'&&tx>0)&&!(k==='houses'))if(!(PLACE_DEF[k]&&tz*(PLACE_DEF[k].f||1)>0))tree(m,x+tx,z+tz,.8);
  BLOCK[k](m,w,x,z,sd,cx);street(m,w,k,x,z,sd,cx);const near=[],put=(q,mt,c)=>{const o=q.mesh(mt,c);scene.add(o);near.push(o);return o};
  put(m,VCS);let wm=null;if(w.p.length){wm=w.mesh(FR[((sd%2)+2)%2]);scene.add(wm)}addInside(cx,x,z);for(const[q,t]of[[cx.sd,SIDING],[cx.bk,BRICK],[cx.rf,TILES]])if(q.p.length)put(q,t);
  if(LAMP.p.length){const o=LAMP.mesh(LAMPM,false);scene.add(o);INSIDE.push({m:o,x,z,far:80})}LAMP=L1;
  const now=LISTS(),far=proxy(k,x,z,now[2].slice(L0[2]),inner);if(wm){far.add(wm)}scene.add(far);if(wm)near.push(wm);
  /* the windows of a tower are drawn near and far */
  if(wm){const c=wm.clone();far.remove(wm);far.add(c);scene.add(wm)}
  const B={x,z,near,far,isNear:null,isFar:null};BLK.push(B);
  if(old&&['tower','houses','park'].includes(k))(rec[k]||(rec[k]=[])).push({x,z,B,add:now.map((l,i)=>l.slice(L0[i]))});
  lamps(x,z,near)}
 worldEdge()}
/* the same block again somewhere else */
let stampN=0;function stamp(R,x,z){const dx=x-R.x,dz=z-R.z,[ch,sol,rooms,uses,doors,npcs,ins,far,fires,sg,sts,fls]=R.add,M=new Map(),mv=o=>{const q=o.clone();q.position.x+=dx;q.position.z+=dz;scene.add(q);M.set(o,q);if(o.children)o.children.forEach((c,i)=>M.set(c,q.children[i]));return q};
 for(const o of ch)mv(o);const SM=new Map();for(const s of sol){const q={...s,x0:s.x0+dx,x1:s.x1+dx,z0:s.z0+dz,z1:s.z1+dz};solids.push(q);SM.set(s,q)}const RM=new Map();
 for(const r of rooms){const q=Object.assign(Object.create(Room.prototype),r,{x:r.x+dx,z:r.z+dz,npc:[],live:[],near:false,door:r.door&&{x:r.door.x+dx,z:r.door.z+dz}});RM.set(r,q);ROOMS.push(q);roomV++;
  for(const p of r.npc){const n=NID++,c=castLook(700+n,!!p.L.fem),v={...p,x:p.x+dx,z:p.z+dz,L:p.L.uni||p.L.hat?{...p.L,skin:c.skin,hair:c.hair,hs:c.hs,face:c.face,eye:c.eye}:{...c,...(p.pose==='sit'?{dress:0,skirt:0}:{})}};NPCS.push(v);q.npc.push(v)}}
 for(const f of fls)FLOORS.push({...f,x0:f.x0+dx,x1:f.x1+dx,z0:f.z0+dz,z1:f.z1+dz});for(const s of sts)SEATS.push({...s,x:s.x+dx,z:s.z+dz});for(const u of uses)USES.push({...u,x:u.x+dx,z:u.z+dz,room:RM.get(u.room)||u.room});for(const d of doors){const g=M.get(d.g);DOORS.push({...d,g,L:d.L.map(m=>M.get(m)),x:d.x+dx,z:d.z+dz,o:0,sol:SM.get(d.sol),room:RM.get(d.room)||d.room})}
 for(const i of ins)INSIDE.push({...i,f:undefined,m:M.get(i.m),x:i.x+dx,z:i.z+dz});for(const f of fires)FIRES.push(M.get(f));for(const f of far)FAR.push(M.get(f));
 BLK.push({x,z,near:R.B.near.filter(m=>M.has(m)).map(m=>M.get(m)),far:M.get(R.B.far),isNear:null,isFar:null})}
/* what was only needed to build the rooms can go */
function freeRooms(){for(const r of ROOMS)if(r.tag!=='home'&&r.k!=='home'&&r.k!=='garage')for(const k of['e','ew','i','iw','g','wf'])r[k]=null;dropMerges()}
/* no lamp may stand in a driveway: blocks with a garage have theirs beside it. block middle:[which lamp, its new x] */
const LAMPAT={'0,60':[5,4.6],'-180,60':[5,8],'0,-180':[4,-4.6],'-120,240':[5,16],'240,240':[5,-4],'-240,-240':[5,1]};
const lampsAt=(x,z)=>{const q=LAMPAT[x+','+z];return q?LAMPS.map((l,i)=>i===q[0]?[q[1],l[1]]:l):LAMPS};
const LAMPS=[[-23,-12],[-23,12],[23,-12],[23,12],[-12,-23],[12,-23],[-12,23],[12,23]];
/* name, colours, facing (+1 south, -1 north) */
const PLACE_DEF={jobs:{n:'Job Center',v:'Find a job',c:'#0b62e6',f:1},burger:{n:'City Burgers',v:'Order food',c:'#e5342b',f:1},gym:{n:'City Gym',v:'Train',c:'#22282e',f:1},skate:{n:'Skate Shop',v:'Look at boards',c:'#7a35d6',f:1},clothes:{n:'City Clothes',v:'Look at clothes',c:'#d6337c',f:-1},home:{n:'Home',v:'Go inside',c:'#1f8a5b',f:-1},cars:{n:'Car Dealer',v:'Look at cars',c:'#0d6b8a',f:-1},market:{n:'Green Market',v:'Buy good food',c:'#2b9348',f:-1}};
const INSIDE=[];/* every room is its own piece, so only the rooms near you are drawn */
/* small things in a room are a piece of their own that is only drawn when you are close */const finer=()=>{const m=new Merge();m.fd=new Merge();return m};
const inner=cx=>({...cx,i:finer(),wf:new Merge()});
function addRoomMesh(cx,x,z,far){for(const[g,mt]of[[cx.i,VC],[cx.wf,PLANK]])if(g.p.length){const q=g.mesh(mt,false);scene.add(q);INSIDE.push({m:q,x,z,far})}}
function addInside(cx,x,z){if(cx.g.p.length){const q=cx.g.mesh(PANE,false);q.receiveShadow=false;q.renderOrder=3;scene.add(q);INSIDE.push({m:q,x,z,far:125})}}
function shopFront(k,m,w,x,z,cx,bw=30,bd=17,h=4.8){cx=inner(cx);const p=PLACE_DEF[k],f=p.f,cz=z-f*5,fr=cz+f*bd/2,r=new Room(k,x,cz,f,bw,bd,h,{e:m,i:cx.i,g:cx.g,H:9,name:p.n});r.top=h+.5;EATLO=k==='market';FIT[k](r);EATLO=false;addRoomMesh(cx,x,cz,52);if(r.fine){const q=r.fine.mesh(VC,false);scene.add(q);INSIDE.push({m:q,x,z:cz,far:27});r.fine=null}
 const out={barber:'#7d3b34',gym:'#3a3f45',market:'#d9e2d0',burger:'#c9a56a',clothes:'#c9a9b6',cars:'#b9c7cc',skate:'#6f6682',jobs:'#aab6c2',guns:'#5a4a3e',police:'#8e9aa5',hosp:'#dfe6e6',fire:'#a8332a'}[k];for(const e of[-1,1]){m.add(BOX,out,x,h+1.5,cz+e*(bd/2-.1),bw+.3,2.8,.3);m.add(BOX,out,x+e*(bw/2-.1),h+1.5,cz,.3,2.8,bd)}m.add(BOX,'#565b60',x,h+.35,cz,bw,.25,bd);m.add(BOX,lum(out,.7),x,h+2.95,cz+f*(bd/2-.05),bw+.6,.18,.6);
 /* the back and the sides: a steel door with a lamp, small windows, pipes, a meter box, fans, bins */
 {const bz=cz-f*(bd/2+.155),w1=bw/2-1,B=(c,X,y,a,b,d=.1,o=0)=>m.add(BOX,c,x+X,y,bz-f*o,a,b,d);B('#4a5258',-w1*.35,1.25,1.15,2.2,.12);B('#c9d1d6',-w1*.35+.4,1.2,.06,.16,.08,.08);B('#5c6469',-w1*.35,2.62,1.7,.1,.7,.3);B('#ffe2a0',-w1*.35,2.5,.3,.1,.2,.2);B('#b7bdc1',-w1*.35,.08,1.9,.16,1.1,.5);for(const X of[-.78,.12,.48,.84]){B('#e9e6df',w1*X,3.05,1.9,.95,.1);B('#2f4350',w1*X,3.05,1.66,.72,.1,.03);B('#e9e6df',w1*X,2.5,2.1,.09,.2,.05)}for(const X of[-.97,.3,.985])m.add(CYL,lum(out,.7),x+w1*X,(h+1.4)/2,bz-f*.08,.07,h+1.4,.07);B('#8f979c',w1*.66,1.35,.8,1,.28,.14);B('#d9a92a',w1*.66,1.55,.34,.2,.02,.29);B(lum(out,.72),0,.34,bw+.1,.5,.06);m.add(BOX,'#aeb4b8',x+w1*.05,2.05,bz-f*.3,1.1,.8,.5);m.add(CYL,'#3a4046',x+w1*.05,2.05,bz-f*.56,.32,.03,.32,PI/2);for(const[X,c]of[[-.72,'#2f5a3a'],[-.6,'#3a4148']]){m.add(BOX,c,x+w1*X,.72,bz-f*.75,1.15,1.05,.85);m.add(BOX,lum(c,.7),x+w1*X,1.28,bz-f*.75,1.22,.08,.92,f*.08);solid(x+w1*X,bz-f*.75,1.2,.9,1.3)}for(const e of[-1,1]){if(!(r.wo&&(e*r.s<0?r.wo.l:r.wo.r).length))for(const Z of[-.55,.1]){m.add(BOX,'#e9e6df',x+e*(bw/2+.145),3.05,cz+bd/2*Z,.1,.95,1.9);m.add(BOX,'#2f4350',x+e*(bw/2+.175),3.05,cz+bd/2*Z,.1,.72,1.66)}m.add(CYL,lum(out,.7),x+e*(bw/2+.17),(h+1.4)/2,cz+f*(bd/2-.6),.07,h+1.4,.07)}}
 for(const[a,b]of[[-8,-3],[5,2],[9,-3]]){m.add(BOX,'#9aa0a4',x+a,h+1.1,cz+b,2.6,1.3,1.9);m.add(CYL,'#33383c',x+a,h+1.78,cz+b,.6,.06,.6)}m.add(BOX,p.c,x,h-.9,fr+f*.95,bw*.96,.12,1.9,f*.22);
 sign(p.n,x,h+1.45,fr+f*.22,17,2.3,f>0?0:PI,p.c,'#fff');PLACES.push({k,n:p.n,v:p.v,c:p.c,x,z:fr+f*2.2,f,r:3.4,bx:x,bz:z});return{fr,f,cz}}
const BLOCK={
 lot(){},
 tower(m,w,x,z,s,cx){[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b],i)=>{const r=(s*31+i*17)%23,far=Math.max(Math.abs(x),Math.abs(z))/120;building(m,w,x+a*10.4,z+b*10.4,17-(r%3),17-(r%4),Math.round((9+r*1.1+(z<0?10:0))*far/3.2+2)*3.2,WALLS[(s+i*3)%8],s+i,b,cx)});m.add(BOX,'#b3bac1',x,.19,z,3,.03,40)},
 houses(m,w,x,z,s,cx){const H=[];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b],i)=>{const q=s+i;H.push({a,b,st:houseN%7,s:houseN});house(m,x+a*10.4,z+b*10.6,b,cx);tree(m,x+a*2.2,z+b*(13.5+(((q%3)+3)%3)*2),.7+(((q%3)+3)%3)*.16)});gardens(m,x,z,H)},
 park(m,w,x,z){m.add(BOX,'#dccba0',x,.19,z,4,.04,41);m.add(BOX,'#dccba0',x,.185,z,41,.04,4);m.add(CYL,'#dccba0',x,.19,z,8,.05,8);m.add(CYL,'#d5dade',x,.4,z,4.6,.6,4.6);m.add(CYL,'#57b9dc',x,.62,z,4.2,.2,4.2);m.add(CYL,'#d5dade',x,1.2,z,.5,2,.5);m.add(CYL,'#d5dade',x,2.2,z,1.7,.25,1.7);m.add(CYL,'#8fd6ee',x,2.34,z,1.5,.05,1.5);solid(x,z,8.4,8.4,1.2);
  for(let i=0;i<14;i++){const a=i*2.4,r=11+(i*5)%8,tx=x+Math.cos(a)*r,tz=z+Math.sin(a)*r;if(Math.abs(tx-x)>3&&Math.abs(tz-z)>3)tree(m,tx,tz,1+(i%4)*.16)}for(const [a,b,r]of[[7,3,-PI/2],[-7,3,PI/2],[3,7.4,PI],[-3,-7.4,0]])bench(m,x+a,z+b,r);for(let i=0;i<26;i++)m.add(LOW,['#ff6b8b','#ffd23e','#fff'][i%3],x+((i*47)%36)-18,.28,z+((i*29)%36)-18,.14)},
 football(m,w,x,z){for(let i=0;i<10;i++)m.add(BOX,i%2?'#467f36':'#528f3f',x,.185,z-18+i*4,31,.05,4);const L=(a,b,c,d)=>m.add(BOX,'#fff',x+a,.22,z+b,c,.02,d);L(0,0,30,.12);L(-15,0,.12,39);L(15,0,.12,39);L(0,-19.5,30,.12);L(0,19.5,30,.12);
  for(let i=0;i<28;i++){const a=i/28*2*PI;m.add(BOX,'#fff',x+Math.cos(a)*4.5,.22,z+Math.sin(a)*4.5,1.05,.02,.12,0,PI/2-a)}for(const s of[-1,1]){L(-7,s*17,.12,5);L(7,s*17,.12,5);L(0,s*14.5,14,.12);
   for(const e of[-3.5,3.5])m.add(CYL,'#fff',x+e,1.4,z+s*19.5,.08,2.5,.08);m.add(CYL,'#fff',x,2.6,z+s*19.5,.08,7.1,.08,0,0,PI/2);for(let i=0;i<8;i++){m.add(BOX,'#e6ebef',x-3.5+i,1.35,z+s*20.7,.03,2.4,.03);m.add(BOX,'#e6ebef',x-3.5+i,2.55,z+s*20.1,.03,.03,1.2)}for(let i=0;i<4;i++)m.add(BOX,'#e6ebef',x,.6+i*.6,z+s*20.7,7,.03,.03);
   for(let r=0;r<3;r++){m.add(BOX,['#e5342b','#fff','#0b62e6'][r],x+s*(17.2+r*1.1),.5+r*.5,z,1,.12,26);m.add(BOX,'#7b8791',x+s*(17.2+r*1.1),.3+r*.25,z,.95,.4+r*.5,26)}solid(x+s*18.3,z,3.4,26,2);
   for(const e of[-1,1]){m.add(CYL,'#59636d',x+s*17,5,z+e*18,.14,10,.14);m.add(BOX,'#e9eef2',x+s*16.6,10,z+e*18,.4,1.3,2.6)}}},
 hoops(m,w,x,z){m.add(BOX,'#d9793d',x,.185,z,17,.05,29);m.add(BOX,'#2f6fb3',x,.2,z,15,.05,26);const L=(a,b,c,d)=>m.add(BOX,'#fff',x+a,.248,z+b,c,.02,d);L(0,0,15,.1);L(-7.5,0,.1,26);L(7.5,0,.1,26);L(0,-13,15,.1);L(0,13,15,.1);
  for(let i=0;i<20;i++){const a=i/20*2*PI;m.add(BOX,'#fff',x+Math.cos(a)*1.9,.248,z+Math.sin(a)*1.9,.62,.02,.1,0,PI/2-a)}
  for(const s of[-1,1]){m.add(BOX,'#d9793d',x,.215,z+s*10.6,4.4,.05,4.8);for(let i=0;i<=16;i++){const a=i/16*PI;m.add(BOX,'#fff',x+Math.cos(a)*6.2,.248,z+s*(11.6-Math.sin(a)*6.2),1.25,.02,.1,0,s*(PI/2-a)*-1+PI*0)}
   m.add(CYL,'#39424b',x,1.9,z+s*13.8,.13,3.7,.13);m.add(BOX,'#39424b',x,3.6,z+s*13.2,.14,.14,1.4);m.add(BOX,'#fff',x,3.6,z+s*12.5,1.9,1.2,.08);m.add(BOX,'#e5342b',x,3.35,z+s*12.44,.62,.46,.06);m.add(TOR,'#ff5a1f',x,3.05,z+s*11.9,.34,.34,.34,PI/2);for(let i=0;i<8;i++){const a=i/8*2*PI;m.add(BOX,'#fff',x+Math.cos(a)*.28,2.8,z+s*11.9+Math.sin(a)*.28,.025,.5,.025)}solid(x,z+s*13.9,.5,.5,3);
   for(let r=0;r<3;r++){m.add(BOX,['#ffc61a','#e5342b','#0b62e6'][r],x+s*(12.6+r*1.2),.5+r*.5,z,1.05,.12,20);m.add(BOX,'#7b8791',x+s*(12.6+r*1.2),.3+r*.25,z,1,.4+r*.5,20)}solid(x+s*13.8,z,3.6,20,2)}for(const a of[-18,18])for(const b of[-17,17])tree(m,x+a,z+b,.9)},
 jobs(m,w,x,z,s,cx){shopFront('jobs',m,w,x,z,cx);bench(m,x-9,z+13,PI);bench(m,x+9,z+13,PI)},
 burger(m,w,x,z,s,cx){shopFront('burger',m,w,x,z,cx,26);const y=11,q=z-5;m.add(CYL,'#59636d',x,9.4,q,.3,2.4,.3);m.add(SPH,'#e09a45',x,y+1.1,q,2.6,1.5,2.6);m.add(CYL,'#4caf50',x,y+1,q,2.8,.25,2.8);m.add(CYL,'#6b3a20',x,y+.65,q,2.6,.5,2.6);m.add(BOX,'#ffc61a',x,y+.36,q,4,.12,4,0,.5);m.add(CYL,'#d88f3c',x,y,q,2.5,.6,2.5);for(const e of[-8,8]){m.add(CYL,'#fff',x+e,1,z+13,1,.1,1);m.add(CYL,'#777',x+e,.55,z+13,.08,.9,.08);m.add(CON,'#e5342b',x+e,2.7,z+13,1.7,.7,1.7);m.add(CYL,'#ddd',x+e,1.8,z+13,.05,1.6,.05)}},
 gym(m,w,x,z,s,cx){shopFront('gym',m,w,x,z,cx)},
 skate(m,w,x,z,s,cx){shopFront('skate',m,w,x,z,cx,26);const p=PLACES[PLACES.length-1];skRoof(m,x,z-5,p.f)},
 clothes(m,w,x,z,s,cx){shopFront('clothes',m,w,x,z,cx)},
 market(m,w,x,z,s,cx){shopFront('market',m,w,x,z,cx)},
 cars(m,w,x,z,s,cx){shopFront('cars',m,w,x,z,cx);SHOW.x=x;SHOW.z=z-14;m.add(CYL,'#fff',x+11,.25,z-14,3.4,.3,3.4);m.add(CYL,'#0d6b8a',x+11,.42,z-14,3.1,.08,3.1);SHOW.x=x+11},
 home(m,w,x,z,s_,cx){HOME.x=x;HOME.z=z;/* your small house is one of four, the other three belong to the neighbors */{const n0=houseN,H=[];[[-1,-1,31],[-1,1,40],[1,1,37]].forEach(([a,b,q])=>{houseN=q;H.push({a,b,st:q%7,s:q});house(m,x+a*10.4,z+b*10.6,b,cx);tree(m,x+a*2.4,z+b*15.5,.8)});houseN=n0;gardens(m,x,z,H)}PLACES.push({k:'home',n:'Home',v:'Home',c:'#1f8a5b',x:x,z:z-8,f:-1,r:3.4,bx:x,bz:z})}};
const HOME={},GAR={},SHOW={};

/* the small house you start with, and its garage. The house stands left, the garage right. Better houses are for sale all over the map (estate.js) */
const HOUSES=[{n:'Small cabin',p:0,d:'It has a bed. That is about it. Better houses are for sale all over the map: look for the red FOR SALE signs.'}];
let homeMesh=[];
/* a simple path for the car beside the first house. No garage, nothing else */
const HPARK=[];function homePark(m,X,A,B){HPARK.length=0;m.add(BOX,'#a9a79f',X,.18,(A+B)/2,3.5,.04,B-A);HPARK.push({x:X,z:B-2.7},{x:X,z:B-8.1})}
function buildHome(){homeMesh.forEach(h=>{scene.remove(h);h.geometry.dispose()});homeMesh=[];clearTag('home');for(const A of[FLOORS,STAIRS])for(let i=A.length;i--;)if(A[i].tag==='home')A.splice(i,1);const old=LAMP;LAMP=new Merge();
 const m=new Merge(),im=new Merge(),gm=new Merge(),sd=new Merge(),rf=new Merge(),wf=new Merge(),L=0,PL=PLANS.cabin,[w,d,h]=[9.4,10.5,3.4],GW=4,E=HOME.x+13.1,x=E-w/2,z=HOME.z-7.9,gx=E+.5+GW/2,gz=z-d/2+5.25,W=w/2,D=d/2,F=z-D,wm=L<2?sd:m,
  mk=(k,X,Z,ww,dd,nm)=>new Room(k,X,Z,-1,ww,dd,h,{e:m,ew:wm,i:im,g:gm,...(k==='home'?{wf,iw:L?0:sd,trim:['#5a3c26','#f1ece2','#d9dbdc','#efe6cf'][L],cur:['#8a3a2c','#8fa3b0',0,'#8a2f3f'][L]}:{}),H:L?8:6,tag:'home',name:nm}),r=mk('home',x,z,w,d,'Home'),g={k:'yard',x:gx,z:gz,w:GW,d:10.5,h:3,y0:0,tag:'home',live:[],X:v=>gx-v,Z:v=>gz-v,inside:()=>false};GAR.r=g;
 const out=['#80603f','#c9c2ac','#e4e3df','#e6dcc6'][L],rc=['#3f474d','#5e3a30','#23282d','#3a4750'][L],wd={y0:L===2?.2:.8,y1:L===2?3:L===3?3:2.2,fr:L===2?'#23282d':'#f1efe9'},pr=a=>[{...wd,a:-a[1],b:-a[0]},{...wd,a:a[0],b:a[1]}],fr=[pr([1.6,3.4]),pr([2,4.4]),pr([1.6,7.8]),[...pr([2.2,4.6]),...pr([6.6,9.4])]][L];
 /* no garage: open parking places next to the house */
 const dz=2,wz=z-dz,gd=gz-wz,hole=c=>({a:c-.62,b:c+.62,y0:0,y1:2.3,door:1});
 r.shell({out,inn:['#b08a62','#ece5d6','#efefec','#efe6d2'][L],floor:['#7a5636','#8a6442','#b9b4aa','#e2dccd'][L],tile:L===3?'#b9ad94':L===2?'#a8a39a':0,door:'wood',dw:1.3,front:winOps(PL.f,PL.y,wd.fr),sideR:winOps(PL.r,PL.y,wd.fr),back:winOps(PL.b,PL.y,wd.fr)});
 const r2=null;
 const X0=E-w,X1=E+.12,cx=(X0+X1)/2,tw=X1-X0,fw=L===2?'#23282d':'#f1efe9',gl='#2f4652',a=(c,X,y,Z,sx,sy,sz,rx=0)=>m.add(BOX,c,X,y,Z,sx,sy,sz,rx),band=(c,x0,x1,z0,z1,y,th,wd)=>{a(c,(x0+x1)/2,y,z0+wd/2,x1-x0,th,wd);a(c,(x0+x1)/2,y,z1-wd/2,x1-x0,th,wd);for(const q of[x0+wd/2,x1-wd/2])a(c,q,y,(z0+z1)/2,wd,th,z1-z0-wd*2)},win=(X,y,Z,ww,hh)=>{const s=Math.sign(Z-z);a(fw,X,y,Z+s*.02,ww+.3,hh+.3,.1);a(gl,X,y,Z+s*.05,ww,hh,.1);a(fw,X,y,Z+s*.08,.07,hh,.08);a(fw,X,y,Z+s*.08,ww,.07,.08)};
 /* path, driveway edge, frames round both doors */
 a('#b0aca2',x,.19,(F+HOME.z-20.6)/2,2,.05,F-(HOME.z-20.6));for(const e of[-.8,.8])a(fw,x+e,1.35,F-.14,.18,2.5,.12);a(fw,x,2.58,F-.14,1.8,.2,.12);
 if(L===0){rf.add(GAB,rc,cx,h+.15,z,12.4,3,tw+1.4,0,PI/2);for(const e of[X0+.1,X1-.1])sd.add(GAB,out,e,h+.1,z,10.4,2.75,.3,0,PI/2);a('#5f432b',cx,h+.22,z,tw+1.3,.18,12.2);for(const e of[X0,X1])for(const q of[-1,1])a('#5f432b',e,1.8,z+q*(D+.09),.3,3.5,.3);rf.add(BOX,rc,x,2.95,F-.95,3.4,.12,2.1,-.2);for(const e of[-1.4,1.4])a('#5f432b',x+e,1.4,F-1.7,.16,2.6,.16);a('#7a5838',x,.2,F-1,3.4,.07,1.9);a('#77706a',X0+1.6,5.5,z+2,1.1,3.7,1.1)}
 POOLR.on=false;POOLU.value.set(0,0,0,0);
 Object.assign(HOMEP,{on:true,x,f:F,g0:gx-1.8,g1:gx+1.8,gb:z+D-.4});homePark(m,gx,HOME.z-24,z+D-.4);homePlan('cabin',r,r2);homeYard(m,L,x,F,gx,E,z,D);
 const add=(q,mt,c)=>{if(!q.p.length)return;const o=q.mesh(mt,c);if(mt===PANE)o.renderOrder=3;homeMesh.push(o);scene.add(o)};add(m,VCS,true);add(sd,SIDING,true);add(rf,TILES,true);add(wf,PLANK,false);add(im,VC,false);add(gm,PANE,false);add(LAMP,LAMPM,false);LAMP=old;gridDirty=true;const p=PLACES.find(p=>p.k==='home');if(p){p.x=x;p.z=F-1.6}placeSam();if(P.hum)garageFill()}
/* sky, sun and lights for the hour of the day */
const hemi=new T.HemisphereLight(0xdfeaf5,0x6f6250,.9),sun=new T.DirectionalLight(0xffffff,.7);scene.add(hemi,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:5,far:180});sun.shadow.bias=-.0012;sun.shadow.normalBias=.07;
/* Never add or hide a real lamp while the game runs: every material in the world would have to be prepared again, and the screen is black for seconds on a phone. So there is one extra lamp that is always there, and small places (lift, airplane, fire, oven) only say where they want light: the nearest one gets it */
const XLI=new T.PointLight(0xfff2da,0,5,1.4);scene.add(XLI);const XLS=[];
function softLamp(c,i,d,k=1){const o=new T.Object3D();o.color=new T.Color(c);o.intensity=i;o.distance=d;o.decay=k;XLS.push(o);if(XLS.length>14){const j=XLS.findIndex(q=>{let p=q;while(p.parent)p=p.parent;return p!==scene&&q!==o&&!q.keep});if(j>=0)XLS.splice(j,1)}return o}
function lampStep(){let b=null,bd=14;for(const o of XLS){if(o.intensity<.01)continue;let p=o,on=true;while(p&&p!==scene){if(!p.visible){on=false;break}p=p.parent}if(!on||!p)continue;o.getWorldPosition(_v);const d=_v.distanceTo(cam.position);if(d<bd){bd=d;b=o;XLI.position.copy(_v)}}if(b){XLI.color.copy(b.color);XLI.distance=b.distance;XLI.decay=b.decay;XLI.intensity=b.intensity}else XLI.intensity=0}
const skyU={a:{value:new T.Color()},b:{value:new T.Color()},n:{value:0},s:{value:new T.Vector3(0,1,0)}};
const dome=new T.Mesh(new T.SphereGeometry(700,24,14),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 v;uniform vec3 a,b,s;uniform float n;float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float A=fract(sin(dot(i,vec2(12.98,78.2)))*43758.5),B=fract(sin(dot(i+vec2(1,0),vec2(12.98,78.2)))*43758.5),D=fract(sin(dot(i+vec2(0,1),vec2(12.98,78.2)))*43758.5),E=fract(sin(dot(i+vec2(1,1),vec2(12.98,78.2)))*43758.5);return mix(mix(A,B,f.x),mix(D,E,f.x),f.y);}float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){float t=clamp(v.y*2.2,0.,1.);vec3 c=mix(b,a,sqrt(t));if(v.y>.02){vec2 p=v.xz/(v.y+.18)*1.3;float f=vn(p)*.5+vn(p*2.1)*.27+vn(p*4.3)*.15+vn(p*8.7)*.08;float k=smoothstep(.47,.78,f)*smoothstep(.02,.2,v.y)*(1.-n*.8);c=mix(c,mix(b*1.05+.06,vec3(1.),.35),k*.85);}float gl=max(0.,dot(normalize(v),s));c+=vec3(1.,.82,.55)*(pow(gl,24.)*.22+pow(gl,220.)*.5)*(1.-n);vec3 q=floor(v*90.);float st=step(.9965,h(q))*n*smoothstep(.05,.3,v.y);gl_FragColor=vec4(c+st,1.);}'}));scene.add(dome);
const orb=new T.Mesh(new T.CircleGeometry(15,28),basic({color:0xfff3c4,fog:false}));scene.add(orb);
scene.fog=new T.Fog(0xcfe8f5,60,340);
const SKY=[[0,'#070d26','#1b2850'],[5,'#0d1638','#33396b'],[6.5,'#4b7cc0','#ffb27a'],[8.5,'#3f7fc0','#c3d6e0'],[16.5,'#3f7fc0','#c8d3d6'],[18.6,'#4a62b0','#ff9a62'],[20,'#141c48','#5b4a7e'],[21.5,'#070d26','#1b2850'],[24,'#070d26','#1b2850']];
let night=0;
function setSky(h,px,pz){let i=0;while(SKY[i+1][0]<h)i++;const a=SKY[i],b=SKY[i+1],t=(h-a[0])/(b[0]-a[0]);skyU.a.value.copy(CR(a[1])).lerp(CR(b[1]),t);skyU.b.value.copy(CR(a[2])).lerp(CR(b[2]),t);scene.fog.color.copy(skyU.b.value);
 night=clamp(h<12?(7-h)/1.6:(h-18.2)/1.8,0,1);skyU.n.value=night;const day=h>6&&h<19.4,k=day?(h-6)/13.4:((h+24-19.4)%24)/10.6,ang=k*PI,e=Math.sin(ang);
 /* the shadow picture only moves in whole pixels, so shadows on the ground stay still while you walk */
 const qa=Math.round(ang*400)/400,D=_v.set(Math.cos(qa)*80,18+Math.sin(qa)*75,34).normalize(),X=new T.Vector3(0,1,0).cross(D).normalize(),Y=D.clone().cross(X),tx=84/1024,c=new T.Vector3(px,typeof P!=='undefined'&&P.y>45?Math.round(P.y/3)*3:0,pz),a1=Math.round(c.dot(X)/tx)*tx,b1=Math.round(c.dot(Y)/tx)*tx,d1=c.dot(D);sun.target.position.set(0,0,0).addScaledVector(X,a1).addScaledVector(Y,b1).addScaledVector(D,d1);sun.position.copy(sun.target.position).addScaledVector(D,95);sun.color.set(day?0xffe6bd:0x8fb0ff);if(day)sun.color.lerp(C('#ff9a55'),clamp(1-e*3,0,1)*.7);sun.intensity=day?.55+.85*Math.min(1,e*2.4):.42;hemi.intensity=mix(.62,.62,night);hemi.color.set(0xd5e4f4).lerp(C('#7f98e0'),night);
 orb.position.set(px+Math.cos(ang)*420,60+e*300,pz-420);orb.lookAt(px,2,pz);orb.material.color.set(day?0xfff3c4:0xe6ecff);dome.position.set(px,0,pz);
 FR[0].emissiveIntensity=FR[1].emissiveIntensity=night*.9;skyU.s.value.set(Math.cos(ang)*420,60+e*300,-420).normalize();BULB.color.set(night>.3?0xffe9b0:0xdfe6ec);POOL.opacity=night*.6}
