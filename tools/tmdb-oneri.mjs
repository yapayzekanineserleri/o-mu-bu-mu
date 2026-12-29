// Ne izlesem? · TMDB'den kapak, yıl ve ek yapımları çeker, oneri/tmdb.json dosyasına yazar.
// GitHub Actions'ta çalışır; anahtar depo sırrı TMDB_API_KEY'den gelir, hiçbir dosyaya yazılmaz.
// Yerel deneme: TMDB_API_KEY=... node tools/tmdb-oneri.mjs
import fs from "node:fs";
import vm from "node:vm";

const KEY = (process.env.TMDB_API_KEY || "").trim();
if (!KEY) { console.log("TMDB_API_KEY yok, atlanıyor."); process.exit(0); }
const BEARER = KEY.startsWith("eyJ");                 // v4 okuma jetonu mu, v3 anahtarı mı
const API = "https://api.themoviedb.org/3";
const bekle = ms => new Promise(r => setTimeout(r, ms));
let istek = 0;

async function al(yol, param = {}) {
  const u = new URL(API + yol);
  for (const [k, v] of Object.entries(param)) if (v !== undefined && v !== "") u.searchParams.set(k, String(v));
  if (!BEARER) u.searchParams.set("api_key", KEY);
  for (let deneme = 0; deneme < 4; deneme++) {
    istek++;
    await bekle(40);
    const r = await fetch(u, { headers: BEARER ? { Authorization: "Bearer " + KEY, accept: "application/json" } : { accept: "application/json" } });
    if (r.status === 429) { await bekle(2000 * (deneme + 1)); continue; }
    if (r.status === 401) throw new Error("TMDB anahtarı kabul edilmedi (401). Depo sırrını kontrol et.");
    if (!r.ok) { if (deneme === 3) throw new Error(yol + " " + r.status); await bekle(1000); continue; }
    return r.json();
  }
}

async function enrich(db) {
  const file=new URL("../oneri/ayrinti.json",import.meta.url);
  const keys=[...new Set([...Object.entries(db.cekirdek).map(([k,v])=>k[0]+v.id),...db.ekstra.map(x=>x.t+x.id)])];
  const old=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,"utf8")):{}, out={};
  const queue=keys.filter(k=>!old[k]||Date.now()-old[k].at>6.5*86400000);
  let failed=0;
  async function worker(){
    while(queue.length){
      const key=queue.shift(), tv=key[0]==="d";
      if(!/^[fd]\d+$/.test(key)) continue;
      try{
        const r=await al("/"+(tv?"tv":"movie")+"/"+key.slice(1),{language:"tr-TR",append_to_response:"credits,videos,watch/providers,keywords,"+(tv?"content_ratings":"release_dates")});
        const p=r["watch/providers"]?.results?.TR;
        const videos=(r.videos?.results||[]).filter(v=>v.site==="YouTube"&&v.type==="Trailer");
        const age=tv?r.content_ratings?.results?.find(v=>v.iso_3166_1==="TR")?.rating:r.release_dates?.results?.find(v=>v.iso_3166_1==="TR")?.release_dates.find(v=>v.certification)?.certification;
        out[key]={at:Date.now(),b:r.backdrop_path||"",min:tv?r.episode_run_time?.[0]||r.last_episode_to_air?.runtime:r.runtime,
          seasons:r.number_of_seasons,episodes:r.number_of_episodes,vote:r.vote_average,count:r.vote_count,genres:r.genres?.map(g=>g.id),
          cast:r.credits?.cast?.slice(0,5).map(a=>a.name),director:tv?r.created_by?.map(a=>a.name):r.credits?.crew?.filter(a=>a.job==="Director").map(a=>a.name),
          trailer:(videos.find(v=>v.official)||videos[0])?.key,age,kw:(r.keywords?.keywords||r.keywords?.results||[]).slice(0,24).map(x=>x.name),
          providers:p&&Object.fromEntries(["flatrate","free","ads","rent","buy"].map(t=>[t,p[t]?.map(e=>e.provider_name)]))};
      }catch(e){if(String(e).includes("401")) throw e;failed++;if(failed>100)throw Error("TMDB veri alımı kesildi")}
      await bekle(300);
    }
  }
  await Promise.all(Array.from({length:8},worker));
  const result=Object.fromEntries(keys.filter(k=>out[k]||old[k]).map(k=>[k,out[k]||old[k]]));
  if(Object.keys(result).length<keys.length*.9) throw Error("Eksik ayrıntı verisi");
  fs.writeFileSync(file,JSON.stringify(result));console.log("Ayrıntı",Object.keys(result).length,"Eksik",failed);
}
if(process.argv.includes("--enrich-only")){
 await enrich(JSON.parse(fs.readFileSync(new URL("../oneri/tmdb.json",import.meta.url),"utf8")));
 process.exit(0);
}
// ——— çekirdek liste
const kod = fs.readFileSync(new URL("../oneri/liste.js", import.meta.url), "utf8");
const ctx = {}; vm.createContext(ctx); vm.runInContext(kod + ";this.ONERI = ONERI;", ctx);
const ONERI = ctx.ONERI;

