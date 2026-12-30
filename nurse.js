/* The work of a nurse, with both hands. You take a thing from the steel table, you help, you put it back.
   The patient helps too: he holds out his hand, takes the pill, drinks the water, looks away from the needle */
const NUT={clean:2.3,band:3.2,pill:4.6,ice:2.5,temp:2.2,needle:3.5},NUP={clean:[-.2,-.13],band:[0,-.13],pill:[.2,-.13],ice:[-.17,.1],temp:[.04,.1],needle:[.2,.1]},NUTR=[.98,.62];
const _n1=new T.Vector3(),_n2=new T.Vector3(),_n3=new T.Vector3(),_n4=new T.Vector3(),_nq=new T.Quaternion();
/* a point next to the patient: x to his left, z in front of him */
const nuAt=(p,x,y,z,v=new T.Vector3())=>{const c=Math.cos(p.h),s=Math.sin(p.h);return v.set(p.x+c*x+s*z,p.y+y,p.z-s*x+c*z)};
const NUG={};function nuGeo(k){if(NUG[k])return NUG[k];const m=new Merge(),w='#f7f8f6';
 if(k==='clean'){m.add(SOFT,w,0,0,0,.07,.022,.07);m.add(SOFT,'#e6ecec',0,.012,0,.06,.016,.058)}
 if(k==='band'){m.add(CYL,'#f4efdf',0,0,0,.034,.05,.034,0,0,PI/2);m.add(CYL,'#e2dac3',0,0,0,.024,.0515,.024,0,0,PI/2);m.add(CYL,'#c9bfa3',0,0,0,.009,.053,.009,0,0,PI/2)}
 if(k==='pill'){m.add(CYL,w,0,0,0,.021,.034,.021);m.add(CYL,'#dfe7ea',0,.0165,0,.0185,.002,.0185);m.add(SOFT,'#e5342b',.004,.021,0,.017,.009,.009);m.add(SOFT,w,-.007,.021,.006,.012,.008,.008)}
 if(k==='ice'){m.add(SOFT,'#6fbfe8',0,0,0,.15,.045,.11);for(const[x,z]of[[-.035,.02],[.03,.025],[.0,-.025],[.045,-.02],[-.05,-.02]])m.add(SOFT,'#c5eafa',x,.014,z,.045,.03,.04);m.add(CYL,'#2f6fb3',0,0,-.062,.018,.02,.018,PI/2)}
 if(k==='temp'){m.add(SOFT,w,0,0,.0,.042,.052,.13);m.add(CYL,'#30363b',0,0,.068,.017,.014,.017,PI/2);m.add(BOX,w,0,-.06,-.02,.03,.09,.036,.22);m.add(BOX,'#2f9c93',0,-.032,.004,.012,.024,.012);m.add(BOX,'#30363b',0,.008,-.066,.034,.03,.004)}
 if(k==='needle'){m.add(CYL,'#e8f4fa',0,0,0,.0135,.105,.0135,PI/2);m.add(CYL,'#4fc0ee',0,0,.008,.0112,.075,.0112,PI/2);for(let i=0;i<5;i++)m.add(BOX,'#30363b',0,.0135,-.03+i*.016,.011,.001,.0016);m.add(CYL,'#e8f4fa',0,0,.058,.006,.016,.006,PI/2);m.add(CYL,'#aab4ba',0,0,.088,.0016,.05,.0016,PI/2);m.add(BOX,w,0,0,-.053,.044,.014,.004)}
 if(k==='plunger'){m.add(CYL,w,0,0,-.036,.0055,.075,.0055,PI/2);m.add(CYL,w,0,0,-.074,.0155,.005,.0155,PI/2)}
 if(k==='water'){m.add(CYL,'#bfe3f2',0,-.012,0,.027,.055,.027)}
 if(k==='strip')m.add(BOX,'#f4efdf',0,0,.5,.046,.003,1);
 if(k==='plast'){m.add(SOFT,'#e2b48c',0,0,0,.05,.008,.022);m.add(SOFT,'#efd0b0',0,.003,0,.018,.006,.018)}
 if(k==='cut'){m.add(SOFT,'#c98078',0,0,0,.026,.006,.066);m.add(SOFT,'#a3161a',0,.002,0,.007,.006,.052,0,.12);m.add(SOFT,'#c41e22',.006,.002,.02,.008,.006,.012)}
 if(k==='burn'){m.add(SOFT,'#d4685c',0,0,0,.044,.006,.07);m.add(SOFT,'#e38a7c',.004,.002,.008,.026,.006,.036)}
 if(k==='bruise'){m.add(SOFT,'#8a5a78',0,0,0,.07,.006,.08);m.add(SOFT,'#a8424a',.008,.002,.004,.03,.006,.028)}
 return NUG[k]=m.geo()}
