/**
 * Yolcu Meydanı kalabalığı: amaçlı yürüyen 3D yolcular.
 *
 * Eski sürümde 22 karton figür kapalı halkalarda dönüp duruyordu. Burada her
 * yolcunun bir işi var:
 *  - "vapura": caddenin ucundan gelir, kaldırımdan meydana girer, iskele
 *    girişine yürür, kameranın görmediği bir anda iskeleye geçmiş sayılır.
 *  - "vapurdan": iskeleden çıkar (vapur dalgası hâlinde topluca), meydanı
 *    geçip caddeye karışır ve uzakta kaybolur.
 *  - "geçen": karşı kaldırımda bir uçtan öbür uca yürür.
 *  - "bekleyen": korkulukta denize bakar, sohbet eder; arada yer değiştirir.
 * Yolcular hedeflerine kaldırım ve meydan üzerinden, birbirlerine ve oyuncuya
 * çarpmadan, yavaşlayıp yan basarak gider. Görünür bir yolcu asla birden
 * yok olmaz ya da belirmez.
 */
import {canStand,PLAZA_PROPS} from 'game:world-layout.mjs';

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const angleTo=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));

// --- Harita noktaları (metre)
export const NEAR_WALK=29.55, FAR_WALK=38.9, STREET_END=[-44,72];
// Meydandan iskele bağlantısına; turnikenin üç şeridinden biri (x=.8/1.8/2.8, z=8.5)
const LANES=[.8,1.8,2.8];
const gate=lx=>[[lx,12.4],[lx,9.6],[lx,7.4],[lx,6.2]];
export const PIER_GATE=gate(1.8);
const SPAWN_PIER=[1.8,5.9];
const CROSSINGS=[6.4,16.6];
// Meydana giriş/çıkış: kaldırımdan meydana geçilen noktalar (saksı ve büfeden uzak)
const ENTRIES=[[-1.2,28.6],[5.6,28.6],[7.6,28.6],[11.0,28.6],[13.4,28.6],[17.6,28.6]];
// Meydan içinde ara noktalar: saksılar, tabela direği ve gölgelikler arasında açık koridor
const MIDS=[[2.2,20.5],[5.2,18.6],[8.4,17.2],[10.6,21.4]];
// Bekleme yerleri: [x,z,bakış yönü (yaw), poz]
// [x,z,bakış (yaw: 0=-Z, PI/2=-X, -PI/2=+X), poz, yaklaşma noktası]
// Bank ve korkuluk yerlerinde son metreler eşyanın içinden değil yanından yürünür.
const E=-Math.PI/2,W=Math.PI/2;
const SPOTS=[
 // doğu korkuluğu: denize yaslanıp bakanlar
 [25.2,14.0,E,'Lean'],[25.2,19.8,E,'Lean'],[25.2,25.0,E,'Lean'],
 // kuzey korkuluğu (iskele ile rıhtım arası ve rıhtımın doğusu)
 [9.2,11.47,0,'Lean'],[16.4,11.47,0,'Lean'],
 // sohbet eden çift (meydan ortası)
 [8.1,22.6,-1.2,'Talk'],[8.95,22.3,1.95,'Talk'],
 // büfe önünde bekleyen
 [19.6,23.6,0,'LookAround'],
 // çay ocağında sohbet
 [9.05,26.55,-2.59,'Talk'],[10.25,26.6,2.49,'Talk'],
 // simitçi
 [6.3,13.6,W,'Wait'],
 // gölgelik bankları (batı: denize bakar), doğu bankları
 [-2.98,17.25,W,'Sit',[-2.98,15.75]],[-2.98,18.5,W,'SitTalk',[-2.98,20.0]],[-2.98,22.9,W,'Sit',[-2.98,21.7]],
 [24.74,17.1,E,'Sit',[24.74,15.6]],[24.74,22.3,E,'SitTalk',[24.74,23.6]],
 // batı korkuluğu
 [-3.15,12.6,W,'Lean']
];

let seed=7351;
const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const pick=a=>a[Math.floor(rnd()*a.length)];

