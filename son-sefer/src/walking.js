import * as T from 'game:vendor/three.module.js';
import { createSoftwareRenderer } from 'game:software-render.js';
import { newTrip, advanceTrip, passengerPose } from 'game:passenger-flow.mjs';
import { buildSalon } from 'game:salon.mjs';
import {pierTimber} from 'game:pier-timber.mjs';
import {finishFerry,weatheredMarinePaint} from 'game:ship-finish.mjs';
import {mountPlazaCrowd} from 'game:plaza-crowd.mjs';
import {plazaArt} from 'game:plaza-art.mjs';
import {cityScene} from 'game:city.mjs';
import {mountProps} from 'game:props.mjs';
import {instanceAll,mergeStatic} from 'game:scene-batches.mjs';
import {gpuInfo,setupPost,nightEnvironment,worldPBR,lightPools} from 'game:graphics.mjs';
import {LEVELS,startLevel,createController} from 'game:quality.mjs';
import {boardingArt} from 'game:boarding-art.mjs';
import {shoreScene} from 'game:shoreline.mjs';
import {addQuay} from 'game:service-quay.mjs';
import {mountHarborSky} from 'game:harbor-sky.mjs';
import {tuneWater,mooredLaunch} from 'game:harbor-water.mjs';
import { buildForecourt } from 'game:forecourt.mjs';
import { canStand, canSeeClue, zoneAt, QUAY_OPENING } from 'game:world-layout.mjs';
import { newFamily, advanceFamily, familyPose, actorAsset } from 'game:family-flow.mjs';
import { batchStatic } from 'game:scene-batches.mjs';
import { NEW_CASE, OBJECTS, record, verdict, objective, isWitnessHandoff } from 'game:case-rules.mjs';
import { newWitness, advanceWitness, witnessPose, WITNESS_BENCH } from 'game:witness-flow.mjs';
const $=id=>document.getElementById(id), world=$('world'), start=$('start');
try { init(); } catch(e) { console.error(e);start.textContent='Bu tarayıcı 3D sahneyi açamadı';$('entry').querySelector('p').textContent='Bu cihazda WebGL çalışmadı. 3D örneği başka bir tarayıcıda açabilir veya kısa vakayı oynayabilirsin.'; }
function init(){
const scene=new T.Scene();
scene.background=new T.Color('#1d3048');scene.fog=new T.FogExp2('#24394e',.0126);
let renderer;let cpu=false;
try { renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false}); }
catch { renderer=createSoftwareRenderer();cpu=true; }
renderer.setPixelRatio(Math.min(devicePixelRatio,1.55));renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.28;
renderer.shadowMap.enabled=!cpu&&!matchMedia('(pointer:coarse)').matches;renderer.shadowMap.type=T.PCFSoftShadowMap;world.append(renderer.domElement);
const camera=new T.PerspectiveCamera(61,innerWidth/innerHeight,.055,175);camera.rotation.order='YXZ';
const gpu=cpu?{name:'canvas',software:true,strong:false}:gpuInfo(renderer);
const mobileDevice=matchMedia('(pointer:coarse)').matches&&innerWidth<1100;
let post=null,quality=null;
if(!cpu){try{post=setupPost({renderer,scene,camera});}catch(e){console.warn('Son işleme kapalı',e);}
 const s0=startLevel(gpu,{mobile:mobileDevice});
 quality=createController({gpuName:gpu.name,...s0,apply:l=>{const L=LEVELS[l];if(post)post.setLevel(L);else renderer.setPixelRatio(L.ratio(devicePixelRatio));renderer.shadowMap.needsUpdate=true;}});
 if(new URLSearchParams(location.search).has('tanilama'))globalThis.__quality=quality,globalThis.__qualityLog=[];
 nightEnvironment({renderer,scene,src:globalThis.offlineAsset('ui/gokyuzu_gece.webp'),intensity:.5});}
const START_YAW=-.32;
let yaw=START_YAW,pitch=-.055,playing=false,inspecting=false,near=null,bob=0,drag=null,mouseAnchor=null,last=performance.now();
const point=new T.Vector3(),vdir=new T.Vector3(),targetVec=new T.Vector3(),gazeVec=new T.Vector3();
const base=new T.Vector3(5.72,1.66,24.34),pos=base.clone(),view=new T.Vector3(),viewTarget=new T.Vector3();
let updateActor=null, frame=0, avg=.016;
const detailLight=new T.PointLight("#ffe4cf",0,3.3,1.75);scene.add(detailLight);
const debug=new URLSearchParams(location.search).has("tanilama");
if(debug)globalThis.__scene=scene;
if(debug)Object.defineProperty(globalThis,'__fr',{get(){camera.updateMatrixWorld();return new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));}});
if(debug)globalThis.__measure=()=>{renderer.info.autoReset=false;renderer.info.reset();if(post)post.render(0);else renderer.render(scene,camera);const r=renderer.info.render;return {calls:r.calls,tris:r.triangles};};
if(debug)globalThis.__dev={get pos(){return pos},set(x,z,y,p=-.05){pos.x=x;pos.z=z;yaw=y;pitch=p;},get file(){return file},get near(){return near?.id},examine:()=>examine()};
const clock={value:0}, people=[], clues=[], collisions=[];
let file=NEW_CASE(),family=newFamily(),witness=newWitness();
let rng=42982;const random=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/4294967296);
const made={};const mat=(c,r=.8,metal=0)=>made[c+'|'+r+'|'+metal]??=(new T.MeshStandardMaterial({color:c,roughness:r,metalness:metal}));
const emissive=(c,i=1)=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,roughness:.55});
const boxG=new T.BoxGeometry(1,1,1), sphereG=new T.SphereGeometry(1,14,10), cylinderG=new T.CylinderGeometry(1,1,1,12), taperedG=new T.CylinderGeometry(.78,1,1,12);
const shape=(geo,m,w,h,d,x=0,y=0,z=0,parent=scene,shadow=false)=>{
 const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=shadow;o.receiveShadow=shadow;parent.add(o);return o;
};
const box=(...a)=>shape(boxG,...a), ell=(...a)=>shape(sphereG,...a), cyl=(...a)=>shape(cylinderG,...a), group=(x,y,z,g=scene)=>{let p=new T.Group();p.position.set(x,y,z);g.add(p);return p;};
const concrete=mat('#536072',.78), deckMat=cpu?mat('#817565') : worldPBR({name:'ahsap',size:2.6,axis:'zx',color:'#c9c2b6',puddles:.55});
const wood=mat('#6d5345',.81), darkWood=mat('#44352d'), pillar=mat('#303c3d',.58,.2), brass=mat('#a78055',.58,.33), ivory=mat('#c2c7ba'), railing=mat('#404f55',.56,.38), black=mat('#152431',.54,.18);
const bulbs=emissive('#ffd2a0',2.7), cabinGlow=emissive('#efc590',.52), distantGlow=emissive('#cda779',.47);
scene.add(new T.HemisphereLight('#e1e8fc','#697586',2.1));
const skylinePath=globalThis.offlineAsset('scenery/bosphorus.webp');
let paintSky=null;
if(cpu)renderer.setSky(skylinePath);
else paintSky=mountHarborSky(scene,skylinePath);
const light=new T.DirectionalLight('#99bee7',1.15);light.position.set(-6,13,11);light.castShadow=renderer.shadowMap.enabled;
Object.assign(light.shadow.camera,{left:-17,right:17,top:25,bottom:-25,near:1,far:54});light.shadow.mapSize.set(1024,1024);light.shadow.normalBias=.025;light.shadow.bias=-.0002;scene.add(light);scene.add(light.target);light.target.position.z=-11;
if(cpu){
  for(let j=0;j<17;j++){for(let i=0;i<13;i++){
    const shades=['#6c6254','#73685a','#807366','#6e665b','#776d5d','#736458'];
    const tile=box(mat(shades[(j*3+i*5+i*j)%shades.length]),.56,.024,1.926,-3.43+i*.57,-.01,5.48-j*1.943);
    tile.userData.ground=true;tile.userData.layer=-1;
  }}
}else{
  const ground=box(deckMat,7.4,.28,33,.0,-.14,-10.1);ground.receiveShadow=true;
}
if(!cpu)box(concrete,6.2,.58,32,-.1,-.54,-10.2);
const pierRail=group(0,0,0);pierRail.name='İskele korkuluğu';
const railPiece=(lo,hi)=>{
 if(hi-lo<.035)return;
 const z=(lo+hi)*.5;
 box(railing,.12,.10,hi-lo,3.63,.99,z,pierRail);box(railing,.07,.06,hi-lo,3.63,.58,z,pierRail);box(railing,.045,.045,hi-lo,3.63,.24,z,pierRail);
};
const railPost=z=>{box(pillar,.15,1.19,.15,3.63,.57,z,pierRail,true);ell(brass,.11,.10,.11,3.63,1.18,z,pierRail);};
for(let z=5.7;z>-27;z-=2.85){
 railPost(z);const from=z-2.85,to=z+.017;
 if(z===5.7){railPiece(from,QUAY_OPENING.minZ);railPiece(QUAY_OPENING.maxZ,to);railPost(QUAY_OPENING.minZ);railPost(QUAY_OPENING.maxZ);}
 else if(z-1.36<-4.9&&z-1.36>-7.1)railPiece(z-2.85,z-1.40);
 else railPiece(from,to);
}