const nuMesh=k=>new T.Mesh(nuGeo(k),k==='water'?new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.75,shininess:80}):VCS);
/* the steel table on wheels, one at each bed */
const NUTAB=[];XT.init.push(()=>{const r=dHosp();if(!r)return;const m=new Merge(),st='#c3ccd1';for(const y of[.84,.36]){m.add(BOX,st,0,y,0,.62,.02,.46);for(const e of[-1,1]){m.add(BOX,'#dde4e7',0,y+.02,e*.23,.62,.035,.012);m.add(BOX,'#dde4e7',e*.31,y+.02,0,.012,.035,.46)}}for(const a of[-.29,.29])for(const b of[-.21,.21]){m.add(CYL,'#9aa5a9',a,.46,b,.011,.8,.011);m.add(CYL,'#30363b',a,.04,b,.036,.02,.036,0,0,PI/2)}m.add(BOX,'#7fb5b0',0,.853,0,.56,.006,.4);for(const[x,c]of[[-.2,'#2f6fb3'],[-.08,'#e8ecec'],[.05,'#e0632a'],[.19,'#2b9348']]){m.add(CYL,c,x,.44,.02,.036,.13,.036);m.add(CYL,'#fff',x,.52,.02,.02,.03,.02)}
 for(const B of BEDS){const g=m.mesh(VC,true);g.userData.keep=1;const p={x:r.X(B.x),y:r.yb+.188,z:r.Z(B.z),h:r.R(0)},v=nuAt(p,NUTR[0],0,NUTR[1]);g.position.set(v.x,r.yb+.188,v.z);g.rotation.y=p.h;scene.add(g);INSIDE.push({m:g,x:r.x,z:r.z,far:30});g.tl={};for(const k in NUP){const o=nuMesh(k);o.position.set(NUP[k][0],.878+(k==='temp'?-.005:0),NUP[k][1]);if(k==='temp')o.rotation.z=PI/2;g.add(o);g.tl[k]=o}NUTAB.push(g);solid(v.x,v.z,.62,.46,r.yb+1.05,r.tag,r.yb?r.yb-.25:undefined)}});
