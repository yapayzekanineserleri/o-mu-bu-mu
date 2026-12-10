"""Offline Playwright smoke: serve repo files by routing; no production or tracking traffic."""
import argparse
import json
import os
from pathlib import Path
from urllib.parse import unquote, urlparse
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--chromium", default=os.environ.get("CHROMIUM_BIN"))
parser.add_argument("--shots", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parent.parent
if args.shots:
    args.shots.mkdir(parents=True, exist_ok=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium, args=["--no-sandbox", "--no-zygote", "--disable-gpu"])
    for width in [360, 390, 1440]:
        page = browser.new_page(viewport={"width": width, "height": 844}, has_touch=width < 500)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))

        def route(req):
            u = urlparse(req.request.url)
            if u.hostname != "yze.local":
                return req.abort()
            f = (root / unquote(u.path).lstrip("/")).resolve()
            if f.is_dir():
                f /= "index.html"
            if f.is_relative_to(root) and f.is_file():
                return req.fulfill(path=str(f))
            return req.fulfill(status=404, body="absent")

        def screenshot(path):
            page.evaluate("""async () => {
              const image = document.querySelector('#qStory img');
              if (image) await image.decode();
            }""")
            page.screenshot(path=path, animations="disabled")

        def press(selector):
            if width < 500:
                return page.locator(selector).tap()
            return page.locator(selector).click()

        page.route("**/*", route)
        page.goto("http://yze.local/", wait_until="domcontentloaded")
        archive = {"dedektif": {"version": 1, "paths": ["aaaa", "bbbb"]}, "orman": {"version": 2, "paths": ["aaaa"]}}
        archive_raw = json.dumps(archive, ensure_ascii=False)
        page.evaluate("""raw => {
          localStorage.setItem('omubumu-st-tree-v1', raw);
          localStorage.setItem('omubumu-st', raw);
          renderHomeExtra();
        }""", archive_raw)
        card = page.locator("#stories button", has_text="Kayıp Tablo")
        press("#diger-oyunlar summary")
        assert "5–6 bölüm" in card.inner_text()
        assert "Önceki sürüm: 2/16 son" in card.inner_text()
        assert "0 / 36 son" in card.inner_text()
        card.tap() if width < 500 else card.click()
        assert page.locator("#qCount").inner_text() == "Bölüm 1 / 5–6"
        press("#qOpts button:first-child")
        page.locator("#qStory .story-art:not([hidden]) img").wait_for()
        assert "dedektif-1-a.webp" in page.locator("#qStory img").get_attribute("src")
        if args.shots and width == 390:
            screenshot(args.shots / "kayip-tablo-390-sahne.png")
        press("#qBack")
        press("#qOpts button:nth-child(2)")
        page.locator("#qStory .story-art:not([hidden]) img").wait_for()
        assert "dedektif-1-b.webp" in page.locator("#qStory img").get_attribute("src")

        # Run every path through actual DOM click handlers, not just the graph model.
        assert page.evaluate("""() => {
          const fail = message => { throw new Error(message); }
          const story = STORIES.find(s => s.id === 'dedektif');
          const tree = PLAYABLE_STORY_TREES.get(story.id);
          for (const path of Object.keys(tree.endings)) {
            const ending = tree.endings[path];
            playStory(story);
            for (let pos = 0; pos < path.length; pos++) {
              const node = tree.nodes[path.slice(0, pos)];
              const choice = 'ab'.indexOf(path[pos]);
              if (!$('qCount').textContent.startsWith('Bölüm ' + (pos + 1) + ' / ')) fail('chapter ' + path);
              if ($('qStory').dataset.route !== path.slice(0, pos)) fail('wrong prefix ' + path);
              const options = [...$('qOpts').querySelectorAll('button')];
              if (options.length !== 2 || !$('qStory').textContent.includes(node.text)) fail('wrong node ' + path);
              for (let i = 0; i < options.length; i++) {
                if (!options[i].textContent.endsWith(node.opts[i].label)) fail('wrong option ' + path);
              }
              const option = options[choice];
              option.click();
              option.click(); // stale double click must not advance a decision
              if (pos < path.length - 1) {
                if ($('qCount').textContent === 'Son sahne' || !$('qStory').textContent.includes(node.opts[choice].out)) fail('early ending ' + path);
                $('qNext').click();
              }
            }
            if (!$('qStory').textContent.includes(ending.scene) || $('qStory').dataset.ending !== path) fail('closing ' + path);
            if ($('qNext').textContent !== 'Bitiş ekranını aç ›') fail('closing CTA ' + path);
            $('qNext').click();
            if ($('result').hidden || $('rTitle').textContent !== ending.title || !$('rFacts').textContent.includes(ending.place)) fail('summary ' + path);
            if (!$('rFacts').textContent.includes(storyVerdictLabel(ending)) || $('rRows').children.length !== path.length) fail('result progression ' + path);
            if (!$('rFacts').textContent.includes('2 / 16 son')) fail('archive label ' + path);
          }
          return $('rFacts').textContent.includes('36 / 36');
        }""")
        assert page.evaluate("localStorage.getItem('omubumu-st-tree-v1')") == archive_raw
        assert page.evaluate("localStorage.getItem('omubumu-st')") == archive_raw
        # Exercise physically tapped late branch and undo a 6th choice.
        page.evaluate("playStory(STORIES.find(s => s.id === 'dedektif'))")
        for _ in range(4):
            press("#qOpts button:first-child")
            press("#qNext")
        page.locator("#qStory .story-art:not([hidden]) img").wait_for()
        assert "dedektif-son-aaaa.webp" in page.locator("#qStory img").get_attribute("src")
        press("#qOpts button:first-child")
        press("#qNext")
        assert page.locator("#qCount").inner_text() == "Bölüm 6 / 6"
        press("#qOpts button:first-child")
        assert page.locator("#qStory").get_attribute("data-ending") == "aaaaaa"
        press("#qBack")
        assert page.locator("#qCount").inner_text() == "Bölüm 6 / 6"
        press("#qOpts button:nth-child(2)")
        assert page.locator("#qStory").get_attribute("data-ending") == "aaaaab"
        press("#qNext")
        assert page.locator("#rTitle").text_content() == "Önce Hikâyesi"
        assert page.evaluate("document.documentElement.scrollWidth === window.innerWidth")
        # Verify failure closing photo only appears at its corresponding moment.
        page.evaluate("""() => {
          playStory(STORIES.find(s => s.id === 'dedektif'));
          for (let i=0; i<5; i++) {
            $('qOpts').querySelectorAll('button')[1].click();
            if (i<4) $('qNext').click();
          }
        }""")
        page.locator("#qStory .story-art:not([hidden]) img").wait_for()
        assert "dedektif-son-bbbb.webp" in page.locator("#qStory img").get_attribute("src")
        if args.shots and width == 390:
            screenshot(args.shots / "kayip-tablo-390-final.png")
        page.reload(wait_until="domcontentloaded")
        press("#diger-oyunlar summary")
        assert "36 / 36 son" in card.inner_text() and "2/16" in card.inner_text()
        page.evaluate("playStory(STORIES.find(s => s.id === 'orman'))")
        assert page.locator("#qCount").inner_text() == "Bölüm 1 / 4"
        assert not errors, errors
        print(f"{width}px: 36 browser routes, both result stages, prior saves/current progress, backtracking and four original images passed")
        page.close()
