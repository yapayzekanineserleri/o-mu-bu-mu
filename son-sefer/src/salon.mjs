import * as T from 'game:vendor/three.module.js';
/** A small model built from shared primitive geometries and one canvas text atlas. */
export function buildSalon({cpu,scene,group,box,cyl,mat,emissive,random}){
 const h=group(0,0,0);
 const plaster=mat('#728481',.96), dark=mat('#283c42'), walnut=mat('#4d362a',.82),
  timber=mat('#765948'), bronze=mat('#a28061',.60,.35), dull=mat('#4c5b5a'), ivory=mat('#aebcb4'),
  wool=mat('#435653'), ambient=emissive('#f0c3a1',.43), roof=mat('#384956'), ink=mat('#393f40');
 const p=(m,w,hh,d,x,y,z)=>box(m,w,hh,d,x,y,z,h,true);
 // Worn terracotta on the floor rather than the wide, wet exterior planking.
 const shades=['#665448','#6f5b4b','#5f4f47','#766151','#725c4e','#68574b'].map(c=>mat(c,.89));
 p(dark,6.60,.12,7.59,.25,-.10,-29.65);
 for(let ix=0;ix<9;ix++)for(let iz=0;iz<10;iz++){
  const tile=p(shades[(ix*3+iz*5+ix*iz)%6],.725,.05,.738,-2.68+ix*.731,-.024,-26.14-iz*.754);
  if(cpu){tile.userData.layer=-1;tile.userData.ground=true;}
 }
 // Back wall + paneled side walls; leave only the actual walkable doorway.
 p(plaster,6.65,3.23,.24,.25,1.615,-33.48);
 for(const x of [-3.07,3.57]){
  p(walnut,.22,1.06,7.52,x,.53,-29.73);
  p(timber,.27,.08,7.53,x,1.08,-29.73);
  p(plaster,.19,.8,7.56,x,2.83,-29.73);
  for(const z of [-26.19,-27.82,-29.57,-31.32,-33.39])p(dark,.22,1.70,.10,x,1.91,z);
  for(const z of [-27.02,-28.70,-30.44,-32.37]){
   p(mat('#324d5d',.51),.11,1.34,1.51,x,1.82,z);
   p(mat('#405e6b',.45),.116,.33,1.45,x,2.16,z);
   p(bronze,.14,.025,1.52,x,1.67,z);
  }
 }
 for(const [x,w] of [[-1.93,2.11],[2.48,2.30]]){
  p(plaster,w,1.06,.29,x,.53,-26.08);
  p(dark,w,1.40,.23,x,1.76,-26.08);
  p(ambient,w-.16,1.19,.24,x,1.77,-26.06);
  for(const dx of [-.34,.34])p(ink,.035,1.38,.26,x+dx,1.72,-26.06);
 }
 for(const x of [-.82,1.34]){p(dark,.23,2.83,.36,x,1.42,-26.08);p(bronze,.245,.10,.374,x,2.62,-26.08);}
 p(dark,6.68,.71,.3,.24,2.91,-26.08);
 p(roof,6.77,.18,7.84,.26,3.29,-29.77);
 for(const z of [-26.74,-28.33,-30.3,-32.18])p(walnut,6.52,.10,.16,.26,3.16,z);
 for(const z of [-27.36,-30.30,-32.10]){
  p(ambient,1.25,.051,.37,.25,3.09,z);
  p(bronze,1.34,.075,.44,.25,3.13,z);
 }
 if(!cpu){
  for(const z of [-27.65,-30.56,-32.18]){
   const l=new T.PointLight('#ffd8b2',20,6.7,1.6);l.position.set(.25,2.93,z);h.add(l);
  }
 }
 function seats(x,z){
  p(walnut,.56,.068,2.72,x,.43,z);
  p(wool,.57,.075,2.65,x,.49,z);
  p(wool,.11,.40,2.60,x+Math.sign(x)*.25,.75,z);
  for(const d of [-1.24,0,1.24])p(dark,.58,.056,.047,x,.57,z+d);
  for(const d of [-1.08,1.08])for(const x1 of [-.21,.21])p(dark,.067,.43,.06,x+x1,.215,z+d);
 }
 seats(-2.58,-28.55);seats(2.61,-29.03);
 // Enclosed lost property counter at the back and its lap ledger.
 p(walnut,2.32,1.02,.63,.21,.51,-32.50);
 p(timber,2.45,.10,.75,.21,1.06,-32.48);
 for(const x of [-.83,-.56,-.29,-.02,.25,.52,.79,1.06])p(dull,.054,.82,.69,x,.52,-32.50);
 p(bronze,2.44,.027,.76,.21,1.09,-32.48);
 p(mat('#c5ab82',.92),.48,.03,.27,.26,1.126,-32.30);
 p(walnut,.014,.026,.282,.26,1.13,-32.30);
 for(const x of [.12,.40])for(let z=-32.40;z<-32.20;z+=.025)p(ink,.153,.001,.004,x,1.146,z);
 // Brass luggage hooks, timetable frame and a small luggage rack.
 p(dark,1.28,1.20,.10,1.97,1.81,-33.30);p(ivory,1.12,1.04,.12,1.97,1.81,-33.29);
 for(let y=1.44;y<2.24;y+=.13)p(dull,.93,.028,.124,1.97,y,-33.28);
 for(let i=0;i<5;i++)p(bronze,.095,.049,.13,-2.14+i*.27,1.64,-33.28);
 p(walnut,1.22,.088,.39,-1.93,.53,-33.11);
 for(const x of [-2.46,-1.39])p(dark,.065,.55,.33,x,.28,-33.10);
 const label=document.createElement('canvas');label.width=768;label.height=160;const ctx=label.getContext('2d');
 ctx.fillStyle='#263e42';ctx.fillRect(0,0,768,160);ctx.strokeStyle='#ad9071';ctx.lineWidth=5;ctx.strokeRect(9,9,750,142);ctx.fillStyle='#e8d5b7';ctx.font='48px Georgia';ctx.textAlign='center';ctx.fillText('BEKLEME SALONU',384,100);
 p(dark,1.85,.40,.079,.27,2.74,-25.886);
 if(!cpu){const t=new T.CanvasTexture(label);t.colorSpace=T.SRGBColorSpace;const q=new T.Mesh(new T.PlaneGeometry(1.8,.375),new T.MeshBasicMaterial({map:t}));q.position.set(.27,2.74,-25.843);h.add(q);}
 return {h,ledger:new T.Vector3(.26,1.14,-32.30)};
}
