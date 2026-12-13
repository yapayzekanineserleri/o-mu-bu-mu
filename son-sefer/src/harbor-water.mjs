import * as T from 'game:vendor/three.module.js';
import {COAST_LIGHTS} from 'game:shore-layout.mjs';

// World-space reflection bands make each lamp light the water below it;
// repeat frequencies avoid visible animation loops.
export function tuneWater(material,clock){
 material.onBeforeCompile=s=>{
  s.uniforms.harborSeconds=clock;
  s.uniforms.shoreLights={value:COAST_LIGHTS.map(a=>new T.Vector2(...a))};
  s.vertexShader='varying vec3 harborP;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vec2 world=(modelMatrix*vec4(position,1.)).xz;
    harborP=(modelMatrix*vec4(position,1.)).xyz;
  `);
  s.fragmentShader=`varying vec3 harborP; uniform float harborSeconds; uniform vec2 shoreLights[7];
  float harborHash(vec2 p){return fract(sin(dot(p,vec2(91.7,521.6)))*43758.54);}
  float harborNoise(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(harborHash(i),harborHash(i+vec2(1,0)),f.x),mix(harborHash(i+vec2(0,1)),harborHash(i+1.),f.x),f.y);
  }
  float harborAA=1.;
  float refl(vec2 p,vec2 a,float width){
   float lane=(p.x-a.x)/width, along=(p.y-a.y);
   float spread=exp(-lane*lane*.83-along*along*.033);
   float breaks=harborNoise(vec2((p.x+a.x)*3.2,p.y*12.1+harborSeconds*2.5));
   return spread*mix(.45,smoothstep(.42,.86,breaks),harborAA);
  }
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 p=harborP.xz;
  float t=harborSeconds;
  float foot=length(fwidth(p));harborAA=1.-smoothstep(.04,.22,foot*3.);
  float waves=.62*sin(p.x*1.72+p.y*2.11+t*1.34+harborNoise(p*.34)*2.6)+.31*cos(p.x*5.9-p.y*3.28+t*1.79);
  float streak=mix(.35,smoothstep(.40,.81,harborNoise(vec2(p.x*1.7,p.y*4.3-t*.59)+waves*.31)),1.-smoothstep(.06,.5,foot*2.));
  float glancing=pow(1.-clamp(normalize(cameraPosition-harborP).y,0.,1.),3.5);
  vec3 color=mix(vec3(.024,.052,.073),vec3(.085,.126,.177),glancing*.84);
  color*=.89+waves*.105; color+=vec3(.053,.080,.116)*streak*(.30+.43*glancing);
  float quayShade=smoothstep(0.,1.31,p.x-13.35);
  float lights=quayShade*(refl(p,vec2(13.56,3.0),1.26)+refl(p,vec2(13.56,9.58),1.38));
  lights+=.63*refl(p,vec2(4.23,-9.8),.93)+.78*refl(p,vec2(10.45,-17.0),1.22);
  lights+=.25*refl(p,vec2(17.4,6.7),.86);
  float coastal=0.;
  if(p.x>30.&&p.x<105.){
   float ribbon=mix(.55,harborNoise(vec2(p.x*3.9+p.y*.2,p.y*2.6-p.x*.22-t*.75)),harborAA);
   for(int i=0;i<7;i++){
    vec2 a=shoreLights[i],d=normalize(cameraPosition.xz-a),u=p-a;
    float along=dot(u,d);
    float crosswise=dot(u,vec2(-d.y,d.x))+.25*waves;
    float width=.55+max(0.,along)*.056;
    float trail=smoothstep(.07,2.,along)*(1.-smoothstep(20.,51.,along));
    coastal+=exp(-crosswise*crosswise/(width*width))*trail*smoothstep(.29,.83,ribbon)*1.37;
   }
  }
  lights+=coastal;
  diffuseColor.rgb=color*.7+vec3(.32,.165,.064)*lights;
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=.10+streak*.10;')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  {
   vec2 q=harborP.xz;float tt=harborSeconds;
   float dist=length(cameraPosition-harborP);float amp=.16/(1.+dist*.035);
   float gx=0.,gz=0.;
   vec2 dirs[5];dirs[0]=vec2(.8,.6);dirs[1]=vec2(-.5,.86);dirs[2]=vec2(.95,-.3);dirs[3]=vec2(.2,.98);dirs[4]=vec2(-.9,-.42);
   float fr[5];fr[0]=1.1;fr[1]=1.7;fr[2]=2.9;fr[3]=4.3;fr[4]=6.1;
   for(int i=0;i<5;i++){float f=fr[i];float fade=1.-smoothstep(.15,.9,foot*f*.6);float c=cos(dot(q,dirs[i])*f+tt*(.9+f*.35))*amp*fade/(1.+float(i)*.5);gx+=dirs[i].x*c;gz+=dirs[i].y*c;}
   vec3 nw=normalize(vec3(-gx,1.,-gz));
   normal=normalize((viewMatrix*vec4(nw,0.)).xyz);
  }`);
 };
 material.metalness=.15;material.flatShading=false;material.envMapIntensity=1.6;
}

export function mooredLaunch({cpu,scene,group,box,mat,emissive}){
 const g=group(17.5,-.67,6.5);g.rotation.y=.105;
 const shell=new T.Shape();shell.moveTo(-.65,-1.80);shell.quadraticCurveTo(-.80,-.54,-.67,.80);shell.quadraticCurveTo(-.43,1.65,0,2.18);shell.quadraticCurveTo(.45,1.65,.68,.80);shell.quadraticCurveTo(.77,-.54,.62,-1.80);shell.closePath();
 const hullGeo=new T.ExtrudeGeometry(shell,{depth:.32,bevelEnabled:true,bevelThickness:.085,bevelSize:.045,bevelSegments:2,curveSegments:cpu?5:12});
 hullGeo.rotateX(-Math.PI/2);hullGeo.translate(0,-.12,0);
 const hull=new T.Mesh(hullGeo,mat('#2b3e47',.88));g.add(hull);
 const lip=new T.Mesh(hullGeo,mat('#948775',.79));lip.scale.set(1.022,.14,1.008);lip.position.y=.238;g.add(lip);
 const low=mat('#67574b'),board=mat('#85745f');
 for(const z of [-1.22,-.14,.89])box(board,1.01,.045,.26,0,.29,z,g);
 box(low,.053,.27,.055,0,.40,-1.49,g);
 box(emissive('#e2a269',1.05),.073,.092,.068,0,.57,-1.49,g);
 for(const k of [-1,1]){
  const o=box(low,.055,.06,1.46,k*.45,.314,-.1,g);o.rotation.y=k*.15;
 }
 let line=null,lp=null;
 if(!cpu){
  const geo=new T.BufferGeometry();lp=new T.BufferAttribute(new Float32Array(18),3);geo.setAttribute('position',lp);
  line=new T.Line(geo,new T.LineBasicMaterial({color:'#514740'}));line.frustumCulled=false;scene.add(line);
 }
 const v=new T.Vector3();
 return {root:g,paint(t){
  g.position.y=-.67+.054*Math.sin(t*1.68);g.position.x=17.5+Math.sin(t*.34)*.10;
  g.rotation.z=Math.sin(t*1.33)*.04;g.rotation.x=Math.sin(t*1.02)*.025;
  if(line){
   g.updateMatrixWorld(true);v.set(-.58,.29,-1.57).applyMatrix4(g.matrixWorld);
   const b=new T.Vector3(13.37,.20,8.77);
   for(let i=0;i<6;i++){const f=i/5;lp.setXYZ(i,b.x+(v.x-b.x)*f,b.y+(v.y-b.y)*f-.32*Math.sin(Math.PI*f),b.z+(v.z-b.z)*f);}
   lp.needsUpdate=true;
  }
 }};
}
