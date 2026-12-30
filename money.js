/* The money of the city.
   One picture for every bill (1, 5, 10, 20, 50, 100), drawn here, and the right number of bills for every amount:
   100 bills are one stack with a paper band. The number of stacks and loose bills is always the real sum. */
const MNV=[100,50,20,10,5,1],MNW={1:'ONE DOLLAR',5:'FIVE DOLLARS',10:'TEN DOLLARS',20:'TWENTY DOLLARS',50:'FIFTY DOLLARS',100:'ONE HUNDRED DOLLARS'},
MNC={1:'#4f8a5c',5:'#3f7f8f',10:'#a8792c',20:'#6a5aa0',50:'#b0563e',100:'#8a6d1f'},MNB={b:'bold '},MNF='"Alfa Slab One",Rockwell,"Roboto Slab",Georgia,serif';
/* the right bills for a sum. A few dollars are always single dollars */
function mnSplit(n,top=100){n=Math.max(0,Math.round(n));const L=[];if(n>0&&n<=9)return[[1,n]];for(const d of MNV){if(d>top)continue;const k=Math.floor(n/d);if(k){L.push([d,k]);n-=k*d}}return L}

/* ---------- the faces in the middle: people of this city, all made up ---------- */
const MNG=['#f0fbee','#d3f0d3','#a5d9ac','#74b884','#468f5f','#256242','#123c28'];
const mnP=(g,s,f,l,w=1.6)=>{const p=new Path2D(s);if(f){g.fillStyle=f;g.fill(p)}if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke(p)}return p};
/* thin engraved lines inside a shape */
const mnHatch=(g,p,x0,y0,x1,y1,st,bow,a,c=MNG[5],w=.55)=>{g.save();g.clip(p);g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let y=y0;y<y1;y+=st){g.moveTo(x0,y);g.quadraticCurveTo((x0+x1)/2,y+bow,x1,y-bow*.3)}g.stroke();g.restore()};
const MNH={
 /* 1: the founder. Wild light hair, dark glasses, a very good suit */
 1:{hair(g,G){const p=mnP(g,'M66 84C60 66 62 50 74 40C70 38 70 33 74 31C82 34 86 30 95 25C94 29 96 30 99 29C108 22 124 23 131 31C129 32 128 34 130 35C139 39 143 50 141 58C139 57 137 57 136 59C138 68 137 77 134 85C132 80 131 73 129 68C124 66 122 62 121 58C113 65 98 67 84 63C78 66 72 73 71 80C70 83 68 85 66 84Z',G[0],G[6],2);
   g.lineCap='round';for(const s of['M74 58C82 44 96 36 114 35','M80 61C90 50 104 44 124 44','M92 63C104 58 116 52 132 50','M76 48C82 40 88 37 96 34','M106 31C116 29 124 32 129 37','M126 60C130 62 133 66 134 72','M69 74C69 66 72 60 77 56'])mnP(g,s,0,G[4],1.3);for(const s of['M84 58C92 50 100 47 108 46','M100 60C110 56 118 52 126 50','M88 44C96 39 104 37 112 38','M112 41C120 39 126 41 130 44'])mnP(g,s,0,G[2],1.1);mnHatch(g,p,60,56,142,86,2.2,-5,.4,G[4],.6)},
  eyes(g,G){for(const e of[-1,1]){const x=100+e*15.5;mnP(g,`M${x-13} 82C${x-13} 79 ${x+13} 79 ${x+13} 82C${x+13.5} 92 ${x+8} 99 ${x} 99C${x-8} 99 ${x-13.5} 92 ${x-13} 82Z`,G[6],G[6],2);g.save();g.globalAlpha=.5;mnP(g,`M${x-9} 83L${x-2} 83L${x-7} 95C${x-10} 92 ${x-10} 87 ${x-9} 83Z`,G[3]);mnP(g,`M${x+1} 83L${x+3.4} 83L${x-2} 97L${x-4} 96Z`,G[3]);g.restore()}mnP(g,'M97 84Q100 81.6 103 84',0,G[6],2.4);mnP(g,'M71 84L68 83M129 84L132 83',0,G[6],2.4);for(const e of[-1,1])mnP(g,`M${100+e*6} 75Q${100+e*16} 69.6 ${100+e*26} 75`,0,G[5],3)},
  mouth(g,G){mnP(g,'M89 114Q101 121 112 111.6',0,G[6],2);mnP(g,'M112 109Q114.6 111 113.4 113.6',0,G[5],1.4);mnP(g,'M95 120.6Q101 122.6 106 120',0,G[3],1.4)},
  suit(g,G){mnSuit(g,G,G[5],G[4],'tie')}},
 /* 5: the singer. Long waves and a big earring */
 5:{back(g,G){const p=mnP(g,'M70 50C56 62 58 86 52 104C46 122 50 142 44 156C58 170 78 160 84 150L116 150C124 162 144 168 157 155C149 140 154 122 148 104C142 86 144 62 130 48Z',G[5],G[6],2);mnHatch(g,p,44,60,158,165,3,8,.8,G[3],.9)},hair(g,G){const p=mnP(g,'M67 92C58 70 64 40 92 33C120 24 142 44 137 74C136 82 135 88 133 92C130 78 124 64 110 54C100 66 80 68 73 76C70 80 69 86 67 92Z',G[5],G[6],2);for(const s of['M110 54C104 44 92 42 78 52','M110 54C120 48 128 54 132 66','M106 50C98 38 86 42 74 58','M112 50C122 42 130 50 134 60','M104 58C94 62 82 62 74 70'])mnP(g,s,0,G[3],1.2);void p},
  eyes(g,G){mnEye(g,G,1.05,1)},mouth(g,G){mnP(g,'M88 112C94 107 98 109 100 110C102 109 106 107 112 112C108 119 104 120.6 100 120.6C96 120.6 92 119 88 112Z',G[4],G[6],1.4);mnP(g,'M88 112Q100 115 112 112',0,G[6],1.4);mnP(g,'M96 117.6Q100 118.8 104 117.6',0,G[1],1.2);for(const e of[-1,1]){g.beginPath();g.arc(100+e*34,110,6,0,7);g.strokeStyle=G[6];g.lineWidth=4;g.stroke();g.strokeStyle=G[1];g.lineWidth=2;g.stroke()}},suit(g,G){mnSuit(g,G,G[4],G[3],'neck')},soft:1},
 /* 10: the captain. Cap, white beard, forty years of sea */
 10:{hair(g,G){mnP(g,'M68 96C66 86 67 76 70 70L78 70C76 80 75 88 74 98ZM132 96C134 86 133 76 130 70L122 70C124 80 125 88 126 98Z',G[1],G[6],1.6);const p=mnP(g,'M60 52C58 34 80 24 100 24C120 24 142 34 140 52C138 58 134 60 130 61L70 61C66 60 62 58 60 52Z',G[0],G[6],2);mnHatch(g,p,58,40,142,62,2.4,4,.45,G[4],.7);mnP(g,'M69 60C80 55 120 55 131 60L131 71C120 66 80 66 69 71Z',G[6],G[6],2);mnP(g,'M66 72C80 63 120 63 134 72C126 80 116 78 100 78C84 78 74 80 66 72Z',G[5],G[6],2);mnP(g,'M74 72C86 67 112 67 126 72',0,G[3],1.2);/* anchor */mnP(g,'M100 40L100 55M95 44L105 44M92 50Q94 56 100 56Q106 56 108 50',0,G[5],2.2);g.beginPath();g.arc(100,38,2.4,0,7);g.lineWidth=1.8;g.strokeStyle=G[5];g.stroke()},
  eyes(g,G){mnEye(g,G,.8,0,1)},mouth(g,G){const p=mnP(g,'M70 96C70 126 82 146 100 150C118 146 130 126 130 96C126 104 122 107 116 106C110 101 104 102 100 105C96 102 90 101 84 106C78 107 74 104 70 96Z',G[0],G[6],2);for(const s of['M76 108C78 124 86 136 94 142','M84 110C86 124 91 134 98 144','M124 108C122 124 114 136 106 142','M116 110C114 124 109 134 102 144','M100 118L100 146','M92 118C92 128 95 136 98 140','M108 118C108 128 105 136 102 140'])mnP(g,s,0,G[3],1.2);mnP(g,'M92 113Q100 117 108 113Q100 121 92 113Z',G[5],G[6],1.2);void p},suit(g,G){mnSuit(g,G,G[6],G[5],'cap')}},
 /* 20: the teacher. She knows what you did */
 20:{hair(g,G){g.beginPath();g.arc(100,27,14,0,7);g.fillStyle=G[1];g.fill();g.strokeStyle=G[6];g.lineWidth=2;g.stroke();mnP(g,'M89 24Q100 17 111 25M88 30Q100 23 112 31M91 35Q100 30 109 36',0,G[4],1.2);const p=mnP(g,'M66 92C60 66 72 38 100 37C128 38 140 66 134 92C130 78 122 66 100 62C78 66 70 78 66 92Z',G[1],G[6],2);for(const s of['M100 38C84 46 74 62 69 80','M100 38C92 46 82 58 78 68','M100 38C116 46 126 62 131 80','M100 38C108 46 118 58 122 68','M100 38L100 61'])mnP(g,s,0,G[4],1.2);void p},
  eyes(g,G){mnEye(g,G,.85,.4);for(const e of[-1,1]){g.beginPath();g.arc(100+e*14.5,88,11.4,0,7);g.strokeStyle=G[6];g.lineWidth=2.2;g.stroke()}mnP(g,'M96.6 86Q100 83 103.4 86M74 85L68 83M126 85L132 83',0,G[6],2)},mouth(g,G){mnP(g,'M90 114C96 111 104 111 110 114C104 118 96 118 90 114Z',G[4],G[6],1.3);for(const e of[-1,1])mnP(g,`M${100+e*13} 104Q${100+e*17} 110 ${100+e*15} 117`,0,G[3],1.2)},suit(g,G){mnSuit(g,G,G[3],G[2],'pearl')},soft:1},
 /* 50: the champion. Nobody asks twice */
 50:{hair(g,G){const p=mnP(g,'M68 82C64 60 72 42 100 41C128 42 136 60 132 82C130 74 128 68 126 65C112 58 88 58 74 65C72 68 70 74 68 82Z',G[6],G[6],2);g.save();g.clip(p);g.fillStyle=G[4];for(let y=42;y<84;y+=3)for(let x=64+(y%2)*1.6;x<138;x+=3.4){g.beginPath();g.arc(x,y,.7,0,7);g.fill()}g.restore();mnP(g,'M110 50L122 46',0,G[2],1.8)},
  eyes(g,G){mnEye(g,G,.9,0,1);mnP(g,'M118 68L122 78',0,G[1],2)},mouth(g,G){const p=mnP(g,'M74 100C76 122 86 133 100 134C114 133 124 122 126 100C120 106 116 107 112 106C106 104 94 104 88 106C84 107 80 106 74 100Z',G[5]);mnHatch(g,p,70,98,130,136,1.8,3,.9,G[6],1);mnP(g,'M90 114Q100 118.6 110 114Q100 122 90 114Z',G[2],G[6],1.2)},suit(g,G){mnSuit(g,G,G[4],G[5],'robe')},skin:2},
 /* 100: the lady of the bank. She counted every one of them */
 100:{back(g,G){mnP(g,'M64 60C56 80 58 104 66 122L134 122C142 104 144 80 136 60Z',G[6],G[6],2)},hair(g,G){mnP(g,'M64 122C56 96 58 62 72 48C88 34 116 34 130 50C142 64 144 96 136 122C130 116 130 100 129 86C128 78 126 72 122 68L78 68C74 72 72 78 71 86C70 100 70 116 64 122Z',G[6],G[6],2);for(const s of['M78 66C80 56 86 48 96 44','M90 66C91 58 96 50 104 46','M104 66C106 58 110 52 116 50','M116 66C120 60 122 56 124 54','M66 112C63 96 64 76 70 62','M134 112C137 96 136 76 130 62'])mnP(g,s,0,G[4],1.3);mnP(g,'M80 48C92 38 110 38 122 48',0,G[2],2)},
  eyes(g,G){mnEye(g,G,1,1)},mouth(g,G){mnP(g,'M89 113C95 108.6 98 110 100 111C102 110 105 108.6 111 112C107 118.6 104 119.6 100 119.6C96 119.6 92 118.4 89 113Z',G[5],G[6],1.3);mnP(g,'M89 113Q101 116 111 112',0,G[6],1.3)},suit(g,G){mnSuit(g,G,G[6],G[5],'bow')},soft:1}};
