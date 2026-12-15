/* =============================================================
   SITE BEHAVIOR: you shouldn't need to edit this to add content.
   ============================================================= */
(function () {
  const SITE = window.SITE;
  const PAGES = { design: "design.html", film: "film.html", home: "index.html" };
  const projectUrl = (p) => p.href || "project.html?p=" + encodeURIComponent(p.id);

  const icon = {
    arrowRight: '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>',
    arrowLeft: '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12H4M11 5l-7 7 7 7"/></svg>',
    sort: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 2v12M1.5 11l3 3 3-3M11.5 14V2M8.5 5l3-3 3 3"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- build a section page (Design or Art + Film) ---------- */
  function sectionMarkup(key, preview) {
    const sec = SITE.sections[key];
    const other = key === "design" ? "film" : "design";
    // optical sizing: wide logos get a little shorter so every logo feels the same size
    const logos = SITE.logos.map((l) => {
      const h = Math.min(52, Math.round(74 * Math.pow(l.ratio, -0.45)));
      return `<span class="logo" role="img" aria-label="${esc(l.name)}" style="--h:${h}px;--r:${l.ratio};-webkit-mask-image:url('${esc(l.file)}');mask-image:url('${esc(l.file)}')"></span>`;
    }).join("");
    const leftIsCurrent = key === "design";

    return `
      <div class="cat${preview ? " is-preview" : ""}" data-section="${key}">
        <div class="topline"></div>
        <a class="home-link" href="${PAGES.home}" aria-label="Home">${icon.heart}</a>
        <a class="email" href="mailto:${SITE.email}">${esc(SITE.email)}</a>

        <div class="marquee" aria-label="Companies I've worked with">
          <div class="marquee-track">${logos}</div>
          <div class="marquee-track" aria-hidden="true">${logos}</div>
        </div>

        <main class="cat-main">
          <header class="cat-head">
            <h1>${esc(sec.title)}</h1>
            <p>${esc(sec.intro)}</p>
          </header>

          <div class="toolbar">
            <div class="tabs" role="tablist" aria-label="Filter projects">
              ${sec.tabs.map((t, i) => `<button class="tab" role="tab" data-tab="${t.id}" aria-selected="${i === 0}">${esc(t.label)}</button>`).join("")}
            </div>
            <div class="sort">
              <button class="sort-btn" aria-haspopup="true" aria-expanded="false">${icon.sort}<span>Sort: <span class="sort-current">Featured</span></span></button>
              <div class="sort-menu" role="menu">
                <button role="menuitemradio" data-sort="featured" aria-checked="true">Featured</button>
                <button role="menuitemradio" data-sort="newest" aria-checked="false">Newest first</button>
                <button role="menuitemradio" data-sort="oldest" aria-checked="false">Oldest first</button>
              </div>
            </div>
          </div>

          <div class="grid"></div>
        </main>

        <a class="side side--left${leftIsCurrent ? " is-current" : " has-pull"}" href="${PAGES.design}" data-go="design" ${leftIsCurrent ? 'aria-current="page"' : ""}>
          <span class="vlabel vlabel--left">Design</span>
        </a>
        <a class="side side--right${!leftIsCurrent ? " is-current" : " has-pull"}" href="${PAGES.film}" data-go="film" ${!leftIsCurrent ? 'aria-current="page"' : ""}>
          <span class="vlabel">Art + Film</span>
        </a>

        ${preview ? "" : `
        <nav class="mobile-nav" aria-label="Sections">
          <a href="${PAGES.design}" data-go="design" ${key === "design" ? 'aria-current="page"' : ""}>Design</a>
          <a href="${PAGES.film}" data-go="film" ${key === "film" ? 'aria-current="page"' : ""}>Art + Film</a>
        </nav>`}
      </div>`;
  }

  // card frames follow each cover's own shape, within limits so nothing gets extreme
  const MIN_R = 0.62, MAX_R = 1.9;
  const frameRatio = (p) => Math.min(MAX_R, Math.max(MIN_R, p.ratio || 0.8));

  function cardMarkup(p) {
    const r = p.ratio || 0.8, fr = frameRatio(p), fit = r !== fr ? " card-img--contain" : "";
    const play = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    const lock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
    const img = p.image
      ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async">`
        + (p.video ? `<span class="card-play" aria-hidden="true">${play}</span>` : "")
        + (p.locked ? `<span class="card-lock" aria-hidden="true">${lock}Password protected</span>` : "")
      : p.video ? `<span class="card-video" aria-hidden="true">${play}Video coming soon</span>`
      : p.locked ? `<span class="card-video card-locked" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Password protected</span>` : "";
    return `
      <a class="card" href="${esc(projectUrl(p))}" aria-label="${esc(p.title)}, ${esc(p.client)}${p.locked ? ", password protected" : ""}">
        <div class="card-img${fit}" style="aspect-ratio:${fr}">${img}</div>
        <div class="card-cap">
          <div><p class="card-title">${esc(p.title)}</p><p class="card-client">${esc(p.client)}</p></div>
          <span class="card-go">${icon.arrowRight}</span>
        </div>
      </a>`;
  }

  function sortProjects(list, mode) {
    const l = list.slice();
    if (mode === "newest") return l.sort((a, b) => b.year - a.year);
    if (mode === "oldest") return l.sort((a, b) => a.year - b.year);
    // featured: featured ones in their set order, then everything else newest first
    return l.sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (a.featured) return (a.order || 99) - (b.order || 99);
      return b.year - a.year;
    });
  }

  function renderGrid(root, key, tab, mode) {
    let list = SITE.projects.filter((p) => p.section === key);
    if (tab !== "all") list = list.filter((p) => p.tags.includes(tab));
    list = sortProjects(list, mode);
    const grid = root.querySelector(".grid");
    if (!list.length) { grid.innerHTML = '<p class="empty">Nothing here yet.</p>'; return; }
    // 3 columns on wide screens, 2 on medium, 1 on phones
    const n = window.matchMedia("(max-width: 820px)").matches ? 1 : window.matchMedia("(max-width: 1180px)").matches ? 2 : 3;
    grid.style.setProperty("--cols", n);
    // masonry: each card goes into the currently shortest column, so columns stay balanced
    const cols = Array.from({ length: n }, () => []);
    const heights = Array(n).fill(0);
    list.forEach((p) => {
      const c = heights.indexOf(Math.min(...heights));
      cols[c].push(cardMarkup(p));
      heights[c] += 1 / frameRatio(p) + 0.25;   // image height + caption, in column widths
    });
    grid.innerHTML = cols.map((c) => `<div class="col">${c.join("")}</div>`).join("");
  }

  function buildSection(container, key, preview) {
    container.innerHTML = sectionMarkup(key, preview);
    const root = container.querySelector(".cat");
    const state = { tab: "all", sort: "featured" };
    renderGrid(root, key, state.tab, state.sort);
    ["(max-width: 820px)", "(max-width: 1180px)"].forEach((q) =>
      window.matchMedia(q).addEventListener("change", () => renderGrid(root, key, state.tab, state.sort)));
    if (preview) return root;

    root.querySelectorAll(".tab").forEach((btn) =>
      btn.addEventListener("click", () => {
        root.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-selected", b === btn));
        state.tab = btn.dataset.tab;
        renderGrid(root, key, state.tab, state.sort);
      })
    );

    const sortBtn = root.querySelector(".sort-btn");
    const menu = root.querySelector(".sort-menu");
    const closeMenu = () => { menu.classList.remove("open"); sortBtn.setAttribute("aria-expanded", "false"); };
    sortBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle("open");
      sortBtn.setAttribute("aria-expanded", open);
    });
    menu.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => {
        menu.querySelectorAll("button").forEach((x) => x.setAttribute("aria-checked", x === b));
        state.sort = b.dataset.sort;
        root.querySelector(".sort-current").textContent = b.textContent;
        renderGrid(root, key, state.tab, state.sort);
        closeMenu();
      })
    );
    document.addEventListener("click", closeMenu);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

    // slide between Design and Art + Film
    root.querySelectorAll(".mobile-nav [data-go]").forEach((a) =>
      a.addEventListener("click", (e) => {
        const dest = a.dataset.go;
        if (dest === key) { e.preventDefault(); return; }
        e.preventDefault();
        const towardRight = dest === "film";
        try { sessionStorage.setItem("enterFrom", towardRight ? "right" : "left"); } catch (_) {}
        root.classList.add(towardRight ? "page-exit-left" : "page-exit-right");
        setTimeout(() => (location.href = a.getAttribute("href")), 380);
      })
    );

    initPull(root, key);

    try {
      const from = sessionStorage.getItem("enterFrom");
      if (from) { root.classList.add(from === "right" ? "page-enter-right" : "page-enter-left"); sessionStorage.removeItem("enterFrom"); }
    } catch (_) {}

    return root;
  }

  /* ---------- section pages: pull tab that previews the other section ---------- */
  function initPull(root, key) {
    const other = key === "design" ? "film" : "design";
    const edge = other === "film" ? "right" : "left";        // which window edge the other section lives on
    const panel = document.createElement("div");
    panel.className = `peek peek--${edge}`;
    panel.setAttribute("aria-hidden", "true");
    panel.innerHTML = '<div class="peek-inner"></div>';
    buildSection(panel.firstChild, other, true);

    const tab = document.createElement("a");
    tab.className = `pulltab pulltab--${edge} pull pull--${edge}`;
    tab.href = PAGES[other];
    tab.setAttribute("aria-label", other === "film" ? "Open Art + Film" : "Open Design");
    // label sits on the tab, above the arrow
    tab.innerHTML = `<span class="vlabel${edge === "left" ? " vlabel--left" : ""}">${other === "film" ? "Art + Film" : "Design"}</span>`
      + (edge === "right" ? icon.arrowLeft : icon.arrowRight);
    document.body.append(panel, tab);

    const label = root.querySelector(`.side--${edge}`);
    const parts = [label, tab, panel];
    const canHover = window.matchMedia("(hover: hover)").matches;
    let going = false;

    function setOpen(amount) {
      const px = Math.round(window.innerWidth * amount);
      panel.style.width = px + "px";
      tab.style[edge] = px + "px";
      document.body.classList.toggle("is-peeking", amount > 0);
    }
    const peek = () => { if (!going) setOpen(0.42); };
    const close = () => { if (!going) setOpen(0); };
    function go(e) {
      e.preventDefault();
      if (going) return;
      going = true;
      setOpen(1);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(() => (location.href = PAGES[other]), reduce ? 0 : 760);
    }
    parts.forEach((el) => {
      if (canHover) {
        el.addEventListener("mouseenter", peek);
        el.addEventListener("mouseleave", (e) => { if (!parts.some((p) => p.contains(e.relatedTarget))) close(); });
      }
      el.addEventListener("click", go);
    });
    tab.addEventListener("focus", peek);
    tab.addEventListener("blur", close);
    window.addEventListener("pageshow", () => { going = false; setOpen(0); });
    window.addEventListener("resize", () => { if (!going) setOpen(0); });
  }

  /* ---------- home page slide ---------- */
  function initHome() {
    const home = document.querySelector(".home");
    const blue = home.querySelector(".home-blue");
    const panels = { design: home.querySelector(".reveal--left"), film: home.querySelector(".reveal--right") };
    buildSection(panels.design.querySelector(".reveal-inner"), "design", true);
    buildSection(panels.film.querySelector(".reveal-inner"), "film", true);

    const canHover = window.matchMedia("(hover: hover)").matches;
    let going = false;

    function setOpen(side, amount) {
      // amount: 0 (closed) to 1 (fully open), as share of the window width
      const w = window.innerWidth;
      const gutter = parseFloat(getComputedStyle(blue).left) || 0;
      const px = Math.round(w * amount);
      panels.design.style.width = side === "design" ? px + "px" : "0px";
      panels.film.style.width = side === "film" ? px + "px" : "0px";
      const shift = side ? Math.max(0, px - gutter) : 0;
      blue.style.transform = side === "design" ? `translateX(${shift}px)` : side === "film" ? `translateX(${-shift}px)` : "";
    }
    const peek = (side) => { if (!going) setOpen(side, 0.5); };
    const close = () => { if (!going) setOpen(null, 0); };
    function go(side) {
      if (going) return;
      going = true;
      setOpen(side, 1);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(() => (location.href = PAGES[side]), reduce ? 0 : 760);
    }

    home.querySelectorAll("[data-side]").forEach((el) => {
      const side = el.dataset.side;
      if (canHover) {
        el.addEventListener("mouseenter", () => peek(side));
        el.addEventListener("mouseleave", (e) => {
          // stay open while moving from the tab into its panel
          if (e.relatedTarget && (panels[side].contains(e.relatedTarget) || e.relatedTarget.closest?.(`[data-side="${side}"]`))) return;
          close();
        });
      }
      el.addEventListener("focus", () => peek(side));
      el.addEventListener("blur", close);
      el.addEventListener("click", (e) => { e.preventDefault(); go(side); });
    });

    // coming back with the browser's Back button: reset
    window.addEventListener("pageshow", () => { going = false; setOpen(null, 0); });
    window.addEventListener("resize", close);
  }

  /* ---------- easter egg: type "pink" anywhere ---------- */
  function initEgg() {
    let typed = "";
    document.addEventListener("keydown", (e) => {
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-4);
      if (typed === "pink") burst();
    });
    window.loveBurst = burst;
  }
  function burst() {
    for (let i = 0; i < 36; i++) {
      const h = document.createElement("div");
      h.className = "heart-float";
      const size = 14 + Math.random() * 30;
      h.style.cssText = `left:${Math.random() * 100}vw;width:${size}px;height:${size}px;animation-duration:${2.4 + Math.random() * 2.4}s;animation-delay:${Math.random() * 0.8}s;--dx:${(Math.random() - 0.5) * 160}px;--rot:${(Math.random() - 0.5) * 120}deg`;
      h.innerHTML = icon.heart;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 6000);
    }
  }


  /* ---------- build a project page (project.html?p=<id>) ---------- */
  function buildProject(app) {
    const id = new URLSearchParams(location.search).get("p");
    const p = SITE.projects.find((x) => x.id === id && !x.locked);
    if (!p) { location.replace(PAGES.design); return; }
    const sec = SITE.sections[p.section];
    const tabLabel = (t) => (sec.tabs.find((x) => x.id === t) || { label: t }).label;
    document.title = `${p.title} | Alex Delano`;

    // gallery rows: p.rows lists image numbers per row (e.g. [[1],[6,7,8]]); default is one per row
    const rows = p.rows || (p.images || []).map((_, i) => [i + 1]);
    const media = (n) => `<img src="${esc(p.images[n - 1])}" alt="${esc(p.title)}, image ${n}" loading="lazy" decoding="async">`;
    const video = p.video
      ? `<div class="proj-row"><video src="${esc(p.video)}" autoplay muted loop playsinline controls preload="metadata" aria-label="${esc(p.title)} video"></video></div>` : "";
    const gallery = video + rows.map((r) => `<div class="proj-row proj-row--${r.length}">${r.map(media).join("")}</div>`).join("");

    // next project in the same section (featured order), wrapping around
    const list = sortProjects(SITE.projects.filter((x) => x.section === p.section && !x.locked), "featured");
    const next = list[(list.indexOf(list.find((x) => x.id === p.id)) + 1) % list.length];

    const meta = [
      ["Client", p.client],
      ["Year", p.year || "—"],
      ["Discipline", (p.tags || []).map(tabLabel).join(", ")],
      p.credit ? ["Credit", p.credit] : null
    ].filter(Boolean);

    app.innerHTML = `
      <div class="proj">
        <div class="topline"></div>
        <a class="home-link" href="${PAGES.home}" aria-label="Home">${icon.heart}</a>
        <a class="email" href="mailto:${SITE.email}">${esc(SITE.email)}</a>
        <main class="proj-main">
          <a class="proj-back" href="${PAGES[p.section]}">${icon.arrowLeft}<span>${esc(sec.title)}</span></a>
          <header class="proj-head">
            <h1>${esc(p.title)}</h1>
            <dl class="proj-meta">${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
            ${p.summary ? `<div class="proj-summary">${p.summary.map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : ""}
          </header>
          <div class="proj-gallery">${gallery}</div>
          ${next && next.id !== p.id ? `
          <a class="proj-next" href="${esc(projectUrl(next))}">
            <span class="proj-next-label">Next project</span>
            <span class="proj-next-title">${esc(next.title)} ${icon.arrowRight}</span>
          </a>` : ""}
        </main>
      </div>`;
  }

  /* ---------- start ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    if (page === "home") initHome();
    else if (page === "project") buildProject(document.getElementById("app"));
    else buildSection(document.getElementById("app"), page, false);
    initEgg();
  });
})();
