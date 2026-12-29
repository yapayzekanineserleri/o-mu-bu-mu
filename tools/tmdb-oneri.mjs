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

const AYRINTI_SAYI = 5000;
async function enrich(db) {
  const file=new URL("../oneri/ayrinti.json",import.meta.url);
  // Ayrıntı (oyuncu, süre, platform) sayfa açılırken yüklenir; dosya şişmesin diye çekirdek + en bilinen AYRINTI_SAYI ek yapım.
  const sira=Array.isArray(db.ekstraSira)?db.ekstraSira:null;
  const ek=db.ekstra.map(x=>sira&&Array.isArray(x)?Object.fromEntries(sira.map((s,i)=>[s,x[i]])):x).filter(x=>x&&x.id);
  ek.sort((a,b)=>(Number(b.n)||0)-(Number(a.n)||0));
  const keys=[...new Set([...Object.entries(db.cekirdek).map(([k,v])=>k[0]+v.id),...ek.slice(0,AYRINTI_SAYI).map(x=>x.t+x.id)])];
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
  cekirdek[t + ":" + oz] = { id: sec.id, p: sec.poster_path || "", y, v: Math.round((sec.vote_average || 0) * 10) / 10, n: sec.vote_count || 0 };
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
  ekstra.set(anahtar, { id: x.id, t, ad, oz: oz !== ad ? oz : "", y, p: x.poster_path, yerli, k: [...k], o: ozet(x.overview), v: Math.round((x.vote_average || 0) * 10) / 10, n: x.vote_count || 0 });
}
async function tara(tur, t, sayfa, ek = {}) {
  for (let p = 1; p <= sayfa; p++) {
    const d = await al("/discover/" + tur, { language: "tr-TR", sort_by: "vote_count.desc", include_adult: false, page: p, ...ek });
    if (!d || !d.results || !d.results.length) break;
    d.results.forEach(x => ekle(x, t));
    if (p >= d.total_pages) break;
  }
}
// Puan sınırı yok (kült filmler kalsın); yalnızca neredeyse hiç oylanmamış yapımlar dışarıda.
const HABER = "10763,10764,10767";                                          // haber, yarışma, talk show
const DILIM = [["", "1959-12-31"], ["1960-01-01", "1979-12-31"], ["1980-01-01", "1989-12-31"], ["1990-01-01", "1999-12-31"], ["2000-01-01", "2006-12-31"], ["2007-01-01", "2012-12-31"], ["2013-01-01", "2017-12-31"], ["2018-01-01", "2021-12-31"], ["2022-01-01", ""]];
const FILM_ALT = 120, DIZI_ALT = 40;
await tara("movie", "f", 125, { "vote_count.gte": FILM_ALT });             // önce en bilinenler (sıra bu)
await tara("tv", "d", 60, { without_genres: HABER, "vote_count.gte": DIZI_ALT });
for (const [a, b] of DILIM) await tara("movie", "f", 500, { "vote_count.gte": FILM_ALT, "primary_release_date.gte": a, "primary_release_date.lte": b });
for (const [a, b] of DILIM) await tara("tv", "d", 500, { without_genres: HABER, "vote_count.gte": DIZI_ALT, "first_air_date.gte": a, "first_air_date.lte": b });
await tara("movie", "f", 100, { with_original_language: "tr", "vote_count.gte": 8 });
await tara("tv", "d", 100, { with_original_language: "tr", without_genres: HABER, "vote_count.gte": 4 });
for (const dil of ["ko", "ja"]) await tara("tv", "d", 50, { with_original_language: dil, without_genres: HABER, "vote_count.gte": 20 });
await tara("movie", "f", 50, { with_genres: "99", "vote_count.gte": 40 });  // belgeseller

// TMDB'nin onaylı logosu (sayfanın altındaki künyede), bir kez indirilir
if (!fs.existsSync(new URL("../oneri/tmdb-logo.svg", import.meta.url))) {
  try {
    const s = await (await fetch("https://www.themoviedb.org/about/logos-attribution")).text();
    const hepsi = [...new Set(s.match(/[^"'\s()<>]*blue_short[^"'\s()<>]*\.svg/g) || [])];
    console.log("Logo adayları:", hepsi.slice(0, 5).join(" "), "sayfa uzunluğu", s.length);
    const m = hepsi.length ? [hepsi[0]] : null;
    if (m) {
      const u = new URL(m[0], "https://www.themoviedb.org/").href;
      if (!/^https:\/\/([a-z0-9-]+\.)*(themoviedb\.org|tmdb\.org)\//.test(u)) throw new Error("beklenmeyen adres");
      const svg = await (await fetch(u)).text();
      if (/^\s*(<\?xml[^>]*>\s*)?<svg[\s>]/.test(svg) && !/<script|on\w+=|href=["']?(https?|javascript)/i.test(svg)) fs.writeFileSync(new URL("../oneri/tmdb-logo.svg", import.meta.url), svg);
      else console.log("Logo dosyası beklenen biçimde değil, atlandı.");
    } else console.log("Logo adresi bulunamadı.");
  } catch (e) { console.log("Logo indirilemedi:", e.message); }
}

// Sayfa hızlı açılsın diye üç dosya: liste (kısa diziler), afişler ve özetler (son ikisi arkadan yüklenir).
// ekstra satırı: [id, t, ad, özgün ad, yıl, yerli 1/0, konular, puan, oy sayısı]
const liste = [...ekstra.values()];
const cikti = { guncel: new Date().toISOString().slice(0, 10), cekirdek, ekstraSira: ["id", "t", "ad", "oz", "y", "yerli", "k", "v", "n"],
  ekstra: liste.map(x => [x.id, x.t, x.ad, x.oz, x.y, x.yerli ? 1 : 0, x.k.join(" "), x.v, x.n]) };
const afisler = {}; for (const x of liste) afisler[x.t + x.id] = x.p.replace(/^\//, "").replace(/\.jpg$/, "");
fs.writeFileSync(new URL("../oneri/tmdb-afis.json", import.meta.url), JSON.stringify(afisler));
const ozetler = {}; for (const x of liste) if (x.o) ozetler[x.t + x.id] = x.o;
fs.writeFileSync(new URL("../oneri/tmdb.json", import.meta.url), JSON.stringify(cikti).replace(/[\u2028\u2029]/g, " "));
fs.writeFileSync(new URL("../oneri/tmdb-ozet.json", import.meta.url), JSON.stringify(ozetler));
const boy = f => (fs.statSync(new URL("../oneri/" + f, import.meta.url)).size / 1048576).toFixed(2) + " MB";
const film = liste.filter(x => x.t === "f").length;
fs.writeFileSync(new URL("../oneri/tmdb-rapor.txt", import.meta.url),
  `Güncelleme: ${cikti.guncel}\nÇekirdek eşleşen: ${Object.keys(cekirdek).length}/${ONERI.length}\nEk yapım: ${liste.length} (film ${film}, dizi ${liste.length - film}, yerli ${liste.filter(x => x.yerli).length})\nDosyalar: tmdb.json ${boy("tmdb.json")}, tmdb-afis.json ${boy("tmdb-afis.json")}, tmdb-ozet.json ${boy("tmdb-ozet.json")}\nİstek: ${istek}\n\n${rapor.join("\n")}\n`);
console.log("Ek yapım:", liste.length, "İstek:", istek);

await enrich(cikti);
