#!/usr/bin/env python3
"""Render local question registry and linked photo credits from reviewed metadata."""
from __future__ import annotations
from pathlib import Path
import html, json, sys
from urllib.parse import urlparse

ASSET_MANIFEST = Path('images/secimler/kaynaklar.json')
data = json.loads(ASSET_MANIFEST.read_text(encoding='utf8'))
photos, scopes = data['photos'], data['choices']
for path, info in photos.items():
    assert Path(path).is_file() and path.startswith('images/secimler/') and path.endswith('.webp'), path
    assert info.get('label'), info
    origin = info.get('origin', 'photo')
    assert origin in ('photo', 'generated'), info
    if origin == 'generated':
        assert 'source' not in info and 'licenseUrl' not in info, info
    else:
        for k in ['source', 'licenseUrl']:
            assert urlparse(info[k]).scheme == 'https', info[k]
        for k in ['author', 'license', 'file']:
            assert info[k], info
assert len({tuple(r['key']) for r in scopes}) == len(scopes), 'duplicate choice key'
for r in scopes:
    assert r['path'] in photos, r
registry = '\n'.join('  ['+json.dumps(r['key'], ensure_ascii=False)+', '+json.dumps(r['path'],ensure_ascii=False)+'],' for r in scopes)
Path('data-secim-gorselleri.js').write_text('''/* tools/compile-question-art.py ile kaynakları kayıtlı ve doğrulanmış seçimlerden üretilir. */
const QUESTION_PHOTOS = new Map([
'''+registry+'''
].map(([key, path]) => [JSON.stringify(key), path]));
function questionPhoto(...key) {
  return QUESTION_PHOTOS.get(JSON.stringify(key));
}
function appendQuestionChoice(button, choice, photo) {
  if (!photo) { button.append(el("span", null, choice.e), choice.x); return; }
  button.classList.add("with-choice-photo");
  const thumb = el("span", "choice-thumb"), img = el("img");
  thumb.setAttribute("aria-hidden", "true");
  const icon = el("span", "photo-alt-icon", choice.e);
  img.alt = ""; img.width = 96; img.height = 72; img.decoding = "async";
  img.addEventListener("error", () => { img.remove(); thumb.classList.add("photo-unavailable"); }, { once: true });
  img.src = photo;
  thumb.append(img, icon);
  button.append(thumb, choice.x);
}
function showQuestionResultPhoto(photo) {
  const old = document.querySelector(".question-result-photo");
  if (old) old.remove();
  if (!photo) return;
  const img = el("img", "question-result-photo");
  img.alt = ""; img.width = 768; img.height = 576; img.decoding = "async";
  img.addEventListener("error", () => img.remove(), { once: true });
  img.src = photo;
  $("rDesc").after(img);
}
''',encoding='utf8')
esc = lambda s: html.escape(s,quote=True)
cards = []
for path, row in photos.items():
    if row.get('origin') == 'generated':
        cards.append(f'''<li><img src="{esc(path)}" alt="" width="128" height="96" loading="lazy"><div><h2>{esc(row['label'])}</h2><p>Üretilmiş görsel, gerçek fotoğraf değil.</p></div></li>''')
        continue
    cards.append(f'''<li><img src="{esc(path)}" alt="" width="128" height="96" loading="lazy"><div><h2>{esc(row['label'])}</h2><p>{esc(row['author'])}<br><a href="{esc(row['source'])}">{esc(row['file'])}</a><br><a href="{esc(row['licenseUrl'])}">{esc(row['license'])}</a> · 4:3 kadraj, boyutlandırma ve WebP dönüşümü.</p></div></li>''')
Path('gorsel-kaynaklari.html').write_text('''<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>Görsel kaynakları · O mu, bu mu?</title>
<style>
:root{background:#f8f7f2;color:#202820;font-family:system-ui,sans-serif;line-height:1.56}main{max-width:58rem;margin:auto;padding:clamp(1.3rem,4vw,3rem)}h1{font-size:clamp(2rem,5vw,3.5rem);letter-spacing:-.045em;line-height:1.07}a{color:#29533a;text-underline-offset:.15em}ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,23rem),1fr));gap:.7rem}li{min-width:0;background:white;border:1px solid #ddded5;border-radius:14px;padding:.7rem;display:flex;align-items:start;gap:.8rem}img{width:clamp(4rem,14vw,8rem);height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:8px}h2{font-size:1.02rem;margin:0}p{font-size:.92rem}li p{margin:.2rem 0 0;overflow-wrap:anywhere}
</style>
</head>
<body><main><a href="./#hizli-baslik">‹ Ana sayfa</a><h1>Görsel kaynakları ve lisanslar</h1><p>Soru ve şıklardaki fotoğrafların kaynakları ve üretilmiş görseller aşağıda belirtilir. Her fotoğrafa kendi belirtilen lisansı uygulanır.</p>
<ul>
'''+ '\n'.join(cards) +'''
</ul></main></body>
</html>
''',encoding='utf8')
