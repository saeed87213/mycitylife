/* The first minutes in the city. You stand in front of your new house, Sam comes over, and the two of you talk by yourselves in three
   short scenes: at the path, at your car and at the gate. In between you walk with him. Only after that Vera writes to you. */
const BG={on:0,film:null,sc:0,chk:0,w:null,wi:0,wt:0};
const BGH=8.4;/* the line from the door to the gate */
/* who speaks (0 you, 1 Sam), the words, where the camera is, what the hands do */
const BGS=[
 {p:[BGH,44.5],s:[BGH,43],from:[BGH,37.8],L:[
  [0,"So this is it. My new home.",'open'],
  [1,"Hey! Hey, you! You're the new neighbor, right?",'come','wave'],
  [0,"Yeah. I moved in this morning. Who are you?",'M'],
  [1,"I'm Sam! I live across the street, the house behind yours. I know everybody in this city.",'S','point'],
  [0,"Good. Because I know nobody.",'M'],
  [1,"Now you know me. And that's a nice little house. You can sleep in there, change your clothes, and lock your money away.",'house','point'],
  [0,"What money? I have two hundred dollars.",'M'],
  [1,"Two hundred? Oh, man. Okay. Come with me, I have to show you something.",'W']],to:[[9.6,43.5],[12.9,43.8]],tip:'Follow Sam'},
 {p:[12.9,42.2],s:[12.9,43.8],L:[
  [0,"Wait. Is this car mine?",'car'],
  [1,"It's old, it's loud, and it's all yours. It came with the house.",'S','point'],
  [0,"So what do people do here all day?",'M'],
  [1,"Whatever they want! You can work. You can race. You can buy a bigger house, or five. There's a stadium, a gym, a beach, even an island with snow.",'W','wave'],
  [0,"And how do I pay for all that?",'M'],
  [1,"The clean way? Take your phone and look for a job. The other way? Come. You can see it from the gate.",'S']],to:[[9.6,43.4],[9.2,41.2]],tip:'Follow Sam to the gate'},
 {p:[7.6,41.2],s:[9.2,41.2],L:[
  [1,"You see that? That's the bank. More money than you can carry. I didn't say anything.",'bank','point'],
  [0,"And the police?",'M'],
  [1,"If somebody sees you, they call. Then a car comes from the station. So you run, you hide, or you change your clothes.",'S'],
  [0,"You know a lot about this, Sam.",'M'],
  [1,"I watch a lot of television. Here, a hundred dollars. Buy something to eat. You look hungry.",'W',,()=>bgPay()],
  [0,"Thank you. Really.",'M'],
  [1,"And I know somebody who needs help. Her name is Vera. She's nice, and she pays. I gave her your number, okay?",'S'],
  [0,"You don't even have my number.",'M'],
  [1,"Now I do! I just called my own phone with yours. Good luck, neighbor!",'front','wave']]}];
const bgPay=()=>{if(!S.inp){S.inp=1;earn(100,'from Sam')}};
/* does this game still need its beginning? */
const bgNeed=()=>!NETM&&!STR.on&&!S.in&&(FRESH||S.ins>0)&&S.sto.n===0;
function bgSam(x,z,h){Object.assign(SB,{st:'film',x,z,h,mv:0,em:0,path:null});samHome(0);samShow()}
/* a scene begins */
function bgFilm(i){const F=BGS[i];BG.on=1;BG.sc=i;BG.w=null;BG.film={F,i:-1,t:0,d:0,sh:null,y:0};if(sheet)close();if(P.car)leaveCar(1);if(P.gun)equip(null);if(mark&&mark.sam)mark=null;P.busy=true;toastT=.01;P.v=0;P.cr=0;P.skate=false;setBoard();P.x=F.p[0];P.z=F.p[1];P.y=standY(P.x,P.z,1.5);P.vy=0;P.h=i?Math.atan2(F.s[0]-F.p[0],F.s[1]-F.p[1]):0;
 if(F.from)bgSam(F.from[0],F.from[1],0);else bgSam(F.s[0],F.s[1],P.h+PI);view={bed:{cam:new T.Vector3(),at:new T.Vector3(),k:4,cut:1},any:1,fov:44};$('app').classList.add('cupw','film');pack('sam1').catch(()=>{});goal('');layout()}
