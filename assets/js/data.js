/* =========================================================================
   CAPA DE CONTENIDO  —  AQUÍ editas TODO tu contenido (textos, proyectos, etc.)
   ---------------------------------------------------------------------------
   CÓMO FUNCIONA:
   - Este archivo solo guarda DATOS en variables globales (window.SITE,
     window.PROJECTS, etc.). El "motor" (site.js) los lee y dibuja las páginas.
     Editas aquí una vez y el cambio aparece en todo el sitio.
   - Cada dato es  clave: valor  y van separados por comas. Respeta las comillas
     " " en los textos y las comas al final de cada línea.

   PATRONES QUE VERÁS:
   - { en: "...", es: "..." }  → texto bilingüe. HOY el sitio muestra solo el
     español (es). El inglés (en) queda guardado pero no se ve; puedes ignorarlo
     o borrarlo. Un texto también puede ser una simple cadena "así".
   - provisional: true  → marca el ítem como "Borrador · En curso" (para cosas
     sin terminar). Ponlo en false cuando ya esté presentable.
   - NUNCA inventes fechas ni métricas: pon datos reales o déjalos "Por documentar".
   ========================================================================= */

/* ----------------------------- CONFIG DEL SITIO --------------------------
   Datos generales que se usan en toda la web (nombre, contacto, links).
   Campos:
   - name/fullName : tu nombre corto y completo.
   - role          : tu rol (sale bajo el nombre y en metadatos).
   - statement     : frase lema (uso interno / metadatos).
   - location      : ciudad y país.
   - summary       : resumen largo (lo usa el CV / páginas internas).
   - email, github, linkedin : tus enlaces de contacto (los usa el inicio).
   - phone.show    : true para mostrar el teléfono en la web; false lo oculta.
   - resume        : available=true activa el botón "CV"; file = ruta del PDF.
   - availability  : texto de disponibilidad ("Abierto a oportunidades").
   - baseUrl       : dominio público (para SEO); cámbialo si mudas el dominio. */
window.SITE = {
  name: "Jhon Ñaupari",
  fullName: "Jhon Fernando Ñaupari Ruiz",
  role: { en: "Economist · FP&A · Data", es: "Economista · FP&A · Datos" },
  statement: "Understanding economics. Building with data.",
  location: { en: "Lima, Peru", es: "Lima, Perú" },

  summary: {
    en: "Economics graduate (UPC, top third of class) with 1.5+ years in Financial Planning & Analysis (FP&A) and budget control across the private and public sectors. I work in financial modeling, P&L forecasting, variance analysis, and the consolidation and automation of data workflows (ETL, Power Query, Excel/Power BI) for high-impact management reporting and decision-making.",
    es: "Bachiller en Economía (UPC, tercio superior) con más de 1.5 años de experiencia en Planeamiento Financiero (FP&A) y control presupuestal en los sectores privado y público. Domino el modelado financiero, el P&L forecasting, el análisis de variaciones y la consolidación y automatización de flujos de datos (ETL, Power Query, Excel/Power BI) para reportería gerencial de alto impacto y toma de decisiones."
  },

  // --- Contact & links ---
  email: "jhon09jf@gmail.com",
  // Phone is on your CV but NOT shown on the public site by default (spam/privacy).
  // It still travels inside the downloadable CV PDF. Set show:true to display it.
  phone: { value: "(+51) 912 593 532", show: false },
  github: "https://github.com/jhonnaupari",    // confirmed
  linkedin: "https://www.linkedin.com/in/jhon-fernando-n09/",

  // Your CV is bundled and the download button is live.
  resume: { available: true, file: "assets/jhon-naupari-cv.pdf" },

  availability: { en: "Open to opportunities", es: "Abierto a oportunidades" },

  // --- TEXTO DEL INICIO (lo que se ve arriba en index.html) ---
  // El nombre grande usa 'name' (más arriba). Aquí defines el resto:
  heroRole: "Economista · Lima, Perú",   // la línea que va debajo del nombre
  // Párrafos del intro ("Hola, soy Jhon…"). Cada texto entre comillas es un
  // párrafo. Puedes usar <em>cursiva</em> y enlaces <a href="...">texto</a>.
  heroIntro: [
    'Hola, soy Jhon.',
    'Siempre me ha interesado entender por qué las cosas son como son. La economía me dio una forma de acercarme a esas preguntas: observar lo que sucede a nuestro alrededor, encontrar conexiones y tratar de entender qué hay detrás de los fenómenos que muchas veces damos por sentado. Con el tiempo, los datos se convirtieron en otra forma de explorar esas inquietudes.',
    'Mis intereses se encuentran entre la economía, las finanzas cuantitativas y la ciencia de datos. También me gusta la econometría y experimentar con herramientas de análisis de datos. Actualmente, sigo aprendiendo y explorando nuevas formas de trabajar con ellos, desde métodos estadísticos hasta machine learning.',
    'Pero la curiosidad no termina ahí. En mis <a href="projects.html">Proyectos</a> reúno algunas de las cosas que me gusta investigar y explorar: fenómenos cotidianos, cuestiones económicas, el Perú a través de mapas y temas que simplemente despiertan mi interés, como el fútbol, el cine o el espacio.',
    'No todo tiene que tener una aplicación práctica ni convertirse en una gran investigación. Y a veces, una pregunta interesante es motivo suficiente para empezar a explorar.',
    '<strong>La curiosidad como punto de partida, la economía como forma de entender y los datos como herramienta para explorar.</strong>',
    'Puedes conocer más sobre mí en mi <a class="js-cv-download" href="#">CV</a>, <a href="https://github.com/jhonnaupari" target="_blank" rel="noopener">GitHub</a>, <a href="https://www.linkedin.com/in/jhon-fernando-n09/" target="_blank" rel="noopener">LinkedIn</a> o escribirme a mi  <a href="mailto:jhon09jf@gmail.com">correo</a>. Estoy abierto a oportunidades.'
  ],

  // Aviso que aparece en el pie de TODAS las páginas (déjalo "" para ocultarlo).
  disclaimer: "Las opiniones expresadas en este sitio son mis opiniones personales y no representan las opiniones de mi empleador.",

  // Update after you deploy (used for SEO/OG absolute URLs).
  baseUrl: "https://jhonnaupari.github.io"
};

