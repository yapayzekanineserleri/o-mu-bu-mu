/**
 * Kent kıyısı: Yolcu Meydanı'nın güneyindeki kaldırım, cadde, karşı kaldırım ve
 * İstanbul usulü bina sırası. Meydan artık denizin ortasında bir ada değil;
 * yolcular bu caddeden gelip iskeleye yürür.
 * Koordinatlar metre. Meydanın güney kenarı z=28.2.
 */
import * as T from 'game:vendor/three.module.js';
import {worldPBR} from 'game:graphics.mjs';

export const MODEL_ROW=[-50,82]; // bu aralıkta procedural cepheler 3B bina modelleriyle değişir
export const CITY=Object.freeze({
 walkZ0:28.2, walkZ1:31.0,      // meydana bitişik kaldırım (oyuncu yürüyebilir)
 roadZ0:31.0, roadZ1:37.6,      // cadde
 farZ0:37.6, farZ1:40.2,        // karşı kaldırım
 frontZ:40.2,                   // bina cepheleri
 minX:-70, maxX:105,
 crossings:[6.4,16.6]           // yaya geçitleri (meydan girişleriyle hizalı)
});

let seed=91731;
const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const pick=a=>a[Math.floor(rnd()*a.length)];

const PAINTS=['#c9a77a','#b98a74','#d8c9a8','#9fae98','#c48f6a','#b7b3a2','#a98f7f','#d2b48c','#8fa1a6','#c7a08f'];
const SHOPS=['LOKANTA','ÇAY EVİ','ECZANE','KIRTASİYE','FIRIN','TERZİ','BAKKAL','KUAFÖR','SAATÇİ','KİTABEVİ','BÖREKÇİ','LOSTRA'];

// Bir cephe dokusu: pencere ızgarası, kepenkler, dükkân camı. Ayrı emissive doku yanan camları verir.
const facadeCache=new Map();
function facadeTextures(floors,bays,shop,lit){
 const key=floors+'-'+bays+'-'+(shop||'');if(facadeCache.has(key))return facadeCache.get(key);
 const out=makeFacade(floors,bays,shop,lit);facadeCache.set(key,out);return out;
}
function makeFacade(floors,bays,shop,lit){
 const W=bays*96,H=floors*120+150;
 const c=document.createElement('canvas'),e=document.createElement('canvas');
 c.width=e.width=W;c.height=e.height=H;
 const g=c.getContext('2d'),q=e.getContext('2d');
 g.fillStyle='#ffffff';g.fillRect(0,0,W,H);q.fillStyle='#000';q.fillRect(0,0,W,H);
 // sıva lekeleri
 for(let i=0;i<70;i++){g.fillStyle=`rgba(60,50,40,${.02+rnd()*.05})`;g.beginPath();g.ellipse(rnd()*W,rnd()*H,10+rnd()*60,6+rnd()*40,0,0,7);g.fill();}
 // kat silmeleri
 g.fillStyle='rgba(255,255,255,.55)';for(let f=1;f<=floors;f++)g.fillRect(0,H-150-f*120+108,W,7);
 // yağmur izleri
 for(let i=0;i<bays*3;i++){const x=rnd()*W;const grd=g.createLinearGradient(0,0,0,H);grd.addColorStop(0,'rgba(40,35,30,.10)');grd.addColorStop(1,'rgba(40,35,30,0)');g.fillStyle=grd;g.fillRect(x,0,3+rnd()*5,H*.7);}
 for(let f=0;f<floors;f++)for(let b=0;b<bays;b++){
  const x=b*96+22,y=H-150-(f+1)*120+18,w=52,h=78;
  g.fillStyle='rgba(235,225,205,.9)';g.fillRect(x-6,y-6,w+12,h+14);       // pervaz
  const on=rnd()<lit;
  if(on){
   const warm=rnd()<.8;
   const grad=q.createLinearGradient(0,y,0,y+h);
   grad.addColorStop(0,warm?'#ffcf8a':'#d8e4ff');grad.addColorStop(1,warm?'#e59a52':'#8fa6d6');
   q.fillStyle=grad;q.fillRect(x,y,w,h);
   g.fillStyle=warm?'#f3c17d':'#b8c8ea';g.fillRect(x,y,w,h);
   // perde
   if(rnd()<.6){q.fillStyle='rgba(0,0,0,.45)';q.fillRect(x+(rnd()<.5?0:w*.55),y,w*.45,h);}
  }else{
   g.fillStyle='#1c2329';g.fillRect(x,y,w,h);
   if(rnd()<.45){g.fillStyle=pick(['#5d6b5a','#6f5a48','#55606a']);g.fillRect(x-2,y-2,w+4,h+4);
    g.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<9;k++)g.fillRect(x,y+k*9,w,3);}
  }
  g.fillStyle='rgba(225,215,195,.95)';g.fillRect(x+w/2-2,y,4,h);g.fillRect(x,y+h*.38,w,4); // kayıt
 }
 // zemin kat: dükkân
 const y0=H-150;
 g.fillStyle='#2a2320';g.fillRect(0,y0,W,150);
 if(shop){
  g.fillStyle='#1d2b2e';g.fillRect(0,y0+6,W,34);
  q.fillStyle='#000';
  g.font='bold 24px Georgia';g.textAlign='center';g.fillStyle='#f1dfb8';g.fillText(shop,W/2,y0+31);
  q.font='bold 24px Georgia';q.textAlign='center';q.fillStyle='#b98f55';q.fillText(shop,W/2,y0+31);
  const open=rnd()<.75;
  for(let b=0;b<bays;b++){
   const x=b*96+10,y=y0+48,w=76,h=96;
   if(open){
    const gr=q.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#ffd9a0');gr.addColorStop(1,'#c47c3c');
    q.fillStyle=gr;q.fillRect(x,y,w,h);g.fillStyle='#e8b778';g.fillRect(x,y,w,h);
    g.fillStyle='rgba(60,40,25,.6)';q.fillStyle='rgba(0,0,0,.55)';
    for(let k=0;k<3;k++){const sx=x+8+rnd()*(w-30),sh=20+rnd()*40;g.fillRect(sx,y+h-sh,14+rnd()*14,sh);q.fillRect(sx,y+h-sh,14+rnd()*14,sh);}
   }else{
    g.fillStyle='#5c6266';g.fillRect(x,y,w,h);g.fillStyle='rgba(0,0,0,.3)';for(let k=0;k<16;k++)g.fillRect(x,y+k*6,w,2);
   }
  }
 }else{
  for(let b=0;b<bays;b++){const x=b*96+26,y=y0+40;g.fillStyle='#3b2f28';g.fillRect(x,y,44,110);g.fillStyle='#4a3a31';g.fillRect(x+4,y+4,36,102);}
 }
 const mk=(cv,srgb)=>{const t=new T.CanvasTexture(cv);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;};
 return {map:mk(c,true),emissiveMap:mk(e,true)};
}

