/* =========================================================================
   SITE ENGINE  —  header/footer, theme, i18n, animations, renderers.
   No framework, no build. Progressive enhancement: content is in the HTML,
   this layer adds chrome and interactivity.
   ========================================================================= */
(function () {
  "use strict";

  /* ------------------------- small helpers ------------------------------ */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // pick language value from {en,es} or plain string
  function pick(v, lang) {
    if (v && typeof v === "object" && ("en" in v || "es" in v)) return v[lang] || v.en || v.es || "";
    return v == null ? "" : v;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* --------------------------- UI strings ------------------------------- */
  var UI = {
    "nav.home": { en: "Home", es: "Inicio" },
    "nav.about": { en: "About", es: "Sobre mí" },
    "nav.experience": { en: "Experience", es: "Experiencia" },
    "nav.projects": { en: "Projects", es: "Proyectos" },
    "nav.research": { en: "Research", es: "Investigación" },
    "nav.resume": { en: "Resume", es: "CV" },
    "nav.writing": { en: "Writing", es: "Escritura" },
    "nav.contact": { en: "Contact", es: "Contacto" },

    "common.viewProject": { en: "View project", es: "Ver proyecto" },
    "common.readMore": { en: "Read", es: "Leer" },
    "common.allProjects": { en: "All projects", es: "Todos los proyectos" },
    "common.getInTouch": { en: "Get in touch", es: "Contáctame" },
    "common.viewWork": { en: "View work", es: "Ver trabajo" },
    "common.downloadCv": { en: "Download CV", es: "Descargar CV" },
    "common.repo": { en: "Repository", es: "Repositorio" },
    "common.backProjects": { en: "Back to projects", es: "Volver a proyectos" },
    "common.backWriting": { en: "Back to writing", es: "Volver a escritura" },
    "common.draft": { en: "Draft · WIP", es: "Borrador · En curso" },
    "common.notFound": { en: "Not found", es: "No encontrado" },
    "common.toc": { en: "Sections", es: "Secciones" },
    "a11y.skip": { en: "Skip to content", es: "Saltar al contenido" },

    "proj.problem": { en: "Problem", es: "Problema" },
    "proj.context": { en: "Context & motivation", es: "Contexto y motivación" },
    "proj.data": { en: "Data", es: "Datos" },
    "proj.method": { en: "Methodology", es: "Metodología" },
    "proj.stack": { en: "Technologies", es: "Tecnologías" },
    "proj.results": { en: "Results & metrics", es: "Resultados y métricas" },
    "proj.limitations": { en: "Limitations", es: "Limitaciones" },
    "proj.map": { en: "Interactive map", es: "Mapa interactivo" },

    "footer.tagline": {
      en: "Economist working at the intersection of finance, data and research.",
      es: "Economista en la intersección de finanzas, datos e investigación."
    },
    "footer.rights": { en: "All rights reserved.", es: "Todos los derechos reservados." },
    "footer.built": { en: "Built from scratch · no templates.", es: "Hecho desde cero · sin plantillas." }
  };

  function tr(key, lang) { return UI[key] ? pick(UI[key], lang) : key; }

  /* --------------------------- state ------------------------------------ */
  var LANG_KEY = "jn-lang", THEME_KEY = "jn-theme";
  var lang = localStorage.getItem(LANG_KEY) || "es";  // Spanish by default
  if (lang !== "es") lang = "en";

  var reRenderers = []; // functions to re-run on language change

  /* --------------------------- theme ------------------------------------ */
  function getTheme() { return document.documentElement.getAttribute("data-theme") || "dark"; }
  function setTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem(THEME_KEY, mode);
    $$(".theme-toggle").forEach(function (b) {
      b.setAttribute("aria-label", mode === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  /* --------------------------- nav model -------------------------------- */
  /* Menu is intentionally lean (5 items). Research now lives inside About,
     the CV is a download button, and Writing stays hidden until the first
     real post — the .html pages still exist and work by direct link. */
  var NAV = [
    { key: "nav.home", href: "index.html" },
    { key: "nav.about", href: "about.html" },
    { key: "nav.experience", href: "experience.html" },
    { key: "nav.projects", href: "projects.html" },
    { key: "nav.contact", href: "contact.html" }
  ];
  function currentPage() {
    var p = location.pathname.split("/").pop();
    return p === "" ? "index.html" : p;
  }

  /* ------------------------ build header -------------------------------- */
  function buildHeader() {
    var host = $("#site-header");
    if (!host) return;
    var cur = currentPage();
    var links = NAV.map(function (n) {
      var active = (n.href === cur) ? ' aria-current="page"' : "";
      return '<li><a href="' + n.href + '" data-i18n="' + n.key + '"' + active + '>' + tr(n.key, lang) + "</a></li>";
    }).join("");

    host.innerHTML =
      '<div class="container"><nav class="nav" aria-label="Primary">' +
        '<a class="brand" href="index.html" aria-label="' + esc(SITE.name) + ' — home">' +
          '<span class="brand-mark">JÑ</span><span>' + esc(SITE.name) + "</span></a>" +
        '<ul class="nav-links">' + links + "</ul>" +
        '<div class="nav-tools">' +
          '<div class="lang-toggle" role="group" aria-label="Language">' +
            '<button type="button" data-lang="en" aria-pressed="' + (lang === "en") + '">EN</button>' +
            '<button type="button" data-lang="es" aria-pressed="' + (lang === "es") + '">ES</button>' +
          "</div>" +
          '<button type="button" class="icon-btn theme-toggle" aria-label="Toggle theme">' +
            '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>' +
            '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></svg>' +
          "</button>" +
          '<button type="button" class="nav-burger" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18"/></svg>' +
          "</button>" +
        "</div>" +
      "</nav></div>" +
      '<div class="mobile-menu" id="mobile-menu"><ul>' +
        NAV.map(function (n) {
          var active = (n.href === cur) ? ' aria-current="page"' : "";
          return '<li><a href="' + n.href + '" data-i18n="' + n.key + '"' + active + '>' + tr(n.key, lang) + "</a></li>";
        }).join("") +
      "</ul></div>";

    // wire tools
    $$(".theme-toggle").forEach(function (b) {
      b.addEventListener("click", function () { setTheme(getTheme() === "dark" ? "light" : "dark"); });
    });
    $$(".lang-toggle button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    var burger = $(".nav-burger"), menu = $("#mobile-menu");
    if (burger && menu) {
      burger.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", String(open));
      });
      $$("a", menu).forEach(function (a) {
        a.addEventListener("click", function () { menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("is-open")) {
          menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); burger.focus();
        }
      });
    }

    // scrolled state
    var header = host;
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------ build footer -------------------------------- */
  function buildFooter() {
    var host = $("#site-footer");
    if (!host) return;
    var links = [];
    if (SITE.github) links.push('<a href="' + esc(SITE.github) + '" target="_blank" rel="noopener">GitHub</a>');
    if (SITE.linkedin) links.push('<a href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>');
    if (SITE.email) links.push('<a href="mailto:' + esc(SITE.email) + '">Email</a>');

    host.innerHTML =
      '<div class="container"><div class="footer-grid">' +
        '<div><div class="f-brand">' + esc(SITE.name) + "</div>" +
          '<p data-i18n="footer.tagline">' + tr("footer.tagline", lang) + "</p></div>" +
        '<div class="footer-links">' + links.join("") + "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
        "<span>© " + new Date().getFullYear() + " " + esc(SITE.name) + " · <span data-i18n=\"footer.rights\">" + tr("footer.rights", lang) + "</span></span>" +
        '<span data-i18n="footer.built">' + tr("footer.built", lang) + "</span>" +
      "</div></div>";
  }

  /* --------------------------- i18n apply ------------------------------- */
  function applyStaticI18n() {
    document.documentElement.setAttribute("lang", lang);
    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (UI[key]) el.textContent = tr(key, lang);
    });
    // elements that carry both languages inline via data-en / data-es
    $$("[data-en]").forEach(function (el) {
      var val = el.getAttribute("data-" + lang);
      if (val != null) el.innerHTML = val;
    });
    $$(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    localStorage.setItem(LANG_KEY, lang);
    applyStaticI18n();
    reRenderers.forEach(function (fn) { try { fn(); } catch (e) {} });
  }

  /* ------------------------ scroll reveal ------------------------------- */
  function initReveal() {
    var els = $$("[data-reveal]");
    if (!els.length) return;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------ card spotlight ------------------------------ */
  function initSpotlight() {
    if (prefersReduced) return;
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  /* ---------------------------- marquee --------------------------------- */
  function initMarquee() {
    var track = $(".marquee-track");
    if (!track || track.dataset.doubled) return;
    track.innerHTML = track.innerHTML + track.innerHTML;
    track.dataset.doubled = "1";
  }

  /* ---------------------- page fade transition -------------------------- */
  function initPageTransitions() {
    if (prefersReduced) return;
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a");
      if (!a) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || a.target === "_blank" || a.hasAttribute("download")) return;
      if (a.host !== location.host || /^(mailto:|tel:)/.test(href)) return;
      e.preventDefault();
      document.body.style.transition = "opacity .2s var(--ease)";
      document.body.style.opacity = "0";
      setTimeout(function () { location.href = href; }, 180);
    });
    window.addEventListener("pageshow", function (ev) {
      if (ev.persisted) { document.body.style.opacity = "1"; }
    });
  }

  /* ======================= content renderers ============================ */

  function chipRow(arr) {
    return '<div class="chips">' + (arr || []).map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") + "</div>";
  }
  function wipBadge() { return '<span class="badge-wip">' + tr("common.draft", lang) + "</span>"; }

  /* skills marquee (home) */
  function renderMarquee() {
    var el = $("#skills-marquee");
    if (!el) return;
    el.innerHTML = '<div class="marquee-track"><span>' +
      SKILLS.focus.map(esc).join("</span><span>") + "</span></div>";
    initMarquee();
  }

  /* focus list / skills groups (about) */
  function renderSkillGroups() {
    var el = $("#skill-groups");
    if (!el) return;
    el.innerHTML = SKILLS.groups.map(function (g) {
      return '<div class="skill-group" data-reveal><h4>' + esc(pick(g.title, lang)) + "</h4>" + chipRow(g.items) + "</div>";
    }).join("");
    initReveal();
  }

  /* conceptual illustration (synthetic, decorative) for a project by index */
  function projArt(i) {
    var n = ((i % 4) + 4) % 4;
    var labels = [
      "FORECAST_MODEL", "PATTERN_SPACE", "EMPIRICAL_NOTEBOOK", "ANALYTICS_WORKSPACE"
    ];
    var caps = [
      "INPUT → MODEL → SCENARIO",
      "PATTERNS / NOT PREDICTIONS",
      "QUESTION → EVIDENCE → READING",
      "STRUCTURE / CLARITY / CONTEXT"
    ];
    var g;
    if (n === 0) {
      g = '<svg viewBox="0 0 500 150" aria-hidden="true">' +
        '<path d="M0 135 45 125 85 133 125 90 165 105 205 60 245 76 285 35 325 50 365 20 410 36 460 8" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<path d="M205 60 460 6 460 70 205 150Z" fill="currentColor" opacity=".10"/>' +
        '<path d="M205 60 460 34" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 6" fill="none"/></svg>';
    } else if (n === 1) {
      var dots = "";
      for (var j = 0; j < 40; j++) {
        dots += '<circle cx="' + (26 + (j * 67) % 450) + '" cy="' + (16 + (j * 37) % 118) + '" r="' + (3 + j % 4) + '" fill="currentColor" opacity="' + (0.25 + (j % 4) * 0.14).toFixed(2) + '"/>';
      }
      g = '<svg viewBox="0 0 500 150" aria-hidden="true">' + dots +
        '<ellipse cx="258" cy="76" rx="135" ry="52" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 6"/></svg>';
    } else if (n === 2) {
      g = '<div class="equation" aria-hidden="true">y = α + βx + ε</div>';
    } else {
      g = '<div class="bars" aria-hidden="true">' +
        '<i style="height:40%"></i><i style="height:72%"></i><i style="height:55%"></i><i style="height:88%"></i>' +
        '<i style="height:48%"></i><i style="height:95%"></i><i style="height:63%"></i><i style="height:80%"></i></div>';
    }
    return '<div class="proj-art"><small>' + labels[n] + "</small>" + g + "<small>" + caps[n] + "</small></div>";
  }

  /* card thumbnail: real cover image if provided, else synthetic art */
  function projThumb(p, i) {
    if (p.cover) {
      return '<div class="proj-art proj-art--img"><img src="' + esc(p.cover) +
        '" alt="" loading="lazy"></div>';
    }
    return projArt(i);
  }

  /* detail hero: real cover image if provided, else synthetic art */
  function projHero(p, i) {
    if (p.cover) {
      return '<figure class="proj-hero" data-reveal><img src="' + esc(p.cover) +
        '" alt="' + esc(pick(p.title, lang)) + '" loading="lazy"></figure>';
    }
    return projArt(i);
  }

  /* embedded interactive map/demo (iframe) if the project provides one */
  function projMap(p) {
    if (!p.map) return "";
    return '<section data-reveal style="margin-top:2.2rem"><h2 data-i18n="proj.map">' +
      tr("proj.map", lang) + "</h2>" +
      '<iframe src="' + esc(p.map) + '" title="' + esc(pick(p.title, lang)) +
      '" loading="lazy" class="proj-embed"></iframe></section>';
  }

  /* projects (home featured + full list) */
  function projectCard(p, i) {
    var href = "project.html?slug=" + encodeURIComponent(p.slug);
    return '<a class="card project-card" href="' + href + '" data-reveal style="--reveal-delay:' + (i % 3) * 0.08 + 's">' +
        '<div>' + projThumb(p, i) +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:1rem">' +
          '<span class="tag">' + esc(pick(p.tag, lang)) + "</span>" + (p.provisional ? wipBadge() : "") +
        "</div>" +
        "<h3>" + esc(pick(p.title, lang)) + "</h3>" +
        "<p>" + esc(pick(p.teaser, lang)) + "</p></div>" +
        '<div class="card-foot">' + chipRow((p.stack || []).slice(0, 3)) +
          '<span class="link-arrow">' + tr("common.viewProject", lang) +
          ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M9 7h8v8"/></svg></span>' +
        "</div></a>";
  }
  function renderFeatured() {
    var el = $("#featured-projects");
    if (!el) return;
    el.innerHTML = PROJECTS.slice(0, 4).map(projectCard).join("");
    initReveal();
  }
  function renderProjects() {
    var el = $("#projects-grid");
    if (!el) return;
    el.innerHTML = PROJECTS.map(projectCard).join("");
    initReveal();
  }

  /* experience timeline */
  function renderExperience() {
    var el = $("#experience-timeline");
    if (!el) return;
    el.innerHTML = EXPERIENCE.map(function (job) {
      var pts = pick(job.points, lang) || [];
      return '<div class="tl-item" data-reveal>' +
        '<div class="tl-date">' + esc(pick(job.period, lang)) + (job.provisional ? "  ·  " + tr("common.draft", lang) : "") + "</div>" +
        "<h3>" + esc(pick(job.role, lang)) + "</h3>" +
        '<div class="tl-org">' + esc(pick(job.org, lang)) + (job.location ? ' <span class="text-faint" style="color:var(--text-faint)">· ' + esc(pick(job.location, lang)) + "</span>" : "") + "</div>" +
        "<ul>" + pts.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
        chipRow(job.stack) +
      "</div>";
    }).join("");
    initReveal();
  }

  /* research list */
  function renderResearch() {
    var el = $("#research-list");
    if (!el) return;
    if (!RESEARCH.length) { el.innerHTML = ""; return; }
    el.innerHTML = RESEARCH.map(function (r) {
      var links = (r.links || []).map(function (l) {
        return '<a class="link-arrow" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
      }).join(" ");
      return '<article class="card" data-reveal style="padding:1.6rem">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:.6rem">' +
          '<span class="tag" style="font-family:var(--font-mono);font-size:var(--fs-100);letter-spacing:.14em;text-transform:uppercase;color:var(--text-faint)">' + esc(pick(r.type, lang)) + "</span>" +
          (r.provisional ? wipBadge() : "") + "</div>" +
        '<h3 style="font-family:var(--font-display);font-weight:400;font-size:var(--fs-600)">' + esc(pick(r.title, lang)) + "</h3>" +
        '<p class="text-muted" style="margin-top:.6rem;font-size:var(--fs-300)">' + esc(pick(r.abstract, lang)) + "</p>" +
        (links ? '<div style="margin-top:1rem">' + links + "</div>" : "") +
      "</article>";
    }).join("");
    initReveal();
  }

  /* writing list */
  function renderWriting() {
    var el = $("#writing-list");
    if (!el) return;
    el.innerHTML = '<div class="row-list">' + WRITING.map(function (w) {
      var href = "article.html?slug=" + encodeURIComponent(w.slug);
      var date = w.date ? w.date : (lang === "es" ? "Sin fecha" : "Undated");
      return '<a class="row-item" href="' + href + '" data-reveal>' +
        '<span class="r-date">' + esc(date) + "</span>" +
        "<div><h3>" + esc(pick(w.title, lang)) + (w.provisional ? " " + wipBadge() : "") + "</h3>" +
        "<p>" + esc(pick(w.excerpt, lang)) + "</p></div>" +
        '<span class="r-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M9 7h8v8"/></svg></span>' +
      "</a>";
    }).join("") + "</div>";
    initReveal();
  }

  /* project detail (project.html?slug=) */
  function renderProjectDetail() {
    var el = $("#project-detail");
    if (!el) return;
    var slug = new URLSearchParams(location.search).get("slug");
    var p = PROJECTS.filter(function (x) { return x.slug === slug; })[0];
    if (!p) { el.innerHTML = notFoundBlock("projects.html", "common.backProjects"); return; }
    document.title = pick(p.title, lang) + " · " + SITE.name;
    var d = p.detail || {};
    var idx = PROJECTS.indexOf(p);
    function block(labelKey, val) {
      var v = pick(val, lang);
      if (!v) return "";
      return '<section data-reveal><h2 data-i18n="' + labelKey + '">' + tr(labelKey, lang) + "</h2><p>" + esc(v) + "</p></section>";
    }
    el.innerHTML =
      '<a class="link-arrow" href="projects.html" style="margin-bottom:1.5rem;display:inline-flex">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="transform:rotate(180deg)"><path d="M7 17 17 7M9 7h8v8"/></svg> ' +
        tr("common.backProjects", lang) + "</a>" +
      '<div class="article-head" style="border:0;padding-top:0">' +
        '<span class="eyebrow">' + esc(pick(p.tag, lang)) + "</span>" +
        "<h1>" + esc(pick(p.title, lang)) + (p.provisional ? " " + wipBadge() : "") + "</h1>" +
        '<p class="lede-block">' + esc(pick(p.teaser, lang)) + "</p>" +
        (p.repo ? '<a class="btn btn-ghost" style="margin-top:1.4rem" href="' + esc(p.repo) + '" target="_blank" rel="noopener">' + tr("common.repo", lang) + ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M9 7h8v8"/></svg></a>' : "") +
      "</div>" +
      projHero(p, idx) +
      projMap(p) +
      (p.provisional ? '<div class="note" data-reveal style="margin-top:2rem"><strong>' + (lang === "es" ? "Proyecto en construcción." : "Project in progress.") + "</strong> " + (lang === "es" ? "El contenido es provisional y no debe considerarse final." : "Content is provisional and should not be read as final.") + "</div>" : "") +
      '<div class="content-prose" style="margin-top:2.5rem">' +
        block("proj.problem", d.problem) +
        block("proj.context", d.context) +
        block("proj.data", d.data) +
        block("proj.method", d.method) +
        '<section data-reveal><h2 data-i18n="proj.stack">' + tr("proj.stack", lang) + "</h2>" + chipRow(p.stack) + "</section>" +
        block("proj.results", d.results) +
        block("proj.limitations", d.limitations) +
      "</div>";
    initReveal();
  }

  /* article detail (article.html?slug=) */
  function renderArticle() {
    var el = $("#article-detail");
    if (!el) return;
    var slug = new URLSearchParams(location.search).get("slug");
    var a = WRITING.filter(function (x) { return x.slug === slug; })[0];
    if (!a) { el.innerHTML = notFoundBlock("writing.html", "common.backWriting"); return; }
    document.title = pick(a.title, lang) + " · " + SITE.name;
    var body = (pick(a.body, lang) || []).map(function (node) {
      if (node.h2) return "<h2>" + esc(node.h2) + "</h2>";
      if (node.h3) return "<h3>" + esc(node.h3) + "</h3>";
      if (node.p) return "<p>" + esc(node.p) + "</p>";
      if (node.quote) return "<blockquote>" + esc(node.quote) + "</blockquote>";
      if (node.ul) return "<ul>" + node.ul.map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") + "</ul>";
      return "";
    }).join("");
    el.innerHTML =
      '<a class="link-arrow" href="writing.html" style="margin-bottom:1.5rem;display:inline-flex">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="transform:rotate(180deg)"><path d="M7 17 17 7M9 7h8v8"/></svg> ' +
        tr("common.backWriting", lang) + "</a>" +
      '<div class="article-head" style="border:0;padding-top:0">' +
        '<div class="article-meta"><span>' + esc(a.date || (lang === "es" ? "Sin fecha" : "Undated")) + "</span><span>" + esc(pick(a.readingTime, lang)) + "</span></div>" +
        "<h1>" + esc(pick(a.title, lang)) + (a.provisional ? " " + wipBadge() : "") + "</h1>" +
      "</div>" +
      '<div class="content-prose prose" style="margin-top:2rem">' + body + "</div>";
    initReveal();
  }

  function notFoundBlock(backHref, backKey) {
    return '<div class="center" style="padding-block:4rem"><p class="eyebrow" style="justify-content:center">404</p>' +
      '<h1 class="display" style="font-size:var(--fs-700);margin:1rem 0">' + tr("common.notFound", lang) + "</h1>" +
      '<a class="btn btn-ghost" href="' + backHref + '">' + tr(backKey, lang) + "</a></div>";
  }

  /* contact */
  function renderContact() {
    var el = $("#contact-links");
    if (!el) return;
    var items = [];
    if (SITE.email) items.push({ label: "Email", value: SITE.email, href: "mailto:" + SITE.email });
    if (SITE.github) items.push({ label: "GitHub", value: SITE.github.replace(/^https?:\/\//, ""), href: SITE.github, ext: true });
    if (SITE.linkedin) items.push({ label: "LinkedIn", value: SITE.linkedin.replace(/^https?:\/\//, ""), href: SITE.linkedin, ext: true });
    el.innerHTML = items.map(function (it) {
      var ext = it.ext ? ' target="_blank" rel="noopener"' : "";
      return '<a class="contact-link" href="' + esc(it.href) + '"' + ext + ' data-reveal>' +
        '<span class="cl-label">' + esc(it.label) + "</span>" +
        '<span class="cl-value">' + esc(it.value) + " ↗</span></a>";
    }).join("");
    initReveal();
  }

  /* resume: wire every CV-download control on the page (#cv-download on the
     résumé page, plus any .js-cv-download button elsewhere) */
  function renderResume() {
    var btns = $$("#cv-download, .js-cv-download");
    if (!btns.length) return;
    var ok = SITE.resume && SITE.resume.available;
    btns.forEach(function (btn) {
      if (ok) {
        btn.href = SITE.resume.file;
        btn.setAttribute("download", "");
        btn.removeAttribute("aria-disabled");
        btn.classList.remove("is-disabled");
        btn.style.opacity = "";
        btn.style.pointerEvents = "";
      } else {
        btn.href = "#";
        btn.setAttribute("aria-disabled", "true");
        btn.style.opacity = "0.5";
        btn.style.pointerEvents = "none";
      }
    });
    if (!ok) { var note = $("#cv-note"); if (note) note.hidden = false; }
  }

  /* inject SITE-driven bits anywhere via [data-site] */
  function renderSiteBits() {
    $$("[data-site]").forEach(function (el) {
      var k = el.getAttribute("data-site");
      if (k === "name") el.textContent = SITE.name;
      else if (k === "role") el.textContent = pick(SITE.role, lang);
      else if (k === "location") el.textContent = pick(SITE.location, lang);
      else if (k === "email") { el.textContent = SITE.email; if (el.tagName === "A") el.href = "mailto:" + SITE.email; }
      else if (k === "availability") el.textContent = pick(SITE.availability, lang);
      else if (k === "summary") el.textContent = pick(SITE.summary, lang);
      else if (k === "fullName") el.textContent = SITE.fullName || SITE.name;
    });
  }

  /* education */
  function renderEducation() {
    var el = $("#education-list");
    if (!el || !window.EDUCATION) return;
    el.innerHTML = EDUCATION.map(function (e) {
      return '<div class="tl-item" style="padding-left:0" data-reveal>' +
        '<div class="tl-date">' + esc(pick(e.period, lang)) + (e.note ? "  ·  " + esc(pick(e.note, lang)) : "") + "</div>" +
        "<h3>" + esc(pick(e.degree, lang)) + "</h3>" +
        '<div class="tl-org">' + esc(pick(e.org, lang)) + (e.location ? " · " + esc(pick(e.location, lang)) : "") + "</div>" +
      "</div>";
    }).join("");
    initReveal();
  }

  /* certifications */
  function renderCertifications() {
    var el = $("#certifications-list");
    if (!el || !window.CERTIFICATIONS) return;
    el.innerHTML = '<div class="row-list">' + CERTIFICATIONS.map(function (c) {
      return '<div class="row-item" style="cursor:default" data-reveal>' +
        '<span class="r-date">' + esc(c.year || "") + "</span>" +
        "<div><h3>" + esc(pick(c.title, lang)) + "</h3>" +
        '<p>' + esc(pick(c.org, lang)) + "</p></div>" +
        "<span></span></div>";
    }).join("") + "</div>";
    initReveal();
  }

  /* languages */
  function renderLanguages() {
    var el = $("#languages-list");
    if (!el || !window.LANGUAGES) return;
    el.innerHTML = LANGUAGES.map(function (l) {
      return '<div class="skill-group" style="border:0;padding:0" data-reveal>' +
        '<h4 style="margin-bottom:.3rem">' + esc(pick(l.name, lang)) + "</h4>" +
        '<span class="text-muted" style="font-size:var(--fs-300)">' + esc(pick(l.level, lang)) + "</span></div>";
    }).join("");
    initReveal();
  }

  /* ---------------- animated hero node-map (home) ----------------------- */
  var SVGNS = "http://www.w3.org/2000/svg";
  function svgEl(name, attrs) {
    var e = document.createElementNS(SVGNS, name);
    for (var k in attrs) if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]);
    return e;
  }
  // Six concept positions. o = outward direction (for sub-concept fan + label side).
  var NM_POS = [
    { x: 195, y: 66,  o: [0, -1] },
    { x: 300, y: 122, o: [0.9, -0.5] },
    { x: 300, y: 222, o: [0.9, 0.5] },
    { x: 195, y: 278, o: [0, 1] },
    { x: 90,  y: 222, o: [-0.9, 0.5] },
    { x: 90,  y: 122, o: [-0.9, -0.5] }
  ];
  var NM_CENTER = { x: 195, y: 172 };
  var heroTabIndex = 0;      // which facet is active
  var heroManualUntil = 0;   // scroll-advance pauses briefly after a click

  function heroData() { return window.PROFILE_MAP || []; }

  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i++) {
      var a = Math.PI / 180 * (60 * i - 90);
      pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(" ");
  }

  // one detailed "emblem" node: concentric rings + radial ticks + inner hexagon
  function appendEmblem(parent, x, y, R) {
    parent.appendChild(svgEl("circle", { cx: x, cy: y, r: R, class: "nm-emb-outer" }));
    parent.appendChild(svgEl("circle", { cx: x, cy: y, r: (R * 0.64).toFixed(1), class: "nm-emb-inner" }));
    for (var k = 0; k < 8; k++) {
      var a = Math.PI / 4 * k;
      parent.appendChild(svgEl("line", {
        x1: (x + R * 0.64 * Math.cos(a)).toFixed(1), y1: (y + R * 0.64 * Math.sin(a)).toFixed(1),
        x2: (x + R * Math.cos(a)).toFixed(1), y2: (y + R * Math.sin(a)).toFixed(1), class: "nm-emb-tick"
      }));
    }
    parent.appendChild(svgEl("polygon", { points: hexPoints(x, y, R * 0.3), class: "nm-emb-hex" }));
    parent.appendChild(svgEl("circle", { cx: x, cy: y, r: 1.3, class: "nm-emb-core" }));
  }

  // draw one facet: emblem concepts + sub-concepts (always visible) + core
  function drawHeroCluster(item) {
    var svg = $("#hero-map");
    if (!svg || !item) return;
    var edgesG = $(".nm-edges", svg), subG = $(".nm-sub", svg), nodesG = $(".nm-nodes", svg);
    if (!edgesG || !nodesG) return;
    edgesG.textContent = ""; if (subG) subG.textContent = ""; nodesG.textContent = "";

    var labels = item.nodes || [];
    var n = Math.min(labels.length, NM_POS.length);
    var cx = NM_CENTER.x, cy = NM_CENTER.y;

    // dotted centre → concept links, with small dots along them
    for (var i = 0; i < n; i++) {
      var pp = NM_POS[i];
      edgesG.appendChild(svgEl("line", { x1: cx, y1: cy, x2: pp.x, y2: pp.y, class: "nm-link" }));
      [0.38, 0.68].forEach((function (p) {
        return function (f) {
          edgesG.appendChild(svgEl("circle", { cx: (cx + (p.x - cx) * f).toFixed(1), cy: (cy + (p.y - cy) * f).toFixed(1), r: 1.1, class: "nm-link-dot" }));
        };
      })(pp));
    }

    // concept groups (concept emblem + its sub-concept emblems), always visible
    var groups = [];
    for (var k = 0; k < n; k++) {
      (function (p, idx) {
        var g = svgEl("g", { class: "nm-node" });
        groups.push(g);
        var subs = (item.sub && item.sub[idx]) || [];
        var S = subs.length, a0 = Math.atan2(p.o[1], p.o[0]), spread = 0.95;
        subs.forEach(function (name, m) {
          var ang = a0 + spread * (m - (S - 1) / 2);
          var sx = p.x + 31 * Math.cos(ang), sy = p.y + 31 * Math.sin(ang);
          g.appendChild(svgEl("line", { x1: p.x, y1: p.y, x2: sx.toFixed(1), y2: sy.toFixed(1), class: "nm-sub-link" }));
          appendEmblem(g, sx, sy, 3.6);
          var anchor = Math.cos(ang) > 0.35 ? "start" : (Math.cos(ang) < -0.35 ? "end" : "middle");
          var dy = Math.sin(ang) > 0.4 ? 9 : -6;
          var tx = svgEl("text", { x: (sx + (anchor === "start" ? 5 : anchor === "end" ? -5 : 0)).toFixed(1), y: (sy + dy).toFixed(1), "text-anchor": anchor, class: "nm-sub-label" });
          tx.textContent = pick(name, lang);
          g.appendChild(tx);
        });
        appendEmblem(g, p.x, p.y, 9.5);
        var ly = p.y + (p.o[1] < 0 ? -15 : 19);
        var t = svgEl("text", { x: p.x, y: ly, "text-anchor": "middle", class: "nm-label" });
        t.textContent = pick(labels[idx], lang);
        g.appendChild(t);
        // hover-focus: brighten this group, dim the rest
        g.addEventListener("mouseenter", function () {
          if (prefersReduced) return;
          groups.forEach(function (gg) { gg.style.opacity = (gg === g) ? "1" : "0.18"; });
        });
        g.addEventListener("mouseleave", function () {
          groups.forEach(function (gg) { gg.style.opacity = "1"; });
        });
        nodesG.appendChild(g);
      })(NM_POS[k], k);
    }

    // orchestration core: layered hexagon with a soft pulsing halo, label below
    var cg = svgEl("g", { class: "nm-node-main" });
    cg.appendChild(svgEl("circle", { cx: cx, cy: cy, r: 24, class: "nm-core-glow" }));
    cg.appendChild(svgEl("circle", { cx: cx, cy: cy, r: 20, class: "nm-core-ring" }));
    cg.appendChild(svgEl("polygon", { points: hexPoints(cx, cy, 13), class: "nm-core-hex" }));
    cg.appendChild(svgEl("polygon", { points: hexPoints(cx, cy, 7), class: "nm-core-inner" }));
    cg.appendChild(svgEl("circle", { cx: cx, cy: cy, r: 2, class: "nm-core-dot" }));
    var ct = svgEl("text", { x: cx, y: cy + 32, "text-anchor": "middle", class: "nm-label nm-label-main" });
    ct.textContent = pick(item.core, lang);
    cg.appendChild(ct);
    nodesG.appendChild(cg);

    // gentle fade-in of the whole cluster on a fresh facet
    if (!prefersReduced) {
      nodesG.style.opacity = "0";
      nodesG.getBoundingClientRect();
      nodesG.style.transition = "opacity .5s var(--ease)";
      nodesG.style.opacity = "1";
    }
  }

  // activate a facet (updates tabs, hint, definition and the cluster)
  function setHeroTab(i, manual) {
    var data = heroData();
    if (!data.length) return;
    i = ((i % data.length) + data.length) % data.length;
    heroTabIndex = i;
    if (manual) heroManualUntil = Date.now() + 4500;
    var item = data[i];
    $$("#nm-tabs .nm-tab").forEach(function (b, idx) {
      var on = idx === i;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    var hint = $("#nm-hint"); if (hint) hint.textContent = pick(item.hint, lang);
    var def = $("#nm-define"); if (def) def.textContent = pick(item.define, lang);
    drawHeroCluster(item);
  }

  function renderHeroMap() {
    var svg = $("#hero-map");
    if (!svg) return;
    var tabsHost = $("#nm-tabs");
    var data = heroData();
    if (tabsHost && data.length) {
      tabsHost.innerHTML = data.map(function (item, idx) {
        return '<button type="button" class="nm-tab' + (idx === heroTabIndex ? " is-active" : "") +
          '" role="tab" data-idx="' + idx + '" aria-selected="' + (idx === heroTabIndex) + '">' +
          esc(pick(item.tab, lang)) + "</button>";
      }).join("");
      $$(".nm-tab", tabsHost).forEach(function (b) {
        b.addEventListener("click", function () {
          setHeroTab(parseInt(b.getAttribute("data-idx"), 10), true);
        });
      });
      // keyboard: arrow keys move between facets (ARIA tablist pattern)
      tabsHost.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        var btns = $$(".nm-tab", tabsHost);
        if (!btns.length) return;
        var next = ((heroTabIndex + (e.key === "ArrowRight" ? 1 : -1)) % btns.length + btns.length) % btns.length;
        setHeroTab(next, true);
        if (btns[next]) btns[next].focus();
      });
    }
    setHeroTab(heroTabIndex, false);
  }

  // advance facets as the reader scrolls through the hero (Cobey-style)
  function initHeroScroll() {
    var svg = $("#hero-map");
    if (!svg) return;
    var hero = document.querySelector(".hero");
    var data = heroData();
    if (!hero || !data.length) return;
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        if (Date.now() < heroManualUntil) return;
        var range = Math.max(hero.offsetHeight * 0.85, 1);
        var prog = Math.min(Math.max(window.scrollY / range, 0), 0.999);
        var idx = Math.floor(prog * data.length);
        if (idx !== heroTabIndex) setHeroTab(idx, false);
      });
    }, { passive: true });
  }

  function initHeroParallax() {
    if (prefersReduced) return;
    var svg = $("#hero-map");
    if (!svg) return;
    var card = svg.closest(".signal") || svg.parentNode;
    var nodesG = $(".nm-nodes", svg), edgesG = $(".nm-edges", svg);
    if (!card || !nodesG) return;
    nodesG.style.transition = edgesG.style.transition = "transform .35s var(--ease)";
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      var dx = (e.clientX - r.left - r.width / 2) / r.width;
      var dy = (e.clientY - r.top - r.height / 2) / r.height;
      nodesG.style.transform = "translate(" + (dx * 9) + "px," + (dy * 9) + "px)";
      edgesG.style.transform = "translate(" + (dx * 4) + "px," + (dy * 4) + "px)";
    });
    card.addEventListener("pointerleave", function () {
      nodesG.style.transform = ""; edgesG.style.transform = "";
    });
  }

  /* --------------------------- boot ------------------------------------- */
  function boot() {
    buildHeader();
    buildFooter();
    applyStaticI18n();

    // register language-sensitive renderers
    reRenderers = [renderMarquee, renderSkillGroups, renderFeatured, renderProjects,
      renderExperience, renderResearch, renderWriting, renderProjectDetail,
      renderArticle, renderContact, renderSiteBits, renderResume,
      renderEducation, renderCertifications, renderLanguages, renderHeroMap];

    renderMarquee(); renderSkillGroups(); renderFeatured(); renderProjects();
    renderExperience(); renderResearch(); renderWriting(); renderProjectDetail();
    renderArticle(); renderContact(); renderResume(); renderSiteBits();
    renderEducation(); renderCertifications(); renderLanguages(); renderHeroMap();

    initReveal();
    initSpotlight();
    initPageTransitions();
    initHeroParallax();
    initHeroScroll();

    document.body.classList.add("page-fade");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
