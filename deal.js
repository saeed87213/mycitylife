/* Buying a house: you talk to the seller, ask for a lower price or a car, and then you both sign the paper. */
Object.assign(ESTV,{u5:ln_(["h|Come in, come in! Smell that? I baked bread so the house feels like home.","c|There's a swing in the garden. It holds adults. I tested it.","t|The neighbors are quiet. The kids of the neighbors are not."]),
 u6:ln_(["c|Straight lines. No curves. The house is very serious, but the pool is fun.","h|The bar is part of the deal. The drinks are not. I drank them.","t|Everything opens with a button. Except the windows. They're just windows."]),
 u7:ln_(["h|Marble, gold, a library. You can even read the books. Nobody ever has.","c|A king wanted this house. He was too short for the doors.","w|There may be a ghost. It's a polite one."]),
 u8:ln_(["h|Three floors on top of the city. Your neighbors are clouds.","c|Thirty cars. With their own elevator. Yes, the cars have an elevator.","w|There's a pool on the balcony. When you swim, birds get jealous."])});
const NEG={low:ln_(["h|Okay, okay. A little less. But only because I like you.","c|Fine. I can go down a bit. My boss will kill me."]),no:ln_(["b|No, no, no. Look at this house. Look at it!","t|That's funny. No."]),up:ln_(["b|You know what? Now it costs more. Keep talking."]),last:ln_(["b|This is the last price. I'm not giving you my shoes, too."]),car:ln_(["h|You want a car with it? Fine. There's one in the garage, and it's yours."]),nocar:ln_(["t|A car? For this price? I can give you a nice pen."]),havecar:ln_(["t|You already have a car from me. Do you want my bed, too?"]),poor:ln_(["c|Come back when you have the money. The house waits. I don't."]),sign:ln_(["h|Good choice! Here's the paper. I sign here, and you sign here."]),done:ln_(["h|Congratulations! Here's your key. Don't lose it on the first day."]),bye:ln_(["c|Take your time. But not too much."])},
 NEGQ={low:ln_(["c|That's too much. Can you go lower?","t|Come on. A little more?","b|My uncle sells houses for half of that."]),car:ln_(["c|Give me a special price. With a car."]),buy:ln_(["h|Okay, I'll take it."]),more:ln_(["c|Tell me about the house."]),bye:ln_(["c|I have to think about it."])};
/* the car that can come with a house: a small house gets a small car */
const GIFT={family:['Sunday Drive','Hot Potato'],beach:['Hot Potato','Mister Cone'],villa:['Big Betty','Sun Chaser'],palm:['Sun Chaser','Big Betty'],lodge:['Big Betty','King of the Hill'],mansion:['Silent Storm','King of the Hill'],hill:['Thunder Nine','King of the Hill'],sky10:['Comet One','Thunder Nine'],marisol:['Thunder Nine','Comet One']},kNo=n=>Math.max(0,CARS.findIndex(c=>c.n===n));
const dealOf=e=>{const D=S.deal||(S.deal={});let d=D[e.id];if(!d||S.day-d.day>=2)d=D[e.id]={p:e.p,n:0,car:-1,day:S.day,lim:+(1-rnd(.07,.15)).toFixed(3),no:0};return d};
function dealTalk(e){const d=dealOf(e),lines=ESTV[e.who]||[],head=()=>e.n+', '+money(d.p)+(d.car>=0?' and a '+CARS[d.car].n:''),re=()=>{if(CALL){CALL.c.n=head();callDraw()}},c0={n:head(),hi:lines[(e.li=((e.li??-1)+1)%lines.length)],L:[]};
 const step=v=>Math.round(v/100)*100,lo=()=>e.p*d.lim;
 const low={q:NEGQ.low[0],id:'x',go(){d.n++;low.q=NEGQ.low[d.n%3];if(d.p<=lo()*1.004||d.no>=4)return{t:NEG.last[0]};const r=Math.random();
   if(d.n>2&&r<.22&&d.p<e.p*1.05){d.p=step(Math.min(e.p*1.08,d.p*rnd(1.02,1.05)));d.no++;save();return{t:NEG.up[0],f(){sfx.no();re()}}}
   if(r<.62-(d.n>3?.15:0)){d.p=step(Math.max(lo(),d.p-e.p*rnd(.025,.055)));save();return{t:pick(NEG.low),f(){sfx.good();re()}}}
   d.no++;return{t:pick(NEG.no)}}};
 const car={q:NEGQ.car[0],id:'x',go(){if(d.car>=0)return{t:NEG.havecar[0]};d.cn=(d.cn||0)+1;const L=GIFT[e.id]||GIFT.family;if(d.cn===1&&Math.random()<.4||d.cn>3)return{t:NEG.nocar[0]};if(d.cn>1&&Math.random()<.35)return{t:NEG.nocar[0]};d.car=kNo(L[Math.random()<.6?0:1]);if(d.p<e.p*.95)d.p=step(e.p*.95);save();return{t:NEG.car[0],f(){sfx.good();re()}}}};
 const buy={q:NEGQ.buy[0],id:'x',go(){if(S.cash<d.p)return{t:NEG.poor[0]};return{t:NEG.sign[0],end:1,f(){signGo(e,d)}}}};
 c0.L=[low,car,buy,{q:NEGQ.more[0],go(){e.li=(e.li+1)%lines.length;return{t:lines[e.li]}}},{q:NEGQ.bye[0],a:NEG.bye[0],end:1}];return c0}
{const co=chatOf;chatOf=function(p){const e=p.npc&&ESTS.find(e=>e.ag&&e.ag.npc[0]===p.npc&&!estOwn(e));return e?dealTalk(e):co(p)}}
/* the button next to the sign */
function dealGo(e){const p=e.ag&&e.ag.live[0];p?talkGo(p):estSheet(e)}
function estBuy(e,price,car){S.cash-=price;S.est=[...(S.est||[]),e.id];if(car>=0){S.gar.push({k:car,own:1,at:e.id});if(S.car<0)S.car=S.gar.length-1}delete S.deal[e.id];save();hud();estMark(e);estFill(e);S.news=[{t:`Somebody bought the ${e.n} for ${money(price)}`,d:S.day,h:S.hour,id:'safe',up:1},...(S.news||[])].slice(0,9)}