function bgCut(n,c,a,fov){const V=view&&view.bed,q=BG.film;if(!V)return;V.cam.set(...c);V.at.set(...a);view.fov=fov;V.k=9;if(q.sh!==n){V.cut=1;q.sh=n}}
/* the camera. a: to the side, y: up, f: forward from you to him */
function bgCam(q){const F=q.F,cx=(F.p[0]+F.s[0])/2,cz=(F.p[1]+F.s[1])/2,h=Math.atan2(F.s[0]-F.p[0],F.s[1]-F.p[1]),y=P.y,sd=BG.sc===0?1:-1,at=(a,u,f)=>[cx+Math.cos(h)*a*sd+Math.sin(h)*f,y+u,cz-Math.sin(h)*a*sd+Math.cos(h)*f],k=q.sk,t=q.t,n=q.i;
 if(k==='open'){/* from high above the street down behind your back */const u=sgK(q.t0,0,5.2);return bgCut('o',[mix(27,BGH-1.1,u),y+mix(27,1.95,u),mix(2,41.3,u)],[mix(6,BGH,u),y+mix(1,1.7,u),mix(50,51.5,u)],mix(50,46,u))}
 if(k==='come')return bgCut(n,[BGH+.82,y+1.74,46.1],[BGH-.3,y+1.25,39.5],44);
 if(k==='house')return bgCut(n,[BGH+.45-t*.12,y+1.6,38.2],[BGH+.1,y+1.8,52],48);
 if(k==='car')return bgCut(n,at(3.3-t*.1,1.6,-1.5),at(-1.2,.95,.9),46);
 if(k==='bank')return bgCut(n,[BGH-.1+t*.05,y+1.95,44.9],[BGH-.5,y+3,10],46);
 if(k==='front')return bgCut(n,at(-2.7,1.5,.1),at(0,1.2,0),42);
 if(k==='S')return bgCut(n,at(.78,1.6,-1.62+t*.02),at(.02,1.47,.8),36);if(k==='M')return bgCut(n,at(.78,1.6,1.62-t*.02),at(.02,1.47,-.8),36);
 return bgCut(n,at(2.75-t*.05,1.5,.1),at(0,1.22,0),42)}
function bgNext(q){q.i++;q.t=0;const l=q.F.L[q.i];if(!l)return bgCutEnd();q.sk=l[2];if(l[4])l[4]();SB.em=0;q.me=0;if(q.F.from&&q.i===1){q.go=1}
 const ped=SAMP.r.live[0],o=l[0]?ped:P,est=Math.max(1.7,.7+l[1].length*.062);q.d=(o?say(o,l[1],est,true):est)||est;q.d+=.22;if(l[0])SB.em=l[3]||0}
function bgStep(dt){const q=BG.film,F=q.F;q.t+=dt;q.t0=(q.t0||0)+dt;mark=null;msgT=Math.max(msgT,12);const s=SAMP.r.live[0];
 /* wait for Sam to be there, and for the first words the flight over the street */
 if(q.i<0){if(BG.skip){BG.skip=0;return bgCutEnd()}q.sk=F.L[0][2];if(!s&&q.t<3||q.t<(F.from?3.4:.35)){}else bgNext(q);if(!BG.film)return}else if(BG.skip){hush();BG.skip=0;return bgCutEnd()}else if(q.t>q.d){bgNext(q);if(!BG.film)return}
 /* he comes to you */
 if(q.go){const d=hyp(F.s[0]-SB.x,F.s[1]-SB.z),v=2.3*dt;if(d>v){SB.x+=(F.s[0]-SB.x)/d*v;SB.z+=(F.s[1]-SB.z)/d*v;SB.mv=d>.35?1:0;SB.h=Math.atan2(F.s[0]-SB.x,F.s[1]-SB.z)}else{SB.x=F.s[0];SB.z=F.s[1];SB.mv=0;q.go=0}}
 const to=q.sk==='bank'?PI:q.sk==='open'?0:Math.atan2(F.s[0]-F.p[0],F.s[1]-F.p[1]);P.x=F.p[0];P.z=F.p[1];P.h=turnTo(P.h,q.sk==='car'?to+.9:to,dt*5);if(!SB.mv)SB.h=turnTo(SB.h,q.sk==='bank'?PI:q.sk==='house'?.35:to+PI,dt*5);yaw=P.h;
 const h=P.hum;h.g.visible=true;h.g.position.set(P.x,P.y,P.z);h.g.rotation.y=P.h;Object.assign(SAMP.r,{x:SB.x,z:SB.z});bgCam(q)}