function lane(off){return NEAR_WALK+off;}
function streetRoute(fromEnd,toX,off){ // uçtan kaldırıma, kaldırım boyunca bir x'e
 const z=lane(off);return [[STREET_END[fromEnd],z],[toX,z]];
}
function toPier(entry){
 const [ex]=entry, mid=ex<4?MIDS[0]:ex<9?MIDS[1]:ex<12?pick([MIDS[2],MIDS[3]]):MIDS[2];
 return [entry,mid,...gate(pick(LANES))];
}

export function planVisitor(kind,{spot=null}={}){
 const off=(rnd()-.5)*.9, speed=1.05+rnd()*.38;
 if(kind==='toFerry'){
  const entry=pick(ENTRIES),end=rnd()<.5?0:1;
  // Bazıları karşı kaldırımdan gelip yaya geçidinden karşıya geçer.
  if(rnd()<.35){
   const c=pick(CROSSINGS),fz=FAR_WALK+off*.6;
   return {kind,speed,route:[[STREET_END[end],fz],[c+(rnd()-.5),fz],[c+(rnd()-.5)*.8,NEAR_WALK],[c<10?7.6:17.6,28.6],...toPier([c<10?7.6:17.6,28.6]).slice(1)]};
  }
  return {kind,speed,route:[...streetRoute(end,entry[0],off),...toPier(entry)]};
 }
 if(kind==='fromFerry'){
  const entry=pick(ENTRIES),end=rnd()<.5?0:1;
  const r=[...[...toPier(entry)].reverse()];
  if(rnd()<.3){const c=pick(CROSSINGS),fz=FAR_WALK+off*.6;r.push([c+(rnd()-.5)*.8,NEAR_WALK],[c+(rnd()-.5)*.8,fz],[STREET_END[end],fz]);}
  else r.push([entry[0],lane(off)],[STREET_END[end],lane(off)]);
  return {kind,speed,route:r};
 }
 if(kind==='passer'){
  const end=rnd()<.5?0:1,z=FAR_WALK+off*.7;
  return {kind,speed:speed*.95,route:[[STREET_END[end],z],[STREET_END[1-end],z]]};
 }
 // bekleyen: caddeden gelir, yerine geçer
 const [sx,sz]=spot, entry=ENTRIES.reduce((b,e)=>Math.abs(e[0]-sx)<Math.abs(b[0]-sx)?e:b);
 const end=sx<8?0:1;
 const route=[...streetRoute(end,entry[0],off),entry];
 if(sz<16&&sx>2&&sx<20)route.push(MIDS[sx<10?1:2]);
 if(spot[4])route.push(spot[4]);
 route.push([sx,sz]);
 return {kind:'linger',speed:speed*.9,route,spot};
}

// İskelede vapur bekleyenler: korkuluğa yaslananlar, sohbet edenler, biniş kapısında sıra,
// en arka bankta oturanlar. Vaka karakterlerinin yerleri ve delillerin önü boş bırakıldı.
const E2=-Math.PI/2;
export const PIER_SPOTS=[
 [3.25,2.4,E2,'Lean'],[3.25,-1.6,E2,'Lean'],[3.25,-10.6,E2,'Lean'],[3.25,-15.8,E2,'Lean'],[3.25,-20.4,E2,'Lean'],[3.25,-23.4,E2,'Lean'],
 [1.05,-2.4,-.9,'Talk'],[1.75,-2.95,2.24,'Talk'],
 [2.85,-3.9,-.35,'Wait'],[2.8,-3.1,-.3,'LookAround'],[2.95,-2.3,-.3,'Wait'],
 [.85,-19.7,-.87,'Talk'],[1.5,-20.25,2.27,'Talk'],
 [-1.97,-21.2,E2,'Sit'],[-1.97,-22.1,E2,'SitTalk'],
 [1.6,-9.6,.3,'LookAround'],[.2,-24.6,0,'Wait']
];
export function createCrowd(max){
 seed=7351;
 const agents=Array.from({length:max},(_,i)=>({i,active:false,x:0,z:0,yaw:0,v:0,mode:'Idle',route:null,k:0,
  kind:'',speed:1.2,hold:0,spot:null,watchedHold:0,base:i,phase:i%6,gait:0}));
 const c={t:0,agents,nextTrickle:1.5,nextWave:22,nextPasser:2,waveLeft:0,waveGap:0,lingerers:0,taken:new Set()};
 const pierCount=Math.min(PIER_SPOTS.length,Math.floor(max*.36));
 for(let k=0;k<pierCount;k++){
  const [x,z,yaw,mode]=PIER_SPOTS[k],a=agents[max-1-k];
  Object.assign(a,{active:true,kind:'pier',x,z,yaw,mode,v:0,hold:Infinity,route:[[x,z]],k:1,spot:[x,z,yaw,mode]});
 }
 return c;
}

