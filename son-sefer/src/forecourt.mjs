import * as T from 'game:vendor/three.module.js';
import {CAFE_DOOR,CAFE_WALLS,TERRACE_RAILS,CAFE_FURNITURE} from 'game:world-layout.mjs';

/** Modular side space. Static authored mesh, no file downloads or new evidence. */
export function buildForecourt({cpu,scene,group,box,cyl,ell,mat,emissive}){
 const root=group(0,0,0);
 const cream=mat('#ded0aa',.94), plaster=mat('#c9b58c',.91), terra=mat('#9a5945',.89);
 const trim=mat('#e2c29b',.70), dark=mat('#202f29',.82), paint=mat('#405e4f',.78);
 const graphite=mat('#263738',.80), wood=mat('#865440',.65), darkWood=mat('#513830',.86);
 const ochre=mat('#c6834b',.88), ivory=mat('#e4cfaa',.68), copper=mat('#9e6039',.47,.38);
 const lamp=emissive('#fbc88a',1.3), windowGlow=emissive('#b17c4d',.58);
 const pots=mat('#a45242',.81), earth=mat('#453632',.96);
 const mk=(m,w,h,d,x,y,z,parent=root)=>box(m,w,h,d,x,y,z,parent,!cpu);
 // A single large triangle can paint over nearer shelves in the depth-sorted Canvas
 // fallback. Smaller coplanar wall patches keep furniture visually in front.
 const wall=(m,w,h,d,x,y,z)=>{
  if(!cpu)return mk(m,w,h,d,x,y,z);
  const panels=n=>Math.max(1,Math.ceil(n/.70));
  const q=new T.Mesh(new T.BoxGeometry(w,h,d,panels(w),panels(h),panels(d)),m);
  q.position.set(x,y,z);root.add(q);return q;
 };
 const round=(m,w,h,d,x,y,z,parent=root)=>cyl(m,w,h,d,x,y,z,parent,!cpu);
 const soft=(m,w,h,d,x,y,z,parent=root)=>ell(m,w,h,d,x,y,z,parent,false);
 const ground=(m,w,h,d,x,y,z,layer=-.66)=>{const q=mk(m,w,h,d,x,y,z);q.userData.ground=true;q.userData.layer=layer;return q;};

 // Paved spur overlaps the existing pier by a few centimetres at the seam.
 const mortar=mat('#93806b',.98);
 ground(mortar,5.31,.19,5.86,-5.095,-.09,.26,-.83);
 ground(mortar,1.05,.18,3.47,-2.925,-.076,1.02,-.83);
 ground(darkWood,4.31,.18,5.52,-9.73,-.073,.14,-.82);
 const stone=['#a9947a','#b7a38b','#a89c86','#b5a68e','#bdaa90','#a39883'].map(c=>mat(c,.91));
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
  const w=.77,dx=(j%2?0:.12);
  ground(stone[(i*7+j*11+(i+j)**2)%stone.length],w,.02,.86,-7.17+i*.78+dx,.015,-2.03+j*.92);
 }
 ground(stone[4],.99,.022,3.45,-2.94,.014,1.02);
 ground(cream,.92,.024,1.46,-7.51,.023,1.38,-.63);
 const tiles=['#644d42','#a17960','#886450','#c19c77'].map(c=>mat(c,.87));
 for(let j=0;j<5;j++)for(let i=0;i<5;i++){
  ground(tiles[(i+3*j+i*j)%tiles.length],.79,.018,1.02,-11.26+i*.81,.026,-1.93+j*1.04);
 }
 ground(dark,1.05,.014,1.23,-8.28,.044,1.38,-.62);
 ground(paint,.90,.014,1.06,-8.28,.046,1.38,-.61);
 for(const p of [-.43,.43])ground(ochre,.059,.014,1.04,-8.28+p,.055,1.38,-.60);

 // Landward silhouettes and modeled sea wall frame the playable pavilion.
 // The quay behind the rail is context, not an extra navigable zone.
 const granite=mat('#626c68',.95), basalt=mat('#444e51',.95);
 mk(basalt,2.6,.64,24.4,-15.90,-.29,.25);
 mk(granite,1.1,.83,24.3,-14.97,.075,.25);
 mk(mortar,1.33,.11,24.45,-14.98,.516,.25);
 for(let i=0;i<13;i++)mk(i%3===0?granite:basalt,.06,.665,1.70,-14.386,.04,-11.05+1.86*i);
 for(const [x,z,w,h,m] of [
   [-19,-10.4,3.5,4.7,plaster],[-19.8,-5.4,4.0,5.65,granite],[-19.2,.2,3.5,4.82,terra],
   [-20,5.05,3.9,6.1,plaster],[-18.8,10.14,3.31,5.3,granite]
 ]){
  mk(m,3.10,h,w,x,.51+h*.5,z);
  mk(darkWood,3.34,.17,w+.24,x,.59+h,z);
  mk(granite,3.42,.18,w+.13,x,.53+h*.53,z);
  for(const y of [1.89,.56+h*.71])for(const j of [-.27,0,.27]){
   mk(graphite,.033,.90,.68,x+1.57,y,z+j*w);
   mk(y<2.0?windowGlow:trim,.025,.70,.51,x+1.60,y,z+j*w);
  }
 }
 for(const z of [-8.4,4.7,9.9]){
  round(dark,.09,2.71,.09,-14.34,1.86,z);
  round(copper,.27,.13,.27,-14.34,3.23,z);
  soft(lamp,.28,.25,.28,-14.34,3.09,z);
 }

 // Stucco walls over the sea-green painted plinth; the actual doorway is left open.
 for(const [i,w] of CAFE_WALLS.entries()){
  wall(plaster,w.hx*2,3.10,w.hz*2,w.x,1.55,w.z);
  wall(i>1?paint:terra,w.hx*2+(i>1?.04:.06),.74,w.hz*2+.042,w.x,.37,w.z);
  wall(trim,w.hx*2+.057,.10,w.hz*2+.059,w.x,.79,w.z);
 }
 mk(cream,.29,.67,5.47,CAFE_DOOR.x,2.79,.105);
 for(const z of [CAFE_DOOR.minZ,CAFE_DOOR.maxZ]){
  mk(dark,.29,2.51,.12,CAFE_DOOR.x,1.25,z);
  mk(trim,.32,.12,.169,CAFE_DOOR.x,2.44,z);
 }
 mk(dark,.33,.145,1.68,CAFE_DOOR.x,2.45,1.38);
 mk(windowGlow,.025,.36,1.31,-7.49,2.72,1.38);
 mk(wood,.31,.10,1.80,CAFE_DOOR.x,2.95,1.38);

 // Windows are layered, with deep reveals, mullions and warm panes on the outer face.
 for(const z of [-1.86,-.31]){
  mk(dark,.11,1.49,1.27,-7.456,1.64,z);
  mk(trim,.17,.085,1.43,-7.417,.91,z);
  mk(trim,.14,.083,1.38,-7.434,2.37,z);
  for(const [j,dz] of [-.385,0,.385].entries()){
   mk(j===1?lamp:windowGlow,.03,1.26,.33,-7.391,1.64,z+dz);
   mk(wood,.048,.46,.33,-7.366,1.13,z+dz);
  }
  for(const y of [1.32,1.98])mk(dark,.06,.057,1.28,-7.35,y,z);
  for(const dz of [-.58,-.19,.19,.58])mk(dark,.061,1.40,.048,-7.35,1.64,z+dz);
  mk(copper,.068,.047,1.08,-7.311,1.09,z);
 }
 // Standing seams on a deep, sloped canopy.
 mk(dark,4.71,.16,5.93,-9.71,3.00,.13);
 for(const side of [-1,1]){
  const roof=mk(terra,4.93,.14,3.06,-9.72,3.34,.13+side*1.37);
  roof.rotation.x=side*.24;
  for(let i=0;i<5;i++){
   const seam=mk(wood,.033,.042,3.04,-11.61+i*.93,3.422,.13+side*1.37);
   seam.rotation.x=side*.24;
  }
 }
 mk(copper,4.95,.10,.115,-9.72,3.71,.13);
 const canopy=mk(paint,1.12,.10,3.13,-7.0,2.56,-1.095);canopy.rotation.z=-.085;
 for(let i=0;i<8;i++){
  const stripe=mk(i%2?paint:ivory,1.12,.018,.393,-7.0,2.624,-2.474+i*.39);
  stripe.rotation.z=-.085;
 }
 mk(paint,.078,.23,3.13,-6.44,2.449,-1.095);
 for(const z of [-2.58,.40])mk(dark,.045,.12,.045,-6.52,2.51,z);

 // Waist-high terrace rails stand at the collision outlines rather than invisible edges.
 for(const rail of TERRACE_RAILS){
  const longX=rail.hx>rail.hz, w=longX?rail.hx*2:.055,d=longX?.055:rail.hz*2;
  mk(graphite,w,.07,d,rail.x,.82,rail.z);
  mk(wood,w+.02,.085,d+.02,rail.x,1.04,rail.z);
  const count=longX?7:rail.hz>.5?3:1;
  for(let j=0;j<count;j++){
   const t=count===1?0:(j/(count-1)-.5)*2*.95;
   mk(graphite,.065,1.06,.065,rail.x+(longX?t*rail.hx:0),.53,rail.z+(!longX?t*rail.hz:0));
  }
 }
 function tea(x,y,z,parent=root){
  round(ivory,.133,.018,.133,x,y,z,parent);
  round(copper,.068,.052,.068,x,y+.048,z,parent);
  round(ochre,.053,.081,.053,x,y+.08,z,parent);
 }
 for(let i=0;i<2;i++){
  const {x,z}=CAFE_FURNITURE[i];const g=group(x,0,z,root);
  round(wood,.94,.072,.75,0,.734,0,g);round(copper,.084,.72,.084,0,.38,0,g);round(dark,.48,.087,.46,0,.067,0,g);
  tea(-.14,.778,.085,g);
  mk(ivory,.18,.008,.112,.16,.773,-.096,g);
 }
 for(let i=2;i<6;i++){
  const {x,z}=CAFE_FURNITURE[i],g=group(x,0,z,root);
  if(i%2===0)g.rotation.y=Math.PI;
  mk(wood,.43,.064,.40,0,.46,0,g);
  for(const side of [-1,1])for(const d of [-1,1])mk(dark,.045,.47,.043,.162*side,.24,.144*d,g);
  for(const y of [.73,.91])mk(paint,.40,.075,.05,0,y,-.164,g);
  for(const xx of [-.165,.165])mk(dark,.046,.48,.052,xx,.71,-.164,g);
 }
 for(let i=6;i<8;i++){
  const {x,z}=CAFE_FURNITURE[i];
  round(pots,.53,.54,.54,x,.28,z);round(earth,.49,.031,.50,x,.556,z);
  for(let j=0;j<6;j++){
   const phase=j*2.4,dx=Math.cos(phase)*(.12+j*.019),dz=Math.sin(phase)*(.13+j*.021);
   const leaf=soft(j%2?paint:mat('#526b4c'),.25,.38+j*.037,.11,x+dx,.67+j*.052,z+dz);
   leaf.rotation.y=phase;leaf.rotation.z=j%2?.40:-.46;
  }
 }

 // Lower timber lining and a small in-world print make the room legible at eye level.
 wall(paint,.063,.77,4.91,-11.572,.450,.13);
 wall(wood,.096,.061,4.99,-11.539,.864,.13);
 for(let i=0;i<11;i++)mk(dark,.034,.68,.018,-11.532,.46,-2.21+i*.44);
 mk(darkWood,.055,.73,.95,-11.529,1.79,1.62);
 mk(trim,.038,.66,.88,-11.488,1.79,1.62);
 mk(paint,.028,.47,.63,-11.455,1.79,1.62);
 mk(windowGlow,.016,.078,.55,-11.423,1.67,1.62);
 mk(ivory,.018,.067,.39,-11.419,1.79,1.62);
 mk(ivory,.018,.047,.23,-11.416,1.855,1.59);
 mk(terra,.025,.109,.046,-11.416,1.92,1.54);

 // Counter, wall cabinet, booth and lanterns inside the same playable room.
 mk(darkWood,.79,1.02,2.23,-10.37,.51,-.62);
 mk(wood,.89,.13,2.32,-10.37,1.038,-.62);
 for(let i=0;i<6;i++)mk(i%2?darkWood:wood,.025,.66,.21,-9.96,.47,-1.51+i*.36);
 for(let i=0;i<4;i++)tea(-10.15,1.114,-.96+i*.27);
 round(copper,.35,.40,.35,-10.41,1.30,-1.39);round(ochre,.28,.06,.28,-10.41,1.53,-1.39);
 round(dark,.094,.12,.094,-10.41,1.60,-1.39);
 mk(wood,.40,.17,2.54,-11.30,.65,-.57);
 for(const h of [.86,1.38,1.87]){
  mk(darkWood,.43,.06,2.52,-11.28,h,-.57);
  for(let j=0;j<5;j++)round(j%2===0?ivory:ochre,.13,.15+(j%3)*.04,.13,-11.17,h+.11,-1.54+j*.43);
 }
 mk(paint,2.32,.12,.51,-9.12,.48,-1.98);
 mk(darkWood,2.31,.54,.12,-9.12,.73,-2.17);
 mk(wood,2.39,.05,.54,-9.12,.565,-1.98);
 for(const [x,z,top] of [[-8.71,1.12,2.92],[-9.39,-1.01,2.91],[-6.26,.88,2.71]]){
  round(copper,.04,.29,.04,x,top-.07,z);
  round(copper,.40,.12,.40,x,top-.24,z);
  soft(lamp,.30,.17,.30,x,top-.31,z);
  if(!cpu){const light=new T.PointLight('#ffba72',13,5.5,1.65);light.position.set(x,top-.47,z);scene.add(light);}
 }
 // Low-key physical wayfinding at the entry; color separation also reads in Canvas.
 mk(paint,.094,1.47,.11,-3.47,.78,2.23);mk(paint,.094,1.47,.11,-3.47,.78,2.94);
 mk(dark,.094,.67,.87,-3.47,1.40,2.58);
 mk(trim,.102,.115,.82,-3.417,1.69,2.58);
 for(let j=0;j<4;j++)mk(ivory,.10,.023,.49-.043*j,-3.402,1.52-j*.088,2.58);
 return root;
}