function mnEye(g,G,s,lash,brow=0){for(const e of[-1,1]){const x=100+e*14.5,y=88;mnP(g,`M${x-8.4} ${y+1}C${x-4} ${y-5.6*s} ${x+4} ${y-5.6*s} ${x+8.4} ${y+1}C${x+4} ${y+5*s} ${x-4} ${y+5*s} ${x-8.4} ${y+1}Z`,G[0],G[5],1);g.save();g.beginPath();g.arc(x+.6,y,4*s,0,7);g.fillStyle=G[4];g.fill();g.beginPath();g.arc(x+.6,y,2*s,0,7);g.fillStyle=G[6];g.fill();g.beginPath();g.arc(x+2,y-1.6,1,0,7);g.fillStyle='#fff';g.fill();g.restore();mnP(g,`M${x-8.8} ${y+1}C${x-4} ${y-6*s} ${x+4} ${y-6*s} ${x+8.8} ${y+1}`,0,G[6],lash?2.4:1.8);if(lash>.6)mnP(g,`M${x+e*8.4} ${y}L${x+e*12} ${y-3.4}M${x+e*6} ${y-3}L${x+e*8.6} ${y-6.4}`,0,G[6],1.5);const b=brow?3.6:2.4;mnP(g,`M${x-e*9} ${y-(brow?8:10)}Q${x+e*2} ${y-(brow?13:15)} ${x+e*11} ${y-9}`,0,G[5],b)}}
function mnSuit(g,G,c,c2,k){
 /* shirt first, then the coat over it */
 mnP(g,'M80 146L100 166L120 146L128 200L72 200Z',G[0],G[5],1.4);
 if(k==='tie'){mnP(g,'M95 161L105 161L103.4 168L108.6 200L91.4 200L96.6 168Z',G[4],G[6],1.6);for(let i=0;i<5;i++)mnP(g,`M${94-i*.4} ${178+i*5}L${106+i*.4} ${172+i*5}`,0,G[2],1.5)}
 if(k==='bow')mnP(g,'M100 163L86 156L86 172ZM100 163L114 156L114 172Z',G[4],G[6],1.8);
 if(k==='cap')mnP(g,'M96 160L104 160L102.6 166L106 200L94 200L97.4 166Z',G[6],G[6],1.4);
 const L='M84 143C72 151 52 153 38 161C24 169 18 184 14 206L92 206C92 190 88 164 84 143Z',R='M116 143C128 151 148 153 162 161C176 169 182 184 186 206L108 206C108 190 112 164 116 143Z';
 for(const[s,e]of[[L,-1],[R,1]]){const p=mnP(g,s,c,G[6],2.2);mnHatch(g,p,14,150,186,206,3,6*e,.55,c2,.9)}
 if(k==='neck'){mnP(g,'M84 143C76 150 66 153 58 156C70 176 88 184 100 185C112 184 130 176 142 156C134 153 124 150 116 143L110 150L90 150Z',G[1],G[6],1.8);for(let i=-5;i<6;i++){g.beginPath();g.arc(100+i*5.6,166-Math.abs(i)*Math.abs(i)*.36,2.6,0,7);g.fillStyle=G[0];g.fill();g.strokeStyle=G[5];g.lineWidth=1.1;g.stroke()}return}
 if(k==='robe'){for(const e of[-1,1])mnP(g,`M${100+e*16} 143C${100+e*28} 150 ${100+e*34} 162 ${100+e*26} 206L${100+e*4} 206C${100+e*10} 190 ${100+e*18} 170 ${100+e*16} 143Z`,G[1],G[6],2);mnP(g,'M88 150C92 172 96 182 100 190C104 182 108 172 112 150Z',G[2],G[5],1.4);return}
 /* lapels with a notch */
 for(const e of[-1,1]){const X=x=>100+e*x;mnP(g,`M${X(16)} 143L${X(24)} 149L${X(33)} 166L${X(26)} 169L${X(31)} 174L${X(8)} 206L${X(6)} 206C${X(7)} 186 ${X(12)} 166 ${X(16)} 143Z`,c2,G[6],1.8);mnP(g,`M${X(19)} 149L${X(26)} 164M${X(24)} 176L${X(11)} 199`,0,G[3],.9)}
 if(k==='tie'){mnP(g,'M139 178L143 171L147 176L151 170L153 178Z',G[0],G[6],1.3);mnP(g,'M137 178L156 178',0,G[6],2)}
 if(k==='cap')for(const e of[-1,1]){mnP(g,`M${100+e*42} 157L${100+e*66} 164L${100+e*64} 172L${100+e*40} 165Z`,G[1],G[6],1.5);for(let i=0;i<2;i++){g.beginPath();g.arc(100+e*38,180+i*13,2.6,0,7);g.fillStyle=G[1];g.fill();g.strokeStyle=G[6];g.lineWidth=1;g.stroke()}}
 if(k==='pearl')for(let i=-4;i<5;i++){g.beginPath();g.arc(100+i*5,158-Math.abs(i)*Math.abs(i)*.55,2.8,0,7);g.fillStyle=G[0];g.fill();g.strokeStyle=G[5];g.lineWidth=1.2;g.stroke()}
 if(k==='bow'){g.beginPath();g.arc(140,176,4,0,7);g.fillStyle=G[1];g.fill();g.strokeStyle=G[6];g.stroke()}}