// Rota düzeltici: iki nokta arasındaki düz çizgi bir eşyaya çarpıyorsa eşyanın köşesinden dolaştır.
const M=.55;
function hitBox(ax,az,bx,bz){
 for(const t of PLAZA_PROPS){
  const x0=t.x-t.hx-.25,x1=t.x+t.hx+.25,z0=t.z-t.hz-.25,z1=t.z+t.hz+.25;
  for(let k=1;k<12;k++){const u=k/12,x=ax+(bx-ax)*u,z=az+(bz-az)*u;if(x>x0&&x<x1&&z>z0&&z<z1)return t;}
 }
 return null;
}
function detour(route,keepLast){
 const out=[route[0]];
 for(let i=1;i<route.length;i++){
  const a=out[out.length-1],b=route[i];
  if(keepLast&&i===route.length-1){out.push(b);continue;}
  let t=hitBox(a[0],a[1],b[0],b[1]),guard=0;
  while(t&&guard++<3){
   const cs=[[t.x-t.hx-M,t.z-t.hz-M],[t.x+t.hx+M,t.z-t.hz-M],[t.x-t.hx-M,t.z+t.hz+M],[t.x+t.hx+M,t.z+t.hz+M]];
   let best=null,bl=1e9;
   for(const c of cs){const L0=out[out.length-1];if(Math.hypot(c[0]-L0[0],c[1]-L0[1])<.05||!canStand(c[0],c[1])||hitBox(L0[0],L0[1],c[0],c[1]))continue;const l=Math.hypot(c[0]-out[out.length-1][0],c[1]-out[out.length-1][1])+Math.hypot(b[0]-c[0],b[1]-c[1]);if(l<bl){bl=l;best=c;}}
   if(!best)break;out.push(best);const last=out[out.length-1];t=hitBox(last[0],last[1],b[0],b[1]);
  }
  out.push(b);
 }
 return out;
}
function activate(c,plan,at){
 plan.route=detour(plan.route,!!plan.spot?.[4]);
 const a=c.agents.find(a=>!a.active);if(!a)return null;
 a.serial=(a.serial??0)+1;
 Object.assign(a,{active:true,kind:plan.kind,speed:plan.speed,route:plan.route,k:1,
  x:at?at[0]:plan.route[0][0],z:at?at[1]:plan.route[0][1],v:0,hold:0,spot:plan.spot??null,mode:'Walk',linger:0});
 const [nx,nz]=a.route[1];a.yaw=Math.atan2(-(nx-a.x),-(nz-a.z));
 return a;
}

/**
 * view: {x,z,sees(x,z)} — kamera konumu ve bir noktanın ekranda görünüp görünmediği.
 * max: aynı anda en çok kaç yolcu.
 */