const yilOf = x => ((x.release_date || x.first_air_date || "").slice(0, 4));
const cekirdek = {}, rapor = [];
for (const r of ONERI) {
  const [ad, oz, t, , yil] = r;
  const tur = t === "f" ? "movie" : "tv";
  const yilP = t === "f" ? "primary_release_year" : "first_air_date_year";
  let sec = null;
  for (const [q, y] of [[oz, yil], [ad, yil], [oz, ""], [ad, ""]]) {
    const d = await al("/search/" + tur, { query: q, [yilP]: y, language: "tr-TR", include_adult: false });
    const l = (d && d.results) || [];
    sec = l.find(x => Math.abs(Number(yilOf(x)) - yil) <= 1) || (y ? l[0] : null);
    if (sec) break;
  }
  if (!sec) { rapor.push("BULUNAMADI: " + ad); continue; }
  const y = yilOf(sec);
  if (Math.abs(Number(y) - yil) > 1) rapor.push(`YIL FARKLI: ${ad} (liste ${yil}, TMDB ${y}, id ${sec.id})`);
  cekirdek[t + ":" + oz] = { id: sec.id, p: sec.poster_path || "", y };
}
console.log("Çekirdek:", Object.keys(cekirdek).length, "/", ONERI.length);

// ——— ek yapımlar
const FILM_T = { 28: ["aksiyon"], 12: ["aksiyon"], 16: ["animasyon"], 35: ["komedi"], 80: ["gerilim"], 10751: ["aile"], 14: ["fantastik"], 36: ["tarih"], 27: ["korku"], 10402: ["muzik"], 9648: ["polisiye"], 10749: ["romantik"], 878: ["bilimkurgu"], 53: ["gerilim"], 10752: ["savas"], 37: ["aksiyon"] };
const DIZI_T = { 10759: ["aksiyon"], 16: ["animasyon"], 35: ["komedi"], 80: ["gerilim"], 10751: ["aile"], 10762: ["aile"], 9648: ["polisiye"], 10765: ["bilimkurgu", "fantastik"], 10768: ["savas"], 37: ["aksiyon"] };
const SERT = new Set([27, 80, 53, 10752]);
const cekirdekId = new Set(Object.values(cekirdek).map(x => x.id));
const ekstra = new Map();
function ozet(s) {
  s = (s || "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  const m = s.match(/^.{20,170}?[.!?](\s|$)/);
  s = m ? m[0].trim() : s;
  return s.length > 180 ? s.slice(0, 177).replace(/\s\S*$/, "") + "…" : s;
}
function ekle(x, t) {
  if (!x || cekirdekId.has(x.id) || x.adult) return;
  const anahtar = t + x.id;
  if (ekstra.has(anahtar)) return;
  const ad = t === "f" ? x.title : x.name, oz = t === "f" ? x.original_title : x.original_name;
  if (!ad || !x.poster_path) return;
  const y = yilOf(x), dil = x.original_language, gid = x.genre_ids || [];
  const k = new Set(gid.flatMap(g => (t === "f" ? FILM_T : DIZI_T)[g] || []));
  if (k.has("aile") && gid.some(g => SERT.has(g))) k.delete("aile");
  const yerli = dil === "tr";
  if (yerli) k.add(t === "f" ? "yerlifilm" : "yerlidizi");
  if (y && Number(y) < 1990) { k.add("klasik"); if (yerli) k.add("yesilcam"); }
  if (dil === "ko" || dil === "ja") k.add("asya");
  ekstra.set(anahtar, { id: x.id, t, ad, oz: oz !== ad ? oz : "", y, p: x.poster_path, yerli, k: [...k], o: ozet(x.overview) });
}
async function tara(tur, t, sayfa, ek = {}) {
  for (let p = 1; p <= sayfa; p++) {
    const d = await al("/discover/" + tur, { language: "tr-TR", sort_by: "vote_count.desc", include_adult: false, page: p, ...ek });
    if (!d || !d.results || !d.results.length) break;
    d.results.forEach(x => ekle(x, t));
    if (p >= d.total_pages) break;
  }
}
await tara("movie", "f", 125);                                              // en çok oylanan ~2500 film
await tara("tv", "d", 60, { without_genres: "10763,10764,10767" });         // ~1200 dizi (haber, yarışma, talk show hariç)
await tara("movie", "f", 25, { with_original_language: "tr", "vote_count.gte": 15 });
await tara("tv", "d", 20, { with_original_language: "tr", without_genres: "10763,10764,10767", "vote_count.gte": 5 });
await tara("tv", "d", 10, { with_original_language: "ko", without_genres: "10763,10764,10767" });
await tara("movie", "f", 5, { with_genres: "99" });                         // belgeseller (konusuz, aramada çıkar)

const cikti = { guncel: new Date().toISOString().slice(0, 10), cekirdek, ekstra: [...ekstra.values()] };
fs.writeFileSync(new URL("../oneri/tmdb.json", import.meta.url), JSON.stringify(cikti));
fs.writeFileSync(new URL("../oneri/tmdb-rapor.txt", import.meta.url),
  `Güncelleme: ${cikti.guncel}\nÇekirdek eşleşen: ${Object.keys(cekirdek).length}/${ONERI.length}\nEk yapım: ${cikti.ekstra.length}\nİstek: ${istek}\n\n${rapor.join("\n")}\n`);
console.log("Ek yapım:", cikti.ekstra.length, "İstek:", istek);

await enrich(cikti);