/* the scene is over: he walks ahead, or goes home */
function bgCutEnd(){const i=BG.sc,F=BGS[i];BG.film=null;SB.em=0;P.busy=false;view=null;$('app').classList.remove('cupw','film');SB.x=F.s[0];SB.z=F.s[1];
 if(F.to){S.ins=i+1;BG.w=F.to;BG.wi=0;BG.wt=0;SB.mv=1;yaw=Math.atan2(F.to[0][0]-P.x,F.to[0][1]-P.z);save()}
 else{BG.on=0;S.in=1;S.ins=0;bgPay();S.sam.v=Math.max(1,S.sam.v);S.sam.d=S.day;samNumber();SET.tut=99;saveSet();SB.path=samPath(null);SB.i=4;SB.t=0;SB.st='back';SB.met=1;SB.v=null;SB.mv=1;stoW=3;stoT=0;save();yaw=PI}
 layout();hud()}
/* you walk with him */
function bgWalk(dt){const q=BG.w[BG.wi],D=hyp(SB.x-P.x,SB.z-P.z),last=BG.wi>=BG.w.length;BG.wt+=dt;Object.assign(SAMP.r,{x:SB.x,z:SB.z});if(!last){const d=hyp(q[0]-SB.x,q[1]-SB.z),v=1.9*dt;if(D>8.5&&BG.wt>2){/* he waits for you */SB.mv=0;SB.h=turnTo(SB.h,Math.atan2(P.x-SB.x,P.z-SB.z),dt*5)}else if(d<v+.04)BG.wi++;else{SB.x+=(q[0]-SB.x)/d*v;SB.z+=(q[1]-SB.z)/d*v;SB.mv=1;SB.h=turnTo(SB.h,Math.atan2(q[0]-SB.x,q[1]-SB.z),dt*7)}}else{SB.mv=0;SB.h=turnTo(SB.h,Math.atan2(P.x-SB.x,P.z-SB.z),dt*5);if(D<3.4&&!P.car&&!W.n&&!P.down&&!P.bustT&&!sheet&&!P.busy&&!P.air&&!roomIn)return bgFilm(BG.sc+1)}
 if(!sheet&&!P.match&&!(mark&&!mark.sam)){if(mark){mark.x=SB.x;mark.z=SB.z}else{setMark(SB.x,SB.z,'#ffc61a');mark.sam=1}}}
/* his hands while he talks */
{const w0=samWalk;samWalk=function(p,dt){w0(p,dt);if(SB.st==='film'&&SB.em&&!SB.mv&&p.hum.talk>0&&BG.film&&BG.film.t<2.3)pose(p.hum,SB.em,dt,{})}}
/* once more, from the settings of the phone */
function bgAgain(){if(STQ||job||P.match||W.n||NETM)return toast('Not now',1.2);SET.tut=0;TUT.on=-1;saveSet();if(STR.on)return;S.in=0;S.ins=0;fadeDo(()=>{S.hour=9;P.busy=false;bgFilm(0)})}
XT.init.push(()=>Object.assign(TIPS[2],{t:()=>BG.sc?'Follow Sam to the gate':'Follow Sam',go:null,d:()=>false,end:null}));
XT.step.unshift(dt=>{if(!BG.chk){BG.chk=1;if(bgNeed()&&SAMP.r&&SB.r){if(S.ins>0){const i=clamp(S.ins,1,2);BG.on=1;BG.sc=i-1;BG.w=BGS[i-1].to;BG.wi=BG.w.length;bgSam(...BGS[i].s,PI)}else{SET.tut=0;TUT.on=-1;bgFilm(0)}}}
 if(!BG.on&&(SET.tut===2||SET.tut===3)){SET.tut=4;saveSet()}
 if(BG.film){if(P.down||P.bustT){BG.skip=0;BG.film=null;P.busy=false;view=null;$('app').classList.remove('cupw','film');BG.on=0;return}bgStep(dt)}else if(BG.on)bgWalk(dt)});
XT.btn.unshift(()=>BG.film?[['x_bgsk','Skip','y']]:null);XT.do.bgsk=()=>{if(BG.film)BG.skip=1};
/* somebody who starts in the city of a friend does not know Sam yet */
{const a=STMSG.box;Object.defineProperty(STMSG,'box',{get:()=>S.sam.no?a:'Hi, this is Vera. I found your number on the board at the market. I have a small job for you. I am in front of the Green Market.',enumerable:true})}
