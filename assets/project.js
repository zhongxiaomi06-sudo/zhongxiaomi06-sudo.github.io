/* ============================================================
   作品详情页:场刊内页(纸面),读取 ?p=<id> 渲染
   ============================================================ */
(function () {
  const main = document.getElementById("main");
  const id = new URLSearchParams(location.search).get("p");
  const idx = PROJECTS.findIndex((p) => p.id === id);

  /* 未知 id → 纸面片目索引 */
  if (idx < 0) {
    document.title = "全部片目 · 钟笑咪作品影院";
    main.innerHTML = `
      <div class="detail-wrap">
        <div class="detail-head">
          <h1>全部片目</h1>
          <p class="catalog-note">2025–2026 赛季 · 共十六部 · 选一部进场。</p>
        </div>
        <div class="bill" style="margin-top:2rem">
          ${PROJECTS.map((p) => `
            <a class="bill-row" href="project.html?p=${p.id}">
              <span class="bill-name">${p.title}<small>${p.cn}</small></span>
              <span class="bill-tag">${p.tagline}</span>
              <span class="bill-side">
                ${p.status === "live" ? '<span class="seal">热映</span>' : `<span class="st-text">${STATUS_LABEL[p.status]}</span>`}
                <span class="bill-go">查看详情</span>
              </span>
            </a>`).join("")}
        </div>
      </div>`;
    return;
  }

  const p = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  document.title = `${p.title} · ${p.cn} — 钟笑咪作品影院`;

  const linksHTML = p.links.length
    ? p.links.map((l) => l.primary
        ? `<a class="seal-btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`
        : `<a class="ink-link" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("")
    : `<p style="font-size:0.88rem;color:var(--inktext-2)">线下或未开源项目,欢迎邮件垂询。</p>`;

  const sec = (title, inner) => (inner ? `<section class="ds"><h2>${title}</h2>${inner}</section>` : "");
  const paras = (arr, dropFirst = false) =>
    (arr || []).map((t, i) => `<p class="${dropFirst && i === 0 ? "dropcap" : ""}">${t}</p>`).join("");
  const bullets = (arr) => (arr && arr.length ? `<ul>${arr.map((t) => `<li>${t}</li>`).join("")}</ul>` : "");
  const quotes = (arr) => (arr || []).map((t) => `<blockquote>${t}</blockquote>`).join("");

  main.innerHTML = `
    <div class="detail-wrap">
      <div class="detail-grid">
        <aside>
          <div class="detail-poster">${posterHTML(p)}</div>
          <dl class="detail-meta">
            <div><dt>年份</dt><dd>${p.year}</dd></div>
            <div><dt>角色</dt><dd>${p.role}</dd></div>
            <div><dt>类型</dt><dd>${p.genre}</dd></div>
            <div><dt>状态</dt><dd>${STATUS_LABEL[p.status]}</dd></div>
          </dl>
          <div class="detail-links">${linksHTML}</div>
        </aside>

        <div>
          <header class="detail-head">
            <div class="d-kicker">
              ${p.roleType === "director" ? '<span class="seal">主导</span>' : `<span class="st-text">${ROLE_LABEL[p.roleType]}</span>`}
              <span class="st-text">${STATUS_LABEL[p.status]}</span>
            </div>
            <h1>${p.title}</h1>
            <div class="d-cn">${p.cn}</div>
            <p class="d-tag">${p.tagline}</p>
            <div class="d-stack">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>
          </header>

          <div class="detail-sections">
            ${sec("剧情简介", paras(p.brief, true))}
            ${sec("我的角色与职责", bullets(p.role_detail))}
            ${sec("设计理念", quotes(p.philosophy))}
            ${sec("幕后花絮", bullets(p.decisions))}
          </div>

          <nav class="detail-nav">
            <a href="project.html?p=${prev.id}">上一部<b>${prev.title}</b></a>
            <a class="next" href="project.html?p=${next.id}">下一部<b>${next.title}</b></a>
          </nav>
        </div>
      </div>
    </div>`;
})();
