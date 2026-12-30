/* ================= your own land: you build the house yourself =================
   A green piece of land. You take a thing, move it with the stick, turn it, choose a colour and put it down. Walls, doors, windows and roofs
   click into a grid, furniture goes everywhere. The same furniture can go into the homes you own.
   S.lot={L:[[k,x,z,r,c]]} on your land, S.dec[home+room]=[[k,x,z,r,c]] in your homes. x and z are measured from the middle */
const LOTW=24,LOT={x:0,z:0,ok:0,g:null,rf:null,sign:null};
const LCOL=[['White','#efece4'],['Cream','#e2d3b4'],['Gray','#9aa3a8'],['Dark','#343b42'],['Red','#a4392f'],['Blue','#3f6d92'],['Green','#5a7f5c'],['Wood','#8f6238'],['Gold','#c9a65a'],['Pink','#d58aa4']];
const lc=(c,d)=>LCOL[c]?LCOL[c][1]:d,LH=2.9;
/* one entry: n name, p price, g group, w and d how big, s step of the grid, f(r,ro,colour,index) builds it at 0,0 */
const LB={};
const lbB=(r,ro)=>r.pc(0,0,ro);
Object.assign(LB,{
 floor:{n:'Floor',p:120,g:'house',w:3,d:3,s:3,flat:1,c:7,f(r,ro,c){const A=lbB(r,ro);A(BOX,c,0,.012,0,3,.03,3);for(let i=0;i<10;i++)A(BOX,lum(c,i%2?1.07:.94),-1.35+i*.3,.0215,0,.292,.02,2.996)}},
 tile:{n:'Tiles',p:140,g:'house',w:3,d:3,s:3,flat:1,c:0,f(r,ro,c){const A=lbB(r,ro);for(let i=0;i<5;i++)for(let j=0;j<5;j++)A(BOX,lum(c,(i+j)%2?1.03:.86),-1.2+i*.6,.02,-1.2+j*.6,.592,.026,.592);A(BOX,lum(c,.6),0,.01,0,3,.02,3)}},
 wall:{n:'Wall',p:200,g:'house',w:3,d:.2,s:3,edge:1,c:0,f(r,ro,c){lbWall(r,ro,c,[])}},
 win:{n:'Wall with a window',p:320,g:'house',w:3,d:.2,s:3,edge:1,c:0,f(r,ro,c){lbWall(r,ro,c,[[-.75,.75,.95,2.25]])}},
 bigw:{n:'Glass wall',p:520,g:'house',w:3,d:.2,s:3,edge:1,c:3,f(r,ro,c){lbWall(r,ro,c,[[-1.38,1.38,.14,2.62]])}},
 door:{n:'Wall with a door',p:380,g:'house',w:3,d:.2,s:3,edge:1,c:0,f(r,ro,c){lbWall(r,ro,c,[[-.62,.62,0,2.3,1]])}},
 half:{n:'Low wall',p:90,g:'house',w:3,d:.2,s:3,edge:1,c:0,f(r,ro,c){const A=lbB(r,ro);A(BOX,c,0,.5,0,3.16,1,.16);A(BOX,lum(c,.8),0,1.02,0,3.2,.05,.24);r.put('lw',0,0,ro,3.16,.2,1)}},
 pill:{n:'Column',p:110,g:'house',w:.4,d:.4,s:1.5,edge:2,c:0,f(r,ro,c){const A=lbB(r,ro);A(CYL,c,0,LH/2,0,.15,LH-.3,.15);for(const y of[.09,LH-.09])A(BOX,c,0,y,0,.44,.18,.44);r.put('pl',0,0,ro,.4,.4,LH)}},
 roof:{n:'Flat roof',p:260,g:'house',w:3,d:3,s:3,up:1,c:3,f(r,ro,c){const A=lbR(r,ro);A(BOX,'#efece4',0,LH+.03,0,3,.06,3);A(BOX,c,0,LH+.14,0,3.18,.18,3.18);A(BOX,lum(c,1.25),0,LH+.24,0,2.9,.03,2.9)}},
 slop:{n:'Pointed roof',p:340,g:'house',w:3,d:3,s:3,up:1,c:4,f(r,ro,c){const A=lbR(r,ro),R=1.5,a=Math.atan2(R,3),l=hyp(R,3);A(BOX,'#efece4',0,LH+.03,0,3,.06,3);for(let i=0;i<9;i++){const t=(i+.5)/9;A(BOX,lum(c,i%2?1.06:.93),0,LH+.1+t*R+.02,1.5-t*3+.02,3.2,.09,l/9+.05,a)}for(let i=0;i<12;i++){const t=(i+.5)/12;for(const s of[-1,1])A(BOX,'#e6e0d2',s*1.46,LH+.05+t*R/2,1.5-t*3,.08,t*R+.02,3/12+.004)}A(BOX,lum(c,.8),0,LH+.13+R,-1.47,3.24,.14,.18)}},
 stair:{n:'Fence',p:60,g:'house',w:3,d:.12,s:3,edge:1,c:0,f(r,ro,c){const A=lbB(r,ro);for(const x of[-1.5,0,1.5])A(BOX,c,x,.52,0,.1,1.04,.1);for(const y of[.32,.78])A(BOX,c,0,y,0,3,.09,.04);for(let i=0;i<13;i++)A(BOX,lum(c,1.04),-1.38+i*.23,.5,.03,.11,.86,.025);r.put('fn',0,0,ro,3,.14,1)}},
 couch:{n:'Sofa',p:640,g:'live',w:2.4,d:1,c:2,f(r,ro,c){r.couch(0,0,ro,{c})}},
 couch3:{n:'Big sofa',p:980,g:'live',w:3.2,d:1,c:3,f(r,ro,c){r.couch(0,0,ro,{c,l:3.1})}},
 arm:{n:'Armchair',p:360,g:'live',w:1,d:1,c:7,f(r,ro,c){r.arm(0,0,ro,{c})}},
 egg:{n:'Egg chair',p:720,g:'live',w:1,d:1,c:0,f(r,ro,c){r.arm(0,0,ro,{c,st:'egg'})}},
 pouf:{n:'Soft stool',p:90,g:'live',w:.6,d:.6,c:4,f(r,ro,c){r.pouf(0,0,c)}},
 coffee:{n:'Coffee table',p:240,g:'live',w:1.2,d:.7,c:7,f(r,ro,c){r.coffee(0,0,{c,ro})}},
 glass:{n:'Glass table',p:420,g:'live',w:1.2,d:.7,c:-1,f(r,ro){r.coffee(0,0,{st:'glass',ro})}},
 media:{n:'Television',p:1200,g:'live',w:2.4,d:.5,c:7,f(r,ro,c){r.media(0,0,ro,{c})}},
 shelf:{n:'Book shelf',p:380,g:'live',w:1.5,d:.4,c:7,f(r,ro,c,i){r.shelf(0,0,ro,{c,seed:1+i%7})}},
 fire:{n:'Fireplace',p:1900,g:'live',w:2,d:.6,c:2,f(r,ro,c){r.fire(0,0,ro,{c,up:0})}},
 rug:{n:'Carpet',p:180,g:'live',w:3,d:2,flat:1,c:4,f(r,ro,c){r.mat(0,0,3,2,c,'pers',ro)}},
 rugo:{n:'Round carpet',p:160,g:'live',w:2.2,d:2.2,flat:1,c:5,f(r,ro,c){r.mat(0,0,2.2,2.2,c,'round',ro)}},
 lamp:{n:'Lamp',p:140,g:'live',w:.5,d:.5,c:1,f(r,ro,c){r.stand(0,0,'std',c)}},
 tri:{n:'Lamp on three legs',p:210,g:'live',w:.6,d:.6,c:1,f(r,ro,c){r.stand(0,0,'tri',c)}},
 dine:{n:'Dining table',p:780,g:'kit',w:2,d:2.2,c:7,f(r,ro,c){r.dine(0,0,{c,ro,cc:lum(c,.8)})}},
 cook:{n:'Kitchen',p:2600,g:'kit',w:3.1,d:.75,rot2:1,c:0,f(r,ro,c){r.h=LH;r.cook(0,0,3,{c});r.use(0,.95,1.2,'Cook',()=>ckSheet())}},
 isle:{n:'Kitchen island',p:1500,g:'kit',w:2.3,d:1.7,c:0,f(r,ro,c){r.isle(0,0,2.2,{c,ro})}},
 bar:{n:'Bar',p:2400,g:'kit',w:2.8,d:1.6,c:7,f(r,ro,c){r.bar(0,0,ro,{c,back:0})}},
 bed:{n:'Big bed',p:1300,g:'bed',w:2.3,d:2.4,rot2:1,c:5,f(r,ro,c){r.sleep(0,0,{c,w:2,n:0})}},
 bed1:{n:'Small bed',p:620,g:'bed',w:1.3,d:2.4,rot2:1,c:4,f(r,ro,c){r.sleep(0,0,{c,w:1.1,n:0})}},
 drawers:{n:'Drawers',p:340,g:'bed',w:1.3,d:.55,c:7,f(r,ro,c){r.drawers(0,0,ro,{c})}},
 desk:{n:'Desk',p:720,g:'bed',w:1.7,d:1.4,c:7,f(r,ro,c){r.work(0,0,ro,{c})}},
 tub:{n:'Bathtub',p:1600,g:'bed',w:1.9,d:.9,c:-1,f(r,ro){r.bath('tub',0,0,ro)}},
 shower:{n:'Shower',p:900,g:'bed',w:1.1,d:1.1,c:-1,f(r,ro){r.h=LH;r.bath('shower',0,0,ro)}},
 wc:{n:'Toilet',p:260,g:'bed',w:.5,d:.75,c:-1,f(r,ro){r.bath('wc',0,0,ro)}},
 sink:{n:'Sink',p:320,g:'bed',w:.9,d:.6,c:-1,f(r,ro){r.bath('sink',0,0,ro)}},
 pool:{n:'Billiard table',p:2800,g:'fun',w:2.8,d:1.7,c:6,f(r,ro,c){r.billiard(0,0,ro,c)}},
 arc:{n:'Arcade machine',p:1800,g:'fun',w:.8,d:.9,c:5,f(r,ro,c){r.arcade(0,0,ro,c);const p=_pt(0,0,ro,0,.75);r.use(p[0],p[1],.95,'Play',()=>arcSheet())}},
 aqua:{n:'Fish tank',p:1400,g:'fun',w:1.7,d:.5,c:3,f(r,ro,c){r.aqua(0,0,ro,{c})}},
 drums:{n:'Drums',p:1100,g:'fun',w:1.9,d:1.7,c:-1,f(r,ro){r.drums(0,0,ro)}},
 piano:{n:'Piano',p:5200,g:'fun',w:1.8,d:2,c:3,f(r,ro,c){r.piano(0,0,ro,c)}},
 gyms:{n:'Home gym',p:3200,g:'fun',w:3.2,d:2.6,c:-1,f(r,ro){r.gymset(0,0,ro)}},
 scope:{n:'Telescope',p:850,g:'fun',w:.9,d:.9,c:-1,f(r,ro){r.scope(0,0,ro)}},
 palm:{n:'Palm in a pot',p:110,g:'gar',w:.7,d:.7,c:-1,f(r){r.green(0,0,1,'palm')}},
 monst:{n:'Big leaves',p:90,g:'gar',w:.7,d:.7,c:-1,f(r){r.green(0,0,1,'monst')}},
 cact:{n:'Cactus',p:60,g:'gar',w:.5,d:.5,c:-1,f(r){r.green(0,0,1,'cact')}},
 olive:{n:'Olive tree',p:170,g:'gar',w:.8,d:.8,c:-1,f(r){r.green(0,0,1.2,'olive')}},
 tree:{n:'Tree',p:240,g:'gar',w:1.4,d:1.4,out:1,c:-1,f(r,ro,c,i){const A=lbB(r,ro);A(TAP(.6,1),'#7a5638',0,1.1,0,.17,2.2,.17);for(let k=0;k<11;k++){const a=k*2.4+i,q=(k%3)*.45;A(LOW,['#3d6b2f','#4c7d38','#335a28','#5a8a3f'][k%4],Math.sin(a)*q,2.3+(k%4)*.42,Math.cos(a)*q,.72,.62,.72,k,a)}r.put('tree',0,0,ro,.45,.45,2)}},
 bush:{n:'Bush with flowers',p:70,g:'gar',w:1.2,d:.8,out:1,c:9,f(r,ro,c){const A=lbB(r,ro);for(let k=0;k<6;k++)A(LOW,['#3d6b2f','#4c7d38','#5a8a3f'][k%3],-.42+k*.17,.3+(k%2)*.1,(k%3-1)*.14,.3,.32,.3,k,k);for(let k=0;k<14;k++)A(EYE,k%3?c:'#fff',-.5+k*.077,.5+((k*7)%5)*.04,((k*5)%7-3)*.07,.045);r.put('bush',0,0,ro,1.2,.6,.6)}},
 path:{n:'Stone path',p:40,g:'gar',w:1.5,d:1.5,s:1.5,flat:1,out:1,c:2,f(r,ro,c){const A=lbB(r,ro);for(const[x,z,a,b]of[[-.38,-.4,.66,.6],[.36,-.36,.7,.68],[-.34,.36,.72,.7],[.4,.4,.62,.66]])A(BOX,lum(c,.92+((x*7+z*3)%1)*.1),x,.015,z,a,.035,b,0,x*.3)}},
 bench:{n:'Garden bench',p:180,g:'gar',w:1.6,d:.6,out:1,c:7,f(r,ro,c){const A=lbB(r,ro);for(let i=0;i<4;i++)A(BOX,c,0,.46,-.18+i*.12,1.5,.04,.1);for(let i=0;i<3;i++)A(BOX,c,0,.66+i*.13,-.27-i*.02,1.5,.1,.035,-.15);for(const s of[-1,1]){A(BOX,'#2b2f33',s*.66,.22,0,.06,.44,.42);A(BOX,'#2b2f33',s*.66,.68,-.28,.06,.5,.05,-.15)}const p=(a)=>_pt(0,0,ro,a,.02);for(const a of[-.38,.38]){const q=p(a);r.seat(q[0],q[1],ro,.48)}r.put('bench',0,0,ro,1.5,.55,.8)}},
 swim:{n:'Pool',p:9500,g:'gar',w:6,d:4,out:1,c:-1,f(r,ro){const A=lbB(r,ro);for(const s of[-1,1]){A(BOX,'#e9e4d8',0,.16,s*1.92,6,.32,.36);A(BOX,'#e9e4d8',s*2.86,.16,0,.36,.32,4)}A(BOX,'#5cc0dc',0,.02,0,5.5,.03,3.6);const G=r.pc(0,0,ro,0,r.g);G(BOX,'#7fdcf2',0,.21,0,5.4,.02,3.5);for(const s of[-1,1]){A(CYL,'#c9d1d8',-2.6,.5,s*.25,.02,.7,.02);A(CYL,'#c9d1d8',-2.5,.84,s*.25,.02,.3,.02,0,0,PI/2)}const al=Math.abs(Math.cos(ro))>.7,B=(x,z,w,d)=>r.solid(al?x:z,al?z:x,al?w:d,al?d:w,.32);B(0,1.92,6,.36);B(0,-1.92,6,.36);B(2.86,0,.36,4);B(-2.86,0,.36,4)}},
 gril:{n:'Barbecue',p:480,g:'gar',w:1.1,d:.7,out:1,c:3,f(r,ro,c){const A=lbB(r,ro);for(const s of[-1,1])for(const t of[-1,1])A(CYL,'#59626a',s*.3,.38,t*.2,.018,.76,.018);A(BOX,c,0,.82,0,.8,.18,.52);A(CYL,lum(c,.9),0,.93,0,.26,.8,.24,0,0,PI/2);A(CYL,'#c9d1d8',0,1.1,.26,.014,.5,.014,0,0,PI/2);A(BOX,'#a5713f',.58,.88,0,.32,.03,.44);r.put('gril',0,0,ro,1,.55,1.1);const p=_pt(0,0,ro,0,.8);r.use(p[0],p[1],1,'Grill something',()=>ckSheet(1))}},
 lant:{n:'Garden light',p:80,g:'gar',w:.3,d:.3,out:1,c:3,f(r,ro,c){const A=lbB(r,ro),L=r.lit(0,0,ro);A(CYL,c,0,.4,0,.035,.8,.035);A(BOX,c,0,.98,0,.2,.03,.2);L(BOX,'#ffe2a0',0,.88,0,.13,.17,.13);A(BOX,c,0,.79,0,.17,.02,.17)}}});
