import * as T from 'game:vendor/three.module.js';
export function mountHarborSky(scene,path){
 const tex=new T.TextureLoader().load(path);tex.colorSpace=T.SRGBColorSpace;
 const material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,toneMapped:false,
  uniforms:{coast:{value:tex}},
  vertexShader:'varying vec3 sight;void main(){sight=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D coast; varying vec3 sight;
   float hash(vec2 p){return fract(sin(dot(p,vec2(128.31,311.17)))*43758.59);}
   float cloud(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
   void main(){
    vec3 v=normalize(sight);float h=v.y;
    vec2 c=v.xz*(1.92/(.134+max(0.,h)));
    float n=cloud(c)*.59+cloud(c*2.02)*.27+cloud(c*4.15)*.14;
    vec3 low=vec3(.022,.043,.069),high=vec3(.011,.025,.046);
    vec3 night=mix(low,high,smoothstep(.00,.75,h));
    night*=.71+.39*smoothstep(.27,.74,n)+(.07+.24*smoothstep(.41,.66,n))*smoothstep(.01,.39,h);
    float angle=atan(v.x,-v.z)-.15;
    vec2 uv=vec2(.5+angle/2.85,.365+h*1.19);
    float panel=(1.-smoothstep(.30,.49,abs(uv.x-.5)))*smoothstep(.008,.15,uv.y)*(1.-smoothstep(.75,.98,uv.y));
    vec3 photo=texture2D(coast,clamp(uv,.005,.995)).rgb;
    gl_FragColor=vec4(mix(night,photo,panel),1.);
    #include <colorspace_fragment>
   }`});
 const dome=new T.Mesh(new T.SphereGeometry(91,36,20),material);dome.renderOrder=-900;dome.frustumCulled=false;scene.add(dome);
 dome.userData.dynamic=true;
 return camera=>dome.position.copy(camera.position);
}
