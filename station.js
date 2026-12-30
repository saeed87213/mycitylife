/* The police station: front desk, cells, desks, two cars outside and a landing place on the roof. */
FIT.police=function(r){const W=15,D=8.5,nv='#23467a',st='#8b9399';r.shell({out:'#aeb7bf',inn:'#dfe4e8',floor:'#8d969c',tile:'#7b848a',ceil:'#eef0f1',front:[{a:-14,b:-9,y0:.7,y1:3.4},{a:-7.6,b:-1.7,y0:.7,y1:3.4},{a:1.7,b:7.6,y0:.7,y1:3.4},{a:9,b:14,y0:.7,y1:3.4}],sideL:[{a:2,b:6,y0:1.6,y1:3.2}],sideR:[]});
 const of=(i,x,z,h,ps,o={})=>{r.man(x,z,h,ps,STATL[i],{who:'p'+i,fem:i===1||i===3?1:0,...(o.civ?{}:{cop:{t:'cop',gun:'owl'}}),W:{...(o.civ?{}:UNI),grip:0,mus:44,fat:[34,8,12,16,40,20][i],...(o.W||{})}})};
 r.box(nv,0,2.9,-1.95,30,.5,.08);r.add(BOX,'#ffc61a',0,2.62,-1.9,30,.05,.05);
 /* the desk */
 r.desk(0,2.6,5.6,nv,'#e8e4dc');r.box('#1b2a40',0,.52,3.02,5.7,1.04,.06);r.add(CYL,'#ffc61a',0,.6,3.06,.34,.03,.34,PI/2);r.add(CYL,nv,0,.6,3.075,.26,.03,.26,PI/2);r.decor('mugs',1.6,1.09,2.6,'#e5342b').decor('books',-1.8,1.09,2.6);of(0,0,1.7,0,'desk');
 /* back wall of the front room with one opening, then desks and cells */
 for(const[a,b]of[[-15,-9.6],[-7.6,15]]){r.box('#d3d9de',(a+b)/2,2.4,-2,b-a,4.800,.16);r.solid((a+b)/2,-2,b-a,.3,4.8)}r.box('#d3d9de',-8.6,3.7,-2,2,2.2,.16);
 for(const X of[-12.2,-9.8])r.sofa(X-.4,6.6,PI,'#30435c',2.2);r.plant(-14.2,7.6,1.2);r.sofa(11,6.6,PI,'#30435c',2.4);r.plant(14.1,7.6,1.2);r.rug(0,5.4,5,2.6,nv);
 of(5,11.2,6.1,PI,'sit',{civ:1,W:{hat:'cap'}});
 /* pictures of people the police would like to meet */
 r.box('#6b4a30',9.4,2.0,-1.86,5,1.5,.06);for(let i=0;i<5;i++){const X=7.5+i*.95;r.add(BOX,'#f4f1e4',X,2,-1.81,.72,1.05,.02);r.add(BOX,'#2b3035',X,2.42,-1.795,.56,.1,.01);r.add(SPH,['#c08a64','#8a5a3c','#e0b08c','#6b4430','#d8a57c'][i],X,2.05,-1.8,.15,.19,.02);r.add(SPH,['#2a1a12','#17110e','#a0522d','#111','#caa24a'][i],X,2.2,-1.795,.16,.09,.02);r.add(BOX,'#c0392b',X,1.62,-1.795,.5,.08,.01)}
 for(let i=0;i<6;i++){r.box(i%2?'#53687f':'#4a5e74',4.6+i*.0,1,-1.55,.01,.01,.01)}
 /* cells on the left, bars you can look through */
 for(const X of[-14.8,-10.8,-6.8,-2.8])if(X>-14.7)r.box('#c3cacf',X,2.4,-6.6,.14,4.8,3.6,4.8);for(let c=0;c<3;c++){const x0=-14.8+c*4;for(let i=0;i<13;i++)if(c||i<7||i>10)r.add(CYL,'#4a5258',x0+.3+i*.29,1.5,-4.8,.024,3,.024);for(const y of[.12,1.6,2.95])if(c||y>2)r.add(BOX,'#4a5258',x0+2,y,-4.8,3.9,.07,.07);else{r.add(BOX,'#4a5258',x0+1.12,y,-4.8,2.14,.07,.07);r.add(BOX,'#4a5258',x0+3.62,y,-4.8,.66,.07,.07)}r.box('#4a5258',x0+2,3.9,-4.8,3.9,1.8,.1);r.solid(x0+2,-4.8,4,.2,4.8);r.box('#7b848a',x0+1,.42,-7.6,1.7,.12,.8);r.add(SOFT,'#3f5a70',x0+1,.55,-7.6,1.6,.14,.76);r.add(CYL,'#e9edf0',x0+3.2,.3,-7.7,.22,.5,.22)}
 cellDoor(r);of(4,-8.6,-6.3,.1,'idle',{civ:1,W:{shirt:'#d9742a',pants:'#d9742a',long:1,jacket:0,hood:0,stripe:0,hat:0,beard:1,fat:40}});
 /* desks on the right */
 for(const[X,Z]of[[2,-5],[6.2,-5],[10.4,-5]]){r.desk(X,Z,2.4,'#59656e').decor('laptop',X+.4,1.1,Z);r.chair(X,Z-1,0,'#23282d')}of(2,2,-6,0,'desk');of(3,10.4,-6,0,'desk');of(1,-5.2,.6,.6,'idle');
 for(let i=0;i<9;i++){r.box(i%2?'#53687f':'#4a5e74',.2+i*.62,1,-8.05,.58,2,.55);r.add(BOX,'#c9d1d6',.38+i*.62,1.15,-7.76,.05,.16,.03)}r.solid(2.7,-8.05,5.6,.6,2);r.box('#30363b',9.6,1.4,-8.1,5,2.4,.3,2);for(let i=0;i<6;i++){const o=gunGeo(['longday','knock','zip','barn','trip','broom'][i]);r.add(BOX,'#23282d',7.6+i*.8,1.4,-7.92,.08,1.5,.04);void o}
 r.tv(14.7,3.4,-PI/2);r.pic(4,3.1,-1.86,0,'#3f5a8a');r.use(0,3.9,2.1,'Talk to the police',policeDesk)};