const LGR=[['house','House'],['live','Living room'],['kit','Kitchen'],['bed','Bedroom and bath'],['fun','Fun'],['gar','Garden']];
/* the roof has its own mesh, so you can look inside */
const lbR=(r,ro)=>r.pc(0,0,ro,0,r.up);
function lbWall(r,ro,c,ops){const A=lbB(r,ro),al=Math.abs(Math.cos(ro))>.7,wh='#f7f5ef',put=(a,b,y0,y1)=>{if(b-a<.02||y1-y0<.02)return;A(BOX,c,(a+b)/2,(y0+y1)/2,.05,b-a,y1-y0,.1);A(BOX,lum(c,1.06),(a+b)/2,(y0+y1)/2,-.05,b-a,y1-y0,.1);if(y0<.05)for(const s of[-1,1])A(BOX,wh,(a+b)/2,.07,s*.108,b-a,.14,.025)};let t=-1.58;const sol=(a,b,h)=>{const m=(a+b)/2;const p=_pt(0,0,ro,m,0);r.solid(p[0],p[1],al?b-a:.22,al?.22:b-a,h)};for(const[a,b,y0,y1,dr]of ops){put(t,a,0,LH);put(a,b,0,y0);put(a,b,y1,LH);t=b;const m=(a+b)/2;for(const s of[-1,1]){A(BOX,wh,m+s*((b-a)/2+.03),(y0+y1)/2,0,.08,y1-y0+.08,.26);}A(BOX,wh,m,y1+.03,0,b-a+.2,.08,.26);if(dr){const o=_pt(0,0,ro,a+.02,.02);const D=r.pc(o[0],o[1],ro-1.35);D(BOX,'#7a4f2c',(b-a)/2,1.14,0,b-a-.04,2.26,.05);for(const y of[.6,1.55])D(BOX,'#8f6238',(b-a)/2,y,0,b-a-.34,.72,.065);D(SPH,'#d9b24a',b-a-.14,1.08,.05,.035);D(SPH,'#d9b24a',b-a-.14,1.08,-.05,.035);sol(-1.58,a,LH);sol(b,1.58,LH)}else{A(BOX,wh,m,y0-.02,0,b-a+.24,.06,.32);if(b-a<2){A(BOX,wh,m,(y0+y1)/2,0,.05,y1-y0,.06);A(BOX,wh,m,(y0+y1)/2,0,b-a,.05,.06)}r.pc(0,0,ro,0,r.g)(BOX,'#fff',m,(y0+y1)/2,0,b-a,y1-y0,.03)}}put(t,1.58,0,LH);if(!ops.some(o=>o[4]))sol(-1.58,1.58,LH)}
/* a room that is not a room: it only catches the pieces. real: also the walls, seats and yellow buttons */
function lbRoom(x,z,s,y0,M,real,tag){const r=Object.create(FRM);Object.assign(r,{k:'lot',x,z,s,w:60,d:60,h:LH,H:LH,y0,tag,npc:[],live:[],...M});if(!real){r.solid=function(){return r};r.use=function(){return r};r.seat=function(){return r}}else{r.use=function(a,b,q,t,f,c){USES.push({x:r.X(a),z:r.Z(b),y:r.yb+.185,r:q,t,f,cond:c,tag});return r};r.seat=function(a,b,h,top=.5,o){SEATS.push({x:r.X(a),z:r.Z(b),y:r.yb+top-.33,h:r.R(h),k:'sit',fl:.515-top,tag,...o});return r}}return r}
/* builds a list of pieces into one model */
function lbBuild(L,at,real,tag,y0=-.185){const M={i:new Merge(),e:new Merge(),g:new Merge(),up:new Merge()};M.i.tx=1;const lm=LAMP,hm=homeMesh,b0={...BED};LAMP=new Merge();homeMesh=[];const G=new T.Group();L.forEach((q,n)=>{const[k,x,z,ro,c]=q,B=LB[k];if(!B)return;const s=B.rot2?(ro%4===2||ro%4===3?-1:1):1,r=lbRoom(at.x+x,at.z+z,s,y0,M,real,tag);try{B.f(r,B.rot2?0:ro*PI/2,lc(c,LCOL[7][1]),n)}catch(e){console.error('lot '+k,e)}});const LM=LAMP;LAMP=lm;const ex=homeMesh;homeMesh=hm;if(!real||!L.some(q=>q[0].startsWith('bed')))Object.assign(BED,b0);const mk=(m,mt,c)=>{if(!m.k)return null;const q=m.mesh(mt,c);q.userData.own=1;if(mt===PANE)q.renderOrder=3;return q},a=mk(M.i,VC,true),e=mk(M.e,VC,true),g=mk(M.g,PANE,false),l=mk(LM,LAMPM,false);for(const q of[a,e,g,l,...ex])if(q&&q.isObject3D)G.add(q);const up=mk(M.up,VCS,true);if(up){G.add(up);G.up=up}return G}
const lbFree=G=>{if(!G)return;if(G.parent)G.parent.remove(G);G.traverse(o=>{if(o.geometry&&o.userData.own)o.geometry.dispose()})};
const lbClear=t=>{for(const A of[USES,solids,SEATS,TVS])for(let i=A.length;i--;)if(A[i].tag===t)A.splice(i,1);gridDirty=true};
/* ---------- where you can build ---------- */
const lotIn=(p,m=0)=>LOT.ok&&Math.abs(p.x-LOT.x)<LOTW/2+m&&Math.abs(p.z-LOT.z)<LOTW/2+m;
XT.init.push(()=>{const ok=(x,z)=>{if(z<222||z>330)return false;const y=groundY(x,z);for(let a=-13;a<=13;a+=2.6)for(let b=-13;b<=13;b+=2.6){const q={x:x+a,z:z+b};if(pushOut(q,.8)||Math.abs(groundY(x+a,z+b)-y)>.03)return false}return true};let b=null;for(let x=292;x<450;x+=4)for(let z=222;z<330;z+=4){const q=hyp(x-306,z-110);if(b&&q>=b.q)continue;if(ok(x,z))b={x,z,q}}if(!b)return;LOT.x=b.x;LOT.z=b.z;LOT.y=groundY(b.x,b.z);LOT.ok=1;const m=new Merge(),W=LOTW/2;m.add(BOX,'#6fa552',b.x,LOT.y+.004,b.z,LOTW,.012,LOTW);for(const s of[-1,1]){for(let i=-4;i<=4;i++){m.add(BOX,'#f0ece0',b.x+i*3,LOT.y+.1,b.z+s*W,.12,.2,.12);m.add(BOX,'#f0ece0',b.x+s*W,LOT.y+.1,b.z+i*3,.12,.2,.12)}}const g=m.mesh(VC,false);g.receiveShadow=true;scene.add(g);LOT.base=g;
 const c=document.createElement('canvas');c.width=512;c.height=320;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const sg=new T.Group(),k=new Merge();for(const s of[-1,1])k.add(BOX,'#7a5a36',s*.8,.9,-.08,.1,1.8,.1);k.add(BOX,'#5d4326',0,1.45,0,2.1,1.32,.06);sg.add(k.mesh(VC));const pl=new T.Mesh(new T.PlaneGeometry(2,1.25),new T.MeshLambertMaterial({map:t}));pl.position.set(0,1.45,.035);sg.add(pl);sg.position.set(b.x-W-1.2,LOT.y,b.z+2);sg.rotation.y=-PI/2;scene.add(sg);solid(sg.position.x,sg.position.z,.2,2,2,'lots');LOT.sg=sg;LOT.c=c;LOT.t=t;lotSign();if(S.lot)lotMake();gridDirty=true});
