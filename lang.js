/* Fifteen languages. The game is written in English; what you read is swapped while it is put on the screen.
   lang/xx.json holds the words: a key can have # (a number) and {} (a name or something else), the answer has {0} {1} in the right order. Names, brands and voices stay English. */
const LANGS=[['en','English'],['zh','中文'],['hi','हिन्दी'],['es','Español'],['ar','العربية'],['fr','Français'],['bn','বাংলা'],['pt','Português'],['ru','Русский'],['id','Indonesia'],['ur','اردو'],['de','Deutsch'],['ja','日本語'],['tr','Türkçe'],['ko','한국어']];
const LG={k:'en',m:null,t:[],c:new Map(),src:new WeakMap(),out:new WeakMap(),ob:null,n:0},LNO='[translate="no"],[data-go="name"],[data-go="clan"],.st-i,.st-q,#sub,.sb-try,svg';
const lgFill=(r,a)=>r.replace(/\{(\d)\}/g,(_,i)=>a[+i]??'');
/* one piece of text. Gives back nothing when it does not know it */
function lgFind(s,d=0){const M=LG.m;let r=M[s];if(r!==undefined)return r;const n=[];if(/\d/.test(s)){const p=s.replace(/\d[\d,.]*\d|\d/g,x=>(n.push(x),'#'));r=M[p];if(r!==undefined)return lgFill(r,n)}
 for(const t of LG.t){if(s.length<t.n||!s.includes(t.w))continue;const m=t.re.exec(s);if(m)return lgFill(t.r,m.slice(1).map(x=>d<2?lgFind(x,d+1)??x:x))}
 /* a list of things: every part on its own */if(d<2){const q=s.split(/(, | · |: |\. (?=[A-Z])|\+)/);if(q.length>1&&q.length<14){let hit=0;const o=q.map((x,i)=>{if(i%2||!/[A-Za-z]{2}/.test(x))return x;const y=lgFind(x,d+1);if(y!==undefined)hit=1;return y??x});if(hit)return o.join('')}}}
/* text for the screen. Unknown words stay as they are */
function TRL(s){if(!LG.m||!s||!/[A-Za-z]{2}/.test(s))return s;let r=LG.c.get(s);if(r!==undefined)return r;const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),q=m[2].replace(/\s+/g,' ');r=lgFind(q);r=r===undefined?s:m[1]+r+m[3];if(LG.c.size>4000)LG.c.clear();LG.c.set(s,r);return r}
function lgNode(t){const d=t.data;if(LG.out.get(t)===d||!/[A-Za-z]{2}/.test(d))return;const p=t.parentElement;if(!p||p.closest(LNO))return;const r=TRL(d);LG.src.set(t,d);LG.out.set(t,r);if(r!==d)t.data=r}
function lgTree(e){if(e.nodeType===3)return lgNode(e);if(e.nodeType!==1||e.tagName==='CANVAS')return;const w=document.createTreeWalker(e,4);let t;while(t=w.nextNode())lgNode(t)}
function lgSwap(M){const a=$('app');if(LG.ob)LG.ob.disconnect();/* back to English first */{const w=document.createTreeWalker(a,4);let t;while(t=w.nextNode())if(LG.src.has(t)){if(LG.out.get(t)===t.data)t.data=LG.src.get(t);LG.src.delete(t);LG.out.delete(t)}}
 LG.m=M;LG.c.clear();LG.t=[];document.documentElement.lang=LG.k;a.classList.toggle('lgx',!!M);a.classList.toggle('rtl',LG.k==='ar'||LG.k==='ur');if(!M)return;
 for(const k in M)if(k.includes('{}')){const P=k.split(/(\{\}|#)/),L=P.filter((_,i)=>!(i%2)).sort((x,y)=>y.length-x.length);LG.t.push({re:new RegExp('^'+P.map((x,i)=>i%2?x==='#'?'(\\d[\\d,.]*)':'(.+?)':x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')+'$'),r:M[k],w:L[0],n:k.length-2*(P.length-1)/2,l:P.filter((_,i)=>!(i%2)).join('').length})}
 LG.t.sort((x,y)=>y.l-x.l);
 LG.ob=LG.ob||new MutationObserver(L=>{for(const m of L)if(m.type==='characterData')lgNode(m.target);else for(const n of m.addedNodes)lgTree(n)});LG.ob.observe(a,{childList:true,characterData:true,subtree:true});lgTree(a)}
async function langSet(k,cb){if(!LANGS.some(l=>l[0]===k))k='en';const n=++LG.n,done=()=>{SET.lang=k;saveSet();LG.k=k;return 1};if(k==='en'){done();lgSwap(null);cb&&cb();return}
 LG.k=k;try{const r=await fetch('lang/'+k+'.json');if(!r.ok)throw 0;const M=await r.json();if(n!==LG.n)return;done();lgSwap(M);if(STG.on)drawStart()}catch(e){if(n===LG.n){LG.k='en';lgSwap(null);if(STG.on)drawStart()}}cb&&cb()}
/* choose it on the first screen */
PGS.lang=()=>`<h2>Language</h2><div class="st-lg" translate="no">${LANGS.map(l=>`<button data-go="lg_${l[0]}" class="${LG.k===l[0]?'on':''}" dir="auto">${l[1]}</button>`).join('')}</div>${back('home')}`;
STG_GO.lang=()=>goPage('lang');for(const l of LANGS)STG_GO['lg_'+l[0]]=()=>langSet(l[0],()=>goPage('home'));
PGS.home=()=>`<h1 translate="no">My City Life</h1><div class="st-m"><button class="big" data-go="mode">Play</button><button class="lgb" data-go="lang"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19zM2.500 12h19M12 2.500c3 2.800 4 6 4 9.500s-1 6.700-4 9.500c-3-2.800-4-6-4-9.500s1-6.700 4-9.500z" fill="none" stroke="currentColor" stroke-width="1.800"/></svg><b translate="no">${LANGS.find(l=>l[0]===LG.k)[1]}</b></button></div>`;
if(SET.lang&&SET.lang!=='en')langSet(SET.lang);
