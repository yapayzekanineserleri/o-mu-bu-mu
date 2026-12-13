import * as T from 'game:vendor/three.module.js';

// Fixed assets derived locally: grain, seams and fasteners share their UVs.
export function pierTimber(renderer,seed=528553){
 const next=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const W=512,H=1024,N=8,step=W/N;
 const paint=document.createElement('canvas');paint.width=W;paint.height=H;
 const height=paint.cloneNode();paint.height=height.height=H;height.width=W;
 const c=paint.getContext('2d'),b=height.getContext('2d');
 b.fillStyle='#949494';b.fillRect(0,0,W,H);
 const color=(r,g,b)=>'rgb('+[r,g,b].map(Math.round).join(',')+')';
 for(let j=0;j<N;j++){
  const x=j*step,tone=65+next()*36,base=color(tone+13,tone+4,tone-8);
  const grain=[];
  for(let i=0;i<44;i++){
   const x0=x+next()*step,p=next()*6.2831,span=1+next()*3,d=next()-.48;
   grain.push({x0,p,span,d});
  }
  c.fillStyle=base;c.fillRect(x,0,step,H);
  for(const g of grain){
   c.beginPath();c.moveTo(g.x0+Math.sin(g.p)*g.span,0);
   for(let y=8;y<=H;y+=8)c.lineTo(g.x0+Math.sin(g.p+y/H*6.28318)*g.span+Math.sin(g.p*.85+y/H*18.84956)*g.span*.31,y);
   c.strokeStyle=g.d<0?'rgba(25,16,10,'+(.044-g.d*.34)+')':'rgba(196,167,123,'+(.038+g.d*.20)+')';
   c.lineWidth=.28+Math.abs(g.d)*1.03;c.stroke();
  }
  c.fillStyle='#231d19';c.fillRect(x,0,1.7,H);b.fillStyle='#494949';b.fillRect(x,0,2.4,H);
  c.fillStyle='#b2a07d3c';c.fillRect(x+1.9,0,1.35,H);
  for(const y0 of [next()*H/2,next()*H/2+H/2]){
   const y=Math.floor(y0);
   c.fillStyle='#241d16be';c.fillRect(x,y,step,1.6);c.fillStyle='#aa977c55';c.fillRect(x,y+2,step,1);
   b.fillStyle='#525252';b.fillRect(x,y,step,2.4);
   for(const d of [7,step-7])for(const o of [-6,8]){
    const xx=x+d,yy=y+o;
    c.fillStyle='#3e3329';c.beginPath();c.ellipse(xx,yy,1.64,2.16,0,0,Math.PI*2);c.fill();
    c.fillStyle='#aea18a';c.fillRect(xx-.7,yy-.59,1.40,.84);
   }
  }
  for(let q=0;q<2;q++){
   const xx=x+13+next()*(step-26),yy=60+next()*(H-120),w=1+next()*2.2,h=4+next()*4;
   c.save();c.translate(xx,yy);c.rotate((next()-.5)*.28);
   for(let k=6;k>=0;k--){
    c.strokeStyle=k%2?'#b29b6b23':'#3b261c42';c.lineWidth=k%2?.64:.95;
    c.beginPath();c.ellipse(0,0,w+k*.78,h+k*2.94,0,0,Math.PI*2);c.stroke();
   }
   c.fillStyle='#45352b';c.beginPath();c.ellipse(0,0,w*.71,h*.56,.07,0,Math.PI*2);c.fill();c.restore();
  }
 }
 const dust=c.getImageData(0,0,W,H);
 for(let i=0;i<dust.data.length;i+=4){const k=(next()-.48)*12;for(let j=0;j<3;j++)dust.data[i+j]+=k;}c.putImageData(dust,0,0);
 function texture(cv,type){const t=new T.CanvasTexture(cv);if(type)t.colorSpace=T.SRGBColorSpace;
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,5);t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return t;}
 return {map:texture(paint,true),bumpMap:texture(height,false),bumpScale:.028};
}
