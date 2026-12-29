// Ne izlesem? sayfasının telefon ve bilgisayar ekran görüntülerini alır (yalnızca önizleme dalında).
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  fs.mkdirSync('oneri/_ekran', { recursive: true });
  const b = await chromium.launch();
  const log = [];
  for (const [ad, vp] of [['telefon', { width: 390, height: 844 }], ['bilgisayar', { width: 1366, height: 900 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: ad === 'telefon' ? 2 : 1 });
    const p = await ctx.newPage(); const hata = [];
    p.on('pageerror', e => hata.push(e.message)); p.on('console', m => m.type() === 'error' && hata.push(m.text()));
    const git = async h => { await p.goto('http://localhost:8123/oneri/' + h); await p.waitForTimeout(2500); };
    const cek = async (n, tam) => p.screenshot({ path: `oneri/_ekran/${ad}-${n}.jpg`, type: 'jpeg', quality: 70, fullPage: !!tam });
    await git(''); await cek('1-ana', true);
    await git('#konular'); await cek('2-konular');
    await git('#konu/gerilim'); await cek('3-konu');
    await git('#konu/yerlidizi'); await cek('4-yerli-dizi');
    await git('#test'); await cek('5-soru');
    for (const i of [1, 0, 0, 1, 3, 2, 0, 1, 2, 1]) { await p.locator('.sik').nth(i).click(); await p.waitForTimeout(100); }
    await p.waitForTimeout(2500); await cek('6-sonuc', true);
    log.push(ad + ' sonuç: ' + (await p.locator('.oneri h3').allTextContents()).join(', '));
    await p.getByText('Başka öner').click(); await p.waitForTimeout(300);
    log.push(ad + ' başka: ' + (await p.locator('.oneri h3').allTextContents()).join(', '));
    await git('#konular'); await p.locator('.cip').first().click(); await p.waitForTimeout(800); await cek('7-ruh-filtresi', true);
    log.push(ad + ' ruh filtresi başlık: ' + (await p.locator('.ruh-sonuc h2').first().textContent()));
    await git('#konu/gerilim'); await p.locator('.kart-ac').first().click(); await p.waitForTimeout(1200); await cek('8-ayrinti');
    await p.keyboard.press('Escape');
    await git('#duello'); await p.waitForTimeout(800); await cek('9-duello', true);
    await git('#tahmin'); await p.waitForTimeout(1500); await cek('10-tahmin');
    await p.waitForTimeout(5600); await cek('11-tahmin-netlesiyor');
    await p.locator('.tahmin-sik .sik').first().click(); await p.waitForTimeout(1500); await cek('12-tahmin-cevap');
    await git('#sahne'); await cek('13-sahne');
    await p.locator('button.sahne').first().click(); await p.waitForTimeout(1500); await cek('14-sahne-sonuc', true);
    log.push(ad + ' sahne: ' + (await p.locator('.oneriler h3').allTextContents()).join(', '));
    await git('#gundem'); await cek('15-gundem');
    await p.goto('http://localhost:8123/'); await p.waitForTimeout(2500); await cek('0-site-ana');
    log.push(ad + ' site ana kapılar: ' + (await p.locator('.gate-panel:visible strong').allTextContents()).map(s => s.trim()).join(' | '));
    await p.locator('.gate-film').click(); await p.waitForTimeout(2000); log.push(ad + ' Ne izlesem kapısı: ' + p.url());
    log.push(ad + ' hatalar: ' + JSON.stringify(hata));
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync('oneri/_ekran/log.txt', log.join('\n') + '\n');
  console.log(log.join('\n'));
})();