/* ---------------------------- TEXTO DE LAS PÁGINAS -----------------------
   Títulos, subtítulos y textos propios de cada página (antes estaban dentro
   de los .html). Edita aquí y se reflejan en la página correspondiente. */
window.PAGES = {
  about: {                                  // página "Sobre mí"
    title: "Sobre mí",                      // título grande
    cv: {                                   // la caja de CV
      title: "Currículum (CV)",
      note: "Formación, experiencia, habilidades y certificaciones (PDF).",
      button: "Ver CV"
    },
    bio: [                                  // tu biografía (un texto por párrafo)
      "Soy bachiller en Economía y Negocios Internacionales por la Universidad Peruana de Ciencias Aplicadas (UPC), donde formé parte del tercio superior. Tengo más de 1.5 años de experiencia en Planeamiento Financiero (FP&A) y control presupuestal en los sectores privado y público.",
      "Trabaje en el área de FP&A en Laureate Perú y antes en planeamiento y presupuesto en una institución del sector público. Estas experiencias me han permitido conocer distintas formas de trabajar con información financiera, analizar resultados y entender cómo se toman decisiones a partir de ellos. ",
      "En el camino he trabajado con presupuestos, proyecciones financieras, análisis de variaciones y estados de resultados (P&L). También he encontrado oportunidades para mejorar procesos y automatizar tareas mediante herramientas como Excel, VBA, Power Query y Power BI.",
      "En paralelo a mi trabajo, dedico tiempo a profundizar en herramientas y métodos de análisis cuantitativo. Me interesa especialmente la econometría, el trabajo con microdatos y el uso de métodos de machine learning e inteligencia artificial en proyectos de investigación aplicada. Es un campo en el que sigo aprendiendo y que me gustaría desarrollar cada vez más."
    ],
    trayectoriaTitle: "Trayectoria",        // subtítulo de la experiencia
    skillsTitle: "Con qué trabajo",         // subtítulo de las herramientas
    certsTitle: "Certificaciones"           // subtítulo de las certificaciones
  },
  projects: {                               // página "Proyectos"
    title: "Proyectos",
    lede: "Proyectos de datos y economía, organizados por tema.",
    sections: [                             // las secciones (nombre + descripción)
      { name: "Cotidiano", slug: "cotidiano", desc: "Preguntas de la vida diaria respondidas con datos." },
      { name: "Economía", slug: "economia", desc: "Finanzas públicas, poder adquisitivo y mercados." },
      { name: "Perú en mapas", slug: "peru-en-mapas", desc: "El país visto desde los datos geográficos." },
      { name: "Fútbol & datos", slug: "futbol-datos", desc: "Rendimiento deportivo analizado con datos." }
    ]
  },
  contact: {                                // página "Contacto"
    title: "Contacto",
    lede: "Abierto a roles, colaboraciones y conversaciones en finanzas, datos y economía."
  }
};

