window.addEventListener("load", () => {
  if (document.querySelector(".download-card")) return;

  const target = [...document.querySelectorAll(".article-block > p")].find((paragraph) =>
    paragraph.textContent.startsWith("For those of y’all who are curious"),
  );
  if (!target) return;

  const style = document.createElement("style");
  style.textContent = `
    .download-card { margin: 0 0 2rem; padding: 1.5rem; border: 1px solid var(--border); border-left: 3px solid var(--primary); background: var(--card); }
    .download-card .download-eyebrow { margin: 0 0 .5rem; color: var(--primary); font-family: "JetBrains Mono", monospace; font-size: .52rem; letter-spacing: .16em; }
    .download-card .download-meta { margin: 0 0 1rem; color: var(--article-body); font-size: .9rem; line-height: 1.6; }
    .download-card a { display: inline-block; padding: .75rem 1.1rem; background: var(--primary); color: var(--primary-fg); font-family: "Chakra Petch", sans-serif; font-size: .7rem; font-weight: 700; letter-spacing: .1em; text-decoration: none; }
    .download-card a:hover, .download-card a:focus-visible { filter: brightness(1.12); outline: 2px solid var(--article-heading); outline-offset: 3px; }
  `;
  document.head.append(style);

  const card = document.createElement("aside");
  card.className = "download-card";
  card.innerHTML = `
    <p class="download-eyebrow">VIDEO ARCHIVE //</p>
    <p class="download-meta">MP4 · 146 MB · Opens a direct GitHub download</p>
    <a href="https://github.com/LaurenSeacrist/fawning-for-recognition/releases/download/video-v1/YT.Playback.mp4" target="_blank" rel="noopener noreferrer">DOWNLOAD REFERENCED VIDEO ↓</a>
  `;
  target.closest(".article-block").after(card);
});
