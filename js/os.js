/* =============================================================
   devOS — boot, desktop, dock, window manager, apps, spotlight
   and recruiter mode. Content comes from js/data.js.
   ============================================================= */
(function () {
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isMobile = () => matchMedia("(max-width: 760px)").matches;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const initials = D.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  /* ---------------- Icons ---------------- */
  const ICONS = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.2h7.5A2.5 2.5 0 0 1 21 9.7v7.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
    cpu: '<rect x="5" y="5" width="14" height="14" rx="2.5"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5A2 2 0 0 1 10.5 3.5h3a2 2 0 0 1 2 2V7M3 13h18"/>',
    terminal: '<path d="m5 8 4 4-4 4M12 16h7"/>',
    file: '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z"/><path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h4.5"/>',
    mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 7 9 6 9-6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    link: '<path d="M10 13.5a4.5 4.5 0 0 0 6.8.5l2.7-2.7a4.5 4.5 0 0 0-6.4-6.4l-1.5 1.5"/><path d="M14 10.5a4.5 4.5 0 0 0-6.8-.5l-2.7 2.7a4.5 4.5 0 0 0 6.4 6.4l1.5-1.5"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    cap: '<path d="M2 9.5 12 5l10 4.5-10 4.5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9.5V15"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 7 5-3 5 3-1.5-7"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  };
  const svg = (name, sw = 1.9) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

  /* ---------------- Apps ---------------- */
  const APPS = {
    about:      { title: "About Me",   icon: "user",      a: "#22d3ee", b: "#3b82f6", w: 640, h: 560, render: renderAbout },
    projects:   { title: "Projects",   icon: "folder",    a: "#fbbf24", b: "#ec4899", w: 860, h: 620, render: renderProjects },
    skills:     { title: "Skills",     icon: "cpu",       a: "#a78bfa", b: "#4f46e5", w: 720, h: 640, render: renderSkills },
    experience: { title: "Experience", icon: "briefcase", a: "#34d399", b: "#0d9488", w: 660, h: 580, render: renderExperience },
    terminal:   { title: "Terminal",   icon: "terminal",  a: "#334155", b: "#020617", w: 700, h: 450, render: renderTerminal, cls: "term" },
    resume:     { title: "Resume.pdf", icon: "file",      a: "#94a3b8", b: "#475569", w: 720, h: 640, render: renderResume },
    contact:    { title: "Contact",    icon: "mail",      a: "#fb7185", b: "#db2777", w: 760, h: 560, render: renderContact },
  };
  const tile = (id, extra = "") => {
    const a = APPS[id];
    return `<span class="tile ${a.cls || ""} ${extra}" style="--a:${a.a};--b:${a.b}">${svg(a.icon)}</span>`;
  };
  const recruiterTile = `<span class="tile" style="--a:#c4b5fd;--b:#7c3aed">${svg("eye")}</span>`;

  /* ---------------- Window manager ---------------- */
  const desk = $("#windows");
  const WM = {
    z: 30,
    wins: new Map(),
    open(id, after) {
      const app = APPS[id];
      if (!app) return null;
      let w = this.wins.get(id);
      if (w) {
        if (w.minimized) this.restore(id);
        this.focus(id);
        after && after(w);
        return w;
      }
      const el = document.createElement("section");
      el.className = "win opening";
      el.dataset.app = id;
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", app.title);
      el.innerHTML = `
        <header class="win-bar">
          <div class="lights">
            <button class="light close" aria-label="Close ${esc(app.title)}"></button>
            <button class="light min" aria-label="Minimise ${esc(app.title)}"></button>
            <button class="light max" aria-label="Maximise ${esc(app.title)}"></button>
          </div>
          <div class="win-title">${svg(app.icon)}<span>${esc(app.title)}</span></div>
        </header>
        <div class="win-body"></div>
        <div class="win-resize"></div>`;
      const dw = desk.clientWidth, dh = desk.clientHeight;
      const W = Math.min(app.w, dw - 24), H = Math.min(app.h, dh - 24);
      const n = this.wins.size % 5;
      const left = Math.max(12, Math.min(dw - W - 12, (dw - W) / 2 + n * 30 - 60));
      const top = Math.max(12, Math.min(dh - H - 12, (dh - H) / 2 + n * 26 - 40));
      Object.assign(el.style, { width: W + "px", height: H + "px", left: left + "px", top: top + "px" });
      desk.appendChild(el);
      w = { id, el, body: $(".win-body", el), minimized: false, cleanup: [] };
      this.wins.set(id, w);
      app.render(w.body, w);
      this.bind(w);
      this.focus(id);
      el.addEventListener("animationend", () => el.classList.remove("opening"), { once: true });
      Scene3D.pulse();
      bounceDock(id);
      syncDock();
      after && after(w);
      return w;
    },
    close(id) {
      const w = this.wins.get(id);
      if (!w) return;
      this.wins.delete(id);
      w.cleanup.forEach((fn) => fn());
      w.el.classList.add("closing");
      setTimeout(() => w.el.remove(), reduced ? 0 : 240);
      syncDock();
      this.focusTop();
    },
    minimize(id) {
      const w = this.wins.get(id);
      if (!w) return;
      w.minimized = true;
      w.el.classList.add("minimizing");
      setTimeout(() => { if (w.minimized) { w.el.hidden = true; w.el.classList.remove("minimizing"); } }, reduced ? 0 : 380);
      this.focusTop();
    },
    restore(id) {
      const w = this.wins.get(id);
      w.minimized = false;
      w.el.hidden = false;
      w.el.classList.remove("minimizing");
      w.el.classList.add("restoring");
      w.el.addEventListener("animationend", () => w.el.classList.remove("restoring"), { once: true });
    },
    focus(id) {
      const w = this.wins.get(id);
      if (!w) return;
      w.el.style.zIndex = ++this.z;
      this.wins.forEach((o) => o.el.classList.toggle("active", o === w));
      $("#mb-app").textContent = APPS[id].title;
      this.active = id;
    },
    focusTop() {
      let top = null;
      this.wins.forEach((w) => { if (!w.minimized && (!top || +w.el.style.zIndex > +top.el.style.zIndex)) top = w; });
      if (top) this.focus(top.id);
      else { $("#mb-app").textContent = "Desktop"; this.active = null; }
    },
    toggleMax(id) {
      const w = this.wins.get(id);
      if (w) w.el.classList.toggle("max");
    },
    bind(w) {
      const { el, id } = w;
      const bar = $(".win-bar", el);
      $(".close", el).onclick = () => this.close(id);
      $(".min", el).onclick = () => this.minimize(id);
      $(".max", el).onclick = () => this.toggleMax(id);
      el.addEventListener("pointerdown", () => this.focus(id));
      bar.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) this.toggleMax(id); });

      // Drag, with a 3D swing based on horizontal speed
      bar.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || e.target.closest("button") || isMobile() || el.classList.contains("max")) return;
        const sx = e.clientX, sy = e.clientY, ol = el.offsetLeft, ot = el.offsetTop;
        let lastX = sx, lastY = sy;
        bar.setPointerCapture(e.pointerId);
        el.classList.add("dragging");
        const move = (ev) => {
          const nl = Math.min(Math.max(ol + ev.clientX - sx, 120 - el.offsetWidth), desk.clientWidth - 120);
          const nt = Math.min(Math.max(ot + ev.clientY - sy, 0), desk.clientHeight - 42);
          el.style.left = nl + "px";
          el.style.top = nt + "px";
          const vx = ev.clientX - lastX, vy = ev.clientY - lastY;
          lastX = ev.clientX; lastY = ev.clientY;
          el.style.setProperty("--tilt", Math.max(-14, Math.min(14, vx * 0.9)) + "deg");
          el.style.setProperty("--tiltx", Math.max(-10, Math.min(10, -vy * 0.7)) + "deg");
        };
        const up = () => {
          bar.removeEventListener("pointermove", move);
          bar.removeEventListener("pointerup", up);
          bar.removeEventListener("pointercancel", up);
          el.classList.remove("dragging");
          el.style.setProperty("--tilt", "0deg");
          el.style.setProperty("--tiltx", "0deg");
        };
        bar.addEventListener("pointermove", move);
        bar.addEventListener("pointerup", up);
        bar.addEventListener("pointercancel", up);
      });

      // Resize from the bottom-right corner
      const grip = $(".win-resize", el);
      grip.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const sx = e.clientX, sy = e.clientY, sw = el.offsetWidth, sh = el.offsetHeight;
        grip.setPointerCapture(e.pointerId);
        const move = (ev) => {
          el.style.width = Math.max(320, sw + ev.clientX - sx) + "px";
          el.style.height = Math.max(220, sh + ev.clientY - sy) + "px";
        };
        const up = () => { grip.removeEventListener("pointermove", move); grip.removeEventListener("pointerup", up); };
        grip.addEventListener("pointermove", move);
        grip.addEventListener("pointerup", up);
      });
    },
  };

  /* ---------------- App: About ---------------- */
  function renderAbout(body) {
    body.innerHTML = `
      <div class="about-head">
        <div class="avatar">${D.photo ? `<img src="${esc(D.photo)}" alt="${esc(D.name)}">` : esc(initials)}</div>
        <div>
          <p class="eyebrow">about.txt</p>
          <h2>${esc(D.name)}</h2>
          <div class="muted">${esc(D.role)} · ${esc(D.location)}</div>
          ${D.available ? `<span class="badge-live">Open to opportunities</span>` : ""}
        </div>
      </div>
      ${D.bio.map((p) => `<p>${esc(p)}</p>`).join("")}
      <div class="facts">${D.facts.map((f) => `<div class="fact"><span>${esc(f.label)}</span><b>${esc(f.value)}</b></div>`).join("")}</div>
      <div class="link-row">
        <button class="btn sm primary" data-open="projects">See my projects ${svg("arrow", 2)}</button>
        ${D.socials.map((s) => `<a class="btn sm ghost" href="${esc(s.url)}" target="_blank" rel="noopener">${svg("link", 2)}${esc(s.label)}</a>`).join("")}
      </div>`;
  }

  /* ---------------- App: Projects ---------------- */
  function renderProjects(body, w) {
    const techCount = {};
    D.projects.forEach((p) => p.tech.forEach((t) => (techCount[t] = (techCount[t] || 0) + 1)));
    const filters = ["All", ...Object.keys(techCount).sort((a, b) => techCount[b] - techCount[a]).slice(0, 6)];
    let filter = "All";

    const list = () => {
      const items = D.projects.filter((p) => filter === "All" || p.tech.includes(filter));
      body.innerHTML = `
        <p class="eyebrow">~/projects · ${D.projects.length} items</p>
        <div class="proj-filters">${filters.map((f) => `<button class="chip ${f === filter ? "on" : ""}" data-f="${esc(f)}">${esc(f)}</button>`).join("")}</div>
        <div class="proj-grid">${items.map((p, i) => card(p, i)).join("")}</div>`;
      body.scrollTop = 0;
      $$(".chip", body).forEach((c) => (c.onclick = () => { filter = c.dataset.f; list(); }));
      $$(".proj-card", body).forEach((c) => {
        c.onclick = () => detail(c.dataset.id);
        c.addEventListener("pointermove", (e) => {
          const r = c.getBoundingClientRect();
          c.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 14 + "deg");
          c.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 12 + "deg");
        });
        c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
      });
    };
    const card = (p, i) => `
      <button class="proj-card" data-id="${esc(p.id)}" style="--c1:${p.colors[0]};--c2:${p.colors[1]};--i:${i}">
        <div class="proj-thumb">
          <span class="proj-mono">${esc(p.year)}</span>
          <div class="mock"><div class="mock-dots"><i></i><i></i><i></i></div><div class="mock-line acc"></div><div class="mock-line" style="width:80%"></div><div class="mock-line" style="width:60%"></div><div class="mock-row"><i></i><i></i><i></i></div></div>
        </div>
        <div class="proj-info">
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.tagline)}</p>
          <div class="tags">${p.tech.slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}${p.tech.length > 3 ? `<span class="tag">+${p.tech.length - 3}</span>` : ""}</div>
        </div>
      </button>`;
    const detail = (pid) => {
      const p = D.projects.find((x) => x.id === pid);
      if (!p) return list();
      body.innerHTML = `
        <button class="back">${svg("back", 2)} All projects</button>
        <div class="proj-hero" style="--c1:${p.colors[0]};--c2:${p.colors[1]}">
          <span class="yr">${esc(p.year)} · ${esc(p.role)}</span>
          <h2>${esc(p.name)}</h2>
          <p>${esc(p.tagline)}</p>
        </div>
        <div class="detail-grid">
          <div>
            <h4>The problem</h4><p>${esc(p.problem)}</p>
            <h4>What I built</h4><p>${esc(p.description)}</p>
            <h4>Highlights</h4><ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
          </div>
          <aside>
            <h4>Stack</h4><div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <h4>Links</h4>
            ${p.live ? `<a class="btn sm primary" href="${esc(p.live)}" target="_blank" rel="noopener">${svg("arrow", 2)} Live demo</a>` : ""}
            ${p.github ? `<a class="btn sm ghost" href="${esc(p.github)}" target="_blank" rel="noopener">${svg("code", 2)} Source code</a>` : ""}
          </aside>
        </div>`;
      body.scrollTop = 0;
      $(".back", body).onclick = list;
    };
    w.showProject = detail;
    w.showList = list;
    list();
  }

  /* ---------------- App: Skills (3D tag sphere) ---------------- */
  function renderSkills(body, w) {
    const all = Object.values(D.skills).flat();
    body.innerHTML = `
      <p class="eyebrow">skills.json · drag your mouse over the sphere</p>
      <div class="sphere-wrap"><div class="sphere">${all.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>
      <div class="skill-groups">${Object.entries(D.skills).map(([g, list]) => `
        <div class="skill-group"><h4>${esc(g)}</h4><div class="tags">${list.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div></div>`).join("")}
      </div>`;
    const wrap = $(".sphere-wrap", body);
    const tags = $$(".sphere span", body);
    const N = tags.length;
    const pts = tags.map((el, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return { el, x: Math.cos(theta) * Math.sin(phi), y: Math.sin(theta) * Math.sin(phi), z: Math.cos(phi), w: el.offsetWidth, h: el.offsetHeight };
    });
    const colors = ["#67e8f9", "#a78bfa", "#f472b6", "#fde68a", "#86efac"];
    tags.forEach((t, i) => (t.style.color = colors[i % colors.length]));
    let vx = 0.004, vy = 0.006, tx = vx, ty = vy, alive = true;
    wrap.addEventListener("pointermove", (e) => {
      const r = wrap.getBoundingClientRect();
      ty = ((e.clientX - r.left) / r.width - 0.5) * 0.05;
      tx = -((e.clientY - r.top) / r.height - 0.5) * 0.05;
    });
    wrap.addEventListener("pointerleave", () => { tx = 0.004; ty = 0.006; });
    const loop = () => {
      if (!alive) return;
      requestAnimationFrame(loop);
      if (w.el.hidden) return;
      vx += (tx - vx) * 0.05; vy += (ty - vy) * 0.05;
      const R = Math.min(130, wrap.clientWidth / 2.6);
      const cx = Math.cos(vx), sx = Math.sin(vx), cy = Math.cos(vy), sy = Math.sin(vy);
      for (const p of pts) {
        let y = p.y * cx - p.z * sx, z = p.y * sx + p.z * cx;
        let x = p.x * cy + z * sy; z = -p.x * sy + z * cy;
        p.x = x; p.y = y; p.z = z;
        const s = (z + 2) / 3;
        p.el.style.transform = `translate3d(${x * R - p.w / 2}px, ${y * R - p.h / 2}px, 0) scale(${s.toFixed(3)})`;
        p.el.style.opacity = (0.25 + 0.75 * ((z + 1) / 2)).toFixed(2);
        p.el.style.zIndex = Math.round(z * 100) + 100;
      }
    };
    loop();
    w.cleanup.push(() => (alive = false));
  }

  /* ---------------- App: Experience ---------------- */
  function renderExperience(body) {
    body.innerHTML = `
      <p class="eyebrow">experience.log</p>
      <h2 style="margin-bottom:22px">Where I've worked</h2>
      <div class="timeline">${D.experience.map((x, i) => `
        <div class="tl-item" style="--i:${i}">
          <div class="tl-head"><h3>${esc(x.role)}</h3><span class="tl-period">${esc(x.period)}</span></div>
          <div class="tl-org">${esc(x.org)} · ${esc(x.location)}</div>
          <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>`).join("")}
      </div>
      <h4>Education & certifications</h4>
      <div class="edu">${D.education.map((e) => `<div><span><b>${esc(e.title)}</b> <span class="muted">· ${esc(e.org)}</span></span><small>${esc(e.period)}</small></div>`).join("")}</div>`;
  }

  /* ---------------- App: Resume ---------------- */
  function renderResume(body) {
    body.innerHTML = `
      <div class="paper-actions">
        <button class="btn sm primary" data-action="cv">${svg("download", 2)} Download CV</button>
        <button class="btn sm ghost" data-action="recruiter">${svg("eye", 2)} Open recruiter mode</button>
      </div>
      <div class="paper">
        <h2>${esc(D.name)}</h2>
        <p style="margin:0 0 4px"><b style="color:#6d28d9">${esc(D.role)}</b> · ${esc(D.location)} · ${esc(D.email)}</p>
        <h4>Summary</h4><p>${esc(D.tagline)} ${esc(D.bio[0])}</p>
        <h4>Experience</h4>
        ${D.experience.map((x) => `<p style="margin-bottom:4px"><b style="color:#1b1d2e">${esc(x.role)}</b>, ${esc(x.org)} <span style="float:right;font-family:var(--mono);font-size:11px">${esc(x.period)}</span></p><ul style="margin:0 0 12px;padding-left:18px">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`).join("")}
        <h4>Skills</h4>
        <div class="tags">${Object.values(D.skills).flat().slice(0, 18).map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
        <h4>Education</h4>
        ${D.education.map((e) => `<p style="margin-bottom:4px"><b style="color:#1b1d2e">${esc(e.title)}</b>, ${esc(e.org)} (${esc(e.period)})</p>`).join("")}
      </div>`;
  }

  /* ---------------- App: Contact ---------------- */
  function renderContact(body) {
    body.innerHTML = `
      <p class="eyebrow">contact.sh</p>
      <h2>Let's build something together</h2>
      <p class="muted" style="margin-bottom:22px">Have a role, a project or just want to say hi? My inbox is open.</p>
      <div class="contact-grid">
        <form id="contact-form">
          <label class="field"><span>Your name</span><input name="name" required autocomplete="name"></label>
          <label class="field"><span>Your email</span><input name="email" type="email" required autocomplete="email"></label>
          <label class="field"><span>Message</span><textarea name="message" required placeholder="Hi! I'd love to talk about…"></textarea></label>
          <button class="btn primary" type="submit">${svg("send", 2)} Send message</button>
        </form>
        <div>
          <a class="contact-card" href="mailto:${esc(D.email)}" style="text-decoration:none;color:inherit">
            <span class="tile" style="--a:#fb7185;--b:#db2777">${svg("mail")}</span>
            <span><small>Email</small>${esc(D.email)}</span>
          </a>
          ${D.socials.map((s) => `
            <a class="contact-card" href="${esc(s.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">
              <span class="tile" style="--a:#475569;--b:#1e293b">${svg("link")}</span>
              <span><small>${esc(s.label)}</small>${esc(s.url.replace(/^https?:\/\/(www\.)?/, ""))}</span>
            </a>`).join("")}
        </div>
      </div>`;
    $("#contact-form", body).addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
      const text = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`);
      window.location.href = `mailto:${D.email}?subject=${subject}&body=${text}`;
      toast("contact", "Opening your email app", "Your message is ready to send.");
    });
  }

  /* ---------------- App: Terminal ---------------- */
  function renderTerminal(body, w) {
    const api = {
      open: (id) => (APPS[id] ? (WM.open(id), true) : false),
      openProject: (pid) => WM.open("projects", (pw) => pw.showProject(pid)),
      recruiter: () => setRecruiter(true),
      close: () => WM.close("terminal"),
      party: () => Scene3D.hype(),
      apps: Object.keys(APPS),
    };
    window.mountTerminal(body, api);
    setTimeout(() => $(".term-input", body)?.focus(), 80);
  }

  /* ---------------- Desktop icons + dock ---------------- */
  const ORDER = ["about", "projects", "skills", "experience", "terminal", "resume", "contact"];
  $("#icons").innerHTML = ORDER.map((id, i) => `
    <button class="desk-icon" data-open="${id}" style="--i:${i}">${tile(id)}<span>${esc(APPS[id].title)}</span></button>`).join("");

  const dock = $("#dock");
  dock.innerHTML =
    ORDER.map((id) => `<button class="dock-item" data-open="${id}" aria-label="${esc(APPS[id].title)}">${tile(id)}<span class="dock-label">${esc(APPS[id].title)}</span></button>`).join("") +
    `<span class="dock-sep"></span><button class="dock-item" data-action="recruiter" aria-label="Recruiter mode">${recruiterTile}<span class="dock-label">Recruiter mode</span></button>`;

  // Magnification
  const dockItems = $$(".dock-item", dock);
  dock.addEventListener("pointermove", (e) => {
    dockItems.forEach((it) => {
      const r = it.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      it.style.setProperty("--s", (1 + 0.55 * Math.max(0, 1 - d / 130)).toFixed(3));
    });
  });
  dock.addEventListener("pointerleave", () => dockItems.forEach((it) => it.style.setProperty("--s", 1)));

  function syncDock() {
    $$(".dock-item[data-open]", dock).forEach((it) => it.classList.toggle("running", WM.wins.has(it.dataset.open)));
  }
  function bounceDock(id) {
    const it = $(`.dock-item[data-open="${id}"]`, dock);
    if (!it) return;
    it.classList.remove("bounce");
    void it.offsetWidth;
    it.classList.add("bounce");
  }

  // One delegated handler for every [data-open] / [data-action] button
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) {
      const id = o.dataset.open;
      const w = WM.wins.get(id);
      // Clicking a dock icon of the focused window minimises it, like a real OS.
      if (o.classList.contains("dock-item") && w && !w.minimized && WM.active === id) WM.minimize(id);
      else WM.open(id);
      return;
    }
    const a = e.target.closest("[data-action]");
    if (!a) return;
    if (a.dataset.action === "recruiter") setRecruiter(true);
    if (a.dataset.action === "cv") downloadCV();
  });

  /* ---------------- Menu bar ---------------- */
  const clock = $("#mb-clock");
  const tick = () => {
    const d = new Date();
    clock.textContent = d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }) + "  " +
      d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
  };
  tick();
  setInterval(tick, 15000);
  $("#mb-recruiter").onclick = () => setRecruiter(true);
  $("#mb-search").onclick = () => spotlight.open();
  $("#mb-logo").onclick = () => spotlight.open();

  /* ---------------- Hero ---------------- */
  $("#hero-name").textContent = D.name;
  $("#hero-tag").textContent = D.tagline;
  if (!D.available) $("#status-pill").style.display = "none";
  document.title = `${D.name} · ${D.role}`;

  function typeRoles() {
    const el = $("#typed");
    if (reduced) { el.textContent = D.roles[0]; return; }
    let r = 0, i = 0, del = false;
    const step = () => {
      const word = D.roles[r];
      i += del ? -1 : 1;
      el.textContent = word.slice(0, i);
      let wait = del ? 35 : 70;
      if (!del && i === word.length) { del = true; wait = 1900; }
      else if (del && i === 0) { del = false; r = (r + 1) % D.roles.length; wait = 350; }
      setTimeout(step, wait);
    };
    step();
  }

  /* ---------------- Toasts ---------------- */
  function toast(appId, title, text, ms = 5200) {
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `${appId === "recruiter" ? recruiterTile : tile(appId)}<div><b>${esc(title)}</b><p>${esc(text)}</p></div>`;
    $("#toasts").appendChild(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 360); }, ms);
  }

  /* ---------------- Spotlight (Ctrl+K) ---------------- */
  const spotlight = (() => {
    const root = $("#spotlight"), input = $("#sp-q"), listEl = $("#sp-list");
    let items = [], sel = 0;
    const all = () => [
      ...ORDER.map((id) => ({ label: APPS[id].title, kind: "App", icon: tile(id), run: () => WM.open(id) })),
      ...D.projects.map((p) => ({
        label: `${p.name}: ${p.tagline}`, kind: "Project", search: p.tech.join(" "),
        icon: `<span class="tile" style="--a:${p.colors[0]};--b:${p.colors[1]}">${svg("folder")}</span>`,
        run: () => WM.open("projects", (w) => w.showProject(p.id)),
      })),
      { label: "Recruiter mode (one-page view)", kind: "Action", icon: recruiterTile, run: () => setRecruiter(true) },
      { label: "Download CV", kind: "Action", icon: tile("resume"), run: downloadCV },
      { label: "Send me an email", kind: "Action", icon: tile("contact"), run: () => (location.href = `mailto:${D.email}`) },
      ...D.socials.map((s) => ({ label: `Open ${s.label}`, kind: "Link", icon: `<span class="tile" style="--a:#475569;--b:#1e293b">${svg("link")}</span>`, run: () => window.open(s.url, "_blank", "noopener") })),
    ];
    const render = () => {
      const q = input.value.trim().toLowerCase();
      items = all().filter((it) => !q || (it.label + " " + it.kind + " " + (it.search || "")).toLowerCase().includes(q));
      sel = Math.min(sel, Math.max(0, items.length - 1));
      listEl.innerHTML = items.length
        ? items.map((it, i) => `<li role="option" class="${i === sel ? "sel" : ""}" data-i="${i}">${it.icon}<span>${esc(it.label)}</span><small>${it.kind}</small></li>`).join("")
        : `<li class="empty">No results. Try "react" or "contact"</li>`;
      $(".sel", listEl)?.scrollIntoView({ block: "nearest" });
    };
    const run = (i) => { const it = items[i]; if (!it) return; close(); it.run(); };
    const open = () => { root.hidden = false; input.value = ""; sel = 0; render(); input.focus(); };
    const close = () => { root.hidden = true; };
    input.addEventListener("input", () => { sel = 0; render(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % Math.max(1, items.length); render(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + items.length) % Math.max(1, items.length); render(); }
      else if (e.key === "Enter") run(sel);
      else if (e.key === "Escape") close();
    });
    listEl.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) run(+li.dataset.i); });
    listEl.addEventListener("pointermove", (e) => {
      const li = e.target.closest("li[data-i]");
      if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; $$("li", listEl).forEach((x, i) => x.classList.toggle("sel", i === sel)); }
    });
    root.addEventListener("click", (e) => { if (e.target === root) close(); });
    return { open, close, get isOpen() { return !root.hidden; } };
  })();

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (!document.body.classList.contains("booted")) return;
      spotlight.isOpen ? spotlight.close() : spotlight.open();
    } else if (e.key === "Escape" && document.body.classList.contains("recruiter-on")) {
      setRecruiter(false);
    }
  });

  /* ---------------- Recruiter mode ---------------- */
  const rec = $("#recruiter");
  function buildRecruiter() {
    const expFact = D.facts.find((f) => /experience/i.test(f.label));
    const techCount = new Set(Object.values(D.skills).flat()).size;
    const stats = [
      [expFact ? expFact.value : `${D.experience.length} roles`, "Professional experience"],
      [D.projects.length, "Projects shipped"],
      [`${techCount}+`, "Technologies"],
      [D.education.length, "Degrees & certifications"],
    ];
    const NAV = [["r-about", "About"], ["r-skills", "Skills"], ["r-projects", "Projects"], ["r-experience", "Experience"], ["r-education", "Education"]];
    const head = (n, id, title) => `<div class="r-sec-head"><span class="r-num">${n}</span><h2>${title}</h2></div>`;
    const ext = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ${svg("arrow", 2)}</a>`;

    rec.innerHTML = `
      <header class="r-bar">
        <a class="r-brand" href="#r-top" data-target="r-top">
          <span class="r-mono">${esc(initials)}</span>
          <span><b>${esc(D.name)}</b><small>${esc(D.role)}</small></span>
        </a>
        <nav class="r-nav" aria-label="Sections">${NAV.map(([id, l]) => `<a href="#${id}" data-target="${id}">${l}</a>`).join("")}</nav>
        <div class="r-actions">
          <button class="r-btn ghost" id="r-back" title="Back to the interactive 3D desktop">${svg("spark", 2)}<span>3D view</span></button>
          <button class="r-btn primary" data-action="cv">${svg("download", 2)}<span>Download CV</span></button>
        </div>
      </header>

      <main class="r-wrap" id="r-top">
        <section class="r-hero">
          <div class="r-hero-main">
            ${D.available ? `<span class="r-avail"><i></i>Available for new opportunities</span>` : ""}
            <h1>${esc(D.name)}</h1>
            <p class="r-role">${esc(D.role)}</p>
            <p class="r-lead">${esc(D.tagline)}</p>
            <div class="r-cta">
              <a class="r-btn primary lg" href="mailto:${esc(D.email)}">${svg("mail", 2)} Get in touch</a>
              <button class="r-btn lg" data-action="cv">${svg("download", 2)} Download CV</button>
            </div>
            <ul class="r-meta">
              <li>${svg("pin")} ${esc(D.location)}</li>
              <li>${svg("mail")} <a href="mailto:${esc(D.email)}">${esc(D.email)}</a></li>
              ${D.socials.map((s) => `<li>${svg("link")} <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("")}
            </ul>
          </div>
          <aside class="r-card">
            <div class="r-avatar">${D.photo ? `<img src="${esc(D.photo)}" alt="${esc(D.name)}">` : esc(initials)}</div>
            <dl>${D.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}</dl>
          </aside>
        </section>

        <section class="r-stats r-reveal">${stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</section>

        <section class="r-sec r-reveal" id="r-about">
          ${head("01", "r-about", "About")}
          <div class="r-about">${D.bio.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        </section>

        <section class="r-sec r-reveal" id="r-skills">
          ${head("02", "r-skills", "Skills")}
          <div class="r-skill-grid">${Object.entries(D.skills).map(([g, l]) => `
            <div class="r-skill"><h3>${esc(g)}</h3><ul class="r-pills">${l.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}
          </div>
        </section>

        <section class="r-sec r-reveal" id="r-projects">
          ${head("03", "r-projects", "Selected projects")}
          <div class="r-proj-grid">${D.projects.map((p) => `
            <article class="r-proj" style="--c1:${p.colors[0]};--c2:${p.colors[1]}">
              <div class="r-proj-band"></div>
              <div class="r-proj-body">
                <div class="r-proj-top"><h3>${esc(p.name)}</h3><small>${esc(p.year)}</small></div>
                <p class="r-proj-tag">${esc(p.tagline)}</p>
                <p class="r-proj-role">${esc(p.role)}</p>
                <p class="r-desc">${esc(p.description)}</p>
                <ul class="r-hl">${p.highlights.slice(0, 3).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
                <ul class="r-pills sm">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
                ${p.live || p.github ? `<div class="r-links">${p.live ? ext(p.live, "Live demo") : ""}${p.github ? ext(p.github, "Source code") : ""}</div>` : ""}
              </div>
            </article>`).join("")}
          </div>
        </section>

        <section class="r-sec r-reveal" id="r-experience">
          ${head("04", "r-experience", "Experience")}
          <div class="r-xp-list">${D.experience.map((x) => `
            <div class="r-xp">
              <div class="r-xp-when">${esc(x.period)}<small>${esc(x.location)}</small></div>
              <div class="r-xp-what">
                <h3>${esc(x.role)}</h3>
                <p class="r-org">${esc(x.org)}</p>
                <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
              </div>
            </div>`).join("")}
          </div>
        </section>

        <section class="r-sec r-reveal" id="r-education">
          ${head("05", "r-education", "Education & certifications")}
          <div class="r-edu-grid">${D.education.map((e) => `
            <div class="r-edu-card">
              <span class="r-edu-ico">${svg(/certif|aws|award|course/i.test(e.title + e.org) ? "award" : "cap")}</span>
              <div><h3>${esc(e.title)}</h3><p>${esc(e.org)}</p><small>${esc(e.period)}</small></div>
            </div>`).join("")}
          </div>
        </section>

        <section class="r-final r-reveal">
          <h2>Let's work together</h2>
          <p>${D.available ? "I'm open to full-stack roles and interesting projects." : "I'm always happy to talk about interesting projects."} The quickest way to reach me is by email.</p>
          <div class="r-cta">
            <a class="r-btn primary lg" href="mailto:${esc(D.email)}">${svg("mail", 2)} ${esc(D.email)}</a>
            ${D.socials.slice(0, 2).map((s) => `<a class="r-btn lg" href="${esc(s.url)}" target="_blank" rel="noopener">${svg("link", 2)} ${esc(s.label)}</a>`).join("")}
          </div>
        </section>

        <footer class="r-foot">
          <span>© ${new Date().getFullYear()} ${esc(D.name)}</span>
          <button id="r-back2">${svg("spark", 2)} View the interactive 3D version</button>
        </footer>
      </main>`;

    $("#r-back", rec).onclick = () => setRecruiter(false);
    $("#r-back2", rec).onclick = () => setRecruiter(false);

    // Smooth in-page navigation without touching the #recruiter URL
    $$("[data-target]", rec).forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const t = document.getElementById(a.dataset.target);
        if (a.dataset.target === "r-top") rec.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        else t?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      })
    );

    // Reveal sections on scroll, highlight the current one in the nav, shadow on the bar
    const bar = $(".r-bar", rec);
    const links = $$(".r-nav a", rec);
    const reveal = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); reveal.unobserve(en.target); }
    }), { root: rec, threshold: 0.08 });
    $$(".r-reveal", rec).forEach((s) => reveal.observe(s));
    const spy = () => {
      bar.classList.toggle("scrolled", rec.scrollTop > 8);
      let cur = "";
      NAV.forEach(([id]) => { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < 140) cur = id; });
      links.forEach((l) => l.classList.toggle("on", l.dataset.target === cur));
    };
    rec.onscroll = spy;
    requestAnimationFrame(spy); // after the page is shown, so positions are real
  }
  function setRecruiter(on) {
    if (on && rec.hidden) {
      buildRecruiter();
      rec.hidden = false;
      rec.scrollTop = 0;
      document.body.classList.add("recruiter-on");
      Scene3D.setPaused(true);
      if (location.hash !== "#recruiter") history.replaceState(null, "", "#recruiter");
    } else if (!on && !rec.hidden) {
      rec.hidden = true;
      document.body.classList.remove("recruiter-on");
      Scene3D.setPaused(false);
      history.replaceState(null, "", location.pathname + location.search);
    }
  }
  function downloadCV() {
    if (D.resumeUrl) {
      const a = document.createElement("a");
      a.href = D.resumeUrl;
      a.download = "";
      a.click();
      return;
    }
    // No PDF yet: print the clean recruiter page ("Save as PDF" in the print dialog).
    const wasOn = !rec.hidden;
    setRecruiter(true);
    setTimeout(() => {
      window.print();
      if (!wasOn) setRecruiter(false);
    }, 150);
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    const bootEl = $("#boot"), log = $(".boot-log", bootEl), bar = $(".boot-bar i", bootEl);
    // A shared #recruiter link goes straight to the one-page view, with no boot animation.
    if (location.hash === "#recruiter") { bootEl.style.transition = "none"; }
    const quick = sessionStorage.getItem("booted") === "1" || reduced || location.hash === "#recruiter";
    const lines = [
      `<span class="hl">devOS 2.6</span> · kernel ${D.handle}-fullstack`,
      `<span class="ok">[  OK  ]</span> Mounting /home/${esc(D.handle)}`,
      `<span class="ok">[  OK  ]</span> Loading modules: react, node, postgres, docker`,
      `<span class="ok">[  OK  ]</span> Indexing ${D.projects.length} projects`,
      `<span class="ok">[  OK  ]</span> Initialising 3D renderer`,
      `<span class="ok">[  OK  ]</span> Brewing coffee ☕`,
      `<span class="ok">[  OK  ]</span> Starting window manager`,
    ];
    let i = 0, finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      sessionStorage.setItem("booted", "1");
      bar.style.width = "100%";
      bootEl.classList.add("done");
      document.body.classList.add("booted");
      $("#os").removeAttribute("aria-hidden");
      Scene3D.flyIn();
      setTimeout(() => bootEl.remove(), 900);
      typeRoles();
      if (location.hash === "#recruiter") setRecruiter(true);
      setTimeout(() => toast("terminal", "Welcome to my portfolio 👋", "Open an app, drag the windows, or type 'help' in the Terminal."), 1400);
      removeEventListener("keydown", skip);
      removeEventListener("pointerdown", skip);
    };
    const skip = () => finish();
    addEventListener("keydown", skip);
    addEventListener("pointerdown", skip);
    if (quick) { log.innerHTML = lines.join("\n"); setTimeout(finish, 250); return; }
    const next = () => {
      if (finished) return;
      if (i < lines.length) {
        log.innerHTML += (i ? "\n" : "") + lines[i];
        i++;
        bar.style.width = (i / lines.length) * 100 + "%";
        setTimeout(next, 170 + Math.random() * 160);
      } else setTimeout(finish, 380);
    };
    setTimeout(next, 250);
  }
  boot();
})();