/* ------------------------------ EDUCACIÓN -------------------------------
   Lista de estudios. Cada { } es un título. Campos: degree (título),
   org (institución), location, period (fechas), note (distinción). */
window.EDUCATION = [
  {
    degree: { en: "B.A. in Economics & International Business", es: "Bachiller en Economía y Negocios Internacionales" },
    org: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    location: { en: "Lima, Peru", es: "Lima, Perú" },
    period: { en: "Mar 2018 — Dec 2024", es: "Mar 2018 — Dic 2024" },
    note: { en: "Top third of class", es: "Tercio Superior" }
  }
];

/* --------------------------- HABILIDADES / HERRAMIENTAS -----------------
   - focus  : lista de áreas destacadas (uso interno / resumen).
   - groups : grupos que salen en "Con qué trabajo" (Sobre mí). Cada grupo
              tiene title (nombre del grupo) e items (lista de herramientas,
              se muestran separadas por puntos). Agrega o quita items libremente. */
window.SKILLS = {
  focus: [
    "Financial Planning & Analysis (FP&A)",
    "Corporate Finance",
    "Financial Modeling & Forecasting",
    "Quant Finance",
    "Data Analytics",
    "Machine Learning"
  ],
  groups: [
    { title: { en: "Finance & ERP", es: "Finanzas & ERP" },
      items: ["Oracle PeopleSoft", "Financial Modeling", "P&L", "FP&A", "OpEx", "Forecasting"] },
    { title: { en: "Data & BI", es: "Datos & BI" },
      items: ["Excel (Advanced)", "Power Query / Pivot", "VBA", "Power BI (Advanced)", "SQL"] },
    { title: { en: "Quant analysis", es: "Análisis cuantitativo" },
      items: ["R (Advanced)", "Python", "Stata"] },
    { title: { en: "Workflow", es: "Flujo de trabajo" },
      items: ["ETL", "Git", "Reproducible workflows"] }
  ]
};

/* ------------------------------ IDIOMAS ---------------------------------
   Cada { } es un idioma: name (idioma) y level (nivel). */
window.LANGUAGES = [
  { name: { en: "Spanish", es: "Español" }, level: { en: "Native", es: "Nativo" } },
  { name: { en: "English", es: "Inglés" }, level: { en: "Intermediate (in progress)", es: "Intermedio (en progreso)" } }
];

/* --------------------------- CERTIFICACIONES ----------------------------
   Cada { } es una certificación: title (nombre), org (entidad), year (año). */
window.CERTIFICATIONS = [
  { title: "BI Essentials for Finance Analysts", org: "Corporate Finance Institute (CFI)", year: "2026" },
  { title: { en: "Introduction to Machine Learning for Public Policy", es: "Introducción a Machine Learning para Políticas Públicas" }, org: "CIES", year: "2024" },
  { title: "Learn SQL Basics for Data Science", org: "University of California, Davis", year: "2023" },
  { title: "Excel Skills for Business: Advanced", org: "Macquarie University", year: "2022" },
  { title: "Python for Everybody", org: "University of Michigan", year: "2022" },
  { title: "Bloomberg Market Concepts", org: "Bloomberg", year: "2021" }
];

/* ---------------------------- EXPERIENCIA -------------------------------
   Tu experiencia laboral, LA MÁS RECIENTE PRIMERO. Sale en la página
   Experiencia como línea de tiempo. Cada { } es un trabajo. Campos:
   - role (cargo), org (empresa), location, period (fechas).
   - points : lista de viñetas con lo que hiciste (una frase por línea).
   - stack  : herramientas usadas (etiquetas pequeñas).
   - provisional: false  → es real y verificado (no muestra "Borrador"). */
