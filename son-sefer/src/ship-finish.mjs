import * as T from 'game:vendor/three.module.js';

export function weatheredMarinePaint(tint,{metalness=.14,roughness=.69}={}){
 const m=new T.MeshStandardMaterial({color:tint,roughness,metalness});
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 paintLocal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npaintLocal=position;');
  s.fragmentShader=`varying vec3 paintLocal;
  float marineSalt(vec3 p){return fract(sin(dot(p,vec3(53.11,283.5,113.7)))*42842.79);}
  float marineNoise(vec3 p){
   vec3 f=fract(p), i=floor(p); f=f*f*(3.-2.*f);
   vec2 k=vec2(0.,1.);
   float a=mix(mix(marineSalt(i),marineSalt(i+k.yxx),f.x),mix(marineSalt(i+k.xyx),marineSalt(i+k.yyx),f.x),f.y);
   i.z+=1.;
   float b=mix(mix(marineSalt(i),marineSalt(i+k.yxx),f.x),mix(marineSalt(i+k.xyx),marineSalt(i+k.yyx),f.x),f.y);
   return mix(a,b,f.z);
  }
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 p=paintLocal.xyz;
    float n=marineNoise(p*21.),grit=marineNoise(p*130.);
    float chalk=marineNoise(p*vec3(51.,4.,54.))*.69+marineNoise(p*7.)*.31;
    float stain=smoothstep(.61,.9,chalk)*(.43+.57*smoothstep(.25,-.1,p.y));
    diffuseColor.rgb*=.95+(n-.5)*.21+(grit-.5)*.15;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.53,.41),stain*.56);
  `.replace('smoothstep(.25,-.1,p.y)','(1.-smoothstep(-.1,.25,p.y))'));
 };
 return m;
}
export function finishFerry(g,{cpu,box,cyl,ell,mat,emissive}){
 const tar=mat('#303840',.79,.17), rubber=mat('#272827',.97), aged=mat('#817767',.79);
 const green=mat('#394c43',.73,.18), alu=mat('#7e837d',.71,.21), red=mat('#a85d49',.73);
 const clear=emissive('#bd9f79',.23), warm=emissive('#f2c588',.45);
 const skin=cpu?mat('#91998f',.80):weatheredMarinePaint('#8c9689');
 const xface=sign=>sign*1.312;
 for(const sign of [-1,1]){
  for(const y of [1.10,1.965])box(aged,.038,.032,12.88,sign*1.292,y,-.19,g);
  for(let z=-5.9;z<6.03;z+=1.12){
   for(const edge of [-.339,.339])box(skin,.047,.65,.036,xface(sign),1.53,z-.1+edge,g);
   box(green,.049,.045,.72,xface(sign),1.88,z-.1,g);
   box(alu,.048,.035,.68,xface(sign),1.173,z-.1,g);
   box(tar,.051,.54,.036,xface(sign),1.52,z-.101,g);
   box(clear,.011,.442,.204,sign*1.318,1.51,z+.077,g);
  }
  for(let z=-6.8;z<7.2;z+=1.97){
   box(tar,.084,.046,.13,sign*1.54,1.024,z,g);
   if(z< -5||z>3){
    const bumper=new T.Mesh(new T.TorusGeometry(.22,.067,cpu?4:8,cpu?10:22),rubber);
    bumper.rotation.y=Math.PI/2;bumper.position.set(sign*1.75,.28,z);g.add(bumper);
    box(aged,.037,.25,.037,sign*1.68,.52,z,g);
   }
  }
 }
 // The player faces this aft bulkhead when checking the bag: keep the
 // fittings readable in close-up, and leave the actual clue shelf unobstructed.
 const aft=6.305, doorX=-.44;
 box(green,2.52,.115,.035,0,.64,aft+.015,g);
 box(aged,2.52,.038,.028,0,.74,aft+.016,g);
 box(tar,.735,1.50,.053,doorX,1.34,aft+.029,g);
 box(skin,.623,1.384,.074,doorX,1.34,aft+.056,g);
 for(const xx of [-.295,.294])box(green,.042,1.33,.024,doorX+xx,1.345,aft+.102,g);
 for(const y of [.709,1.97])box(alu,.604,.033,.043,doorX,y,aft+.109,g);
 for(const y of [.93,1.70])box(tar,.092,.071,.074,doorX-.326,y,aft+.126,g);
 box(tar,.051,.085,.031,doorX+.215,1.31,aft+.111,g);
 box(alu,.107,.029,.035,doorX+.182,1.326,aft+.143,g);
 const rim=new T.Mesh(new T.TorusGeometry(.119,.022,cpu?5:9,cpu?12:24),alu);
 rim.position.set(doorX,1.67,aft+.124);g.add(rim);
 const glass=new T.Mesh(new T.CircleGeometry(.109,cpu?9:20),clear);glass.position.set(doorX,1.67,aft+.112);g.add(glass);
 box(green,.542,.270,.065,.605,1.876,aft+.037,g);
 for(let i=0;i<6;i++)box(tar,.445,.013,.053,.605,1.783+i*.037,aft+.071,g);
 box(skin,.505,.381,.087,.59,1.168,aft+.05,g);
 for(const dx of [-.221,.221])for(const dy of [-.153,.155])box(alu,.021,.023,.018,.59+dx,1.168+dy,aft+.099,g);
 const pipeMat=mat('#746f64',.82,.16);
 box(pipeMat,.044,1.53,.057,1.098,1.337,aft+.057,g);
 for(const y of [.81,1.43,1.91])box(tar,.075,.044,.063,1.098,y,aft+.07,g);
 // Wheelhouse front: recessed glazing, frames, a wiper and navigation hardware.
 for(const z of [-5.126,3.88]){
  const off=z<0?-.022:.022;
  box(tar,1.86,.73,.033,0,3.13,z,g);
  for(let i=-1;i<=1;i++){
   const x=i*.589;box(i===0?warm:clear,.533,.57,.018,x,3.15,z+off,g);
   box(alu,.051,.70,.030,x+.301,3.15,z+off,g);
   const w=box(tar,.014,.27,.022,x-.09,3.03,z+off*2,g);w.rotation.z=-.66;
  }
  box(green,1.96,.11,.043,0,3.60,z+off,g);
  box(aged,1.93,.09,.077,0,2.739,z+off,g);
 }
 for(const z of [-7.05,7.27])for(const x of [-.78,.78]){
  cyl(tar,.125,.31,.125,x,.52,z,g);ell(alu,.14,.043,.14,x,.69,z,g);
 }
 const life=new T.TorusGeometry(.206,.047,cpu?5:9,cpu?12:24);
 for(const z of [-3.22,5.04]){
  const a=new T.Mesh(life,red);a.rotation.y=Math.PI/2;a.position.set(-1.42,1.95,z);g.add(a);
  for(const t of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
   const tape=box(alu,.077,.083,.039,-1.427,1.95+Math.sin(t)*.206,z+Math.cos(t)*.206,g);tape.rotation.x=-t;
  }
 }
 for(const [x,z,color] of [[-1.18,-5.0,'#aa533e'],[1.18,-5.0,'#69a68c']]){
  cyl(tar,.115,.115,.115,x,3.94,z,g);ell(emissive(color,1.02),.08,.08,.08,x,4.065,z,g);
 }
 if(!cpu){
  const anchor=new T.Vector3(0,5.42,-7.18);
  for(const v of [[-1.01,3.88,-4.90],[1.01,3.88,-4.90],[0,4.27,-1.83]]){
   const geo=new T.BufferGeometry().setFromPoints([anchor,new T.Vector3(...v)]);
   g.add(new T.Line(geo,new T.LineBasicMaterial({color:'#646765'})));
  }
 }
}