function mnMan(g,cx,cy,R,d){const G=MNG,H=MNH[d],s=R/88;g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.fillStyle='#cdf2cf';g.fill();g.clip();g.translate(cx-100*s,cy-108*s);g.scale(s,s);g.lineJoin='round';g.lineCap='round';
 /* rays of light behind the head, like on real bills */
 {const q=g.createRadialGradient(100,84,20,100,100,96);q.addColorStop(0,'#effcec');q.addColorStop(1,'#b9e6bf');g.fillStyle=q;g.fillRect(0,0,200,220);g.strokeStyle=G[2];g.lineWidth=.7;g.globalAlpha=.6;g.beginPath();for(let r=44;r<130;r+=4.2){g.moveTo(100+r,96);g.arc(100,96,r,0,7)}g.stroke();g.globalAlpha=1}
 if(H.back)H.back(g,G);const sk=H.skin?G[H.skin]:G[1],sh=H.skin?G[H.skin+1]:G[2];
 /* neck */{const p=mnP(g,'M86 118L86 146C90 156 110 156 114 146L114 118Z',sh,G[6],1.8);mnHatch(g,p,84,122,116,154,2.2,5,.6,G[4],.8)}
 H.suit(g,G);
 for(const e of[-1,1]){const X=x=>100+e*x;mnP(g,`M${X(31)} 84C${X(38)} 79 ${X(40)} 86 ${X(38)} 94C${X(37)} 101 ${X(33)} 104 ${X(30)} 102Z`,sk,G[6],1.8);mnP(g,`M${X(34)} 87C${X(37)} 87 ${X(36)} 95 ${X(33.6)} 97`,0,G[4],1.1)}
 const f=H.soft?'M69 80C68 98 74 114 84 124C92 131 108 131 116 124C126 114 132 98 131 80C132 56 120 46 100 46C80 46 68 56 69 80Z':'M69 78C68 94 71 108 76 116C82 126 92 132 100 132C108 132 118 126 124 116C129 108 132 94 131 78C132 56 120 46 100 46C80 46 68 56 69 78Z',p=mnP(g,f,sk);
 /* light comes from the left */
 g.save();g.clip(p);const q=g.createLinearGradient(74,0,134,0);q.addColorStop(0,sk);q.addColorStop(.55,sk);q.addColorStop(1,sh);g.fillStyle=q;g.fillRect(60,40,80,100);g.restore();
 {const w=new Path2D('M131 70C132 96 126 118 108 131C116 116 118 104 119 92C122 84 126 76 131 70Z');g.save();g.clip(p);g.fillStyle=sh;g.globalAlpha=.7;g.fill(w);g.restore();g.save();g.clip(p);mnHatch(g,w,104,66,134,132,2.1,4,.75,G[4],.7);const c=new Path2D('M69 92C70 108 78 122 90 130C82 118 78 106 76 94Z');mnHatch(g,c,66,90,92,132,2.4,3,.5,G[4],.6);g.restore()}
 mnP(g,f,0,G[6],2.2);
 /* nose */mnP(g,'M101 88C102 95 105 100 106.4 103C105 106.6 99 107 95.4 104.6',0,G[5],1.7);mnP(g,'M103 91C105 96 108 100 107.6 103',0,G[3],1.4);
 H.mouth(g,G);H.eyes(g,G);H.hair(g,G);g.restore();
 g.beginPath();g.arc(cx,cy,R,0,7);g.strokeStyle='#3f7d52';g.lineWidth=R*.045;g.stroke();g.beginPath();g.arc(cx,cy,R*1.055,0,7);g.strokeStyle='#8ccb97';g.lineWidth=R*.02;g.stroke()}