window.EXPERIENCE = [
  {
    role: { en: "FP&A Professional Intern", es: "Practicante Profesional de FP&A" },
    org: "Laureate Perú",
    location: { en: "Lima, Peru", es: "Lima, Perú" },
    period: { en: "Sep 2025 — Nov 2026", es: "Set 2025 — Nov 2026" },
    provisional: false,
    points: {
      en: [
        "Support monthly OpEx closes: loading forecasting reports, consolidating accounting provisions across 4 business units, and running multi-unit Budget vs. Actuals variance analysis to identify spend-efficiency drivers.",
        "Build and optimize ETL data workflows (Power Query/Pivot, Excel/Power BI modeling) for management reporting (CFO / Finance Director), cutting processing time and integrity errors.",
        "Coordinate with budget owners across business units (Corporate, UPC, UPN, CIBERTEC) to validate financial inputs and keep close and forecasting schedules on track.",
        "Manage daily budget transfers and reallocations across multi-unit cost centers, ensuring budget compliance and fund traceability.",
        "Maintain daily, weekly and monthly financial management reports, improving Excel/Power BI visualization and usability for faster decisions."
      ],
      es: [
        "Soporte en los cierres de mes OpEx: carga de reportes de forecasting, consolidación de provisiones contables (4 unidades de negocio) y análisis de variaciones Budget vs. Actuals multi-unidad, identificando drivers de eficiencias de gasto.",
        "Desarrollo y optimización de flujos de datos ETL (Power Query/Pivot, modelado Excel/Power BI) para reportería gerencial (CFO/Director de Finanzas), reduciendo tiempos de procesamiento y errores de integridad.",
        "Coordinación con budget owners de múltiples unidades (Corporativo, UPC, UPN, CIBERTEC) para validar inputs financieros y cumplir cronogramas de cierre y forecasting.",
        "Gestión de transferencias y traslados presupuestales diarios en centros de costo multi-unidad, asegurando compliance presupuestal y trazabilidad de fondos.",
        "Actualización y mantenimiento de reportes diarios, semanales y mensuales de gestión financiera, con mejoras de visualización y usabilidad en Excel/Power BI."
      ]
    },
    stack: ["Oracle PeopleSoft", "Excel", "Power Query", "Power BI", "SQL"]
  },
  {
    role: { en: "Planning & Budget Intern", es: "Practicante Preprofesional de Planeamiento y Presupuesto" },
    org: { en: "Instituto Vial Provincial de Chanchamayo (IVP)", es: "Instituto Vial Provincial de Chanchamayo (IVP)" },
    location: { en: "Chanchamayo, Peru", es: "Chanchamayo, Perú" },
    period: { en: "Jan 2025 — Aug 2025", es: "Ene 2025 — Ago 2025" },
    provisional: false,
    points: {
      en: [
        "Produced budget-execution reports and expense classifications in coordination with the operations area.",
        "Processed 3–5 monthly valuations for regional infrastructure contractors, with the corresponding fund reconciliation.",
        "Prepared public-fund accountability reports in compliance with local-government regulations."
      ],
      es: [
        "Elaboración de reportes de ejecución presupuestal y clasificación de gastos en coordinación con el área operativa.",
        "Procesamiento de 3 a 5 valorizaciones mensuales para contratistas de infraestructura regional, con la conciliación de fondos correspondiente.",
        "Preparación de rendiciones de fondos públicos cumpliendo las normativas de los gobiernos locales."
      ]
    },
    stack: ["Excel", "Presupuesto público"]
  },
  {
    role: { en: "Administrative & Logistics Assistant", es: "Auxiliar administrativo / logístico" },
    org: "K.L. Logistics & Tai Loy S.A.",
    location: { en: "Lima, Peru", es: "Lima, Perú" },
    period: { en: "2019 — 2022", es: "2019 — 2022" },
    provisional: false,
    points: {
      en: [
        "Supported the automation of Excel reports and operational control of high daily volume."
      ],
      es: [
        "Apoyo en la automatización de reportes en Excel y el control operativo de alto flujo diario."
      ]
    },
    stack: ["Excel", "VBA"]
  }
];

