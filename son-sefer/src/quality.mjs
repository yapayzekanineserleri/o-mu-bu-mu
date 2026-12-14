/**
 * Kademeli otomatik kalite.
 *
 * Beş seviye var (Düşük → Ultra). Oyun cihaza göre tahmini bir seviyeden başlar,
 * sonra gerçek kare sürelerine bakarak ayar yapar:
 *  - Anlık takılmalar (yükleme, sekme değiştirme, çöp toplama) hesaba katılmaz;
 *    yalnızca 2 saniyelik pencerelerin ortanca ve %90'lık kare süresine bakılır.
 *  - Üst üste iki kötü pencere → bir seviye aşağı.
 *  - 12 saniye boyunca rahat çalışırsa → bir seviye yukarı denenir. Kaldıramazsa
 *    hemen geri dönülür ve o seviye bu oturumda bir daha denenmez.
 *  - Oturduğu seviye ekran kartı adına göre hatırlanır; bir sonraki açılışta
 *    doğrudan oradan başlar, deneme yanılma tekrarlanmaz.
 * Oyuncu "Grafik" düğmesinden seviyeyi elle sabitleyebilir.
 */
export const LEVELS=[
 {name:'Düşük',     ratio:()=>.75,                                   ao:0, msaa:0},
 {name:'Orta',      ratio:()=>1,                                     ao:0, msaa:0},
 {name:'Yüksek',    ratio:d=>Math.min(d,1.25),                       ao:8, msaa:0},
 {name:'Çok yüksek',ratio:d=>Math.min(d,1.5),                        ao:12,msaa:4},
 {name:'Ultra',     ratio:d=>Math.min(Math.max(d,1)*1.25,2),         ao:16,msaa:4}
];
const STORE='sonsefer-kalite-v2';

/** Cihaz için başlangıç seviyesi ve çıkılabilecek en yüksek seviye. */
export function startLevel(gpu,{mobile}){
 const q=new URLSearchParams(location.search).get('kalite');
 const max=mobile?2:LEVELS.length-1;
 let manual=null;
 if(q==='hafif')manual=1;else if(q==='yuksek')manual=3;else if(q==='ultra')manual=4;else if(q==='dusuk')manual=0;
 const saved=read();
 if(manual==null&&saved.manual!=null)manual=Math.min(saved.manual,LEVELS.length-1);
 const learned=saved.byGpu?.[gpu.name],cap=saved.cap?.[gpu.name];
 let level;
 if(manual!=null)level=manual;
 else if(learned!=null)level=Math.min(learned,max);
 else if(gpu.software)level=0;
 else if(mobile)level=1;
 else if(gpu.strong)level=3;
 else level=2;
 return {level,manual:manual!=null,max:manual!=null?LEVELS.length-1:(cap!=null?Math.min(max,cap):max)};
}

function read(){try{return JSON.parse(localStorage.getItem(STORE))||{};}catch{return {};}}
function write(fn){try{const s=read();fn(s);localStorage.setItem(STORE,JSON.stringify(s));}catch{}}
export function rememberManual(level){write(s=>{if(level==null)delete s.manual;else s.manual=level;});}

/**
 * Kare süresi denetleyicisi. apply(level) seviyeyi sahneye uygular.
 * sample(raw, now, active) her karede çağrılır; active=false iken (menü, inceleme
 * ekranı, sekme arka planda) ölçüm yapılmaz.
 */
export function createController({gpuName,level,max,manual,apply}){
 const st={level,max,manual,frames:[],windowAt:0,bad:0,good:0,quietUntil:3,
  probing:null,failed:new Set(),heldSince:0,saved:false};
 apply(level);
 function set(l,now,why){
  if(l===st.level)return;
  st.level=l;apply(l);st.frames.length=0;st.bad=0;st.good=0;st.quietUntil=now+2.5;st.heldSince=now;st.saved=false;
  if(globalThis.__qualityLog)globalThis.__qualityLog.push({t:+now.toFixed(1),level:l,why});
 }
 return {
  get level(){return st.level},get manual(){return st.manual},get max(){return st.max},
  /** Yükleme bitti, ekran değişti vb. — birkaç saniye ölçme. */
  quiet(now,s=3){st.quietUntil=Math.max(st.quietUntil,now+s);st.frames.length=0;},
  setManual(l,now){
   if(l==null){st.manual=false;st.max=Math.min(st.max,st.max);rememberManual(null);st.failed.clear();st.quietUntil=now+2;return;}
   st.manual=true;rememberManual(l);set(l,now,'el');
  },
  sample(raw,now,active){
   if(st.manual||!active||document.hidden)return;
   if(now<st.quietUntil){st.windowAt=now;return;}
   if(raw>.25){return;}          // tek seferlik takılma: yükleme, sekme dönüşü
   st.frames.push(raw);
   if(now-st.windowAt<2)return;
   st.windowAt=now;
   const f=st.frames.sort((a,b)=>a-b);st.frames=[];
   if(f.length<20)return;
   const med=f[f.length>>1],p90=f[Math.floor(f.length*.9)];
   const bad=med>.0225||p90>.034;   // ~45 FPS altı ya da sık takılma
   const good=med<.0185&&p90<.025;  // 55+ FPS ve pürüzsüz
   if(bad){st.good=0;st.bad++;
    if(st.probing!=null){st.failed.add(st.level);const back=st.probing;write(s=>{(s.cap??={})[gpuName]=back;});st.probing=null;set(back,now,'deneme geri');return;}
    if(st.bad>=2&&st.level>0){st.failed.add(st.level);set(st.level-1,now,'yavaş');}
    return;}
   st.bad=0;
   if(good){st.good++;
    if(st.probing!=null&&st.good>=3)st.probing=null; // deneme başarılı
    if(st.good>=6&&st.level<st.max&&!st.failed.has(st.level+1)){st.probing=st.level;set(st.level+1,now,'deneme');return;}
   } else st.good=0;
   if(!st.saved&&st.probing==null&&now-st.heldSince>20){st.saved=true;write(s=>{(s.byGpu??={})[gpuName]=st.level;});}
  }
 };
}