const pierRoof=group(0,0,0);pierRoof.name='İskele çatısı';
for(const z of [3.8,-2.5,-8.7,-14.8,-21.1]){
 box(pillar,.26,3.87,.26,-2.82,1.94,z,pierRoof,true);
 box(darkWood,.40,.30,.42,-2.82,.15,z,pierRoof);
 box(brass,.30,.12,.31,-2.82,2.84,z,pierRoof);
 const beam=box(pillar,.19,.23,4.9,-.8,3.36,z,pierRoof);beam.rotation.y=Math.PI/2;
 const brace=box(pillar,.14,1.03,.14,-2.46,3.08,z,pierRoof);brace.rotation.z=-.6;
}
box(darkWood,4.92,.18,31.3,-1.18,3.65,-10.03,pierRoof,true);
for(let i=0;i<6;i++)box(wood,.065,.09,31.23,-3.5+i*.79,3.53,-10.03,pierRoof);
for(const z of [1,-5.1,-11.4,-17.7,-23.6]){
 cyl(brass,.20,.17,.20,-.92,3.37,z,pierRoof);
 ell(bulbs,.16,.085,.16,-.92,3.21,z,pierRoof);
 const L=new T.PointLight('#ffd4a6',17,11.5,1.7);L.position.set(-.92,3.01,z);scene.add(L);
}
const pierBenches=[];
function bench(x,z){
 const g=group(x,0,z);pierBenches.push(g);collisions.push({x,z,hx:.48,hz:1.04});
 for(let j=0;j<4;j++)box(wood,.142,.071,1.91,-.22+j*.15,.49,0,g,true);
 for(const t of [-.77,.77]){
  box(pillar,.55,.06,.11,.02,.43,t,g);box(pillar,.08,.41,.09,-.17,.23,t,g);box(pillar,.08,.41,.09,.17,.23,t,g);
  box(pillar,.09,.45,.07,-.24,.70,t,g);
 }
 for(let j=0;j<3;j++)box(wood,.064,.095,1.91,-.25,.66+.11*j,0,g,true);
}
bench(WITNESS_BENCH.x,WITNESS_BENCH.z);bench(-2.11,-13.1);bench(-2.16,-21.6);
const kiosk=group(-2.27,0,-17.62);collisions.push({x:-2.37,z:-17.62,hx:.74,hz:1.22});
box(mat('#4e6059'),1.58,2.56,2.79,-.52,1.28,0,kiosk,true);box(ivory,1.65,.18,2.9,-.52,2.66,0,kiosk);
for(const z of [-.81,.21,.88]){box(pillar,.035,.82,.70,.28,1.88,z,kiosk);box(cabinGlow,.039,.65,.54,.30,1.9,z,kiosk);box(brass,.047,.042,.54,.32,1.87,z,kiosk);}
box(wood,.48,.09,2.57,.51,1.22,0,kiosk,true);
for(const z of [-.22,.20,.62])box(ivory,.237,.013,.17,.56,1.27,z,kiosk);

