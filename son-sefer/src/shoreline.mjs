import * as T from 'game:vendor/three.module.js';
import {seawallX,coastHill,LANDMARKS,COAST_LIGHTS} from 'game:shore-layout.mjs';

// Distant architecture is real geometry grouped by shoreline segment and material;
// independent offsets and heights keep a physical layered profile as the view moves.
const rnd=(a,b=0)=>{const h=Math.sin(a*157.71+b*71.27)*43758.54;return h-Math.floor(h);};
export function shoreScene(scene,cpu){
 const sw={
  quay:'#4a5355',stairs:'#78756a',wet:'#3f5155', coping:'#7a796f',
  ash:'#6e7771',pale:'#828279',plaster:'#918473',warm:'#8e6b5c',cold:'#687a7d',wood:'#746b5d',green:'#546563',
  red:'#63514e',brown:'#4f4c48',slate:'#54626b',lead:'#5b666b',minaret:'#a39e87',
  curtains:'#8e7b5f',edge:'#424e51',dark:'#354b56',hills:'#354d56',tree:'#344d48',tree2:'#45564b',
  amber:'#e5a161',soft:'#f7c487',cool:'#a2b5bb'
 };
 const mats=Object.fromEntries(Object.entries(sw).map(([k,c])=>[k,new T.MeshStandardMaterial({
  color:c,roughness:.95,side:T.DoubleSide,
  ...(k==='amber'||k==='soft'||k==='cool'?{emissive:c,emissiveIntensity:k==='amber'?1.56:k==='soft'?.92:.38}:{})
 })]));
 if(!cpu){
  for(const [k,m] of Object.entries(mats)){
   if(['amber','soft','cool'].includes(k))continue;
   m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 coastSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ncoastSurface=(modelMatrix*vec4(position,1.0)).xyz;');
    shader.fragmentShader=`varying vec3 coastSurface;
     float mineral(vec3 v){return fract(sin(dot(v,vec3(51.71,183.31,317.61)))*43751.571);}
     float plasterNoise(vec3 p){
      float a=max(length(dFdx(p)),length(dFdy(p)));
      return (mineral(floor(p))-.5)*(1.-smoothstep(.27,.94,a));
     }
    `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     vec3 q=coastSurface;
     float plasterVariation=plasterNoise(q*1.33)*.17+plasterNoise(q*4.36)*.15+.044*sin(q.z*2.33+q.y*1.5);
     float runoff=smoothstep(.50,.98,sin(q.z*13.4+.28*sin(q.y*.6)))*smoothstep(.3,.85,sin(q.y*.43+q.x*.79));
     diffuseColor.rgb*=.95+plasterVariation-runoff*.081;
    `);
   };
  }
 }
 const box=new T.BoxGeometry(1,1,1), facade=new T.PlaneGeometry(1,1),baseCylinder=new T.CylinderGeometry(.84,1,1,cpu?5:9),
  crownGeo=new T.IcosahedronGeometry(1,cpu?0:1),cone=new T.ConeGeometry(1,1,cpu?6:12), ball=new T.SphereGeometry(1,cpu?6:12,cpu?4:7),
  dome=new T.SphereGeometry(1,cpu?9:22,cpu?4:9,0,2*Math.PI,0,Math.PI*.5);
 const ridge=new T.BufferGeometry();
 ridge.setAttribute('position',new T.Float32BufferAttribute([
  -.5,0,-.5,.5,0,-.5,-.5,0,.5,.5,0,.5,-.39,1,0,.39,1,0
 ],3));ridge.setIndex([0,4,1,1,4,5,2,3,4,3,5,4,0,2,4,1,5,3,0,1,2,2,1,3]);ridge.computeVertexNormals();
 const mx=new T.Matrix4(),normalMx=new T.Matrix3(), euler=new T.Euler(),quat=new T.Quaternion(),
 p=new T.Vector3(),n=new T.Vector3(),pos=new T.Vector3(),scale=new T.Vector3();
 const buffers=new Map(); let layer=0,sector=0;
 function append(geo,k,x,y,z,sx,sy,sz,angle=0){
  const key=[sector,layer,k].join('|');let b=buffers.get(key);
  if(!b){b={k,layer,sector,p:[],n:[]};buffers.set(key,b);}
  mx.compose(pos.set(x,y,z),quat.setFromEuler(euler.set(0,angle,0)),scale.set(sx,sy,sz));normalMx.getNormalMatrix(mx);
  const a=geo.attributes.position,nn=geo.attributes.normal,idx=geo.index;
  for(let i=0;i<(idx?.count??a.count);i++){
   const j=idx?idx.array[i]:i;
   p.fromBufferAttribute(a,j).applyMatrix4(mx);n.fromBufferAttribute(nn,j).applyMatrix3(normalMx).normalize();
   b.p.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z);
  }
 }
 const bx=(k,w,h,d,x,y,z,r=0)=>append(box,k,x,y,z,w,h,d,r);
 const west=(k,w,h,x,y,z)=>append(facade,k,x,y,z,w,h,1,-Math.PI/2);
 const cyl=(k,w,h,d,x,y,z)=>append(baseCylinder,k,x,y,z,w,h,d);
 const outline=(k,points)=>{
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));g.computeVertexNormals();append(g,k,0,0,0,1,1,1);g.dispose();
 };
 const zMin=cpu?-81:-131,zMax=cpu?78:111;
 // Tidal stonework follows the curvature. Thin top and lower wet course read
 // separately, without paving joining the navigable geometry.
 for(let z=zMin;z<zMax;z+=cpu?4:2.45){
  sector=Math.floor(z/36);layer=-2.20;
  const end=Math.min(zMax,z+(cpu?4:2.45)),center=(z+end)/2,w0=seawallX(z),w1=seawallX(end),x=(w0+w1)*.5;
  const strip=(k,y0,y1,d=0)=>outline(k,[[w0+d,y0,z],[w0+d,y1,z],[w1+d,y0,end],[w1+d,y0,end],[w0+d,y1,z],[w1+d,y1,end]]);
  strip('wet',-.80,-.22);
  strip(Math.round(rnd(z,9)*5)%4===0?'edge':'quay',-.22,.63,.04);
  strip('coping',.63,.77,-.08);
  outline('stairs',[[w0-.09,.77,z],[w0+3.1,.77,z],[w1-.09,.77,end],[w0+3.1,.77,z],[w1+3.1,.77,end],[w1-.09,.77,end]]);
  if(!cpu){
   if(rnd(z,73)>.19)bx('wet',.042,.61,.045,x-.016,.26,center);
   if(rnd(z,22)>.36)bx('wet',.027,.034,1.25,x-.018,.21,center+.30);
  }
  if(!cpu&&rnd(z,2)>.85)cyl('edge',.21,.29,.21,x+.13,.9,center);
 }
 // Land is a curved stepped hillside, with an uninterrupted dark shape behind
 // rooftops. There are no painted or duplicated apartment silhouettes here.
 const bands=[1.6,7,13,22,34,49,65],step=cpu?8:4;
 for(let row=0;row<bands.length-1;row++)for(let z=zMin;z<zMax;z+=step){
  sector=Math.floor(z/36);layer=-2.18;
  const end=Math.min(zMax,z+step);
  const [a,b]=[bands[row],bands[row+1]],v=(d,x)=>[seawallX(x)+d,coastHill(x,d)-.35,x];
  outline(row>=4?'hills':'quay',[v(a,z),v(b,z),v(a,end),v(b,z),v(b,end),v(a,end)]);
 }
 const walls=['plaster','ash','warm','cold','wood','green','pale'];
 const roofs=['red','brown','slate','red','brown'];
 function house(z,shift,idx,back=false){
  const d=2.75+rnd(idx,12)*2.25,w=2.15+rnd(idx,3.22)*2.75;
  const floors=2+Math.floor(rnd(idx,22.8)*(back?3.8:2.4)),h=floors*(.79+rnd(idx,71)*.27);
  const x=seawallX(z)+shift,base=coastHill(z,shift)-.18;
  const wall=walls[Math.floor(rnd(idx,10.94)*walls.length)], roof=roofs[Math.floor(rnd(idx,.12)*roofs.length)];
  layer=-2.06;sector=Math.floor(z/36);
  bx(wall,d,h,w,x,base+h*.5,z);
  if(back&&cpu)return;
  const cap=roof==='slate'&&rnd(idx,26.8)<.52;
  if(cap){bx(roof,d+.22,.12,w+.18,x,base+h+.04,z);bx('ash',d+.19,.20,.14,x,base+h+.14,z+w/2);}
  else append(ridge,roof,x,base+h-.035,z,d+.30,.47+rnd(idx,18)*.58,w+.28,Math.PI/2);
  bx('edge',d+.085,.11,w+.075,x,base+h-.065,z);
  if(!cpu&&!back&&rnd(idx,64)>.28)bx(roof,.26,.54,.28,x+.37,base+h+.57,z+w*.35);
  if(!cpu||!back){
   const rows=back?2:floors,cols=w>3.35?3:2;
   for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
    const z1=z+((j+.5)/cols-.5)*w*.80,y=base+.55+(i+.08)*h/floors,front=x-d*.5;
    west('edge',.34,.49,front-.029,y,z1);
    const on=rnd(idx*17+i,j*2.4)>(back?.78:i===0?.34:.65);
    if(on){west(i===0?'soft':rnd(i,idx)>.74?'cool':'amber',.259,.36,front-.048,y+.014,z1);if(!cpu)west('edge',.025,.36,front-.068,y+.013,z1);}
    if(!cpu&&!back)bx('pale',.10,.045,.46,front-.035,y-.25,z1);
   }
  }
  if(!back&&rnd(idx,5.11)>.59){
   bx('edge',.08,1.00,.49,x-d/2-.047,base+.49,z+.18);
   if(!cpu){
    const v=w*.60,y=base+.90,z1=z-w*.1;
    bx('green',.59,.095,v,x-d/2-.24,y,z1);
    for(let i=0;i<6;i++)if(i%2===0)bx('wood',.57,.018,v/6,x-d/2-.25,y+.051,z1+(i-2.5)*v/6);
   }
  }
 }
 // Keep both landmark forecourts readable and silhouettes free of random buildings.
 for(let row=0;row<(cpu?2:3);row++){
  let i=0;
  for(let z=zMin+(row?4:1);z<zMax;){
   const index=i+row*137,skip=Math.abs(z-LANDMARKS.upperZ)<(row===0?11:row===1?12:9)||Math.abs(z-LANDMARKS.lowerZ)<(row===0?7:row===1?8:0);
   if(!skip)house(z,6+row*9.5+rnd(index,75)*2.1,index,row>0);
   z+=(cpu?6.8:4.95)+rnd(index,386)*3.3;i++;
  }
 }
 function steeple(x,y,z,h){
  const w=h*.029;
  bx('pale',w*3.4,h*.092,w*3.4,x,y+h*.046,z);
  cyl('minaret',w,h*.65,w,x,y+h*.37,z);
  cyl('coping',w*1.62,h*.038,w*1.62,x,y+h*.70,z);
  cyl('minaret',w*1.65,h*.029,w*1.65,x,y+h*.725,z);
  cyl('pale',w*.78,h*.16,w*.78,x,y+h*.801,z);
  append(cone,'lead',x,y+h*.936,z,w*.91,h*.118,w*.91);
  append(ball,'soft',x,y+h,z,w*.23,w*.23,w*.23);
 }
 function archedWindow(x,y,z,w,h,lit=true){
  bx('edge',.082,h*.72,w,x,y,z);
  append(dome,'edge',x,y+h*.357,z,.044,h*.22,w*.50);
  if(lit){
   bx('soft',.030,h*.58,w*.72,x-.051,y+.018,z);
   if(!cpu)bx('wood',.023,h*.583,w*.07,x-.072,y+.018,z);
  }
 }
 const z0=LANDMARKS.upperZ,x0=seawallX(z0)+11.7,y0=coastHill(z0,11.4)+.82;
 sector=Math.floor(z0/36);layer=-1.95;
 bx('quay',13.2,y0-.73,18.3,x0-1.17,(y0+.73)*.5,z0);
 for(let j=0;j<4;j++)bx('coping',.15,.121,17.2,x0-7.8,.85+j*(y0-.83)/4,z0);
 for(let j=0;j<4;j++)bx('stairs',1.42,.23,10.24+j*.43,x0-8.7-j*.65,y0-.34-j*.20,z0);
 bx('pale',10.5,4.7,11.8,x0,y0+2.35,z0);
 cyl('coping',4.88,.25,4.88,x0+.17,y0+4.83,z0);
 cyl('ash',4.25,.70,4.25,x0+.19,y0+5.15,z0);
 append(dome,'lead',x0+.19,y0+5.49,z0,4.36,2.69,4.36);
 for(const side of [-1,1]){
  cyl('pale',2.50,.22,2.52,x0+.02,y0+4.67,z0+side*4.51);
  append(dome,'slate',x0+.02,y0+4.76,z0+side*4.51,2.48,1.42,2.48);
  steeple(x0-1.75,y0,z0+side*7.4,11.72);
 }
 for(let j=0;j<5;j++){
  const z=z0+(j-2)*2.1;
  bx('ash',2.1,.20,2.08,x0-5.9,y0+3.21,z);
  append(dome,'lead',x0-5.9,y0+3.36,z,1.06,.73,1.06);
  archedWindow(x0-5.34,y0+1.62,z,.81,1.32,j!==2);
  if(j!==2)archedWindow(x0-5.31,y0+3.96,z,.62,.57,true);
  cyl('pale',.093,2.97,.093,x0-6.9,y0+1.49,z-1.015);
 }
 cyl('coping',.086,.60,.086,x0+.19,y0+8.29,z0);
 const z1=LANDMARKS.lowerZ,x1=seawallX(z1)+3.38,y1=.70;
 sector=Math.floor(z1/36);
 bx('ash',5.3,2.62,5.55,x1,y1+1.32,z1);
 cyl('coping',2.57,.26,2.57,x1,y1+2.70,z1);
 append(dome,'lead',x1,y1+2.81,z1,2.48,1.59,2.48);
 steeple(x1+.9,y1,z1-3.5,7.66);
 for(const off of [-1.39,1.40])archedWindow(x1-2.68,y1+1.23,z1+off,.53,.96,true);
 bx('pale',3.12,2.08,2.63,x1+.71,y1+1.01,z1+4.01);
 append(dome,'slate',x1+.71,y1+2.10,z1+4.01,1.39,.85,1.31);
 bx('coping',.25,.72,11.80,x1-2.51,y1+.40,z1+1.24);
 // Lamp models and reflection share the same immutable anchors.
 for(const [x,z] of COAST_LIGHTS){
  sector=Math.floor(z/36);layer=-1.86;
  cyl('edge',.069,2.32,.069,x+.65,1.92,z);
  bx('edge',.36,.052,.11,x+.53,3.04,z);
  append(ball,'soft',x+.40,2.96,z,.12,.162,.12);
  if(!cpu){
   // One depth-tested light pool, no additional per-pixel PointLights.
   const geo=new T.CircleGeometry(1,12);geo.rotateX(-Math.PI/2);
   const positions=geo.attributes.position,colors=[];
   for(let i=0;i<positions.count;i++)colors.push(...(i===0?[.61,.31,.12]:[0,0,0]));
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   const pool=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,depthWrite:false,transparent:true,blending:T.AdditiveBlending,opacity:.56,fog:true}));
   pool.position.set(x+1.1,.781,z);pool.scale.set(.58,1,1.38);scene.add(pool);
  }
 }
 for(let i=0;i<(cpu?27:68);i++){
  const z=zMin+1+rnd(i,817)*(zMax-zMin-2), d=3+rnd(i,325)*40;
  if(Math.abs(z-z0)<9&&d<20||Math.abs(z-z1)<6&&d<7)continue;
  sector=Math.floor(z/36);layer=-1.90;
  const s=.62+rnd(i,98)*1.55,x=seawallX(z)+d,y=coastHill(z,d)-.16;
  if(!cpu)cyl('edge',.058*s,.83*s,.058*s,x,y+.43*s,z);
  append(crownGeo,i%4?'tree':'tree2',x,y+s*1.21,z,s*.50,s*.61,s*.51);
  if(!cpu)append(crownGeo,'tree',x+s*.31,y+s*1.19,z+s*.26,s*.37,s*.58,s*.43);
 }
 let triangles=0;
 const root=new T.Group();scene.add(root);
 for(const buf of buffers.values()){
  const g=new T.BufferGeometry(),sz=buf.sector*36+18,ox=seawallX(sz)+12;
  for(let i=0;i<buf.p.length;i+=3){buf.p[i]-=ox;buf.p[i+2]-=sz;}
  g.setAttribute('position',new T.Float32BufferAttribute(buf.p,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(buf.n,3));g.computeBoundingSphere();
  const mesh=new T.Mesh(g,mats[buf.k]);mesh.position.set(ox,0,sz);mesh.userData.layer=buf.layer;mesh.userData.coast=true;root.add(mesh);
  triangles+=buf.p.length/9;
 }
 return {root,triangles,batches:buffers.size};
}
