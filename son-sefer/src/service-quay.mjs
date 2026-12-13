import * as T from 'game:vendor/three.module.js';

const hash=(a,b)=>{const x=Math.sin(a*83.13+b*21.77)*31955.915;return x-Math.floor(x);};
export function addQuay({cpu,scene,group,box,cyl,ell,mat,emissive}){
 const root=group(0,0,0);
 const trim=mat('#9a8a72',.85), lime=mat('#a8977c',.94), shadow=mat('#393c3a',.96);
 const iron=mat('#353c43',.74,.32), zinc=mat('#495862',.7,.24), copper=mat('#82644f',.66,.25);
 const timber=mat('#5b5046',.86), lamp=emissive('#ffcf98',1.18), moss=mat('#4d5449',.98);
 const curb=mat('#626e6f',.92), wet=mat('#3f4648',.95), dim=emissive('#926f51',.16);
 const bx=(m,w,h,d,x,y,z)=>box(m,w,h,d,x,y,z,root,false);
 const tiny=(m,a,b,c,x,y,z)=>cyl(m,a,b,c,x,y,z,root,false);
 const lightGlobe=(x,y,z)=>ell(lamp,.075,.155,.075,x,y,z,root,false);
 const swatches=['#6a6d65','#74736a','#666760','#62645f','#70736c','#656d69'].map(c=>mat(c,.91));
 const stone=cpu?swatches[1]:new T.MeshStandardMaterial({color:'#83847a',roughness:.82});
 if(!cpu)stone.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 quayP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nquayP=uv*vec2(9.98,9.45);');
  s.fragmentShader=`varying vec2 quayP;
  float salt(vec2 a){return fract(sin(dot(a,vec2(53.1,283.5)))*42842.99);}
  float stoneNoise(vec2 a){vec2 r=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(salt(r),salt(r+vec2(1.,0.)),f.x),mix(salt(r+vec2(0.,1.)),salt(r+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 uv=quayP*vec2(3.30,6.2);uv.x+=fract(floor(uv.y)*.5);
  vec2 mortar=min(fract(uv),1.-fract(uv));
  float joint=smoothstep(.023,.076,min(mortar.x,mortar.y)+.038*(stoneNoise(quayP*67.)-.5));
  float block=salt(floor(uv)), grain=stoneNoise(quayP*71.)*.60+stoneNoise(quayP*12.1)*.40;
  float puddle=smoothstep(.55,.80,stoneNoise(quayP*.50)*.96+grain*.14);
  diffuseColor.rgb*=mix(.44,.78+block*.29+(grain-.5)*.38,joint)*(1.-puddle*.24);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.92,.35,puddle);');
 };
 const slab=bx(stone,9.95,.17,9.50,8.36,-.069,6.20);slab.userData.ground=true;slab.userData.layer=-.93;slab.receiveShadow=true;
 if(cpu)for(let iz=0;iz<8;iz++)for(let ix=0;ix<10;ix++){
  const m=bx(swatches[Math.floor(hash(ix,iz)*swatches.length)],.976,.025,1.16,3.872+.99*ix,.028,2.06+iz*1.18);
  m.userData.ground=true;m.userData.layer=-.86;
 }
 bx(shadow,10.00,1.13,9.54,8.37,-.72,6.20).userData.layer=-1.2;
 for(let j=0;j<13;j++){
  const z=1.77+.73*j,x=13.38;
  bx(j%4===0?wet:curb,.23,.48,.68,x,-.43,z);
  bx(trim,.36,.094,.70,x,-.002,z);
 }
 for(let j=0;j<14;j++){
  const x=3.65+.715*j,z=10.96;
  bx(j%4===0?wet:curb,.67,.43,.22,x,-.40,z);bx(trim,.687,.091,.35,x,-.002,z);
 }
 for(const [x,z,angle,len] of [[13.32,6.19,0,9.35],[7.61,10.91,Math.PI/2,8.20],[13.24,10.91,Math.PI/2,.16],[8.52,1.56,Math.PI/2,9.60],[3.42,7.75,0,6.21],[3.42,2.03,0,1.02]]){
  const rail=group(x,0,z,root);rail.rotation.y=angle;
  for(let d=-len/2+.085;d<len/2;d+=.93){box(iron,.074,1.05,.074,0,.54,d,rail);ell(copper,.068,.046,.064,0,1.07,d,rail);}
  for(const [y,w] of [[.34,.045],[.71,.047],[1.02,.065]])box(y>.9?zinc:iron,w,w,len,0,y,0,rail);
 }
 // Relict stone workhouse, shutter slats, flashing and patch repairs.
 bx(lime,4.42,2.91,2.77,7.62,1.48,9.42);
 bx(curb,4.49,.36,2.84,7.62,.18,9.42);
 bx(timber,4.63,.15,2.98,7.62,2.97,9.42);
 for(const side of [-1,1]){
  const roof=bx(zinc,4.85,.091,1.63,7.62,3.19,9.42+side*.69);
  roof.rotation.x=side*.31;
  for(let j=0;j<11;j++){const seam=bx(copper,.024,.028,1.61,5.29+.462*j,3.249,9.42+side*.695);seam.rotation.x=side*.31;}
 }
 bx(copper,4.86,.078,.067,7.62,3.45,9.42);
 for(const x of [6.15,8.96]){
  bx(shadow,1.08,1.12,.058,x,1.66,8.01);
  bx(trim,1.16,.078,.144,x,1.08,7.981);
  for(let n=0;n<9;n++){const slat=bx(zinc,.94,.067,.031,x,1.22+n*.103,7.965);slat.rotation.x=.41;}
  for(const off of [-.49,.49])bx(timber,.084,1.13,.10,x+off,1.65,7.961);
 }
 bx(shadow,1.05,2.07,.103,7.51,1.03,7.997);
 for(let j=0;j<7;j++)bx(j%2?iron:zinc,.124,1.92,.09,7.073+j*.146,1.027,7.931);
 bx(copper,.071,.097,.05,7.75,1.10,7.864);
 for(let i=0;i<21;i++){
  const x=5.47+hash(i,13)*4.24,y=.29+hash(i,22)*2.5;
  if(x>5.55&&x<9.56&&y>1.04&&y<2.21||x>6.94&&x<8.04&&y<2.16)continue;
  bx(i%2?trim:moss,.08+hash(i,15)*.24,.035+hash(i,17)*.064,.01,x,y,8.031);
 }
 for(const x of [5.50,9.77]){
  bx(copper,.062,2.74,.064,x,1.4,7.958);
  for(let y=.35;y<2.8;y+=.71)bx(iron,.112,.04,.106,x,y,7.958);
 }
 bx(trim,1.7,.31,.038,7.58,2.432,7.997);
 bx(iron,1.62,.25,.039,7.58,2.432,7.975);
 if(!cpu){
  const cv=document.createElement('canvas');cv.width=512;cv.height=96;const ctx=cv.getContext('2d');
  ctx.fillStyle='#383b3c';ctx.fillRect(0,0,512,96);ctx.strokeStyle='#a5926e';ctx.lineWidth=2;ctx.strokeRect(13,11,486,74);
  ctx.fillStyle='#ded0ad';ctx.font='600 34px Georgia';ctx.textAlign='center';ctx.fillText('İSKELE ATÖLYESİ',256,59);
  const atlas=new T.CanvasTexture(cv);atlas.colorSpace=T.SRGBColorSpace;
  const plaque=new T.Mesh(new T.PlaneGeometry(1.57,.241),new T.MeshBasicMaterial({map:atlas}));
  plaque.rotation.y=Math.PI;plaque.position.set(7.58,2.43,7.950);root.add(plaque);
 }
 for(const [x,y,z] of [[7.57,2.67,7.88],[12.96,2.83,3.0],[12.96,2.83,9.58]]){
  const stand=x>10;
  if(stand){tiny(iron,.065,2.8,.065,x,1.39,z);tiny(iron,.19,.18,.19,x,.09,z);}
  bx(iron,.11,.06,.23,x,y+.055,z);
  tiny(copper,.145,.058,.145,x,y-.024,z);
  lightGlobe(x,y-.11,z);
  tiny(iron,.118,.04,.118,x,y-.23,z);
  if(x>10){const glow=new T.PointLight('#ffc285',10,6,2);glow.position.set(x,y-.18,z);root.add(glow);}
 }
 // Two equipment piles with physical footprint defined in the layout.
 for(const [x,z,rot] of [[10.95,8.45,.14],[4.64,6.82,-.15]]){
  const stack=group(x,0,z,root);stack.rotation.y=rot;
  for(let n=0;n<2;n++){
   const y=.24+n*.39,w=.85-n*.16;
   box(timber,w,.37,.57,0,y,0,stack);
   for(const k of [-1,1]){
    box(trim,.058,.38,.584,k*w*.39,y,0,stack);
    box(timber,w+.026,.037,.603,0,y+k*.161,0,stack);
   }
  }
 }
 for(const x of [4.24,12.36])for(const z of [1.96,10.58]){
  tiny(iron,.13,.29,.13,x,.15,z);ell(wet,.131,.062,.13,x,.3,z,root);
 }
 // Rope near the winch, never painted on the walking surface.
 if(!cpu)for(let k=0;k<5;k++){
  const ring=new T.Mesh(new T.TorusGeometry(.20+k*.024,.011,6,28,Math.PI*2),mat('#8d7f61',.97));
  ring.rotation.x=Math.PI/2;ring.position.set(11.87,.067+k*.010,9.43);root.add(ring);
 }
 const gap=[3.0,4.64], plank=mat('#686258',.83);
 for(let i=0;i<7;i++){
  const m=bx(i%3===0?trim:plank,.43,.037,.235,3.45,.032,gap[0]+.115+i*.23);
  m.userData.ground=true;m.userData.layer=-.80;
 }
 return {root,wall:'/atölye'};
}