/* ---------- the bill itself: 1024 x 436 ---------- */
function mnFace(g,X,Y,W,d){g.save();g.translate(X,Y);const s=W/1024;g.scale(s,s);g.beginPath();g.rect(0,0,1024,436);g.clip();
 const q=g.createLinearGradient(0,0,1024,436);q.addColorStop(0,'#aee3b2');q.addColorStop(.5,'#a2dcaa');q.addColorStop(1,'#93d19f');g.fillStyle='#6fb27f';g.fillRect(0,0,1024,436);g.fillStyle='#4f9463';g.fillRect(0,0,1024,7);g.fillRect(0,429,1024,7);g.fillRect(0,0,7,436);g.fillRect(1017,0,7,436);
 g.fillStyle=q;g.fillRect(24,24,976,388);g.strokeStyle='#5fa572';g.lineWidth=3;g.strokeRect(24,24,976,388);g.strokeStyle='#c5edc8';g.lineWidth=2;g.strokeRect(31,31,962,374);
 g.save();g.beginPath();g.rect(33,33,958,370);g.clip();
 /* soft waves over the paper */
 for(let i=0;i<13;i++){const y=52+i*29;g.beginPath();for(let x=30;x<=996;x+=8){const v=y+Math.sin(x/86+i*1.9)*6+Math.sin(x/31+i*.7)*2.2;x===30?g.moveTo(x,v):g.lineTo(x,v)}g.strokeStyle=i%3?'#8ccb98':'#7dbf8b';g.lineWidth=i%3?2.2:3.2;g.stroke()}
 /* fine rosettes behind the numbers */
 g.lineWidth=1;for(const cx of[196,828]){g.strokeStyle='#8fce9b';for(let k=0;k<3;k++){g.beginPath();for(let a=0;a<=361;a+=1.5){const t=a*PI/180,r=128+16*Math.sin(t*18+k*2.1)+6*Math.sin(t*7);a?g.lineTo(cx+Math.cos(t)*r,226+Math.sin(t)*r):g.moveTo(cx+r,226)}g.stroke()}}
 g.restore();
 /* the two shields with the number */
 const t=''+d,fs=[0,172,112,80][t.length];for(const cx of[196,828]){const oct=(r,f,l,w)=>{g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4;g[i?'lineTo':'moveTo'](cx+Math.sin(a)*r,226-Math.cos(a)*r)}g.closePath();if(f){g.fillStyle=f;g.fill()}g.strokeStyle=l;g.lineWidth=w;g.stroke()};oct(112,'#dcf5dc','#468a5a',7);oct(99,0,'#9bd3a4',2.5);g.font=`${MNB.b}${fs}px ${MNF}`;g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#8fce9b';g.fillText(t,cx+5,226+fs*.37+5);g.fillStyle='#2c7447';g.fillText(t,cx,226+fs*.37)}
 g.fillStyle='#2c7447';g.font=`${MNB.b}58px ${MNF}`;g.textAlign='right';g.fillText(t,962,92);
 mnMan(g,512,196,134,d);
 g.textAlign='center';g.font=`${MNB.b}40px ${MNF}`;g.fillStyle='#2f7549';const w=g.measureText(MNW[d]).width;g.save();g.translate(512,385);g.scale(Math.min(1,440/w),1);g.fillText(MNW[d],0,0);g.restore();
 /* serial number and a seal */
 g.font='22px "Courier New",monospace';g.fillStyle='#4b8d60';g.textAlign='left';g.fillText('MC '+(4711008+d*3719),52,66);g.beginPath();g.arc(338,316,24,0,7);g.strokeStyle='#5da06f';g.lineWidth=3;g.stroke();g.beginPath();for(let i=0;i<=10;i++){const a=i*PI/5,r=i%2?7:16;g[i?'lineTo':'moveTo'](338+Math.sin(a)*r,316-Math.cos(a)*r)}g.fillStyle='#5da06f';g.fill();
 g.beginPath();g.arc(686,316,24,0,7);g.fillStyle=MNC[d];g.globalAlpha=.75;g.fill();g.globalAlpha=1;g.fillStyle='#e8f8e6';g.font=`20px ${MNF}`;g.textAlign='center';g.fillText('MC',686,323);
 g.restore()}