/* ------------------------------ PROYECTOS -------------------------------
   Tus proyectos. EL ORDEN IMPORTA: el inicio muestra los primeros y la
   página Proyectos los muestra todos. Para agregar uno, copia un bloque { }
   entero y edítalo. Campos de cada proyecto:
   - slug        : id corto para la URL (sin espacios ni tildes), p. ej.
                   "mi-proyecto" → se abre en project.html?slug=mi-proyecto
   - provisional : true = "Borrador · En curso"; false = terminado/presentable.
   - tag         : categoría corta (sale encima del título).
   - title       : título del proyecto.
   - teaser      : frase de una línea que lo resume.
   - stack       : lista de tecnologías usadas.
   - repo        : URL del repo en GitHub ("" = sin enlace todavía).
   - cover       : ruta a la imagen de portada (p. ej. un gráfico PNG). Opcional.
   - map         : ruta a un mapa/gráfico interactivo .html para incrustar. Opcional.
   - detail      : el contenido de la página del proyecto, con estos sub-campos:
                   problem (problema), context (contexto), data (datos),
                   method (método), results (resultados), limitations (límites). */
window.PROJECTS = [
  {
    slug: "presupuesto-publico-peru",
    section: "Economía",          /* sección en la página Proyectos: Cotidiano / Economía / Perú en mapas / Fútbol & datos */
    provisional: false,
    tag: { en: "Economics · Open data", es: "Economía · Datos abiertos" },
    title: {
      en: "Where does the Peruvian State spend the most per person?",
      es: "¿Dónde gasta más el Estado peruano por habitante?"
    },
    teaser: {
      en: "Mapping Peru's public spending per capita by region (2024).",
      es: "Mapa del gasto público per cápita por región del Perú (2024)."
    },
    stack: ["Python", "pandas", "folium", "matplotlib", "GeoJSON"],
    repo: "",
    cover: "assets/img/proyectos/presupuesto-publico-peru.png",
    map: "assets/maps/presupuesto-publico-peru.html",
    detail: {
      problem: {
        en: "Every year the Peruvian State executes hundreds of billions of soles. Looking at the total is misleading (Lima always wins); the fair question is per person: in which region does the State spend the most per inhabitant?",
        es: "Cada año el Estado peruano ejecuta cientos de miles de millones de soles. Mirar el total engaña (Lima siempre gana); la pregunta justa es por habitante: ¿en qué departamento se gasta más por cada persona?"
      },
      context: {
        en: "Public spending is the State's main lever to close regional gaps. Viewing it per capita surfaces inequalities that the absolute total hides.",
        es: "El gasto público es la principal herramienta del Estado para cerrar brechas regionales. Verlo por habitante revela desigualdades que el total absoluto esconde."
      },
      data: {
        en: "MEF Open Data: quarterly executed spending (devengado) by department (~7.7 MB/year, 2014–2026), INEI 2017 Census population by department, and departmental boundaries as GeoJSON.",
        es: "Datos Abiertos del MEF: devengado (gasto ejecutado) trimestral por departamento (~7.7 MB/año, 2014–2026), población departamental del Censo 2017 (INEI) y fronteras departamentales en GeoJSON."
      },
      method: {
        en: "Reproducible Python pipeline: download the MEF data, aggregate 51,489 rows into 25 departments, join with population and compute spending per capita; interactive choropleth (folium) and ranking chart (matplotlib).",
        es: "Pipeline reproducible en Python: descarga del devengado del MEF, agregación de 51 489 filas a 25 departamentos, unión con la población y cálculo del gasto per cápita; choropleth interactivo (folium) y ranking (matplotlib)."
      },
      results: {
        en: "Of S/ 239 billion executed in 2024, spending per capita ranges from S/ 4,240 (Lambayeque) to S/ 13,568 (Moquegua): a 3.2× gap. Lima concentrates 44.8% of the absolute total but, per inhabitant, ranks only second.",
        es: "De S/ 239 mil millones devengados en 2024, el gasto per cápita va de S/ 4 240 (Lambayeque) a S/ 13 568 (Moquegua): una brecha de 3.2×. Lima concentra el 44.8% del gasto absoluto pero, por habitante, es solo la segunda."
      },
      limitations: {
        en: "'Department' reflects where the spending is executed (the executing unit's location), not necessarily who benefits: national-government spending, executed from Lima, inflates Lima. Population is from the 2017 Census. It does not measure the execution rate (devengado/PIM).",
        es: "El 'departamento' refleja dónde se ejecuta el gasto (ubicación de la unidad ejecutora), no necesariamente a quién beneficia: el gasto del gobierno nacional, ejecutado desde Lima, infla a Lima. Se usa población del Censo 2017. No mide el % de ejecución (devengado/PIM)."
      }
    }
  },
  {
    slug: "financial-forecasting-automation",
    section: "Economía",
    provisional: true,
    tag: { en: "Finance · Automation", es: "Finanzas · Automatización" },
    title: { en: "Financial Forecasting & Automation", es: "Forecasting Financiero y Automatización" },
    teaser: {
      en: "Forecasting models and automated reporting to shorten the planning cycle.",
      es: "Modelos de proyección y reporting automatizado para acortar el ciclo de planeamiento."
    },
    stack: ["Python", "SQL", "Power BI", "Excel"],
    repo: "",
    detail: {
      problem: { en: "Manual forecasting and reporting is slow and error-prone, delaying decisions.", es: "La proyección y el reporting manuales son lentos y propensos a errores, lo que retrasa decisiones." },
      context: { en: "Placeholder context. Describe the setting and why it mattered.", es: "Contexto provisional. Describe el entorno y por qué importaba." },
      data: { en: "To be documented.", es: "Por documentar." },
      method: { en: "To be documented — modelling and automation approach.", es: "Por documentar — enfoque de modelado y automatización." },
      results: { en: "To be documented. Do not present estimated metrics as final.", es: "Por documentar. No presentar métricas estimadas como finales." },
      limitations: { en: "To be documented.", es: "Por documentar." }
    }
  },
  {
    slug: "ml-football-performance",
    section: "Fútbol & datos",
    provisional: true,
    tag: { en: "Machine Learning · Sports", es: "Machine Learning · Deporte" },
    title: { en: "Machine Learning & Football Performance", es: "Machine Learning y Rendimiento en Fútbol" },
    teaser: {
      en: "Applying ML to football performance data to find signal in the noise.",
      es: "Aplicar ML a datos de rendimiento futbolístico para encontrar señal en el ruido."
    },
    stack: ["Python", "scikit-learn", "pandas"],
    repo: "",
    detail: {
      problem: { en: "Placeholder — the predictive question this project answers.", es: "Provisional — la pregunta predictiva que resuelve este proyecto." },
      context: { en: "Placeholder context.", es: "Contexto provisional." },
      data: { en: "To be documented.", es: "Por documentar." },
      method: { en: "To be documented.", es: "Por documentar." },
      results: { en: "To be documented.", es: "Por documentar." },
      limitations: { en: "To be documented.", es: "Por documentar." }
    }
  },
  {
    slug: "applied-economics-research",
    section: "Economía",
    provisional: true,
    tag: { en: "Econometrics · Research", es: "Econometría · Investigación" },
    title: { en: "Applied Economics Research", es: "Investigación en Economía Aplicada" },
    teaser: {
      en: "Econometric analysis of microdata to study an applied economic question.",
      es: "Análisis econométrico de microdatos para estudiar una pregunta económica aplicada."
    },
    stack: ["R", "Stata", "Econometrics"],
    repo: "",
    detail: {
      problem: { en: "Placeholder — the research question and its relevance.", es: "Provisional — la pregunta de investigación y su relevancia." },
      context: { en: "Placeholder context.", es: "Contexto provisional." },
      data: { en: "To be documented (e.g. household survey microdata).", es: "Por documentar (p. ej. microdatos de encuestas de hogares)." },
      method: { en: "To be documented — identification strategy and models.", es: "Por documentar — estrategia de identificación y modelos." },
      results: { en: "To be documented.", es: "Por documentar." },
      limitations: { en: "To be documented.", es: "Por documentar." }
    }
  },
  {
    slug: "data-analytics-dashboards",
    section: "Economía",
    provisional: true,
    tag: { en: "Analytics · BI", es: "Analítica · BI" },
    title: { en: "Data Analytics Dashboards", es: "Dashboards de Analítica de Datos" },
    teaser: {
      en: "Interactive dashboards that turn raw data into decisions.",
      es: "Dashboards interactivos que convierten datos crudos en decisiones."
    },
    stack: ["Power BI", "SQL", "Power Query"],
    repo: "",
    detail: {
      problem: { en: "Placeholder — the reporting/analytics gap this closes.", es: "Provisional — la brecha de reporting/analítica que cubre." },
      context: { en: "Placeholder context.", es: "Contexto provisional." },
      data: { en: "To be documented.", es: "Por documentar." },
      method: { en: "To be documented.", es: "Por documentar." },
      results: { en: "To be documented.", es: "Por documentar." },
      limitations: { en: "To be documented.", es: "Por documentar." }
    }
  }
];