export function cityScene({cpu,scene}){
 seed=91731;
 const root=new T.Group();root.name='Kent kıyısı';scene.add(root);
 const M=(c,r=.9,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const boxG=new T.BoxGeometry(1,1,1);
 let into=root;const streetRow=new T.Group(),treeRow=new T.Group();streetRow.name='Cadde bina sırası';treeRow.name='Cadde ağaçları';root.add(streetRow,treeRow);
 const add=(m,w,h,d,x,y,z,ry=0)=>{const o=new T.Mesh(boxG,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.y=ry;into.add(o);o.receiveShadow=!cpu;return o;};
 const {walkZ0,walkZ1,roadZ0,roadZ1,farZ0,farZ1,frontZ,minX,maxX}=CITY;
 const L=maxX-minX,cx=(minX+maxX)/2;

 // --- zemin: kaldırım taşı, bordür, asfalt
 const paveTex=(()=>{
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  g.fillStyle='#8a8a80';g.fillRect(0,0,256,256);
  for(let y=0;y<8;y++)for(let x=0;x<4;x++){const s=150+Math.floor(rnd()*40);g.fillStyle=`rgb(${s},${s-4},${s-14})`;g.fillRect(x*64+(y%2)*32+2,y*32+2,60,28);}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(L/2.6,1.1);t.anisotropy=8;return t;
 })();
 const asphaltTex=(()=>{
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  g.fillStyle='#2b2f33';g.fillRect(0,0,256,256);
  for(let i=0;i<5000;i++){const s=30+Math.floor(rnd()*40);g.fillStyle=`rgba(${s},${s},${s+4},.6)`;g.fillRect(rnd()*256,rnd()*256,1.5,1.5);}
  for(let i=0;i<6;i++){g.strokeStyle='rgba(15,15,15,.5)';g.lineWidth=1.2;g.beginPath();let x=rnd()*256,y=rnd()*256;g.moveTo(x,y);for(let k=0;k<6;k++){x+=rnd()*30-15;y+=rnd()*30-15;g.lineTo(x,y);}g.stroke();}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(L/7,1);t.anisotropy=8;return t;
 })();
 const pave=cpu?M('#77766c'):worldPBR({name:'kaldirim',size:1.6,color:'#c8c6bd',puddles:.6});
 const pave2=pave;
 const asphalt=cpu?M('#2c3035'):worldPBR({name:'asfalt',size:2.75,color:'#9aa0a6',puddles:.8});
 const curb=M('#9c9a90',.85), paint=new T.MeshStandardMaterial({color:'#d9d6c8',roughness:.6});
 // alt dolgu (suyu kapatır)
 add(M('#3c4044'),L,1.2,90,cx,-.62,walkZ0+45);
 add(pave,L,.12,walkZ1-walkZ0,cx,-.052,(walkZ0+walkZ1)/2).userData.ground=true;
 add(curb,L,.16,.22,cx,-.03,walkZ1-.11);
 add(asphalt,L,.1,roadZ1-roadZ0,cx,-.12,(roadZ0+roadZ1)/2).userData.ground=true;
 add(curb,L,.16,.22,cx,-.03,farZ0+.11);
 add(pave2,L,.12,farZ1-farZ0,cx,-.052,(farZ0+farZ1)/2).userData.ground=true;
 // şerit çizgileri ve yaya geçitleri
 const mid=(roadZ0+roadZ1)/2;
 for(let x=minX;x<maxX;x+=6){if(CITY.crossings.some(c=>Math.abs(x+1.5-c)<3.5))continue;add(paint,3,.012,.13,x+1.5,-.065,mid);}
 for(const c of CITY.crossings)for(let i=0;i<7;i++)add(paint,.45,.012,roadZ1-roadZ0-.6,c-1.6+i*.55,-.064,mid);

 // --- bina sırası
 const facades=[];let x=minX;
 while(x<maxX){
  into=(x>=MODEL_ROW[0]-1&&x<MODEL_ROW[1])?streetRow:root;
  const bays=3+Math.floor(rnd()*3), w=bays*2.4, floors=3+Math.floor(rnd()*3), h=floors*3.1+3.4;
  const gap=rnd()<.13?2.6+rnd()*2:0;
  if(gap){ // ara sokak: karanlık boşluk ve uzakta bir lamba
   add(M('#1d2024'),gap,.1,14,x+gap/2,-.07,frontZ+7);
   x+=gap;continue;
  }
  const color=pick(PAINTS), shop=rnd()<.72?pick(SHOPS):null;
  const depth=9+rnd()*3, bx=x+w/2, bz=frontZ+depth/2;
  if(cpu){add(M(color),w,h,depth,bx,h/2,bz);x+=w;continue;}
  const tex=facadeTextures(floors,bays,shop,.38);
  const face=new T.MeshStandardMaterial({color,map:tex.map,emissive:'#ffffff',emissiveMap:tex.emissiveMap,emissiveIntensity:1.15,roughness:.86});
  const side=M(color,.9);
  const body=new T.Mesh(boxG,[side,side,M('#3d3430',.9),side,face,side]);
  body.scale.set(w,h,depth);body.position.set(bx,h/2,bz);body.rotation.y=Math.PI;into.add(body);
  facades.push(body);
  // korniş, çatı saçağı, balkonlar, tente
  add(M('#e2d6bd',.85),w+.25,.32,.5,bx,h-.15,frontZ-.2);
  add(M('#e2d6bd',.85),w+.1,.18,.28,bx,3.35,frontZ-.12);
  const roof=M(pick(['#7b4a3a','#6b4436','#5e4b44']),.8);
  const r1=add(roof,w+.4,.18,depth*.56,bx,h+.95,frontZ+depth*.26);r1.rotation.x=.42;
  const r2=add(roof,w+.4,.18,depth*.56,bx,h+.95,frontZ+depth*.74);r2.rotation.x=-.42;
  if(rnd()<.6)add(M('#8b6a5c'),.45,1.4,.45,bx+(rnd()-.5)*w*.6,h+1.5,frontZ+depth*.6);
  if(shop&&rnd()<.7){const aw=add(M(pick(['#7d2f2a','#2f5d4a','#8a6a2b','#34495e']),.9),w-.3,.06,1.2,bx,3.05,frontZ-.6);aw.rotation.x=-.28;}
  if(floors>=4&&rnd()<.55){
   for(let f=1;f<floors-1;f+=2){const y=3.4+f*3.1+.05;add(M('#cfc5b0'),w*.8,.1,.75,bx,y,frontZ-.36);
    for(let k=0;k<=Math.floor(w*.8/.25);k++)add(M('#2a2f33',.5,.4),.03,.75,.03,bx-w*.4+k*.25,y+.42,frontZ-.72);
    add(M('#2a2f33',.5,.4),w*.8,.04,.04,bx,y+.8,frontZ-.72);}
  }
  x+=w;
 }
 into=root;
 // arka sıra: yamaçtaki çatılar ve ışıklı pencereler (uzak dekor)
 if(!cpu){
  const backTex=(()=>{const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,128,128);
   for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(rnd()<.3){g.fillStyle=rnd()<.8?'#ffc884':'#cfdcff';g.fillRect(x*16+5,y*16+4,6,9);}
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t;})();
  const backMats=['#5b5650','#615a52','#4f5552','#675d55'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.95,emissive:'#ffffff',emissiveMap:backTex,emissiveIntensity:.9}));
  for(let i=0;i<46;i++){
   const w=6+rnd()*9,h=10+rnd()*14,z=58+rnd()*30,xx=minX+rnd()*L,y=(z-55)*.45;
   // doku tekrarını geometrinin UV'sine yaz: malzeme paylaşılır, birleştirme tek çizime indirir
   const g=new T.BoxGeometry(w,h,6),uv=g.attributes.uv,ox=rnd(),oy=rnd();
   for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*w/6+ox,uv.getY(k)*h/6+oy);
   const o=new T.Mesh(g,pick(backMats));o.position.set(xx,y+h/2,z);root.add(o);
  }
 }

 // --- sokak lambaları ve ağaçlar
 const lampPositions=[],treePositions=[];
 const pole=M('#222a2e',.55,.4), glass=new T.MeshStandardMaterial({color:'#ffe2b0',emissive:'#ffcf8f',emissiveIntensity:3.2});
 const lamp=(lx,lz,dir)=>{
  add(pole,.12,4.6,.12,lx,2.3,lz);add(pole,.26,.35,.26,lx,.17,lz);
  add(pole,.08,.08,.9,lx,4.55,lz+dir*.42);
  add(pole,.36,.12,.36,lx,4.52,lz+dir*.85);add(glass,.24,.16,.24,lx,4.4,lz+dir*.85);
  lampPositions.push({x:lx,y:4.3,z:lz+dir*.85});
 };
 for(let lx=minX+4;lx<maxX;lx+=13){lamp(lx,walkZ1-.45,1);lamp(lx+6.5,farZ0+.45,-1);}
 if(!cpu){
  const trunk=M('#3e3328'),leaf=M('#2f4633',.95);
  const ico=new T.IcosahedronGeometry(1,1);
  for(let tx=minX+10;tx<maxX;tx+=13){
   if(CITY.crossings.some(c=>Math.abs(tx-c)<3))continue;
   const tz=farZ1-.9;into=treeRow;treePositions.push([tx,tz]);add(trunk,.22,3.4,.22,tx,1.7,tz);
   for(let k=0;k<5;k++){const o=new T.Mesh(ico,leaf);const s=1+rnd()*.7;o.scale.set(s*1.2,s,s*1.2);o.position.set(tx+(rnd()-.5)*1.6,3.8+rnd()*1.3,tz+(rnd()-.5)*1.4);treeRow.add(o);}
   into=root;
  }
 }
 // bordür boyunca babalar: oyuncunun caddeye inmediğini görsel olarak anlatır
 const bol=M('#2b3236',.6,.3);
 for(let bx=-3.4;bx<25.6;bx+=1.6){if(CITY.crossings.some(c=>Math.abs(bx-c)<1.2))continue;add(bol,.16,.72,.16,bx,.36,walkZ1-.25);}
 // yaya geçidi işaret direkleri
 for(const c of CITY.crossings)for(const s of [-1.9,1.9]){add(pole,.07,2.6,.07,c+s,1.3,walkZ1-.3);const sg=add(new T.MeshStandardMaterial({color:'#2f6db5',emissive:'#1f4e8f',emissiveIntensity:.6}),.5,.5,.04,c+s,2.45,walkZ1-.3);}

 root.traverse(o=>{if(o.isMesh)o.matrixAutoUpdate=true;});
 return {root,lampPositions,facades,streetRow,treeRow,treePositions};
}
