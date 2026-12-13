import * as T from 'game:vendor/three.module.js';
import {BOARDING_PASS as lane} from 'game:world-layout.mjs';
const grain=(i,n)=>{const r=Math.sin(i*41.17+n*174.71)*44117.7;return r-Math.floor(r);};

function steelPlate(){
 const c=document.createElement('canvas');c.width=256;c.height=512;
 const c2=c.cloneNode();const ctx=c.getContext('2d'),b=c2.getContext('2d');
 ctx.fillStyle='#646e6b';ctx.fillRect(0,0,256,512);b.fillStyle='#797979';b.fillRect(0,0,256,512);
 const t=ctx.getImageData(0,0,256,512);
 for(let y=0;y<512;y++)for(let x=0;x<256;x++){
  const at=(y*256+x)*4, noise=(grain(x,y)-.5)*23+Math.sin(x*.03+Math.sin(y*.016))*4+Math.sin(y*.077+x*.028)*2.4;
  for(let p=0;p<3;p++)t.data[at+p]+=noise;
 }
 ctx.putImageData(t,0,0);
 for(let y=18;y<512;y+=31)for(let x=15;x<256;x+=29){
  const j=y/31|0,i=x/29|0,cx=x+(j%2)*11, angle=(i+j)%2?Math.PI*.25:Math.PI*.75;
  for(const [target,high,low] of [[ctx,'#89928c','#566461'],[b,'#b2b2b2','#555555']]){
   target.save();target.translate(cx,y);target.rotate(angle);
   target.fillStyle=low;target.beginPath();target.ellipse(0,.88,7.2,1.68,0,0,Math.PI*2);target.fill();
   target.fillStyle=high;target.beginPath();target.ellipse(0,-.61,6.7,1.20,0,0,Math.PI*2);target.fill();
   target.restore();
  }
 }
 const tile=(img,srgb)=>{
  const t=new T.CanvasTexture(img);if(srgb)t.colorSpace=T.SRGBColorSpace;
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);t.anisotropy=4;return t;
 };
 const mat=new T.MeshStandardMaterial({map:tile(c,true),bumpMap:tile(c2,false),bumpScale:.026,roughness:.77,metalness:.18});
 return mat;
}