/* ---------- the paper ---------- */
let SGN=null;
const SGNT=(()=>{const c=document.createElement('canvas');c.width=300;c.height=420;return c})();
function signDraw(q){const g=SGNT.getContext('2d'),W=300,H=420,e=q.e,Tx=(s,x,y,z,c='#1d2126',w=700,a='left')=>{g.fillStyle=c;g.font=`${w} ${z}px Rubik,sans-serif`;g.textAlign=a;g.fillText(s,x,y)};g.fillStyle='#fbf8ee';g.fillRect(0,0,W,H);g.strokeStyle='#c9a65a';g.lineWidth=3;g.strokeRect(10,10,W-20,H-20);Tx('HOUSE PAPER',W/2,50,25,'#1d2126',900,'center');Tx('City Homes',W/2,72,13,'#8a7a55',700,'center');g.fillStyle='#c9a65a';g.fillRect(40,84,W-80,2);Tx(e.n,30,118,21,'#1d2126',900);Tx('Price',30,146,13,'#77705e');Tx(money(q.p),W-30,146,17,'#1d2126',900,'right');Tx('Garage',30,170,13,'#77705e');Tx(e.slots+' cars',W-30,170,15,'#1d2126',700,'right');if(q.car>=0){Tx('With the car',30,194,13,'#77705e');Tx(CARS[q.car].n,W-30,194,15,'#1d2126',700,'right')}
 g.fillStyle='#d9d3c0';for(let i=0;i<4;i++)g.fillRect(30,214+i*13,[240,228,236,150][i],5);
 const sg=(y,n,u,k)=>{Tx('X',30,y+4,17,'#c0272d',900);g.fillStyle='#8a8576';g.fillRect(50,y+8,W-80,2);Tx(n,50,y+26,12,'#77705e');if(u<=0)return;g.strokeStyle='#1f3f9a';g.lineWidth=3;g.lineCap='round';g.beginPath();for(let i=0;i<=60*u;i++){const p=sigP(i/60,k);g[i?'lineTo':'moveTo'](60+p[0]*170,y-6-p[1]*22)}g.stroke()};sg(300,'Seller',q.a,1);sg(364,'New owner',q.b,2);q.tx.needsUpdate=true}
const sigP=(u,k)=>k===1?[u+.05*Math.sin(u*31),.55*Math.sin(u*26)*(1-u*.55)+.25*Math.sin(u*9)]:[u*.92+.07*Math.sin(u*37+1),.6*Math.cos(u*22)*(1-u*.4)-.2*Math.cos(u*47)];
/* everything that happens at the table is in sign.js */
