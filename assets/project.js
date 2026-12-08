(function () {
  const main = document.getElementById("main");
  const id = new URLSearchParams(location.search).get("p");
  const index = PROJECTS.findIndex((project) => project.id === id);

  if (index < 0) {
    document.title = "全部作品 · 钟笑咪";
    main.innerHTML = `
      <a class="back-link" href="index.html">← 返回首页</a>
      <div class="section-heading">
        <div><p class="eyebrow"><span></span> ALL PROJECTS</p><h1>全部作品</h1></div>
      </div>
      <div class="catalog">
        ${PROJECTS.map((project) => `<a href="project.html?p=${project.id}"><strong>${project.title}</strong><small>${project.cn} · ${CATEGORY_LABEL[project.category]}</small></a>`).join("")}
      </div>`;
    return;
  }

  const project = PROJECTS[index];
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  document.title = `${project.title} · ${project.cn} — 钟笑咪`;

  const links = project.links.length
    ? project.links.map((link) => `<a class="button ${link.primary ? "button-primary" : "button-quiet"}" href="${link.url}" target="_blank" rel="noopener">${link.label} <span aria-hidden="true">↗</span></a>`).join("")
    : "";

  main.innerHTML = `
    <a class="back-link" href="index.html#projects">← 返回作品架</a>
    <article>
      <div class="detail-hero">
        <div class="detail-cover" data-id="${project.id}">${coverHTML(project, { eager: true })}</div>
        <div class="detail-content">
          <div class="detail-kicker"><span class="detail-status">${STATUS_LABEL[project.status]}</span><span>${CATEGORY_LABEL[project.category]} / ${project.year}</span></div>
          <h1>${project.title}</h1>
          <p class="detail-cn">${project.cn}</p>
          <p class="detail-summary">${project.summary}</p>
          <div class="detail-stack">${project.stack.map((item) => `<span>${item}</span>`).join("")}</div>
          <div class="detail-links">${links}</div>
          ${project.links.length ? "" : '<p class="detail-empty">这个项目暂未公开在线版本，欢迎通过邮件交流。</p>'}
          <dl class="detail-meta"><div><dt>我的角色</dt><dd>${project.role}</dd></div><div><dt>完成年份</dt><dd>${project.year}</dd></div></dl>
        </div>
      </div>
      <div class="detail-sections">
        <section class="detail-section"><h2>这是什么？</h2>${project.brief.map((text) => `<p>${text}</p>`).join("")}</section>
        <section class="detail-section"><h2>我做了什么</h2><ul>${project.role_detail.map((text) => `<li>${text}</li>`).join("")}</ul></section>
      </div>
      <nav class="detail-nav" aria-label="继续浏览作品">
        <a href="project.html?p=${previous.id}">← 上一件<b>${previous.title}</b></a>
        <a href="project.html?p=${next.id}">下一件 →<b>${next.title}</b></a>
      </nav>
    </article>`;
})();
