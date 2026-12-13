import * as T from 'game:vendor/three.module.js';
// Group repeated opaque static meshes by material and by 9 m cells so the camera
// can still cull whole batches. No moving player, person, light, water or ferry.
export function batchStatic(scene,excluded){
 const reject=new Set(excluded), buckets=new Map(), matrix=new T.Matrix4(), p=new T.Vector3();
 function descend(o){
  if(reject.has(o))return;
  if(o.isMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&!o.material.transparent&&o.geometry?.index&&o.visible){
   p.setFromMatrixPosition(o.matrixWorld);
   const k=[o.geometry.id,o.material.id,+o.castShadow,+o.receiveShadow,Math.floor(p.x/9),Math.floor(p.z/9)].join(':');
   const list=buckets.get(k)??[];list.push(o);buckets.set(k,list);
  }
  for(const child of o.children)descend(child);
 }
 scene.updateMatrixWorld(true);descend(scene);let before=0,after=0;
 for(const o of buckets.values()){
  if(o.length<4)continue;
  const first=o[0],mesh=new T.InstancedMesh(first.geometry,first.material,o.length);
  mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;
  for(let i=0;i<o.length;i++){matrix.copy(o[i].matrixWorld);mesh.setMatrixAt(i,matrix);o[i].removeFromParent();}
  mesh.computeBoundingSphere();scene.add(mesh);before+=o.length;after++;
 }
 return {before,after};
}

// Aynı geometri ve malzemeyi paylaşan bütün durağan parçaları (hücre ayrımı yapmadan)
// tek bir InstancedMesh'te topla. 3B model kopyaları (fenerler, korkuluklar, binalar)
// tek çizim komutuna iner. Hareket eden nesneler `excluded` içinde verilmeli.
export function instanceAll(root,excluded=[],min=2){
 const reject=new Set(excluded),buckets=new Map();
 root.updateMatrixWorld(true);
 (function descend(o){
  if(reject.has(o)||!o.visible)return;
  if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.morphTargetInfluences){
   const k=o.geometry.id+':'+o.material.id+':'+(+o.castShadow)+(+o.receiveShadow);
   (buckets.get(k)??buckets.set(k,[]).get(k)).push(o);
  }
  for(const c of o.children.slice())descend(c);
 })(root);
 let before=0,after=0;
 for(const list of buckets.values()){
  if(list.length<min)continue;
  const f=list[0],mesh=new T.InstancedMesh(f.geometry,f.material,list.length);
  mesh.castShadow=f.castShadow;mesh.receiveShadow=f.receiveShadow;mesh.name='toplu:'+(f.name||'');
  const inv=new T.Matrix4().copy(root.matrixWorld).invert(),m=new T.Matrix4();
  list.forEach((o,i)=>{m.multiplyMatrices(inv,o.matrixWorld);mesh.setMatrixAt(i,m);o.removeFromParent();});
  mesh.computeBoundingSphere();root.add(mesh);before+=list.length;after++;
 }
 return {before,after};
}