export function stepCrowd(c,dt,view){
 dt=clamp(Number.isFinite(dt)?dt:0,0,.07);if(!dt)return;
 c.t+=dt;
 const active=c.agents.filter(a=>a.active).length, room=c.agents.length-active;
 const pierHidden=!view.sees(SPAWN_PIER[0],SPAWN_PIER[1])&&Math.hypot(view.x-SPAWN_PIER[0],view.z-SPAWN_PIER[1])>5&&!c.agents.some(a=>a.active&&Math.hypot(a.x-SPAWN_PIER[0],a.z-SPAWN_PIER[1])<1.2);
 // Bekleyenler: dolu yerleri tut
 if(c.lingerers<10&&room>3&&c.t>1){
  const free=SPOTS.filter((s,i)=>!c.taken.has(i));
  if(free.length){
   // sohbet eden çift birlikte gelir
   const s=pick(free),i=SPOTS.indexOf(s);
   const a=activate(c,planVisitor('linger',{spot:s}));
   if(a){a.spotIndex=i;c.taken.add(i);c.lingerers++;
    if(s[3]==='Talk'){const j={5:6,6:5,8:9,9:8}[i];if(!c.taken.has(j)){const b=activate(c,planVisitor('linger',{spot:SPOTS[j]}));if(b){b.spotIndex=j;c.taken.add(j);c.lingerers++;b.x+=.6;b.z+=.3;}}}}
  }
 }
 if(c.t>=c.nextTrickle&&room>2){c.nextTrickle=c.t+1.8+rnd()*3;activate(c,planVisitor('toFerry'));}
 if(c.t>=c.nextPasser&&room>4){c.nextPasser=c.t+5+rnd()*7;activate(c,planVisitor('passer'));}
 if(c.t>=c.nextWave){c.nextWave=c.t+45+rnd()*25;c.waveLeft=6+Math.floor(rnd()*4);c.waveGap=0;}
 if(c.waveLeft>0){
  c.waveGap-=dt;
  if(c.waveGap<=0&&pierHidden&&room>1){activate(c,planVisitor('fromFerry'));c.waveLeft--;c.waveGap=.9+rnd()*1.1;}
 }
 const list=c.agents.filter(a=>a.active);
 for(const a of list){
  if(a.talk){a.v=0;a.yaw+=angleTo(a.yaw,Math.atan2(-(a.talk[0]-a.x),-(a.talk[1]-a.z)))*Math.min(1,dt*4);a.talkMode=a.talkMode??a.mode;a.mode='Talk';continue;}
  if(a.talkMode){a.mode=a.talkMode;a.talkMode=null;}
  // Bekleme hâli
  if(a.hold>0){
   a.hold-=dt;a.v=0;
   if(a.spot)a.yaw+=angleTo(a.yaw,a.spot[2])*Math.min(1,dt*3);
   if(a.hold<=0&&a.kind==='linger'){ // yer değiştir ya da ayrıl
    c.taken.delete(a.spotIndex);c.lingerers--;
    const leave=rnd()<.5;
    const ex=ENTRIES.reduce((b,e)=>Math.abs(e[0]-a.x)<Math.abs(b[0]-a.x)?e:b);
    a.kind=leave?'leaving':'toFerry';
    const back=a.spot?.[4]?[a.spot[4]]:[];
    a.route=leave?[[a.x,a.z],...back,ex,[ex[0],lane((rnd()-.5)*.9)],[STREET_END[a.x<8?0:1],lane(0)]]:[[a.x,a.z],...toPier(ex).slice(1)];
    if(!leave)a.route.splice(1,0,...back);
    a.route=detour(a.route,false);
    if(!leave&&a.z<16)a.route=detour([[a.x,a.z],...back,[a.x*.5+4,15.5],...gate(pick(LANES))],false);
    a.k=1;a.exitSeat=!!back.length;a.spot=null;a.mode='Walk';
   }
   continue;
  }
  const target=a.route[a.k];
  if(!target){ // yolun sonu
   if(a.kind==='linger'){a.hold=40+rnd()*70;a.mode=a.spot[3];a.x=a.spot[0];a.z=a.spot[1];continue;}
   const far=Math.hypot(a.x-view.x,a.z-view.z)>34;
   if(!view.sees(a.x,a.z)||far){a.active=false;continue;}
   a.mode='Wait';a.v=0;  // görülürken kaybolmasın: sıra bekler gibi dursun
   if(a.kind==='toFerry')a.yaw+=angleTo(a.yaw,0)*Math.min(1,dt*2);
   continue;
  }
  let dx=target[0]-a.x,dz=target[1]-a.z;const d=Math.hypot(dx,dz);
  if(d<.45){a.k++;continue;}
  dx/=d;dz/=d;
  // Önündekilere ve oyuncuya göre yavaşla, yana bas
  let want=a.speed,side=0;
  const check=(ox,oz,r)=>{
   const rx=ox-a.x,rz=oz-a.z,dist=Math.hypot(rx,rz);if(dist>2.2||dist<.001)return;
   const ahead=(rx*dx+rz*dz)/dist;if(ahead<.35)return;
   const cross=rx*dz-rz*dx;
   if(dist<r+.35)want=Math.min(want,a.speed*clamp((dist-r)/.9,0,1));
   side+=(cross>0?-1:1)*(1-dist/2.2)*ahead;
  };
  for(const b of list)if(b!==a)check(b.x,b.z,.55);
  check(view.x,view.z,.7);
  a.v+=(Math.max(.18,want)-a.v)*Math.min(1,dt*2.4);
  const sx=-dz,sz=dx,s=clamp(side,-1,1)*.55;
  let mx=dx+sx*s,mz=dz+sz*s;const ml=Math.hypot(mx,mz)||1;mx/=ml;mz/=ml;
  let nx=a.x+mx*a.v*dt,nz=a.z+mz*a.v*dt;
  // Meydanda eşyalara girmesin
  const finalLeg=a.kind==='linger'&&a.spot?.[4]&&a.k>=a.route.length-1;
  const onPlaza=a.z<28.3&&a.z>4.5&&!finalLeg;
  if(onPlaza&&!canStand(nx,nz)){
   let ok=false;
   for(const turn of [.6,-.6,1.2,-1.2]){
    const tx=mx*Math.cos(turn)-mz*Math.sin(turn),tz=mx*Math.sin(turn)+mz*Math.cos(turn);
    const px=a.x+tx*a.v*dt,pz=a.z+tz*a.v*dt;
    if(canStand(px,pz)){nx=px;nz=pz;mx=tx;mz=tz;ok=true;break;}
   }
   if(!ok){nx=a.x+dx*a.v*dt;nz=a.z+dz*a.v*dt;}
  }
  a.x=nx;a.z=nz;
  a.yaw+=angleTo(a.yaw,Math.atan2(-mx,-mz))*Math.min(1,dt*5);
  a.mode='Walk';
 }
}

