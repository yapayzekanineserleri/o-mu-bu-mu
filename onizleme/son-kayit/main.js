// Havuzlu Villa — cinayet oyunu olay yeri (Three.js, Blender Cycles ile önceden hesaplanmış ışık)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');           // otomatik ekran görüntüsü modu: x,y,z,yaw,pitch (Blender koordinatı)
const $ = (id) => document.getElementById(id);

// Blender (x doğu, y kuzey, z yukarı) -> three (x, y yukarı, -z kuzey)
const B = (x, y, z = 0) => new THREE.Vector3(x, z, -y);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!SHOT });
renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth<850?1.25:1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.NeutralToneMapping;   // beyazlar gri değil beyaz kalsın
renderer.toneMappingExposure = 1.1;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.05, 400);
camera.rotation.order = 'YXZ';
// son işlem: HDR hedef + 4x MSAA, hafif parlama (bloom), AgX ton eşleme OutputPass'te
const rt = new THREE.WebGLRenderTarget(innerWidth * renderer.getPixelRatio(), innerHeight * renderer.getPixelRatio(),
  { type: THREE.HalfFloatType, samples: 2 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.22, 0.55, 1.15);
composer.addPass(bloom);
composer.addPass(new OutputPass());
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
});

// ------------------------------------------------------------ yükleme
addEventListener('error', (e) => { const l = $('loading'); if (l) l.lastElementChild.textContent = 'Hata: ' + e.message; });
addEventListener('unhandledrejection', (e) => { const l = $('loading'); if (l) l.lastElementChild.textContent = 'Yüklenemedi: ' + (e.reason && e.reason.message || e.reason); });
// .glb ve .hdr dosyaları sayfa sunucusunda base64 JSON olarak duruyor; burada çözülüp yükleniyor
// villa.glb sunucuda gzip'li de duruyor (47 MB yerine 30 MB); tarayıcı açabiliyorsa küçüğü indirilir.
const GZ=typeof DecompressionStream==='function'&&!window.ASSETS
const urlOf=n=>window.ASSETS?.[n]||(GZ&&n==='villa.glb'?'villa.glb.gz':n)
const resource=n=>fetch(urlOf(n))
const fast=false;
const sizes={'villa.glb':47147000,'sky.hdr':1784400,'lm_arch.png':4637563,'lm_ext.png':1489574,'lm_furn.png':1081814}
const total = Object.values(sizes).reduce((a, b) => a + b, 0);
const got = {};
const bar = () => { $('loadbar').style.width = `${Math.min(100, (Object.values(got).reduce((a, b) => a + b, 0) / total) * 100)}%`; };
async function grab(url) {
  const r = await resource(url);
  if (!r.ok) throw new Error(url + ' ' + r.status);
  const stream=url==='villa.glb'&&window.gzVilla?r.body.pipeThrough(new DecompressionStream('gzip')):r.body
  let bytes=new Uint8Array(await new Response(stream).arrayBuffer())
  if(url==='villa.glb'&&!window.gzVilla&&bytes[0]===0x1f&&bytes[1]===0x8b)bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  got[url]=bytes.length;bar()
  if(window.ASSETS?.[url])URL.revokeObjectURL(window.ASSETS[url])
  return bytes
}
async function grabB64(url) {
  const txt = new TextDecoder().decode(await grab(url));
  const s = atob(JSON.parse(txt).data), u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return u.buffer;
}
async function grabTex(url) {
  const blob = new Blob([await grab(url)], { type: 'image/png' });
  const t = await new THREE.TextureLoader().loadAsync(URL.createObjectURL(blob));
  return t;
}
// Sıkıştırılmış dokular (KTX2): ekran kartında ~18 kat daha az bellek. Tek dosyalık sürümde çözücü sayfaya gömülü.
const ktxManager = new THREE.LoadingManager();
ktxManager.setURLModifier((u) => window.ASSETS?.['basis/' + u.split('/').pop()] || u);
const ktx2 = new KTX2Loader(ktxManager).setTranscoderPath('lib/basis/').detectSupport(renderer);
// yalnız test: ekran görüntüsü modunda ?rgba ile dokular aynı sıkıştırmadan açılıp düz renk olarak yüklenir (yazılımsal ekran kartında hızlı)
if (SHOT && params.has('rgba')) ktx2.workerConfig = { astcSupported:false, astcHDRSupported:false, etc1Supported:false, etc2Supported:false, dxtSupported:false, bptcSupported:false, pvrtcSupported:false };
const [data, gltf, sky, lmArch, lmFurn, lmExt] = await Promise.all([
  resource('scene.json').then((r) => r.json()),
  grab('villa.glb').then(a=>new GLTFLoader().setKTX2Loader(ktx2).parseAsync(a.buffer,'')),
  grab('sky.hdr').then(a=>new HDRLoader().parse(a.buffer)).then((d) => {
    const t = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, d.type);
    t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.flipY = true; t.needsUpdate = true;
    return t;
  }),
  ...['arch', 'furn', 'ext'].map((g) => grabTex(`lm_${g}.png`)),
]);
const MAXANI = Math.min(16, renderer.capabilities.getMaxAnisotropy());
const LM = { arch: lmArch, furn: lmFurn, ext: lmExt };
for (const t of Object.values(LM)) {
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.channel = 1;
  t.anisotropy = MAXANI; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
}
// paket modelleri (grup 'mdl'): ışık köşe renklerinde; lightmap yerine sabit beyaz doku, köşe rengiyle çarpılır
if (data.lightmaps && data.lightmaps.mdl) {
  const w = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); w.needsUpdate = true; w.channel = 0;
  LM.mdl = w;
}
sky.mapping = THREE.EquirectangularReflectionMapping;
scene.background = sky;
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromEquirectangular(sky).texture;pmrem.dispose();

