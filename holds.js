/* Hands that really hold small things: a pen, a sheet of paper, a glass.
   The hand is the sculpted one (hands.js), it takes the place of the body's own right hand (L.hp), and the thing hangs on the forearm, so it never slides.
   Everything here is written with the point of the pen at 0,0,0: up is y, you look along z, your right side is -x */
Object.assign(HPOSE,{
 pen(){const W=[-.078,.026,-.118];return{at:[0,0,0],palm:[.80,-.60,0],
  f:[[[-.045,.060,-.052,.0108],[-.036,.067,-.009,.0093],[-.021,.047,.0025,.0086],[-.0125,.0315,-.0062,.0076]],[[-.060,.049,-.043,.0110],[-.049,.042,-.0005,.0094],[-.033,.024,.0035,.0086],[-.0225,.0150,-.0095,.0077]],[[-.070,.033,-.040,.0106],[-.064,.026,-.0005,.0091],[-.049,.0115,.001,.0084],[-.041,.0088,-.0165,.0076]],[[-.074,.019,-.047,.0096],[-.073,.012,-.015,.0080],[-.062,.0082,-.0065,.0074],[-.054,.0072,-.0205,.0068]]],
  t:[[-.052,.036,-.088,.0145],[-.027,.045,-.066,.0118],[-.0095,.040,-.044,.0100],[-.0052,.0300,-.0255,.0086]],
  p:[[...W,.0170,-.047,.058,-.058,.0126],[...W,.0170,-.061,.046,-.052,.0130],[...W,.0165,-.069,.031,-.050,.0126],[...W,.0160,-.073,.018,-.057,.0116],[-.066,.032,-.104,.0165,-.050,.038,-.084,.0140],[-.056,.046,-.084,.0125,-.036,.052,-.062,.0095]],
  w:W,e:[-.150,.052,-.360],flat:[.80,-.60,0],mid:(q,i)=>i<2||i===4?[-.013,q[3][1],-.0145]:[-.030,.010,-.022],nail:0,S:.0026,len:.06}}
});
const HOLDS={},_hov=new T.Vector3(),_hoe=new T.Vector3(),_hoy=new T.Vector3(),_hox=new T.Vector3(),_hot=new T.Vector3(),_hoF=new T.Matrix4(),_hoq=new T.Quaternion(),_hoa=new T.Quaternion(),_hof=new T.Quaternion();
/* K: from the space of the thing to the space of the forearm */
function holdOf(k){let q=HOLDS[k];if(q)return q;const o=HPOSE[k](),V=T.Vector3,W=new V(...o.w),y=new V(...o.e).sub(W).normalize(),x=new V(...o.palm);x.addScaledVector(y,-x.dot(y)).normalize();const B=new T.Matrix4().makeBasis(x,y,new V().crossVectors(x,y)).setPosition(W.addScaledVector(y,RIG.fa));return HOLDS[k]={o,K:B.clone().invert(),at:new V(...o.at).applyMatrix4(B.clone().invert())}}
/* a point of the world, seen from somebody's chest */
function torPt(h,x,y,z,v){const g=h.g,c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y),dx=x-g.position.x,dz=z-g.position.z;v.set(dx*c-dz*s,y-g.position.y,dx*s+dz*c).divideScalar(h.s||1).sub(h.b.position);v.applyQuaternion(_hoq.copy(h.b.quaternion).invert()).sub(h.tor.position);return v.applyQuaternion(_hoq.copy(h.tor.quaternion).invert())}
/* the thing in the right hand goes to the point x,y,z of the world. palm: where the inside of the hand looks (seen from the chest) */
function holdAt(h,k,x,y,z,palm,hint=ELR,w=1){const A=h.arm[1],H=holdOf(k),p=torPt(h,x,y,z,_hoe).clone();_hoa.copy(A.a.quaternion);_hof.copy(A.f.quaternion);_hov.copy(p);_hov.z-=.1;
 for(let n=0;n<9;n++){limb(A.a,A.f,RIG.ua,RIG.fa,_hov,hint,-1,1);_hoe.set(0,-RIG.ua,0).applyQuaternion(A.a.quaternion).add(A.a.position);_hoy.copy(_hoe).sub(_hov).normalize();_hox.set(...palm);_hox.addScaledVector(_hoy,-_hox.dot(_hoy)).normalize();_hoF.makeBasis(_hox,_hoy,_hot.crossVectors(_hox,_hoy)).setPosition(_hoe);if(n===8)break;_hot.copy(H.at).applyMatrix4(_hoF);_hov.addScaledVector(_hot.subVectors(p,_hot),n?.85:1)}
 A.f.quaternion.setFromRotationMatrix(_hoF);A.f.quaternion.premultiply(_hoq.copy(A.a.quaternion).invert());if(w<1){_hoq.copy(A.a.quaternion);A.a.quaternion.copy(_hoa).slerp(_hoq,w);_hoq.copy(A.f.quaternion);A.f.quaternion.copy(_hof).slerp(_hoq,w)}}
/* hang a thing on that hand */
function holdPut(h,k,m){const A=h.arm[1].f;if(m.parent===A)return;A.add(m);holdOf(k).K.decompose(m.position,m.quaternion,_hot);m.scale.setScalar(1)}
/* the pen: its point is at 0,0,0 */
const PENDIR=new T.Vector3(-.42,.78,-.46).normalize();
function penMesh(){const m=new Merge();m.add(CYL,'#1f3f9a',0,.052,0,.0046,.066,.0046);m.add(CYL,'#15275f',0,.108,0,.0050,.048,.0050);m.add(TAP(.35,1),'#d8b55a',0,.0115,0,.0045,.017,.0045,PI);m.add(CYL,'#d8b55a',0,.0845,0,.0053,.003,.0053);m.add(CYL,'#d8b55a',0,.133,0,.0050,.003,.0050);m.add(BOX,'#d8b55a',.0058,.112,0,.0016,.036,.0028);const G=new T.Group(),a=m.mesh(VC);a.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),PENDIR);G.add(a);return G}