// --- Kimlik kontrolü: her yolcuya tutarlı, uydurma bir kimlik
const FIRST_M=['Ahmet','Mehmet','Mustafa','Hüseyin','Hasan','İbrahim','Osman','Yusuf','Kemal','Orhan','Cemil','Recep','Murat','Erdem','Selim','Tuncay','Necati','Halil','Burak','Emre'];
const FIRST_F=['Ayşe','Fatma','Emine','Hatice','Zeynep','Elif','Meryem','Sevim','Nermin','Gülten','Hülya','Seda','Merve','Esra','Derya','Nuran','Saadet','Filiz','Canan','Leyla'];
const LAST=['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Aydın','Öztürk','Arslan','Doğan','Kılıç','Aslan','Çetin','Kara','Koç','Kurt','Özdemir','Polat','Erdoğan','Güler','Taş','Aksoy','Bulut','Ekinci'];
const TOWNS=['Rize','Sivas','Kastamonu','Erzurum','Malatya','Ordu','Konya','İzmir','Trabzon','Kayseri','Bursa','Edirne','Sinop','Giresun','Tokat','Ankara','İstanbul','Mardin','Bolu','Çanakkale'];
const DEST=['Kadıköy','Üsküdar','Beşiktaş','Karaköy','Eminönü','Bostancı','Kartal','Harem'];
const FEMALE=new Set(['yolcu_01','yolcu_02','yolcu_03','yolcu_04','yolcu_05','yolcu_06',...Array.from({length:10},(_,i)=>'yolcu_'+(13+i))]);
const AGES={yolcu_01:[62,74],yolcu_02:[31,44],yolcu_03:[24,30],yolcu_04:[20,28],yolcu_05:[46,59],yolcu_06:[20,28],yolcu_07:[61,76],yolcu_08:[35,50],yolcu_09:[25,35],yolcu_10:[60,72],yolcu_11:[40,55],yolcu_12:[19,27],
 yolcu_13:[22,26],yolcu_14:[23,28],yolcu_15:[26,29],yolcu_16:[24,29],yolcu_17:[43,54],yolcu_18:[21,24],yolcu_19:[61,67],yolcu_20:[32,40],yolcu_21:[62,70],yolcu_22:[38,48],
 yolcu_23:[22,26],yolcu_24:[21,27],yolcu_25:[27,33],yolcu_26:[34,44],yolcu_27:[61,67],yolcu_28:[63,71],yolcu_29:[65,73],yolcu_30:[37,46],yolcu_31:[38,48],yolcu_32:[41,54]};