function policeDesk(){view=null;const c=W.n>0;open('Police Station',c?'<p>They are looking for you. This is a strange place to stand.</p>':`<p>${S.robbed?'Somebody took '+money(S.robbed)+' from The Bank. They still have no idea who it was.':'A quiet day so far.'}</p>`+item('Become clean again','Pay a fine and they forget your face.','f',money(500),'class="y"')+item('Which stars mean what','1 star: one car. 2: more cars. 3: better guns and vests. 4: the heavy team and a helicopter. 5: the army and a tank.','s','Okay'),{f(){if(!spend(500))return;W.heat=0;noStars(true);close();toast('All clean. Be nice out there.',1.8)},s(){close()}})}
BLOCK.police=function(m,w,x,z,s,cx){NID+=5;NDESK+=4;NWAIT+=1;shopFront('police',m,w,x,z,cx);const cz=z-5,fr=cz+8.5,nv='#23467a',B=(c,X,y,Z,a,b,d,rx=0,ry=0,rz=0)=>m.add(BOX,c,x+X,y,Z,a,b,d,rx,ry,rz);
 /* blue stripe, columns at the door, lamps, flag */
 B(nv,0,4.35,fr+.12,30.4,.5,.12);for(const X of[-14.6,-8.3,-1.5,1.5,8.3,14.6])B('#8e99a3',X,2.5,fr+.16,.5,5,.3);B('#d5dadf',0,.2,fr+1.6,6,.12,3);for(const e of[-2.3,2.3]){m.add(CYL,'#2b3238',x+e,1.4,fr+2.8,.07,2.6,.07);m.add(SPH,'#7fb4ff',x+e,2.85,fr+2.8,.24)}
 m.add(CYL,'#d5dadd',x-12.5,4.4,fr+4,.06,8.6,.06);m.add(SPH,'#ffc61a',x-12.5,8.8,fr+4,.12);B(nv,-11.4,7.9,fr+4,2.1,1.2,.04);B('#fff',-11.4,7.9,fr+4,2.12,.24,.05);
 /* a landing place on the roof, with stairs up to it at the back */
 const y=5.42;m.add(CYL,'#59626a',x+3,y,cz,6.6,.16,6.6);m.add(CYL,'#ffc61a',x+3,y+.05,cz,6.2,.1,6.2);m.add(CYL,'#4d555b',x+3,y+.08,cz,5.9,.1,5.9);for(const e of[-1.3,1.3])B('#fff',3+e,y+.14,cz,.6,.02,4.4);B('#fff',3,y+.14,cz,2.6,.02,.6);for(let i=0;i<10;i++){const a=i*.628;m.add(SPH,'#7dffb0',x+3+Math.cos(a)*6.35,y+.16,cz+Math.sin(a)*6.35,.09)}
 /* parking in front */
 for(let i=0;i<4;i++)B('#fff',4.6+i*3.1,.19,z+13.6,.12,.03,5.4);for(const e of[-16.6,-14.6,16.6])bench&&0;bench(m,x-8,z+11.8,PI);STAT.x=x;STAT.z=z;STAT.cz=cz};
const STAT={};
/* two police cars always wait in front, and one helicopter on the roof */
let stT=0;function stationStep(dt){if((stT-=dt)>0||!STAT.x)return;stT=2;const D=hyp(P.x-STAT.x,P.z-STAT.z);for(let i=0;i<2;i++){const q={x:STAT.x+6.15+i*3.1,z:STAT.z+13.6};if(D<120&&!cars.some(c=>c.park===i+1)&&!cars.some(c=>dist(c,q)<3)){const c=newCar(12,null,q.x,q.z,PI);c.park=i+1}}if(D<120&&!cars.some(c=>c.park===3)&&!cars.some(c=>c.spec.heli&&hyp(c.x-STAT.x-3,c.z-STAT.cz)<4)){const c=newCar(16,'#1c2a44',STAT.x+3,STAT.cz,.6);c.y=c.gnd=5.5;c.park=3}for(const c of cars.slice())if(c.park){if(c===P.car||c.unit||c.burnt){c.park=0;continue}const o=c.park===3?hyp(c.x-STAT.x-3,c.z-STAT.cz)>5:hyp(c.x-STAT.x,c.z-STAT.z)>25;if(o)c.park=0;else if(D>150)delCar(c)}
 /* officers at the desks join in when something happens */
 if(W.n>0||DANGER>4)for(const p of peds)if(p.cop&&!p.f&&p.st==='fixed'&&p.act!=='dead'&&dist(p,P)<26&&W.n>0){if(p.pose==='sit')continue;fighter(p,{gun:p.cop.gun,acc:.6});callOut(p,'gun',.8)}}
