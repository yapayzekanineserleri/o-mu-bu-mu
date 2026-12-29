// Telefon hızı denemesi: yavaşlatılmış ağ (4G, 500 KB/sn, 100 ms gecikme) ve 4 kat yavaş işlemciyle
// Ne izlesem? sayfasının açılışını ölçer, ne kadar veri indirildiğini sayar, ekran görüntüsü alır.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const dir = 'oneri/_ekran/hiz/'; fs.mkdirSync(dir, { recursive: true });
  const log = [], hata = [];
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await c.newPage();
  p.on('pageerror', e => hata.push(String(e))); p.on('console', m => { if (m.type() === 'error') hata.push(m.text()); });
  const cdp = await c.newCDPSession(p);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 100, downloadThroughput: 500 * 1024, uploadThroughput: 200 * 1024 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const boy = {}; let toplam = 0;
  cdp.on('Network.loadingFinished', e => { toplam += e.encodedDataLength; });
  p.on('response', async r => { const u = r.url(); if (/oneri\/.+\.json/.test(u)) { try { boy[u.split('/oneri/')[1].split('?')[0]] = Number(r.headers()['content-length'] || 0) || (await r.body()).length; } catch {} } });
  const adim = async (ad, f) => { try { await f(); } catch (e) { log.push(ad + ' HATA: ' + String(e).split('\n')[0]); } };
  const t0 = Date.now();
  await p.goto('http://localhost:8123/oneri/');
  await adim('açılış', async () => { await p.locator('.vitrin, .kart, h2').first().waitFor({ timeout: 60000 }); log.push('İlk içerik görünene kadar: ' + ((Date.now() - t0) / 1000).toFixed(1) + ' sn'); });
  await p.waitForLoadState('networkidle', { timeout: 90000 }).catch(() => {});
  log.push('Açılışta hepsi inene kadar (yerel sunucu sıkıştırmasız gönderir, gerçek site daha az indirir): ' + ((Date.now() - t0) / 1000).toFixed(1) + ' sn, indirilen ' + (toplam / 1048576).toFixed(2) + ' MB');
  log.push('Açılışta yüklenen veri dosyaları: ' + Object.keys(boy).join(', '));
  await p.screenshot({ path: dir + 'telefon-1-acilis.jpg', quality: 70 });
  await adim('gerilim', async () => { await p.goto('http://localhost:8123/oneri/#konu/gerilim'); await p.waitForTimeout(2500); await p.screenshot({ path: dir + 'telefon-2-gerilim.jpg', quality: 70 }); });
  await adim('ayrinti', async () => {
    await p.goto('http://localhost:8123/oneri/#konular'); await p.waitForTimeout(2500);
    const ara = p.locator('input[type=search]').first(); await ara.click(); await ara.fill('ezel'); await p.waitForTimeout(800);
    const t1 = Date.now(), once = toplam;
    await p.locator('.kart', { has: p.locator('h3', { hasText: /^Ezel$/ }) }).first().locator('.kart-ac').click();
    await p.locator('dialog[open]').waitFor({ timeout: 30000 });
    log.push('Ezel ayrıntısı açılma: ' + ((Date.now() - t1) / 1000).toFixed(1) + ' sn, ek indirilen ' + ((toplam - once) / 1024).toFixed(0) + ' KB');
    await p.waitForTimeout(800);
    log.push('Ezel ayrıntı metni: ' + (await p.locator('dialog[open]').textContent()).replace(/\s+/g, ' ').slice(0, 700));
    await p.screenshot({ path: dir + 'telefon-3-ezel-ayrinti.jpg', quality: 70, fullPage: false });
    await p.locator('dialog[open] .kapat').first().click().catch(() => {});
  });
  await adim('oyuncu araması', async () => {
    await p.goto('http://localhost:8123/oneri/#konular'); await p.waitForTimeout(2000);
    const ara = p.locator('input[type=search]').first(); const t2 = Date.now(), once = toplam; await ara.click(); await ara.fill('kıvanç tatlıtuğ');
    await p.waitForTimeout(6000);
    log.push('Oyuncu araması "kıvanç tatlıtuğ": ' + (await p.locator('.kart h3').allTextContents()).slice(0, 6).join(', ') + ' (ek indirilen ' + ((toplam - once) / 1024).toFixed(0) + ' KB)');
    await p.screenshot({ path: dir + 'telefon-4-oyuncu-aramasi.jpg', quality: 70 });
  });
  log.push('Veri dosyası boyutları (sıkıştırmasız): ' + JSON.stringify(boy));
  log.push('Hatalar: ' + JSON.stringify(hata));
  fs.writeFileSync(dir + 'log.txt', log.join('\n') + '\n'); console.log(log.join('\n'));
  await b.close();
})();