const trimPaint=mat('#b4a27d',.78), brassDark=mat('#746047',.57,.38), aged=mat('#86705a',.72);
for(const z of [-1.18,1.18])box(trimPaint,.025,.89,.058,.313,1.89,z,kiosk);
for(const y0 of [1.44,2.34])box(trimPaint,.023,.049,2.51,.313,y0,0,kiosk);
for(let i=0;i<12;i++){
 const zz=-1+i*.10;
 cyl(i%3===0?ivory:mat('#c9a17d'),.032,.10,.032,.56,1.32,zz,kiosk);
}
for(const z0 of [-24,-8.56,-.18]){
 const beam=group(-2.93,0,z0);
 box(pillar,.22,.50,.22,0,.25,0,beam);
 ell(brassDark,.115,.057,.113,0,.51,0,beam);
}
for(const z0 of [-5.1,-11.4,-17.7]){
 const p=group(-2.72,0,z0);
 box(aged,.07,.54,.395,0,2.06,0,p);
 box(pillar,.071,.46,.32,.018,2.06,0,p);
 for(let k=0;k<4;k++)box(ivory,.072,.014,.21-k*.028,.034,2.18-k*.069,0,p);
}
const harborSign=group(-.80,0,-5.67);
box(aged,.95,.32,.07,0,3.01,0,harborSign,true);box(black,.89,.251,.08,0,3.012,0,harborSign);
const signCanvas=document.createElement('canvas');signCanvas.width=384;signCanvas.height=112;
const sc=signCanvas.getContext('2d');sc.fillStyle='#18232a';sc.fillRect(0,0,384,112);sc.strokeStyle='#a58d68';sc.lineWidth=3;sc.strokeRect(8,9,368,94);sc.font='600 38px Georgia';sc.fillStyle='#efdcb8';sc.textAlign='center';sc.fillText('VAPUR İSKELESİ',192,69);
if(!cpu){const t=new T.CanvasTexture(signCanvas);t.colorSpace=T.SRGBColorSpace;const plane=new T.Mesh(new T.PlaneGeometry(.867,.232),new T.MeshBasicMaterial({map:t}));plane.position.set(0,3.012,.042);harborSign.add(plane);}
const shelf=group(8.96,0,-7.57);collisions.push({x:9.12,z:-7.57,hx:.43,hz:.71});
shelf.rotation.y=Math.PI/2;
box(pillar,.71,.07,1.39,0,.52,0,shelf,true);box(wood,.77,.085,1.40,0,.29,0,shelf,true);
for(const x of [-.29,.29])for(const z of [-.61,.61])box(pillar,.065,.55,.062,x,.26,z,shelf);
box(brass,.53,.032,.012,-.10,.56,.704,shelf);box(pillar,.05,1.08,.05,-.30,.53,.62,shelf);
const lampLight=new T.PointLight('#f2b27e',10,7,1.6);lampLight.position.set(8.9,2.2,-7.8);scene.add(lampLight);
const pierBollards=group(0,0,0);
for(const z of [-11.6,-16.9,-24.5]){
 box(railing,.19,.42,.19,3.32,.21,z,pierBollards);
 ell(pillar,.16,.085,.15,3.32,.44,z,pierBollards);
 const cab=group(3.0,.19,z,pierBollards);for(let i=0;i<4;i++)ell(mat('#7c7062'),.145,.041,.22,0,i*.056,0,cab);
}
function ferry(){
 let g=group(8.45,-.14,-15.1);
 const hullShape=new T.Shape();hullShape.moveTo(-1.6,7.55);hullShape.lineTo(-1.83,-7.55);hullShape.quadraticCurveTo(-1.3,-10.1,0,-10.9);hullShape.quadraticCurveTo(1.5,-10.05,1.83,-7.4);hullShape.lineTo(1.63,7.55);hullShape.quadraticCurveTo(1.55,9.4,0,9.95);hullShape.quadraticCurveTo(-1.4,9.4,-1.6,7.55);
 const eg=new T.ExtrudeGeometry(hullShape,{steps:1,depth:.63,bevelEnabled:true,bevelSegments:1,bevelSize:.095,bevelThickness:.13,curveSegments:8});
 const hull=new T.Mesh(eg,cpu?black:weatheredMarinePaint('#283844',{metalness:.22,roughness:.67}));hull.rotation.x=-Math.PI/2;g.add(hull);hull.position.y=-.65;
 const edge=hullShape.getPoints(cpu?5:14);
 for(const [top,bottom,color] of [[-.077,-.144,'#8f876b'],[-.31,-.48,'#364751']]){
  const verts=[];
  const write=(p,y)=>verts.push(p.x*1.047,y,-p.y*1.009);
  for(let i=0;i<edge.length;i++){
   const a=edge[i],b=edge[(i+1)%edge.length];if(a.distanceToSquared(b)<1e-8)continue;
   write(a,top);write(a,bottom);write(b,top);write(b,top);write(a,bottom);write(b,bottom);
  }
  const stripG=new T.BufferGeometry();stripG.setAttribute('position',new T.Float32BufferAttribute(verts,3));stripG.computeVertexNormals();
  const strip=new T.Mesh(stripG,new T.MeshStandardMaterial({color,roughness:.79,side:T.DoubleSide}));g.add(strip);
 }

 const cabinPaint=cpu?mat('#a5ad9d'):weatheredMarinePaint('#a8ad9c');
 box(wood,3.07,.11,16.1,0,.44,.15,g);box(cabinPaint,2.55,1.80,13.08,0,1.47,-.25,g,true);
 box(wood,2.72,.16,13.77,0,2.39,-.20,g);box(cabinPaint,2.08,1.34,8.95,0,3.08,-.63,g);box(cabinPaint,2.34,.13,9.38,0,3.81,-.72,g);
 for(let z=-6.0;z<6;z+=1.12){for(const sign of [-1,1]){box(black,.024,.71,.74,sign*1.282,1.52,z,g).userData.bias=-.22;box(cabinGlow,.03,.53,.57,sign*1.295,1.54,z,g).userData.bias=-.48;}}
 for(let z=-4.55;z<3.5;z+=1.17){for(const sign of [-1,1])box(cabinGlow,.05,.61,.68,sign*1.058,3.09,z,g).userData.bias=-.45;}
 for(let z=-7.5;z<=7.5;z+=1.04){box(railing,.075,.59,.075,-1.59,.73,z,g);box(railing,.075,.59,.075,1.59,.73,z,g);}
 box(railing,.057,.06,15.4,-1.59,1.02,0,g);box(railing,.057,.06,15.4,1.59,1.02,0,g);
 const flue=cyl(mat('#ac7952'),.35,1.47,.35,.06,4.42,-1.8,g);flue.rotation.x=.08;
 cyl(black,.365,.38,.365,.06,4.98,-1.84,g);cyl(black,.058,2.0,.058,0,4.56,-7.18,g);
 ell(bulbs,.12,.10,.10,0,5.55,-7.18,g);
 const ring=new T.Mesh(new T.TorusGeometry(.27,.066,8,24),mat('#ec7d55')); ring.rotation.y=Math.PI/2;ring.position.set(-1.43,1.2,2.7);g.add(ring);
 box(railing,2.7,.11,1.18,-3.07,.13,3.4,g);
 finishFerry(g,{cpu,box,cyl,ell,mat,emissive});
 let light2=new T.PointLight('#ffe0ac',14,12,1.9);light2.position.set(-2,2.8,.8);g.add(light2);
 return g;
}
const ship=ferry();
// Walkable gangway and aft observation deck, static volumes separated from the animated hull.
boardingArt({scene,cpu,box,cyl,ell,group,mat,emissive});
const bollard=group(9.46,0,-6.57);
cyl(pillar,.22,.12,.21,0,.07,0,bollard);
cyl(pillar,.10,.39,.10,0,.28,0,bollard);ell(brass,.16,.065,.16,0,.48,0,bollard);
const dinghy = new T.PointLight('#ffbf79',13,8,1.9);dinghy.position.set(8.25,2.2,-7.40);scene.add(dinghy);
for(const fx of [6.60,9.68]){cyl(railing,.043,2.32,.043,fx,1.16,-7.97);ell(bulbs,.08,.09,.08,fx,2.31,-7.97);}

let waterG=new T.PlaneGeometry(cpu?190:278,cpu?150:298,cpu?28:2,cpu?23:2);waterG.rotateX(-Math.PI/2);
const waterMat=new T.MeshStandardMaterial({color:'#183347',roughness:.39,metalness:.49,flatShading:true});
const water=new T.Mesh(waterG,waterMat);water.position.set(27,-.71,-25);water.userData.layer=-3;scene.add(water);
const wp=waterG.attributes.position;
if(!cpu)tuneWater(waterMat,clock);
const tender=mooredLaunch({cpu,scene,group,box,mat,emissive});
for(let j=0;j<(cpu?27:0);j++){
 const x=4.18+random()*15,z=3-random()*35;
 const shiny=new T.Mesh(new T.PlaneGeometry(.08+random()*.52,.10+random()*1.6),new T.MeshBasicMaterial({color:j%3===0?'#527f94':'#ac7751',transparent:true,opacity:.16+random()*.23,depthWrite:false}));
 shiny.rotation.x=-Math.PI/2;shiny.position.set(x,-.63,z);shiny.userData.layer=-2;scene.add(shiny);
}
// Preserve the seeded interior's appearance after retiring the random skyline.
for(let i=0;i<92;i++){
 random();random();const h=.50+random()*2.9;random();
 for(let n=0;n<Math.floor(h*2);n++)if(random()>.40)random();
}
const coast=shoreScene(scene,cpu);

const salon=buildSalon({cpu,scene,group,box,cyl,mat,emissive,random});
buildForecourt({cpu,scene,group,box,cyl,ell,mat,emissive});
addQuay({cpu,scene,group,box,cyl,ell,mat,emissive});
const square=plazaArt({cpu,scene,group,box,cyl,ell,mat,emissive});
const city=cityScene({cpu,scene});
if(!cpu)instanceAll(city.root,[city.streetRow,city.treeRow]);
if(!cpu){
 const pools=[...square.lightPositions.map(p=>({x:p.x,z:p.z,y:3})),...city.lampPositions.map(p=>({x:p.x,z:p.z,y:4.3})),
  ...[1,-5.1,-11.4,-17.7,-23.6].map(z=>({x:-.92,z,y:3.2}))];
 lightPools({scene,spots:pools});
}
clues.push({id:'ledger',label:'Emanet defteri',p:salon.ledger});