// Önce yolcunun durumu belirlenir, sonra kimlik kartındaki her satır o duruma uyar:
// bileti olan "biletim cebimde" der, olmayan gişeye gideceğini söyler, vapurdan inen nereden geldiğini anlatır.
const LINES={
 ticket:['Son vapura yetişmeye çalışıyorum, memur bey.','Biletim cebimde, buyurun.','İşten yeni çıktım, karşıya geçeceğim.','Annemi ziyarete gidiyorum, biletimi akşamdan aldım.','Vapur gecikti galiba? Biletim hazır.'],
 noTicket:['Bilet almadım daha, gişe kuyruğu uzundu.','Gişeye gidiyordum, bir sorun mu var?','Jetonum bitti, şimdi alacağım.'],
 arrived:['Şimdi vapurdan indim, eve gidiyorum.','Karşıdan geldim, akşam yemeğine geç kaldım bile.','Az önceki vapurla geldim, iskele çok kalabalıktı.'],
 local:['Sadece geçiyordum, fırına gidiyorum.','Biraz deniz havası alıyorum, vapura binmeyeceğim.','Arkadaşımı bekliyorum, o gelince eve döneceğiz.','Çay içip kalkacağım, evim yakında.']
};
export function identity(a,baseName){
 let h=Math.imul(a.i+1,2654435761)^Math.imul(a.serial??1,1597334677);const r=()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)/4294967296;};
 const pick=l=>l[Math.floor(r()*l.length)];
 const female=FEMALE.has(baseName),first=pick(female?FIRST_F:FIRST_M),last=pick(LAST);
 const [lo,hi]=AGES[baseName]??[25,60],age=lo+Math.floor(r()*(hi-lo+1)),from=pick(TOWNS),pier=pick(DEST);
 // Durum: vapura gidecek (biletli ya da biletsiz), vapurdan inmiş, ya da yolcu değil
 let state;
 if(a.kind==='fromFerry')state='arrived';
 else if(a.kind==='passer'||a.kind==='leaving')state='local';
 else if(a.kind==='linger')state=r()<.5?'local':(r()<.85?'ticket':'noTicket');
 else state=r()<.82?'ticket':'noTicket'; // toFerry, pier
 const trip=state==='arrived'?`Nereden: ${pier}, az önceki vapurla geldi.`:state==='local'?'Vapura binmeyecek, mahallede oturuyor.':`Nereye: ${pier}.`;
 const ticket=state==='ticket'?`23.45 seferi, ${pier}`:state==='noTicket'?'Yok, gişeden alacakmış':state==='arrived'?`Kullanılmış, ${pier} seferi`:'Yok, yolculuk yapmıyor';
 return {name:first+' '+last,age,from,trip,ticket,line:pick(LINES[state]),state};
}

/** Oyun açıldığında meydan boş olmasın: kimse bakmıyorken birkaç dakika ilerlet. */
export function warmCrowd(c,seconds=150){
 const blind={x:1e4,z:1e4,sees:()=>false};
 for(let t=0;t<seconds;t+=.05)stepCrowd(c,.05,blind);
}

