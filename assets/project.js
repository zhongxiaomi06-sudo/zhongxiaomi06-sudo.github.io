/* ============================================================
   作品详情页渲染:读取 ?p=<id>,从 data.js 取数渲染
   ============================================================ */
(function () {
  const main = document.getElementById("main");
  const id = new URLSearchParams(location.search).get("p");
  const idx = PROJECTS.findIndex((p) => p.id === id);

  /* 未知 id → 片目索引 */
  if (idx < 0) {
    document.title = "全部片目 · 钟笑咪作品影院";
    main.innerHTML = `
      <section class="proj-hero"><div class="proj-wrap" style="display:block">
        <div class="proj-head">
          <div class="kicker">FULL CATALOG</div>
          <h1>全部片目</h1>
          <p class="tagline">选择一部作品进场观看。</p>
        </div>
      </div></section>
      <div class="proj-body"><div class="films">
        ${PROJECTS.map((p) => `
          <a class="film-row" href="project.html?p=${p.id}" style="--pbg:${p.palette.bg};--pfg:${p.palette.fg}">
            <span class="film-glyph">${p.glyph}</span>
            <span class="film-info">
              <div class="film-name">${p.title}</div>
              <div class="film-note">${p.cn} · ${p.tagline}</div>
            </span>
            <span class="film-st ${p.status}">${STATUS_LABEL[p.status]}</span>
          </a>`).join("")}
      </div></div>`;
    return;
  }

  const p = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  document.title = `${p.title} · ${p.cn} — 钟笑咪作品影院`;
  document.documentElement.style.setProperty("--pfg", p.palette.fg);

  const linksHTML = p.links.length
    ? p.links.map((l) => `<a class="btn ${l.primary ? "solid" : ""}" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")
    : `<span style="color:var(--muted);font-size:0.85rem">线下 / 未开源项目,欢迎邮件垂询</span>`;

  const section = (title, inner) => inner ? `<section class="scene-block"><h2>${title}</h2>${inner}</section>` : "";
  const paras = (arr, cls = "") => (arr || []).map((t) => `<p class="${cls}">${t}</p>`).join("");
  const bullets = (arr) => (arr && arr.length ? `<ul>${arr.map((t) => `<li>${t}</li>`).join("")}</ul>` : "");

  main.innerHTML = `
    <section class="proj-hero">
      <div class="proj-wrap">
        <aside>
          <div class="proj-poster">${posterHTML(p)}</div>
          <div class="proj-facts">
            <div><b>年份</b>${p.year}</div>
            <div><b>角色</b>${p.role}</div>
            <div><b>类型</b>${p.genre}</div>
            <div><b>状态</b>${STATUS_LABEL[p.status]}</div>
          </div>
          <div class="proj-links">${linksHTML}</div>
        </aside>
        <div class="proj-head">
          <div class="kicker">${ROLE_LABEL[p.roleType]} · ${STATUS_LABEL[p.status]}</div>
          <h1>${p.title}</h1>
          <div class="cn">${p.cn}</div>
          <p class="tagline">${p.tagline}</p>
          <div class="stack">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>
        </div>
      </div>
    </section>

    <div class="proj-body">
      ${section("剧情简介 / SYNOPSIS", paras(p.brief))}
      ${section("我的角色与职责 / MY ROLE", bullets(p.role_detail))}
      ${section("设计理念 / DESIGN PHILOSOPHY", paras(p.philosophy, "phil"))}
      ${section("幕后花絮 / BEHIND THE SCENES", bullets(p.decisions))}
      <nav class="proj-nav">
        <a href="project.html?p=${prev.id}">← 上一部 · ${prev.title}</a>
        <a href="project.html?p=${next.id}">下一部 · ${next.title} →</a>
      </nav>
    </div>`;
})();
