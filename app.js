(function () {
  const data = window.PORTFOLIO_DATA;
  const INITIAL_ARCHIVE_COUNT = 10;

  let activeProgram = "Wszystkie";
  let activeTopic = "Wszystkie";
  let searchQuery = "";
  let showAllArchive = false;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderFeatured() {
    const container = document.getElementById("featured-layout");
    const lead = data.featuredLead;

    const leadHtml = `
      <a href="${esc(lead.url)}" target="_blank" rel="noopener noreferrer" class="lead-card" id="${esc(lead.id)}">
        <div class="lead-media">
          <img src="${esc(lead.thumb)}" alt="${esc(lead.thumbAlt)}" loading="eager" />
        </div>
        <div class="lead-body">
          <div class="meta-row">
            ${lead.plus ? '<span class="plus-pill">TVN24+</span>' : ""}
            <span>${esc(lead.category)}</span>
          </div>
          <h3 class="lead-title">${esc(lead.title)}</h3>
          <p class="lead-excerpt">${esc(lead.excerpt)}</p>
          <span class="card-cta">Czytaj cały tekst w tvn24.pl ↗</span>
        </div>
      </a>
    `;

    const sideHtml = `
      <div class="side-stack">
        ${data.featuredSide
          .map(
            (item) => `
          <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" class="side-card" id="${esc(item.id)}">
            <div class="side-thumb">
              <img src="${esc(item.thumb)}" alt="${esc(item.thumbAlt)}" loading="lazy" />
            </div>
            <div>
              <div class="meta-row">
                ${item.plus ? '<span class="plus-pill">TVN24+</span>' : ""}
                <span>${esc(item.category)}</span>
              </div>
              <h3 class="side-title">${esc(item.title)}</h3>
              <p class="side-excerpt">${esc(item.excerpt)}</p>
            </div>
          </a>
        `
          )
          .join("")}
      </div>
    `;

    container.innerHTML = leadHtml + sideHtml;
  }

  function renderVideos() {
    const grid = document.getElementById("video-showcase");
    const filtered = data.videos.filter(
      (v) => activeProgram === "Wszystkie" || v.program === activeProgram
    );

    grid.innerHTML = filtered
      .map((v, idx) => {
        const isFeatured = v.featured && activeProgram === "Wszystkie" && idx === 0;
        if (isFeatured) {
          return `
            <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="video-card is-featured" id="${esc(v.id)}">
              <div>
                <div class="video-top-meta">
                  <span class="program-chip">${esc(v.program)}</span>
                  <span class="video-date">${esc(v.date)} · ${esc(v.duration)}</span>
                </div>
                <h3 class="video-title">${esc(v.title)}</h3>
                <p class="video-desc">${esc(v.description)}</p>
                <div class="video-footer" style="margin-top:1.5rem">
                  <span>${esc(v.guests)}</span>
                  <span class="watch-link">Obejrzyj odcinek w ${esc(v.network)} ↗</span>
                </div>
              </div>
              <div class="video-panel-visual" aria-hidden="true">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.1em;text-transform:uppercase;color:#e8be74">TVN24 · NA ANTENIE</span>
                  <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--studio-muted)">${esc(v.duration)}</span>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem">
                  <div>
                    <div style="font-family:var(--font-serif);font-size:1.25rem;color:#fff">„W kuluarach”</div>
                    <div style="font-size:0.76rem;color:var(--studio-muted);margin-top:0.2rem">Pełne wydanie programu</div>
                  </div>
                  <span class="broadcast-play">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M4.5 3.1L13.2 8L4.5 12.9V3.1Z"></path>
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          `;
        }

        return `
          <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="video-card" id="${esc(v.id)}">
            <div>
              <div class="video-top-meta">
                <span class="program-chip">${esc(v.program)}</span>
                <span class="video-date">${esc(v.date)} · ${esc(v.duration)}</span>
              </div>
              <h3 class="video-title">${esc(v.title)}</h3>
              <p class="video-desc">${esc(v.description)}</p>
            </div>
            <div class="video-footer">
              <span>${esc(v.guests)}</span>
              <span class="watch-link">Obejrzyj w ${esc(v.network)} ↗</span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function renderArchive() {
    const list = document.getElementById("archive-list");
    const countEl = document.getElementById("archive-count");
    const toggleBtn = document.getElementById("toggle-archive-btn");
    const q = searchQuery.trim().toLowerCase();

    const filtered = data.articles.filter((a) => {
      const topicOk = activeTopic === "Wszystkie" || a.topic === activeTopic;
      const queryOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.topic.toLowerCase().includes(q);
      return topicOk && queryOk;
    });

    countEl.textContent = `Wyświetlono ${Math.min(
      showAllArchive || q ? filtered.length : INITIAL_ARCHIVE_COUNT,
      filtered.length
    )} z ${filtered.length} publikacji`;

    if (!filtered.length) {
      list.innerHTML = `<p style="padding:2rem 0;color:var(--ink-muted);font-size:0.9rem">Brak artykułów pasujących do wpisanej frazy.</p>`;
      toggleBtn.style.display = "none";
      return;
    }

    const visible = showAllArchive || q ? filtered : filtered.slice(0, INITIAL_ARCHIVE_COUNT);

    list.innerHTML = visible
      .map((a, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        return `
          <a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" class="archive-row" id="${esc(a.id)}">
            <span class="row-index">${num}</span>
            <div>
              <h3 class="row-title">${esc(a.title)}</h3>
              <div class="row-sub">
                <span>${esc(a.topic)}</span>
                ${a.plus ? '<span class="plus-pill">TVN24+</span>' : ""}
              </div>
            </div>
            <span class="row-arrow" aria-hidden="true">↗</span>
          </a>
        `;
      })
      .join("");

    if (!q && filtered.length > INITIAL_ARCHIVE_COUNT) {
      toggleBtn.style.display = "inline-flex";
      toggleBtn.textContent = showAllArchive
        ? "Zwiń archiwum"
        : `Pokaż wszystkie artykuły (${filtered.length})`;
    } else {
      toggleBtn.style.display = "none";
    }
  }

  // Video filter interactions
  document.getElementById("video-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-program]");
    if (!btn) return;
    activeProgram = btn.getAttribute("data-program");
    document
      .querySelectorAll("#video-filters button[data-program]")
      .forEach((b) => b.classList.toggle("is-active", b === btn));
    renderVideos();
  });

  // Archive topic filters
  document.getElementById("topic-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-topic]");
    if (!btn) return;
    activeTopic = btn.getAttribute("data-topic");
    showAllArchive = false;
    document
      .querySelectorAll("#topic-tabs button[data-topic]")
      .forEach((b) => b.classList.toggle("is-active", b === btn));
    renderArchive();
  });

  // Instant search
  document.getElementById("archive-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderArchive();
  });

  // Expand / collapse archive
  document.getElementById("toggle-archive-btn").addEventListener("click", () => {
    showAllArchive = !showAllArchive;
    renderArchive();
  });

  // Copy Press Bio button
  document.getElementById("copy-bio-btn").addEventListener("click", () => {
    const bio = document.getElementById("press-bio-text").innerText.trim();
    const toast = document.getElementById("copy-toast");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(bio);
    }
    toast.classList.add("is-visible");
    setTimeout(() => toast.classList.remove("is-visible"), 2600);
  });

  // Scroll-reveal observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Active section highlight in desktop navbar
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navAnchors
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY + 140;
      let currentId = "";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      }
      navAnchors.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );

  renderFeatured();
  renderVideos();
  renderArchive();
})();
