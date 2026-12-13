import {actorAssets,actorAsset} from 'game:family-flow.mjs';
import * as T from 'game:vendor/three.module.js';
import { GLTFLoader } from 'game:vendor/GLTFLoader.js';
import { clone } from 'game:vendor/SkeletonUtils.js';
const loader=new GLTFLoader(), bundles=new Map();
let loading=null;
export function getBundle(name){return bundles.get(name);}
export function loadActors(){return loading??=loadAll();}
async function loadAll(){
 const load=async name=>{
  try{
   const f=await loader.loadAsync(globalThis.offlineAsset('people/'+name+'.glb'));
   try{const {mergeSkinned}=await import('game:scene-batches.mjs');mergeSkinned(f.scene);}catch{}
   const clips=Object.fromEntries(f.animations.map(a=>[a.name,a]));
   const bounds=new T.Box3().setFromObject(f.scene,true);
   if(!clips.Walk||!clips.Idle||!Number.isFinite(bounds.min.y)||bounds.max.y-bounds.min.y<1)throw new Error('invalid figure');
   bundles.set(name,{model:f.scene,clips,bounds});
  }catch(e){console.warn('Low-poly passenger fallback:',name,e.message);}
 };
 await Promise.all(actorAssets.map(load));
}
export function attachActors(people){
 for(const a of people){
  const setup=bundles.get(actorAsset(a.c));if(a.visual||!setup)continue;
  const g=clone(setup.model),old=a.g.children.slice();
  g.scale.setScalar(1.74/(setup.bounds.max.y-setup.bounds.min.y));
  g.position.y=-setup.bounds.min.y*g.scale.y;
  // Rocketbox characters face positive Z; the local navigation convention is negative Z.
  g.rotation.y=Math.PI/2; // ek animasyon paketinde karakterler +X yönüne bakıyor
  g.traverse(m=>{if(m.isMesh){m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;}});
  a.g.add(g);for(const child of old)child.visible=false;
  a.visual={g,mixer:new T.AnimationMixer(g),mode:'',action:null,setup};
 }
}
export function animateActor(a,mode,dt,frame,dist){
 if(!a.visual)return;
 const v=a.visual;
 if(v.mode!==mode){
  const next=v.mixer.clipAction(v.setup.clips[mode]??v.setup.clips.Idle);
  if(v.action!==next){
    if(v.action)v.action.fadeOut(.19);
    next.reset().setEffectiveWeight(1).setEffectiveTimeScale(mode==='Walk'?(a.c.walkRate??(.72+a.c.speed*.23)):.92).fadeIn(v.action ? .19 : 0).play();
    if(!v.action&&mode==='Walk')next.time=a.offset*next.getClip().duration;
    v.action=next;
  }
  v.mode=mode;
 }
 v.elapsed=(v.elapsed??0)+dt;
 const pace=dist<5?1:dist<10?2:dist<23?4:7;
 if((frame+a.index)%pace===0){v.mixer.update(v.elapsed);v.elapsed=0;}
}