function lotSign(){const g=LOT.c.getContext('2d'),own=!!S.lot;g.fillStyle=own?'#2f7d4a':'#f4f1e6';g.fillRect(0,0,512,320);g.textAlign='center';g.fillStyle=own?'#fff':'#c0392b';g.font='900 72px Rubik,sans-serif';g.fillText(own?(clean(SET.nm)||'MY LAND').toUpperCase().slice(0,12):'LAND FOR SALE',256,120,470);g.fillStyle=own?'#ffd45e':'#22303c';g.font='900 64px Rubik,sans-serif';g.fillText(own?'builds here':money(LOTP),256,220,470);g.font='700 32px Rubik,sans-serif';g.fillStyle=own?'#fff':'#22303c';g.fillText(own?'Welcome!':'Build your own house',256,282);LOT.t.needsUpdate=true}
const LOTP=25000,LSTART=[['floor',-1.5,-1.5,0,7],['floor',1.5,-1.5,0,7],['floor',4.5,-1.5,0,7],['floor',-1.5,1.5,0,7],['floor',1.5,1.5,0,7],['tile',4.5,1.5,0,0],['win',-1.5,-3,0,1],['wall',1.5,-3,0,1],['win',4.5,-3,0,1],['win',-1.5,3,2,1],['door',1.5,3,2,1],['win',4.5,3,2,1],['wall',-3,-1.5,1,1],['win',-3,1.5,1,1],['win',6,-1.5,1,1],['wall',6,1.5,1,1],['slop',-1.5,1.5,0,4],['slop',1.5,1.5,0,4],['slop',4.5,1.5,0,4],['slop',-1.5,-1.5,2,4],['slop',1.5,-1.5,2,4],['slop',4.5,-1.5,2,4],['bed1',-2,-1.45,0,5],['couch',2,-2.2,0,2],['rug',2,-.4,0,4],['coffee',2,-.6,0,7],['cook',4.2,2.5,2,0],['lamp',5.4,-2.4,0,1],['path',1.5,3.9,0,2],['path',1.5,5.4,0,2],['tree',-6,5,0,-1],['bush',-1.5,4,0,9],['bush',4.6,4,0,4]];
function lotMake(){lbFree(LOT.g);lbClear('lot');LOT.g=lbBuild(S.lot.L,LOT,true,'lot',LOT.y-.185);scene.add(LOT.g)}
/* the homes you own: extra furniture, room by room */
const DEC={};if(!S.dec||typeof S.dec!=='object')S.dec={};
const decKey=(h,i)=>h.id+'/'+i;
function decMake(k,r){if(DEC[k]){lbFree(DEC[k].g);lbClear('dec'+k)}delete DEC[k];const L=S.dec[k];if(!L||!L.length)return;DEC[k]={r,g:lbBuild(L,{x:r.x,z:r.z},true,'dec'+k,r.yb)};scene.add(DEC[k].g)}
let decT=0;
/* ---------- building ---------- */
let BLM=null;
const lbSnap=(B,v,ro,x)=>{if(BLM.site!=='lot')return Math.round(v*5)/5;if(!B.s)return Math.round(v*4)/4;const s=B.s;if(B.edge===2)return Math.round(v/s)*s;if(B.edge){const along=(ro%2===0)===x;return along?(Math.round((v-s/2)/s)+.5)*s:Math.round(v/s)*s}return(Math.round((v-s/2)/s)+.5)*s};
const lbBox=q=>{const B=LB[q[0]],t=q[3]%2&&!B.rot2;return[q[1],q[2],(t?B.d:B.w)/2,(t?B.w:B.d)/2]};
function lbOk(){const M=BLM,B=LB[M.k],q=[M.k,M.sx,M.sz,M.ro,M.c],a=lbBox(q),L=M.L;if(M.site==='lot'){if(Math.abs(q[1])+a[2]>LOTW/2+.2||Math.abs(q[2])+a[3]>LOTW/2+.2)return'It is outside your land'}else{const r=M.r;if(Math.abs(q[1])+a[2]>r.w/2-.1||Math.abs(q[2])+a[3]>r.d/2-.1)return'It does not fit here'}
 for(const o of L){const C=LB[o[0]];if(!C)continue;if(B.edge===1&&C.edge===1&&Math.abs(o[1]-q[1])<.1&&Math.abs(o[2]-q[2])<.1&&o[3]%2===q[3]%2)return'There is a wall already';if(!!B.flat!==!!C.flat||!!B.up!==!!C.up)continue;if(B.edge&&C.edge)continue;const b=lbBox(o);if(Math.abs(a[0]-b[0])<a[2]+b[2]-.12&&Math.abs(a[1]-b[1])<a[3]+b[3]-.12)return'Something is in the way'}
 if(M.site!=='lot'&&!B.flat){const r=M.r,x=r.x+q[1],z=r.z+q[2];for(const s of solids)if(s.tag!=='dec'+M.key&&s.h>r.yb+.3&&(s.b??-9)<r.yb+1.5&&x+a[2]-.08>s.x0&&x-a[2]+.08<s.x1&&z+a[3]-.08>s.z0&&z-a[3]+.08<s.z1)return'Something is in the way'}return''}
