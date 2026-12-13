/**
 * 3B model paketlerinin oyuna yerleştirilmesi.
 * Modeller yüklenince eski kutu-parçalı eşyalar (korkuluk, bank, gişe, baba,
 * çanta, fener, cadde binaları, ağaçlar) sahneden kaldırılır ve aynı yere,
 * aynı çarpışma alanıyla modelleri konur. Model yüklenemezse eski görünüm kalır.
 * Ayrıca caddeye trafik, denizin üstüne martılar eklenir.
 */
import * as T from 'game:vendor/three.module.js';
import {GLTFLoader} from 'game:vendor/GLTFLoader.js';
import {CITY,MODEL_ROW} from 'game:city.mjs';
import {instanceAll,mergeLocal,mergeSkinned} from 'game:scene-batches.mjs';

const loader=new GLTFLoader(), cache=new Map();
export function loadProp(name){
 if(!cache.has(name))cache.set(name,loader.loadAsync(globalThis.offlineAsset('props/'+name+'.glb')).then(g=>{g.__name=name;mergeSkinned(g.scene);return g;}).catch(e=>{console.warn('Model yüklenemedi:',name,e?.message);return null;}));
 return cache.get(name);
}
let rs=20231;const rnd=()=>((rs=(Math.imul(1664525,rs)+1013904223)>>>0)/4294967296);

function prepare(root,{shadow=true,glow=2.2}={}){
 root.traverse(o=>{
  if(!o.isMesh)return;
  o.castShadow=shadow;o.receiveShadow=true;
  const ms=Array.isArray(o.material)?o.material:[o.material];
  for(const m of ms){
   if(/GLOW/i.test(m.name)){m.emissive=m.emissive??new T.Color();if(m.emissive.getHex()===0)m.emissive.copy(m.color);m.emissiveIntensity=glow;m.toneMapped=true;}
   if(m.map)m.map.anisotropy=4;
  }
 });
 return root;
}
function place(gltf,parent,x,y,z,ry=0,s=1,opts){
 const o=prepare(gltf.scene.clone(true),opts);
 o.userData.prop=gltf.__name;o.position.set(x,y,z);o.rotation.y=ry;if(Array.isArray(s))o.scale.set(...s);else o.scale.setScalar(s);
 parent.add(o);return o;
}
const drop=g=>{if(g){g.removeFromParent();g.traverse?.(o=>{if(o.isMesh)o.geometry!==undefined;});}};

