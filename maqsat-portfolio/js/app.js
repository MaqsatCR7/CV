/* =====================================================================
   БЕТТЕРДІ ҚҰРАСТЫРУ. Мәтінді мұнда емес, js/data.js ішінде өзгерт.
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SITE;
  const page = document.body.dataset.page;
  // ескі about.html#skills сілтемесі жаңа бетке апарады
  if (page === "about" && location.hash === "#skills") location.replace("skills.html");
  const main = document.getElementById("page");

  if (!S) {
    main.innerHTML = '<div class="card error"><h2>js/data.js файлында қате бар</h2>' +
      "<p>Соңғы өзгертуіңді тексер: көбіне үтір немесе тырнақша қалып кетеді. Дәл жолын көру үшін F12 басып, Console ашыңыз.</p></div>";
    return;
  }

  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (a) => (Array.isArray(a) ? a.filter(Boolean) : []);
  const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9а-яәғқңөұүһі]+/gi, "-").replace(/^-|-$/g, "");
  const safeUrl = (u) => (/^\s*(javascript|data|vbscript):/i.test(u || "") ? "#" : u);

  /* ---------- Иконкалар ---------- */
  const svg = (d, extra) => '<svg viewBox="0 0 24 24" aria-hidden="true" ' + (extra || "") + ">" + d + "</svg>";
  const line = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const ICON = {
    logo: '<svg class="logo" viewBox="0 0 40 36" aria-hidden="true"><path d="M8 20 18 8" stroke="#4a6cf7" stroke-width="12" stroke-linecap="round"/><path d="M19 28 32 12" stroke="#1c33b8" stroke-width="12" stroke-linecap="round"/></svg>',
    arrow: svg('<path d="M4 12h15M13 5.5 19.5 12 13 18.5"/>', line + ' class="arrow"'),
    star: svg('<path fill="currentColor" d="m12 2.8 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3-5.6-3.1-5.6 3.1 1.2-6.3L3 9.4l6.3-.8Z"/>'),
    folder: svg('<path fill="currentColor" d="M3 6.5C3 5.4 3.9 4.5 5 4.5h4.3l2.2 2.5H19c1.1 0 2 .9 2 2v8.5c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2Z"/>'),
    bars: svg('<g fill="currentColor"><rect x="3" y="11" width="5" height="10" rx="1.5"/><rect x="9.5" y="3" width="5" height="18" rx="1.5"/><rect x="16" y="8" width="5" height="13" rx="1.5"/></g>'),
    home: svg('<path fill="currentColor" d="M12 3 3 10.5V20a1 1 0 0 0 1 1h5v-6h6v6h5a1 1 0 0 0 1-1v-9.500Z"/>'),
    starLine: svg('<path d="m12 3.5 2.5 5.4 5.9.7-4.4 4.1 1.2 5.9-5.2-2.9-5.2 2.9 1.2-5.9-4.4-4.1 5.9-.7Z"/>', line),
    grid: svg('<rect x="4" y="4" width="6.500" height="6.500" rx="1.8"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.8"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.8"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.8"/>', line),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="m4 7.500 8 6 8-6"/>', line),
    pin: svg('<path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>', line),
    menu: svg('<path class="m1" d="M4 7h16"/><path class="m2" d="M4 12h16"/><path class="m3" d="M4 17h16"/>', line),
    // жалпы иконкалар (брендтердің логотипі емес)
    send: svg('<path d="M21 4 3 11.5l7 2.5 2.5 7Z"/><path d="M10 14 21 4"/>', line),
    chat: svg('<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.3a2.5 2.5 0 0 1-1-2.2Z"/><path d="M8.5 10h.01M12 10h.01M15.500 10h.01"/>', line),
    code: svg('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"/>', line),
    target: svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>', line),
    pause: svg('<path fill="currentColor" d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/>'),
    play: svg('<path fill="currentColor" d="M8 5v14l11-7Z"/>')
  };

  /* ---------- Мәзір ---------- */
  const NAV = [
    { id: "home", name: "Home", href: "index.html" },
    { id: "about", name: "About", href: "about.html" },
    { id: "projects", name: "Projects", href: "projects.html" },
    { id: "skills", name: "Skills", href: "skills.html" },
    { id: "contact", name: "Contact", href: "contact.html" }
  ];
  const fullName = [S.surname, S.firstName].filter(Boolean).join(" ");
  const external = ' target="_blank" rel="noopener"';

  document.getElementById("site-header").innerHTML =
    '<a class="brand" href="index.html">' + ICON.logo + "<span>" + esc(S.brand) + "</span></a>" +
    '<nav class="menu" id="menu" aria-label="Main">' +
      NAV.map((n) => '<a data-nav="' + n.id + '" href="' + n.href + '">' + n.name + "</a>").join("") +
    "</nav>" +
    '<a class="btn dark talk" ' + (S.telegram ? 'href="' + esc(safeUrl(S.telegram)) + '"' + external : 'href="contact.html"') + ">Let's Talk " + ICON.arrow + "</a>" +
    '<button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu">' + ICON.menu + "</button>";

  const tabs = [["home", "Home", "index.html", ICON.home], ["projects", "Projects", "projects.html", ICON.starLine],
    ["skills", "Skills", "skills.html", ICON.grid], ["contact", "Contact", "contact.html", ICON.mail]];
  document.body.insertAdjacentHTML("beforeend",
    '<nav class="tabbar" aria-label="Quick">' + tabs.map((t) =>
      '<a data-nav="' + t[0] + '" href="' + t[2] + '">' + t[3] + "<span>" + t[1] + "</span></a>").join("") + "</nav>" +
    '<button class="motion" type="button"></button><div id="speech" role="status"></div>');

  function markNav() {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === page;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  const header = document.getElementById("site-header");
  const burger = header.querySelector(".burger");
  const setMenu = (open) => { header.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); };
  burger.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  document.addEventListener("click", (e) => { if (!header.contains(e.target) || e.target.closest(".menu a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  const motion = document.querySelector(".motion");
  const motionLabel = (on) => {
    motion.innerHTML = on ? ICON.pause : ICON.play;
    const t = on ? "Pause animation" : "Play animation";
    motion.title = t; motion.setAttribute("aria-label", t);
  };
  if (window.PixelWorld && window.PixelWorld.toggle) {
    motionLabel(window.PixelWorld.isPlaying());
    motion.addEventListener("click", () => motionLabel(window.PixelWorld.toggle()));
  } else motion.remove();

  /* ---------- Ортақ бөліктер ---------- */
  const head = (icon, title, extra) =>
    '<div class="card-head"><span class="badge">' + ICON[icon] + "</span><h2>" + esc(title) + "</h2>" + (extra || "") + "</div>";
  const more = (href, text) => '<a class="more" href="' + href + '">' + text + " " + ICON.arrow + "</a>";
  const picture = (p) => p.image
    ? '<img class="thumb" src="' + esc(safeUrl(p.image)) + '" alt="' + esc(p.title) + ' preview" referrerpolicy="no-referrer" ' +
      'data-art="' + esc(p.art || "") + '" data-scene="' + (Number(p.scene) || 1) + '">'
    : '<canvas class="thumb" data-art="' + esc(p.art || "") + '" data-scene="' + (Number(p.scene) || 1) + '" aria-hidden="true"></canvas>';
  // нақты сайты бар проекттің суретін басса, сайт ашылады
  const cover = (p) => p.link && p.link !== "#"
    ? '<a class="cover" href="' + esc(safeUrl(p.link)) + '"' + external + ' aria-label="Open ' + esc(p.title) + '">' + thumb(p) + "</a>"
    : thumb(p);
  const thumb = (p) => '<span class="shot">' + picture(p) + (p.badge ? '<span class="flag">' + esc(p.badge) + "</span>" : "") + "</span>";
  // "#" = әзірге бос сілтеме, "" = батырма жоқ
  const projectLink = (url, label, style) => {
    if (!url) return "";
    const soon = url === "#";
    return '<a class="btn small ' + style + (soon ? ' soon" data-soon title="Link coming soon" href="#"' : '" href="' + esc(safeUrl(url)) + '"' + external) +
      ">" + label + (soon ? "" : " " + ICON.arrow) + "</a>";
  };
  const skillIcon = (s) => {
    const i = String(s.icon || String(s.name).charAt(0));
    if (/\.(png|jpe?g|svg|webp|gif)$/i.test(i)) return '<img class="s-icon" src="' + esc(i) + '" alt="">';
    const letters = /^[A-Za-z0-9#+]{1,3}$/.test(i);
    return '<span class="s-icon' + (letters ? " letter" : "") + '"' + (letters ? ' style="background:' + esc(s.color || "#3a5bf0") + '"' : "") + ">" + esc(i) + "</span>";
  };

  /* ---------- Беттер ---------- */
  const pages = {
    home() {
      return '<section class="hero">' +
          '<p class="hello"><span class="wave">👋</span> ' + esc(S.hello) + "</p>" +
          "<h1><span>" + esc(S.surname) + '</span><span class="last">' + esc(S.firstName) + "</span></h1>" +
          '<p class="lead">' + esc(S.role) + (S.tagline ? "<br>" + esc(S.tagline) : "") + "</p>" +
          '<div class="actions"><a class="btn dark" href="projects.html">View Projects ' + ICON.arrow + "</a>" +
          '<a class="btn ghost" href="contact.html">Contact Me</a></div>' +
        "</section>" +
        '<div class="home-cards">' +
          '<article class="card about-card">' + head("star", "About Me") + "<p>" + esc(S.aboutShort) + "</p>" + more("about.html", "Learn More") + "</article>" +
          '<article class="card">' + head("folder", "My Projects", more("projects.html", "View All")) +
            '<div class="mini-grid">' + list(S.projects).slice(0, 4).map((p) =>
              '<a class="mini" href="projects.html#' + slug(p.title) + '">' + thumb(p) + "<strong>" + esc(p.title) + "</strong><small>" + esc(p.category) + "</small></a>").join("") +
            "</div></article>" +
          '<article class="card skills-card">' + head("bars", "Skills") + "<ul>" +
            list(S.homeSkills).map((s) => "<li" + (s.learning ? ' class="learning"' : "") + ">" + skillIcon(s) + "<span>" + esc(s.name) + "</span></li>").join("") +
          "</ul></article>" +
        "</div>";
    },

    about() {
      return '<div class="page-head"><h1>' + esc(S.aboutTitle) + "</h1>" +
          '<nav class="anchors" aria-label="On this page"><a href="#about">About</a><a href="#goals">' + esc(S.goalsTitle) + '</a></nav></div>' +
        '<div class="two about-grid">' +
            '<article class="card" id="about">' + head("star", fullName) +
              (S.photo ? '<img class="photo" src="' + esc(S.photo) + '" alt="' + esc(fullName) + '">' : "") +
              list(S.aboutText).map((t) => "<p>" + esc(t) + "</p>").join("") +
              '<div class="chips interests">' + list(S.interests).map((i) => "<span>" + esc(i) + "</span>").join("") + "</div>" +
            "</article>" +
            '<article class="card" id="goals">' + head("target", S.goalsTitle) +
              '<ul class="goals">' + list(S.goals).map((g) => "<li>" + esc(g) + "</li>").join("") + "</ul>" +
              (list(S.learnNext).length ? '<h3 class="sub">What I want to learn</h3><div class="chips learning">' +
                list(S.learnNext).map((i) => "<span>" + esc(i) + "</span>").join("") + "</div>" : "") +
            "</article>" +
          '<div class="stack">' +
            '<article class="card">' + head("folder", "Journey") + '<ol class="journey">' +
              list(S.journey).map((j) => "<li><h3>" + esc(j.title) + '</h3><p class="meta"><b>' + esc(j.place) + "</b><span>" + esc(j.time) + "</span></p><p>" + esc(j.text) + "</p></li>").join("") +
            "</ol></article>" +
            '<article class="card">' + head("pin", "Languages") + '<dl class="langs">' +
              list(S.languages).map((l) => "<div><dt>" + esc(l.name) + "</dt><dd>" + esc(l.level) + "</dd></div>").join("") +
            "</dl></article>" +
          "</div>" +
        "</div>";
    },

    skills() {
      return '<div class="page-head"><h1>' + esc(S.skillsTitle || "My skills") + "</h1></div>" +
        '<div class="skill-grid">' + list(S.skillGroups).map((g) =>
          '<article class="card' + (g.learning ? " wide" : "") + '">' + head(g.learning ? "target" : "bars", g.title) +
            '<div class="chips' + (g.learning ? " learning" : "") + '">' +
            list(g.items).map((i) => "<span>" + esc(i) + "</span>").join("") + "</div></article>").join("") +
        "</div>";
    },

    projects() {
      const cats = ["All"].concat([...new Set(list(S.projects).map((p) => p.category))]);
      return '<div class="page-head"><h1>My projects</h1>' +
          '<div class="filters" role="group" aria-label="Filter">' + cats.map((c, i) =>
            '<button type="button" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>").join("") + "</div></div>" +
        '<div class="project-grid">' + list(S.projects).map((p) => {
          const links = projectLink(p.code, "GitHub", "ghost") + projectLink(p.link, "View site", "dark");
          return '<article class="card project" id="' + slug(p.title) + '" data-cat="' + esc(p.category) + '">' + cover(p) +
            '<div class="project-body"><h2>' + esc(p.title) + '</h2><p class="cat">' + esc(p.category) + "</p><p>" + esc(p.text) + "</p>" +
            '<div class="chips">' + list(p.tags).map((t) => "<span>" + esc(t) + "</span>").join("") + "</div>" +
            (links ? '<div class="actions">' + links + "</div>" : "") + "</div></article>";
        }).join("") + "</div>";
    },

    contact() {
      const way = (url, icon, name, sub, cls, newTab) => url
        ? '<li><a class="way ' + cls + '" href="' + esc(safeUrl(url)) + '"' + (newTab ? external : "") + ">" +
          '<span class="way-icon">' + ICON[icon] + "</span><span><b>" + name + "</b><small>" + esc(sub) + "</small></span>" + ICON.arrow + "</a></li>"
        : "";
      const short = (u) => String(u).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
      return '<div class="page-head"><h1>' + esc(S.contactTitle) + "</h1><p>" + esc(S.contactText) + "</p></div>" +
        '<div class="two contact">' +
          '<article class="card">' + head("mail", "Reach me") +
            '<ul class="ways">' +
              way(S.telegram, "send", "Telegram", S.telegramHandle || short(S.telegram), "primary", true) +
              way(S.whatsapp, "chat", "WhatsApp", S.whatsappNumber || short(S.whatsapp), "", true) +
              (S.email ? way("mailto:" + S.email, "mail", "Email", S.email, "", false) +
                '<li><button type="button" class="btn ghost small" id="copy">Copy email</button></li>' : "") +
              way(S.github, "code", "GitHub", short(S.github || ""), "", true) +
              list(S.socials).filter((s) => s.url).map((s) => way(s.url, "arrow", esc(s.name), short(s.url), "", true)).join("") +
            "</ul>" +
            (S.location ? '<p class="where">' + ICON.pin + esc(S.location) + "</p>" : "") +
          "</article>" +
          '<article class="card">' + head("star", "Send a message") +
            '<form id="form"><label>Your name<input name="name" required autocomplete="name"></label>' +
            '<label>Your email<input name="email" type="email" required autocomplete="email"></label>' +
            '<label>Message<textarea name="message" rows="5" required></textarea></label>' +
            '<div class="actions"><button class="btn dark" type="submit">' + (S.formEndpoint ? "Send message " : "Write email ") + ICON.arrow + "</button>" +
            (S.telegram ? '<button class="btn ghost" type="button" id="via-telegram">' + ICON.send + " Send via Telegram</button>" : "") + "</div>" +
            '<p class="note" id="note" role="status">Telegram needs only your name and message.</p></form>' +
          "</article>" +
        "</div>";
    }
  };

  main.innerHTML = (pages[page] || pages.home)();
  if (page !== "home") document.title = document.title.split(" | ")[0] + " | " + fullName;
  else document.title = fullName + " | " + S.brand;
  markNav();

  const paint = (c) => window.PixelWorld && window.PixelWorld.thumbnail(c, +c.dataset.scene, c.dataset.art);
  document.querySelectorAll("canvas[data-scene]").forEach(paint);
  // интернет жоқ не сілтеме бұзылса, пиксель сурет шығады
  document.querySelectorAll("img.thumb").forEach((img) => {
    const fallback = () => {
      const c = document.createElement("canvas");
      c.className = "thumb"; c.dataset.art = img.dataset.art; c.dataset.scene = img.dataset.scene;
      c.setAttribute("aria-hidden", "true");
      img.replaceWith(c); paint(c);
    };
    if (img.complete && !img.naturalWidth) fallback(); else img.addEventListener("error", fallback, { once: true });
  });

  document.querySelectorAll("[data-soon]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    const label = a.dataset.label || (a.dataset.label = a.textContent.trim());
    a.textContent = "Coming soon";
    clearTimeout(a.timer);
    a.timer = setTimeout(() => { a.textContent = label; }, 1500);
  }));

  /* ---------- Хэшке өту (#skills, #project) ---------- */
  function goHash() {
    markNav();
    if (!location.hash) return;
    let el = null;
    try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
    if (!el) return;
    el.scrollIntoView({ block: "start" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  }
  window.addEventListener("hashchange", goHash);
  if (location.hash) requestAnimationFrame(goHash);

  /* ---------- Проект фильтрі ---------- */
  document.querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => {
    const f = b.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    document.querySelectorAll(".project").forEach((p) => { p.hidden = f !== "All" && p.dataset.cat !== f; });
  }));

  /* ---------- Байланыс формасы ---------- */
  const copy = document.getElementById("copy");
  if (copy) copy.addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(S.email); ok = true; }
    catch (e) {
      const t = document.createElement("textarea");
      t.value = S.email; document.body.appendChild(t); t.select();
      ok = document.execCommand("copy"); t.remove();
    }
    copy.textContent = ok ? "Email copied" : "Select the address to copy it";
    setTimeout(() => { copy.textContent = "Copy email"; }, 2000);
  });

  const form = document.getElementById("form");

  const viaTelegram = document.getElementById("via-telegram");
  if (viaTelegram) viaTelegram.addEventListener("click", () => {
    const name = form.elements.name, message = form.elements.message, email = form.elements.email;
    const empty = [name, message].find((f) => !f.value.trim());
    const note = document.getElementById("note");
    if (empty) {
      note.textContent = "Add your name and message first.";
      empty.focus();
      return;
    }
    const text = "Hi! I'm " + name.value.trim() + ".\n\n" + message.value.trim() +
      (email.value.trim() ? "\n\nEmail: " + email.value.trim() : "");
    window.open(S.telegram.replace(/\/$/, "") + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    note.textContent = "Telegram opens in a new tab. Check the message there and press send.";
  });
  if (form) form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = new FormData(form), note = document.getElementById("note");
    if (!S.formEndpoint) {
      location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Portfolio message from " + d.get("name")) +
        "&body=" + encodeURIComponent(d.get("message") + "\n\n" + d.get("name") + "\n" + d.get("email"));
      note.textContent = "If your email app didn't open, copy the address and write to me directly.";
      return;
    }
    note.textContent = "Sending…";
    try {
      const r = await fetch(S.formEndpoint, { method: "POST", body: d, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset(); note.textContent = "Message sent. Thank you!";
    } catch (err) {
      note.textContent = "The message wasn't sent. Check your connection or email me directly.";
    }
  });
})();