/* ------------------------------ INVESTIGACIÓN ---------------------------
   Piezas de investigación (salen en "Investigación", dentro de Sobre mí).
   Campos: type (tipo), title, abstract (resumen), links (enlaces). */
window.RESEARCH = [
  {
    slug: "thesis-wip",
    provisional: true,
    type: { en: "Thesis · In progress", es: "Tesis · En curso" },
    title: { en: "Economics thesis (working title)", es: "Tesis de Economía (título provisional)" },
    abstract: {
      en: "Placeholder abstract. A short summary of the research question, data and method will go here once defined.",
      es: "Resumen provisional. Aquí irá un breve resumen de la pregunta, datos y método una vez definidos."
    },
    links: []
  }
];

/* ------------------------------ ESCRITURA / BLOG ------------------------
   Artículos (la página de escritura está oculta hasta tu primer post real).
   Campos: slug (id de URL), date (fecha), readingTime, title, excerpt
   (entradilla), tags, body (el cuerpo: lista de bloques { h2 } o { p }). */
window.WRITING = [
  {
    slug: "hello-world",
    provisional: true,
    date: "",
    readingTime: { en: "3 min read", es: "3 min de lectura" },
    title: { en: "Why I'm building in public", es: "Por qué construyo en público" },
    excerpt: {
      en: "A short first note on economics, data and the questions I want to explore here.",
      es: "Una primera nota breve sobre economía, datos y las preguntas que quiero explorar aquí."
    },
    tags: ["Meta"],
    body: {
      en: [
        { h2: "A place to think out loud" },
        { p: "This is a placeholder article. Replace it with your first real post. The writing section is designed for short, rigorous notes on economics, finance, machine learning and AI." },
        { p: "Each post lives as an item in the WRITING array in assets/js/data.js — no build step required." }
      ],
      es: [
        { h2: "Un lugar para pensar en voz alta" },
        { p: "Este es un artículo provisional. Reemplázalo con tu primer post real. La sección de escritura está pensada para notas breves y rigurosas sobre economía, finanzas, machine learning e IA." },
        { p: "Cada post es un ítem del arreglo WRITING en assets/js/data.js — sin paso de build." }
      ]
    }
  }
];