/* the thing that hurts, on the skin */
function nuWound(q){const a=q.s.at,h=q.p.hum,k=q.s.w==='de'?'burn':a==='hand'?'cut':0;if(k){const o=nuMesh(k);h.arm[0].f.add(o);q.wm=o;q.wk=k;o.visible=false}}
/* the mesh lies on the upper side of the arm */
function nuSkin(f,o,y,r){_nq.setFromRotationMatrix(_nm.extractRotation(f.matrixWorld)).invert();_n4.set(0,1,0).applyQuaternion(_nq);_n4.y=0;if(_n4.lengthSq()<1e-4)_n4.set(0,0,1);_n4.normalize();o.position.set(_n4.x*r,y,_n4.z*r);_nq.setFromUnitVectors(_n3.set(0,1,0),_n4);o.quaternion.copy(_nq).multiply(_nq2.setFromAxisAngle(_n3.set(0,0,1),0));/* long side along the arm */const m=_nm.makeBasis(_n1.set(_n4.z,0,-_n4.x),_n4,_n2.set(0,1,0));if(m.determinant()<0)m.makeBasis(_n1.negate(),_n4,_n2);o.quaternion.setFromRotationMatrix(m)}
const _nm=new T.Matrix4(),_nq2=new T.Quaternion();
/* the bandage grows, ring by ring */
function nuRing(q,i){const h=q.p.hum,a=q.s.at,m=new Merge(),w=i%2?'#f7f4ea':'#ebe5d4';if(a==='hand'){m.add(CYL,w,0,-.205-i*.024,0,.042-.0022*i,.030,.037-.002*i);h.arm[0].f.add(m.mesh(VC))}else if(a==='knee'){m.add(CYL,w,0,-.33-i*.034,.0,.083-.001*i,.038,.086-.001*i);h.leg[0].a.add(m.mesh(VC))}}
function putBand(q){for(let i=q.rg||0;i<4;i++)nuRing(q,i);q.rg=4;if(q.wm)q.wm.visible=false}
/* ---------- begin and end ---------- */
function nuStart(q,k,ok){const d=DUTY,r=dHosp(),b=BEDS[q.b]?q.b:0;d.act={q,k,ok,t:0,x0:P.x,z0:P.z,tab:NUTAB[b],T:1.15+(ok?NUT[k]:1.3)+.75,m:nuMesh(k),sh:-1};const a=d.act;P.v=0;P.busy=true;P.cr=0;if(P.gun)equip(null);a.m.visible=false;scene.add(a.m);a.ex=[];const add=k=>{const o=nuMesh(k);o.visible=false;scene.add(o);a.ex.push(o);return o};if(k==='band')a.st=add('strip');if(k==='needle')a.pl=add('plunger');if(k==='pill')a.wa=add('water');if(k==='needle')a.co=add('clean');P.hk='cash';handSoon2('cash');redress();mark=null;view={bed:{cam:new T.Vector3(),at:new T.Vector3(),k:3.2,cut:1},any:1,fov:42};$('app').classList.add('cupw','film');layout();for(const p of peds)if(p!==q.p&&!p.duty&&p.st!=='fixed'&&dist(p,q.p)<2.2)p.hum.g.visible=false}
function nuStop(){const d=DUTY,a=d&&d.act;if(!a)return;for(const o of[a.m,...a.ex])scene.remove(o);if(a.tab)for(const k in a.tab.tl)a.tab.tl[k].visible=true;d.act=null;P.busy=false;P.hum.nog=0;delete P.hk;redress();view=null;$('app').classList.remove('cupw','film');layout()}
{const e0=endJob;endJob=function(...a){if(DUTY&&DUTY.act)nuStop();return e0(...a)}}
function nuStep(a,dt){const d=DUTY,q=a.q,p=q.p;a.t+=dt;P.v=0;const w=sgK(a.t,0,.55),v=nuAt(p,.36,0,.92,_n1);P.x=mix(a.x0,v.x,w);P.z=mix(a.z0,v.z,w);const mv=w<1?hyp(v.x-a.x0,v.z-a.z0)/.55:0;P.hum.nog=1;P.h=turnTo(P.h,Math.atan2(p.x-P.x,p.z-P.z)-(1-sgK(a.t,.5,1))*.5,dt*8);a.mv=mv;
 const B=1.15,u=a.t-B,snd=(t,n,vl=.6,r=1)=>{if(u>t&&!a['s'+t]){a['s'+t]=1;play(n,vl,r)}};
 if(a.ok){if(a.k==='clean'){snd(.2,'cloth',.5,1.2);snd(1.0,'cloth',.5,1.3);snd(1.7,'cloth',.5,1.15);if(q.wm&&u>.4)q.wm.scale.setScalar(Math.max(.72,1-(u-.4)*.16))}
  if(a.k==='band'){snd(.3,'cloth');snd(1.2,'cloth',.6,1.1);snd(2.1,'cloth',.6,.95);snd(2.85,'ratchet',.4,1.4);const n=clamp(Math.floor((u-.25)/.68),0,4);while((q.rg||0)<n){nuRing(q,q.rg||0);q.rg=(q.rg||0)+1}if(q.rg>=2&&q.wm)q.wm.visible=false}
  if(a.k==='ice')snd(.1,'cloth',.5,.8);if(a.k==='temp'&&u>.95&&!a.bp){a.bp=1;play('tap',.7,1.8);toast('38.9 degrees',1.8)}
  if(a.k==='pill'){snd(1.45,'gulp',.5,1.2);snd(2.7,'gulp');snd(3.2,'gulp',.6,1.1);if(u>3&&q.s.at==='nose'&&q.m)q.m.scale.setScalar(.014)}if(a.k==='needle'){snd(.95,'tap',.3,1.6);snd(2.7,'cloth',.4,1.4)}}
 else if(u>.15&&!a.no){a.no=1;q.ok=0;p.hum.talk=.7;sfx.no();toast(a.k==='needle'?'Ouch!':'Not that one. Read the note.',1.6)}
 if(a.t>=a.T||a.skip&&a.t>.2){if(a.ok){if(a.k==='band')putBand(q);if(a.k==='clean'&&q.wm)q.wm.scale.setScalar(.72);if(a.k==='needle')nuPlaster(q)}nuStop();if(a.ok){q.i++;if(q.i>=q.s.need.length){q.st=2;q.t=0;duSay(p,1,3.4);dutyPaid(q.ok?55:35,p);sickGoal(d.pt.find(w=>w.st===1))}else sickGoal(q)}}}