function citizen(c){
 const g=group(c.x,0,c.z1);g.scale.setScalar(c.size);
 const coat=mat(c.coat,.9), pants=mat(c.pants,.92), skin=mat(c.skin,.66), boot=mat('#262c31',.84), hair=mat(c.hair,.83), lining=mat(c.lining,.88), bagMat=mat('#5b4940',.8);
 ell(pants,.195,.115,.13,0,.83,0,g,true);ell(coat,.233,.40,.137,0,1.13,0,g,true);
 box(coat,.327,.33,.195,0,1.00,.007,g);ell(coat,.22,.132,.13,0,1.39,0,g,true);
 cyl(skin,.058,.14,.057,0,1.49,0,g);
 ell(skin,.086,.116,.092,0,1.635,-.013,g,true);
 ell(skin,.032,.032,.048,0,1.618,-.089,g);
 ell(skin,.021,.041,.028,-.083,1.632,-.012,g);ell(skin,.021,.041,.028,.083,1.632,-.012,g);
 ell(hair,.089,.081,.093,0,1.69,.002,g,true);
 ell(hair,.085,.050,.093,0,1.65,.039,g);
 if(c.cap){ell(lining,.105,.051,.108,0,1.695,-.010,g);box(lining,.169,.016,.097,0,1.669,-.098,g);}
 else {ell(lining,.087,.053,.079,0,1.479,-.009,g);box(lining,.108,.13,.038,.041,1.423,-.096,g);}
 box(lining,.018,.47,.019,0,1.16,-.125,g);
 const parts={legs:[],arms:[]};
 for(const side of [-1,1]){
  const arm=group(side*.204,1.378,.005,g);arm.rotation.z=-side*.10;
  ell(coat,.079,.115,.079,0,-.060,.001,arm,true);shape(taperedG,coat,.065,.28,.065,0,-.18,0,arm,true);
  const fore=group(0,-.267,0,arm);
  shape(taperedG,coat,.053,.205,.059,0,-.089,0,fore,true);ell(skin,.044,.061,.037,0,-.212,-.008,fore);
  const leg=group(side*.102,.828,0,g);shape(taperedG,pants,.072,.34,.072,0,-.169,0,leg,true);
  const calf=group(0,-.335,0,leg);shape(taperedG,pants,.059,.342,.060,0,-.157,0,calf,true);ell(boot,.064,.073,.128,0,-.353,-.045,calf,true);
  parts.legs.push([leg,calf]);parts.arms.push([arm,fore]);
 }
 if(c.pack){box(bagMat,.28,.33,.13,0,1.16,.198,g,true);ell(bagMat,.145,.071,.085,0,1.31,.19,g);}
 if(c.cross){const strap=box(bagMat,.034,.56,.016,0,1.20,-.124,g);strap.rotation.z=-.51;box(bagMat,.19,.20,.115,-.155,.93,-.09,g);}
 const p=new T.Vector3(c.x,1.43,c.z1);
 const actor={g,parts,c,p,offset:c.phase||0,index:people.length,trip:c.route?newTrip(c.route):null};
 if(actor.trip){
  const pose=passengerPose(actor.trip);
  g.position.set(pose.x,0,pose.z);g.rotation.y=pose.yaw;
  p.set(pose.x,1.48*c.size,pose.z);
 }
 people.push(actor);
 if(c.clue) clues.push({id:c.clue,label:c.label,p,actor});

}
const witnessStart=witnessPose(witness);
citizen({x:witnessStart.x,z1:witnessStart.z,z2:witnessStart.z,phase:.12,speed:.78,size:1.06,coat:'#4b5261',pants:'#313845',skin:'#d5ab94',hair:'#342821',lining:'#bd9781',cap:false,cross:true,pack:false,clue:'witness',label:'Topuzlu yolcu'});
citizen({x:-1.01,z1:-14.59,z2:-14.59,route:'stranger',phase:.38,speed:.71,size:.98,coat:'#826352',pants:'#3d414b',skin:'#b17f62',hair:'#30292a',lining:'#555361',cap:true,cross:false,pack:false,clue:'stranger',label:'Biletli yolcu'});
citizen({x:1.65,z1:1.78,z2:1.78,route:'deckPassenger',avatar:'guverte-yolcusu',phase:.21,speed:.94,walkRate:.82,size:1.02,coat:'#40545a',pants:'#343f48',skin:'#c6a08c',hair:'#40352e',lining:'#a98b64',cap:false,cross:false,pack:false});
citizen({x:-.31,z1:-22.68,z2:-22.68,route:'hallPassenger',avatar:'salon-yolcusu',phase:.62,speed:.83,walkRate:.72,size:.97,coat:'#6b525a',pants:'#3b3a46',skin:'#c5a189',hair:'#393132',lining:'#42373e',cap:false,cross:false,pack:false});
citizen({x:-1.11,z1:-18.67,z2:-18.67,stationary:true,phase:.19,speed:0,size:1.02,coat:'#36505a',pants:'#26343a',
 skin:'#be9479',hair:'#48413a',lining:'#8a927f',cap:true,clue:'sailor',label:'İskele görevlisi'});
citizen({x:.20,z1:-29.62,z2:-29.62,phase:.15,speed:.86,walkRate:.72,size:.98,coat:'#576271',pants:'#3b4250',skin:'#c19d84',hair:'#493b34',lining:'#706358',family:'guardian'});
citizen({x:.56,z1:-29.62,z2:-29.62,phase:.44,speed:.86,walkRate:.89,size:.82,coat:'#99674d',pants:'#424b52',skin:'#bc977a',hair:'#45372d',lining:'#b28465',family:'child'});
function tag(number,x,y,z,torn=false,rotation=0){
 const g=group(x,y,z);g.rotation.y=rotation;
 const paper=mat('#cfbc8e',.89), ink=mat('#20354a',.88);
 box(paper,.34,.014,.23,0,0,0,g,true);
 if(torn){const tip=box(paper,.17,.013,.12,.11,.001,-.071,g);tip.rotation.y=.28;}
 const photo=document.createElement('canvas');photo.width=256;photo.height=160;
 const pen=photo.getContext('2d');pen.fillStyle='#cbb78a';pen.fillRect(0,0,256,160);
 pen.strokeStyle='#4d5e60';pen.lineWidth=2;pen.strokeRect(12,12,232,136);
 pen.fillStyle='#263842';pen.font='bold 52px monospace';pen.textAlign='center';pen.fillText(number,128,98);
 pen.font='18px monospace';pen.fillText('BAGAJ',128,127);
 const texture=new T.CanvasTexture(photo);texture.colorSpace=T.SRGBColorSpace;
 if(!cpu){const plane=new T.Mesh(new T.PlaneGeometry(.33,.22),new T.MeshStandardMaterial({map:texture,roughness:.83}));plane.rotation.x=-Math.PI/2;plane.position.y=.008;g.add(plane);}
 else for(let i=0;i<4;i++)box(ink,.02+i*.014,.004,.006,0,.012,-.047+i*.027,g);
 return g;
}
tag('27',-1.67,1.295,-17.39,false,.32);
tag('27',-1.67,.026,-12.78,true,-.27);
clues.push({id:'receipt',label:'Gişe fişi',p:new T.Vector3(-1.67,1.30,-17.39)},
           {id:'ticket',label:'Bankın altındaki bilet',p:new T.Vector3(-1.67,.10,-12.78)});
