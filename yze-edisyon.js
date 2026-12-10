/* The feature uses the same story objects and player as the complete index. */
(() => {
  const shelf = document.getElementById("editionStories");
  if (!shelf || typeof STORIES === "undefined") return;
  const picks = [
    { id: "orman", cover: "orman-kapak.webp", meta: "01 / Doğada", position: "60% 52%" },
    { id: "ada", cover: "ada-kapak.webp", meta: "02 / Kıyıda", position: "45% 54%" }
  ];
  for (const pick of picks) {
    const story = STORIES.find(s => s.id === pick.id);
    if (!story) continue;
    const card = el("button", "ed-story-card"), cover = el("span", "ed-story-cover"), img = el("img");
    card.type = "button";
    card.dataset.story = story.id;
    cover.setAttribute("aria-hidden", "true");
    img.src = "images/hikaye/" + pick.cover;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.style.objectPosition = pick.position;
    img.addEventListener("error", () => { cover.hidden = true; card.classList.add("ed-no-cover"); }, { once: true });
    cover.append(img);
    const info = el("span", "ed-story-info");
    const meta = el("span", "ed-story-meta", pick.meta);
    const title = el("strong", "ed-story-title", story.title);
    const intro = el("span", "ed-story-intro", story.intro);
    const action = el("span", "ed-story-action", "Hikâyeye başla");
    const arrow = el("span", "ed-story-arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    action.append(arrow);
    info.append(meta, title, intro, action);
    card.append(cover, info);
    card.addEventListener("click", () => playStory(story));
    shelf.append(card);
  }
  shelf.hidden = !shelf.childElementCount;
})();
