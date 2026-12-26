(function () {
  const grid = document.getElementById("projectGrid");
  const count = document.getElementById("resultsCount");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const randomButton = document.getElementById("randomBtn");
  const gachaCard = document.getElementById("gachaCard");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(location.search);
  const valid = filterButtons.some(b => b.dataset.filter === params.get("filter"));
  let filter = valid ? params.get("filter") : "featured";

  function renderProjects() {
    const projects = PROJECTS.filter(p => filter === "all" || (filter === "featured" ? p.featured : p.category === filter));
    filterButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));
    grid.innerHTML = projects.map(project => {
      const link = primaryLink(project);
      const path = `project.html?p=${project.id}&amp;from=${filter}`;
      return `<article class="project-card" data-id="${project.id}">
        <a class="card-cover" href="${path}" aria-label="查看${project.title}作品详情">${coverHTML(project)}</a>
        <div class="card-meta">${project.year}　/　${STATUS_LABEL[project.status]}</div>
        <h3><a href="${path}">${project.title} <span>↗</span></a></h3>
        <p class="card-cn">${project.cn}</p>
        <p class="card-summary">${project.summary}</p>
        <div class="card-footer">
          <a href="${path}">${project.id === "suzhou" ? "读选片手记" : "作品详情"} →</a>
          ${link ? `<a href="${link.url}" target="_blank" rel="noopener">${link.label} ↗</a>` : ""}
        </div>
      </article>`;
    }).join("");
    count.textContent = `${CATEGORY_LABEL[filter]} · ${projects.length} 件作品`;
  }

  filterButtons.forEach(button => button.addEventListener("click", () => {
    filter = button.dataset.filter;
    renderProjects();
    history.replaceState(null, "", "?filter=" + filter + "#projects");
  }));
  renderProjects();

  const knob = document.querySelector(".machine-knob");
  const again = document.getElementById("again");
  const close = document.getElementById("closePick");
  let bag = [];
  let last;
  function draw() {
    // Draw without replacement, including across the boundary of two bags.
    if (!bag.length) bag = [...PROJECTS];
    const choices = bag.filter(p => p !== last);
    const project = choices[Math.floor(Math.random() * choices.length)] || bag[0];
    bag.splice(bag.indexOf(project), 1);
    last = project;
    document.getElementById("gachaType").textContent =
      `NO. ${String(PROJECTS.indexOf(project) + 1).padStart(2, "0")}　/　${project.cn}`;
    const link = primaryLink(project);
    document.getElementById("gachaCover").innerHTML =
      coverHTML(project, {eager:true}) + (project.playable && link ?
        `<a class="play-link" href="${link.url}" target="_blank" rel="noopener">${link.label} ↗</a>` : "");
    document.getElementById("gachaTitle").textContent = project.title;
    document.getElementById("gachaSummary").textContent = project.summary;
    document.getElementById("gachaLink").href = "project.html?p=" + project.id + "&from=all";
    if (!gachaCard.open) gachaCard.showModal();
    gachaCard.scrollTop = 0;
    if (!reducedMotion) {
      document.getElementById("pickContent").animate([
        {opacity:0, transform:"translateY(28px) rotate(-4deg)"},
        {opacity:1, transform:"translateY(0) rotate(0)"}
      ], {duration:330, easing:"ease-out"});
    }
  }
  function turn() {
    if (knob.classList.contains("drawing")) return;
    if (reducedMotion) return draw();
    knob.classList.add("drawing");
    setTimeout(() => {
      knob.classList.remove("drawing");
      draw();
    }, 460);
  }
  [knob, randomButton].forEach(b => b.addEventListener("click", turn));
  again.addEventListener("click", draw);
  close.addEventListener("click", () => gachaCard.close());
  gachaCard.addEventListener("click", e => {
    if (e.target === gachaCard) gachaCard.close();
  });
})();
