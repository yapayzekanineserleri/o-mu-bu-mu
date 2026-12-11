/* Local Chromium QA: every built-in result-test question, then a non-test. */
const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
(async () => {
  const origin = process.env.YZE_URL || "http://127.0.0.1:8817";
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ["--no-sandbox", "--no-proxy-server"] });
  try {
    const p = await b.newPage({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
    const errors = [], images = new Set(), failed = [];
    p.on("pageerror", e => errors.push(e.message));
    p.on("response", r => {
      if (!r.url().includes("/images/testler/")) return;
      if (r.ok()) images.add(r.url()); else failed.push(r.url());
    });
    await p.route("**/*", r => r.request().url().startsWith(origin + "/") ? r.continue() : r.abort());
    await p.goto(origin, {waitUntil:"domcontentloaded"});
    assert.equal(await p.locator("#tests > button").count(), 10);
    assert.equal(images.size, 0, "test artwork must not load on the landing page");
    const defs = await p.evaluate(() => TESTS.map(t => {
      const order=Object.keys(t.results), counts=Object.fromEntries(order.map(k=>[k,0]));
      t.qs.forEach(q => counts[q.o[0][1]]++);
      order.sort((a,b)=>counts[b]-counts[a]);
      return {id:t.id, qs:t.qs, expected:t.results[order[0]].t};
    }));
    assert.equal(await p.evaluate(() => {
      const t=TESTS[0], q=t.qs[0];
      return testQuestionVisual(t.id, {...q,q:q.q+" değişti"});
    }),undefined,"edited question must not inherit old artwork");
    let sceneCount = 0, optionCount = 0;
    for (let k=0;k<defs.length;k++) {
      const t = defs[k];
      await p.locator("#tests > button").nth(k).click();
      for(let j=0;j<t.qs.length;j++){
        const q = t.qs[j];
        await p.locator("#qCount").waitFor({state:"visible"});
        assert.equal(await p.locator("#qCount").textContent(), `${j+1} / ${t.qs.length}`);
        assert.equal(await p.locator("#qText").textContent(),q.q);
        const art = p.locator("#testQuestionArt img");
        await p.waitForFunction(() => { const i=document.querySelector("#testQuestionArt img");return i?.complete&&i.naturalWidth>0; });
        assert.equal(await art.getAttribute("alt"), "");
        assert.match(await art.getAttribute("src"),new RegExp(t.id+"-"+String(j+1).padStart(2,"0")));
        const options=p.locator("#qOpts > button");
        assert.equal(await options.count(), q.o.length);
        const labels = await options.allTextContents();
        q.o.forEach(([original], i) => assert(labels[i].includes(original.slice(original.indexOf(" ")+1)), "choices stay in order"));

        const mapped=p.locator("#qOpts .choice-thumb img");
        optionCount+=await mapped.count();
        if(await mapped.count()) await p.waitForFunction(()=>[...document.querySelectorAll("#qOpts .choice-thumb img")].every(i=>i.complete&&i.naturalWidth>0));
        assert.equal(await p.evaluate(() => Math.ceil(document.querySelector("#quiz").scrollWidth) > innerWidth), false);
        sceneCount++;
        await options.first().click();
        await p.locator("#qNext").click();
      }
      assert.match(await p.locator("#rTitle").textContent(),new RegExp(t.expected));
      assert.equal(await p.evaluate(id => JSON.parse(localStorage.getItem("omubumu-test"))[id],t.id),t.expected);
      await p.locator("#toHome").click();
    }
    // Going back changes the image atomically along with the question.
    await p.locator("#tests > button").first().click();
    await p.locator("#qOpts > button").nth(1).click();
    await p.locator("#qNext").click();
    await p.locator("#qBack").click();
    assert.match(await p.locator("#testQuestionArt img").getAttribute("src"),/osmanli-01/);
    assert.equal(await p.locator("#qOpts > button.on").count(),1);
    await p.locator("#qExit").click();
    await p.evaluate(() => playBracket(BRACKETS.find(b => b.id==="kupa-qspor-v1")));
    assert.equal(await p.locator("#testQuestionArt").count(),0);
    assert.equal(sceneCount,80);
    assert(optionCount >= 32, "selected fully illustrated answer sets");
    assert.equal(images.size, sceneCount + optionCount);
    assert.deepEqual(failed,[]);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({tests:defs.length,sceneCount,optionCount,imageResponses:images.size,viewport:"390x844",scoresAndBackNavigation:true,nonTestClean:true}));
  } finally { await b.close(); }
})().catch(e=>{console.error(e);process.exit(1);});
