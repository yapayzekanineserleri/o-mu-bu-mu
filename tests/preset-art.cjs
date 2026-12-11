/* Serve the checkout, then run PACK_TEST_URL=... node tests/preset-art.cjs.
   Optional: PACK_CHROMIUM, PACK_PLAYWRIGHT, PACK_SCREENSHOT. */
const assert = require("node:assert/strict");
const { chromium } = require(process.env.PACK_PLAYWRIGHT || "playwright");
const base = process.env.PACK_TEST_URL || "http://127.0.0.1:18784/";
const shot = process.env.PACK_SCREENSHOT;
const showHero = async page => {
  await page.locator("#quiz:not([hidden]) #qPackArt").waitFor();
  await page.waitForFunction(() => $("qPackArt")?.complete && $("qPackArt")?.naturalWidth === 900);
  const f = await page.locator("#qPackArt").boundingBox(), title = await page.locator("#qText").boundingBox();
  assert(f.height > 70 && f.width <= 390, "mobile image is fully within the question column");
  assert(title.width <= 390, "mobile question remains readable");
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
};
(async () => {
 const browser = await chromium.launch({ executablePath: process.env.PACK_CHROMIUM, args: ["--no-sandbox"] });
 try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.route("**/*", route => route.request().url().startsWith(base) || route.request().url().startsWith("data:") ? route.continue() : route.abort());
  await page.goto(base);
  await page.locator("#grpNew").click();
  await page.getByRole("button", {name: /Ailede Kim\?/}).click();
  await page.getByRole("button", {name: /Ben de cevaplayayım/}).click();
  await page.locator("#nameField").fill("Deneme");
  await page.getByRole("button", {name: /^Başla/}).click();
  await showHero(page);
  const first = await page.locator("#qPackArt").getAttribute("src");
  if (shot) await page.screenshot({path: shot});
  await page.locator("#qOpts .opt").first().click();
  await page.locator("#qNext").click();
  await showHero(page);
  assert.notEqual(await page.locator("#qPackArt").getAttribute("src"),first);
  await page.locator("#qBack").click();
  await showHero(page);
  assert.equal(await page.locator("#qPackArt").getAttribute("src"),first);
  assert(await page.locator("#qOpts .opt").first().evaluate(n => n.classList.contains("on")));
  for (let i = 0; i < 12; i++) {
   await page.locator("#qOpts .opt").first().click();
   await page.locator("#qNext").click();
  }
  const groupLine = await page.locator(".copyline").innerText();
  assert.match(groupLine,/Deneme 👉 F[A-Z0-9]{3}-/);
  await page.getByRole("button", {name: "Ana sayfa",exact:true}).click();
  await page.locator("#pairT").click();
  await page.getByRole("button", {name:/Sofra ve Lezzet/}).click();
  await showHero(page);
  await page.locator("#qExit").click();
  await page.locator("#pairU").click();
  await page.getByRole("button", {name:/Film, Dizi, Müzik/}).click();
  await showHero(page);
  await page.locator("#qExit").click();
  const audit = await page.evaluate(async () => {
   const scenes = new Set(), photos = new Set(), fingerprints = new Set(), missing = [];
   for (const p of PACKS) {
    const invitation = encCode("G",p,84,null,null,p.pool), answer = encCode("F",p,84,Array(12).fill(0),null,p.pool);
    if (decCode(invitation)?.pack !== p || decCode(answer)?.a.length !== 12) throw Error("Broken preset code: "+p.id);
    for(const q of p.qs) {
     const scene = PACK_QUESTION_ART[p.id][q.artKey];
     const allPhotos = q.o.every(o => questionPhoto("pack",p.id,q.s,o.x));
     if (allPhotos) photos.add(p.id+"/"+q.s);
     else if (scene && !scenes.has(scene)) scenes.add(scene);
     else missing.push(p.id+"/"+q.s);
     fingerprints.add(p.id+"/"+q.artKey);
    }
   }
   if (PACK_QUESTION_ART.ailekim[presetArtKey(PACKS.at(-1).raw.trim().split("\n")[0], "➕ Düzenlenmiş şık")]) throw Error("Edited response had stale art");
   if (PACK_QUESTION_ART.genel[presetArtKey("Değiştirilmiş soru|🔴 1,🔵 2")]) throw Error("Edited question had stale art");
   const files = await Promise.all([...scenes].map(async slug => {
    const url="images/paketler/"+slug+".svg", response=await fetch(url);
    if (!response.ok) throw Error("Missing "+url);
    const text=await response.text();
    if (!(text.startsWith("<svg") && text.endsWith("</svg>\n"))) throw Error("Bad art "+url);
    return text;
   }));
   return { questions: PACKS.reduce((n,p)=>n+p.qs.length,0), scenes:scenes.size, photos:photos.size,missing,
      unique: new Set(files).size, fingerprints:fingerprints.size, bytes:files.reduce((a,f)=>a+f.length,0) };
  });
  assert.equal(audit.questions,226);
  assert.equal(audit.scenes,222);
  assert.equal(audit.photos,4);
  assert.equal(audit.fingerprints,226);
  assert.equal(audit.unique,222);
  assert.deepEqual(audit.missing,[]);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify(audit));
 } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
