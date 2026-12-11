const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const code = read("app3.js"), state = new Map();
const ctx = vm.createContext({
  TESTLER: [], pendingTest: state, console, lsGet: (key, fallback) => state.get(key) ?? fallback,
  splitOpts: s => s.split(/,(?! )/).map(t => { const i = t.indexOf(" "); return { e: t.slice(0,i), x: t.slice(i+1) }; }),
  questionPhoto: (...key) => assets.get(JSON.stringify(key))
});
const assets = new Map(JSON.parse(read("images/secimler/kaynaklar.json")).choices.map(row => [JSON.stringify(row.key), row.path]));
const get = expression => vm.runInContext(expression,ctx);
get(read("data-hizli.js") + "\n" + read("data-turnuva.js") + "\n" + code.split("/* ---------- Sonuç testi ---------- */")[0]);
const json = expression => JSON.parse(JSON.stringify(get(expression)));
assert.equal(get("ORIGINAL_BRACKETS.length"), 28);
assert.equal(get("QUICK_BRACKET_CATALOG.size"), 24);
assert.equal(get("BRACKETS.length"), 46);
assert.equal(get("new Set(BRACKETS.map(b => b.id)).size"),46);
assert.equal(get("new Set(BRACKETS.map(b => BRACKET_LABEL_KEY(b.name))).size"),46);
assert.deepEqual(json("BRACKET_CLASSICS.map(b=>b.id).sort()"),["icecek","sokak","tatli","yemek"]);
assert.equal(get("BRACKETS.filter(b=>b.quickId).length"),24);
assert.equal(get("BRACKETS.find(b=>b.id==='kupa-ana-yemekler-v1').list.length"),16);
assert.equal(get("BRACKETS.find(b=>b.id==='cicek').list.length"),32);
assert.equal(get("BRACKETS.find(b=>b.id==='lezzet-kupasi').list.length"),64);
assert.equal(get("BRACKETS.find(b=>b.id==='kupa-sokak-v1').list.filter(o=>bracketLabelIdentity('qsokak',o.x)==='nohut pilav').length"),1);
const street = json("BRACKETS.find(b=>b.id==='kupa-sokak-v1').list.map(o=>o.x)");
assert.equal(street.length,18);
assert(street.includes("Döner")&&street.includes("Çiğ köfte"));
assert(!street.includes("Döner Dürüm")&&!street.includes("Çiğ Köfte Dürüm"));
const classicStreet=json("BRACKET_CLASSICS.find(b=>b.id==='sokak').list.map(o=>o.x)");
assert(classicStreet.includes("Döner Dürüm")&&classicStreet.includes("Çiğ Köfte Dürüm"));
assert(get(`bracketPhoto(BRACKETS.find(b=>b.id==="kupa-sokak-v1"),"Döner").endsWith("/qsokak/doner.webp")`));
assert(get(`BRACKETS.find(b=>b.id==="kupa-ana-yemekler-v1").list.every(o=>bracketPhoto(BRACKETS.find(b=>b.id==="kupa-ana-yemekler-v1"),o.x)?.includes("/qyemek/"))`));
assert(get(`BRACKETS.find(b=>b.id==="sehir").list.every(o=>bracketPhoto(BRACKETS.find(b=>b.id==="sehir"),o.x)?.includes("/qtrsehir/"))`));
assert(get(`BRACKETS.every(b=>b.list.every(o=>!bracketPhoto(b,o.x)||!bracketPhoto(b,o.x).includes("undefined")))`));
const oldCatalog = get("bracketCatalog(ORIGINAL_BRACKETS.find(b=>b.id==='yemek'))");
state.set("omubumu-tr-session-v1:yemek",{catalog:oldCatalog,seed:Array.from({length:16},(_,i)=>i),order:Array.from({length:16},(_,i)=>i),picks:[0,1],waiting:0});
assert.equal(get("readBracketDraft(BRACKET_CLASSICS.find(b=>b.id==='yemek')).picks.length"),2);
assert.equal(get("readBracketDraft(BRACKETS.find(b=>b.id==='kupa-ana-yemekler-v1'))"),null);
assert(get(`BRACKETS.every(b=>{
  const seed=Array.from({length:bracketSize(b.list.length)},(_,i)=>i);
  const br=seedBracket(b,seed,seed);
  for(let i=1;i<seed.length;i++) {
    const end=advanceBracket(br,i%2);
    if(end!==(i===seed.length-1)) return false;
  }
  return br.next.length===1 && br.log.length===seed.length-1 && br.log.at(-1).size===2;
})`));
console.log("46 public cups, 24 Quick categories without duplicate cards, licensed image aliases, 4 original rosters and legacy drafts verified.");