/* ---------- one picture with all of it, for the world ---------- */
/* 1024 x 1024: six faces in three rows (0..654), the paper edge at 660, the bands at 720 */
const MNS={},mnUV=(x,y,w,h)=>[x/1024,1-(y+h)/1024,(x+w)/1024,1-y/1024],mnTile=d=>{const i=[1,5,10,20,50,100].indexOf(d);return mnUV((i%2)*512+1,Math.floor(i/2)*218+1,510,216)},mnBandUV=d=>mnUV([1,5,10,20,50,100].indexOf(d)*160+2,722,156,200),MNEDGE=mnUV(4,662,1000,40);
function mnPaint(g){g.fillStyle='#a2dcaa';g.fillRect(0,0,1024,1024);[1,5,10,20,50,100].forEach((d,i)=>{mnFace(g,(i%2)*512,Math.floor(i/2)*218,512,d);const x=i*160;g.fillStyle='#f4eed9';g.fillRect(x,720,160,204);g.fillStyle=MNC[d];g.fillRect(x+8,720,14,204);g.fillRect(x+138,720,14,204);g.save();g.translate(x+80,822);g.rotate(-PI/2);g.font=`${d>99?46:54}px ${MNF}`;g.textAlign='center';g.textBaseline='middle';g.fillText('$'+d*100,0,3);g.restore()});
 for(let y=0;y<44;y++){g.fillStyle=['#cfe6cd','#7db389','#e6f1df','#96c69c','#b7d9b7','#6da67b'][(y*7+(y>>2))%6];g.fillRect(0,660+y,1024,1)}}