export function boardingArt({scene,cpu,box,cyl,ell,group,mat,emissive}){
 const z=lane.centerZ;
 const gang=group(0,0,0),deck=group(0,0,0);
 const iron=mat('#394745',.72,.19), paint=mat('#5a6a61',.69,.14), rust=mat('#5a493e',.89), trim=mat('#b39a68',.86);
 const tread=cpu?mat('#59665f',.82):steelPlate(), rib=mat('#65716a',.67,.25);
 const wet=mat('#343935',.85), amber=emissive('#e2ad68',.63), zinc=mat('#858985',.79,.30), oak=mat('#6e5d4d',.88);
 const rubber=mat('#222a2c',.97), hemp=mat('#80775d',.91);
 const q=(m,w,h,d,x,y,z,shadow=false)=>box(m,w,h,d,x,y,z,gang,shadow&&!cpu);
 const pd=(m,w,h,d,x,y,z,shadow=false)=>box(m,w,h,d,x,y,z,deck,shadow&&!cpu);
 const handle=(a,b,r,m,parent,quality=8)=>{
  const v=new T.Vector3(...a),w=new T.Vector3(...b),mid=v.clone().lerp(w,.5),dir=w.clone().sub(v);
  const shape=new T.CylinderGeometry(r,r,dir.length(),quality);
  const node=new T.Mesh(shape,m);node.position.copy(mid);node.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());parent.add(node);
  return node;
 };
 // Floor sizes overlap the existing walking volumes, but never lift the camera.
 const core=q(iron,3.32,.138,1.49,4.91,-.074,z);
 core.receiveShadow=true;
 for(let j=0;j<4;j++){
  const x=3.69+j*.804;
  const m=q(tread,.804,.018,1.37,x,.006,z);
  m.userData.layer=-.81;m.receiveShadow=true;m.userData.ground=true;
  q(wet,.014,.004,1.347,x-.401,.018,z);
 }
 for(const x of [3.40,6.31]){
  q(iron,.325,.035,1.53,x,.028,z);
  for(const side of [-1,1]){
   const zz=z+side*.63;
   q(trim,.255,.015,.073,x,.055,zz);
   const bolt=cyl(zinc,.026,.022,.026,x,.059,zz-.08,gang);bolt.rotation.y=.2;
   q(rust,.139,.092,.17,x,-.021,zz+.034);
  }
 }
 for(const side of [-1,1]){
  const zz=z+side*.726;
  q(iron,3.16,.123,.078,4.83,.080,zz);
  q(rib,3.17,.053,.081,4.84,-.387,zz);
  q(rust,3.16,.084,.106,4.84,-.446,zz);
  for(let j=0;j<4;j++){
   const x=3.57+.836*j;
   q(paint,.075,.973,.074,x,.557,zz,true);
   q(iron,.112,.087,.103,x,.097,zz);
   if(!cpu){
    const x1=x+.81;if(j<3)handle([x,-.40,zz],[x1,-.15,zz],.019,iron,gang,5);
    handle([x-.15,.02,zz],[x+.029,.16,zz],.019,zinc,gang,6);
    for(const dx of [-.027,.031])cyl(zinc,.013,.012,.013,x+dx,.148,zz+.042,gang);
   }
  }
  for(const [y,r] of [[1.04,.030],[.57,.018],[.29,.012]]){
   if(cpu)q(paint,3.01,r*1.8,r*1.8,4.82,y,zz);
   else handle([3.30,y,zz],[6.34,y,zz],r,y>1?zinc:paint,gang);
  }
  if(!cpu)for(let j=0;j<3;j++){
   const x=3.57+.836*j;
   for(let k=0;k<4;k++){const xx=x+k*.194;handle([xx,.28,zz],[xx+.22,.566,zz],.0036,wet,gang,3);}
  }
 }
 // Ship deck timber is narrower than pier timber, fixed in place by riveted strops.
 const colors=['#655446','#6e5d4e','#796655','#705e4e','#766251','#5e5144'].map(k=>mat(k,.89));
 const body=pd(oak,3.88,.177,3.35,8.14,-.090,-7.0,true);
 body.userData.ground=true;body.userData.layer=-.92;
 const width=3.86/13;
 for(let j=0;j<13;j++){
  const x=6.215+(j+.5)*width, split=.84+grain(j,7)*1.55;
  for(const [n,l,z0] of [[0,split,-8.66+split*.5],[1,3.32-split,-8.66+split+(3.32-split)/2]]){
   const floor=pd(colors[Math.floor(grain(j,n+5)*colors.length)],width-.011,.026,l-.007,x,.011,z0);
   floor.userData.ground=true;floor.userData.layer=-.86;floor.receiveShadow=true;
   if(!cpu)for(const side of [-1,1])cyl(wet,.013,.008,.013,x+side*.086,.028,-8.66+(n===0?.068:split+.042),deck);
  }
 }
 for(const zz of [-8.59,-5.40]){
  pd(iron,3.84,.067,.113,8.14,.034,zz);
  for(let i=0;i<6;i++){
   const xx=6.33+.71*i;
   pd(paint,.076,1.01,.081,xx,.534,zz,true);
   pd(zinc,.096,.041,.090,xx,1.048,zz);
  }
  for(const y of [.40,.729,1.05]){
   if(cpu)pd(iron,3.80,.057,.057,8.14,y,zz);
   else handle([6.24,y,zz],[10.04,y,zz],y>1?.032:.017,y>1?zinc:iron,deck);
  }
 }
 for(const y of [.395,.728,1.05])pd(iron,.049,.048,3.215,10.045,y,-6.996);
 for(const zz of [-8.50,-7.65,-6.82,-5.47])pd(paint,.087,1.03,.101,10.045,.53,zz,true);
 for(const zz of [z-.57,z+.57])pd(trim,.282,.012,.078,6.39,.052,zz);
 for(const zz of [-8.15,-7.68,-5.73]){
  const sock=cyl(iron,.089,.094,.089,10.02,.121,zz,deck);
  if(!cpu)for(let i=0;i<3;i++){
   const tube=new T.TorusGeometry(.092-i*.006,.011,6,20);
   const coil=new T.Mesh(tube,hemp);coil.rotation.x=Math.PI/2;coil.position.set(10.02,.08+i*.016,zz);deck.add(coil);
  }
  const f=cyl(rubber,.173,.097,.189,10.20,-.094,zz,deck);f.rotation.z=Math.PI/2;
 }
 // No new interactables; a soft lamp and fixed foot markers shape the approach.
 const y=2.26,x0=6.69,z0=-5.44;
 const pole=cyl(iron,.061,2.34,.061,x0,1.17,z0,deck);pole.castShadow=!cpu;
 const gooseneck=cpu?null:handle([x0,y,z0],[x0,y+.22,z0-.20],.027,iron,deck,6);
 const shade=cyl(iron,.166,.071,.162,x0,y+.19,z0-.235,deck);shade.rotation.x=.16;
 ell(amber,.106,.042,.097,x0,y+.15,z0-.237,deck);
 if(!cpu){
  const lamp=new T.PointLight('#ffbb83',5.5,4.6,2);
  lamp.position.set(x0,y-.07,z0-.26);scene.add(lamp);
 }
 return {gang,deck};
}
