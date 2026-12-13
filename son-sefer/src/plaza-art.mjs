import * as T from 'game:vendor/three.module.js';
import {PLAZA,PLAZA_PIER,PLAZA_QUAY} from 'game:world-layout.mjs';
import {worldPBR} from 'game:graphics.mjs';
const rng=(x,z)=>{const s=Math.sin(x*812.41+z*29.18)*5191.87;return s-Math.floor(s);};
const stepper=(from,to,spacing,fn)=>{for(let a=from,i=0;a<to;a+=spacing,i++)fn(a,i);};
export function plazaArt({cpu,scene,group,box,cyl,ell,mat,emissive}){
 const geom=group(0,0,0), shade=mat('#3c4440',.93), gray=mat('#646b62',.92), dark=mat('#323e40',.83,.19);
 const bronze=mat('#9c784f',.76,.19), iron=mat('#51605e',.78,.17);
 const terra=mat('#6f5145',.90), plaster=mat('#9e8d72',.94), moss=mat('#526155',.94);
 const stone=mat('#78776a',.94), patina=mat('#66736c',.85), trim=mat('#b2a089',.86), earth=mat('#534843',.94);
 const timber=mat('#785a45',.89), beam=mat('#554139',.83);
 const glow=emissive('#ffcb8b',1.09), greenGlow=emissive('#c2ccaa',.48);
 const b=(m,w,h,d,x,y,z)=>box(m,w,h,d,x,y,z,geom,false);
 const c=(m,w,h,d,x,y,z)=>cyl(m,w,h,d,x,y,z,geom,false);
 const e=(m,w,h,d,x,y,z)=>ell(m,w,h,d,x,y,z,geom,false);
 const {minX,maxX,minZ,maxZ}=PLAZA,FLOOR_Y=.008;
 const swatches=['#696d63','#7a796d','#777f76','#787367','#6b6963','#727467','#828477'].map(k=>mat(k,.91));
 const tileMat=cpu?stone:worldPBR({name:'parke',size:2.28,color:'#d4d4cc',puddles:1,normalScale:1.2});
 if(false)tileMat.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 squareP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsquareP=(modelMatrix*vec4(position,1.0)).xz;');
  s.fragmentShader=`varying vec2 squareP;
  float tileSeed(vec2 p){return fract(sin(dot(p,vec2(114.1,573.1)))*43758.5453);}
  float tileNoise(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(tileSeed(q),tileSeed(q+vec2(1,0)),f.x),mix(tileSeed(q+vec2(0,1)),tileSeed(q+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 p=squareP;
  vec2 q=p*vec2(1.68,2.27);
  q.x+=fract(floor(q.y)*.5);
  vec2 mortar=min(fract(q),1.-fract(q));
  float footprint=max(length(dFdx(q)),length(dFdy(q)));
  float sharpJoint=smoothstep(.009-footprint*.40,.044+footprint*.71,min(mortar.x,mortar.y)+.017*(tileNoise(p*38.)-.5));
  float joint=mix(sharpJoint,.91,smoothstep(.09,.46,footprint));
  float large=tileNoise(p*.39),medium=tileNoise(p*4.7),grain=tileNoise(p*83.);
  float mip=1.-smoothstep(.07,.30,footprint);
  float stoneBase=.79+(tileSeed(floor(q))-.5)*(.18+mip*.14)+medium*.12+(grain-.5)*.17*mip;
  float cleanLine=smoothstep(.12,.37,abs(fract((p.x+2.1)*.16)-.50));
  float waterPatch=smoothstep(.51,.78,large+.17*medium)*cleanLine;
  diffuseColor.rgb*=mix(.45,stoneBase,joint)*(1.-waterPatch*.25);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.90,.35,waterPatch);');
 };
 function floor(x0,x1,z0,z1){
  const x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0;
  const base=b(shade,w,1.17,d,x,-.65,z);base.userData.layer=-2.77;
  const top=b(tileMat,w,.125,d,x,FLOOR_Y-.0625,z);top.receiveShadow=!cpu;top.userData.ground=true;top.userData.layer=-.89;
  if(cpu&&w*d>120)for(let row=0;row<13;row++)for(let col=0;col<20;col++){
   const a=w/20,h=d/13;
   const cell=b(swatches[Math.floor(rng(row,col)*swatches.length)],a-.012,.013,h-.010,x0+(col+.5)*a,.021,z0+(row+.5)*h);
   cell.userData.ground=true;cell.userData.layer=-.86;
  }
 }
 floor(minX,maxX,minZ,maxZ);floor(PLAZA_PIER.minX-.04,PLAZA_PIER.maxX+.04,PLAZA_PIER.minZ-.04,minZ+.018);
 floor(PLAZA_QUAY.minX-.054,PLAZA_QUAY.maxX+.055,10.73,minZ+.024);
 const tx=(x,z,a,i)=>e(i%4?bronze:trim,.040,.047,.040,x,a,z);
 function rail(x0,z0,x1,z1,y=.0){
  const wix=x1-x0,wiz=z1-z0,l=Math.hypot(wix,wiz);if(l<.1)return;
  const xx=(x0+x1)*.5,zz=(z0+z1)*.5;
  for(const [dy,th,m] of [[.99,.061,patina],[.73,.038,iron],[.40,.039,iron]]){
   const o=b(m,l,th,th,xx,y+dy,zz);o.rotation.y=-Math.atan2(wiz,wix);
  }
  const n=Math.ceil(l/1.55);
  for(let i=0;i<=n;i++){
   const t=i/n, x=x0+t*wix,z=z0+t*wiz;
   b(dark,.064,1.00,.064,x,y+.50,z);tx(x,z,y+1.023,i);
  }
 }
 rail(minX,minZ,minX,maxZ);rail(maxX,minZ,maxX,maxZ);
 rail(minX,minZ,PLAZA_PIER.minX-.04,minZ);rail(PLAZA_PIER.maxX+.02,minZ,PLAZA_QUAY.minX-.04,minZ);
 rail(PLAZA_QUAY.maxX+.05,minZ,maxX,minZ);
 rail(PLAZA_PIER.minX-.04,5.1,PLAZA_PIER.minX-.04,minZ);rail(PLAZA_PIER.maxX+.045,5.1,PLAZA_PIER.maxX+.045,minZ);
 function thinWay(x0,z0,x1,z1,col=trim){
  const x=(x0+x1)/2,z=(z0+z1)/2,l=Math.hypot(x1-x0,z1-z0),d=b(col,l,.009,.075,x,.023,z);
  d.rotation.y=-Math.atan2(z1-z0,x1-x0);d.userData.ground=true;d.userData.layer=-.82;
 }
 for(const x of [-1.26,2.79])thinWay(x,5.18,x,13.83);
 for(const x of [11.78,13.10])thinWay(x,10.69,x,13.24);
 for(const x of [.77,3.02])thinWay(x,14.21,x,27.81,gray);
 for(const z of [13.74,26.93])thinWay(4.42,z,24.55,z,moss);
 for(let i=0;i<9;i++){thinWay(3.75+i*.69,12.3,3.75+i*.69+.41,12.3,trim);}
 // Streetside waiting shelters, each with a warm panel under the raised roof.
 function bench(x,z,len,rot=0){
  const g=group(x,0,z,geom);g.rotation.y=rot;
  for(let j=0;j<4;j++)box(timber,len,.061,.123,0,.48,-.18+j*.128,g);
  for(const d of [-.38,.38])for(const e of [-.15,.16])box(dark,.075,.47,.088,len*d,.234,e,g);
  for(let j=0;j<3;j++)box(beam,len,.089,.071,0,.68+j*.118,.24,g);
  for(const x of [-.41,.41])box(iron,.065,.48,.071,len*x,.70,.28,g);
 }
 bench(-2.79,17.85,3.23,Math.PI/2);
 bench(-2.79,23.30,2.06,Math.PI/2);
 bench(24.55,17.69,3.51,-Math.PI/2);
 bench(24.47,21.80,2.68,-Math.PI/2);
 const sloped=(m,x,z,length,d,rotation)=>{
  const o=b(m,d,.122,length,x,3.11,z);o.rotation.z=rotation;return o;
 };
 for(const [z,len] of [[17.84,4.9],[23.29,3.72]]){
  for(const zz of [z-len*.455,z+len*.455]){
   for(const x of [-3.26,-1.80])b(iron,.084,3.09,.085,x,1.545,zz);
   b(beam,1.57,.086,.13,-2.55,2.92,zz);
  }
  sloped(patina,-2.53,z,len,1.82,-.071);
  for(let i=0;i<6;i++)b(beam,.030,.051,len,-3.30+i*.305,3.178-(i*.021),z);
  for(const zz of [z-.82,z+.82]){
   b(dark,.278,.059,.39,-2.35,2.946,zz);
   b(glow,.221,.027,.332,-2.35,2.912,zz);
  }
 }
 const lightPositions=[];
 const lanterns=group(0,0,0,geom);lanterns.name='Meydan fenerleri';const lanternSpots=[];
 function lantern(x,z,{light=false,dir=1}={}){
  const lc=(m,w,h,d,x,y,z)=>cyl(m,w,h,d,x,y,z,lanterns,false),lb=(m,w,h,d,x,y,z)=>box(m,w,h,d,x,y,z,lanterns,false),le=(m,w,h,d,x,y,z)=>ell(m,w,h,d,x,y,z,lanterns,false);
  lanternSpots.push({x,z,dir});
  lc(dark,.061,2.99,.061,x,1.51,z);
  lc(iron,.136,.139,.136,x,.075,z);
  lb(dark,.42,.069,.064,x+dir*.175,3.025,z);
  lc(bronze,.155,.043,.155,x+dir*.346,2.947,z);
  le(glow,.114,.076,.112,x+dir*.346,2.874,z);
  lc(iron,.132,.041,.132,x+dir*.346,2.815,z);
  if(light&&!cpu){
   lightPositions.push({x:x+dir*.34,y:2.82,z,power:9.4});
  }
 }
 for(const [x,z,light,dir] of [[-3.0,12.0,true,1],[3.57,10.93,false,-1],[6.47,11.42,false,1],[11.71,11.62,true,1],[18.2,11.55,false,1],[24.90,13.40,true,-1],[24.83,24.40,false,-1],[-2.95,26.10,true,1],[13,27.71,true,-1]])lantern(x,z,{light,dir});
 // Kiosk faces square; closed shutters maintain the walkable boundary.
 const x=20.65,z=26.17;
 b(plaster,4.89,2.60,2.89,x,1.301,z);
 b(gray,4.98,.297,2.96,x,.149,z);
 b(beam,5.02,.141,3.05,x,2.641,z);
 b(terra,5.08,.095,1.79,x,2.808,z-.69).rotation.x=-.226;
 b(terra,5.08,.095,1.79,x,2.808,z+.69).rotation.x=.226;
 b(bronze,5.13,.082,.102,x,3.028,z);
 b(iron,4.61,.086,.16,x,2.248,z-1.48);
 const awning=b(moss,4.63,.082,.82,x,2.265,z-1.82);awning.rotation.x=-.094;
 for(let j=0;j<8;j++)if(j%2===0){
  const o=b(trim,.55,.031,.81,x-2.018+j*.574,2.316,z-1.822);o.rotation.x=-.094;
 }
 for(const zz of [z-.82,z+.81])for(const s of [-1,1])b(trim,.085,2.08,.13,x+s*2.39,1.18,zz);
 for(const xx of [x-1.47,x+.80]){
  b(beam,1.20,.89,.055,xx,1.575,z-1.47);
  b(moss,1.065,.753,.082,xx,1.584,z-1.508);
  for(let i=0;i<7;i++)b(iron,1.043,.033,.060,xx,1.273+i*.096,z-1.559);
  b(trim,1.27,.075,.133,xx,1.090,z-1.49);
 }
 b(dark,.71,1.85,.061,x+.08,1.06,z-1.51);
 b(timber,.62,1.73,.074,x+.083,1.06,z-1.55);
 b(bronze,.096,.039,.071,x+.262,1.12,z-1.608);
 b(dark,2.51,.281,.083,x,2.419,z-1.489);
 if(!cpu){
  const cv=document.createElement('canvas');cv.width=512;cv.height=80;
  const a=cv.getContext('2d');a.fillStyle='#233938';a.fillRect(0,0,512,80);a.strokeStyle='#8c856f';a.lineWidth=3;a.strokeRect(9,8,494,64);
  a.textAlign='center';a.font='600 33px Georgia';a.fillStyle='#e3cfaa';a.fillText('İSKELE BÜFESİ',256,51);
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
  const display=new T.Mesh(new T.PlaneGeometry(2.46,.25),new T.MeshBasicMaterial({map:tex}));
  display.rotation.y=Math.PI;display.position.set(x,2.419,z-1.539);geom.add(display);
 }
 for(const xx of [x-2.03,x+2.03]){b(iron,.089,.074,.23,xx,2.634,z-1.56);e(glow,.073,.110,.074,xx,2.539,z-1.66);}
 if(!cpu)lightPositions.push({x,y:2.58,z:z-2.1,power:8.2});
 // A navigation landmark visible from the new arrival point.
 c(dark,.067,2.44,.067,3.57,1.22,13.28);
 b(beam,1.74,.316,.089,3.57,2.244,13.28);
 b(patina,1.66,.264,.092,3.57,2.244,13.288);
 if(!cpu){
  const cv=document.createElement('canvas');cv.width=448;cv.height=82;
  const a=cv.getContext('2d');a.fillStyle='#3a554e';a.fillRect(0,0,448,82);
  a.strokeStyle='#baa789';a.lineWidth=3;a.strokeRect(8,7,432,68);a.fillStyle='#edddbc';
  a.beginPath();a.moveTo(44,41);a.lineTo(74,22);a.lineTo(74,34);a.lineTo(106,34);a.lineTo(106,48);a.lineTo(74,48);a.lineTo(74,60);a.closePath();a.fill();
  a.font='600 32px Georgia';a.fillText('GİŞE · İSKELE',131,53);
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
  const sign=new T.Mesh(new T.PlaneGeometry(1.61,.250),new T.MeshBasicMaterial({map:tex}));
  sign.position.set(3.57,2.245,13.345);geom.add(sign);
 }
 function planter(x,z,w,d){
  b(gray,w,.45,d,x,.239,z);b(stone,w+.075,.062,d+.076,x,.481,z);
  b(earth,w-.12,.026,d-.11,x,.518,z);
  for(let i=0;i<5;i++){
   const f=(i-2)*w*.153,h=.125+rng(i,z)*.164;
   e(i%2?moss:patina,w*.154,h,d*.23,x+f,.55+h*.43,z+(rng(z,i)-.5)*d*.28);
  }
 }
 for(const [px,pz,pw,pd] of [[2.65,26.82,2.06,.93],[15.94,26.69,1.39,.93],[23.14,27.16,1.03,.99]])planter(px,pz,pw,pd);
 for(const [px,pz] of [[-2.42,14.05],[24.80,15.23],[24.91,25.39]]){
  c(gray,.24,.51,.24,px,.255,pz);e(dark,.245,.056,.244,px,.506,pz);
  b(iron,.28,.068,.20,px,.472,pz-.112);
 }
 const lights=cpu?[]:Array.from({length:3},()=>{
  const l=new T.PointLight('#ffce9b',0,7.55,1.90);scene.add(l);return l;
 });
 let lastKey='';
 return {root:geom,lanterns,lanternSpots,lightPositions,light(camera){
  if(!lights.length)return;
  const c=camera.position,key=Math.floor(c.x/2)+'/'+Math.floor(c.z/2);
  if(key===lastKey)return;lastKey=key;
  const ranked=lightPositions.map(p=>[p,(p.x-c.x)**2+(p.z-c.z)**2]).sort((a,b)=>a[1]-b[1]);
  lights.forEach((l,i)=>{const [p,d]=ranked[i];l.position.set(p.x,p.y,p.z);l.intensity=d<320?p.power:0;});
 }};
}
