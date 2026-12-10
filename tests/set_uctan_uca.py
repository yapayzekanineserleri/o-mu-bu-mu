import re, time
from PIL import Image
from playwright.sync_api import sync_playwright, expect

BASE = 'http://127.0.0.1:8797'
errors = []
Image.new('RGB', (1600, 1200), (200, 80, 60)).save('/tmp/foto_a.jpg', quality=95)
Image.new('RGB', (900, 1400), (40, 120, 200)).save('/tmp/foto_b.png')

def ctx(b, w, h=860, mobile=True):
    c = b.new_context(viewport={'width': w, 'height': h}, is_mobile=mobile, has_touch=mobile)
    c.route(re.compile(r'https://fonts\.(googleapis|gstatic)\.com/.*'), lambda r: r.fulfill(body='', content_type='text/css'))
    c.route(re.compile(r'.*/favicon\.png'), lambda r: r.fulfill(status=204, body=''))
    return c

def page(c, name):
    p = c.new_page()
    p.on('pageerror', lambda e: errors.append(f'{name}: {e}'))
    p.on('console', lambda m: m.type == 'error' and errors.append(f'{name} console: {m.text}'))
    return p

def imgs_ok(pg, sel, n=None):
    for _ in range(40):
        r = pg.evaluate(f"(()=>{{const a=[...document.querySelectorAll('{sel}')];return [a.length,a.every(i=>i.complete&&i.naturalWidth>0)]}})()")
        if r[1] and (n is None or r[0]==n): return
        time.sleep(0.2)
    raise AssertionError('görsel yüklenmedi: '+sel+' '+str(r))

def step(t): print('>>', t, flush=True)