/* ---------------- MAPA DE PERFIL (antiguo hero interactivo) --------------
   NOTA: hoy el inicio NO usa este mapa (lo rediseñamos al estilo limpio).
   Se conserva por si quieres volver a usarlo en el futuro; puedes ignorarlo.
   Si lo reactivaras: cada { } es una pestaña; core = nodo central,
   nodes = conceptos alrededor, sub = subconceptos (un arreglo por nodo, en el
   mismo orden), define = la frase "cómo me defino". */
window.PROFILE_MAP = [
  {
    key: "perfil",
    tab: { en: "Profile", es: "Perfil" },
    hint: { en: "PROFILE", es: "PERFIL" },
    core: { en: "Economist", es: "Economista" },
    nodes: [
      { en: "Finance", es: "Finanzas" },
      { en: "Data", es: "Datos" },
      { en: "Research", es: "Investigación" },
      { en: "Modeling", es: "Modelado" },
      { en: "Decision", es: "Decisión" },
      { en: "AI", es: "IA" }
    ],
    sub: [
      ["FP&A", "Forecasting", { en: "Budget", es: "Presupuesto" }],
      ["Power BI", "SQL", "ETL"],
      [{ en: "Econometrics", es: "Econometría" }, { en: "Microdata", es: "Microdatos" }, { en: "Causality", es: "Causalidad" }],
      [{ en: "Scenarios", es: "Escenarios" }, { en: "Sensitivity", es: "Sensibilidad" }, "P&L"],
      [{ en: "Reporting", es: "Reportería" }, { en: "Variance", es: "Variaciones" }, "Insights"],
      ["Machine Learning", { en: "Automation", es: "Automatización" }, { en: "Prediction", es: "Predicción" }]
    ],
    define: {
      en: "An FP&A economist who reads the economy through data and builds the tools to decide.",
      es: "Economista de FP&A que lee la economía con datos y construye las herramientas para decidir."
    }
  },
  {
    key: "finanzas",
    tab: { en: "Finance", es: "Finanzas" },
    hint: { en: "FINANCE", es: "FINANZAS" },
    core: "FP&A",
    nodes: [
      "Forecast",
      "P&L",
      { en: "Budget", es: "Presupuesto" },
      { en: "Modeling", es: "Modelado" },
      { en: "Variance", es: "Variaciones" },
      "Reporting"
    ],
    sub: [
      [{ en: "Projection", es: "Proyección" }, { en: "Scenarios", es: "Escenarios" }, "Drivers"],
      [{ en: "Revenue", es: "Ingresos" }, { en: "Costs", es: "Costos" }, { en: "Margins", es: "Márgenes" }],
      ["Budget", "OpEx", { en: "Control", es: "Control" }],
      [{ en: "Assumptions", es: "Supuestos" }, { en: "Sensitivity", es: "Sensibilidad" }, { en: "Valuation", es: "Valuación" }],
      ["Budget vs Actual", { en: "Deviations", es: "Desvíos" }, { en: "Analysis", es: "Análisis" }],
      ["Dashboards", { en: "Management", es: "Gerencial" }, "KPIs"]
    ],
    define: {
      en: "I turn scattered numbers into a clear picture: forecasting, P&L and budget control.",
      es: "Convierto números dispersos en una imagen clara: forecasting, P&L y control presupuestal."
    }
  },
  {
    key: "datos",
    tab: { en: "Data", es: "Datos" },
    hint: { en: "DATA", es: "DATOS" },
    core: "Data / BI",
    nodes: ["Power BI", "SQL", "ETL", "Power Query", "Excel", "Dashboards"],
    sub: [
      ["DAX", { en: "Modeling", es: "Modelado" }, { en: "Visuals", es: "Visuales" }],
      ["Queries", "Joins", { en: "Views", es: "Vistas" }],
      [{ en: "Extraction", es: "Extracción" }, { en: "Cleaning", es: "Limpieza" }, { en: "Load", es: "Carga" }],
      [{ en: "Transformation", es: "Transformación" }, "M", { en: "Automation", es: "Automatización" }],
      ["Power Pivot", "VBA", { en: "Formulas", es: "Fórmulas" }],
      ["KPIs", { en: "Reporting", es: "Reportería" }, { en: "Visualization", es: "Visualización" }]
    ],
    define: {
      en: "I automate and visualize the data flow end to end.",
      es: "Automatizo y visualizo el flujo de datos de punta a punta."
    }
  },
  {
    key: "research",
    tab: { en: "Research", es: "Investigación" },
    hint: { en: "RESEARCH", es: "INVESTIGACIÓN" },
    core: "Research",
    nodes: [
      { en: "Econometrics", es: "Econometría" },
      { en: "Microdata", es: "Microdatos" },
      { en: "ML / AI", es: "ML / IA" },
      "Python / R",
      { en: "Economics", es: "Economía" },
      { en: "Evidence", es: "Evidencia" }
    ],
    sub: [
      [{ en: "Regression", es: "Regresión" }, "Panel", { en: "Time series", es: "Series" }],
      [{ en: "Surveys", es: "Encuestas" }, { en: "Households", es: "Hogares" }, { en: "Sampling", es: "Muestreo" }],
      [{ en: "Classification", es: "Clasificación" }, { en: "Prediction", es: "Predicción" }, "Features"],
      ["pandas", "tidyverse", "Scripts"],
      [{ en: "Applied", es: "Aplicada" }, "Micro", { en: "Policy", es: "Política" }],
      [{ en: "Causality", es: "Causalidad" }, { en: "Robustness", es: "Robustez" }, { en: "Inference", es: "Inferencia" }]
    ],
    define: {
      en: "Econometric rigor and microdata, with machine learning applied to economics.",
      es: "Rigor econométrico y microdatos, con machine learning aplicado a economía."
    }
  }
];