const bagGroups={};
function bag(label,x,y,z,right){
 const g=group(x,y,z);bagGroups[right?'bag':'decoy']=g;g.rotation.y=right?-.35:.39;
 const leather=mat(right?'#29313a':'#343039',.55), zipper=mat('#707577',.45,.46), thread=right?emissive('#258aff',.35):mat('#6a665c');
 box(leather,.62,.40,.268,0,.205,0,g,true);ell(leather,.314,.12,.149,0,.379,0,g,true);
 box(zipper,.55,.019,.031,0,.397,-.092,g);
 box(leather,.467,.163,.03,.013,.167,.144,g);
 const points=[new T.Vector3(-.20,.388,.052),new T.Vector3(-.14,.537,.06),new T.Vector3(.05,.541,.053),new T.Vector3(.19,.394,.054)];
 const curve=new T.CatmullRomCurve3(points);g.add(new T.Mesh(new T.TubeGeometry(curve,22,.024,8,false),leather));
 for(let j=0;j<8;j++){const t=curve.getPoint(.35+j*.032);const stitch=box(thread,.024,.011,.027,t.x,t.y+.016,t.z+.018,g);stitch.rotation.x=-.4;}
 box(brass,.052,.045,.024,-.11,.389,-.147,g);
 const p=new T.Vector3(x,y+.34,z);

 clues.push({id:right?'bag':'decoy',label,p});
 if(right){
  const mark=group(0,.19,.173,g);const stone=mat('#d8d2bd',.66);
  for(const side of [-1,1]){const wing=ell(stone,.045,.010,.006,side*.036,.014,0,mark);wing.rotation.z=side*.35;}
  ell(stone,.013,.017,.007,0,0,0,mark);
 }

}
bag('Siyah çanta',-1.37,.03,-7.7,false);
bag('Vapur güvertesindeki çanta',8.96,.58,-7.57,true);
if(!cpu){
 batchStatic(scene,[ship,water,coast.root,tender.root,...people.map(a=>a.g),pierRoof,pierRail,...pierBenches,kiosk,pierBollards,bollard,bagGroups.bag,bagGroups.decoy,city.streetRow,city.treeRow,square.lanterns].filter(Boolean));
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
}
const plazaCrowd=mountPlazaCrowd({T,scene,cpu,asset:globalThis.offlineAsset,groundY:.022});
if(cpu)renderer.setSprites([...people,...plazaCrowd.sprites]);
const props=mountProps({scene,cpu,collisions,plazaLights:square.lightPositions,crowdPeople:()=>plazaCrowd.positions(),
 refs:{ship,pierRoof,pierRail,pierBenches,kiosk,pierBollards,bollard,bags:bagGroups,lanterns:square.lanterns,lanternSpots:square.lanternSpots,streetRow:city.streetRow,treeRow:city.treeRow}});
props.ready.then(()=>{if(cpu)return;
 mergeStatic(coast.root,[],140);
 const r=mergeStatic(scene,[ship,water,coast?.root?null:null,tender.root,...people.map(a=>a.g),props.live].filter(Boolean));
 if(debug)console.info('Birleştirilen parçalar',r);

 // İlk görüşte takılmayı önle: bütün gölgelendiricileri derle, dokuları ekran kartına şimdiden yükle.
 const texs=new Set();scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms)for(const k of ['map','normalMap','roughnessMap','emissiveMap','metalnessMap','alphaMap','aoMap'])if(m[k])texs.add(m[k]);});
 for(const t of texs){try{renderer.initTexture(t);}catch{}}
 if(post&&quality&&quality.max>=2&&!mobileDevice)post.ensureAO();
 (renderer.compileAsync?renderer.compileAsync(scene,camera):Promise.resolve(renderer.compile(scene,camera))).catch(()=>{}).finally(()=>{try{post?.warm();}catch{}quality?.quiet(clock.value,3);globalThis.__propsReady=true;});
 renderer.shadowMap.needsUpdate=true;});