function lbStart(site,r,key){if(P.gun)equip(null);P.skate=false;setBoard();BLM={site,r,key,k:site==='lot'?'wall':'couch',ro:0,c:site==='lot'?1:2,x:0,z:0,L:site==='lot'?S.lot.L:(S.dec[key]=S.dec[key]||[]),g:null,t:0};if(site==='lot'){BLM.x=clamp(P.x-LOT.x,-9,9);BLM.z=clamp(P.z-LOT.z,-9,9);P.busy=true}lbPick(BLM.k);layout();lbList()}
function lbPick(k){const M=BLM;if(M.k!==k||M.c===undefined)M.c=LB[k].c;M.k=k;M.dirty=1}
function lbStop(){const M=BLM;if(!M)return;BLM=null;if(M.g)lbFree(M.g);view=null;if(M.site==='lot'){P.busy=false;if(M.grid)scene.remove(M.grid);if(LOT.g&&LOT.g.up)LOT.g.up.visible=true;const o={x:P.x,z:P.z};pushOut(o,.4,P.y);P.x=o.x;P.z=o.z}save();layout()}
const lbHit=()=>{const M=BLM;let b=-1,bd=9;const my=LB[M.k];M.L.forEach((q,i)=>{const B=LB[q[0]];if(!B)return;const a=lbBox(q),dx=Math.max(0,Math.abs(q[1]-M.x)-a[2]),dz=Math.max(0,Math.abs(q[2]-M.z)-a[3]),d=hyp(dx,dz)+hyp(q[1]-M.x,q[2]-M.z)*.12+(B.flat?.5:0)+(B.up?(my.up?-.4:.45):0)+(q[0]===M.k?-.1:0);if(d<bd&&hyp(dx,dz)<.7){bd=d;b=i}});return b};
function lbDirty(){const M=BLM;if(M.site==='lot')lotMake();else decMake(M.key,M.r);M.dirty=1}
function lbStep(dt){const M=BLM;if(!M)return;if(NETM||P.down||P.car||M.site!=='lot'&&roomIn!==M.r){return lbStop()}const B=LB[M.k];
 if(M.site==='lot'){if(!sheet){const f=fwd(yaw),l=rgt(yaw),v=7.5;const mx=f.x*inp.y+l.x*(inp.x||0)*1,mz=f.z*inp.y+l.z*(inp.x||0);M.x=clamp(M.x+mx*v*dt,-LOTW/2,LOTW/2);M.z=clamp(M.z+mz*v*dt,-LOTW/2,LOTW/2)}const f=fwd(yaw),X=LOT.x+M.x,Z=LOT.z+M.z,h=M.zm||8.4,p=innerHeight>innerWidth?1.35:1;view={bed:{cam:new T.Vector3(X-f.x*h*.72*p,LOT.y+h*p,Z-f.z*h*.72*p),at:new T.Vector3(X,LOT.y+.3,Z),k:7},any:1,hide:1};if(LOT.g&&LOT.g.up){LOT.g.up.visible=!!B.up}}
 else{const f=fwd(yaw),d=2.1;M.x=P.x+f.x*d-M.r.x;M.z=P.z+f.z*d-M.r.z;const l=rgt(yaw),X=P.x+f.x*d,Z=P.z+f.z*d;view={bed:{cam:new T.Vector3(P.x-f.x*1.5+l.x*1.25,M.r.yb+2.45,P.z-f.z*1.5+l.z*1.25),at:new T.Vector3(X,M.r.yb+.45,Z),k:7},hide:0}}
 const sx=lbSnap(B,M.x,M.ro,true),sz=lbSnap(B,M.z,M.ro,false);if(sx!==M.sx||sz!==M.sz)M.mv=1;M.sx=sx;M.sz=sz;const o=M.site==='lot'?LOT:M.r,y=M.site==='lot'?LOT.y:M.r.yb+.185;
 if(M.dirty){M.dirty=0;M.mv=1;if(M.g)lbFree(M.g);M.g=lbBuild([[M.k,0,0,M.ro,M.c]],{x:0,z:0},false,'',-.185);M.ms=[];M.g.traverse(q=>{if(q.isMesh&&q.userData.own){q.castShadow=false;M.ms.push(q)}});const e=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0x3fd06a,transparent:true,opacity:.4,depthWrite:false}));e.rotation.x=-PI/2;const a=lbBox([M.k,0,0,M.ro]);e.scale.set(a[2]*2+.1,a[3]*2+.1,1);e.position.y=.045;e.renderOrder=4;M.g.add(e);M.e=e;scene.add(M.g)}
 M.g.position.set(o.x+M.sx,y+.01+Math.abs(Math.sin(performance.now()/260))*.03,o.z+M.sz);if(M.mv){M.mv=0;const w=M.w=lbOk();M.e.material.color.set(w?0xe4312b:0x3fd06a);if(M.ms)for(const q of M.ms){q.material=w?(LOT.bad||(LOT.bad=new T.MeshLambertMaterial({color:0xe4655b,transparent:true,opacity:.75}))):q.m0||(q.m0=q.material)}M.hit=lbHit();const n=M.hit>=0?LB[M.L[M.hit][0]].n:'';if(n!==M.hn){M.hn=n;layout()}}}
