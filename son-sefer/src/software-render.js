// Small Canvas 2D rasterizer. It consumes the same 3D meshes and camera as the
// WebGL renderer, so walking, depth and NPC animation work without a GPU.
import { Matrix4, Color, Vector3 } from 'game:vendor/three.module.js';
export function createSoftwareRenderer(){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)throw Error('Canvas is not available');
 const proj=new Matrix4(),modelView=new Matrix4(),mvp=new Matrix4(),normalWorld=new Matrix4();
 const nodes=[],meshInfo=new WeakMap();
 let sprites=[],sky=null,W=1,H=1,pixelRatio=1,ready=false,frame=0,baseBg=null,vignette=null;
 const v0=new Vector3(),v1=new Vector3(),v2=new Vector3(),ab=new Vector3(),ac=new Vector3(),normal=new Vector3(),sun=new Vector3(-.38,.82,.34).normalize();
 const tint=new Color(),fog=new Color('#24394e');
 function size(w,h){
  const scale=Math.min(pixelRatio, Math.min(1200/w,780/h),1);
  W=Math.max(1,Math.round(w*scale));H=Math.max(1,Math.round(h*scale));
  canvas.width=W;canvas.height=H;ctx.imageSmoothingEnabled=false;baseBg=null;
  vignette=ctx.createRadialGradient(W*.5,H*.47,H*.27,W*.50,H*.49,Math.max(W,H)*.69);
  vignette.addColorStop(0,'#081d2400');vignette.addColorStop(1,'#08132183');
 }
 function clip(points){
  const cut=.09, out=[];
  for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],ia=a[3]>=cut,ib=b[3]>=cut;
   if(ia)out.push(a);
   if(ia!==ib){const t=(cut-a[3])/(b[3]-a[3]);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,0,cut]);}
  }
  return out;
 }
 function color(m,shade,z,warm,deck){
  const d=Math.max(0,1-Math.exp(-z*.013))*.73;
  tint.copy(m.color);
  if(m.emissive&&m.emissiveIntensity>0) tint.lerp(m.emissive,.30).multiplyScalar(1.23);
  else{
   tint.multiplyScalar(shade);
   if(warm>0){tint.r*=1+.54*warm;tint.g*=1+.24*warm;tint.b*=1-.18*warm;}
   if(deck){tint.r*=.79;tint.g*=.70;tint.b*=.63;}
  }
  return '#'+tint.lerp(fog,d).getHexString();
 }
 function render(scene,camera){
  if(++frame%2===0)return;
  if(!ready){scene.traverse(o=>{if(o.isMesh&&o.visible&&o.geometry?.attributes?.position&&o.material?.color)nodes.push(o)});ready=true;}
  scene.updateMatrixWorld();camera.updateMatrixWorld();camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
  proj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  if(!baseBg){baseBg=ctx.createLinearGradient(0,0,0,H*.83);baseBg.addColorStop(0,'#142b42');baseBg.addColorStop(.62,'#526985');baseBg.addColorStop(1,'#344f62');}
  ctx.fillStyle=baseBg;ctx.fillRect(0,0,W,H);
  if(sky?.complete&&sky.naturalWidth){
   const forward=camera.getWorldDirection(v2);
   const yaw=Math.atan2(forward.x,-forward.z);
   if(Math.abs(yaw)<1.12){
    const shift=-yaw*W*.47, mid=H*(.52+forward.y*.88), skyW=W*1.58, skyH=skyW*.5;
    ctx.imageSmoothingEnabled=true;ctx.globalAlpha=Math.min(1,(1.12-Math.abs(yaw))*3);
    ctx.drawImage(sky,W*.5-skyW*.5+shift,mid-skyH*.59,skyW,skyH);
    ctx.globalAlpha=1;ctx.imageSmoothingEnabled=false;
   }
  }
  const faces=[];
  for(const o of nodes){
   if(!o.visible)continue;
   if(o.userData.hasHiddenParent||!o.parent?.visible)continue;
   let visible=true;for(let p=o.parent;p;p=p.parent){if(!p.visible){visible=false;break;}}if(!visible)continue;
   const geo=o.geometry,m=o.material,attr=geo.attributes.position,n=attr.count,mx=o.matrixWorld.elements;
   const cameraX=camera.position.x,cameraZ=camera.position.z,xd=mx[12]-cameraX,zd=mx[14]-cameraZ;
   if(xd*xd+zd*zd>(o.userData.coast?12300:8000)&&!o.userData.ground)continue;
   modelView.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld);mvp.multiplyMatrices(proj,o.matrixWorld);
   const e=mvp.elements,v=modelView.elements;const index=geo.index?.array;
   let info=meshInfo.get(o);
   if(!info||info.positions.length!==n){info={positions:Array.from({length:n},()=>[0,0,0,0])};meshInfo.set(o,info);}
   const pp=info.positions;let nearest=9999,furthest=-9999;
   for(let i=0;i<n;i++){const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i),q=pp[i];
    q[0]=e[0]*x+e[4]*y+e[8]*z+e[12];q[1]=e[1]*x+e[5]*y+e[9]*z+e[13];
    q[2]=v[2]*x+v[6]*y+v[10]*z+v[14];q[3]=-q[2];nearest=Math.min(nearest,q[3]);furthest=Math.max(furthest,q[3]);
   }
   if(furthest<.09||nearest>(o.userData.coast?116:102))continue;
   let lastColor=null,lastShade=-1,lastZ=-1,lastWarm=-1;
   const tris=index?index.length:n;
   for(let k=0;k<tris;k+=3){
    const ia=index?index[k]:k,ib=index?index[k+1]:k+1,ic=index?index[k+2]:k+2,A=pp[ia],B=pp[ib],C=pp[ic];
    let points;if(Math.min(A[3],B[3],C[3])<.09){points=clip([A,B,C]);if(points.length<3)continue;}else{points=[A,B,C];}
    const screen=points.map(p=>[(p[0]/p[3]*.5+.5)*W,(-p[1]/p[3]*.5+.5)*H]);
    if(screen.every(p=>p[0]<0)||screen.every(p=>p[0]>W)||screen.every(p=>p[1]<0)||screen.every(p=>p[1]>H))continue;
    const a=screen[0],b=screen[1],c=screen[2];
    const area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    if(area>-.05&&m.side!==2)continue;
    const z=(A[3]+B[3]+C[3])/3;if(z>(o.userData.coast?119:109))continue;
    v0.fromBufferAttribute(attr,ia).applyMatrix4(o.matrixWorld);
    v1.fromBufferAttribute(attr,ib).applyMatrix4(o.matrixWorld);
    v2.fromBufferAttribute(attr,ic).applyMatrix4(o.matrixWorld);
    normal.crossVectors(ab.subVectors(v1,v0),ac.subVectors(v2,v0)).normalize();
    const shine=.62+Math.max(normal.dot(sun),0)*.67+Math.max(0,normal.y)*.17;
    const px=(v0.x+v1.x+v2.x)/3,pz=(v0.z+v1.z+v2.z)/3;
    const warmth=Math.max(0,1-Math.abs(px+.95)*.16)*(1-.45*Math.abs(Math.sin((pz-.9)*.51)));
    const shade=Math.round(shine*15)/15,range=Math.round(z/2)*2,wr=Math.round(warmth*10)/10;
    let fill;
    if(shade===lastShade&&range===lastZ&&wr===lastWarm)fill=lastColor;
    else{fill=color(m,shade,Math.max(0,range),wr,m.color.getHexString()==='8f897f');lastShade=shade;lastZ=range;lastWarm=wr;lastColor=fill;}
    // Nudge subdivisions along the plane for consistent drawing order.
    faces.push([z+(o.userData.ground?.05:0)+(o.userData.bias||0),fill,screen,o.userData.layer||0]);
   }
  }
  for(const a of sprites){
   const im=a.atlas;if(!im?.complete||!im.naturalWidth||!a.g.visible)continue;
   const x=a.g.position.x,z=a.g.position.z,y=a.g.position.y, scale=a.g.scale.x;
   const dx=x-camera.position.x,dz=z-camera.position.z;
   if(dx*dx+dz*dz>49*49)continue;
   v2.set(x,y+.9*scale,z).applyMatrix4(camera.matrixWorldInverse);
   const depth=-v2.z;if(depth<.31)continue;
   v0.set(x,y-.109*scale,z).project(camera);v1.set(x,y+1.919*scale,z).project(camera);
   const top=(1-v1.y)*.5*H,bottom=(1-v0.y)*.5*H, h=bottom-top,w=h*100/176;
   const screenX=(v1.x+v0.x+2)*.25*W;
   if(h<4||screenX+w*.5<0||screenX-w*.5>W||top>H||bottom<0)continue;
   const q=Math.atan2(-dx,dz)+a.g.rotation.y;
   const direction=((Math.round(q*4/Math.PI)%8)+8)%8;
   const phase=a.c.stationary||a.pose?6:(a.step??0);
   faces.push([depth,'',null,0,{im,sx:phase*100,sy:direction*176,x:screenX-w/2,y:top,w,h}]);
  }
  faces.sort((a,b)=>a[3]-b[3]||b[0]-a[0]);
  let prev='';
  for(const [z,fill,p,,sprite] of faces){
   if(sprite){
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(sprite.im,sprite.sx,sprite.sy,100,176,sprite.x,sprite.y,sprite.w,sprite.h);
    ctx.imageSmoothingEnabled=false;continue;
   }
   if(prev!==fill){ctx.fillStyle=fill;prev=fill;}
   ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let j=1;j<p.length;j++)ctx.lineTo(p[j][0],p[j][1]);ctx.fill();
  }
  ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
 }
 return {domElement:canvas,setSky(src){sky=new Image();sky.src=src;},setSprites(x){sprites=x},setPixelRatio(x){pixelRatio=x},setSize:size,shadowMap:{enabled:false},capabilities:{getMaxAnisotropy:()=>1},render};
}
