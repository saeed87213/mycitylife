/* Faces that act. Three more bones: 19 inner half of the brows, 20 outer half, 21 corners of the mouth. The points around them follow a little.
   What a face shows comes from the mood of the line somebody says (the first letter of the line, see cast.js), or from what happens to them. */
const FCM={/* brows inside, brows outside (up +), corners up, mouth wide, eyes smaller, how far the mouth opens */
 0:[0,0,0,0,0,1],c:[.12,.1,.1,.02,0,1],t:[-.15,.75,.75,.1,.16,1],h:[.4,.5,1,.16,.24,1.15],m:[-1,.15,-.65,.02,.2,1.15],s:[-.85,.3,-.75,.12,.05,1.7],b:[-.25,-.45,-.45,-.03,.3,.8],w:[1.05,-.35,-.5,-.02,-.08,1],
 fear:[1.1,.35,-.7,.12,-.16,1],hurt:[-.9,-.3,-.7,.16,.55,1],fight:[-1.05,.1,-.55,0,.22,1]},FCP={panic:'fear',cower:'fear',hands:'fear',hit:'hurt',fall:'hurt',punch:'fight',guard:'fight',box:'fight',kick:'fight'};
/* which points follow: called while a body is made */
function faceSkin(j,x,y,z,ey,si,sw){if(z<.035||y<1.535||y>1.7)return;const ax=Math.abs(x),q=j*4,top=y-ey-.02;let B=0,W=0,O=0;
 if(top>-.02&&top<.04){const g=(top<0?ss(-.015,-.003,top):1-ss(.004,.036,top))*(1-ss(.052,.068,ax)),o=ss(.014,.04,ax);W=g*(1-o)*.92;O=g*o*.92}
 else{const g=Math.exp(-(((ax-.0245)/.0125)**2)-(((y-1.5605)/(y>1.5605?.019:.013))**2));if(g>.04){B=21;W=g*.95}}
 let ld=0;for(let e=0;e<4;e++)if(si[q+e]===16)ld+=sw[q+e]/255;W*=1-ld;O*=1-ld;for(const[b,w]of B?[[21,W]]:[[19,W],[20,O]]){if(w<.02)continue;let m=0;for(let e=1;e<4;e++)if(sw[q+e]<sw[q+m])m=e;const lost=sw[q+m];let s=0;for(let e=0;e<4;e++)if(e!==m)s+=sw[q+e];if(!s)continue;const k=(255-Math.round(w*255));let t=0;for(let e=0;e<4;e++)if(e!==m){sw[q+e]=Math.floor(sw[q+e]/s*k);t+=sw[q+e]}si[q+m]=b;sw[q+m]=255-t}}
const _fcv=[0,0,0,0,0,1];
{const v0=voice;voice=function(o,txt,loud){if(o&&o.hum){o.hum.fm=MOOD[txt]||0;o.hum.fmT=Math.max(1.6,txt.length*.07)}return v0(o,txt,loud)};
 const e0=eyeStep;eyeStep=function(h,dt,p){e0(h,dt,p);if(!h.brI||!h.own&&h.lod!==0)return;h.fmT=(h.fmT||0)-dt;h.pain=(h.pain||0)-dt;const dead=p==='dead'||h.shut>.5,sp=mouthH===h,said=h.fmT>0,
   key=dead?0:h.pain>0?'hurt':said&&FCM[h.fm]?h.fm:FCP[p]||(h.gun&&p==='aim'?'fight':0),F=FCM[key]||FCM[0],V=h.fcv||(h.fcv=[0,0,0,0,0,1]),k=Math.min(1,dt*(h.pain>0?22:8));for(let i=0;i<6;i++)V[i]+=(F[i]-V[i])*k;
  /* somebody who talks lifts the brows on the loud words, and the lips go narrow and wide */
  const t=(h.ft=(h.ft||h.ph*7)+dt),loud=sp?mouthQ:0;h.fl=mix(h.fl||0,loud,Math.min(1,dt*7));let q=0;if(!sp&&!dead&&h.talk>0&&!h.em){/* no sound, or somebody on the phone: the mouth moves anyway */q=Math.max(0,Math.sin(t*17)*.6+Math.sin(t*11.3+1)*.5)*(Math.sin(t*2.3)>-.75?1:0);h.jaw.rotation.x=mix(h.jaw.rotation.x,q*.2,Math.min(1,dt*22));h.jq=1}else if(h.jq&&!sp){h.jaw.rotation.x=0;h.jq=0}
  if(sp)h.jaw.rotation.x=Math.min(.34,mouthQ*.24*V[5]);else if(key==='fear'&&!said&&p==='panic'&&!h.em){h.jaw.rotation.x=mix(h.jaw.rotation.x,.1,k);h.jq=1}
  const tk=sp||h.talk>0?1:0,ac=h.fl*.55*(key==='m'||key==='s'?-.5:1)+(tk?0:.1*Math.max(0,Math.sin(t*.43+h.ph*5)-.6)),wd=tk?Math.sin(t*9.1)*.07*(.3+loud+q)-Math.max(0,Math.sin(t*5.3))*.1*(loud+q):0,x=h.fsm||0;
  h.brI.position.y=h.brI.y0+(V[0]+ac)*.0052;h.brI.scale.x=1-Math.max(0,-V[0])*.16;h.brO.position.y=h.brO.y0+(V[1]+ac)*.0046;h.mou.position.y=h.mou.y0+(V[2]+x)*.0062;h.mou.position.z=h.mou.z0-Math.abs(V[2]+x)*.0022;h.mou.scale.x=1+V[3]+wd+x*.12;
  if(h.lc<.3&&!dead)h.lid.rotation.x=.52*Math.max(h.lc,Math.max(0,V[4])*.5)}}
