/* FischFFA – Website-Logik: Routing, Inhalte, Live-Daten (Serverstatus + Bestenliste) */
(() => {
  "use strict";

  const DISCORD = "https://discord.gg/Nxj9mgQF";

  /* ================================================================ Inhalte */

  const ROUTES = [
    { path: "/", label: "Start", title: "FischFFA – Minecraft Allrounder Realm", desc: "FischFFA – ein Cytooxien Realm mit KnockbackFFA, OnlyUp, Speedbridge und mehr." },
    { path: "/gamemodes", label: "Gamemodes", title: "Gamemodes – FischFFA", desc: "Alle Modi auf FischFFA." },
    { path: "/leaderboard", label: "Bestenliste", title: "Bestenliste – FischFFA", desc: "Die Top 10 auf FischFFA – live vom Server." },
    { path: "/regeln", label: "Regeln", title: "Regeln – FischFFA", desc: "Regeln für FischFFA und Discord." },
    { path: "/support", label: "Support", title: "Support – FischFFA", desc: "Hilfe und Tickets für FischFFA." },
    { path: "/team", label: "Team", title: "Team – FischFFA", desc: "Das Team hinter FischFFA." },
    { path: "/beitreten", label: "Beitreten", title: "Beitreten – FischFFA", desc: "So joinst du auf FischFFA." },
  ];

  const MODES = [
    { name: "KnockbackFFA", icon: "wind", short: "Schubs sie alle runter.",
      text: "Verschiedene Maps im Himmel, ein Kit mit Special Items und Events mitten im Kampf. Ziel: alle anderen runterschubsen.",
      tags: ["Maps im Himmel", "Special Kit", "Live Events"] },
    { name: "Speedbridge", icon: "bolt", short: "Werde der schnellste Bridger.",
      text: "Trainiere dein Bridging und jag deine Bestzeit.",
      tags: ["Bridge-Training", "Bestzeiten", "Präzision"] },
    { name: "Speedrun", icon: "timer", short: "Fokus auf Movement & Speed.",
      text: "Optimiere deinen Lauf, jeden Sprung, jede Bewegung – und werde wirklich schnell.",
      tags: ["Movement", "Parkour", "Bestzeiten"] },
    { name: "TNT Tag", icon: "flame", short: "Heiße Kartoffel mit TNT.",
      text: "Gib das tickende TNT weiter, bevor es bei dir explodiert.",
      tags: ["Party-Modus", "Schnelle Runden", "Spaß garantiert"] },
    { name: "OnlyUp", icon: "mountain", short: "Klettere bis ganz nach oben.",
      text: "Das größte OnlyUp auf den Realms. Geplantes 100€-Event und Streamer regelmäßig dabei.",
      tags: ["100€ Event geplant", "Streamer dabei", "Größtes OnlyUp"] },
    { name: "Lobby Spiele", icon: "controller", short: "Kleine Spiele für zwischendurch.",
      text: "Combo Trainer, TicTacToe gegen die KI und mehr Fun-Modes direkt aus der Lobby.",
      tags: ["Combo Trainer", "TicTacToe vs KI", "Fun Games"] },
  ];

  const STEPS = [
    { title: "Minecraft starten", text: "Mach Minecraft Java Edition auf." },
    { title: "Server hinzufügen", text: "Geh ins Multiplayer-Menü und füg cytooxien.de hinzu.", copy: "cytooxien.de" },
    { title: "Realms öffnen", text: "In der Cytooxien-Lobby auf den Realm-Bereich gehen." },
    { title: "FischFFA wählen", text: "FischFFA in der Liste suchen und draufklicken." },
    { title: "Loslegen", text: "Modus aussuchen und spielen." },
  ];

  const RULES = {
    game: [
      ["Kein Cheating", "Keine Hacks, KillAura, AutoClicker, Reach."],
      ["Kein Teaming", "In FFA spielt jeder für sich."],
      ["Keine Bugs abusen", "Bugs einfach beim Team melden."],
      ["Respektvoll bleiben", "Keine Beleidigungen im Chat."],
    ],
    discord: [
      ["Respekt", "Sei nett. Kein Hate."],
      ["Keine Werbung", "Werbung nur mit Erlaubnis."],
      ["Kein Spam", "Text, Emojis, Voice – kein Spam."],
      ["Richtige Kanäle", "Schreib im passenden Channel."],
      ["Voice fair", "Kein Soundboard-Spam, kein Trolling."],
      ["Kein NSFW", "Keine NSFW-, Gewalt- oder politischen Inhalte."],
      ["Keine Fake-Identität", "Gib dich nicht als jemand anderes aus."],
      ["Auf das Team hören", "Diskussionen bitte per DM."],
    ],
  };

  const TICKETS = [
    { title: "Frage", text: "Du hast eine Frage zum Server.", action: "Ticket öffnen", icon: "question" },
    { title: "Bug melden", text: "Was funktioniert nicht?", action: "Bug melden", icon: "bug" },
    { title: "Spieler melden", text: "Cheater oder Toxic gesehen?", action: "Report öffnen", icon: "flag" },
    { title: "Bewerbung", text: "Du willst ins Team?", action: "Bewerben", icon: "person-plus" },
  ];

  const FLOW = ["Geh auf unseren Discord.", "Öffne den Support-Kanal.", "Beschreib dein Anliegen kurz.", "Das Team meldet sich bei dir."];

  const TEAM = [
    { name: "Fischiix", role: "Owner", text: "Kümmert sich um alles.", icon: "crown" },
    { name: "Gritzelbritz", role: "Admin & Developer", text: "Denkt mit und codet.", icon: "code" },
    { name: "ElementIron", role: "Admin", text: "Hält den Laden am Laufen.", icon: "shield" },
    { name: "Fite_88", role: "Admin & Builder", text: "Baut und organisiert.", icon: "hammer" },
    { name: "Freeeedom", role: "Manager", text: "Organisiert alles.", icon: "sliders" },
    { name: "Babobastisch", role: "Discord Manager", text: "Macht den Discord.", icon: "bubble" },
    { name: "voiqz", role: "Community Manager", text: "Da für die Community.", icon: "people" },
  ];

  /* ================================================================ Hilfen */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const icon = (name, cls = "i") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* privat/blockiert */ } },
  };
  const nf = new Intl.NumberFormat("de-DE");
  const nfCompact = new Intl.NumberFormat("de-DE", { notation: "compact", maximumFractionDigits: 1 });
  const formatValue = (v) => (Math.abs(v) >= 1e6 ? nfCompact.format(v) : nf.format(Math.round(v * 100) / 100));
  const titleCase = (s) => String(s).toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
  const formatStand = (ms) =>
    new Date(ms).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) + " Uhr";

  /* ================================================================ Statische Inhalte rendern */

  function renderContent() {
    const navHtml = ROUTES.map((r) => `<a href="#${r.path}" data-path="${r.path}">${r.label}</a>`).join("");
    $$("[data-nav]").forEach((el) => (el.innerHTML = navHtml));
    $("[data-nav-list]").innerHTML = ROUTES.map((r) => `<li><a href="#${r.path}">${r.label}</a></li>`).join("");

    $$("[data-modes]").forEach((grid) => {
      const full = grid.dataset.modes === "full";
      grid.innerHTML = MODES.map((m) => `
        <article class="card mode-card reveal">
          <div class="tile">${icon(m.icon, "i i-l")}</div>
          <h3>${m.name}</h3>
          <p class="tagline">${m.short}</p>
          ${full ? `<p class="desc">${m.text}</p>` : ""}
          <p class="meta">${m.tags.join(" · ")}</p>
        </article>`).join("");
    });

    $("[data-steps]").innerHTML = STEPS.map((s, i) => `
      <li class="reveal">
        <span class="n">${i + 1}</span>
        <div>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
          ${s.copy ? `<button class="chip" type="button" data-copy="${s.copy}" aria-label="${s.copy} kopieren">${icon("copy", "i i-s")}<span>${s.copy}</span></button>` : ""}
        </div>
      </li>`).join("");

    $$("[data-rules]").forEach((list) => {
      list.innerHTML = RULES[list.dataset.rules].map(([t, d], i) => `
        <li><span class="n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("");
    });

    $("[data-tickets]").innerHTML = TICKETS.map((t) => `
      <article class="card ticket reveal">
        <div class="tile">${icon(t.icon, "i i-l")}</div>
        <h3>${t.title}</h3>
        <p class="tagline">${t.text}</p>
        <a class="more" href="${DISCORD}" target="_blank" rel="noopener noreferrer">${t.action}${icon("chevron")}</a>
      </article>`).join("");

    $("[data-flow]").innerHTML = FLOW.map((s, i) => `<li><span class="n">Schritt ${i + 1}</span>${s}</li>`).join("");

    $("[data-team]").innerHTML = TEAM.map((m) => `
      <article class="card reveal">
        <div class="member">
          <div class="avatar" data-initials="${esc(m.name.replace(/[^a-z]/gi, "").slice(0, 2).toUpperCase())}">
            <img src="assets/heads/${encodeURIComponent(m.name.toLowerCase())}.png" width="60" height="60" alt="" loading="lazy">
          </div>
          <div>
            <h3>${m.name}</h3>
            <p class="role">${icon(m.icon, "i i-s")}${m.role}</p>
          </div>
        </div>
        <p class="desc">${m.text}</p>
      </article>`).join("");

    // Fehlende Spielerköpfe -> Initialen
    $$(".avatar img").forEach((img) => img.addEventListener("error", () => {
      const box = img.parentElement;
      box.textContent = box.dataset.initials;
    }, { once: true }));

    $("[data-year]").textContent = new Date().getFullYear();
  }

  /* ================================================================ Router */

  function route() {
    const path = (location.hash.replace(/^#/, "") || "/").replace(/\/+$/, "") || "/";
    const known = ROUTES.find((r) => r.path === path);
    const pageKey = known ? path : "404";
    $$(".page").forEach((p) => p.classList.toggle("is-active", p.dataset.page === pageKey));
    $$("[data-path]").forEach((a) => {
      if (a.dataset.path === path) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.title = known ? known.title : "Seite nicht gefunden – FischFFA";
    const meta = $('meta[name="description"]');
    if (meta && known) meta.setAttribute("content", known.desc);
    toggleMenu(false);
    window.scrollTo({ top: 0, behavior: "instant" });
    observeReveals();
    if (path === "/leaderboard") requestAnimationFrame(positionIndicator);
  }

  /* ================================================================ Menü (mobil) */

  const toggle = $(".nav-toggle");
  const menu = $("#menu");
  function toggleMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    toggle.innerHTML = icon(open ? "close" : "menu");
  }
  toggle.addEventListener("click", () => toggleMenu(menu.hidden));
  window.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { toggleMenu(false); toggle.focus(); } });

  /* ================================================================ Einblenden beim Scrollen */

  let io;
  function observeReveals() {
    const items = $$(".page.is-active .reveal:not(.is-in)");
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  }

  /* ================================================================ IP kopieren */

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn || btn.classList.contains("is-done")) return;
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = Object.assign(document.createElement("textarea"), { value, style: "position:fixed;opacity:0" });
      document.body.append(ta); ta.select();
      try { document.execCommand("copy"); } catch { /* ignorieren */ }
      ta.remove();
    }
    const original = btn.innerHTML;
    btn.classList.add("is-done");
    btn.innerHTML = `${icon("check", "i i-s")}<span>Kopiert</span>`;
    setTimeout(() => { btn.innerHTML = original; btn.classList.remove("is-done"); }, 1600);
  });

  /* ================================================================ Live-Daten */

  const BASE_INTERVAL = 10_000;
  const MAX_INTERVAL = 60_000;
  const TIMEOUT = 6_000;
  const CACHE_KEY = "fischffa.live.v1";
  const TAB_KEY = "fischffa.tab";

  const live = {
    url: resolveLiveUrl(),
    failures: 0,
    timer: null,
    data: null,          // letzte erfolgreiche Antwort
    reachable: null,     // null = noch unbekannt
    selected: store.get(TAB_KEY),
    lastValues: new Map(),
    playersShown: null,
  };

  function resolveLiveUrl() {
    const configured = document.documentElement.dataset.liveUrl;
    // Nur lokal: ?live=<url> erlaubt Tests gegen einen lokalen Worker.
    const local = ["localhost", "127.0.0.1"].includes(location.hostname);
    const override = local ? new URLSearchParams(location.search).get("live") : null;
    return override || configured;
  }

  async function poll() {
    clearTimeout(live.timer);
    const ctrl = new AbortController();
    const kill = setTimeout(() => ctrl.abort(), TIMEOUT);
    try {
      const res = await fetch(live.url, { signal: ctrl.signal, cache: "no-store", credentials: "omit" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (!data || !data.server || !data.leaderboard) throw new Error("Ungültige Antwort");
      // Worker ohne Leaderboard (z. B. frisch eingerichtet): letzten bekannten Stand weiter zeigen
      if (!data.leaderboard.categories.length) {
        const cached = live.data || store.get(CACHE_KEY);
        if (cached && cached.leaderboard) data.leaderboard = cached.leaderboard;
      }
      live.data = data;
      live.reachable = true;
      live.failures = 0;
      if (data.leaderboard.categories.length) store.set(CACHE_KEY, data);
    } catch {
      live.reachable = false;
      live.failures++;
      if (!live.data) live.data = store.get(CACHE_KEY);
    } finally {
      clearTimeout(kill);
    }
    renderLive();
    schedule();
  }

  function schedule() {
    clearTimeout(live.timer);
    if (document.hidden) return; // pausiert, bis der Tab wieder sichtbar ist
    const delay = live.failures ? Math.min(MAX_INTERVAL, BASE_INTERVAL * 2 ** (live.failures - 1)) : BASE_INTERVAL;
    live.timer = setTimeout(poll, delay);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) poll();
    else clearTimeout(live.timer);
  });

  function renderLive() {
    const server = live.data && live.data.server;
    const online = live.reachable === true && !!server && server.online;
    const state = live.reachable === null ? "loading" : online ? "online" : "offline";
    const players = online ? server.players : 0;

    // Status-Pille
    $$("[data-status]").forEach((el) => {
      el.dataset.state = state;
      const text = $("[data-status-text]", el);
      if (state === "online") text.innerHTML = `<strong class="tabular">${nf.format(players)}</strong> Spieler online`;
      else if (state === "offline") text.innerHTML = `<strong>Offline</strong>`;
    });

    // Große Zahl auf der Startseite
    const big = $("[data-players]");
    const label = $("[data-players-label]");
    if (state === "online") {
      countTo(big, players);
      label.textContent = "Spieler auf FischFFA";
    } else if (state === "offline") {
      big.textContent = "–";
      live.playersShown = null;
      label.textContent = "Server ist gerade offline";
    }

    renderBoard();
  }

  function countTo(el, target) {
    const from = live.playersShown;
    live.playersShown = target;
    if (from === null || from === target || reduceMotion.matches) { el.textContent = nf.format(target); return; }
    const start = performance.now();
    const dur = 500;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = nf.format(Math.round(from + (target - from) * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------------- Bestenliste */

  const tabs = $("[data-tabs]");
  const board = $("[data-board]");
  const indicator = $(".seg-indicator");

  function categories() {
    return (live.data && live.data.leaderboard && live.data.leaderboard.categories) || [];
  }

  function renderBoard() {
    const cats = categories();
    const ids = cats.map((c) => c.id).join("|");
    if (tabs.dataset.ids !== ids) buildTabs(cats);
    if (!cats.find((c) => c.id === live.selected)) live.selected = cats[0] ? cats[0].id : null;
    syncTabs();

    const current = cats.find((c) => c.id === live.selected);
    board.innerHTML = rowsHtml(current, 10, true);

    // Vorschau auf der Startseite: erste Kategorie, Top 3
    const first = cats[0];
    $("[data-preview-title]").textContent = first ? titleCase(first.label) : "Kills";
    $("[data-preview-board]").innerHTML = rowsHtml(first, 3, false);

    // Stand / Verbindungszustand
    const stand = $("[data-board-stand]");
    const updatedAt = live.data && live.data.leaderboard && live.data.leaderboard.updatedAt;
    if (live.reachable === null) stand.textContent = "Lade Bestenliste …";
    else if (!updatedAt) stand.textContent = live.reachable ? "Noch keine Daten vom Server." : "Server offline – keine Daten verfügbar.";
    else if (live.reachable && live.data.server.online) stand.textContent = "Stand: " + formatStand(updatedAt);
    else stand.textContent = "Server offline · Stand: " + formatStand(updatedAt);
  }

  function rowsHtml(category, limit, track) {
    if (!category) {
      return `<p class="board-empty">${live.reachable === null ? "Lade …" : "Noch keine Einträge."}</p>`;
    }
    if (!category.entries.length) return `<p class="board-empty">Noch keine Einträge.</p>`;
    const heads = (live.data && live.data.leaderboard && live.data.leaderboard.heads) || {};
    return category.entries.slice(0, limit).map((e) => {
      const key = category.id + ":" + e.uuid;
      const changed = track && live.lastValues.has(key) && live.lastValues.get(key) !== e.value;
      if (track) live.lastValues.set(key, e.value);
      // Köpfe liefert das Plugin direkt aus dem Skin (kein Fremddienst, kein Steve-Ersatz).
      // Solange für einen Spieler noch keiner geladen ist, steht ein neutraler Platzhalter mit Anfangsbuchstabe.
      const head = /^[A-Za-z0-9+/=]+$/.test(heads[e.uuid] || "") ? heads[e.uuid] : "";
      const avatar = head
        ? `<img class="head" src="data:image/png;base64,${head}" width="40" height="40" alt="">`
        : `<span class="head head-empty" aria-hidden="true">${esc((e.name || "?").charAt(0).toUpperCase())}</span>`;
      return `
        <div class="row${changed ? " is-updated" : ""}" data-rank="${e.rank}">
          <span class="rank">${e.rank}</span>
          ${avatar}
          <span class="name">${esc(e.name)}</span>
          <span class="value">${formatValue(e.value)}</span>
        </div>`;
    }).join("");
  }

  function buildTabs(cats) {
    tabs.dataset.ids = cats.map((c) => c.id).join("|");
    $$("button", tabs).forEach((b) => b.remove());
    cats.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.dataset.id = c.id;
      b.style.setProperty("--c", c.color || "var(--accent)");
      b.innerHTML = `<span class="cat-dot" aria-hidden="true"></span>${esc(titleCase(c.label))}`;
      tabs.append(b);
    });
    tabs.hidden = cats.length === 0;
  }

  function syncTabs() {
    $$("button", tabs).forEach((b) => {
      const on = b.dataset.id === live.selected;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    positionIndicator();
  }

  function positionIndicator() {
    const active = $('button[aria-selected="true"]', tabs);
    if (!active || !active.offsetWidth) { indicator.style.width = "0"; return; }
    indicator.style.width = active.offsetWidth + "px";
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function select(id, focus) {
    if (id === live.selected) return;
    live.selected = id;
    store.set(TAB_KEY, id);
    syncTabs();
    if (focus) $(`button[data-id="${CSS.escape(id)}"]`, tabs).focus();
    if (reduceMotion.matches) { renderBoard(); return; }
    board.classList.add("is-switching");
    setTimeout(() => { renderBoard(); board.classList.remove("is-switching"); }, 160);
  }

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-id]");
    if (b) select(b.dataset.id, false);
  });
  tabs.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const buttons = $$("button[data-id]", tabs);
    const i = buttons.findIndex((b) => b.dataset.id === live.selected);
    const next = e.key === "Home" ? 0 : e.key === "End" ? buttons.length - 1
      : (i + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
    e.preventDefault();
    select(buttons[next].dataset.id, true);
  });
  window.addEventListener("resize", positionIndicator, { passive: true });

  /* ================================================================ Design: Auto / Hell / Dunkel */

  const THEME_KEY = "fischffa.theme";
  const themeSwitch = $("[data-theme-switch]");
  const themeThumb = $(".seg-indicator", themeSwitch);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
  let themeMode = "auto";

  function savedTheme() {
    try { const t = localStorage.getItem(THEME_KEY); return t === "light" || t === "dark" ? t : "auto"; } catch { return "auto"; }
  }

  function syncThemeColor() {
    const dark = themeMode === "dark" || (themeMode === "auto" && prefersDark.matches);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#000000" : "#ffffff");
  }

  function positionThumb() {
    const active = $('[aria-checked="true"]', themeSwitch);
    if (!active || !active.offsetWidth) return;
    themeThumb.style.width = active.offsetWidth + "px";
    themeThumb.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function applyTheme(mode, animate) {
    const root = document.documentElement;
    themeMode = mode;
    if (animate && !reduceMotion.matches) {
      root.classList.add("theme-anim");
      setTimeout(() => root.classList.remove("theme-anim"), 450);
    }
    if (mode === "auto") root.removeAttribute("data-theme");
    else root.dataset.theme = mode;
    $$("[data-theme-set]", themeSwitch).forEach((b) => {
      const on = b.dataset.themeSet === mode;
      b.setAttribute("aria-checked", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    positionThumb();
    syncThemeColor();
  }

  function chooseTheme(mode, focus) {
    if (mode === themeMode) return;
    try { if (mode === "auto") localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, mode); } catch { /* privat/blockiert */ }
    applyTheme(mode, true);
    if (focus) $(`[data-theme-set="${mode}"]`, themeSwitch).focus();
  }

  themeSwitch.addEventListener("click", (e) => {
    const b = e.target.closest("[data-theme-set]");
    if (b) chooseTheme(b.dataset.themeSet, false);
  });
  themeSwitch.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    const modes = $$("[data-theme-set]", themeSwitch).map((b) => b.dataset.themeSet);
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    e.preventDefault();
    chooseTheme(modes[(modes.indexOf(themeMode) + step + modes.length) % modes.length], true);
  });
  prefersDark.addEventListener("change", syncThemeColor);
  window.addEventListener("resize", positionThumb, { passive: true });

  /* ================================================================ Start */

  renderContent();
  applyTheme(savedTheme(), false);
  window.addEventListener("hashchange", route);
  route();
  live.data = store.get(CACHE_KEY); // sofort letzten bekannten Stand zeigen
  renderBoard();
  poll();
})();