XT.step.push(dt=>{lbStep(dt);if(LOT.ok){const D=dist(LOT,P);LOT.base.visible=LOT.sg.visible=D<190;if(LOT.g){LOT.g.visible=D<210;if(LOT.g.up&&!BLM){/* you stand under your roof: look into the house from above */const u=lotIn(P)&&S.lot.L.some(q=>LB[q[0]]&&LB[q[0]].up&&Math.abs(q[1]+LOT.x-P.x)<1.5&&Math.abs(q[2]+LOT.z-P.z)<1.5);LOT.g.up.visible=!u}}}
 if((decT-=dt)<0){decT=1.1;for(const h of hsHomes())h.R.forEach((r,i)=>{const k=decKey(h,i),D=DEC[k],n=Math.abs(r.x-P.x)<40&&Math.abs(r.z-P.z)<40;if(n&&!D&&S.dec[k]&&S.dec[k].length)decMake(k,r);else if(D&&(!n||D.r!==r)&&!BLM){lbFree(D.g);lbClear('dec'+k);delete DEC[k]}})}});
XT.top.push(()=>BLM?null:undefined);
XT.btn.push(()=>{if(!BLM||sheet)return null;const M=BLM;return[['x_lbx','Done',''],...(M.hn?[['x_lbd','Take away','r']]:[]),['x_lbc','Colour',''],['x_lbl','Things',''],['x_lbt','Turn',''],['x_lbp','Put','big y']]});
Object.assign(XT.do,{lbx:lbStop,lbt(){BLM.ro=(BLM.ro+(LB[BLM.k].rot2?2:1))%4;BLM.dirty=1;sfx.tap()},lbc(){const B=LB[BLM.k];if(B.c<0)return toast('This one has only one colour',1.2);BLM.c=(BLM.c+1)%LCOL.length;BLM.dirty=1;sfx.tap();toast(LCOL[BLM.c][0],.8)},lbl(){lbList()},
 lbp(){const M=BLM;if(M.w){sfx.no();return toast(M.w,1.3)}if(M.L.length>=(M.site==='lot'?260:24)){sfx.no();return toast('That is enough. Take something away first',1.6)}if(!spend(LB[M.k].p))return;M.L.push([M.k,M.sx,M.sz,M.ro,M.c]);playS('thud',.6,1.2);lbDirty();if(!S.lb1){S.lb1=1;toast('Good! Walk or slide to the next place',1.8)}},
 lbd(){const M=BLM,i=lbHit();if(i<0)return;const q=M.L.splice(i,1)[0];S.cash+=LB[q[0]].p;hud();sfx.coin();lbDirty();toast(LB[q[0]].n+' is gone. You got '+money(LB[q[0]].p)+' back',1.5)}});
