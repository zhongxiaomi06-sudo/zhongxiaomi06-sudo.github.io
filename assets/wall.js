(function () {
  const grid = document.getElementById("projectGrid");
  const count = document.getElementById("resultsCount");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const randomButton = document.getElementById("randomBtn");
  const gachaCard = document.getElementById("gachaCard");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentPick = "wind-room";
  let swapTimer;

  function cardHTML(project, index) {
    const link = primaryLink(project);
    const action = link
      ? `<a class="card-action" href="${link.url}" target="_blank" rel="noopener">${link.label} ↗</a><a class="card-detail" href="project.html?p=${project.id}">作品详情</a>`
      : `<a class="card-action" href="project.html?p=${project.id}">了解这个项目 →</a>`;
    return `
      <article class="project-card${index === 0 ? " is-wide" : ""}" data-id="${project.id}">
        <a class="card-cover" href="project.html?p=${project.id}" aria-label="查看${project.title}作品详情">${coverHTML(project)}</a>
        <div class="card-body">
          <div class="card-meta"><span>${CATEGORY_LABEL[project.category]} / ${project.year}</span><span class="card-status">${STATUS_LABEL[project.status]}</span></div>
          <h3>${project.title}</h3>
          <p class="card-cn">${project.cn}</p>
          <p class="card-summary">${project.summary}</p>
          <div class="card-tags">${project.stack.slice(0, 3).map((item) => `<span>${item}</span>`).join("")}</div>
          <div class="card-footer">${action}</div>
        </div>
      </article>`;
  }

  function renderProjects(filter) {
    const projects = filter === "all" ? PROJECTS : PROJECTS.filter((project) => filter === "featured" ? project.featured : project.category === filter);
    grid.innerHTML = projects.map(cardHTML).join("");
    grid.querySelectorAll('a[href^="project.html?p="]').forEach(a => a.href += "&from=" + filter);
    const label = CATEGORY_LABEL[filter];
    count.textContent = `${label} · ${projects.length} 件作品`;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      const filter = button.dataset.filter;
      renderProjects(filter);
      try { history.replaceState(null, "", "?filter=" + filter + "#projects"); } catch {}
    });
  });

  function paintPick(project) {
    const link = {url: "project.html?p=" + project.id, label: "作品详情"};
    document.getElementById("gachaCover").innerHTML = coverHTML(project, { eager: true });
    document.getElementById("gachaType").textContent = `${project.cn} · ${STATUS_LABEL[project.status]}`;
    document.getElementById("gachaTitle").textContent = project.title;
    document.getElementById("gachaSummary").textContent = project.summary;
    const gachaLink = document.getElementById("gachaLink");
    gachaLink.href = link.url;
    gachaLink.innerHTML = `${link.label} <span aria-hidden="true">↗</span>`;
    gachaLink.setAttribute("aria-label", `${link.label}，${project.title}`);
    currentPick = project.id;
  }

  function updatePick(project, animate = true) {
    clearTimeout(swapTimer);
    if (!animate || reducedMotion) {
      paintPick(project);
      return;
    }
    gachaCard.classList.remove("is-swapping");
    void gachaCard.offsetWidth;
    gachaCard.classList.add("is-swapping");
    swapTimer = setTimeout(() => paintPick(project), 140);
  }

  randomButton.addEventListener("click", () => {
    const playable = PROJECTS.filter((project) => project.featured);
    const choices = playable.filter((project) => project.id !== currentPick);
    const pool = choices.length ? choices : playable;
    const project = pool[Math.floor(Math.random() * pool.length)];
    updatePick(project);
  });

  gachaCard.addEventListener("animationend", () => gachaCard.classList.remove("is-swapping"));
  updatePick(PROJECTS.find((project) => project.id === currentPick), false);
  const requested = new URLSearchParams(location.search).get("filter");
  const filter = filterButtons.some(b => b.dataset.filter === requested) ? requested : "featured";
  filterButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));
  renderProjects(filter);
})();