const MNM=(()=>{const t=ctex(1024,1024,g=>mnPaint(g));t.anisotropy=8;return new T.MeshPhongMaterial({map:t,color:0xa9bba9,shininess:10,specular:0x0c0c0c,side:T.DoubleSide})})();
/* the number font comes over the net: draw it again as soon as it is there */
const MNPIC={};if(document.fonts&&document.fonts.load)document.fonts.load('40px "Alfa Slab One"','0125$ONEDLARS').then(L=>{if(!L.length)return;MNB.b='';const c=MNM.map.image;mnPaint(c.getContext('2d'));MNM.map.needsUpdate=true;for(const k in MNPIC)delete MNPIC[k]}).catch(()=>{});

/* geometry with places on that picture */
class MnG{constructor(){this.P=[];this.N=[];this.U=[]}
 /* a box: bill on top and below, paper edges round it */
 box(x,y,z,w,h,l,ry,top,side,o={}){const c=Math.cos(ry),s=Math.sin(ry),V=(a,b,e)=>[x+a*c+e*s,y+b,z-a*s+e*c],w2=w/2,l2=l/2,q=(A,n,uv)=>{const nx=n[0]*c+n[2]*s,nz=-n[0]*s+n[2]*c;for(const[i,u,v]of[[0,0,0],[1,1,0],[2,1,1],[0,0,0],[2,1,1],[3,0,1]]){this.P.push(...A[i]);this.N.push(nx,n[1],nz);this.U.push(u?uv[2]:uv[0],v?uv[3]:uv[1])}};
  q([V(-w2,h,l2),V(w2,h,l2),V(w2,h,-l2),V(-w2,h,-l2)],[0,1,0],top);if(!o.nb)q([V(-w2,0,-l2),V(w2,0,-l2),V(w2,0,l2),V(-w2,0,l2)],[0,-1,0],top);if(h>.0011){q([V(-w2,0,l2),V(w2,0,l2),V(w2,h,l2),V(-w2,h,l2)],[0,0,1],side);q([V(w2,0,-l2),V(-w2,0,-l2),V(-w2,h,-l2),V(w2,h,-l2)],[0,0,-1],side);q([V(w2,0,l2),V(w2,0,-l2),V(w2,h,-l2),V(w2,h,l2)],[1,0,0],side);q([V(-w2,0,-l2),V(-w2,0,l2),V(-w2,h,l2),V(-w2,h,-l2)],[-1,0,0],side)}return this}
 /* one loose bill with a soft bend */
 bill(x,y,z,k,ry,d,b=.006){const u=mnTile(d),c=Math.cos(ry),s=Math.sin(ry),w=.156*k,l=.0664*k,n=4;for(let i=0;i<n;i++){const f=j=>{const t=j/n,a=(t-.5)*w,h=b*k*Math.sin(t*PI*1.5+ry*3);return[a,h,u[0]+(u[2]-u[0])*t]},A=f(i),B=f(i+1),V=(p,e,v)=>{this.P.push(x+p[0]*c+e*s,y+p[1],z-p[0]*s+e*c);const nx=-(B[1]-A[1])/(B[0]-A[0]);this.N.push(nx*c*.9,1,-nx*s*.9);this.U.push(p[2],v)};V(A,l/2,u[1]);V(B,l/2,u[1]);V(B,-l/2,u[3]);V(A,l/2,u[1]);V(B,-l/2,u[3]);V(A,-l/2,u[3])}return this}
 /* n bills with a paper band. One hundred of them are 1.4 cm high */
 stack(x,y,z,k,ry,d,n=100){const h=Math.max(.0035,n*.00014)*k;this.box(x,y,z,.156*k,h,.0664*k,ry,mnTile(d),MNEDGE);const b=mnBandUV(d),e=.0009*k;this.box(x,y-e,z,.034*k,h+2*e,.0664*k+2*e,ry,b,[b[0],b[1],b[0]+(b[2]-b[0]),b[1]+.02]);return this}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.N,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.U,2));g.normalizeNormals();return g}}