let lbG='house';
function lbList(){const M=BLM;if(!M)return;const lot=M.site==='lot',L=LGR.filter(g=>lot||g[0]!=='house');if(!L.some(g=>g[0]===lbG))lbG=L[0][0];const V=view;open('What do you want to build?',`<div class="sw chips">${L.map(g=>`<button data-a="g:${g[0]}" class="${g[0]===lbG?'b':''}">${g[1]}</button>`).join('')}</div>`+Object.entries(LB).filter(([,B])=>B.g===lbG&&(lot||!B.out)).map(([k,B])=>item(B.n,'','k:'+k,money(B.p),k===M.k?'class="y"':'')).join(''),{g(g){lbG=g;sfx.tap();lbList()},k(k){lbPick(k);M.ro=LB[k].rot2?M.ro&2:M.ro;close();sfx.tap()}});view=V}
/* the way in */
XT.ctx.push(()=>{if(BLM)return;if(LOT.ok&&!S.lot&&hyp(LOT.sg.position.x-1-P.x,LOT.sg.position.z-P.z)<2.6)return{t:'Buy this land',f(){view=null;open('Your own land',`<p>A green place, ${LOTW} by ${LOTW} meters. You build everything yourself: walls, doors, windows, roof, furniture, garden. Everything you take away gives you all the money back.</p><div class="ro"><button data-a="n">Not now</button><button class="y f" data-a="y">Buy for ${money(LOTP)}</button></div>`,{n(){close()},y(){if(!spend(LOTP))return;S.lot={L:[]};save();lotSign();sfx.cheer();open('Your land!','<p>How do you want to start?</p>'+item('A small house stands there already','You change what you want','a','Take it','class="y"')+item('Empty land','You build it all','b','Take it'),{a(){S.lot.L=LSTART.map(q=>q.slice());lotMake();save();close()},b(){lotMake();save();close()}},{noClose:1})}})}};
 if(S.lot&&lotIn(P,1.5)&&P.v<.4&&!roomIn&&!USES.some(u=>u.tag==='lot'&&hyp(u.x-P.x,u.z-P.z)<u.r)&&!SEATS.some(s=>s.tag==='lot'&&dist(s,P)<1.3)&&!(S.dog&&DOG.d&&dist(DOG,P)<1.2)&&!STQ&&!job)return{t:'Build',f:()=>lbStart('lot')}});
