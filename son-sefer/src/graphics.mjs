/**
 * Görüntü katmanı: ışık hâleleri (bloom), temas gölgeleri (GTAO), renk ayarı,
 * gece gökyüzünden çevre yansıması, lamba ışık havuzları ve PBR zemin dokuları.
 * Telefonda "hafif" kalite: GTAO kapalı, bloom yarım çözünürlükte.
 */
import * as T from 'game:vendor/three.module.js';
import {EffectComposer} from 'game:vendor/post/EffectComposer.js';
import {RenderPass} from 'game:vendor/post/RenderPass.js';
import {ShaderPass} from 'game:vendor/post/ShaderPass.js';
import {UnrealBloomPass} from 'game:vendor/post/UnrealBloomPass.js';
import {OutputPass} from 'game:vendor/post/OutputPass.js';
import {GTAOPass} from 'game:vendor/post/GTAOPass.js';

export function gpuInfo(renderer){
 try{const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
  const name=String(ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER));
  const software=/SwiftShader|llvmpipe|softpipe|Software|Basic Render|Microsoft Basic/i.test(name);
  const strong=/NVIDIA|GeForce|RTX|GTX|Quadro|Radeon RX|Radeon Pro|Radeon\(TM\) RX|Apple M\d (Pro|Max|Ultra)|Intel\(R\) Arc|Arc\(TM\)/i.test(name);
  return {name,software,strong};}catch{return {name:'?',software:false,strong:false};}
}
const GradeShader={
 uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new T.Vector2(1,1)}},
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime;uniform vec2 uRes;varying vec2 vUv;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){
  vec3 c=texture2D(tDiffuse,vUv).rgb;
  float l=dot(c,vec3(.2126,.7152,.0722));
  // gölgelerde hafif petrol mavisi, ışıklarda sıcak amber
  vec3 shadowTint=vec3(.90,1.0,1.08),lightTint=vec3(1.07,1.0,.9);
  c*=mix(shadowTint,lightTint,smoothstep(.15,.75,l));
  // hafif kontrast eğrisi
  c=mix(c,c*c*(3.-2.*c),.22);
  // vinyet
  vec2 q=vUv-.5;q.x*=uRes.x/uRes.y;
  c*=1.-smoothstep(.45,1.15,length(q))*.42;
  // ince film grenı
  c+=(h(vUv*uRes+fract(uTime)*91.7)-.5)*.022;
  gl_FragColor=vec4(c,1.);
 }`
};

export function setupPost({renderer,scene,camera}){
 const w=innerWidth,h=innerHeight;
 const rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:0});
 const composer=new EffectComposer(renderer,rt);
 composer.addPass(new RenderPass(scene,camera));
 let gtao=null,aoSamples=0;
 const bloom=new UnrealBloomPass(new T.Vector2(w,h).multiplyScalar(.5),.5,.5,.85);
 composer.addPass(bloom);
 composer.addPass(new OutputPass());
 const grade=new ShaderPass(GradeShader);composer.addPass(grade);
 function resize(W,H){composer.setSize(W,H);composer.setPixelRatio(renderer.getPixelRatio());grade.uniforms.uRes.value.set(W*renderer.getPixelRatio(),H*renderer.getPixelRatio());}
 function makeAO(){
  gtao=new GTAOPass(scene,camera,innerWidth,innerHeight);
  gtao.output=GTAOPass.OUTPUT.Default;gtao.blendIntensity=.85;
  composer.insertPass(gtao,1);gtao.setSize(innerWidth*renderer.getPixelRatio(),innerHeight*renderer.getPixelRatio());
 }
 /** Seviye uygular: çözünürlük, temas gölgesi (GTAO) ve kenar yumuşatma (MSAA). */
 function setLevel(L){
  renderer.setPixelRatio(L.ratio(devicePixelRatio));
  if(L.ao){
   if(!gtao)makeAO();
   if(aoSamples!==L.ao){aoSamples=L.ao;
    gtao.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1.0,samples:L.ao,distanceFallOff:1,screenSpaceRadius:false});
    gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:L.ao});}
   gtao.enabled=true;
  } else if(gtao)gtao.enabled=false;
  for(const t of [composer.renderTarget1,composer.renderTarget2])if(t.samples!==L.msaa){t.samples=L.msaa;t.dispose();}
  resize(innerWidth,innerHeight);
 }
 /** Temas gölgesi kapalıyken bile gölgelendiricilerini önceden derle: sonradan açılınca takılmasın. */
 function warm(){
  if(!gtao)return;const was=gtao.enabled;gtao.enabled=true;composer.render();gtao.enabled=was;
 }
 resize(w,h);
 return {composer,bloom,get gtao(){return gtao},resize,setLevel,warm,ensureAO(){if(!gtao){makeAO();gtao.enabled=false;}},render(t){grade.uniforms.uTime.value=t;composer.render();}};
}

/** Gece gökyüzü panoramasından yumuşak çevre yansıması (metaller ve ıslak yüzeyler için). */
export function nightEnvironment({renderer,scene,src,intensity=.55}){
 return new Promise(res=>{
  new T.TextureLoader().load(src,tex=>{
   tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;
   const pm=new T.PMREMGenerator(renderer);const env=pm.fromEquirectangular(tex).texture;
   scene.environment=env;scene.environmentIntensity=intensity;tex.dispose();pm.dispose();res(env);
  },undefined,()=>res(null));
 });
}

/** Dünya koordinatından UV alan PBR malzeme (zemin parçaları farklı boyutta olsa da doku ölçüsü sabit kalır). */
export function worldPBR({name,size,color='#ffffff',rough=1,normalScale=1,axis='xz',puddles=0,tint=null}){
 const L=new T.TextureLoader(),get=k=>{const t=L.load(globalThis.offlineAsset('tex/doku_'+name+'_'+k+'.webp'));t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(k==='color')t.colorSpace=T.SRGBColorSpace;return t;};
 const m=new T.MeshStandardMaterial({map:get('color'),normalMap:get('normal'),roughnessMap:get('rough'),roughness:rough,metalness:0,color});
 m.normalScale.set(normalScale,normalScale);
 m.onBeforeCompile=sh=>{
  sh.uniforms.uSize={value:size};sh.uniforms.uPuddle={value:puddles};
  sh.vertexShader='uniform float uSize;\nvarying vec2 vWorldUv;\n'+sh.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
   vec4 wpW=modelMatrix*vec4(position,1.0);
   vWorldUv=${axis==='zx'?'wpW.zx':'wpW.xz'}/uSize;
   #ifdef USE_MAP
   vMapUv=vWorldUv;
   #endif
   #ifdef USE_NORMALMAP
   vNormalMapUv=vWorldUv;
   #endif
   #ifdef USE_ROUGHNESSMAP
   vRoughnessMapUv=vWorldUv;
   #endif`);
  sh.fragmentShader='uniform float uPuddle;\nvarying vec2 vWorldUv;\nfloat pn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),b=fract(sin(dot(i+vec2(1,0),vec2(127.1,311.7)))*43758.5),c=fract(sin(dot(i+vec2(0,1),vec2(127.1,311.7)))*43758.5),d=fract(sin(dot(i+1.,vec2(127.1,311.7)))*43758.5);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}\n'+
   sh.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   float wet=0.;
   if(uPuddle>0.){float n=pn(vWorldUv*.35)*.65+pn(vWorldUv*1.3)*.35;wet=smoothstep(.56,.70,n)*uPuddle;roughnessFactor=mix(roughnessFactor,.06,wet);}`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   if(uPuddle>0.){normal=normalize(mix(normal,normalize(vNormal),wet));}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
   ${tint?'':''}`);
 };
 m.customProgramCacheKey=()=>'wpbr-'+name+axis+puddles;
 return m;
}

/** Lamba altlarında zemine düşen sıcak ışık havuzları: gerçek ışık açmadan gece hissi. */
export function lightPools({scene,spots,color='#ffb46b'}){
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 const grd=g.createRadialGradient(64,64,0,64,64,64);grd.addColorStop(0,'rgba(255,255,255,1)');grd.addColorStop(.35,'rgba(255,255,255,.45)');grd.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=grd;g.fillRect(0,0,128,128);
 const tex=new T.CanvasTexture(c);
 const mat=new T.MeshBasicMaterial({map:tex,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.5,polygonOffset:true,polygonOffsetFactor:-2,toneMapped:false,fog:true});
 const geo=new T.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);
 const mesh=new T.InstancedMesh(geo,mat,spots.length);const m4=new T.Matrix4();
 spots.forEach((s,i)=>{const r=s.r??(s.y?Math.min(9,s.y*1.65):4.5);m4.makeScale(r,1,r);m4.setPosition(s.x,(s.ground??0)+.03,s.z);mesh.setMatrixAt(i,m4);});
 mesh.renderOrder=2;mesh.frustumCulled=false;scene.add(mesh);
 return mesh;
}
