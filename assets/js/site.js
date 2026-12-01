/* =========================================================================
   MOTOR DEL SITIO  —  arma el encabezado, el tema claro/oscuro, las animaciones
   y "dibuja" el contenido que vive en data.js dentro de cada página.
   ---------------------------------------------------------------------------
   NORMALMENTE NO NECESITAS EDITAR ESTE ARCHIVO. Para cambiar textos/proyectos,
   usa data.js; para colores/estilo, usa main.css. Aquí solo está la lógica.
   Sin frameworks ni "build": es JavaScript puro que corre en el navegador.
   Cada función de abajo tiene arriba un comentario que dice qué hace.
   ========================================================================= */
(function () {
  "use strict";

  /* ------------------------- AYUDANTES (helpers) ------------------------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };   // busca UN elemento
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };  // busca VARIOS
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;  // ¿el usuario pidió menos animación?

  // pick(): de un valor { en, es } devuelve el idioma elegido; si es texto simple, lo devuelve tal cual.
  function pick(v, lang) {
    if (v && typeof v === "object" && ("en" in v || "es" in v)) return v[lang] || v.en || v.es || "";
    return v == null ? "" : v;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* --------------------------- TEXTOS DE INTERFAZ -----------------------
     Palabras fijas de la interfaz (menú, botones) en los dos idiomas. El sitio
     usa el español. Si quieres cambiar una etiqueta del menú o un botón, edítala aquí. */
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

  /* --------------------------- ESTADO ----------------------------------- */
  var THEME_KEY = "jn-theme";  // nombre con que se recuerda el tema en el navegador
  var lang = "es";  // el sitio es solo español (se quitó el selector de idioma)

  /* --------------------------- TEMA claro/oscuro ------------------------- */
  function getTheme() { return document.documentElement.getAttribute("data-theme") || "dark"; }  // tema actual
  // setTheme(): cambia a "light" u "dark" y lo recuerda para la próxima visita.
  function setTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem(THEME_KEY, mode);
    $$(".theme-toggle").forEach(function (b) {
      b.setAttribute("aria-label", mode === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  /* --------------------------- MENÚ (navegación) ------------------------
     Los enlaces del menú. Para agregar/quitar una sección del menú, edita
     esta lista (key = texto en TEXTOS DE INTERFAZ arriba; href = archivo). */
  var NAV = [
    { key: "nav.home", href: "index.html" },
    { key: "nav.about", href: "about.html" },     // "Sobre mí" ahora incluye la Experiencia
    { key: "nav.projects", href: "projects.html", children: [   // desplegable con las secciones
      { label: "Cotidiano", href: "projects.html#cotidiano" },
      { label: "Economía", href: "projects.html#economia" },
      { label: "Perú en mapas", href: "projects.html#peru-en-mapas" },
      { label: "Fútbol & datos", href: "projects.html#futbol-datos" }
    ] },
    { key: "nav.contact", href: "contact.html" }
  ];
  function currentPage() {
    var p = location.pathname.split("/").pop();
    return p === "" ? "index.html" : p;
  }

  /* ------------------------ CONSTRUIR EL ENCABEZADO ---------------------
     Crea la barra de arriba (móvil), el panel ≒ que se desliza y la barra
     lateral (escritorio); conecta el botón de tema y el de menú. */
  function buildHeader() {
    var host = $("#site-header");
    if (!host) return;
    var cur = currentPage();
    var links = NAV.map(function (n) {
      var active = (n.href === cur) ? ' aria-current="page"' : "";
      var i18n = n.key ? ' data-i18n="' + n.key + '"' : "";
      var label = n.key ? tr(n.key, lang) : esc(n.label);
      var a = '<a href="' + n.href + '"' + i18n + active + ">" + label + "</a>";
      if (!n.children || !n.children.length) return "<li>" + a + "</li>";
      var kids = n.children.map(function (c) {
        return '<li><a class="nav-sub" href="' + esc(c.href) + '">' + esc(c.label) + "</a></li>";
      }).join("");
      return '<li class="nav-group">' +
        '<div class="nav-group-top">' + a +
          '<button type="button" class="nav-toggle" aria-expanded="true" aria-label="Desplegar secciones">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>' +
          "</button></div>" +
        '<ul class="nav-sublist">' + kids + "</ul></li>";
    }).join("");

    host.innerHTML =
      '<div class="container"><nav class="nav" aria-label="Primary">' +
        '<a class="brand" href="index.html" aria-label="' + esc(SITE.name) + ' — inicio">' +
          '<span>' + esc(SITE.name) + "</span></a>" +
        '<div class="nav-tools">' +
          '<button type="button" class="icon-btn theme-toggle" aria-label="Cambiar tema">' +
            '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>' +
            '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></svg>' +
          "</button>" +
          '<button type="button" class="nav-burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-panel">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
          "</button>" +
        "</div>" +
      "</nav></div>";

    // Theme-toggle icons (reused in the top bar, the panel-less sidebar).
    var themeIcons =
      '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>' +
      '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></svg>';

    // Panel + overlay + sidebar live on <body> so their fixed positioning is
    // relative to the viewport (the backdrop-filtered header would contain them).
    ["#nav-panel", "#nav-overlay", ".side-nav"].forEach(function (sel) {
      var old = $(sel); if (old) old.remove();
    });
    document.body.insertAdjacentHTML("beforeend",
      '<div class="nav-overlay" id="nav-overlay" hidden></div>' +
      '<aside class="nav-panel" id="nav-panel" aria-label="Menú" aria-hidden="true">' +
        '<button type="button" class="np-close" aria-label="Cerrar menú">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
        "</button>" +
        '<nav class="np-nav" aria-label="Secciones"><ul>' + links + "</ul></nav>" +
      "</aside>" +
      '<aside class="side-nav" aria-label="Navegación">' +
        '<a class="brand side-brand" href="index.html" aria-label="' + esc(SITE.name) + ' — inicio">' +
          '<span>' + esc(SITE.name).replace(" ", "<br>") + "</span></a>" +
        '<nav class="side-links" aria-label="Secciones"><ul>' + links + "</ul></nav>" +
        '<div class="side-foot">' +
          '<button type="button" class="icon-btn theme-toggle" aria-label="Cambiar tema">' + themeIcons + "</button>" +
        "</div>" +
      "</aside>");

    // wire tools
    $$(".theme-toggle").forEach(function (b) {
      b.addEventListener("click", function () { setTheme(getTheme() === "dark" ? "light" : "dark"); });
    });
    // desplegable de secciones (chevron en la barra/panel)
    $$(".nav-toggle").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var group = btn.closest(".nav-group");
        if (!group) return;
        var collapsed = group.classList.toggle("is-collapsed");
        btn.setAttribute("aria-expanded", String(!collapsed));
      });
    });
    var burger = $(".nav-burger"), panel = $("#nav-panel"), overlay = $("#nav-overlay"),
        closeBtn = $(".np-close");
    function setMenu(open) {
      if (!panel) return;
      panel.classList.toggle("is-open", open);
      panel.setAttribute("aria-hidden", String(!open));
      if (overlay) overlay.hidden = !open;
      if (burger) burger.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    }
    if (burger && panel) {
      burger.addEventListener("click", function () { setMenu(!panel.classList.contains("is-open")); });
      if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); burger.focus(); });
      if (overlay) overlay.addEventListener("click", function () { setMenu(false); });
      $$("a", panel).forEach(function (a) {
        a.addEventListener("click", function () { setMenu(false); });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && panel.classList.contains("is-open")) { setMenu(false); burger.focus(); }
      });
    }

    // scrolled state
    var header = host;
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------ PIE DE PÁGINA (footer) ----------------------
     Quitamos el footer para un cierre más limpio: se elimina por completo,
     así la página termina justo después del contenido. */
  function buildFooter() {
    var host = $("#site-footer");
    if (!host) return;
    // Pie mínimo: solo el aviso legal (SITE.disclaimer). Si está vacío, se quita.
    if (!SITE.disclaimer) { host.remove(); return; }
    host.innerHTML = '<div class="container"><p class="foot-note">' + esc(SITE.disclaimer) + "</p></div>";
  }

  /* --------------------------- APLICAR TEXTOS (idioma) ------------------
     Rellena las etiquetas fijas (menú, botones) y el texto en español que
     algunas páginas guardan en atributos data-es. */
  function applyStaticI18n() {
    document.documentElement.setAttribute("lang", lang);
    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (UI[key]) el.textContent = tr(key, lang);
    });
    // legacy pages still carry Spanish text in data-es attributes
    $$("[data-es]").forEach(function (el) {
      var val = el.getAttribute("data-es");
      if (val != null) el.innerHTML = val;
    });
  }

  /* ------------------------ ANIMACIÓN AL HACER SCROLL -------------------
     Hace que los elementos con data-reveal aparezcan suavemente al verse. */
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

  /* ------------------------ BRILLO EN TARJETAS --------------------------
     Efecto de luz que sigue al cursor sobre las tarjetas (.card). */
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

  /* ---------------------- TRANSICIÓN ENTRE PÁGINAS ----------------------
     Desvanece la página al navegar a otra, para un cambio más suave. */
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

  /* ======================= DIBUJADO DEL CONTENIDO =======================
     Cada función render… toma los datos de data.js y los convierte en HTML
     dentro del contenedor correspondiente (busca un id, p. ej. #home-work).
     Si el contenedor no existe en la página, la función no hace nada. */

  function chipRow(arr) {  // fila de etiquetas pequeñas (chips)
    return '<div class="chips">' + (arr || []).map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") + "</div>";
  }
  function wipBadge() { return '<span class="badge-wip">' + tr("common.draft", lang) + "</span>"; }

  /* Cinta de habilidades (antiguo inicio; hoy sin uso si no existe #skills-marquee). */
  function renderMarquee() {
    var el = $("#skills-marquee");
    if (!el) return;
    el.innerHTML = '<div class="marquee-track"><span>' +
      SKILLS.focus.map(esc).join("</span><span>") + "</span></div>";
    initMarquee();
  }

  /* "Con qué trabajo" (Sobre mí): dibuja los grupos de habilidades como texto limpio. */
  function renderSkillGroups() {
    var el = $("#skill-groups");
    if (!el) return;
    el.className = "skill-doc";
    el.innerHTML = SKILLS.groups.map(function (g) {
      return '<div class="sg" data-reveal>' +
        '<div class="sg-title">' + esc(pick(g.title, lang)) + "</div>" +
        '<div class="sg-items">' + (g.items || []).map(esc).join("  ·  ") + "</div>" +
      "</div>";
    }).join("");
    initReveal();
  }

  /* Dibujo decorativo (se usa solo si un proyecto NO tiene imagen de portada). */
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

  /* Miniatura de la tarjeta: la imagen 'cover' del proyecto, o el dibujo si no hay. */
  function projThumb(p, i) {
    if (p.cover) {
      return '<div class="proj-art proj-art--img"><img src="' + esc(p.cover) +
        '" alt="" loading="lazy"></div>';
    }
    return projArt(i);
  }

  /* Imagen grande en la página del proyecto: la 'cover', o el dibujo si no hay. */
  function projHero(p, i) {
    if (p.cover) {
      return '<figure class="proj-hero" data-reveal><img src="' + esc(p.cover) +
        '" alt="' + esc(pick(p.title, lang)) + '" loading="lazy"></figure>';
    }
    return projArt(i);
  }

  /* Incrusta el mapa/gráfico interactivo (.html del campo 'map') si el proyecto lo tiene. */
  function projMap(p) {
    if (!p.map) return "";
    return '<section data-reveal style="margin-top:2.2rem"><h2 data-i18n="proj.map">' +
      tr("proj.map", lang) + "</h2>" +
      '<iframe src="' + esc(p.map) + '" title="' + esc(pick(p.title, lang)) +
      '" loading="lazy" class="proj-embed"></iframe></section>';
  }

  /* Tarjeta de proyecto estilo "cajón" (diseño anterior; ya casi no se usa). */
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
  /* Una entrada de proyecto en LISTA LIMPIA (sin cajas) — se usa en Proyectos. */
  function projListItem(p) {
    var href = "project.html?slug=" + encodeURIComponent(p.slug);
    var estado = p.provisional ? ' · <span class="hw-wip">' + tr("common.draft", lang) + "</span>" : "";
    // Solo texto (sin miniatura), para un look más minimalista.
    return '<a class="hw-item hw-item--plain" href="' + href + '" data-reveal>' +
      '<div class="hw-body">' +
        '<p class="hw-tag">' + esc(pick(p.tag, lang)) + estado + "</p>" +
        "<h3>" + esc(pick(p.title, lang)) + "</h3>" +
        "<p>" + esc(pick(p.teaser, lang)) + "</p>" +
        '<span class="link-arrow">' + tr("common.viewProject", lang) +
        ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M9 7h8v8"/></svg></span>' +
      "</div></a>";
  }
  /* PROYECTOS agrupados por sección (encabezados fijos). Las secciones y sus
     descripciones se definen aquí; cada proyecto elige la suya con su campo
     `section` en data.js. Las secciones sin proyectos muestran "Próximamente". */
  function renderProjects() {
    var el = $("#projects-grid");
    if (!el) return;
    var SECTIONS = (window.PAGES && PAGES.projects && PAGES.projects.sections) || [];
    el.className = "proj-sections";
    el.innerHTML = SECTIONS.map(function (sec) {
      var items = PROJECTS.filter(function (p) { return p.section === sec.name; });
      var body = items.length
        ? '<div class="hw-list">' + items.map(projListItem).join("") + "</div>"
        : '<p class="proj-soon">Próximamente.</p>';
      return '<section class="proj-section" id="' + sec.slug + '" data-reveal>' +
        '<h2 class="doc-h2">' + esc(sec.name) + "</h2>" +
        '<p class="proj-sec-desc">' + esc(sec.desc) + "</p>" +
        body + "</section>";
    }).join("");
    initReveal();
  }

  /* INICIO: proyectos reales como entradas limpias (#home-work) + lista
     "Próximamente" con los proyectos marcados provisional (#home-soon). */
  function renderHomeWork() {
    var work = $("#home-work");
    if (work) {
      var real = PROJECTS.filter(function (p) { return !p.provisional; });
      work.innerHTML = real.map(function (p) {
        var href = "project.html?slug=" + encodeURIComponent(p.slug);
        var thumb = p.cover
          ? '<div class="hw-thumb"><img src="' + esc(p.cover) + '" alt="" loading="lazy"></div>'
          : "";
        return '<a class="hw-item" href="' + href + '" data-reveal>' + thumb +
          '<div class="hw-body"><h3>' + esc(pick(p.title, lang)) + "</h3>" +
          "<p>" + esc(pick(p.teaser, lang)) + "</p>" +
          '<span class="link-arrow">' + tr("common.viewProject", lang) +
          ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M9 7h8v8"/></svg></span>' +
          "</div></a>";
      }).join("");
    }
    var soon = $("#home-soon");
    if (soon) {
      var prov = PROJECTS.filter(function (p) { return p.provisional; });
      soon.innerHTML = '<ul class="hw-soon">' + prov.map(function (p) {
        return "<li>" + esc(pick(p.title, lang)) + "</li>";
      }).join("") + "</ul>";
    }
    initReveal();
  }

  /* INICIO: nombre + rol + intro, tomados de data.js (SITE.name/heroRole/heroIntro).
     Así el texto del inicio se edita en data.js, igual que el resto del sitio. */
  function renderHomeIntro() {
    var nameEl = $("#home-name"); if (nameEl) nameEl.textContent = SITE.name;
    var roleEl = $("#home-role"); if (roleEl) roleEl.textContent = pick(SITE.heroRole, lang);
    var introEl = $("#home-intro");
    if (introEl && SITE.heroIntro) {
      // heroIntro trae HTML (enlaces, cursiva), por eso se inserta como HTML.
      introEl.innerHTML = SITE.heroIntro.map(function (p) { return "<p>" + p + "</p>"; }).join("");
    }
  }

  /* TEXTOS DE CADA PÁGINA (títulos, subtítulos, bio, caja de CV) desde window.PAGES.
     Rellena los contenedores con id correspondientes si existen en la página. */
  function renderPages() {
    var P = window.PAGES || {};
    function setTx(id, v) { var el = $("#" + id); if (el && v != null) el.textContent = v; }
    if (P.about) {                                   // Sobre mí
      setTx("about-title", P.about.title);
      setTx("about-trayectoria", P.about.trayectoriaTitle);
      setTx("about-skills", P.about.skillsTitle);
      setTx("about-certs", P.about.certsTitle);
      if (P.about.cv) {
        setTx("cv-title", P.about.cv.title);
        setTx("cv-note", P.about.cv.note);
        setTx("cv-btn", P.about.cv.button);
      }
      var bio = $("#about-bio");
      if (bio && P.about.bio) {
        bio.innerHTML = "";
        P.about.bio.forEach(function (t) {
          var p = document.createElement("p"); p.textContent = t; bio.appendChild(p);
        });
      }
    }
    if (P.projects) {                                // Proyectos
      setTx("projects-title", P.projects.title);
      setTx("projects-lede", P.projects.lede);
    }
    if (P.contact) {                                 // Contacto
      setTx("contact-title", P.contact.title);
      setTx("contact-lede", P.contact.lede);
    }
  }

  /* EXPERIENCIA: lista limpia estilo documento (desde window.EXPERIENCE).
     Se dibuja en #experience-list (Sobre mí) o #experience-timeline si existe. */
  function renderExperience() {
    var el = $("#experience-list") || $("#experience-timeline");
    if (!el) return;
    el.className = "exp-doc";
    // Trayectoria resumida: cargo · empresa · fechas (el detalle va en el CV).
    el.innerHTML = EXPERIENCE.map(function (job) {
      return '<div class="exp-item" data-reveal>' +
        '<div class="exp-meta">' + esc(pick(job.period, lang)) + (job.provisional ? "  ·  " + tr("common.draft", lang) : "") + "</div>" +
        "<h3>" + esc(pick(job.role, lang)) + "</h3>" +
        '<div class="exp-org">' + esc(pick(job.org, lang)) + (job.location ? " · " + esc(pick(job.location, lang)) : "") + "</div>" +
      "</div>";
    }).join("");
    initReveal();
  }

  /* INVESTIGACIÓN: lista limpia de piezas (desde window.RESEARCH), en Sobre mí. */
  function renderResearch() {
    var el = $("#research-list");
    if (!el) return;
    if (!RESEARCH.length) { el.innerHTML = ""; return; }
    el.className = "research-doc";
    el.innerHTML = RESEARCH.map(function (r) {
      var links = (r.links || []).map(function (l) {
        return '<a class="link-arrow" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
      }).join("");
      return '<div class="rd" data-reveal>' +
        '<div class="rd-type">' + esc(pick(r.type, lang)) + "</div>" +
        "<h3>" + esc(pick(r.title, lang)) + "</h3>" +
        "<p>" + esc(pick(r.abstract, lang)) + "</p>" +
        (links ? '<div class="rd-links">' + links + "</div>" : "") +
      "</div>";
    }).join("");
    initReveal();
  }

  /* ESCRITURA: lista de artículos (desde window.WRITING). */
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

  /* PÁGINA DE UN PROYECTO (project.html?slug=...): arma el detalle completo. */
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

  /* PÁGINA DE UN ARTÍCULO (article.html?slug=...): arma el texto del post. */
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

  /* CONTACTO: lista de enlaces (correo, GitHub, LinkedIn) desde window.SITE. */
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

  /* CV: activa los botones de descarga del CV (#cv-download y .js-cv-download)
     usando la ruta de SITE.resume.file. */
  function renderResume() {
    var btns = $$("#cv-download, .js-cv-download");
    if (!btns.length) return;
    var ok = SITE.resume && SITE.resume.available;
    btns.forEach(function (btn) {
      if (ok) {
        btn.href = SITE.resume.file;
        // Abrir el PDF en una pestaña del navegador (verlo) en vez de descargarlo:
        btn.removeAttribute("download");
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener");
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

  /* Rellena datos sueltos de SITE donde el HTML tenga data-site="..." (nombre, correo, etc.). */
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

  /* EDUCACIÓN: lista de estudios (desde window.EDUCATION). */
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

  /* CERTIFICACIONES: lista (desde window.CERTIFICATIONS). */
  function renderCertifications() {
    var el = $("#certifications-list");
    if (!el || !window.CERTIFICATIONS) return;
    el.className = "cert-doc";
    el.innerHTML = CERTIFICATIONS.map(function (c) {
      var meta = esc(pick(c.org, lang)) + (c.year ? "  ·  " + esc(c.year) : "");
      return '<div class="cert-item" data-reveal>' +
        "<h3>" + esc(pick(c.title, lang)) + "</h3>" +
        "<p>" + meta + "</p></div>";
    }).join("");
    initReveal();
  }

  /* IDIOMAS: lista (desde window.LANGUAGES). */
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

  /* ---------------- MAPA DE NODOS DEL ANTIGUO INICIO --------------------
     Todo este bloque dibujaba el mapa interactivo del hero anterior. HOY el
     inicio no lo usa (lo rediseñamos); el código queda inactivo porque no
     existe #hero-map en la página. Puedes ignorarlo. */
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

  /* --------------------------- ARRANQUE (boot) --------------------------
     Se ejecuta al cargar la página: arma el encabezado y luego llama a TODAS
     las funciones de dibujo. Cada una actúa solo si su contenedor existe en
     esa página, así que es seguro llamarlas a todas siempre. */
  function boot() {
    buildHeader();
    buildFooter();
    applyStaticI18n();

    renderMarquee(); renderSkillGroups(); renderFeatured(); renderProjects();
    renderHomeIntro(); renderHomeWork(); renderPages();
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
