/* =============================================================
   Terminal app: a tiny shell over the portfolio content.
   window.mountTerminal(bodyElement, api) is called by os.js.
   ============================================================= */
window.mountTerminal = function (body, api) {
  const D = window.PORTFOLIO;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const link = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label || url)}</a>`;

  body.classList.add("term-body");
  body.innerHTML = `
    <div class="term">
      <div class="term-out" aria-live="polite"></div>
      <div class="term-line">
        <span class="term-prompt"></span>
        <input class="term-input" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Terminal command">
      </div>
    </div>`;
  const term = body.querySelector(".term");
  const out = body.querySelector(".term-out");
  const input = body.querySelector(".term-input");
  const promptEl = body.querySelector(".term-prompt");

  let cwd = "~";
  const history = [];
  let hIndex = 0;
  const setPrompt = () => (promptEl.innerHTML = `visitor@${esc(D.handle)}:<b>${cwd}</b>$`);
  setPrompt();

  const print = (html, cls = "") => {
    const row = document.createElement("div");
    row.className = "term-row " + cls;
    row.innerHTML = html;
    out.appendChild(row);
    out.scrollTop = out.scrollHeight;
  };

  const FILES = {
    "about.txt": () => D.bio.map(esc).join("\n\n"),
    "skills.json": () =>
      "{\n" + Object.entries(D.skills).map(([g, l]) =>
        `  <span class="t-cyan">"${esc(g)}"</span>: [${l.map((s) => `<span class="t-yellow">"${esc(s)}"</span>`).join(", ")}]`).join(",\n") + "\n}",
    "experience.log": () =>
      D.experience.map((x) => `<span class="t-dim">[${esc(x.period)}]</span> <span class="t-violet">${esc(x.role)}</span> @ ${esc(x.org)}\n${x.points.map((p) => "  · " + esc(p)).join("\n")}`).join("\n\n"),
    "contact.sh": () =>
      `<span class="t-dim">#!/bin/bash</span>\nemail=${link("mailto:" + D.email, D.email)}\n` +
      D.socials.map((s) => `${esc(s.label.toLowerCase().replace(/[^a-z]/g, ""))}=${link(s.url)}`).join("\n"),
    "resume.pdf": () => `<span class="t-err">cat: resume.pdf: binary file.</span> Try <span class="t-cyan">open resume</span>.`,
  };
  const DIRS = { projects: D.projects.map((p) => p.id) };

  const helpRows = [
    ["help", "show this list"],
    ["whoami", "who I am, in one line"],
    ["ls [projects]", "list files"],
    ["cat &lt;file&gt;", "read a file, e.g. cat about.txt"],
    ["cd &lt;dir&gt;", "change directory"],
    ["projects", "list my projects"],
    ["open &lt;app|project&gt;", "open a window, e.g. open skills"],
    ["skills", "show my tech stack"],
    ["contact", "how to reach me"],
    ["neofetch", "system info, devOS style"],
    ["recruiter", "switch to the one-page view"],
    ["sudo hire-me", "you know you want to"],
    ["clear · history · date · echo · exit", ""],
  ];

  const projectBy = (q) => {
    if (!q) return null;
    const n = parseInt(q, 10);
    if (!isNaN(n) && D.projects[n - 1]) return D.projects[n - 1];
    q = q.replace(/^projects\//, "").replace(/\/$/, "").toLowerCase();
    return D.projects.find((p) => p.id === q || p.name.toLowerCase() === q);
  };

  const neofetch = () => {
    const logo = [
      "     /\\      ",
      "    /  \\     ",
      "   / /\\ \\    ",
      "  / /  \\ \\   ",
      " / /____\\ \\  ",
      "/__________\\ ",
    ].join("\n");
    const rows = [
      [`<span class="t-cyan">${esc(D.handle)}</span>@<span class="t-cyan">devOS</span>`, ""],
      ["-----------------", ""],
      ["Name", D.name],
      ["Role", D.role],
      ["Location", D.location],
      ["Stack", Object.values(D.skills).flat().slice(0, 5).join(", ")],
      ["Projects", `${D.projects.length} shipped`],
      ["Uptime", D.facts.find((f) => /experience/i.test(f.label))?.value || "always learning"],
      ["Status", D.available ? "Open to opportunities ✓" : "Busy building"],
    ];
    const info = rows.map(([k, v]) => (v ? `<span class="t-violet">${esc(k)}</span>: ${esc(v)}` : k)).join("\n");
    const swatches = ["#67e8f9", "#a78bfa", "#f472b6", "#fde68a", "#4ade80", "#fb7185"].map((c) => `<span class="t-swatch" style="background:${c}"></span>`).join("");
    return `<div class="t-neo"><pre>${logo}</pre><div>${info}\n\n${swatches}</div></div>`;
  };

  const COMMANDS = {
    help: () => `<div class="t-grid">${helpRows.map(([c, d]) => `<span class="t-cyan">${c}</span><span class="t-dim">${d}</span>`).join("")}</div>`,
    whoami: () => `<span class="t-pink">${esc(D.name)}</span>, ${esc(D.role)}.\n${esc(D.tagline)}`,
    about: () => FILES["about.txt"]() + `\n\n<span class="t-dim">Tip: run</span> <span class="t-cyan">open about</span>`,
    ls: (args) => {
      const target = (args[0] || (cwd === "~" ? "" : "projects")).replace(/\/$/, "").replace(/^~\/?/, "");
      if (target === "projects") return DIRS.projects.map((p) => `<span class="t-cyan">${esc(p)}/</span>`).join("  ");
      if (target) return `<span class="t-err">ls: cannot access '${esc(target)}': No such directory</span>`;
      return `<span class="t-cyan">projects/</span>  ${Object.keys(FILES).join("  ")}`;
    },
    cd: (args) => {
      const t = (args[0] || "~").replace(/\/$/, "");
      if (t === "~" || t === ".." || t === "/") cwd = "~";
      else if (t === "projects" || t === "~/projects") cwd = "~/projects";
      else return `<span class="t-err">cd: ${esc(t)}: No such directory</span>`;
      setPrompt();
      return "";
    },
    cat: (args) => {
      const f = args[0];
      if (!f) return `<span class="t-err">cat: missing file name.</span> Try <span class="t-cyan">cat about.txt</span>`;
      if (FILES[f] && cwd === "~") return FILES[f]();
      const p = projectBy(f);
      if (p) return `<span class="t-pink">${esc(p.name)}</span>: ${esc(p.tagline)}\n${esc(p.description)}\n<span class="t-dim">stack:</span> ${p.tech.map(esc).join(", ")}\n<span class="t-dim">run</span> <span class="t-cyan">open ${esc(p.id)}</span> <span class="t-dim">for the full case study</span>`;
      return `<span class="t-err">cat: ${esc(f)}: No such file</span>`;
    },
    projects: () =>
      D.projects.map((p, i) => `<span class="t-dim">${String(i + 1).padStart(2, "0")}</span>  <span class="t-pink">${esc(p.name.padEnd(18))}</span> ${esc(p.tagline)}`).join("\n") +
      `\n\n<span class="t-dim">Open one with</span> <span class="t-cyan">open 1</span> <span class="t-dim">or</span> <span class="t-cyan">open ${esc(D.projects[0]?.id)}</span>`,
    skills: () => Object.entries(D.skills).map(([g, l]) => `<span class="t-violet">${esc(g.padEnd(15))}</span> ${l.map(esc).join(", ")}`).join("\n"),
    contact: () => FILES["contact.sh"]().replace(/^.*\n/, ""),
    open: (args) => {
      const t = (args[0] || "").toLowerCase().replace(/\.(app|txt|pdf|json|log|sh)$/, "");
      if (!t) return `<span class="t-err">open: what should I open?</span> Apps: ${api.apps.join(", ")}`;
      const alias = { cv: "resume", "about.txt": "about", "skills.json": "skills", "experience.log": "experience", "contact.sh": "contact" };
      if (api.open(alias[t] || t)) return `<span class="t-green">✓</span> Opening ${esc(alias[t] || t)}…`;
      const p = projectBy(t);
      if (p) { api.openProject(p.id); return `<span class="t-green">✓</span> Opening ${esc(p.name)}…`; }
      return `<span class="t-err">open: '${esc(t)}' not found.</span> Try <span class="t-cyan">projects</span> or <span class="t-cyan">help</span>`;
    },
    neofetch,
    recruiter: () => { setTimeout(api.recruiter, 300); return "Switching to recruiter mode…"; },
    resume: () => COMMANDS.open(["resume"]),
    date: () => new Date().toString(),
    echo: (args) => esc(args.join(" ")),
    history: () => history.map((h, i) => `<span class="t-dim">${String(i + 1).padStart(3)}</span>  ${esc(h)}`).join("\n"),
    clear: () => { out.innerHTML = ""; return null; },
    exit: () => { setTimeout(api.close, 200); return "logout"; },
    party: () => { api.party(); return `<span class="t-pink">✨ Party mode engaged. Look at the background.</span>`; },
    "hire-me": () => COMMANDS.sudo(["hire-me"]),
    sudo: (args) => {
      if (args[0] === "hire-me" || args.join(" ") === "hire me") {
        api.party();
        setTimeout(() => api.open("contact"), 1100);
        return `<span class="t-dim">[sudo] password for visitor: ********</span>\n<span class="t-green">✓ Access granted.</span>\n<span class="t-pink">Excellent decision.</span> Opening the contact form…`;
      }
      if (args[0] === "rm") return `<span class="t-err">Nice try. This portfolio is protected by vibes. 🛡️</span>`;
      return `<span class="t-err">visitor is not in the sudoers file. This incident will be reported.</span> <span class="t-dim">(try sudo hire-me)</span>`;
    },
    rm: () => `<span class="t-err">rm: permission denied. Let's keep things constructive. 🙂</span>`,
  };
  const ALIASES = { "?": "help", dir: "ls", cls: "clear", man: "help", hire: "hire-me", cv: "resume" };

  function run(raw) {
    const line = raw.trim();
    print(`<span class="term-prompt">${promptEl.innerHTML}</span> ${esc(line)}`);
    if (!line) return;
    history.push(line);
    hIndex = history.length;
    const [cmdRaw, ...args] = line.split(/\s+/);
    const cmd = ALIASES[cmdRaw.toLowerCase()] || cmdRaw.toLowerCase();
    const fn = COMMANDS[cmd];
    if (!fn) {
      const p = projectBy(cmdRaw);
      if (p) return print(COMMANDS.cat([p.id]));
      return print(`<span class="t-err">command not found: ${esc(cmdRaw)}</span>. Type <span class="t-cyan">help</span> to see what I can do.`);
    }
    const res = fn(args);
    if (res) print(res);
  }

  function complete() {
    const v = input.value;
    const parts = v.split(/\s+/);
    let pool;
    if (parts.length <= 1) pool = Object.keys(COMMANDS);
    else if (parts[0] === "open") pool = [...api.apps, ...D.projects.map((p) => p.id)];
    else if (parts[0] === "cat") pool = cwd === "~" ? Object.keys(FILES) : DIRS.projects;
    else if (parts[0] === "cd" || parts[0] === "ls") pool = ["projects", ".."];
    else return;
    const last = parts[parts.length - 1];
    const hits = pool.filter((p) => p.startsWith(last));
    if (hits.length === 1) {
      parts[parts.length - 1] = hits[0];
      input.value = parts.join(" ") + " ";
    } else if (hits.length > 1) {
      print(`<span class="term-prompt">${promptEl.innerHTML}</span> ${esc(v)}\n<span class="t-dim">${hits.map(esc).join("  ")}</span>`);
    }
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { run(input.value); input.value = ""; }
    else if (e.key === "Tab") { e.preventDefault(); complete(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (hIndex > 0) input.value = history[--hIndex]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); hIndex = Math.min(history.length, hIndex + 1); input.value = history[hIndex] || ""; }
    else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); out.innerHTML = ""; }
  });
  term.addEventListener("click", (e) => {
    if (!e.target.closest("a") && !window.getSelection().toString()) input.focus();
  });

  // Welcome
  print(neofetch());
  print(`Welcome! Type <span class="t-cyan">help</span> to see the commands, or try <span class="t-cyan">projects</span>, <span class="t-cyan">neofetch</span> and <span class="t-cyan">sudo hire-me</span>.\n<span class="t-dim">Tab completes, ↑ ↓ browse history.</span>`);
};