export function mountProps({scene,cpu,refs,collisions,plazaLights,crowdPeople}){
 const root=new T.Group();root.name='3B model eşyaları';scene.add(root);
 const live=new T.Group();live.name='Hareketli modeller';scene.add(live);
 const movers={cars:[],gulls:[],boats:[],cats:[],ferry:null};
 if(cpu)return {ready:Promise.resolve(false),update(){}};
 const tasks=[];
 const use=(name,fn)=>tasks.push(loadProp(name).then(g=>{if(g)try{fn(g);}catch(e){console.warn('Yerleştirme hatası',name,e);}return g;}));

 // --- İskele
 use('korkuluk',g=>{
  drop(refs.pierRail);
  const spans=[[-28.5,-7.1],[-5.68,3.02],[4.63,5.72]];
  for(const [a,b] of spans){const n=Math.max(1,Math.round((b-a)/2)),len=(b-a)/n;
   for(let i=0;i<n;i++)place(g,root,3.63,0,a+len*(i+.5),0,[1,1,len/2],{shadow:true});}
 });
 use('bank',g=>{for(const b of refs.pierBenches){place(g,root,b.position.x,0,b.position.z,0,1);drop(b);}});
 use('gise',g=>{drop(refs.kiosk);place(g,root,-2.79,0,-17.62,0,1,{glow:.7});});
 tasks.push(Promise.all([loadProp('baba'),loadProp('gemi_halati')]).then(([g,h])=>{
  if(!g)return;drop(refs.pierBollards);drop(refs.bollard);
  for(const [x,z] of [[3.32,-11.6],[3.32,-16.9],[3.32,-24.5],[9.46,-6.57]]){place(g,root,x,0,z,0,1);if(h)place(h,root,x,0,z,rnd()*6,1);}
 }));
 use('cankurtaran',g=>{for(const z of [-1.4,-13.0,-22.4])place(g,root,3.5,.42,z,Math.PI,1);});
 use('valiz_siyah',g=>{
  const real=refs.bags.bag,decoy=refs.bags.decoy;
  if(real){const o=place(g,real.parent,real.position.x,real.position.y,real.position.z,real.rotation.y+Math.PI/2,1.3);drop(real);}
  if(decoy){const o=place(g,decoy.parent,decoy.position.x,decoy.position.y,decoy.position.z,decoy.rotation.y+Math.PI/2,1.3);
   o.traverse(m=>{if(m.isMesh&&/martı|marti/i.test(m.material.name))m.visible=false;});drop(decoy);}
 });
 if(refs.ship&&!/[?&]eskivapur=1/.test(location.search))use('vapur',g=>{
  for(const c of refs.ship.children.slice())if(!c.isLight)c.visible=false;
  mergeLocal(place(g,refs.ship,0,-.57+.14,1.4,0,1));
 });
 use('iskele_turnikesi',g=>{place(g,root,1.8,0,8.5,Math.PI/2,1);collisions.push({x:1.8,z:8.5,hx:1.5,hz:.42});});
 use('cop_kutusu',g=>{for(const [x,z] of [[-2.45,-9.6],[4.35,12.2],[19.1,27.9],[-2.5,27.7]])place(g,root,x,0,z,rnd()*6,1);});

 // İskele sundurması: düz tahta çatı yerine dökme demir direkli modüller; altına ahşap kazıklar
 tasks.push(Promise.all([loadProp('iskele_sundurma'),loadProp('iskele_sundurma_bas')]).then(([m,head])=>{
  if(!m)return;drop(refs.pierRoof);
  for(let i=0;i<4;i++){const z=-3.4-i*6;place(m,root,.5,0,z,0,1,{shadow:true});}
  place(head??m,root,.5,0,2.6,0,1,{shadow:true});
 }));
 use('ahsap_iskele_kazik',g=>{for(let z=2.6;z>-27;z-=6)for(const x of [-.95,2.15])place(g,root,x,-3.0,z,0,1,{shadow:false});});
 // Bekleme salonu
 use('emanet_rafi',g=>{for(const x of [-1.25,1.65])place(g,root,x,0,-33.06,-Math.PI/2,1,{shadow:false});});
 use('duvar_saati',g=>place(g,root,.25,2.38,-33.3,-Math.PI/2,1,{shadow:false}));
 use('tarife_panosu',g=>place(g,root,-1.93,1.2,-25.9,-Math.PI/2,1,{shadow:false}));
 for(const [n,x,z,r] of [['valiz_kahve',-2.55,-32.95,.3],['bavul_metal_koseli',2.95,-32.9,-.2],['denizci_torbasi',-2.6,-31.9,1.2],['sepet_hasir',3.0,-31.95,2.1]])
  use(n,g=>place(g,root,x,0,z,r,1,{shadow:false}));
 // Su: tekneler, şamandıra, uzaktaki vapur
 use('balikci_teknesi',g=>{const o=place(g,live,17,-.62,1.5,.25,1,{shadow:false});mergeLocal(o);movers.boats.push({o,y:-.62,ph:0});});
 use('sandal',g=>{const o=place(g,live,-6.2,-.62,7.2,1.3,1,{shadow:false});movers.boats.push({o,y:-.62,ph:1.7});});
 use('samandira',g=>{for(const [x,z] of [[22,-8],[34,-24],[-9,-36]]){const o=place(g,live,x,-.66,z,0,1.6,{shadow:false});movers.boats.push({o,y:-.66,ph:x});}});
 use('uzak_vapur',g=>{const o=place(g,live,-90,-.7,-75,Math.PI/2,1,{shadow:false,glow:2.4});mergeLocal(o);movers.ferry=o;});
 use('olta_ve_kova',g=>place(g,root,25.3,0,24.3,-Math.PI/2,1,{shadow:false}));
 // Kediler
 Promise.all([loadProp('kedi'),loadProp('kedi_2')]).then(([a,b])=>{
  const cats=[[a,'Sleep',-1.6,16.6,.4],[b,'Sit',-1.2,-16.4,1.2],[a,'Walk',0,0,0]];
  for(const [g,clip,x,z,ry] of cats){
   if(!g)continue;const o=prepare(g.scene.clone(true),{shadow:false});live.add(o);
   const mixer=new T.AnimationMixer(o),c=g.animations.find(k=>k.name===clip)??g.animations[0];mixer.clipAction(c).play();
   const cat={o,mixer,walk:clip==='Walk',t:0};
   if(!cat.walk){o.position.set(x,0,z);o.rotation.y=ry;}
   movers.cats.push(cat);
  }
 });

 // --- Meydan
 use('fener_diregi',g=>{
  drop(refs.lanterns);
  for(const s of refs.lanternSpots){place(g,root,s.x,0,s.z,0,1);}
  for(const p of plazaLights){const s=refs.lanternSpots.find(s=>Math.abs(s.x+s.dir*.34-p.x)<.05&&Math.abs(s.z-p.z)<.05);if(s){p.x=s.x;p.y=3.0;}}
 });
 use('cay_ocagi',g=>place(g,root,9.6,0,27.45,Math.PI/2,1));
 use('simit_tezgahi',g=>place(g,root,5.2,0,13.5,-Math.PI/2,1));
 use('telefon_kulubesi',g=>place(g,root,-2.3,0,29.5,Math.PI/2,1));
 use('gazete_bufesi',g=>place(g,root,23.0,0,29.6,Math.PI/2,1));
 use('tabela_durak',g=>place(g,root,29.5,0,30.4,Math.PI/2,1));
 use('tabela_sokak',g=>place(g,root,9.0,0,30.5,Math.PI/2,1));

 // --- Cadde: binalar ve çınarlar
 // Aynı bina ikinci kez kullanıldığında sıvası başka renge boyanır, panjurları değişir, tabelası başka dükkân olur.
 const PLASTER=['#d9c9a3','#c98f7a','#e6dcc4','#a9b9a2','#c9a26f','#b3b8bc','#d8b4a0','#9fb3b8','#e0c48f','#bfa6c4'];
 const SHUTTER=['#3f5d45','#6b2f2a','#33485e','#5c4a32','#2f4f4f'];
 const SHOPS=['BAKKAL','KUAFÖR','SAATÇİ','KİTABEVİ','BÖREKÇİ','MANAV','LOSTRA','TUHAFİYE','KASAP','BERBER','ŞARKÜTERİ','ÇİÇEKÇİ','NALBUR','KAHVEHANE'];
 const avgCache=new Map();
 function avgColor(tex){
  if(avgCache.has(tex))return avgCache.get(tex);
  let c=new T.Color(.6,.55,.5);
  try{const cv=document.createElement('canvas');cv.width=cv.height=8;const x=cv.getContext('2d');x.drawImage(tex.image,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let r=0,gg=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];gg+=d[i+1];b+=d[i+2];}const n=d.length/4;c=new T.Color().setRGB(r/n/255,gg/n/255,b/n/255,T.SRGBColorSpace);}catch{}
  avgCache.set(tex,c);return c;
 }
 function signTexture(text,w=512,h=128){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');
  x.fillStyle=['#1e3b33','#3a2018','#1d2a3d','#2d2a1c'][text.length%4];x.fillRect(0,0,w,h);
  x.strokeStyle='#c9a560';x.lineWidth=6;x.strokeRect(8,8,w-16,h-16);
  x.fillStyle='#f0d9a4';x.font='bold 62px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2+4);
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.flipY=false;return t;
 }
 function repaint(o,seed){
  const want=new T.Color(PLASTER[seed%PLASTER.length]),shut=new T.Color(SHUTTER[seed%SHUTTER.length]);
  o.traverse(m=>{
   if(!m.isMesh)return;const mat=m.material;
   if(/sıva/i.test(mat.name)&&mat.map){const a=avgColor(mat.map),c=mat.clone();c.color.setRGB(want.r/Math.max(a.r,.05),want.g/Math.max(a.g,.05),want.b/Math.max(a.b,.05));c.userData.unique=true;m.material=c;}
   else if(/boyalı ahşap/i.test(mat.name)&&mat.map){const a=avgColor(mat.map),c=mat.clone();c.color.setRGB(shut.r/Math.max(a.r,.05),shut.g/Math.max(a.g,.05),shut.b/Math.max(a.b,.05));c.userData.unique=true;m.material=c;}
   else if(/tabela/i.test(mat.name)){const c=mat.clone();c.map=signTexture(SHOPS[seed%SHOPS.length]);if(c.emissiveMap)c.emissiveMap=c.map;c.userData.unique=true;m.material=c;}
  });
 }
 const WIDTH={1:7.35,2:8.25,3:8.72,4:7.70,5:8.92,6:8.12,7:6.85,8:8.8,9:9.9,10:10.85,11:4.0,12:11.82,13:10.85,14:11.3,15:8.94,16:11.91};
 // Tek olması gereken yapılar sabit yerde: karakol meydanın tam karşısında, sinema, han ve cami avlusu caddenin iki yanında.
 const LANDMARKS=[[13,-14],[15,12.5],[14,33],[16,56]];
 const GENERIC=[1,2,3,4,5,6,7,8,9,10,11,12];
 const buildingsDone=Promise.all(Object.keys(WIDTH).map(i=>loadProp('bina_'+String(i).padStart(2,'0')))).then(list=>{
  const models=Object.fromEntries(Object.keys(WIDTH).map((k,j)=>[k,list[j]]));
  if(!Object.values(models).some(Boolean))return;
  drop(refs.streetRow);
  const uses={},mat=new T.MeshStandardMaterial({color:'#1b1e22',roughness:.95});
  let bag=[],x=MODEL_ROW[0],last=-1,k=0;
  const pending=LANDMARKS.filter(([i])=>models[i]);
  const nextGeneric=()=>{if(!bag.length){bag=GENERIC.filter(i=>models[i]).sort(()=>rnd()-.5);if(bag[0]===last&&bag.length>1)bag.push(bag.shift());}return bag.shift();};
  while(x<MODEL_ROW[1]){
   let i;
   const lm=pending[0];
   if(lm&&x+WIDTH[lm[0]]/2>=lm[1]-3){i=lm[0];pending.shift();}
   else{
    if(rnd()<.08&&k>1&&last!==0){const gap=2.4+rnd()*1.6;const a=new T.Mesh(new T.BoxGeometry(gap,.1,12),mat);a.position.set(x+gap/2,-.07,CITY.frontZ+6);root.add(a);x+=gap;last=0;continue;}
    i=nextGeneric();
   }
   const g=models[i],w=WIDTH[i];if(!g){x+=w;continue;}
   const copy=(uses[i]=(uses[i]??-1)+1);
   const o=place(g,root,x+w/2,0,CITY.frontZ+4,Math.PI/2,1,{shadow:false,glow:1.6});
   if(copy>0)repaint(o,copy*7+i);
   x+=w;k++;last=i;
  }
 });
 const treesDone=loadProp('cinar_agaci').then(g=>{if(!g)return;
  drop(refs.treeRow);
  for(let tx=CITY.minX+10.5;tx<CITY.maxX;tx+=13){
   if(CITY.crossings.some(c=>Math.abs(tx-c)<3.5))continue;
   place(g,root,tx,0,30.25,rnd()*6,.62+rnd()*.12,{shadow:false});
  }
 });

 // --- Trafik
 const carNames=['otomobil_sedan_bej','otomobil_sedan_acik_mavi','otomobil_sedan_beyaz','taksi','dolmus','taksi'];
 Promise.all(carNames.map(loadProp)).then(list=>{
  list.forEach((g,i)=>{
   if(!g)return;
   const dir=i%2?1:-1,o=prepare(g.scene.clone(true),{shadow:false,glow:2.6});mergeLocal(o);
   o.rotation.y=dir>0?Math.PI/2:-Math.PI/2;live.add(o);
   const len=carNames[i]==='dolmus'?5.2:4.3;
   movers.cars.push({o,dir,len,x:dir>0?-60+i*22:100-i*22,z:dir>0?35.9:32.7,v:8,max:7.5+rnd()*3,wait:0});
  });
 });
 // --- Martılar
 loadProp('marti').then(g=>{
  if(!g)return;
  for(let i=0;i<5;i++){
   const o=prepare(g.scene.clone(true),{shadow:false});o.scale.setScalar(1.15);live.add(o);
   const mixer=new T.AnimationMixer(o),clips=Object.fromEntries(g.animations.map(a=>[a.name,a]));
   const fly=mixer.clipAction(clips.Fly??g.animations[0]),glide=clips.Glide?mixer.clipAction(clips.Glide):null;
   fly.play();fly.time=i*.21;
   movers.gulls.push({o,mixer,fly,glide,cx:4+rnd()*10,cz:-8+rnd()*18,r:7+rnd()*9,h:6+rnd()*5,w:(rnd()<.5?1:-1)*(.16+rnd()*.12),a:rnd()*6.28,gl:false});
  }
 });

 const ready=Promise.all([...tasks,buildingsDone,treesDone]).then(()=>{const r=instanceAll(root);console.info('Toplu çizim',r);return true;});
 function update(dt,now,camera){
  const peds=crowdPeople?.()??[];
  for(const c of movers.cars){
   // önündeki araç
   let target=c.max;
   for(const d of movers.cars){if(d===c||d.dir!==c.dir)continue;const gap=(d.x-c.x)*c.dir;if(gap>0&&gap<c.len/2+d.len/2+6)target=Math.min(target,Math.max(0,(gap-c.len/2-d.len/2-2)*1.2));}
   // yaya geçidi
   for(const xc of CITY.crossings){
    const ahead=(xc-c.x)*c.dir-c.len/2;
    if(ahead>-.5&&ahead<14&&peds.some(([px,pz])=>Math.abs(px-xc)<2.4&&pz>CITY.roadZ0-.8&&pz<CITY.roadZ1+.8))target=Math.min(target,Math.max(0,(ahead-2.2)*.9));
   }
   c.v+=(target-c.v)*Math.min(1,dt*(target<c.v?3:1.1));
   c.x+=c.dir*c.v*dt;
   if(c.dir>0&&c.x>110)c.x=-70-rnd()*30;if(c.dir<0&&c.x<-70)c.x=110+rnd()*30;
   c.o.position.set(c.x,-.07,c.z);
  }
  for(const b of movers.boats){b.o.position.y=b.y+Math.sin(now*1.1+b.ph)*.05;b.o.rotation.z=Math.sin(now*.8+b.ph)*.03;b.o.rotation.x=Math.sin(now*.6+b.ph*2)*.02;}
 if(movers.ferry){const f=movers.ferry;f.position.x+=dt*3.2;if(f.position.x>150)f.position.x=-120;f.position.y=-.7+Math.sin(now*.7)*.05;}
 for(const c of movers.cats){
  if(c.walk){ // meydanın doğu korkuluğu boyunca gidip gelen kedi
   c.t+=dt*.45;const L=12,u=c.t%(2*L),d=u<L?1:-1,pz=13+(u<L?u:2*L-u);
   c.o.position.set(24.2,0,pz);c.o.rotation.y=d>0?-Math.PI/2:Math.PI/2;
  }
  c.mixer.update(dt);
 }
 for(const g of movers.gulls){
   g.a+=g.w*dt;const x=g.cx+Math.cos(g.a)*g.r,z=g.cz+Math.sin(g.a)*g.r,y=g.h+Math.sin(now*.5+g.r)*1.2;
   g.o.position.set(x,y,z);
   // teğet yönü: martının burnu +Z
   const tx=-Math.sin(g.a)*Math.sign(g.w),tz=Math.cos(g.a)*Math.sign(g.w);
   g.o.rotation.set(0,Math.atan2(tx,tz),-Math.sign(g.w)*.35);
   const glide=Math.sin(now*.3+g.r)>.35;
   if(g.glide&&glide!==g.gl){g.gl=glide;(glide?g.glide:g.fly).reset().fadeIn(.6).play();(glide?g.fly:g.glide).fadeOut(.6);}
   g.mixer.update(dt);
  }
 }
 return {ready,update,root,live};
}