// Aynı malzemeyi kullanan durağan parçaları, 24 m'lik hücreler içinde tek geometride
// birleştir. Elle yapılmış kutu parçaların (her biri ayrı geometri) çizim sayısını düşürür.
import {mergeGeometries} from 'game:vendor/BufferGeometryUtils.js';
const plainCompile=new T.MeshStandardMaterial().onBeforeCompile;
function matKey(m){
 if(m.onBeforeCompile!==plainCompile||m.userData.unique)return 'id'+m.id;
 const h=c=>c?c.getHexString():'-',u=t=>t?t.uuid:'-';
 return [m.type,h(m.color),h(m.emissive),m.emissiveIntensity,m.roughness,m.metalness,m.opacity,m.transparent,m.side,m.vertexColors,m.flatShading,m.fog,m.toneMapped,m.depthWrite,m.alphaTest,m.polygonOffset,u(m.map),u(m.emissiveMap),u(m.normalMap),u(m.roughnessMap),u(m.metalnessMap),u(m.aoMap),u(m.alphaMap),m.envMapIntensity].join('/');
}
// Bir nesnenin (araba, tekne, vapur) kendi parçalarını malzemeye göre, nesnenin kendi koordinatında birleştir.
export function mergeLocal(obj){
 obj.updateMatrixWorld(true);const inv=new T.Matrix4().copy(obj.matrixWorld).invert(),buckets=new Map(),m=new T.Matrix4();
 obj.traverse(o=>{if(o!==obj&&o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&o.visible){const k=matKey(o.material)+'|'+Object.keys(o.geometry.attributes).sort().join(',')+(+!!o.geometry.index);(buckets.get(k)??buckets.set(k,[]).get(k)).push(o);}});
 let n=0;
 for(const list of buckets.values()){
  if(list.length<2)continue;
  const geos=list.map(o=>{const g=o.geometry.clone();m.multiplyMatrices(inv,o.matrixWorld);g.applyMatrix4(m);for(const k of Object.keys(g.morphAttributes))delete g.morphAttributes[k];return g;});
  let merged=null;try{merged=mergeGeometries(geos,false);}catch{}
  geos.forEach(g=>g.dispose());if(!merged)continue;
  const mesh=new T.Mesh(merged,list[0].material);mesh.castShadow=list[0].castShadow;mesh.receiveShadow=list[0].receiveShadow;
  for(const o of list)o.removeFromParent();obj.add(mesh);n+=list.length-1;
 }
 return n;
}
// Dokusuz, düz renkli standart malzemeler: renk köşe rengine yazılır, aynı pürüzlülükteki
// bütün parçalar tek malzemede birleşir.
function isPlain(m){return m.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial&&m.onBeforeCompile===plainCompile&&!m.map&&!m.normalMap&&!m.roughnessMap&&!m.emissiveMap&&!m.alphaMap&&!m.aoMap&&!m.transparent&&!m.vertexColors&&(m.emissive.getHex()===0||m.emissiveIntensity===0)&&!m.userData.unique;}
function plainKey(m){return ['plain',m.roughness.toFixed(2),m.metalness.toFixed(2),m.side,m.flatShading,m.envMapIntensity].join('/');}
const plainMats=new Map();
function plainMat(m){const k=plainKey(m);if(!plainMats.has(k))plainMats.set(k,new T.MeshStandardMaterial({vertexColors:true,roughness:m.roughness,metalness:m.metalness,side:m.side,flatShading:m.flatShading,envMapIntensity:m.envMapIntensity}));return plainMats.get(k);}
export function mergeStatic(scene,excluded=[],cell=40){
 const reject=new Set(excluded),buckets=new Map();
 scene.updateMatrixWorld(true);
 (function descend(o){
  if(reject.has(o)||!o.visible||o.userData.dynamic||o.isLight||o.isCamera)return;
  if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)&&!o.morphTargetInfluences&&o.geometry?.attributes?.position){
   const g=o.geometry,attrs=Object.keys(g.attributes).sort().join(',');
   const c=new T.Vector3().setFromMatrixPosition(o.matrixWorld);
   const m=o.material,plain=isPlain(m);
   const k=[plain?plainKey(m):matKey(m),attrs,+!!g.index,+o.castShadow,+o.receiveShadow,o.renderOrder,Math.floor(c.x/cell),Math.floor(c.z/cell)].join('|');
   (buckets.get(k)??buckets.set(k,[]).get(k)).push(o);
  }
  for(const ch of o.children.slice())descend(ch);
 })(scene);
 let before=0,after=0;
 for(const list of buckets.values()){
  const plain=isPlain(list[0].material);
  if(list.length<2&&!plain)continue;
  const geos=list.map(o=>{const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);for(const k of Object.keys(g.morphAttributes))delete g.morphAttributes[k];
   if(plain){const c=o.material.color,n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b;}g.setAttribute('color',new T.BufferAttribute(a,3));}
   return g;});
  let merged=null;try{merged=geos.length>1?mergeGeometries(geos,false):geos[0].clone();}catch{merged=null;}
  geos.forEach(g=>g.dispose());
  if(!merged)continue;
  const f=list[0],mesh=new T.Mesh(merged,plain?plainMat(f.material):f.material);
  mesh.castShadow=f.castShadow;mesh.receiveShadow=f.receiveShadow;mesh.renderOrder=f.renderOrder;mesh.name='birlesik';
  merged.computeBoundingSphere();
  for(const o of list)o.removeFromParent();
  scene.add(mesh);before+=list.length;after++;
 }
 return {before,after};
}

// Aynı iskeleti ve malzemeyi paylaşan iskeletli parçaları (gövde, baş, saç...) tek parçada birleştir.
// Klonlamadan önce kaynak modele uygulanır; her karakter 7 yerine 3-4 çizim yapar.
export function mergeSkinned(root){
 const groups=new Map();
 root.traverse(o=>{
  if(!o.isSkinnedMesh||Array.isArray(o.material)||o.morphTargetInfluences)return;
  const k=o.material.uuid+'|'+o.skeleton.bones[0]?.uuid+'|'+o.skeleton.bones.length+'|'+o.parent?.uuid+'|'+Object.keys(o.geometry.attributes).sort().join(',')+'|'+(+!!o.geometry.index);
  (groups.get(k)??groups.set(k,[]).get(k)).push(o);
 });
 let saved=0;
 for(const list of groups.values()){
  if(list.length<2)continue;
  const f=list[0];
  if(!list.every(o=>o.bindMatrix.equals(f.bindMatrix)&&o.matrix.equals(f.matrix)&&o.skeleton.bones.every((b,i)=>b===f.skeleton.bones[i])&&o.skeleton.boneInverses.every((m,i)=>m.equals(f.skeleton.boneInverses[i]))))continue;
  let merged=null;try{merged=mergeGeometries(list.map(o=>o.geometry),false);}catch{}
  if(!merged)continue;
  const m=new T.SkinnedMesh(merged,f.material);m.name=f.name;m.position.copy(f.position);m.quaternion.copy(f.quaternion);m.scale.copy(f.scale);
  m.castShadow=f.castShadow;m.receiveShadow=f.receiveShadow;m.frustumCulled=f.frustumCulled;
  f.parent.add(m);m.bind(f.skeleton,f.bindMatrix);
  for(const o of list)o.removeFromParent();saved+=list.length-1;
 }
 return saved;
}
