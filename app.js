(function () {
  const data = window.PORTFOLIO_DATA;
  const INITIAL_VISIBLE = 8;
  let showAllArticles = false;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderArticles() {
    const articlesEl = document.getElementById("articles-list");
    const toggleBtn = document.getElementById("toggle-articles-btn");
    const items = showAllArticles
      ? data.articles
      : data.articles.slice(0, INITIAL_VISIBLE);

    articlesEl.innerHTML = items
      .map(
        (a) => `
        <article class="article-item">
          <a href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer" class="item-anchor" id="${escapeHtml(a.id)}">
            <div class="article-title-row">
              <h3 class="item-title">
                ${a.plus ? '<span class="plus-mark" title="Materiał TVN24+">+</span>' : ""}${escapeHtml(a.title)}
              </h3>
              <span class="arrow-mark" aria-hidden="true">↗</span>
            </div>
            <span class="item-meta">${escapeHtml(a.section)}${a.plus ? " · TVN24+" : ""}</span>
          </a>
        </article>
      `
      )
      .join("");

    if (data.articles.length > INITIAL_VISIBLE) {
      toggleBtn.style.display = "inline-flex";
      toggleBtn.textContent = showAllArticles
        ? "Zwiń listę"
        : `Pokaż wszystkie artykuły (${data.articles.length})`;
    } else {
      toggleBtn.style.display = "none";
    }
  }

  function renderVideos() {
    const videosEl = document.getElementById("videos-list");
    videosEl.innerHTML = data.videos
      .map(
        (v) => `
        <article class="video-item">
          <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="item-anchor video-inner" id="${escapeHtml(v.id)}">
            <span class="play-icon" aria-hidden="true">▶</span>
            <div>
              <p class="video-meta">${escapeHtml(v.program)} · ${escapeHtml(v.date)}</p>
              <h3 class="item-title video-title">${escapeHtml(v.title)}</h3>
              <p class="item-desc">${escapeHtml(v.description)}</p>
            </div>
          </a>
        </article>
      `
      )
      .join("");
  }

  document.getElementById("toggle-articles-btn").addEventListener("click", () => {
    showAllArticles = !showAllArticles;
    renderArticles();
  });

  renderArticles();
  renderVideos();
})();