let gpuActors=null;
const crowdImages=new Map();
function preloadPeople(){
 if(cpu){
  for(const a of people){
   const key=actorAsset(a.c);
   if(crowdImages.has(key))continue;
   const img=new Image();img.decoding='async';img.src=globalThis.offlineAsset('people/'+key+'-atlas.webp');
   crowdImages.set(key,{img,ready:img.decode().catch(()=>{})});
  }
  return Promise.all([...crowdImages.values()].map(a=>a.ready));
 }
 return import('game:people/actors.js').then(m=>{gpuActors=m;return m.loadActors();});
}
function selectPeopleVisuals(){
 // Representations are selected at case entry, never swapped on a passing player.
 if(!cpu){gpuActors?.attachActors(people);updateActor=gpuActors?.animateActor;return;}
 for(const a of people){
  const img=crowdImages.get(actorAsset(a.c))?.img;
  if(img?.complete&&img.naturalWidth){
   a.atlas=img;for(const part of a.g.children)part.visible=false;
  }
 }
}
const trim=(a,b,c)=>Math.min(c,Math.max(a,b));
function valid(x,z){return canStand(x,z,collisions);}
const movement=new Set();const keys=new Map([['w','w'],['a','a'],['s','s'],['d','d'],['arrowup','w'],['arrowleft','a'],['arrowdown','s'],['arrowright','d']]);
const pressed=key=>movement.has(key);
function refresh(){
 const [code,copy]=objective(file);
 $('objective').querySelector('span').textContent=code;
 $('objective').querySelector('strong').textContent=copy;
}
let overlay=false,caseStart=0,wrongReports=0,blockT=0,warnAt=-99,idChecks=0;
const passengerNear={id:'passenger',label:'Yolcu',passenger:true,p:new T.Vector3(),crowd:-1};
const PHOTO={receipt:'ui/delil_fis.webp',ticket:'ui/delil_bilet.webp',ledger:'ui/delil_defter.webp',bag:'ui/delil_toka.webp'};
const ICON={receipt:'fis',ticket:'bilet',ledger:'defter',bag:'canta',decoy:'canta',sailor:'kisi',witness:'kisi',stranger:'kisi'};
const NEEDED=['receipt','ticket','ledger','bag','witness'];
const HIDDEN_TITLE={receipt:'Gişe kaydı',ticket:'Kayıp bilet',ledger:'Emanet kaydı',bag:'Sahipsiz çanta',witness:'Çantanın sahibi'};
if(/\/son-sefer\//.test(location.pathname)){for(const id of ['back-site','p-site']){const b=$(id);if(b)b.hidden=false;}}
for(const el of document.querySelectorAll('[data-asset]')){try{el.src=globalThis.offlineAsset(el.dataset.asset);}catch{}}
{const css=k=>{try{return `url("${globalThis.offlineAsset(k)}")`;}catch{return 'none';}};const st=document.documentElement.style;
 st.setProperty('--acilis',css('ui/acilis.webp'));st.setProperty('--kart',css('ui/vaka_karti.webp'));st.setProperty('--sayfa',css('ui/not_defteri_sayfa.webp'));}
if(gpu.software&&!cpu){const w=$('gpu-warn');if(w)w.hidden=false;}
let fpsOn=false,fpsAcc=0,fpsN=0,fpsAt=0;
function fpsPanel(now,dt){if(!fpsOn)return;fpsAcc+=dt;fpsN++;if(now-fpsAt<.5)return;const el=$('fps');el.textContent=`${Math.round(fpsN/Math.max(fpsAcc,.001))} FPS · ${(1000*fpsAcc/Math.max(fpsN,1)).toFixed(1)} ms · ${renderer.info.render.calls} çizim · ${quality?LEVELS[quality.level].name+(quality.manual?' (sabit)':' (oto)'):'Basit'} · ${gpu.name.replace(/ANGLE \((.*)\)/,'$1').slice(0,60)}`;fpsAcc=0;fpsN=0;fpsAt=now;}
let boundTimer=0;function boundaryWarning(){const el=$('boundary');el.hidden=false;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(boundTimer);boundTimer=setTimeout(()=>{el.hidden=true;},3200);}
let toastTimer=0;function toast(t){const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('on'),2600);}
function showSheet(id,on){$(id).hidden=!on;overlay=['brief','notebook','result','pause'].some(k=>!$(k).hidden);movement.clear();if(on&&document.pointerLockElement)document.exitPointerLock();}
let pausedAt=null,finishedAt=null;
function caseTime(){
 const seconds=Math.max(0,Math.floor(((finishedAt??pausedAt??performance.now())-caseStart)/1000));
 return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function openNotebook(){
 if(!playing||overlay||inspecting)return;
 const ids=[...new Set([...NEEDED,...file.seen])];
 $('nb-sub').textContent=`Vaka 01 · ${caseTime()} · ${NEEDED.filter(k=>file.seen.includes(k)).length}/${NEEDED.length} önemli delil${file.closed?' · DOSYA KAPANDI':''}`;
 $('nb-list').innerHTML='';
 for(const id of ids){
  const o=OBJECTS[id],li=document.createElement('li'),seen=file.seen.includes(id);if(!seen)li.className='missing';
  const img=document.createElement('img');try{img.src=globalThis.offlineAsset('ui/'+(ICON[id]||'buyutec')+'.webp');}catch{}img.alt='';
  const d=document.createElement('div'),b=document.createElement('b');b.textContent=seen?o.title:(HIDDEN_TITLE[id]??o.title);d.append(b);
  if(seen){const t=document.createElement('span');t.textContent=o.body;d.append(t);}
  li.append(img,d);$('nb-list').append(li);
 }
 showSheet('notebook',true);
}
function showResult(){
 finishedAt??=performance.now();$('res-time').textContent=caseTime();$('res-wrong').textContent=wrongReports;$('res-clues').textContent=file.seen.length;
 try{$('res-stamp').src=globalThis.offlineAsset('ui/damga_dosya_kapandi.webp');}catch{}
 $('res-copy').textContent=wrongReports?'Çanta sahibine ulaştı, ama dosyada '+wrongReports+' yanlış teslim notu var.':'Çanta ilk denemede, doğru yolcuya teslim edildi. Temiz bir dosya.';
 const st=$('res-stamp');st.style.animation='none';void st.offsetWidth;st.style.animation='';
 showSheet('result',true);
}
$('notebook-btn').onclick=()=>$('notebook').hidden?openNotebook():showSheet('notebook',false);
$('nb-close').onclick=()=>showSheet('notebook',false);
$('brief-go').onclick=()=>{showSheet('brief',false);enter();};
$('res-again').onclick=()=>{showSheet('result',false);showSheet('brief',true);};
$('res-close').onclick=()=>showSheet('result',false);
// Oyun içi menü: oyundan pencereyi kapatmadan çıkabilmek için.
function openPause(on){
 if(on){
  if(overlay||inspecting||!playing)return;
  pausedAt=performance.now();
 }else if(pausedAt!==null){
  caseStart+=performance.now()-pausedAt;
  pausedAt=null;
 }
 showSheet('pause',on);
 if(on)$('p-resume').focus({preventScroll:true});
 else if(playing)renderer.domElement.focus({preventScroll:true});
}
function goHome(){openPause(false);for(const id of ['notebook','result','brief','inspection'])$(id).hidden=true;
 if(inspecting)close();playing=false;movement.clear();$('hint').hidden=true;$('mark').hidden=true;$('boundary').hidden=true;$('entry').hidden=false;}
$('menu-btn').onclick=()=>openPause(true);
$('p-resume').onclick=()=>openPause(false);
$('p-restart').onclick=()=>{openPause(false);showSheet('brief',true);};
$('p-home').onclick=goHome;
{const q=$('quality');if(cpu)q.hidden=true;
 // Döngü: Otomatik → Düşük → Orta → Yüksek → Çok yüksek → Ultra → Otomatik. Sayfa yenilenmeden uygulanır.
 const label=()=>{if(!quality)return;q.textContent='Grafik: '+(quality.manual?LEVELS[quality.level].name:'Otomatik');q.title=quality.manual?'Sabit seviye':'Şu an: '+LEVELS[quality.level].name;};
 label();setInterval(label,1500);
 q.onclick=()=>{if(!quality)return;if(!quality.manual)quality.setManual(0,clock.value);else if(quality.level<LEVELS.length-1)quality.setManual(quality.level+1,clock.value);else quality.setManual(null,clock.value);label();};}
T.DefaultLoadingManager.onProgress=(u,loaded,total)=>{const b=$('loadbar');if(b)b.style.width=Math.round(100*loaded/Math.max(1,total))+'%';};
function enter(){
 quality?.quiet(clock.value,3);
 playing=true;inspecting=false;file=NEW_CASE();caseStart=performance.now();pausedAt=finishedAt=null;wrongReports=0;plazaCrowd.reset();family=newFamily();witness=newWitness();pos.copy(base);yaw=START_YAW;pitch=-.055;mouseAnchor=null;movement.clear();
 for(const a of people)if(a.c.route){
  a.trip=newTrip(a.c.route);
  const p=passengerPose(a.trip);
  a.g.position.set(p.x,0,p.z);a.g.rotation.y=p.yaw;
  a.p.set(p.x,1.48*a.c.size,p.z);
 }
 selectPeopleVisuals();

 refresh();$('entry').hidden=true;$('inspection').hidden=true;
}
function close(){if(inspecting?.passenger)plazaCrowd.release(inspecting.crowd);inspecting=false;$('inspection').hidden=true;movement.clear();mouseAnchor=null;}
function examine(){
 if(document.pointerLockElement===renderer.domElement)document.exitPointerLock();
 if(!playing||overlay||inspecting||!near)return;
 inspecting=near;movement.clear();drag=null;$('hint').hidden=true;$('mark').hidden=true;
 if(inspecting.passenger){
  const n=inspecting,id=plazaCrowd.identity(n.crowd);plazaCrowd.hold(n.crowd,pos.x,pos.z);idChecks++;
  $('evidence-art').hidden=true;$('ev-photo').hidden=true;$('report').hidden=true;
  $('ev-kicker').textContent='KİMLİK KONTROLÜ';$('ev-title').textContent=id.name;
  $('ev-copy').textContent=`${id.age} yaşında, ${id.from} nüfusuna kayıtlı. ${id.trip} Bilet: ${id.ticket}.\n\n“${id.line}”`;
  $('ev-copy').style.whiteSpace='pre-line';
  $('inspection').hidden=false;$('resume').focus({preventScroll:true});return;
 }
 const n=inspecting,o=OBJECTS[n.id],f=$('report');file=record(file,n.id);refresh();
 $('evidence-art').hidden=!['receipt','ticket','ledger'].includes(n.id);
 $('evidence-art').dataset.item=n.id;
 {const ph=$('ev-photo'),k=PHOTO[n.id];ph.hidden=!k;if(k){try{ph.src=globalThis.offlineAsset(k);}catch{ph.hidden=true;}}}
 $('ev-kicker').textContent=n.actor?'YOLCU':'FİZİKSEL DELİL';
 $('ev-title').textContent=o.title;$('ev-copy').textContent=o.body;
 f.hidden=!n.actor||!['witness','stranger'].includes(n.id)||!file.seen.includes('bag')||file.closed;
 $('inspection').hidden=false;$('resume').focus({preventScroll:true});
}
$('report').onclick=()=>{
 const v=verdict(file,inspecting.id);file=v.state;refresh();$('evidence-art').hidden=true;$('ev-photo').hidden=true;
 if(v.result==='wrong')wrongReports++;
 if(v.result==='solved')setTimeout(()=>{close();showResult();},1400);
 if(v.result==='missing')toast('Eksik delil: önce fişi, bileti ve emanet defterini incele.');
 $('ev-kicker').textContent=v.result==='solved'?'DOSYA KAPANDI':'TESLİM DURDU';
 $('ev-title').textContent=v.result==='solved'?'Doğru yolcu':v.result==='wrong'?'Numaralar uyuşmuyor':'Teslim için deliller eksik';
 $('ev-copy').textContent=v.result==='solved'?'Yırtık bilet tamamlandı. Martı damgası ile güvertedeki toka aynı emanet kaydını doğruladı.':v.result==='wrong'?'Yolcunun bileti 72 numaralı. Çantayı teslim etmedin; incelemeye devam edebilirsin.':'Teslim için gişe fişi, banktaki bilet ve emanet defteri gerekiyor.';
 $('report').hidden=true;$('resume').focus({preventScroll:true});
};
$('resume').onclick=close;$('touch-interact').onclick=examine;$('reset').onclick=()=>playing?enter():null;
start.onclick=()=>showSheet('brief',true);refresh();start.textContent='Hazırlanıyor';
let assetTimer;
const peopleLoaded=preloadPeople().catch(console.warn);
peopleLoaded.then(()=>{if(playing)selectPeopleVisuals();});
Promise.race([Promise.all([peopleLoaded,plazaCrowd.ready,props.ready]),new Promise(resolve=>{assetTimer=setTimeout(resolve,20000);})]).finally(()=>{
 clearTimeout(assetTimer);start.disabled=false;start.textContent='Vakayı aç';$('loadbar').style.width='100%';
});
window.addEventListener('keydown',e=>{
 if(!playing)return;
 const k=e.key.toLowerCase();
 if(!inspecting&&(!overlay||!$('pause').hidden)&&(k==='m'||k==='escape')){e.preventDefault();openPause($('pause').hidden);return;}
 if(k==='f'&&!inspecting){fpsOn=!fpsOn;$('fps').hidden=!fpsOn;return;}
 if(k==='n'&&!inspecting&&(!overlay||!$('notebook').hidden)){e.preventDefault();$('notebook').hidden?openNotebook():showSheet('notebook',false);return;}
 if(overlay){if(k==='escape'){for(const id of ['notebook','result'])showSheet(id,false);}return;}
 if((k==='e'||k==='enter')&&!inspecting&&near){e.preventDefault();examine();return;}
 if(k==='escape'&&inspecting){close();return;}
 if(inspecting)return;
 if(k==='q'){yaw+=.16;e.preventDefault();}if(k==='r'){yaw-=.16;e.preventDefault();}
 const mapped=keys.get(k);if(mapped){movement.add(mapped);e.preventDefault();}
});
window.addEventListener('keyup',e=>{const mapped=keys.get(e.key.toLowerCase());if(mapped)movement.delete(mapped);});
window.addEventListener('blur',()=>{movement.clear();drag=null;mouseAnchor=null;});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(playing&&!overlay&&!inspecting)openPause(true);movement.clear();drag=null;mouseAnchor=null;}});
for(const b of document.querySelectorAll('[data-key]')){
 const key=b.dataset.key;
 b.addEventListener('pointerdown',e=>{if(!playing||inspecting)return;e.preventDefault();movement.add(key);b.setPointerCapture(e.pointerId);});
 const end=()=>movement.delete(key);
 b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('lostpointercapture',end);
}
const canvas=renderer.domElement;
function look(dx,dy){yaw-=dx*.0043;pitch=trim(-.95,pitch-dy*.0042,.79);}
document.addEventListener('mousemove',e=>{if(playing&&!inspecting&&!overlay&&document.pointerLockElement===canvas)look(e.movementX,e.movementY);});
document.addEventListener('pointerlockchange',()=>mouseAnchor=null);
canvas.addEventListener('pointerleave',()=>mouseAnchor=null);
canvas.addEventListener('pointerdown',e=>{
 if(!playing||inspecting)return;
 if(e.pointerType==='mouse'){
  mouseAnchor=null;
  if(document.pointerLockElement!==canvas){
   try{canvas.requestPointerLock?.()?.catch?.(()=>{});}catch{}
  }
  return;
 }
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0};canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
 if(!playing||inspecting)return;
 if(e.pointerType==='mouse'){
  if(document.pointerLockElement===canvas)return;
  if(mouseAnchor)look(e.clientX-mouseAnchor.x,e.clientY-mouseAnchor.y);
  mouseAnchor={x:e.clientX,y:e.clientY};return;
 }
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 look(dx,dy);drag.travel+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;
});
canvas.addEventListener('pointercancel',()=>drag=null);
canvas.addEventListener('pointerup',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.travel<7&&near)examine();drag=null;
});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);post?.resize(innerWidth,innerHeight);});
function animate(t){
 requestAnimationFrame(animate);
 if(pausedAt!==null){last=t;return;}
 const raw=(t-last)/1000,dt=Math.min(raw,.06);last=t;clock.value+=dt;const now=clock.value;frame++;
 if(playing&&raw>0&&raw<.2){
  avg+=.04*(raw-avg);
  quality?.sample(raw,now,!inspecting);
 }
 detailLight.intensity=0;
 if(playing&&!inspecting){advanceFamily(family,dt);advanceWitness(witness,dt,isWitnessHandoff(file));}
 for(const o of people){
  const {g,parts,c}=o, focus=inspecting?.actor===o;
  const path=c.family?familyPose(family,c.family):c.clue==='witness'?witnessPose(witness):
   o.trip?(playing&&!inspecting?advanceTrip(o.trip,dt,pos):passengerPose(o.trip)):null;
  const standing=c.stationary||(c.family?(!playing||inspecting||family.waiting>0||family.done):!path?.walking);
  const dist=Math.hypot(camera.position.x-g.position.x,camera.position.z-g.position.z);
  if(updateActor)updateActor(o,focus?'Talk':standing?'Idle':'Walk',dt,frame,focus?1:dist);
  o.pose=focus||standing;o.step=((Math.floor((now*(c.walkRate?c.walkRate/1.2:.69+c.speed*.21)+o.offset)*6)%6)+6)%6;
  if(inspecting)continue;
  // Simulation/position always updates outside the view; only graphics work can be reduced.
  g.position.set(path?.x??c.x,c.family||standing||o.visual||o.atlas?0:Math.sin(now*6.8+o.offset*13)*.009,path?.z??c.z1);
  o.p.set(g.position.x,1.48*c.size,g.position.z);

  const turn=path?.yaw??-Math.PI/2;
  g.rotation.y+=Math.atan2(Math.sin(turn-g.rotation.y),Math.cos(turn-g.rotation.y))*Math.min(1,dt*6);
  if(o.visual||o.atlas||dist>28)continue;
  const cycle=now*7.1+o.offset*13;
  for(let j=0;j<2;j++){
   const s=j===0?1:-1,w=standing?0:Math.sin(cycle)*s;
   parts.legs[j][0].rotation.x=w*.45;parts.legs[j][1].rotation.x=Math.max(0,-w)*.63;
   parts.arms[j][0].rotation.x=-w*.35;parts.arms[j][1].rotation.x=-.11-w*.13;
  }
 }
 if(cpu&&Math.floor(now*11)!==Math.floor((now-dt)*11)){for(let i=0;i<wp.count;i++){const x=wp.getX(i),z=wp.getZ(i);wp.setY(i,Math.sin(x*.66+z*.42+now*1.13)*.048+Math.cos(z*.94-now*1.7)*.029);}wp.needsUpdate=true; }
 tender.paint(now);
 ship.position.y=-.14+Math.sin(now*1.14)*.038;ship.rotation.z=Math.sin(now*.76)*.012;
 if(playing&&!inspecting){
  if(overlay)movement.clear();
  const a=Number(pressed('d'))-Number(pressed('a')),f=Number(pressed('w'))-Number(pressed('s'));
  const norm=Math.hypot(a,f)||1, speed=2.65, x=(a*Math.cos(yaw)-f*Math.sin(yaw))*speed*dt/norm,z=(-a*Math.sin(yaw)-f*Math.cos(yaw))*speed*dt/norm;
  const okx=valid(pos.x+x,pos.z),okz=valid(pos.x,pos.z+z);if(okx)pos.x+=x;if(okz)pos.z+=z;
  // Caddeye inmeye çalışan oyuncuyu uyar
  const atCurb=pos.z>30.0&&pos.x>-3.6&&pos.x<25.7&&z>0&&!okz;
  if(atCurb)blockT+=dt;else blockT=Math.max(0,blockT-dt*2);
  if(blockT>.3&&now>warnAt+6){warnAt=now;blockT=0;boundaryWarning();}
  const moves=Math.abs(a)+Math.abs(f)>0;bob=moves?bob+dt*8.9:0;
  camera.position.set(pos.x,1.66+(moves?Math.sin(bob)*.026:0),pos.z);
  camera.rotation.set(pitch,yaw,0,'YXZ');
 }else if(inspecting){
  const n=inspecting,q=n.p;
  if(n.passenger){const dx=pos.x-q.x,dz=pos.z-q.z,d=Math.hypot(dx,dz)||1;viewTarget.set(q.x+dx/d*1.05,1.6,q.z+dz/d*1.05);q.y=1.52;}
  else if(n.actor){
   const a0=n.actor.g.rotation.y;viewTarget.set(q.x-.93*Math.sin(a0),q.y+.10,q.z-.93*Math.cos(a0));
  }else viewTarget.set(q.x-.55,q.y+.64,q.z+.62);
  camera.position.lerp(viewTarget,Math.min(dt*8,1));
  gazeVec.copy(q);gazeVec.y+=.04;camera.lookAt(gazeVec);
  if(n.actor||n.passenger){detailLight.position.copy(camera.position);detailLight.position.y+=.15;detailLight.intensity=6.2;}
 }else{
  camera.position.set(base.x+Math.sin(now*.21)*.3,1.8,base.z+.75+Math.cos(now*.16)*.14);
  view.set(9.52,1.57,12.7);camera.lookAt(view);
 }
 near=null;
 if(playing&&!inspecting){
  camera.getWorldDirection(vdir);
  let best=1e3;
  for(const n of clues){
   const dx=n.p.x-pos.x,dz=n.p.z-pos.z,d=Math.hypot(dx,dz);
   if(d<2.1&&!canSeeClue(pos.x,pos.z,n.p.x,n.p.z))continue;
   const alignment=(dx*vdir.x+dz*vdir.z)/Math.max(d,.01);
   if(d>(n.actor?1.72:2.05)||alignment<.28)continue;
   const rank=d+.65*(1-alignment);
   if(rank<best){best=rank;near=n;}
  }
  if(!near&&!cpu){const p=plazaCrowd.nearest(pos.x,pos.z,vdir.x,vdir.z);if(p){passengerNear.p.set(p.x,1.45,p.z);passengerNear.crowd=p.i;near=passengerNear;}}
 }
 const section=zoneAt(pos.x,pos.z);
 const sceneLabel=$('zone');
 const where={pier:'İSKELE',hall:'BEKLEME SALONU',plaza:'YOLCU MEYDANI',terrace:'KAHVE TERASI',cafe:'KIYI KAHVESİ',quay:'BAKIM RIHTIMI',bridge:'BİNİŞ KÖPRÜSÜ',deck:'AÇIK GÜVERTE'}[section]??'İSKELE';
 if(sceneLabel.textContent!==where)sceneLabel.textContent=where;
 const hint=$('hint'),mark=$('mark'),button=$('touch-interact');
 hint.hidden=!near;button.disabled=!near;mark.hidden=!near;
 if(near){
  const touch=matchMedia('(pointer:coarse)').matches;
  hint.textContent=near.passenger?(touch?'Yolcu · Kimlik sor':'Yolcu · E ile kimlik sor'):touch?near.label+' · İncele':near.label+' · E ile incele';
  point.copy(near.p);point.y+=.28;point.project(camera);const sx=(point.x*.5+.5)*100, sy=(-point.y*.5+.5)*100;mark.hidden=point.z>1||sx<3||sx>97||sy<6||sy>88;mark.style.left=sx+'%';mark.style.top=sy+'%';
 }
 plazaCrowd.update(dt,camera,playing&&!inspecting);
 props.update(dt,now,camera);
 if(debug&&frame%8===0){
  const stranger=people.find(o=>o.c.clue==='stranger').p;
  world.dataset.tanilama=JSON.stringify({perf:cpu?null:{calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geos:renderer.info.memory.geometries,tex:renderer.info.memory.textures,progs:renderer.info.programs?.length},renderer:cpu?'canvas':'webgl',section,pitch:+pitch.toFixed(3),tender:+tender.root.rotation.z.toFixed(4),fps:avg?Math.round(1/avg):null,x:+pos.x.toFixed(2),z:+pos.z.toFixed(2),yaw:+yaw.toFixed(2),time:+now.toFixed(2),clue:near?.id??null,coast:{triangles:coast.triangles,batches:coast.batches},plazaCrowd:plazaCrowd.snapshot().map(([i,x,z,walk,phase,skin])=>({i,x,z,walk,phase,skin})),seen:file.seen.map(a=>a),closed:file.closed,witness:witnessPose(witness),stranger:{x:+stranger.x.toFixed(2),z:+stranger.z.toFixed(2)},family:people.filter(a=>a.c.family).map(a=>[a.c.family,a.g.visible,+a.g.position.x.toFixed(2),+a.g.position.z.toFixed(2),!!a.atlas?.naturalWidth||!!a.visual]),
   people:people.map(a=>{
    const {x,z}=a.g.position;
    point.set(x,.88*a.c.size,z).project(camera);camera.getWorldDirection(vdir);
    const projected=(x-camera.position.x)*vdir.x+(z-camera.position.z)*vdir.z>0&&Math.abs(point.x)<1&&Math.abs(point.y)<1;
    return {asset:actorAsset(a.c),x:+x.toFixed(3),z:+z.toFixed(3),visible:a.g.visible,projected,ready:!!a.atlas?.naturalWidth||!!a.visual,settled:a.trip?.done??null,walk:!a.pose};
   })});
 }
 if(debug&&globalThis.__devCam){const d=globalThis.__devCam;camera.position.set(d[0],d[1],d[2]);camera.lookAt(d[3],d[4],d[5]);}
 square.light?.(camera);
 paintSky?.(camera);
 fpsPanel(now,dt);
 if(!cpu){renderer.info.autoReset=false;renderer.info.reset();}
 if(post)post.render(now);else renderer.render(scene,camera);
}
requestAnimationFrame(animate);
}