/* one stack of 100 bills of one kind */
const mnStack=d=>MNS[d]||(MNS[d]=new MnG().stack(0,0,0,1,0,d).geo());
/* loose bills lying over each other: exactly this sum */
function mnLoose(m,v,k=1,o={}){const L=[];for(const[d,n]of(o.l||mnSplit(v,o.top||100)))for(let i=0;i<n;i++)L.push(d);const N=L.length;L.forEach((d,i)=>{const a=N>1?i/(N-1)-.5:0,j=((i*37)%11-5)/11;m.bill((o.x||0)+(a*.1+j*.012)*k*(o.sp||1),(o.y||0)+(.003+i*.0016)*k,(o.z||0)+(-Math.abs(a)*.03+j*.01)*k*(o.sp||1),k,-a*(o.fan??1.1)+j*.14+(o.ry||0),d)});return m}
/* a sum on the ground: big sums are stacks of 100 bills with the rest on top */
const MNDG={};function mnDrop(v){v=Math.max(1,Math.round(v));if(MNDG[v])return MNDG[v];const m=new MnG(),k=1.75;let r=v,i=0;for(const d of[100,20,10,1])while(r>=d*100&&i<48){r-=d*100;const c=i%4,y=Math.floor(i/4);m.stack((c%2-.5)*.17*k,y*.0145*k,(c>>1?.5:-.5)*.076*k,k,((i*7)%5-2)*.03,d);i++}const y=(i?Math.ceil(i/4)*.0145:0)*k;if(r>0){const L=v<=12?[[1,v]]:mnSplit(r);mnLoose(m,r,k,{l:L,y})}const G=m.geo();/* a little up, so you see the faces */G.translate(0,.02,0);G.rotateX(.55);return MNDG[v]=G}

/* ---------- on the screen ---------- */
/* the picture of one bill */
const mnPic=d=>MNPIC[d]||(MNPIC[d]=(()=>{const c=document.createElement('canvas');c.width=512;c.height=218;mnFace(c.getContext('2d'),0,0,512,d);return c.toDataURL('image/webp',.9)})());
/* which bills are this sum */
const mnRow=v=>v>=1?`<div class="bil-r">${mnSplit(v).map(([d,n])=>`<span><i style="background-image:url(${mnPic(d)})"></i><b>${n.toLocaleString('en-US')} ×</b></span>`).join('')}</div>`:'';
