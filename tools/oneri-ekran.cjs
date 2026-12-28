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
    log.push(ad + ' hatalar: ' + JSON.stringify(hata));
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync('oneri/_ekran/log.txt', log.join('\n') + '\n');
  console.log(log.join('\n'));
})();