function nuPlaster(q){if(q.pm)return;const o=q.pm=nuMesh('plast');q.p.hum.arm[0].a.add(o);{const n=new T.Vector3(.5,0,.866),y=new T.Vector3(0,1,0);o.position.set(.026,-.12,.044);o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(y,n,y.clone().cross(n)))}}
/* ---------- the hands. After everybody has moved ---------- */
dutyHands=function(){const d=DUTY;if(!d||d.k!=='nurse')return;for(const q of d.pt)if(q.wm&&q.rg!==4&&q.st<2){const f=q.p.hum.arm[0].f;q.p.hum.g.updateMatrixWorld(true);if(!(q.rg>=2))q.wm.visible=true;nuSkin(f,q.wm,-.262,.024)}
 const a=d.act;if(!a)return;const q=a.q,p=q.p,H=p.hum,h=P.hum,t=a.t,B=1.15,u=t-B,U=a.T-.75-B,at=q.s.at,k=a.k,un=sgK(t,.75,B)*(1-sgK(t,a.T-.75,a.T-.4));H.nog=1;
 /* the patient */H.g.updateMatrixWorld(true);
 if(at==='hand'){const v=nuAt(p,.20,1.02,.46,_n1);handAt(H,0,v.x,v.y,v.z,Math.max(un,.0));H.head.rotation.x=.25*un}
 if(k==='needle'){H.head.rotation.y=-.75*un;H.head.rotation.x=-.1*un;if(u>.9&&u<1.5)H.tor.rotation.z=-.03}
 if(!a.ok){H.head.rotation.y=Math.sin(u*11)*.32*sgK(u,.1,.3)*(1-sgK(u,.9,1.2));H.tor.rotation.x-=.1*un}
 if(k==='ice'&&at!=='knee')H.head.rotation.x=.08*un;if(k==='temp')H.head.rotation.x=-.02*un;
 H.g.updateMatrixWorld(true);
 /* you */pose(h,a.mv>.3?'walk':'idle',0,{sp:a.mv});h.g.position.set(P.x,P.y,P.z);h.g.rotation.y=P.h;if(at==='knee'&&un>0){const kn=un;h.b.position.y=.93-.42*kn;h.leg[0].a.rotation.set(-1.45*kn,0,.12*kn);h.leg[0].f.rotation.set(1.42*kn,0,0);h.leg[1].a.rotation.set(-.12*kn,0,-.1*kn);h.leg[1].f.rotation.set(1.62*kn,0,0);if(h.leg[1].t)h.leg[1].t.rotation.x=.5*kn}const low=at==='knee'?.22:at==='hand'?.3:.12;h.tor.rotation.x+=low*un*(k==='pill'?.4:1)+.12*sgK(t,.1,.5)*(1-sgK(t,.7,1));h.head.rotation.x+=.18*un;h.g.updateMatrixWorld(true);
 const pl=k==='pill'?_n1.copy(sickAt({p,s:{at:'nose'}})):sickAt(q),S=new T.Vector3().copy(pl),dx=S.x-P.x,dz=S.z-P.z,D=hyp(dx,dz)||1,f={x:dx/D,z:dz/D},rr={x:-f.z,z:f.x},tl=a.tab.tl[k].getWorldPosition(new T.Vector3()),M=a.m;
 /* where the thing should be */const G=new T.Vector3();let rot=Math.atan2(f.x,f.z),rx=0,rz=0,off=0,L=null,LW=0;
 const fw=(o,b,y=0,s=0)=>G.set(S.x+f.x*b+rr.x*s,S.y+y,S.z+f.z*b+rr.z*s);
 if(!a.ok)fw(0,-.2,.04);
 else if(k==='clean'){const wv=Math.sin(u*9)*.028*sgK(u,.1,.4)*(1-sgK(u,U-.2,U));sickArm(H,-.262,S);G.set(S.x+f.x*wv,S.y-.004+(1-sgK(u,0,.25))*.05,S.z+f.z*wv);L=nuLimb(H,at,-.36,-.055,_n2);LW=un}
 else if(k==='band'){const n=clamp((u-.25)/.68,0,4),an=n*PI*2-PI/2,i=Math.min(3.4,n),fm=at==='hand'?H.arm[0].f:H.leg[0].a,R=at==='hand'?.082:.135,y=at==='hand'?-.205-i*.024:-.33-i*.034;fm.updateMatrixWorld(true);nuUp(fm,_n3);const X=_n3.x,Z=_n3.z,c=Math.cos(an+PI/2),s=Math.sin(an+PI/2)*.9;G.set((X*c+Z*s)*R,y,(Z*c-X*s)*R).applyMatrix4(fm.matrixWorld);const c0=new T.Vector3((X*c+Z*s)*R*.45,y,(Z*c-X*s)*R*.45).applyMatrix4(fm.matrixWorld);a.st.visible=u>.25&&u<U-.1;const len=c0.distanceTo(G);a.st.position.copy(c0);a.st.scale.set(1,1,Math.max(.01,len));a.st.lookAt(G);L=nuLimb(H,at,at==='hand'?-.36:-.48,at==='hand'?-.055:.075,_n2);LW=un}
 else if(k==='ice'){if(at==='knee')G.set(S.x,S.y+.018,S.z);else fw(0,-.055,.02);if(at==='knee')rx=.15;else rx=PI/2;if(at==='knee'){L=nuLimb(H,at,-.38,-.07,_n2);LW=un}}
 else if(k==='temp'){fw(0,-.17-(1-sgK(u,0,.4))*.04,.015);L=null}
 else if(k==='needle'){const inn=sgK(u,.75,.95)*(1-sgK(u,2.35,2.55));S.copy(_n1.set(.026,-.12,.044).applyMatrix4(H.arm[0].a.matrixWorld));const o=nuAt({x:0,y:0,z:0,h:p.h},.5,0,.866,_n3),sx={x:o.x,z:o.z};a.sx=sx;G.set(S.x+sx.x*(.163-.052*inn),S.y+.025-.01*inn,S.z+sx.z*(.163-.052*inn));rot=Math.atan2(-sx.x,-sx.z);rx=.12;L=null;const c=sgK(u,2.45,2.7)*(1-sgK(u,3.2,3.45));if(c>0||u<.7){const wv=u<.7?Math.sin(u*14)*.012:0;L=_n2.set(S.x+sx.x*.03,S.y+.01+wv,S.z+sx.z*.03);LW=u<.7?un*(1-sgK(u,.55,.75)):c;a.co.visible=u>-.1&&u<.6;a.co.position.copy(L);a.co.rotation.set(0,rot,PI/2)}else{a.co.visible=false;LW=0}if(u>2.75)nuPlaster(q)}
 /* the pill: he takes it, you hold the water for him */
 if(k==='pill'&&a.ok){const mo=_n1.set(0,.035,.125).applyMatrix4(H.head.matrixWorld).clone(),me=nuAt(p,.05,1.1,.50),g1=sgK(u,.05,.4),up=sgK(u,.7,1.2),dn=sgK(u,1.55,1.95),w0=nuAt(p,-.16,1.08,.52),wup=sgK(u,2.0,2.5),wdn=sgK(u,3.5,4.0),wb=sgK(u,4.05,4.5);G.copy(me);if(u>.45){G.lerp(mo,up*(1-dn));}a.gv=u>.5;rot=p.h;rx=-.9*up*(1-dn);
  const wa=a.wa,wp=w0.clone().lerp(mo.clone().setY(mo.y-.012),wup*(1-wdn));wa.visible=t>.7&&u<U;wa.position.copy(wp);wa.rotation.set(-1.0*wup*(1-wdn)*sgK(u,2.3,2.8),p.h,0,'YXZ');
  /* your left hand has the glass first */const gv=u>1.85;L=gv?null:_n2.set(w0.x+f.x*-.03,w0.y,w0.z+f.z*-.03);LW=gv?1-sgK(u,1.9,2.2):sgK(t,.6,1.1);if(gv)L=_n2.set(w0.x-f.x*.12,w0.y-.12,w0.z-f.z*.12);
  if(u>.05){const back=1-sgK(u,1.75,2.05);handAt(H,0,G.x-Math.sin(p.h)*.045,G.y-.02,G.z-Math.cos(p.h)*.045,g1*Math.max(0,back))}if(u>1.5){const g=sgK(u,1.5,1.85)*(1-sgK(u,U-.05,U+.3));handAt(H,1,wa.position.x-Math.sin(p.h)*.045,wa.position.y-.015,wa.position.z-Math.cos(p.h)*.045,g)}H.head.rotation.x-=.28*up*(1-dn)+.3*wup*(1-wdn);if(u>1.7)M.visible=false}
 /* from the table, to the patient, and back */
 const go=sgK(t,.55,B),bk=sgK(t,a.T-.7,a.T-.2),gone=k==='clean'||k==='pill'&&a.ok,has=t>.5&&t<a.T-.15;a.tab.tl[k].visible=!has;const pos=tl.clone().lerp(G,go);pos.y+=Math.sin(go*PI)*.07*(go<1?1:0);if(bk>0){pos.lerp(tl,bk);pos.y+=Math.sin(bk*PI)*.07}
 M.visible=has&&!(k==='pill'&&a.ok&&u>1.7);if(M.visible){M.position.copy(pos);const e=go*(1-bk);M.rotation.set(rx*e,rot,rz,'YXZ')}
 if(a.pl){a.pl.visible=M.visible;a.pl.rotation.copy(M.rotation);const pu=sgK(u,1.1,2.2)*.032;a.pl.position.copy(M.position).add(_n3.set(0,0,-.05+pu).applyEuler(M.rotation))}
 /* right hand holds it */const rw=sgK(t,.05,.5)*(1-sgK(t,a.T-.15,a.T)),rel=k==='pill'&&a.ok?1-sgK(u,.45,.8):1;if(rw*rel>0){const b=k==='temp'?[-.02,-.055]:k==='needle'?[-.075,.004]:k==='ice'?(at==='knee'?[-.05,.03]:[.035,-.01]):k==='band'?[-.045,.01]:k==='clean'?[-.045,.022]:[-.05,.035],q0=t<.5?tl:pos;handAt(h,1,q0.x+f.x*b[0],q0.y+b[1],q0.z+f.z*b[0],rw*rel)}
 if(L&&LW>0)handAt(h,0,L.x,L.y,L.z,LW);
 nuCam(a,S,p,at,k,u)};
