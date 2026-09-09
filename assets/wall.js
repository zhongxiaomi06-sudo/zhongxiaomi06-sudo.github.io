/* ============================================================
   作品影院 · 3D 环形海报墙
   拖拽 / 惯性 / 自动巡展 / 灯光衰减 / 字幕条联动
   ============================================================ */
(function () {
  const ring = document.getElementById("ring");
  const scene = document.getElementById("scene");
  if (!ring || !scene) return;
  const theater = document.getElementById("theater");
  const marquee = document.getElementById("marquee");

  /* 顶篷:黑场→纸面切换 */
  function onScroll() {
    if (!theater || !marquee) return;
    marquee.classList.toggle("on-paper", window.scrollY > theater.offsetHeight - 90);
  }
  document.addEventListener("scroll", onScroll, { passive: true });

  const N = PROJECTS.length;
  const STEP = 360 / N;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let posterW = 212;
  let R = 700;
  let angle = 0;
  let vel = 0;
  let dragging = false;
  let lastX = 0;
  let idle = true;
  let idleTimer = null;
  let frontIdx = -1;
  let tween = null;

  const AUTO_SPEED = -0.045; // 度/帧,约 2 分钟巡展一圈
  const slots = [];

  /* ---------- 建墙 ---------- */
  PROJECTS.forEach((p, i) => {
    const slot = document.createElement("div");
    slot.className = "slot";
    const a = document.createElement("a");
    a.href = `project.html?p=${p.id}`;
    a.setAttribute("aria-label", `${p.title} ${p.cn} — 查看详情`);
    /* 正面海报 + 背板(旋转海报架从背后看的样子) */
    a.innerHTML = posterHTML(p) + `
      <div class="poster-back" style="--pbg:${p.palette.bg};--pfg:${p.palette.fg};--pac:${p.palette.accent}">
        <span class="pb-glyph" aria-hidden="true">${p.glyph}</span>
        <span class="pb-name">${p.title}</span>
      </div>`;
    a.addEventListener("click", (e) => {
      if (i !== frontIdx) {
        e.preventDefault();
        goTo(i);
      }
    });
    slot.appendChild(a);
    ring.appendChild(slot);
    slots.push(slot);
  });

  /* ---------- 字幕条 & 圆点 ---------- */
  const nowTitle = document.getElementById("nowTitle");
  const nowMeta = document.getElementById("nowMeta");
  const nowTag = document.getElementById("nowTag");
  const nowBtn = document.getElementById("nowBtn");
  const dotsBox = document.getElementById("dots");
  const dots = PROJECTS.map((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `转到 ${p.title}`);
    b.addEventListener("click", () => goTo(i));
    dotsBox.appendChild(b);
    return b;
  });

  function setFront(i) {
    if (i === frontIdx) return;
    if (frontIdx >= 0) slots[frontIdx].classList.remove("is-front");
    frontIdx = i;
    const p = PROJECTS[i];
    slots[i].classList.add("is-front");
    nowTitle.innerHTML = `${p.title}<span class="now-cn">${p.cn}</span>`;
    nowMeta.textContent = `${p.role} · ${p.genre} · ${p.year} · ${STATUS_LABEL[p.status]}`;
    nowTag.textContent = p.tagline;
    nowBtn.href = `project.html?p=${p.id}`;
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
  }

  /* ---------- 布局 ---------- */
  function layout() {
    const vw = window.innerWidth;
    posterW = Math.max(150, Math.min(260, vw * 0.185));
    document.documentElement.style.setProperty("--pw", posterW + "px");
    R = (posterW / 2 + 18) / Math.tan(Math.PI / N);
    slots.forEach((s, i) => {
      s.style.transform = `rotateY(${i * STEP}deg) translateZ(${R}px)`;
    });
  }
  layout();
  window.addEventListener("resize", layout);

  /* ---------- 主循环 ---------- */
  function norm(a) {
    a = a % 360;
    if (a > 180) a -= 360;
    if (a < -180) a += 360;
    return a;
  }

  function frame() {
    if (tween) {
      const t = Math.min(1, (performance.now() - tween.t0) / tween.dur);
      const e = 1 - Math.pow(1 - t, 3);
      angle = tween.from + tween.delta * e;
      if (t >= 1) tween = null;
    } else {
      if (!dragging) {
        angle += vel;
        vel *= 0.94;
        if (Math.abs(vel) < 0.002) vel = 0;
        if (idle && !reduced && Math.abs(vel) < 0.01) angle += AUTO_SPEED;
      }
    }

    ring.style.transform = `translateZ(${-R}px) rotateY(${angle}deg)`;

    let best = 0;
    let bestAbs = 999;
    for (let i = 0; i < N; i++) {
      const rel = norm(angle + i * STEP);
      const c = Math.cos((rel * Math.PI) / 180);
      /* 正面:侧面不衰到底,让墙的两翼始终可读 */
      const dim = 0.38 + 0.62 * Math.pow(Math.max(0, c), 1.15);
      /* 背板:转到背面时亮起,补住环形墙的后半圈 */
      const dimBack = 0.3 + 0.55 * Math.pow(Math.max(0, -c), 1.3);
      const anchor = slots[i].firstChild;
      anchor.style.setProperty("--dim", dim.toFixed(3));
      anchor.style.setProperty("--dim-b", dimBack.toFixed(3));
      const a = Math.abs(rel);
      if (a < bestAbs) {
        bestAbs = a;
        best = i;
      }
    }
    setFront(best);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  /* 开灯:光束→布景字→海报墙 的入场编排 */
  requestAnimationFrame(() => theater && theater.classList.add("on"));
  onScroll();

  /* ---------- 巡展到指定海报 ---------- */
  function goTo(i) {
    const target = -i * STEP;
    let delta = norm(target - angle);
    tween = { from: angle, delta, t0: performance.now(), dur: 650 };
    vel = 0;
    wake();
  }

  /* ---------- 拖拽 ---------- */
  function wake() {
    idle = false;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => (idle = true), 2800);
  }
  scene.addEventListener("pointerdown", (e) => {
    dragging = true;
    tween = null;
    vel = 0;
    lastX = e.clientX;
    scene.classList.add("dragging");
    scene.setPointerCapture(e.pointerId);
    wake();
  });
  scene.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    angle += dx * 0.22;
    vel = dx * 0.22;
    wake();
  });
  const drop = () => {
    dragging = false;
    scene.classList.remove("dragging");
  };
  scene.addEventListener("pointerup", drop);
  scene.addEventListener("pointercancel", drop);

  /* ---------- 键盘 ---------- */
  document.addEventListener("keydown", (e) => {
    if (window.scrollY > window.innerHeight * 0.7) return;
    if (e.key === "ArrowRight") {
      goTo((frontIdx + 1) % N);
      e.preventDefault();
    } else if (e.key === "ArrowLeft") {
      goTo((frontIdx - 1 + N) % N);
      e.preventDefault();
    }
  });
})();
