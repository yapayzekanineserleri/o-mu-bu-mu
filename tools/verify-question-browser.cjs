/* Serve the project root (e.g. python3 -m http.server 8214) before running. */
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.BASE_URL || 'http://localhost:8214';
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium', args: ['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server'] });
  const context = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1, hasTouch: true });
  await context.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//,r=>r.abort());
  const page = await context.newPage();
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#quick .cat'));
  assert.deepEqual(await page.evaluate(()=>QCATS.map(c=>[c.id,c.qs.length]).reduce((acc,[k,n])=>(acc[k]=n,acc),{})).then(Object.values),Array(24).fill(120));
  const coverage = await page.evaluate(()=>QCATS.filter(c=>c.qs.every(q=>q.photos)).map(c=>[c.id,c.qs.length]));
  assert.ok(coverage.some(([id,n])=>id==='qmeyve'&&n===120));
  assert.ok(coverage.some(([id,n])=>id==='qtatil'&&n===120));
  const total = await page.evaluate(()=>[ALL.length,ALL.filter(q=>q.photos).length]);
  assert.deepEqual(total,[432,432]);
  await page.locator('#quick').getByRole('button',{name:/Meyveler/}).click();
  await page.waitForFunction(()=>document.querySelectorAll('.half.photo-ready').length===2);
  const pair = await page.evaluate(()=>[G.deck[0].a.x,G.deck[0].b.x,...G.deck[0].photos]);
  assert.notEqual(pair[2],pair[3]);
  for (const path of pair.slice(2)) assert.equal(new URL(path,base).origin,new URL(base).origin);
  await page.screenshot({path:'/tmp/yze-quick-fruit-mobile.png'});
  await page.locator('#halfA').click();
  assert.ok(await page.evaluate(()=>Boolean(G.picks[0])));
  await page.locator('#exit').click();
  await page.locator('#quick').getByRole('button',{name:/Tatil Türleri/}).click();
  await page.waitForFunction(()=>document.querySelectorAll('.half.photo-ready').length===2);
  assert.ok(await page.evaluate(()=>G.deck[0].photos.every(path=>path.startsWith('images/secimler/qtatil/'))));
  await page.screenshot({path:'/tmp/yze-quick-vacation-mobile.png'});
  await page.locator('#exit').click();
  await page.locator('#pairT').click();
  const seed = await page.evaluate(() => {
    for(let n=0;n<10000;n++) if(pickPair(PACKS[0],n)[0].s==='En sevdiğin meyve') return n;
    throw Error('seed not found');
  });
  await page.evaluate(n=>{window.__origRandom=Math.random;Math.random=()=> (n+.1)/46656;},seed);
  await page.locator('#panel .packs').getByRole('button',{name:/Genel/}).click();
  await page.evaluate(()=>{Math.random=window.__origRandom;delete window.__origRandom;});
  await page.waitForFunction(()=>[...document.querySelectorAll('#qOpts .choice-thumb img')].filter(i=>i.complete&&i.naturalWidth).length===6);
  assert.equal(await page.locator('#qText').textContent(),'En sevdiğin meyve');
  await page.locator('#qOpts .opt').first().click();
  assert.equal(await page.evaluate(()=>P.a[0]),0);
  await page.locator('#qExit').click();
  if (coverage.some(([id])=>id==='qtrsehir')) {
    await page.locator('#brackets').getByRole('button',{name:/Türk Şehirleri/}).click();
    await page.waitForFunction(()=>[...document.querySelectorAll('#qOpts .series-art img')].filter(i=>i.complete&&i.naturalWidth&&!i.classList.contains('home-art-pending')).length===2);
    assert.equal(await page.locator('#qOpts .series-art').count(),2);
    await page.locator('#qOpts .series-art img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
    await page.screenshot({path:'/tmp/yze-bracket-city-mobile.png'});
    for(let i=0;i<15;i++){await page.locator('#qOpts .opt').first().click();await page.locator('#qNext').click();}
    await page.waitForFunction(()=>document.querySelector('.question-result-photo')?.naturalWidth>0);
    assert.ok(await page.locator('#rEyebrow').textContent().then(s=>s.includes('Şampiyon')));
    await page.goto(base,{waitUntil:'domcontentloaded'});
    await page.locator('#tests').getByRole('button',{name:/Hangi Türk şehrisin/}).click();
    for(let i=0;i<8;i++){await page.locator('#qOpts .opt').first().click();await page.locator('#qNext').click();}
    await page.waitForFunction(()=>document.querySelector('.question-result-photo')?.naturalWidth>0);
    assert.ok(await page.locator('#rEyebrow').textContent().then(s=>s.includes('Hangi Türk şehrisin')));
    await page.goto(base,{waitUntil:'domcontentloaded'});
  }
  await page.waitForFunction(()=>navigator.serviceWorker.getRegistration().then(Boolean),null,{timeout:12000});
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  await page.getByRole('link',{name:'Görsel kaynakları ve lisanslar'}).click();
  await page.waitForURL('**/gorsel-kaynaklari.html');
  assert.ok(await page.locator('main li').count()>=16);
  assert.ok(await page.getByRole('heading',{name:'Görsel kaynakları ve lisanslar'}).isVisible());
  await context.setOffline(true);
  await page.getByRole('link',{name:'‹ Ana sayfa'}).click();
  await page.waitForFunction(()=>Boolean(document.querySelector('#quick .cat')));
  assert.ok(await page.locator('#quick').isVisible());
  assert.equal(await page.locator('#home').isVisible(),true);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({coverage,total,firstPair:pair,offlineCreditsHome:true,errors}));
  await b.close();
})().catch(e=>{console.error(e); process.exit(1);});