// ------------------------------------------------------------------ çizim
const ALL_BASES=Array.from({length:32},(_,i)=>'yolcu_'+String(i+1).padStart(2,'0'));
// Telefonda bellek için 16 karakter (kadın ve erkek, genç ve yaşlı karışık); bilgisayarda 32'si birden.
const COARSE=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
const BASES=COARSE?ALL_BASES.filter((_,i)=>i%2===0):ALL_BASES;
// Vaka karakterleriyle karışmasın diye her kopyanın kıyafeti farklı renge boyanır.
// Doğrusal renk uzayında kumaş tonları: lacivert, bordo, haki, deve tüyü, antrasit, petrol, hardal, kahve
const TINTS=[[.16,.22,.42,.8],[.45,.12,.12,.75],[.30,.33,.17,.75],[.55,.38,.22,.7],[.25,.26,.28,.6],[.12,.32,.34,.75],[.6,.45,.12,.65],[.34,.22,.15,.75]]

function tinted(T,mat,[r,g,b,amount]){
 const m=mat.clone();
 m.onBeforeCompile=sh=>{
  sh.uniforms.tCol={value:new T.Vector3(r,g,b)};sh.uniforms.tAmt={value:amount};
  sh.fragmentShader='uniform vec3 tCol;uniform float tAmt;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  {vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.2126,.7152,.0722));
   float warm=(c.r-c.b)/max(c.r,.001);
   float skin=step(c.b,c.g)*step(c.g,c.r)*smoothstep(.30,.45,warm)*smoothstep(.04,.09,c.r);
   vec3 dyed=l*tCol*2.6;
   diffuseColor.rgb=mix(c,mix(dyed,c,skin),tAmt);}`);
 };
 m.customProgramCacheKey=()=>'dye'+r+g+b+amount;
 return m;
}

export function mountPlazaCrowd({T,scene,cpu,asset=globalThis.offlineAsset,groundY=0}){
 const coarse=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
 // Her model sahnede bir kez: aynı tipten ikinci kişi çıkmasın.
 const MAX=cpu?12:Math.min(BASES.length,coarse?16:32);
 let crowd=createCrowd(MAX);warmCrowd(crowd);
 const frustum=new T.Frustum(),pm=new T.Matrix4(),pt=new T.Vector3(),sph=new T.Sphere(new T.Vector3(),1.3);
 let cam=null;
 const view={x:0,z:0,sees(x,z){if(!cam)return false;pt.set(x,.9,z);if(!frustum.containsPoint(pt)){pt.y=1.7;if(!frustum.containsPoint(pt))return false;}return Math.hypot(x-this.x,z-this.z)<48;}};
 const visuals=[];let ready;
 const sprites=[];
 if(cpu){
  const ATLAS=['salon-yolcusu','guverte-yolcusu','kalabalik'];
  const imgs=ATLAS.map(id=>{const i=new Image();i.src=asset('people/'+id+'-atlas.webp');return i;});
  for(const a of crowd.agents){const g=new T.Object3D();g.visible=false;sprites.push({g,c:{stationary:false},atlas:imgs[a.i%3],pose:false,step:0});}
  ready=Promise.all(imgs.map(i=>i.decode().catch(()=>{})));
 }else{
  ready=Promise.all([import('game:vendor/GLTFLoader.js'),import('game:vendor/SkeletonUtils.js')]).then(async([{GLTFLoader},{clone}])=>{
   const loader=new GLTFLoader();
   const {mergeSkinned}=await import('game:scene-batches.mjs');
   const variants=(await Promise.all(BASES.map(name=>loader.loadAsync(asset('people2/'+name+'.glb')).then(f=>{mergeSkinned(f.scene);
     const b=new T.Box3().setFromObject(f.scene,true);
     return {name,b:{model:f.scene,clips:Object.fromEntries(f.animations.map(a=>[a.name,a])),bounds:b}};
    }).catch(()=>null)))).filter(Boolean);
   if(!variants.length)return false;
   const dyeCache=new Map();
   for(const a of crowd.agents){
    const v=variants[a.i%variants.length];
    const holder=new T.Group();holder.visible=false;scene.add(holder);
    const g=clone(v.b.model);
    const h=(v.b.bounds.max.y-v.b.bounds.min.y)*(.97+((a.i*37)%7)/100);
    g.scale.setScalar(h/(v.b.bounds.max.y-v.b.bounds.min.y));g.position.y=-v.b.bounds.min.y*g.scale.y;g.rotation.y=Math.PI/2;
    // Aynı karakterin ikinci ve üçüncü kopyası başka renk kıyafetle çıkar (cilt korunur).
    const copy=Math.floor(a.i/variants.length),tint=copy>0?TINTS[(copy*5+a.i)%TINTS.length]:null;
    g.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;o.castShadow=false;o.receiveShadow=false;
     if(tint&&/body|outfit|cloth/i.test(o.material.name)){const key=o.material.uuid+tint.join();o.material=dyeCache.get(key)??(dyeCache.set(key,tinted(T,o.material,tint)),dyeCache.get(key));}});
    holder.add(g);
    const mixer=new T.AnimationMixer(g);
    const act=Object.fromEntries(Object.entries(v.b.clips).map(([k,c])=>[k,mixer.clipAction(c)]));
    visuals[a.i]={holder,mixer,act,cur:null,acc:0};
   }
   return true;
  }).catch(e=>{console.warn('Meydan yolcuları yüklenemedi',e);return false;});
 }
 let frame=0;
 function update(dt,camera,running=true){
  cam=camera;camera.updateMatrixWorld();pm.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(pm);
  view.x=camera.position.x;view.z=camera.position.z;
  if(running)stepCrowd(crowd,dt,view);
  frame++;
  for(const a of crowd.agents){
   if(cpu){const s=sprites[a.i];s.g.visible=a.active;if(!a.active)continue;s.g.position.set(a.x,groundY,a.z);s.g.rotation.y=a.yaw;s.pose=a.mode!=='Walk';a.gait=(a.gait+a.v*dt/1.3)%1;s.step=Math.floor(a.gait*6);continue;}
   const v=visuals[a.i];if(!v)continue;
   sph.center.set(a.x,1,a.z);v.holder.visible=a.active&&Math.hypot(a.x-view.x,a.z-view.z)<55&&frustum.intersectsSphere(sph);if(!a.active){if(v.cur){v.cur.stop();v.cur=null;}continue;}
   v.holder.position.set(a.x,groundY,a.z);v.holder.rotation.y=a.yaw;
   const want=v.act[a.mode]??v.act.Idle;
   if(v.cur!==want){
    if(v.cur)v.cur.fadeOut(.25);
    want.reset().fadeIn(v.cur?.25:0).play();if(!v.cur)want.time=(a.i*.37)%want.getClip().duration;v.cur=want;
   }
   if(a.mode==='Walk')want.setEffectiveTimeScale(clamp(a.v/1.25,.35,1.25));
   const dist=Math.hypot(a.x-view.x,a.z-view.z),pace=dist<8?1:dist<18?2:dist<30?3:5;
   v.acc+=dt;if((frame+a.i)%pace===0){v.mixer.update(v.acc);v.acc=0;}
  }
 }
 return {sprites,ready,update,
  reset(){crowd=createCrowd(MAX);warmCrowd(crowd);for(const v of visuals)if(v){v.holder.visible=false;v.cur?.stop();v.cur=null;}},
  positions(){return crowd.agents.filter(a=>a.active).map(a=>[a.x,a.z]);},
  nearest(px,pz,dx,dz){let best=null,br=1e3;for(const a of crowd.agents){if(!a.active)continue;const ox=a.x-px,oz=a.z-pz,d=Math.hypot(ox,oz);if(d>1.9||d<.2)continue;const al=(ox*dx+oz*dz)/d;if(al<.4)continue;const r=d+.7*(1-al);if(r<br){br=r;best=a;}}return best&&{i:best.i,x:best.x,z:best.z};},
  hold(i,px,pz){const a=crowd.agents[i];if(a)a.talk=[px,pz];},
  release(i){const a=crowd.agents[i];if(a)a.talk=null;},
  identity(i){const a=crowd.agents[i];return identity(a,BASES[i%BASES.length]);},
  snapshot(){return crowd.agents.filter(a=>a.active).map(a=>[a.i,+a.x.toFixed(2),+a.z.toFixed(2),a.mode==='Walk',a.kind,a.mode]);}
 };
}