// ------------------------------------------------------------ malzeme yamaları
// Önceden hesaplanmış yüzeyler: güneş/gök ışığı lightmap'ten gelir; gerçek zamanlı yön ışığı ve
// gök yarımküresi bunlara eklenmez (çift aydınlatma olmasın). Lamba (nokta) ışıkları eklenir.
function stripLights(src, { dir = true, hemi = true }) {
  let c = THREE.ShaderChunk.lights_fragment_begin;
  if (dir) c = c.replaceAll('NUM_DIR_LIGHTS > 0', '0 > 1');
  if (hemi) c = c.replaceAll('NUM_HEMI_LIGHTS > 0', '0 > 1');
  return src.replace('#include <lights_fragment_begin>', c);
}
const BAKED_MAPS = /* glsl */`
#if defined( RE_IndirectDiffuse )
  vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
  vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
#ifdef USE_COLOR
  lightMapIrradiance *= vColor.rgb;
#endif
  irradiance += lightMapIrradiance;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
  float lmL = dot( lightMapIrradiance, vec3( 0.2126, 0.7152, 0.0722 ) ) / 3.14159;
  radiance += iblRadiance * clamp( lmL * 1.6, 0.0, 1.0 );   // gölgede gökyüzü yansımasın
#endif
`;
const uTime = { value: 0 };
function patchBaked(m, opts = {}) {
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = stripLights(sh.fragmentShader, { dir: true, hemi: true })
      .replace('#include <lights_fragment_maps>', BAKED_MAPS);
    if (opts.vert) sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '');   // köşe rengi = ışık, albedoyu boyamasın
    if (opts.caustics) {
      sh.uniforms.uTime = uTime; sh.uniforms.uWaterY = { value: data.water_z };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed,1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vWPos; uniform float uTime; uniform float uWaterY;
        float cz(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); float d=1.0;
          for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=fract(sin(vec2(dot(i+g,vec2(127.1,311.7)),dot(i+g,vec2(269.5,183.3))))*43758.5453);
          o=0.5+0.5*sin(uTime*0.9+6.2831*o); d=min(d,length(g+o-f)); } return d; }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          if (vWPos.y < uWaterY) {
            vec2 q = vWPos.xz * 1.6;
            float c = pow(1.0 - cz(q + vec2(uTime*0.05, 0.0)), 6.0) + pow(1.0 - cz(q*1.3 - vec2(0.0, uTime*0.04)), 6.0);
            float depth = clamp((uWaterY - vWPos.y) / 1.6, 0.0, 1.0);
            totalEmissiveRadiance += diffuseColor.rgb * c * 0.9 * (1.0 - depth * 0.5);
          }`);
    }
  };
  m.customProgramCacheKey = () => 'baked' + (opts.caustics ? 'c' : '') + (opts.vert ? 'v' : '');
}
function patchDynamic(m, { dir = true } = {}) {   // kapılar, iç mekân bitkileri: güneş almasın
  m.onBeforeCompile = (sh) => { sh.fragmentShader = stripLights(sh.fragmentShader, { dir, hemi: false }); };
  m.customProgramCacheKey = () => 'dyn' + dir;
}

const glassMat = new THREE.MeshStandardMaterial({ color: 0xdfe9ea, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.14, depthWrite: false, envMapIntensity: 1.0 });
patchDynamic(glassMat);

const root = gltf.scene;
const SLIDE_NAMES = new Set((data.slides || []).map((x) => 'slide_' + x.name));
const matCache = new Map();
const slidePanels = {};
const hemi = new THREE.HemisphereLight(0xcfe3ff, 0x8a7a62, 1.1);
scene.add(hemi);
const sunDir = new THREE.Vector3(...[data.sun.dir[0], data.sun.dir[2], -data.sun.dir[1]]).normalize();
const sunLight = new THREE.DirectionalLight(0xffdcb0, 3.2);
sunLight.position.copy(sunDir).multiplyScalar(50);
scene.add(sunLight);
let tvScreen = null;
root.traverse((o) => {
  if (!o.isMesh) return;
  const ALL = ['arch', 'furn', 'ext', 'glass', 'tv', 'veg', 'veg_in', 'mdl'];
  const cands = [o.parent && o.parent !== root ? o.parent.name : '', o.name];
  let group = cands.find((n) => ALL.includes(n) || n.startsWith('slide_') || /^(door|clue)_\d+$/.test(n)) || '';
  if (!group) group = ALL.slice().sort((a, b) => b.length - a.length).find((k) => o.name.startsWith(k)) || 'furn';
  group = group.replace(/_\d+$/, (m) => (group.startsWith('slide_') && !SLIDE_NAMES.has(group) ? '' : m));
  o.userData.group = group;
  const mats = Array.isArray(o.material) ? o.material : [o.material];
  const out = mats.map((m) => {
    const mn = (m.name || '').replace(/\.\d+$/, '').toLowerCase();   // paket modellerinde 'abajur.001' gibi adlar
    if (group === 'glass' || mn === 'glass' || mn === 'cam' || mn === 'su' || mn.startsWith('cam_') || mn.startsWith('kristal') || m.transmission > 0 || (m.transparent && m.opacity < 0.6)) return glassMat;
    const key = group + '|' + m.name;
    if (matCache.has(key)) return matCache.get(key);
    let nm = m.clone();
    for (const k of ['map', 'normalMap', 'roughnessMap']) if (nm[k]) { nm[k].anisotropy = MAXANI; nm[k].needsUpdate = true; }
    const cut = m.alphaTest > 0 || /leaf|bloom|yaprak/.test(mn);   // yapraklar: alfa kesme
    const blend = !cut && m.transparent && !!m.map;   // ruj, şarap lekesi gibi yarı saydam izler
    nm.transparent = blend; nm.depthWrite = !blend; nm.opacity = 1; nm.alphaTest = cut ? (m.alphaTest || 0.5) : 0;
    if (cut) nm.side = THREE.DoubleSide;
    if (LM[group]) {
      nm.lightMap = LM[group]; nm.lightMapIntensity = Math.PI * data.lightmaps[group].range;
      if (mn === 'lampshade' || mn === 'abajur') { nm.emissive = new THREE.Color(0xffd9a0); nm.emissiveIntensity = 0.8; nm.userData.lamp = true; }   // lambalar gündüz de yanık (ışığı lightmap'te)
      if (group === 'mdl') nm.vertexColors = true;
      patchBaked(nm, { caustics: m.name === 'pooltile', vert: group === 'mdl' });
    } else if (group === 'veg') {
      nm.envMapIntensity = 0.3;
    } else {
      patchDynamic(nm, { dir: group !== 'veg_in' && !group.startsWith('slide_') && !group.startsWith('door_') });
      nm.envMapIntensity = 0.4;
    }
    if (m.name === 'alarm_ekran') { nm.emissive = new THREE.Color(0x7dff9a); nm.emissiveIntensity = 1.6; nm.toneMapped = false; }
    if (m.name === 'tv_screen') { nm.emissive = new THREE.Color(0xffffff); nm.emissiveIntensity = 0; tvScreen = nm; }
    matCache.set(key, nm);
    return nm;
  });
  o.material = Array.isArray(o.material) ? out : out[0];
  if (group.startsWith('slide_')) (slidePanels[group.slice(6)] ||= []).push(o);
});
// slide panelleri: ayrı nesneler halinde gelir; kökte grupla
scene.add(root);


// ------------------------------------------------------------ havuz suyu
const [PX0, PY0, PX1, PY1] = data.pool;
const waterMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { uTime, sky: { value: sky }, sunDir: { value: sunDir }, uExposure: { value: 1 } },
  vertexShader: /* glsl */`
    varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: /* glsl */`
    uniform float uTime; uniform sampler2D sky; uniform vec3 sunDir; varying vec3 vW;
    float h(vec2 p){ return sin(p.x*1.7+uTime*1.1)*0.5 + sin(p.y*2.3-uTime*0.9)*0.4 + sin((p.x+p.y)*3.9+uTime*1.7)*0.18
                      + sin((p.x*0.7-p.y*1.3)*6.1-uTime*2.3)*0.09 + sin((p.x*2.9+p.y*0.4)*11.0+uTime*3.1)*0.04; }
    vec3 skyLook(vec3 d){ vec2 uv = vec2(atan(d.z, d.x) * 0.15915 + 0.5, asin(clamp(d.y,-1.0,1.0)) * 0.31831 + 0.5); return texture2D(sky, uv).rgb; }
    void main(){
      vec2 p = vW.xz; float e = 0.05;
      vec3 n = normalize(vec3(-(h(p+vec2(e,0.))-h(p-vec2(e,0.)))*0.06/e, 1.0, -(h(p+vec2(0.,e))-h(p-vec2(0.,e)))*0.06/e));
      vec3 v = normalize(cameraPosition - vW);
      float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
      vec3 r = reflect(-v, n);
      vec3 refl = skyLook(r);
      float spec = pow(max(dot(r, sunDir), 0.0), 900.0) * 60.0;
      vec3 deep = vec3(0.02, 0.22, 0.30), shallow = vec3(0.10, 0.55, 0.62);
      vec3 body = mix(shallow, deep, 0.35 + 0.3 * n.x);
      vec3 col = mix(body, refl, fres) + spec * vec3(1.0, 0.85, 0.65);
      float a = clamp(0.38 + fres * 0.6 + spec, 0.0, 1.0);
      gl_FragColor = vec4(col, a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
const water = new THREE.Mesh(new THREE.PlaneGeometry(PX1 - PX0, PY1 - PY0), waterMat);
water.rotation.x = -Math.PI / 2;
water.position.copy(B((PX0 + PX1) / 2, (PY0 + PY1) / 2, data.water_z));
scene.add(water);

// ------------------------------------------------------------ kapılar
const doorMat = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.45 });
const extDoorMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 0.5 });
const handleMat = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 1, roughness: 0.3 });
patchDynamic(doorMat, { dir: false }); patchDynamic(extDoorMat, { dir: true }); patchDynamic(handleMat, { dir: false });
const doors = data.doors.map((d, i) => {
  const w = d.a1 - d.a0, th = d.ext ? 0.07 : 0.045;
  const pivot = new THREE.Group();
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(w - 0.01, d.h - 0.01, th), d.ext ? extDoorMat : doorMat);
  leaf.position.set(w / 2, d.h / 2, 0);
  const hnd = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.09), handleMat);
  hnd.position.set(w / 2 - 0.09, 1.0 - d.h / 2, 0); leaf.add(hnd);
  pivot.add(leaf);
  const dm = d.model && root.getObjectByName('door_' + i);   // paket kapı kanadı (menteşe yerelinde)
  if (dm) { leaf.visible = false; dm.position.set(0, 0, 0); pivot.add(dm); }
  if (d.axis === 'y') { pivot.position.copy(B(d.a0, d.c, 0)); }
  else { pivot.position.copy(B(d.c, d.a0, 0)); pivot.rotation.y = Math.PI / 2; }
  scene.add(pivot);
  const center = d.axis === 'y' ? new THREE.Vector2((d.a0 + d.a1) / 2, d.c) : new THREE.Vector2(d.c, (d.a0 + d.a1) / 2);
  return { ...d, pivot, base: pivot.rotation.y, t: 0, center };
});

// sürme camlar
const slides = (data.slides || []).filter((s) => s.panel).map((s) => ({ ...s, meshes: slidePanels[s.name] || [], t: 0 }));

// ------------------------------------------------------------ lambalar (L ile aç/kapa)
const lampLights = data.lamps.map(([x, y, z]) => {
  const l = new THREE.PointLight(0xffc98a, 0, 7, 2); l.position.copy(B(x, y, z)); l.visible=false;scene.add(l); return l;
});
let lampsOn = false;
function setLamps(on) {
  lampsOn = on;
  lampLights.forEach(l=>{l.visible=on;l.intensity=on?4.5:0});
  for (const m of matCache.values()) if (m.userData.lamp) m.emissiveIntensity = on ? 2.5 : 0.8;
}

// ------------------------------------------------------------ TV
const tvCanvas = document.createElement('canvas'); tvCanvas.width = 1024; tvCanvas.height = 576;
const tvTex = new THREE.CanvasTexture(tvCanvas); tvTex.colorSpace = THREE.SRGBColorSpace;
const tv = data.tv;
const tvPlane = new THREE.Mesh(new THREE.PlaneGeometry(tv.y1 - tv.y0, tv.z1 - tv.z0), new THREE.MeshBasicMaterial({ map: tvTex, toneMapped: false }));
tvPlane.position.copy(B(tv.x - 0.004, (tv.y0 + tv.y1) / 2, (tv.z0 + tv.z1) / 2));
tvPlane.rotation.y = -Math.PI / 2; tvPlane.visible = false; scene.add(tvPlane);
const tvLight = new THREE.PointLight(0x9ec8ff, 0, 5, 2); tvLight.position.copy(B(tv.x - 0.6, (tv.y0 + tv.y1) / 2, 1.4)); tvLight.visible=false;scene.add(tvLight);
function drawTV(t) {
  const c = tvCanvas.getContext('2d');
  const g = c.createLinearGradient(0, 0, 1024, 576); g.addColorStop(0, '#0b2a4a'); g.addColorStop(1, '#123e6b');
  c.fillStyle = g; c.fillRect(0, 0, 1024, 576);
  c.fillStyle = '#c4161c'; c.fillRect(0, 430, 1024, 70);
  c.fillStyle = '#fff'; c.font = 'bold 40px system-ui'; c.fillText('SON DAKİKA', 30, 480);
  c.font = '30px system-ui';
  const msg = 'İş insanı Kerem Aslan villasının havuzunda ölü bulundu • Polis olay yerinde inceleme yapıyor • ';
  const off = (t * 90) % 1400;
  c.save(); c.beginPath(); c.rect(270, 430, 754, 70); c.clip(); c.fillText(msg + msg, 1024 - off, 478); c.restore();
  c.fillStyle = '#ffffffcc'; c.font = 'bold 56px system-ui'; c.fillText('HABER 24', 40, 90);
  c.font = '28px system-ui'; c.fillText('CANLI', 40, 130);
  c.fillStyle = '#ffffff22'; c.fillRect(560, 120, 400, 260);
  c.fillStyle = '#ffffffaa'; c.font = '26px system-ui'; c.fillText('Bodrum • Yalıkavak', 590, 360);
  c.fillStyle = '#000'; c.fillRect(0, 500, 1024, 76);
  c.fillStyle = '#ddd'; c.font = '24px system-ui'; c.fillText(new Date().toLocaleTimeString('tr-TR').slice(0, 5), 940, 548);
  tvTex.needsUpdate = true;
}
let tvOn = false;
function setTV(on) { tvOn = on; tvLight.visible=on; tvPlane.visible = on; tvLight.intensity = on ? 1.6 : 0; }

// ------------------------------------------------------------ olay yeri: ipuçları
const {K,S,A}=await resource('dosya.json').then(r=>r.json())
const stage=$('desk'),page=$('page'),keyName='aslan.sonkayit.dedektif'
let state={faced:[],links:[],memo:'',compare:['',''],ids:[],read:[],pins:[],pairs:[],notes:false,won:false,tries:0}
try{Object.assign(state,JSON.parse(localStorage.getItem(keyName)))}catch{}
function save(){
 $('count').textContent='Dosya   ·   '+state.ids.length+'/16   ↗'
 try{localStorage.setItem(keyName,JSON.stringify(state))}catch{$('count').textContent+=' • geçici'}
}
const has=i=>state.ids.includes(i)
const button=(action,label,cls='')=>'<button class="'+cls+'" data-act="'+action+'">'+label+'</button>'
const title=(tag,h)=>'<small>'+tag+'</small><h2>'+h+'</h2>'
const header=['Kanıtlar','İfadeler','Zaman','Ses analizi','Suçla','Plan','Bağlantılar']
const transcript='<section><small>TERAS   /   KAYIT DÖKÜMÜ</small><p>00.16　Kerem — Leyla, sen olsan… Sen olsan ben daha ilk dekontu gördüğümde anlardın.</p><p>00.17　Kerem — Bunca yıl sana güvendim.</p><p>X — O parayla filmi bitirecektim. Bana bir ay daha ver.</p><p>Kerem — Yarın sabah belgeleri teslim edeceğim.</p><p>00.18　[Su sesi] Kerem — Beni neden ittin? Yardım et! Elimi tut!</p><p>X — Sabah o toplantıya gitmeyeceksin.</p><p>00.19–00.23　[Uzaklaşan adımlar. Su sesi kesiliyor.]</p></section>'
const hints='Çerçevenin arkasında “Bu evde ilk sabahımız, 14 Haziran 2019” yazıyor. Pirinç plakette “Aslan Holding • 30. kuruluş yılı • 2026” okunuyor.'
const lockData={8:['1406','Bu evde ilk sabahımız • GGAA','Salon büfesindeki çerçeveyi incele.'],11:['121617','Son üç çekim • eskiden yeniye yalnız günler • GGGGGG','Mutfaktaki tarihleri sırala.'],16:['1996','Şirketin kuruluş yılı • YYYY','Salon büfesindeki plaketi incele.']}
let current=0
function show(html,tab=0){
 current=tab
 for(const k in keys)keys[k]=false
 touch.move=touch.look=null;dragging=false
 stage.hidden=false
 if(document.pointerLockElement)document.exitPointerLock()
 $('tabs').innerHTML=header.map((s,i)=>button('tab'+i,s,i===tab?'on':'')).join('')+button('close','Kapat ×')
 page.innerHTML=html;stage.firstElementChild.scrollTop=0
}
function closeDesk(){stage.hidden=true;if(matchMedia('(pointer:fine)').matches)lock()}
function clue(i){
 if(i===17){state.notes=true;save();return show(title('SALON   /   BÜFE','Bir ev, bir şirket')+'<p>'+hints+'</p>')}
 let [name,where,time,body]=K[i-1],k=i===15?11:i
 if(lockData[k]&&!state.pins.includes(k)){
 let [code,q,h]=lockData[k]
 show(title(where,name)+'<p>'+q+'</p><form id="pin"><input aria-label="Parola" autocomplete="off" inputmode="numeric" maxlength="'+code.length+'" placeholder="Parola"> <button class="primary">Aç</button><output></output></form><details><summary>İpucu</summary>'+h+'</details>')
 $('pin').onsubmit=e=>{e.preventDefault();if(e.target[0].value===code){state.pins.push(k);revealCase();clue(i)}else e.target.querySelector('output').textContent='Kilit açılmadı. Sıralamayı ve basamak sayısını kontrol et.'};return
 }
 if(!has(i)){state.ids.push(i);sfx('pickup');save()}
 show(title('K '+String(i).padStart(2,'0')+'　/　'+where,name)+'<aside>'+time+'</aside><blockquote>'+body+'</blockquote>'+(i===13?transcript:'')+([13,14,15].includes(i)?button('tab3','Kodları karşılaştır'):'')+' '+button('tab1','İfadeler')+' '+button('tab6','Bağ kur')+' '+button('tab0','Dosyaya dön'))
}
const prompts=['Terasa çıkmadığını söylüyorsun. Bunu nasıl açıklarsın?','Derya’yla hiç yalnız kalmadın mı?','O saatte kolye kimin elindeydi?','Kerem’i son kez sofrada gördüğüne emin misin?','Gece yarısı yayınına nereden bağlandın?']
const rebuttals=['Benim numaramı kaç kişi giyiyor, biliyor musunuz? Bana o gece nerede olduğumu gösterin.','Hisse kavgası ayrı mesele. Masada kiminle oturduğumu soruyorsanız masaya bakın.','Bir numaranın listede yazması başka, o gece elimde ne olduğunu bilmeniz başka.','O kadehi akşam yemeğinde de kullandım. Ne zaman kırıldığını söyleyebilir misiniz?','O saatte sesimi duyan yüzlerce insan var. Radyoya sordunuz mu?']
function papers(){
 return '<option value="">Kanıt seç…</option>'+K.map((k,j)=>has(j+1)?'<option value="'+(j+1)+'">K'+(j+1)+' · '+k[0]+'</option>':'').join('')
}
function suspect(j){
 const [n,b,m,a,id,reply]=S[j]
 if(!state.read.includes(j))state.read.push(j)
 save()
 const done=state.faced.includes(j)
 show(title('TUTANAK 0'+(j+1)+'　 /　'+b,n)+'<p>'+m+'</p><blockquote>“'+a+'”</blockquote>'+
 (done?'<section><small>EK İFADE　 /　K'+id+'</small><p>'+prompts[j]+'</p><blockquote>'+reply+'</blockquote>'+button('k'+id,K[id-1][0])+'</section>':
 '<section><small>İFADEYE İTİRAZ</small><p>Hangi bulgu bu anlatımla çelişiyor?</p><form id="face"><select required aria-label="Karşı kanıt">'+papers()+'</select> <button class="primary">Önüne koy</button><output aria-live="polite"></output></form></section>')+button('tab1','Tüm ifadeler')+' '+button('tab6','Bağlantılar'),1)
 if(!done)$('face').onsubmit=e=>{
  e.preventDefault();const f=e.target,i=+f[0].value
  if(i!==id){
   const other={ '0-5':'Salonda şarap içmek için terasa çıkmam gerekmiyor.', '2-7':'O satırda benim adım bile yok. Kolye diyordunuz, ne kolyesi?', '3-3':'Harfler benim. Kadehi ben kırdıysam Kerem’i de ben mi öldürdüm?', '4-16':'Bildirim gece yarısından önce geldi. Yayında olmadığımı nasıl kanıtlıyor?', '4-13':'O kayıtta adım mı geçiyor? Ben size radyo yayınından söz ediyorum.'}
   f.querySelector('output').textContent='“'+(other[j+'-'+i]||rebuttals[j])+'”';return
  }
  state.faced.push(j);save();sfx('pickup');suspect(j)
 }
}
const threads=[
 ['Kırılma anı','Şezlongun devrildiği zaman aralığını iki görüntüyle sınırla.',8,11,['22.29’dan önce','22.29 ile 23.09 arasında','Gece yarısından sonra'],1,'İlk karede dört şezlong ayakta. İkinci karede Kerem hâlâ hayatta, şezlong yerde. Arbede ile ölüm aynı olay olamaz.','Bir görüntüyü banyodaki telefonda, diğerini çalışma masasındaki bilgisayarda ara.'],
 ['Üçüncü kullanıcı','23.41’de kayda geçen kullanıcıyı iki belgeyle belirle.',7,9,['Efe','Derya','İpek'],0,'03, Efe’ye ayrılmış. Bu kayıt tek başına işlemi kimin yaptığını göstermez. Kuyumcuya gönderilen fotoğrafla Efe’yi sorgula.','Girişteki numarayı mutfaktaki ekip çizelgesiyle karşılaştır.'],
 ['Boş kalan kare','Kasadan neyin alındığını biri fiziksel, biri dijital iki izle açıkla.',6,10,['Vakıf defteri','Kayıt cihazı','Kolye kutusu'],2,'Kutunun tabanı, kasadaki temiz kareyle örtüşüyor. Hırsızlık için bir açıklaman var. Henüz cinayet için yok.','Ebeveyn odasındaki boşluğu üçüncü odadaki mesajla karşılaştır.'],
 ['İki yerde birden','Gece yarısındaki programın olay anıyla ilişkisini hangi iki kayıt gösteriyor?',12,13,['Arayan kişi canlı yayında','Yayın sürerken stüdyoda bulunmak gerekmiyordu','Program ölümden önce bitmişti'],1,'00.18’de radyoda bir ses duyuluyor olması, o kişinin yerini kanıtlamıyor. Bu yalnızca mazereti çürütür.','Üçüncü odadaki teslim saatini teras kaydının zamanıyla karşılaştır.']]
function notebook(){
 show(title('ÇALIŞMA MASASI　 /　'+state.links.length+' / 4','Bağlantılar')+'<p>Her soruda iki bulgu seç ve aralarında nasıl bir ilişki olduğunu belirt. Çözüm sırası sana kalmış.</p><div class="grid">'+threads.map(([n,q],j)=>button('link'+j,'<small>'+(state.links.includes(j)?'✓ DOĞRULANDI':'SORU 0'+(j+1))+'</small><strong>'+n+'</strong><span>'+q+'</span>')).join('')+'</div><label for="memo">Kişisel notlar</label><textarea id="memo" rows="4" maxlength="4000" placeholder="Kim, hangi saatte, nerede?"></textarea><aside>Notlar bu tarayıcıda tutulur.</aside>',6)
 $('memo').value=state.memo
 $('memo').oninput=e=>{state.memo=e.target.value;save()}
}
function link(j){
 const [n,q,a,b,opts,idx,result,hint]=threads[j]
 if(state.links.includes(j))return show(title('✓ DOĞRULANDI',n)+button('k'+a,K[a-1][0])+' '+button('k'+b,K[b-1][0])+'<blockquote>'+result+'</blockquote>'+button('tab6','Bağlantılar'),6)
 show(title('SORU 0'+(j+1),n)+'<p>'+q+'</p><form id="thread"><div class="grid">'+[1,2].map(i=>'<section><select aria-label="Bulgu '+i+'" required>'+papers()+'</select><p></p></section>').join('')+'</div><select required aria-label="Çıkarım"><option value="">Çıkarım seç…</option>'+opts.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select> <button class="primary">Bağlantıyı sına</button><output></output></form><details><summary>İpucu al</summary>'+hint+'</details>'+button('tab6','Geri'),6)
 const f=$('thread')
 f.onchange=e=>{const p=e.target.nextElementSibling;if(p.tagName==='P')p.textContent=K[+e.target.value-1]?.[3]||''}
 f.onsubmit=e=>{
  e.preventDefault()
  const x=+f[0].value,y=+f[1].value,o=f.querySelector('output')
  if(x===y)return o.textContent='Birbirinden farklı iki bulgu seç.'
  if(![x,y].includes(a)||![x,y].includes(b))return o.textContent='Bu iki bulgu sorunun tamamını yanıtlamıyor. '+q
  if(+f[2].value!==idx)return o.textContent='Belgeler doğru. İkisinde de yazan ayrıntıları tekrar karşılaştır.'
  state.links.push(j);save();sfx('pickup');link(j)
 }
}
const tracks={X:'57·2·8',A:'579228',B:'479228',C:'571248',K:'572248',L:'571248',M:'671258'}
function analysis(){
 const line=(x,ref)=>'<div class="track"><b>'+x+'</b>'+[...tracks[x]].map((c,i)=>'<i class="'+(ref&&tracks.X[i]!=='·'&&tracks.X[i]!==c?'diff':'')+'">'+c+'</i>').join('')+'</div>'
 if(!has(13))return show(title('LABORATUVAR','Eksik kayıt')+'<p>Önce teras masasındaki kaydı incele.</p>'+button('tab5','Planı aç'),3)
 show(title('LABORATUVAR　 /　KURGU ANALİZİ','Kayıp iki bant')+'<p>X’in altı haneli ses kodundaki iki bölüm su sesiyle örtülmüş. Nokta, bilinmeyen değer demek. Her arşivden bir ses seç. İkisi de X ile uyumlu olmalı ve birbirleriyle altı hanede eşleşmeli.</p>'+line('X')+
 [14,15].map((id,i)=>'<section>'+(!has(id)?'K'+id+' henüz bulunmadı.':button('k'+id,K[id-1][0])+'<p>'+K[id-1][3]+'</p>'+[...(i?'KLM':'ABC')].map(x=>'<button class="row '+(state.compare[i]===x?'on':'')+'" data-act="voice'+x+'">'+line(x,true)+'</button>').join(''))+'</section>').join('')+
 '<aside>Çizili değerler X ile çelişiyor. Harfler isim sırasından bağımsız.</aside><p>'+button('match','Seçimi doğrula','primary')+'</p><output id="lab">'+(state.pairs.length?'Doğrulandı. Aynı kişinin iki katılımcı listesinde de bulunması gerekiyor.':'')+'</output>',3)
}
function board(t=0){
 if(t===0)show(title('YALIKAVAK　 /　20 TEMMUZ 2026','Soruşturma')+'<div class="progress"><b>'+state.ids.length+'/16 bulgu</b><b>'+state.faced.length+'/5 ek ifade</b><b>'+state.links.length+'/4 bağlantı</b></div><section><small>SIRADAKİ ADIM</small><p>'+(!has(1)?'Önce havuzun kuzey kıyısındaki beyaz bandı incele.':state.read.length<5?'İfadeleri oku. Kimin hangi saatten emin olduğuna dikkat et.':state.links.length<2?'Bağlantılar bölümünde iki soruyu çöz. Sıkışırsan sorunun ipucunu aç.':!state.pairs.length?'Teras kaydını iki ayrı arşivle karşılaştır.':!has(16)?'Toplantının neden önemli olduğunu öğren. Ebeveyn odasındaki çantayı ara.':'Şüphelinin mazeretini sorgula ve gerekçeli suçlamanı hazırla.')+'</p>'+button('tab6','Bağlantılar')+' '+button('tab1','Sorgula')+'</section><p>'+A.split('\n')[1]+'</p><aside>Bir numaraya yaklaş ve E ile incele. ★ Salon büfesindeki tarihleri not et. Kilitli eşyalara yerinde dön.</aside>'+(state.notes?'<section>'+hints+'</section>':'')+'<div class="grid">'+K.map(([n,w],a)=>button(has(a+1)?'k'+(a+1):'tab5','<small>'+String(a+1).padStart(2,'0')+(has(a+1)?'　✓':'')+'</small><strong>'+(has(a+1)?n:'Yerini gör')+'</strong><span>'+w+'</span>')).join('')+'</div>'+button('reset','Baştan başla')+' '+button('sound',muted?'Sesi aç':'Sesi kapat'))
 if(t===1)show(title('19 TEMMUZ　 /　BEŞ KONUK','İfade tutanakları')+'<div class="grid">'+S.map(([n,b,m,a,id],j)=>button('s'+j,'<small>'+(state.faced.includes(j)?'✓ EK İFADE':state.read.includes(j)?'OKUNDU':'İLK İFADE')+'</small><strong>'+n+'</strong><span>'+b+'</span>')).join('')+'</div>',1)
 if(t===2)show(title('BULUNAN KAYITLAR','Olay sırası')+[14,15,12,8,11,7,10,16,13,1].filter(has).map(i=>'<div class="line"><b>'+K[i-1][2]+'</b>'+button('k'+i,K[i-1][0])+'</div>').join('')+'<p>Saat içeren kanıtlar burada sıralanır. 00.00 sonrasındaki kayıtlar 20 Temmuz’a aittir.</p>',2)
 if(t===3)return analysis()
 if(t===6)return notebook()
 if(t===4){
 if(state.won)return win()
 const remaining=[
 [state.read.length===5,'Beş ilk ifadeyi oku',1],
 [state.links.length>=2,'En az iki bağlantıyı doğrula',6],
 [state.pairs.length===2,'Ses kodunu tamamla',3],
 [has(16),'Mali denetim belgesini incele',5]]
 if(remaining.some(x=>!x[0]))return show(title('SAVCILIK','Dosya kontrolü')+'<p>Suçlama için şu adımları tamamla. Seçtiğin kişinin ek ifadesi de dosyada olmalı.</p><div class="grid">'+remaining.map(([done,label,t])=>button('tab'+t,(done?'✓ ':'→ ')+label)).join('')+'</div>',4)
 show(title('KARAR　 /　'+state.tries+' ÖNCEKİ DENEME','Gerekçeli suçlama')+'<p>Faili, nedeni ve olay anındaki kişinin kimliğini birlikte kanıtlayan üç kaydı seç. İki arşivde de X ile eşleşme bulmalısın.</p><form id="acc"><select aria-label="Şüpheli" required><option value="">Şüpheli seç</option>'+S.map((s,i)=>'<option value="'+i+'">'+s[0]+'</option>').join('')+'</select> <select aria-label="Neden" required><option value="">Neden seç</option><option>Kolye hırsızlığını gizlemek</option><option>Burs parasını zimmete geçirdiğini saklamak</option><option>Boşanmayı engellemek</option><option>Şirket payını korumak</option><option>Gizli ilişkiyi örtmek</option></select><section>'+K.map((k,j)=>has(j+1)?'<label><input type="checkbox" value="'+(j+1)+'"> K'+(j+1)+'　'+k[0]+'</label>':'').join('')+'</section><button class="primary">Dosyayı teslim et</button><output></output></form>',4)
 $('acc').onsubmit=e=>{e.preventDefault();let f=e.target,ids=[...f.querySelectorAll('input:checked')].map(v=>v.value),o=f.querySelector('output')
 if(ids.length!==3)return o.textContent='Tam üç kanıt seç.'
 if(!['C','L'].every(x=>state.pairs.includes(x)))return o.textContent='Ses analizindeki iki eşleşme eksik.'
 if(!has(16)||state.read.length<5)return o.textContent='Denetim belgesini bul ve beş ifadeyi de oku.'
 if(!state.faced.includes(+f[0].value))return o.textContent='Önce seçtiğin kişiyi çelişkili bir kanıtla yüzleştir.'
 state.tries++;state.won=f[0].value==='4'&&f[1].selectedIndex===2&&ids.join()==='13,14,15';save()
 if(state.won)win();else o.textContent=ids.join()!=='13,14,15'?'Savcı dosyayı iade etti. Olay anını ve aynı konuşmacıyı iki farklı gruba bağlayan üç kayıt gerekli.':f[0].value!=='4'?'İki arşivdeki katılımcıları yeniden karşılaştır. Seçtiğin kişi her ikisinde de var mı?':'Denetim belgesinde hangi işlem için savunma istenmiş?'}
 }
 if(t===5){
 show('<div id="planhere"></div><aside>Kırmızı nokta konumun. ★ Salon büfesi. Yakın işaretler okunmuyorsa Kanıtlar sekmesindeki eşya adlarını kullan.</aside>',5)
 $('planhere').append(mapNode);$('me').style.left=(pos.x+4.5)*3800/1178+'%';$('me').style.top=((18.5-pos.y)*38+60)*100/1276+'%'
 }
}
function win(){show(title('DOSYA 01　 /　ÇÖZÜLDÜ','Son Kayıt')+'<blockquote>“Leyla, sen olsan…”</blockquote><p>Selin, ağabeyinin yalnızken konuşması için mikrofonu masada bırakmıştı. Kerem’in ölümünden sonra geriye kalan en önemli ses kendi sesiydi.</p><p>00.18’de Kerem’i havuza iten kişi, yardım çağrısına sabahki toplantıyı hatırlatarak cevap verdi. X, aile kaydında C ve vakıf kaydında L. İki listede yalnız Selin Aslan var.</p><p>Selin, öğrenci burslarından kendi şirketine aktarılan 18,6 milyon lirayı gizlemek istedi. Radyoda onu duyan herkes doğruyu söylüyordu. Program saatler önce kaydedilmişti.</p><section>'+state.ids.length+'/16 kanıt　·　'+state.tries+' deneme　·　'+state.links.length+'/4 bağlantı</section><h3>Gecenin geri kalanı</h3>'+threads.map(([n,q,a,b,opts,idx,result],j)=>'<details><summary>'+n+'</summary><p>'+(state.links.includes(j)?result:'Bu yan dosyayı Bağlantılar bölümünden tamamlayabilirsin.')+'</p></details>').join('')+(state.links.length===4&&state.faced.length===5?'<section><small>EPİLOG　 /　LEYLA’NIN KASETİ</small><p>Ertesi sabah Efe bir zarf getirdi. İçinden kolye ve küçücük bir kaset çıktı. Leyla’nın sesi cızırtının arasından duyuldu.</p><blockquote>“İlk bursu verdiğimiz kız var ya Kerem, bugün öğretmen olmuş. Şimdi bir çocuğu da o okutacakmış.”</blockquote><p>Efe kaseti geri sardı. “Film burada bitsin,” dedi.</p></section>':'<p>Ek sahne için dört bağlantıyı ve beş yüzleşmeyi tamamlayıp Suçla sekmesine dön.</p>')+button('tab6','Yan dosyalar')+button('tab0','Dosyayı incele')+' '+button('reset','Yeni soruşturma'),4)}
const mapNode=$('mapwrap')
stage.onclick=e=>{
 let a=e.target.closest('button')?.dataset.act
 if(!a)return
 if(a==='close')return closeDesk()
 if(a==='reset'){if(confirm('Soruşturma kaydın silinsin mi?')){try{localStorage.removeItem(keyName)}catch{}location.reload()}return}

 if(a==='sound'){toggleAudio();board();return}
 if(a.startsWith('tab'))return board(+a.slice(3))
 if(a.startsWith('link'))return link(+a.slice(4))
 if(a.startsWith('voice')){
 const x=a.slice(5),top=stage.firstElementChild.scrollTop
 state.compare['ABC'.includes(x)?0:1]=x;state.pairs=[];save();analysis();stage.firstElementChild.scrollTop=top;return
 }
 if(a==='match'){
 let [x,y]=state.compare
 if(!x||!y)return $('lab').textContent='Her arşivden bir satır seç.'
 if(tracks[x]!==tracks[y]||[...tracks.X].some((v,i)=>v!=='·'&&v!==tracks[x][i]))return $('lab').textContent='Bu iki ses birlikte doğrulanamadı. Noktalı sütunları iki arşiv arasında karşılaştır.'
 state.pairs=[x,y];save();sfx('pickup');$('lab').textContent='Doğrulandı. X = '+x+' = '+y+'. İki listede de adı geçen kişiyi ara.';return
 }
 if(a[0]==='s')suspect(+a.slice(1))
 if(a[0]==='k')clue(+a.slice(1))
}
$('count').onclick=()=>board()
$('hint').onclick=()=>interact()
save()

const coords=[[12.6,-4.75,-.12],[15.95,-4.3,-.12],[15.25,-4.85,-.12],[14.2,-2.4,-.12],[8.5,2.72,.405],[11.75,4.45,0],[10.62,12.45,0],[21.33,3.36,.723],[5.47,11.97,1.55],[21.34,8.55,.50],[13.38,12.24,.75],[17.72,10.48,0],[5.32,-2.12,.61],[10.61,2.3,.45],[14.24,12.24,.75],[12.15,2.68,0],[6.15,6.62,.8]]
const CLUES=coords.map((at,j)=>({id:j+1,at}))
const props=[['denetim_dosyasi',12.05,2.28,.063],['cep_telefonu',21.34,3.17,.723],['not_panosu',5.43,12.078,1.02],['tablet',21.29,8.82,.50],['belge_cantasi',17.55,10,0],['yayin_teslim_belgesi',17.55,10,.066],['ses_kayit_cihazi',5.55,-2.12,.61],['kayit_cantasi',6,-2,.61],['harici_disk',10.61,2.55,.45],['usb_bellek',14.1,12.19,.75],['kilitli_evrak_cantasi',12.05,2.28,0],['aile_fotografi',5.86,6.6,.8],['kurulus_plaketi',6.5,6.62,.8]]
for(let i=10;i<=16;i++)props.push(['kanit_numarasi_'+i,...coords[i-1]])
const extra={},objects={}
await Promise.all(props.map(async ([n,x,y,z])=>{
 const m=(await new GLTFLoader().parseAsync((await grab('paket8/paket8_'+n+'.glb')).buffer,'')).scene
 objects[n]=m; m.traverse(o=>{if(o.isMesh&&y>0){patchDynamic(o.material);if(!n.startsWith("kanit")&&n!=="denetim_dosyasi"&&n!=="kilitli_evrak_cantasi")o.userData.extraProp=true}})
 if(n.startsWith('kanit'))extra[n.slice(-2)]=m
 else {m.position.copy(B(x,y,z));scene.add(m)}
}))
function revealCase(){
 const m=objects.kilitli_evrak_cantasi
 m.getObjectByName('canta_kapak').rotation.x=-1.84
 objects.denetim_dosyasi.visible=state.pins.includes(16)
 if(!objects.denetim_dosyasi.visible)m.getObjectByName('canta_kapak').rotation.x=0
}
revealCase()
await Promise.all([['sarap_lekesi',15.59,-4.56,.46,.29],['kadeh_etiketi',15.32,-4.52,.048,.048],['kurumus_su_izi',14.2,-2.7,.11,.17]].map(async([n,x,y,w,d])=>{
 const tex=await new THREE.TextureLoader().loadAsync(urlOf('paket8/paket8_'+n+'.png'))
 tex.colorSpace=THREE.SRGBColorSpace
 const plane=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
 plane.rotation.x=-Math.PI/2;plane.position.copy(B(x,y,data.terrace_z+.005));scene.add(plane)
}))
coords.slice(7).forEach(([x,y],i)=>{
 let d=document.createElement('span');d.className='pin';d.textContent=i===9?'★':i+8
 d.style.left=((x+4.5)*38+(i===3?-28:i===7?28:i===6?-27:i===8?27:0))*100/1178+'%'
 d.style.top=((18.5-y)*38+60)*100/1276+'%';mapNode.append(d)
})
function markerTex(n) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#f2c12e'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#111'; x.font = 'bold 90px system-ui';
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(n), 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const markerMat0 = new THREE.MeshStandardMaterial({ color: 0xf2c12e, roughness: 0.6 });
patchDynamic(markerMat0, { dir: false });
const clueObjs = CLUES.map((c) => {
  const g = new THREE.Group();
  const mt = new THREE.MeshStandardMaterial({ map: markerTex(c.id===17?"★":c.id), roughness: 0.6 }); patchDynamic(mt, { dir: false });
  const tent = new THREE.Mesh(new THREE.BoxGeometry(.124,.124,.026), [markerMat0,markerMat0,markerMat0,markerMat0,mt,mt]);
  tent.position.y = 0.065; tent.rotation.y = c.id===8?-Math.PI/2:0; g.add(tent);
  const cm = extra[c.id]||root.getObjectByName('clue_' + c.id);   // paket kanıt numarası
  if (cm) { g.remove(tent); cm.position.set(0, 0, 0); g.add(cm); g.userData.by = 0; }
  const [x, y, z] = c.at;
  g.position.copy(B(x, y, z === -0.12 ? data.terrace_z + 0.03 : z));
  if (cm && z === -0.12) g.position.y -= 0.03;   // model terasa otursun
  if (c.id === 7 && !(data.props && data.props.alarm)) { // alarm paneli duvarda (paket modeli yoksa)
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.03), new THREE.MeshBasicMaterial({ color: 0x1a1d20 }));
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.05), new THREE.MeshBasicMaterial({ color: 0x7dff9a, toneMapped: false }));
    s.position.set(0, 0.05, 0.016); p.add(s);
    p.position.copy(B(x, 12.735, z)); scene.add(p);
    g.position.copy(B(x, 12.45, 0));
  }
  scene.add(g);
  return { ...c, obj: g, found: false };
});
// olay yeri dokuları (paket 6 PNG'leri; yoksa çizilmiş yedekler)
const DEC = Object.fromEntries(await Promise.all(['ceset_bandi', 'islak_ayak_izi', 'polis_seridi'].map((n) =>
  new THREE.TextureLoader().loadAsync(urlOf(`paket6_${n}.png`)).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = MAXANI; return [n, t]; }).catch(() => [n, null]))));
// beyaz bant (ceset silüeti) — havuz kenarında
{
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
  x.strokeStyle = '#f4f4f0'; x.lineWidth = 7; x.lineJoin = 'round';
  x.beginPath();
  const P = [[60, 128], [80, 98], [118, 92], [150, 70], [175, 60], [190, 95], [250, 98], [330, 96], [360, 70], [420, 52], [440, 66], [380, 108], [470, 112], [480, 128],
    [470, 146], [380, 150], [430, 190], [415, 204], [355, 170], [330, 160], [250, 158], [190, 162], [178, 196], [152, 190], [120, 166], [80, 158]];
  P.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.stroke();
  x.beginPath(); x.arc(42, 128, 30, 0, Math.PI * 2); x.stroke();
  let t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (DEC.ceset_bandi) t = DEC.ceset_bandi;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), new THREE.MeshBasicMaterial({ map: t, transparent: true, color: 0xb8b8b0, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.copy(B(12.6, -4.6, data.terrace_z + 0.035)); scene.add(m);
}
// ıslak ayak izleri
{
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = 'rgba(40,36,30,0.55)';
  x.beginPath(); x.ellipse(32, 78, 17, 36, 0, 0, Math.PI * 2); x.fill();
  [[18, 30, 7], [30, 24, 6], [40, 26, 5], [48, 31, 4.5], [54, 38, 4]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); });
  const t = DEC.islak_ayak_izi || new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: DEC.islak_ayak_izi ? 0x9a9a9a : 0x666666 });
  for (let i = 0; i < 9; i++) {
    const p = new THREE.Vector2(13.9 + i * 0.07 + (i % 2 ? 0.13 : -0.13), -4.9 + i * 0.55);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.24), mat);
    f.rotation.x = -Math.PI / 2; f.rotation.z = -0.12; if (DEC.islak_ayak_izi && i % 2) f.scale.x = -1;
    f.position.copy(B(p.x, p.y, data.terrace_z + 0.034)); scene.add(f);
  }
}
// polis şeridi (havuzun kuzeydoğu köşesi)
{
  const c = document.createElement('canvas'); c.width = 1024; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#f5cf1b'; x.fillRect(0, 0, 1024, 64); x.fillStyle = '#111'; x.font = 'bold 40px system-ui';
  for (let i = 0; i < 3; i++) x.fillText('POLİS — GİRMEYİN', 20 + i * 345, 46);
  const t = DEC.polis_seridi || new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
  const RL = DEC.polis_seridi ? 0.07 * 16 : 3;   // bir doku tekrarının metre uzunluğu
  const mat = new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.6 }); patchDynamic(mat, { dir: false });
  const pmat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.5 }); patchDynamic(pmat, { dir: false });
  const posts = [[11.2, -3.9], [16.9, -3.9], [16.9, -5.25]];
  if (!(data.props && data.props.posts)) posts.forEach(([a, b]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 8), pmat); p.position.copy(B(a, b, data.terrace_z + 0.5)); scene.add(p); });
  for (let i = 0; i < posts.length - 1; i++) {
    const a = B(...posts[i], data.terrace_z + 0.92), b = B(...posts[i + 1], data.terrace_z + 0.92);
    const len = a.distanceTo(b);
    const tt = t.clone(); tt.repeat.set(len / RL, 1); tt.needsUpdate = true;
    const m2 = mat.clone(); m2.map = tt; patchDynamic(m2, { dir: false });
    const s = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.07), m2);
    s.position.copy(a).add(b).multiplyScalar(0.5); s.lookAt(s.position.clone().add(new THREE.Vector3(-(b.z - a.z), 0, b.x - a.x)));
    scene.add(s);
  }
}

// ------------------------------------------------------------ çarpışma
const R = 0.28;
const staticRects = [[11.84,2.13,12.26,2.43],[17.37,9.86,17.73,10.14],...data.walls, ...data.furniture, [PX0, PY0, PX1, PY1]];
{ // bahçe duvarı
  const [GX0, GY0, GX1, GY1] = data.garden, t = 0.5;
  staticRects.push([GX0 - t, GY0 - t, GX1 + t, GY0 + 0.1], [GX0 - t, GY1 - 0.1, GX1 + t, GY1 + t], [GX0 - t, GY0, GX0 + 0.1, GY1], [GX1 - 0.1, GY0, GX1 + t, GY1]);
}
function blockingRects() {
  const rs = staticRects.slice();
  for (const d of doors) if (d.t < 0.6) {
    const t = d.ext ? 0.15 : 0.08;
    rs.push(d.axis === 'y' ? [d.a0, d.c - t, d.a1, d.c + t] : [d.c - t, d.a0, d.c + t, d.a1]);
  }
  for (const s of slides) {
    const [p0, p1] = s.panel, band = s.c === 0 ? [0, 0.25] : [s.c - 0.25, s.c];
    const segs = s.t > 0.7 ? [[s.a0, p0], [p1, s.a1]] : [[s.a0, s.a1]];
    for (const [a, b] of segs) if (b > a) rs.push(s.axis === 'y' ? [a, band[0], b, band[1]] : [band[0], a, band[1], b]);
  }
  return rs;
}
function collide(p) {   // p: Vector2 (Blender xy)
  const rs = blockingRects();
  for (let it = 0; it < 3; it++) {
    for (const [x0, y0, x1, y1] of rs) {
      const cx = Math.max(x0, Math.min(p.x, x1)), cy = Math.max(y0, Math.min(p.y, y1));
      const dx = p.x - cx, dy = p.y - cy, d2 = dx * dx + dy * dy;
      if (d2 < R * R) {
        if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (R - d) / d; p.x += dx * k; p.y += dy * k; }
        else { // içinde: en yakın kenara it
          const opts = [[x0 - R - p.x, 0], [x1 + R - p.x, 0], [0, y0 - R - p.y], [0, y1 + R - p.y]];
          opts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); p.x += opts[0][0]; p.y += opts[0][1];
        }
      }
    }
  }
}
function groundZ(x, y) {
  if (x > 0 && x < 22 && y > 0 && y < 13) return 0;
  if ((x > -3 && x < 25 && y > -13 && y < 16) || (x > 8.7 && x < 10.7 && y < 28)) return data.terrace_z;
  return data.grass_z;
}
function roomAt(x, y) {
  for (const r of data.rooms) for (const [x0, y0, x1, y1] of r.rects) if (x > x0 && x < x1 && y > y0 && y < y1) return r.name;
  if (x > PX0 - 1 && x < PX1 + 1 && y > PY0 - 1 && y < PY1 + 1) return 'Havuz başı';
  if (y < 0 && y > -13) return 'Teras';
  return 'Bahçe';
}

// göz uyumu: içeride pozlama açılır (gerçek kamera / göz gibi), dışarıda kısılır
const DIM = new Set(['Mutfak', 'Banyo', 'Giriş holü', 'Koridor', 'Ebeveyn banyosu']);
const EXPO = data.exposure || null;   // pozlama.py ölçümü: oda adı -> pozlama, '_dis' = dışarısı
function targetExposure(x, y) {
  if (EXPO) { const r = roomAt(x, y); return EXPO[r] ?? EXPO._dis; }
  const r = roomAt(x, y);
  if (r === 'Bahçe' || r === 'Teras' || r === 'Havuz başı') return 1.1;
  return DIM.has(r) ? 3.4 : 2.7;
}
function applyExposure(e) {
  renderer.toneMappingExposure = e;
  bloom.threshold = 2.4 / e;
}

// ------------------------------------------------------------ oyuncu
const pos = new THREE.Vector2(9.7, 17.5);   // giriş yolunda, kapıya bakıyor
let yaw = Math.PI, pitch = -0.05, eyeZ = data.terrace_z + 1.65;
const keys = {};
let locked = false;
addEventListener('keydown', (e) => {
  if(SHOT||$('start').style.display!=='none')return
  if(!stage.hidden){if(e.code==='Escape'||(e.code==='Tab'&&!e.target.closest('form,textarea,button,select'))||(e.code==='KeyP'&&current===5)){e.preventDefault();closeDesk()}return}
  if(e.repeat)return
  keys[e.code] = true;
  if (e.code === 'KeyE') interact();
  if (e.code === 'KeyL') setLamps(!lampsOn);
  if(e.code==='Tab'){e.preventDefault();board()}
  if(e.code==='KeyP')board(5)
  if(e.code==='KeyM')toggleAudio()
})
addEventListener('keyup', (e) => { keys[e.code] = false; });
const lock = () => { try { const p = renderer.domElement.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {} };
renderer.domElement.addEventListener('click', () => { if (!SHOT && stage.hidden && matchMedia("(pointer:fine)").matches) lock(); });
$('start').addEventListener('click', () => { $('start').style.display = 'none'; lock(); startAudio(); });
let dragging = false;
renderer.domElement.addEventListener('mousedown', () => { dragging = true; });
addEventListener('mouseup', () => { dragging = false; });
document.addEventListener('pointerlockchange', () => {
  const was = locked;
  locked = document.pointerLockElement === renderer.domElement;
  if (was && !locked && stage.hidden){for(const k in keys)keys[k]=false;$('start').style.display = 'flex';document.querySelector('#start .go').textContent='Devam et →'}   // ESC ile duraklat
});
addEventListener('mousemove', (e) => {
  if (!stage.hidden||!locked && !dragging) return;
  yaw -= e.movementX * 0.0022; pitch -= e.movementY * 0.0022;
  pitch = Math.max(-1.45, Math.min(1.45, pitch));
});

// dokunmatik: sol yarı yürü, sağ yarı bak
const touch = { move: null, look: null };
addEventListener('touchstart', (e) => {
  if(!stage.hidden||e.target!==renderer.domElement)return;startAudio();
  for (const t of e.changedTouches) {
    if (t.clientX < innerWidth / 2) touch.move = { id: t.identifier, x: t.clientX, y: t.clientY, dx: 0, dy: 0 };
    else touch.look = { ox:t.clientX,oy:t.clientY,id: t.identifier, x: t.clientX, y: t.clientY };
  }
}, { passive: true });
addEventListener('touchmove', (e) => {
  for (const t of e.changedTouches) {
    if (touch.move && t.identifier === touch.move.id) { touch.move.dx = (t.clientX - touch.move.x) / 60; touch.move.dy = (t.clientY - touch.move.y) / 60; }
    if (touch.look && t.identifier === touch.look.id) {
      yaw -= (t.clientX - touch.look.x) * 0.005; pitch -= (t.clientY - touch.look.y) * 0.005;
      pitch = Math.max(-1.45, Math.min(1.45, pitch)); touch.look.x = t.clientX; touch.look.y = t.clientY;
    }
  }
}, { passive: true });
addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) {
    if (touch.move && t.identifier === touch.move.id) touch.move = null;
    if (touch.look && t.identifier === touch.look.id) {
      if (Math.hypot(t.clientX-touch.look.ox,t.clientY-touch.look.oy)<6) interact();
      touch.look = null;
    }
  }
});

// ------------------------------------------------------------ etkileşim
let focus = null;
function nearest() {
  const fwd = new THREE.Vector2(-Math.sin(yaw), Math.cos(yaw));
  let best = null, bd = 2.2;
  const cand = clueObjs.map((c) => ({ kind: 'clue', c, p: new THREE.Vector2(c.at[0], c.at[1]) }));
  cand.push({ kind: 'tv', p: new THREE.Vector2(tv.x, (tv.y0 + tv.y1) / 2), r: 3.2 });
  for (const s of slides) {
    const [p0, p1] = s.panel; cand.push({ kind: 'slide', s, p: s.axis === 'y' ? new THREE.Vector2((p0 + p1) / 2, s.c + 0.12) : new THREE.Vector2(s.c, (p0 + p1) / 2), r: 1.8 });
  }
  for (const k of cand) {
    if(k.c && k.c.id>4 && k.c.id!==13 && roomAt(pos.x,pos.y)!==roomAt(k.p.x,k.p.y))continue
    if(k.c && (k.c.id<=4||k.c.id===13)&&pos.y>0)continue
    const d = k.p.clone().sub(pos); const dist = d.length();
    if (dist > (k.r || bd)) continue;
    const facing = dist < 0.6 ? 1 : d.normalize().dot(fwd);
    if (facing < 0.55) continue;
    const score = dist * (2 - facing)+(k.kind==='tv'?.55:0);
    if (!best || score < best.score) best = { ...k, score };
  }
  return best;
}
function interact() {
  const f = nearest(); if (!f) return;
  if (f.kind === 'clue') {
    clue(f.c.id)
  } else if (f.kind === 'tv') { setTV(!tvOn); sfx('click'); }
  else if (f.kind === 'slide') { f.s.open = !f.s.open; sfx('slide'); }
}
// ------------------------------------------------------------ ses (tarayıcıda üretilir; sonra ElevenLabs ile değişecek)
let ac = null, ambOut = null, ambIn = null, muted = false;
function startAudio() {
  if (ac) return;
  ac = new AudioContext();
  const noise = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate); const d = noise.getChannelData(0);
  let b = 0; for (let i = 0; i < d.length; i++) { b = 0.97 * b + 0.03 * (Math.random() * 2 - 1); d[i] = b * 3; }
  const src = ac.createBufferSource(); src.buffer = noise; src.loop = true;
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
  ambOut = ac.createGain(); ambOut.gain.value = 0.0;
  src.connect(lp).connect(ambOut).connect(ac.destination); src.start();
  // ağustos böceği / kuş cıvıltısı
  setInterval(() => { if (!muted && ac && outside) chirp(); }, 2300);
}
function chirp() {
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.type = 'sine'; const f = 2600 + Math.random() * 1600;
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.25, t + 0.08);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.025, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.2);
  if (Math.random() < 0.6) setTimeout(chirp, 140 + Math.random() * 120);
}
function sfx(kind) {
  if (!ac || muted) return;
  const t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
  if (kind === 'step') {
    const len = 0.09, buf = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const s = ac.createBufferSource(); s.buffer = buf; const f = ac.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.value = outside ? 900 : 1600; g.gain.value = 0.18; s.connect(f).connect(g); s.start(t);
  } else {
    const o = ac.createOscillator(); o.type = kind === 'pickup' ? 'triangle' : 'sine';
    o.frequency.value = kind === 'pickup' ? 880 : kind === 'door' ? 110 : 330;
    g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'door' ? 0.5 : 0.25));
    o.connect(g); o.start(t); o.stop(t + 0.5);
  }
}
function toggleAudio() { muted = !muted; if (ambOut) ambOut.gain.value = muted ? 0 : ambOut.gain.value; }

// ------------------------------------------------------------ döngü
let outside = true, stepAcc = 0, lastRoom = '';
const clock = new THREE.Clock();
function update(dt) {
  // hareket
  const run = keys.ShiftLeft || keys.ShiftRight;
  const sp = (run ? 3.6 : 1.9) * dt;
  let mx = 0, my = 0;
  if (keys.KeyW || keys.ArrowUp) my += 1; if (keys.KeyS || keys.ArrowDown) my -= 1;
  if (keys.KeyA || keys.ArrowLeft) mx -= 1; if (keys.KeyD || keys.ArrowRight) mx += 1;
  if (touch.move) { mx += Math.max(-1, Math.min(1, touch.move.dx)); my -= Math.max(-1, Math.min(1, touch.move.dy)); }
  const fwd = new THREE.Vector2(-Math.sin(yaw), Math.cos(yaw)), right = new THREE.Vector2(Math.cos(yaw), Math.sin(yaw));
  const mv = fwd.multiplyScalar(my).add(right.multiplyScalar(mx));
  const moving = mv.lengthSq() > 0.01;
  if (moving) { mv.normalize().multiplyScalar(sp); pos.add(mv); collide(pos); stepAcc += sp; }
  if (stepAcc > (run ? 0.85 : 0.7)) { stepAcc = 0; sfx('step'); }
  const gz = groundZ(pos.x, pos.y);
  eyeZ += (gz + 1.65 - eyeZ) * Math.min(1, dt * 10);
  const bob = moving ? Math.sin(performance.now() * (run ? 0.016 : 0.011)) * 0.025 : 0;
  camera.position.copy(B(pos.x, pos.y, eyeZ + bob));
  camera.rotation.set(pitch, yaw, 0);

  // kapılar
  for (const d of doors) {
    const near = d.center.distanceTo(pos) < 1.7;
    const tgt = near ? 1 : 0;
    const prev = d.t;
    d.t += Math.sign(tgt - d.t) * Math.min(Math.abs(tgt - d.t), dt * 1.8);
    if ((prev === 0 && d.t > 0) || (prev === 1 && d.t < 1)) sfx('door');
    const e = d.t * d.t * (3 - 2 * d.t);
    d.pivot.rotation.y = d.base - e * Math.PI * 0.5 * (d.axis === 'y' ? 1 : 1);
  }
  for (const s of slides) {
    const [q0, q1] = s.panel, sc = new THREE.Vector2((q0 + q1) / 2, s.c);
    const tgt = (s.open || sc.distanceTo(pos) < 2.0) ? 1 : 0; s.t += Math.sign(tgt - s.t) * Math.min(Math.abs(tgt - s.t), dt * 1.2);
    const e = s.t * s.t * (3 - 2 * s.t), w = s.panel[1] - s.panel[0];
    for (const m of s.meshes) m.position.x = -e * (w - 0.05);
  }
  // oda adı, iç/dış
  const room = roomAt(pos.x, pos.y);
  const te = targetExposure(pos.x, pos.y), ce = renderer.toneMappingExposure;
  applyExposure(ce + (te - ce) * Math.min(1, dt * 1.6));
  outside = !(pos.x > 0 && pos.x < 22 && pos.y > 0 && pos.y < 13);
  if (room !== lastRoom) { lastRoom = room; $('room').textContent = room; $('room').classList.add('show'); setTimeout(() => $('room').classList.remove('show'), 1800); }
  if (ambOut && !muted) ambOut.gain.value += ((outside ? 0.05 : 0.012) - ambOut.gain.value) * dt * 2;
  // ipucu vurgusu
  const f = nearest();
  focus = f;
  const newHint = !f ? '' : f.kind === 'clue' ? (f.c.id===17?'E · Çerçeve ve plaket':`E · İncele / ${f.c.id}`) : f.kind === 'tv' ? `E — Televizyonu ${tvOn ? 'kapat' : 'aç'}` : `E — Sürgülü camı ${f.s.open ? 'kapat' : 'aç'}`;
  if(previousHint!==newHint){$('hint').textContent=previousHint=newHint}
  const tt = performance.now() / 1000;
  for (const c of clueObjs) c.obj.children[0].position.y = (c.obj.userData.by ?? 0.065) + (f && f.c === c ? Math.sin(tt * 6) * 0.01 : 0);
  
}


// Preserve original vertices, attributes and indices. Partition only opaque static meshes.
const split=[]
scene.updateMatrixWorld(true)
root.traverse(o=>{
 if(o.isMesh && o.userData.group==='mdl' && !o.material.transparent && o.geometry.index?.count>4200)split.push(o)
})
for(const m of split){
 const g=m.geometry,p=g.attributes.position,ix=g.index.array,bins=new Map(),pt=new THREE.Vector3()
 for(let i=0;i<ix.length;i+=3){
  pt.fromBufferAttribute(p,ix[i]).applyMatrix4(m.matrixWorld)
  const x=pt.x,y=-pt.z
  const k=y<0?'south':y>13?'north':x<0?'west':x>22?'east':roomAt(x,y)
  if(!bins.has(k))bins.set(k,[])
  bins.get(k).push(ix[i],ix[i+1],ix[i+2])
 }
 if(bins.size<2)continue
 for(const ids of bins.values()){
  const geo=new THREE.BufferGeometry()
  for(const [key,attr] of Object.entries(g.attributes))geo.setAttribute(key,attr)
  geo.setIndex(ids)
  const bounds=geo.boundingBox=new THREE.Box3()
  for(const id of ids)bounds.expandByPoint(pt.fromBufferAttribute(p,id))
  geo.boundingSphere=bounds.getBoundingSphere(new THREE.Sphere())
  const child=new THREE.Mesh(geo,m.material)
  child.userData.group='mdl'
  child.matrix.copy(m.matrix);child.matrixAutoUpdate=false;m.parent.add(child)
 }
 m.removeFromParent()
}
// Only solid internal partitions. Exterior walls contain windows.
const partitions=data.walls.slice(7).map(([x,y,u,v])=>u-x>v-y?[1,(y+v)/2,x,u]:[0,(x+u)/2,y,v])
// Solid facade strips, with all windows and doors left open.
partitions.push([0,.125,.25,2],[0,.125,5,12.75],[0,21.875,.25,5.75],[0,21.875,6.75,8.5],[0,21.875,11,12.75],
 [1,.125,0,1],[1,.125,10,12],[1,.125,17,19],[1,.125,21,22],
 [1,12.875,0,1.5],[1,12.875,4.5,6.6],[1,12.875,8,9],[1,12.875,10.4,12.5],[1,12.875,15.5,17.6],[1,12.875,20.4,22])
const candidates=[],view=new THREE.Frustum(),pv=new THREE.Matrix4()
scene.updateMatrixWorld(true)
scene.traverse(m=>{
 if(!m.isMesh||!m.visible)return
 if(!(m.userData.group==='mdl'||m.userData.extraProp||m.userData.group==='veg'||m.userData.group==='veg_in'))return
 const box=new THREE.Box3().setFromObject(m)
 const {min,max}=box
 candidates.push({m,box,original:(m.userData.group==='mdl'||m.userData.extraProp)&&min.y>=-.02&&max.y<=2.65&&min.x>=0&&max.x<=22&&max.z<=0&&min.z>=-13,can:min.y>=-.03&&max.y<2.85,lo:[min.x,-max.z],hi:[max.x,-min.z]})
 m.updateMatrix();m.matrixAutoUpdate=false
})
const eye=[Infinity,Infinity],active=[]
function covered(lo,hi,depth){
 for(let i=0;i<active.length;i++){
  const [a,d,start,end]=active[i],v=eye[a],b=1-a
  if(!((v<d-.08&&lo[a]>d+.01)||(v>d+.08&&hi[a]<d-.01)))continue
  const k=(d-v)/(lo[a]-v),l=(d-v)/(hi[a]-v),w=eye[b]
  if(w+Math.min(k*(lo[b]-w),l*(lo[b]-w))>start+.03&&w+Math.max(k*(hi[b]-w),l*(hi[b]-w))<end-.03)return true
 }
 if(!depth)return false
 const axis=hi[0]-lo[0]>hi[1]-lo[1]?0:1
 if(hi[axis]-lo[axis]<.5)return false
 const mid=(lo[axis]+hi[axis])*.5,before=hi[axis],after=lo[axis]
 hi[axis]=mid;const first=covered(lo,hi,depth-1);hi[axis]=before
 if(!first)return false
 lo[axis]=mid;const second=covered(lo,hi,depth-1);lo[axis]=after
 return second
}
function wallCull(){
 camera.updateMatrixWorld()
 view.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const x=camera.position.x,y=-camera.position.z,changed=eye[0]!==x||eye[1]!==y
 if(changed){
  eye[0]=x;eye[1]=y;active.length=0
  for(const w of partitions)if(Math.abs(eye[w[0]]-w[1])>.08)active.push(w)
 }
 for(const c of candidates){
  if(y>=12.75){
   c.m.visible=true
   if(!c.original)continue
   for(let i=0;i<data.walls.length-7;i++){
    const [a,d,start,end]=partitions[i],v=eye[a],b=1-a,lo=c.lo,hi=c.hi
    if(!((v<d-.08&&lo[a]>d+.01)||(v>d+.08&&hi[a]<d-.01)))continue
    const k=(d-v)/(lo[a]-v),l=(d-v)/(hi[a]-v),w=eye[b]
    if(w+Math.min(k*(lo[b]-w),l*(lo[b]-w))>start+.09&&w+Math.max(k*(hi[b]-w),l*(hi[b]-w))<end-.09){c.m.visible=false;break}
   }
   continue
  }
  if(changed)c.blocked=undefined
  if(!view.intersectsBox(c.box)){c.m.visible=false;continue}
  if(c.blocked===undefined)c.blocked=c.can&&covered(c.lo,c.hi,3)
  c.m.visible=!c.blocked
 }
}
renderer.info.autoReset=false
const gl=renderer.getContext(),pending=[]
function queued(){
 while(pending.length){
  const signaled=gl.clientWaitSync(pending[0],0,0)
  if(signaled===gl.TIMEOUT_EXPIRED)break
  gl.deleteSync(pending.shift())
 }
 return pending.length>=2
}
let previousHint='',lastDraw=0,previousState='',fpsStart=0,presented=0,diagnostic=false
const meter=document.createElement('div')
meter.style.cssText='display:none;position:fixed;top:12px;left:12px;padding:8px 12px;background:#111d;color:white;font:13px monospace;pointer-events:none;z-index:12'
document.body.append(meter)
addEventListener('keydown',e=>{
 if(e.code==='KeyF3'&&!e.repeat){e.preventDefault();diagnostic=!diagnostic;meter.style.display=diagnostic?'block':'none';fpsStart=performance.now();presented=0}
})
const poolBox=new THREE.Box3(B(PX0,PY1,-3),B(PX1,PY0,.1))
function frame(now=performance.now()){
 requestAnimationFrame(frame)
 if(document.hidden||!stage.hidden||(!SHOT&&$('start').style.display!=='none'&&window.__ready)){
  clock.getDelta();previousState='';return
 }
 const dt=Math.min(.18,clock.getDelta())
 uTime.value+=dt
 if(!SHOT){
  const steps=Math.max(1,Math.ceil(dt/.05))
  for(let i=0;i<steps;i++)update(dt/steps)
  if(queued())return
 }
 const stamp=[camera.position.x,camera.position.y,camera.position.z,yaw,pitch,Math.fround(renderer.toneMappingExposure),lampsOn,innerWidth,innerHeight,...doors.map(d=>d.t),...slides.map(d=>d.t)].join(',')
 if(!SHOT&&stamp===previousState&&!tvOn&&!focus?.c&&!diagnostic&&now-lastDraw<1000){
  const lo=[PX0,PY0],hi=[PX1,PY1]
  if(!view.intersectsBox(poolBox)||covered(lo,hi,2))return
 }
 previousState=stamp;lastDraw=now
 if(tvOn&&!SHOT)drawTV(now/1000)
 wallCull();renderer.info.reset();composer.render(dt)
 if(!SHOT){
  const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
  if(fence)pending.push(fence)
 }
 if(diagnostic&&++presented&&now-fpsStart>=1000){
  meter.textContent=Math.round(1000*presented/(now-fpsStart))+' FPS · '+renderer.domElement.width+' × '+renderer.domElement.height+' · '+renderer.info.render.calls+' çizim'
  fpsStart=now;presented=0
 }
}

// otomatik kontrol (ekran görüntüsü) modu
if (SHOT) {
  const [x, y, z, yw, pt] = SHOT.split(',').map(Number);
  pos.set(x, y); yaw = yw; pitch = pt;
  camera.position.copy(B(x, y, z)); camera.rotation.set(pt, yw, 0);
  applyExposure(params.get('exp') ? Number(params.get('exp')) : targetExposure(x, y));
  if (params.get('lamps')) setLamps(true);
  if (params.get('tv')) { setTV(true); drawTV(1); }
  for (const d of doors) if (d.center.distanceTo(pos) < 2.5) { d.t = 1; d.pivot.rotation.y = d.base - Math.PI / 2; }
  $('start').style.display = 'none'; $('ui').style.display = 'none';
}
$('loading').lastElementChild.textContent='Sahne hazırlanıyor…'
await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
if(renderer.compileAsync)await renderer.compileAsync(scene,camera)

$('loading').style.display = 'none';
frame();
let frames = 0; (function cnt() { if (++frames > 4) window.__ready = true; else requestAnimationFrame(cnt); })();
window.__debug = { scene, camera, renderer, data };