/* in your homes: from the phone, or from the desk with your money */
const decHere=()=>{const h=roomIn&&hsHomes().find(h=>h.R.includes(roomIn));return h?{h,i:h.R.indexOf(roomIn),r:roomIn}:null};
APPS.bld=['Build','#2f7d4a','M3 11l9-7 9 7v10h-6v-6H9v6H3z'];
PAGE.bld=()=>{const d=decHere();return`<h2>Build</h2>${d?`<p>Put your own furniture into this room. Walk, look around, and put it down.</p><button class="bt" data-p="bld:h">Decorate this room</button>`:'<p>Go into one of your homes to put new furniture there.</p>'}${LOT.ok?S.lot?`<p>Your land has ${S.lot.L.length} things on it.</p><button class="bt" data-p="bld:w">Show me the way to my land</button>`:`<p>There is land for sale. You can build a whole house there, wall by wall.</p><button class="bt" data-p="bld:w">Show me the land</button>`:''}`};
XT.tap.bld=v=>{close();if(v==='w')return pinTo(LOT.sg.position.x-2,LOT.sg.position.z,S.lot?'Go to your land':'Go to the land for sale');const d=decHere();if(d)lbStart(decKey(d.h,d.i),d.r,decKey(d.h,d.i))};
XT.dots.push(dot=>{if(LOT.ok&&S.lot&&dist(LOT,P)<90){dot(LOT.x,LOT.z,'#fff',8);dot(LOT.x,LOT.z,'#2f7d4a',6)}});