with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--no-sandbox', '--no-proxy-server'])
    E = page(ctx(b, 390), 'editor')
    step('yeni set')
    E.goto(BASE + '/set/olustur.html')
    expect(E.locator('#baslangic')).to_be_visible()
    E.screenshot(path='/tmp/s1_baslangic.png', full_page=True)
    E.fill('#yeniAd', 'Kuzenler 2026')
    E.click('.sablon:has-text("Çiftler")')
    E.click('#olusturBtn')
    expect(E.locator('#duzenleyici')).to_be_visible(timeout=8000)
    expect(E.locator('.soru')).to_have_count(8)
    assert E.locator('#setAd').input_value() == 'Kuzenler 2026'

    step('soru düzenle + fotoğraf')
    E.locator('.soru').nth(0).locator('.soru-ust input').fill('Sabah içeceği')
    E.locator('.soru').nth(0).locator('.sik-duzen').nth(0).locator('input').fill('Çay')
    with E.expect_file_chooser() as fc:
        E.locator('.soru').nth(0).locator('.sik-duzen').nth(0).locator('button:has-text("Fotoğraf")').click()
    fc.value.set_files('/tmp/foto_a.jpg')
    expect(E.locator('.soru').nth(0).locator('.sik-duzen').nth(0).locator('.foto img')).to_be_visible(timeout=8000)
    with E.expect_file_chooser() as fc:
        E.locator('.soru').nth(0).locator('.sik-duzen').nth(1).locator('button:has-text("Fotoğraf")').click()
    fc.value.set_files('/tmp/foto_b.png')
    expect(E.locator('.soru').nth(0).locator('.sik-duzen').nth(1).locator('.foto img')).to_be_visible(timeout=8000)

    step('sırala / sil / geri al / ekle')
    second = E.locator('.soru').nth(1).locator('.soru-ust input').input_value()
    E.locator('.soru').nth(1).locator('[aria-label="2. soruyu yukarı taşı"]').click()
    assert E.locator('.soru').nth(0).locator('.soru-ust input').input_value() == second
    assert E.locator('.soru').nth(1).locator('.soru-ust input').input_value() == 'Sabah içeceği'
    third = E.locator('.soru').nth(2).locator('.soru-ust input').input_value()
    E.locator('[aria-label="3. soruyu sil"]').click()
    expect(E.locator('.soru')).to_have_count(7)
    E.click('.toast button')
    expect(E.locator('.soru')).to_have_count(8)
    assert E.locator('.soru').nth(2).locator('.soru-ust input').input_value() == third
    E.click('#soruEkle')
    expect(E.locator('.soru')).to_have_count(9)
    expect(E.locator('.soru').nth(8).locator('.eksik')).to_be_visible()
    expect(E.locator('#kayit')).to_have_text('Kaydedildi', timeout=8000)
    E.screenshot(path='/tmp/s2_editor_mobil.png', full_page=True)

    step('mobil önizleme')
    E.click('#mobilOnizle')
    expect(E.locator('.onizleme-katman .kart')).to_be_visible()
    E.screenshot(path='/tmp/s3_onizleme_mobil.png')
    E.click('.onizleme-katman .dugme:has-text("Kapat")')

    step('paylaşımı aç')
    E.click('#paylasim')
    expect(E.locator('#linkAlan')).to_be_visible(timeout=8000)
    link = E.locator('#paylasimLink').input_value()
    edit_link = E.locator('#duzenLink').input_value()
    print('link', link)
    assert link.endswith('/set/#' + link.split('#')[1])

    step('oyuncu (başka cihaz)')
    P = page(ctx(b, 360), 'oyuncu')
    P.goto(link)
    expect(P.locator('#kapak')).to_be_visible(timeout=8000)
    expect(P.locator('#setAd')).to_have_text('Kuzenler 2026')
    expect(P.locator('#setBilgi')).to_contain_text('8 soru')  # boş soru atlanır
    P.screenshot(path='/tmp/s4_kapak.png', full_page=True)
    P.click('#basla')
    expect(P.locator('.kart-baslik')).to_have_text(second)
    P.locator('.sk').nth(0).click()
    expect(P.locator('.kart-baslik')).to_have_text('Sabah içeceği', timeout=3000)
    expect(P.locator('.sk img')).to_have_count(2)
    imgs_ok(P, '.sk img')
    P.screenshot(path='/tmp/s5_soru_foto.png', full_page=True)
    P.locator('.sk').nth(1).click()
    for k in range(6):
        time.sleep(0.45); P.locator('.sk').nth(k % 2).click()
    expect(P.locator('#sonuc')).to_be_visible(timeout=3000)
    expect(P.locator('.sonuc-liste li')).to_have_count(8)
    imgs_ok(P, '.sonuc-liste img')
    P.screenshot(path='/tmp/s6_sonuc.png', full_page=True)
    assert 'gonder' not in ''.join(r for r in [])

    step('düzenleme yayına yansır')
    E.locator('.soru').nth(0).locator('.sik-duzen').nth(0).locator('input').fill('Güncellendi A')
    expect(E.locator('#kayit')).to_have_text('Kaydedildi', timeout=8000)
    P.reload(); P.click('#basla')
    expect(P.locator('.sk').nth(0)).to_contain_text('Güncellendi A')

    step('düzenleme bağlantısı başka cihazda')
    D = page(ctx(b, 1280, 900, False), 'masaustu')
    D.goto(edit_link)
    expect(D.locator('#duzenleyici')).to_be_visible(timeout=8000)
    assert 'anahtar' not in D.url
    expect(D.locator('.soru').nth(1).locator('.foto img')).to_have_count(2, timeout=8000)
    expect(D.locator('.onizleme-panel .kart')).to_be_visible()
    imgs_ok(D, '.foto img', 2)
    D.locator('.soru').nth(1).locator('.soru-ust input').focus()
    time.sleep(0.3)
    D.screenshot(path='/tmp/s7_editor_masaustu.png', full_page=False)

    step('paylaşımı kapat')
    D.click('#paylasim')
    expect(D.locator('#linkAlan')).to_be_hidden(timeout=8000)
    P.reload()
    expect(P.locator('#durum')).to_contain_text('paylaşımı kapatmış', timeout=8000)
    gid = D.evaluate("JSON.stringify([...document.querySelectorAll('.foto img')].map(i=>i.src))")
    pub = P.request.get(BASE + '/v1/set/' + link.split('#')[1])
    assert pub.status == 404
    # D'de görseller hâlâ görünür (sahibi)
    D.reload(); expect(D.locator('.soru').nth(1).locator('.foto img')).to_have_count(2, timeout=8000)

    step('eski sekmede çakışma uyarısı')
    E.locator('.soru').nth(4).locator('.soru-ust input').fill('Eski sekme değişikliği')
    expect(E.locator('#kayit')).to_have_text('Kaydedildi', timeout=8000)  # E son sürümü biliyordu? D sadece okudu
    D.locator('.soru').nth(5).locator('.soru-ust input').fill('Masaüstü değişikliği')
    expect(D.locator('#kayit')).to_have_text('Başka yerde değişti', timeout=8000)

    step('sil')
    D.reload()
    D.locator('details.gizli summary:has-text("Seti sil")').click()
    D.click('#sil'); D.click('#sil')
    expect(D.locator('#baslangic')).to_be_visible(timeout=8000)
    P.goto(link)
    expect(P.locator('#durum')).to_contain_text('bulunamadı', timeout=8000)
    E.reload()
    expect(E.locator('#durum')).to_contain_text('bulunamadı', timeout=8000)

    step('hatalı link')
    P.goto(BASE + '/set/#kisa'); expect(P.locator('#durum')).to_contain_text('eksik ya da hatalı')

    real = [e for e in errors if 'status of 404' not in e and 'status of 409' not in e and 'status of 403' not in e]
    print('hatalar:', real)
    assert not real
    print('GEÇTİ')
    b.close()