/* the upper side of a limb, in its own space */
function nuUp(f,v){_nq.setFromRotationMatrix(_nm.extractRotation(f.matrixWorld)).invert();v.set(0,1,0).applyQuaternion(_nq);v.y=0;return v.normalize()}
function sickArm(H,y,v){const f=H.arm[0].f;f.updateMatrixWorld(true);nuUp(f,_n3);return v.set(_n3.x*.024,y,_n3.z*.024).applyMatrix4(f.matrixWorld)}
function nuLimb(H,at,y,up,v){const f=at==='hand'?H.arm[0].f:H.leg[0].a;f.updateMatrixWorld(true);v.set(0,y,0).applyMatrix4(f.matrixWorld);v.y+=up;return v}
function nuCam(a,S,p,at,k,u){const V=view&&view.bed;if(!V)return;const n=a.t<1.0?0:1,head=at==='head'||at==='nose'||k==='pill';let c,l,f;if(n===0){c=nuAt(p,-1.55,1.75,1.75);l=nuAt(p,.35,1.0,.5);f=46}else if(k==='needle'){c=nuAt(p,-.62,1.58,.98);l=nuAt(p,.2,1.24,.16);f=36}else if(head){c=nuAt(p,-1.12-u*.02,1.52,.92);l=nuAt(p,.0,1.32,.24);f=40}else if(at==='knee'){c=nuAt(p,-.95,1.28,1.0);l=nuAt(p,.16,.72,.5);f=42}else{c=nuAt(p,-.62-u*.02,1.5,.95);l=nuAt(p,.2,1.0,.45);f=33}V.cam.copy(c);V.at.copy(l);view.fov=f;if(a.sh!==n){V.cut=1;a.sh=n}}
XT.btn.unshift(()=>DUTY&&DUTY.k==='nurse'&&DUTY.act?[['x_nusk','Skip','y']]:null);XT.do.nusk=()=>{if(DUTY&&DUTY.act)DUTY.act.skip=1};
