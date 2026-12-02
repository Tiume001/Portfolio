// ==========================================================================
// MATTIA SCARPA — PORTFOLIO ENGINE
// Lenis Smooth Scroll, GSAP Orchestration, Theme Engine & Interactions
// ==========================================================================

// ==================== 1. THEME ENGINE ====================
const THEMES = {
    monochrome: { name: 'Obsidian Silver', color: '#f5f5f5', bg: '#0a0a0a' },
    emerald:    { name: 'Cyber Emerald',  color: '#00ffaa', bg: '#050d0a' },
    cyan:       { name: 'Electric Cyan',   color: '#00e5ff', bg: '#050a12' },
    violet:     { name: 'Violet Synth',    color: '#c084fc', bg: '#0b0614' },
    amber:      { name: 'Solar Amber',     color: '#fbbf24', bg: '#0d0a05' },
    crimson:    { name: 'Neon Crimson',    color: '#ff2d55', bg: '#0e0508' }
};

function setTheme(themeKey) {
    if (!THEMES[themeKey]) themeKey = 'monochrome';
    
    document.documentElement.setAttribute('data-theme', themeKey);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && THEMES[themeKey].bg) {
        metaTheme.setAttribute('content', THEMES[themeKey].bg);
    }
    try {
        localStorage.setItem('portfolio_theme', themeKey);
    } catch(e) {}

    // Aggiorna indicatore colore bottone
    const indicator = document.getElementById('themeActiveIndicator');
    if (indicator) {
        indicator.style.backgroundColor = THEMES[themeKey].color;
        indicator.style.boxShadow = `0 0 10px ${THEMES[themeKey].color}`;
    }

    // Aggiorna stato attivo nel menu desktop e mobile
    document.querySelectorAll('.theme-option, .mobile-theme-btn').forEach(opt => {
        if (opt.getAttribute('data-theme') === themeKey) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });
}

// Inizializzazione Theme Engine
function initThemeEngine() {
    let saved = 'monochrome';
    try {
        saved = localStorage.getItem('portfolio_theme') || 'monochrome';
    } catch(e) {}
    setTheme(saved);

    const toggleBtn = document.getElementById('themeToggleBtn');
    const themeMenu = document.getElementById('themeMenu');

    if (toggleBtn && themeMenu) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Close language menu if open
            const langMenu = document.getElementById('langMenu');
            if (langMenu && langMenu.classList.contains('open')) {
                langMenu.classList.remove('open');
                const lBtn = document.getElementById('langToggleBtn');
                if (lBtn) lBtn.setAttribute('aria-expanded', 'false');
            }

            const isOpen = themeMenu.classList.contains('open');
            if (isOpen) {
                closeThemeMenu();
            } else {
                openThemeMenu();
            }
        });

        // Selezione tema
        document.querySelectorAll('.theme-option').forEach(opt => {
            opt.addEventListener('click', (e) => {
                e.stopPropagation();
                const chosen = opt.getAttribute('data-theme');
                setTheme(chosen);
                closeThemeMenu();
            });
        });

        // Chiusura al click esterno
        document.addEventListener('click', (e) => {
            if (!themeMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
                closeThemeMenu();
            }
        });

        // Chiusura con tasto Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeThemeMenu();
        });
    }

    function openThemeMenu() {
        themeMenu.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closeThemeMenu() {
        if (themeMenu) themeMenu.classList.remove('open');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }
}
initThemeEngine();

// ==================== 1B. MULTI-LANGUAGE TRANSLATION ENGINE ====================
const TRANSLATIONS = {
    it: {
        nav_about: "About",
        nav_approach: "Approach",
        nav_work: "Work",
        nav_skills: "Skills",
        nav_experience: "Experience",
        nav_contact: "Contact",
        theme_menu_header: "Tonalità di Colore",
        theme_btn_text: "Palette",
        lang_select_title: "Seleziona Lingua",
        mobile_theme_title: "Tonalità di Colore",
        mobile_lang_title: "Lingua",
        hero_badge: "Full-Stack & IT Systems Specialist • Venice, IT",
        hero_roles: [
            'Full-Stack Developer',
            'Creative Technologist',
            'Ingegnere iOS & Swift',
            'Specialista IT & DevOps'
        ],
        hero_subtitle: "Developer &bull; Creative Technologist &bull; Based in Venice, Italy",
        hero_scroll: "Scroll",
        about_label: "( About )",
        about_line_1: "Realizzo siti web e applicazioni al confine tra",
        about_line_2: "ingegneria solida e design ricercato.",
        about_line_3: "Con oltre 5 anni di esperienza, la mia visione va",
        about_line_4: "oltre la scrittura del codice: guido i clienti dal concept",
        about_line_5: "al rilascio e coordino l'intero comparto operativo e",
        about_line_6: "gestionale IT, offrendo soluzioni digitali complete",
        about_line_7: "ed end-to-end pronte per il mercato.",
        stat_years: "Anni di Esperienza",
        stat_projects: "Progetti Rilasciati",
        stat_tech: "Tech Stack",
        approach_label: "( How I Work )",
        approach_s1_title: "Understand",
        approach_s1_desc: "Ogni grande prodotto nasce da una comprensione profonda. Analizzo requisiti, esigenze degli utenti e vincoli tecnici per tracciare la strada ideale.",
        approach_s2_title: "Architect",
        approach_s2_desc: "Un'architettura pulita è il fondamento del software scalabile. Progetto sistemi manutenibili, testabili e pronti ad evolvere nel tempo.",
        approach_s3_title: "Build",
        approach_s3_desc: "Scrivere codice è artigianato digitale. Ogni riga è intenzionale: performante, accessibile e manutenibile, utilizzando strumenti moderni.",
        approach_s4_title: "Refine",
        approach_s4_desc: "L'ultimo 10% fa tutta la differenza. Ottimizzo le performance, rifinisco le micro-interazioni e curo ogni minimo dettaglio prima del rilascio.",
        work_label: "( Selected Work )",
        work_title: "Featured Projects",
        work_toggle_all: "Mostra tutti (7)",
        work_toggle_less: "Mostra meno",
        skills_label: "( Tech Stack )",
        skills_title: "Skills & Tools",
        skills_bento1_title: "Frontend & Mobile",
        skills_bento1_sub: "Client-Side Engineering",
        skills_bento1_react_desc: "Sviluppo di Web App PWA e SPA/SSR ad alte prestazioni, App Router, State Management reattivo e ottimizzazione Core Web Vitals.",
        skills_bento1_swift_desc: "Sviluppo iOS/macOS nativo e mappe geospaziali avanzate (Apple MapKit JS 5, Leaflet/OSM), routing multimodale live, telemetria e autenticazione biometrica.",
        skills_bento1_ui_desc: "Design system multi-tema, siti multilingua (i18n) zero-dipendenze, micro-animazioni 60/120fps con GSAP/Lenis, gallerie zoom e accessibilità.",
        skills_bento2_title: "Backend & Data",
        skills_bento2_sub: "Storage, API & Cloud BaaS",
        skills_bento2_supa_desc: "Modellazione schemi relazionali, politiche Row-Level Security (RLS), sincronizzazione real-time e Object Storage S3 su Cloudflare R2 con Presigned URL.",
        skills_bento2_node_desc: "Microservizi asincroni, REST API e automazione di parser per importazione e geocodifica di dataset complessi (Excel/JSON).",
        skills_bento2_php_desc: "Architettura MVC, gestione middleware, routing avanzato e persistenza con Eloquent ORM.",
        skills_bento3_title: "Enterprise IT & Virtualization",
        skills_bento3_sub: "Infrastructure & Security",
        skills_bento3_vmware_desc: "Deploy e gestione hypervisor bare-metal, configurazione VM, isolamento reti vSwitch e piani di continuità operativa.",
        skills_bento3_mail_desc: "Protezione perimetrale della posta (anti-phishing, spoofing, policy SPF/DKIM/DMARC) e archiviazione forense a norma.",
        skills_bento4_title: "DevOps, Mesh & AI",
        skills_bento4_sub: "Containers, Networking & Tools",
        skills_bento4_docker_desc: "Scrittura Dockerfile e configurazioni multi-container per isolare nodi applicativi, PBX VoIP e deploy automatizzato tramite script.",
        skills_bento4_tail_desc: "Reti private cifrate point-to-point (WireGuard), tunneling zero-trust e routing sicuro senza porte pubbliche esposte.",
        skills_bento4_ai_desc: "Integrazione modelli LLM (Anthropic Claude API), prompt engineering avanzato, Git/GitHub CI-CD e prototipazione UI/UX.",
        certs_label: "( Credentials )",
        certs_title: "Certificazioni & Attestati",
        certs_sub: "Verified Credentials",
        certs_anthropic_title: "Anthropic AI & Claude Certificates",
        certs_anthropic_desc: "Attestati ufficiali sullo sviluppo di soluzioni AI, prompt engineering e integrazione dei modelli di Anthropic.",
        certs_hackerrank_title: "HackerRank Skill Certifications",
        certs_hackerrank_desc: "Valutazioni ufficiali sulle competenze tecniche di programmazione in JavaScript, CSS3 e Python.",
        certs_aulab_title: "Aulab Hackademy Attestati",
        certs_aulab_desc: "Attestati di completamento e specializzazione nel percorso Full-Stack Web Development.",
        certs_coursera_title: "Coursera Project Certificate",
        certs_coursera_desc: "Certificazione di progetto pratico autorizzata da Coursera Project Network per lo sviluppo su WordPress.",
        certs_view_pdf: "Vedi PDF",
        certs_cert_1: "Attestato I",
        certs_cert_2: "Attestato II",
        certs_count_2: "2 Certificati",
        certs_count_3: "3 Certificati",
        certs_count_2_att: "2 Attestati",
        certs_verified: "Verificato",
        experience_label: "( Experience )",
        experience_title: "Where I've Worked",
        experience_toggle_all: "Mostra tutte le esperienze (5)",
        experience_toggle_less: "Mostra meno",
        exp_0_role: "Freelance Web Designer & Developer",
        exp_0_desc: "Progettazione e sviluppo del sito web ufficiale per una villa panoramica vista Isole Egadi. Architettura multilingua (IT/EN/DE) zero-dipendenze, galleria interattiva con zoom 3.5x, mappa Leaflet locale, 5 palette cromatiche live e prenotazione diretta senza commissioni.",
        exp_1_role: "IT Specialist",
        exp_1_desc: "Progettazione e deploy dell'infrastruttura IT end-to-end per una nave da trasporto marittimo. Creazione da zero di reti server ad alta affidabilità per un ambiente complesso e isolato.",
        exp_2_role: "Freelance Frontend Developer",
        exp_2_desc: "Progettazione e sviluppo di una web app su misura per un'attività di guide turistiche a Venezia. Gestione del ciclo frontend completo: design reattivo, performance elevate e audio offline.",
        exp_3_role: "E-Waste Logistics & Internal Developer",
        exp_3_desc: "Gestione logistica marittima per lo smaltimento di rifiuti tecnologici nei canali di Venezia. Ho progettato e sviluppato un'applicazione geospaziale con database per tracciare i cantieri e ottimizzare i flussi interni.",
        exp_4_role: "Digitalization & Data Management",
        exp_4_desc: "Digitalizzazione e catalogazione di manoscritti storici e migrazione nei sistemi archivistici bibliotecari. Questa esperienza ha consolidato solide basi nella gestione di banche dati e precisione archivistica.",
        cta_label: "( Get In Touch )",
        cta_line_1: "LET'S BUILD",
        cta_line_2: "SOMETHING",
        cta_line_3: "TOGETHER",
        footer_rights: "Designed & Developed by Mattia Scarpa",
        footer_back_top: "Torna su",
        retro_toggle_text: "Modalità 1995",
        modal_project_title: "Il Progetto",
        modal_role: "Ruolo",
        modal_year: "Anno",
        modal_link: "Link",
        modal_visit: "Visita il sito live",
        modal_gallery: "Galleria",
        loader_init: "Inizializzazione",
        loader_styles: "Stile e layout",
        loader_fonts: "Tipografia",
        loader_assets: "Risorse visive",
        loader_ready: "Pronto"
    },
    en: {
        nav_about: "About",
        nav_approach: "Approach",
        nav_work: "Work",
        nav_skills: "Skills",
        nav_experience: "Experience",
        nav_contact: "Contact",
        theme_menu_header: "Color Palette",
        theme_btn_text: "Palette",
        lang_select_title: "Select Language",
        mobile_theme_title: "Color Palette",
        mobile_lang_title: "Language",
        hero_badge: "Full-Stack & IT Systems Specialist • Venice, IT",
        hero_roles: [
            'Full-Stack Developer',
            'Creative Technologist',
            'iOS & Swift Engineer',
            'IT Systems & DevOps Specialist'
        ],
        hero_subtitle: "Developer &bull; Creative Technologist &bull; Based in Venice, Italy",
        hero_scroll: "Scroll",
        about_label: "( About )",
        about_line_1: "I build websites and applications that sit at the",
        about_line_2: "intersection of clean engineering and thoughtful design.",
        about_line_3: "With 5+ years of experience, my focus goes",
        about_line_4: "beyond writing code: I guide clients from concept",
        about_line_5: "to launch and oversee the entire operational and",
        about_line_6: "managerial side of the IT department, delivering",
        about_line_7: "comprehensive, end-to-end digital solutions.",
        stat_years: "Years Experience",
        stat_projects: "Projects Shipped",
        stat_tech: "Tech Stack",
        approach_label: "( How I Work )",
        approach_s1_title: "Understand",
        approach_s1_desc: "Every great product starts with deep understanding. I dive into requirements, user needs, and technical constraints to map the optimal path forward.",
        approach_s2_title: "Architect",
        approach_s2_desc: "Clean architecture is the foundation of scalable software. I design systems that are maintainable, testable, and built to evolve with your product.",
        approach_s3_title: "Build",
        approach_s3_desc: "Writing code is craftsmanship. Every line is intentional — performant, accessible, and maintainable. I build with modern tools and proven patterns.",
        approach_s4_title: "Refine",
        approach_s4_desc: "The last 10% makes all the difference. I optimize performance, polish interactions, and ensure every detail meets the highest standard before delivery.",
        work_label: "( Selected Work )",
        work_title: "Featured Projects",
        work_toggle_all: "Show all (7)",
        work_toggle_less: "Show less",
        skills_label: "( Tech Stack )",
        skills_title: "Skills & Tools",
        skills_bento1_title: "Frontend & Mobile",
        skills_bento1_sub: "Client-Side Engineering",
        skills_bento1_react_desc: "High-performance PWA & SPA/SSR development, Next.js 16 App Router, reactive state management, and Core Web Vitals optimization.",
        skills_bento1_swift_desc: "Native iOS/macOS engineering and advanced geospatial mapping (Apple MapKit JS 5, Leaflet/OSM), live multimodal routing, telemetry, and biometric auth.",
        skills_bento1_ui_desc: "Multi-theme design systems, zero-dependency multilingual (i18n) sites, 60/120fps GSAP/Lenis motion choreography, zoom galleries, and accessibility.",
        skills_bento2_title: "Backend & Data",
        skills_bento2_sub: "Storage, API & Cloud BaaS",
        skills_bento2_supa_desc: "Relational schema modeling, Row-Level Security (RLS) policies, real-time sync, and S3-compatible object storage on Cloudflare R2 with presigned URLs.",
        skills_bento2_node_desc: "Asynchronous microservices, REST APIs, and automated parsing tools for importing and geocoding complex datasets.",
        skills_bento2_php_desc: "MVC architecture, middleware handling, advanced routing, and database persistence with Eloquent ORM.",
        skills_bento3_title: "Enterprise IT & Virtualization",
        skills_bento3_sub: "Infrastructure & Security",
        skills_bento3_vmware_desc: "Bare-metal hypervisor deployment, VM provisioning, isolated vSwitch networking, and business continuity planning.",
        skills_bento3_mail_desc: "Perimeter email security (anti-phishing, anti-spoofing, SPF/DKIM/DMARC enforcement) and legally compliant email archiving.",
        skills_bento4_title: "DevOps, Mesh & AI",
        skills_bento4_sub: "Containers, Networking & Tools",
        skills_bento4_docker_desc: "Dockerfile authoring, multi-container stacks for isolated application nodes, PBX VoIP, and automated shell deployment scripts.",
        skills_bento4_tail_desc: "Encrypted point-to-point mesh networks (WireGuard), zero-trust tunneling, and secure private routing without open public ports.",
        skills_bento4_ai_desc: "LLM integration (Anthropic Claude API), advanced prompt engineering, Git/GitHub CI-CD workflows, and UI/UX prototyping.",
        certs_label: "( Credentials )",
        certs_title: "Certifications & Credentials",
        certs_sub: "Verified Credentials",
        certs_anthropic_title: "Anthropic AI & Claude Certificates",
        certs_anthropic_desc: "Official credentials in AI application development, advanced prompt engineering, and Anthropic model integration.",
        certs_hackerrank_title: "HackerRank Skill Certifications",
        certs_hackerrank_desc: "Official assessments and validated skills in JavaScript, CSS3, and Python programming.",
        certs_aulab_title: "Aulab Hackademy Certificates",
        certs_aulab_desc: "Certificates of completion and specialization in Full-Stack Web Development.",
        certs_coursera_title: "Coursera Project Certificate",
        certs_coursera_desc: "Hands-on project certification authorized by Coursera Project Network for WordPress development.",
        certs_view_pdf: "View PDF",
        certs_cert_1: "Certificate I",
        certs_cert_2: "Certificate II",
        certs_count_2: "2 Certificates",
        certs_count_3: "3 Certificates",
        certs_count_2_att: "2 Certificates",
        certs_verified: "Verified",
        experience_label: "( Experience )",
        experience_title: "Where I've Worked",
        experience_toggle_all: "Show all experiences (5)",
        experience_toggle_less: "Show less",
        exp_0_role: "Freelance Web Designer & Developer",
        exp_0_desc: "Designed and developed the official website for a panoramic Sicilian villa overlooking the Egadi Islands. Built a zero-dependency trilingual (IT/EN/DE) architecture featuring a 3.5x interactive zoom gallery, locally hosted Leaflet map, 5 live color palettes, and zero-commission direct booking.",
        exp_1_role: "IT Specialist",
        exp_1_desc: "Designed and deployed the end-to-end IT infrastructure for a maritime vessel. Built robust server networks from scratch and engineered high-availability networking solutions tailored for a complex, isolated environment.",
        exp_2_role: "Freelance Frontend Developer",
        exp_2_desc: "Designed and developed a custom website for a local tour guide business in Venice. Managed the complete frontend lifecycle, focusing on responsive design, performance optimization, and translating real client requirements into an engaging digital experience.",
        exp_3_role: "E-Waste Logistics & Internal Developer",
        exp_3_desc: "Managed maritime logistics for technological waste disposal across Venice, overseeing the entire lifecycle from client collection to mainland processing centers. Combining this operational insight with my tech skills, I independently designed and developed a database-driven map application to track jobs and streamline internal workflows.",
        exp_4_role: "Digitalization & Data Management",
        exp_4_desc: "Managed the digital transition of historical manuscripts by cataloging physical assets and migrating them into complex library management systems. This early experience built a strong foundation in database management, digital archiving, and organizational precision.",
        cta_label: "( Get In Touch )",
        cta_line_1: "LET'S BUILD",
        cta_line_2: "SOMETHING",
        cta_line_3: "TOGETHER",
        footer_rights: "Designed & Developed by Mattia Scarpa",
        footer_back_top: "Back to top",
        retro_toggle_text: "1995 Mode",
        modal_project_title: "The Project",
        modal_role: "Role",
        modal_year: "Year",
        modal_link: "Link",
        modal_visit: "Visit live website",
        modal_gallery: "Gallery",
        loader_init: "Initializing",
        loader_styles: "Styles & layout",
        loader_fonts: "Typography",
        loader_assets: "Visual assets",
        loader_ready: "Ready"
    },
    es: {
        nav_about: "Sobre mí",
        nav_approach: "Método",
        nav_work: "Proyectos",
        nav_skills: "Habilidades",
        nav_experience: "Experiencia",
        nav_contact: "Contacto",
        theme_menu_header: "Paleta de Colores",
        theme_btn_text: "Paleta",
        lang_select_title: "Seleccionar Idioma",
        mobile_theme_title: "Paleta de Colores",
        mobile_lang_title: "Idioma",
        hero_badge: "Especialista Full-Stack y Sistemas IT • Venecia, IT",
        hero_roles: [
            'Desarrollador Full-Stack',
            'Tecnólogo Creativo',
            'Ingeniero iOS y Swift',
            'Especialista IT y DevOps'
        ],
        hero_subtitle: "Desarrollador &bull; Tecnólogo Creativo &bull; Basado en Venecia, Italia",
        hero_scroll: "Desplazar",
        about_label: "( Sobre mí )",
        about_line_1: "Desarrollo sitios web y aplicaciones en la",
        about_line_2: "intersección entre ingeniería limpia y diseño reflexivo.",
        about_line_3: "Con más de 5 años de experiencia, mi enfoque va",
        about_line_4: "más allá de escribir código: guío a los clientes desde",
        about_line_5: "el concepto al lanzamiento y coordino la gestión operativa",
        about_line_6: "del departamento IT, brindando soluciones digitales",
        about_line_7: "integrales y escalables de extremo a extremo.",
        stat_years: "Años de Experiencia",
        stat_projects: "Proyectos Entregados",
        stat_tech: "Stack Tecnológico",
        approach_label: "( Mi Método )",
        approach_s1_title: "Comprender",
        approach_s1_desc: "Cada gran producto comienza con una comprensión profunda. Analizo requerimientos, necesidades de usuario y restricciones técnicas para trazar el camino óptimo.",
        approach_s2_title: "Arquitectura",
        approach_s2_desc: "Una arquitectura limpia es la base de un software escalable. Diseño sistemas mantenibles, testeables y preparados para evolucionar con su producto.",
        approach_s3_title: "Construir",
        approach_s3_desc: "Escribir código es artesanía digital. Cada línea es intencional: de alto rendimiento, accesible y mantenible, utilizando herramientas modernas.",
        approach_s4_title: "Perfeccionar",
        approach_s4_desc: "El último 10% marca toda la diferencia. Optimizo el rendimiento, pulo las interacciones y cuido cada detalle antes del lanzamiento.",
        work_label: "( Proyectos Seleccionados )",
        work_title: "Proyectos Destacados",
        work_toggle_all: "Mostrar todos (7)",
        work_toggle_less: "Mostrar menos",
        skills_label: "( Stack Tecnológico )",
        skills_title: "Habilidades & Herramientas",
        skills_bento1_title: "Frontend & Mobile",
        skills_bento1_sub: "Ingeniería Client-Side",
        skills_bento1_react_desc: "Desarrollo de Web Apps PWA y SPA/SSR de alto rendimiento, Next.js 16 App Router, gestión de estado reactiva y optimización de Core Web Vitals.",
        skills_bento1_swift_desc: "Desarrollo nativo iOS/macOS y mapas geoespaciales avanzados (Apple MapKit JS 5, Leaflet/OSM), rutas multimodales en vivo, telemetría y autenticación biométrica.",
        skills_bento1_ui_desc: "Sistemas de diseño multitema, sitios multilingües (i18n) sin dependencias, animaciones a 60/120fps con GSAP/Lenis, galerías con zoom y accesibilidad.",
        skills_bento2_title: "Backend & Datos",
        skills_bento2_sub: "Almacenamiento, API & Cloud BaaS",
        skills_bento2_supa_desc: "Modelado de esquemas relacionales, políticas Row-Level Security (RLS), sincronización en tiempo real y Object Storage S3 en Cloudflare R2 con URLs prefirmadas.",
        skills_bento2_node_desc: "Microservicios asíncronos, APIs REST y herramientas automáticas para importación y geocodificación de datos complejos (Excel/JSON).",
        skills_bento2_php_desc: "Arquitectura MVC, gestión de middleware, enrutamiento avanzado y persistencia con Eloquent ORM.",
        skills_bento3_title: "IT Empresarial & Virtualización",
        skills_bento3_sub: "Infraestructura & Seguridad",
        skills_bento3_vmware_desc: "Despliegue y gestión de hipervisores bare-metal, configuración de VMs, redes vSwitch aisladas y planes de contingencia operativa.",
        skills_bento3_mail_desc: "Seguridad perimetral del correo (antiphishing, antispoofing, directivas SPF/DKIM/DMARC) y archivado forense normativo.",
        skills_bento4_title: "DevOps, Mesh & IA",
        skills_bento4_sub: "Contenedores, Redes & Herramientas",
        skills_bento4_docker_desc: "Creación de Dockerfiles y pilas multi-contenedor para aislar aplicaciones y PBX VoIP, y despliegue automatizado con scripts.",
        skills_bento4_tail_desc: "Redes privadas cifradas punto a punto (WireGuard), túneles zero-trust y enrutamiento seguro sin puertos públicos abiertos.",
        skills_bento4_ai_desc: "Integración de modelos LLM (Anthropic Claude API), ingeniería de prompts avanzada, flujos CI/CD en Git/GitHub y prototipado UI/UX.",
        certs_label: "( Credenciales )",
        certs_title: "Certificaciones y Títulos",
        certs_sub: "Credenciales Verificadas",
        certs_anthropic_title: "Certificados Anthropic AI y Claude",
        certs_anthropic_desc: "Certificados oficiales sobre desarrollo de soluciones de IA, ingeniería de prompts e integración de modelos de Anthropic.",
        certs_hackerrank_title: "Certificaciones HackerRank",
        certs_hackerrank_desc: "Evaluaciones oficiales y competencias técnicas validadas en programación JavaScript, CSS3 y Python.",
        certs_aulab_title: "Certificados Aulab Hackademy",
        certs_aulab_desc: "Certificados de finalización y especialización en Desarrollo Web Full-Stack.",
        certs_coursera_title: "Certificado de Proyecto Coursera",
        certs_coursera_desc: "Certificación de proyecto práctico autorizada por Coursera Project Network para desarrollo en WordPress.",
        certs_view_pdf: "Ver PDF",
        certs_cert_1: "Certificado I",
        certs_cert_2: "Certificado II",
        certs_count_2: "2 Certificados",
        certs_count_3: "3 Certificados",
        certs_count_2_att: "2 Certificados",
        certs_verified: "Verificado",
        experience_label: "( Experiencia )",
        experience_title: "Dónde He Trabajado",
        experience_toggle_all: "Mostrar todas las experiencias (5)",
        experience_toggle_less: "Mostrar menos",
        exp_0_role: "Diseñador y Desarrollador Web Freelance",
        exp_0_desc: "Diseño y desarrollo del sitio web oficial de una villa panorámica con vistas a las Islas Egadi en Sicilia. Arquitectura trilingüe (IT/EN/DE) sin dependencias, galería interactiva con zoom 3.5x, mapa Leaflet local, 5 paletas cromáticas en vivo y reserva directa sin comisiones.",
        exp_1_role: "Especialista en TI",
        exp_1_desc: "Diseño y despliegue de la infraestructura de TI integral para una embarcación marítima. Creación desde cero de redes de servidores robustas y soluciones de alta disponibilidad para un entorno aislado.",
        exp_2_role: "Desarrollador Frontend Freelance",
        exp_2_desc: "Diseño y desarrollo de una aplicación web a medida para guías turísticos en Venecia. Gestión del ciclo frontend completo: diseño responsivo, alto rendimiento y audio sin conexión.",
        exp_3_role: "Logística RAEE y Desarrollador Interno",
        exp_3_desc: "Gestión de logística marítima para la recogida y traslado de residuos tecnológicos en los canales de Venecia. Diseñé y desarrollé una aplicación de mapas con base de datos para registrar obras y optimizar flujos internos.",
        exp_4_role: "Digitalización y Gestión de Datos",
        exp_4_desc: "Digitalización de manuscritos históricos, catalogación de fondos y migración a sistemas bibliotecarios. Esta experiencia consolidó bases sólidas en gestión de bases de datos y precisión documental.",
        cta_label: "( Contacto )",
        cta_line_1: "LET'S BUILD",
        cta_line_2: "SOMETHING",
        cta_line_3: "TOGETHER",
        footer_rights: "Diseñado y Desarrollado por Mattia Scarpa",
        footer_back_top: "Volver arriba",
        retro_toggle_text: "Modo 1995",
        modal_project_title: "El Proyecto",
        modal_role: "Rol",
        modal_year: "Año",
        modal_link: "Enlace",
        modal_visit: "Visitar sitio web",
        modal_gallery: "Galería",
        loader_init: "Inicializando",
        loader_styles: "Estilos y diseño",
        loader_fonts: "Tipografía",
        loader_assets: "Recursos visuales",
        loader_ready: "Listo"
    }
};

let currentLang = 'it';
let typingTimeout = null;
let heroRevealed = false;
let scrollAnimationsInitialized = false;
let roles = ['Full-Stack Developer', 'Creative Technologist', 'Ingegnere iOS & Swift', 'Specialista IT & DevOps'];
let rIdx = 0, cIdx = 0, deleting = false;
let projectsExpanded = false;
let expExpanded = false;

function setLanguage(lang) {
    if (!['it', 'en', 'es'].includes(lang)) lang = 'it';
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    try {
        localStorage.setItem('portfolio_lang', lang);
    } catch(e) {}

    // Aggiorna indicatore e bandiera bottone
    const flagEl = document.getElementById('langActiveFlag');
    const textEl = document.getElementById('langBtnText');
    const flagMap = { it: '🇮🇹', en: '🇬🇧', es: '🇪🇸' };
    const labelMap = { it: 'IT', en: 'EN', es: 'ES' };
    if (flagEl) flagEl.textContent = flagMap[lang] || '🇮🇹';
    if (textEl) textEl.textContent = labelMap[lang] || 'IT';

    // Aggiorna stato attivo nel menu a tendina desktop
    document.querySelectorAll('.lang-option').forEach(opt => {
        if (opt.getAttribute('data-lang') === lang) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });

    // Aggiorna bottoni lingua menu mobile
    document.querySelectorAll('.mobile-lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
            btn.classList.remove('text-text-sec');
            btn.classList.add('text-text');
        } else {
            btn.classList.remove('active');
            btn.classList.remove('text-text');
            btn.classList.add('text-text-sec');
        }
    });

    // Aggiorna tutti i nodi con attributo data-i18n
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.it;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict && dict[key] !== undefined) {
            if (el.getAttribute('data-i18n-html') === 'true') {
                el.innerHTML = dict[key];
            } else {
                el.textContent = dict[key];
            }
        }
    });

    // Aggiorna ruoli typing animation senza interferire col preloader
    if (dict.hero_roles) {
        roles = dict.hero_roles;
        rIdx = 0;
        cIdx = 0;
        deleting = false;
        if (typingTimeout) {
            clearTimeout(typingTimeout);
            typingTimeout = null;
        }
        if (heroRevealed) {
            typeRole();
        } else {
            document.querySelectorAll('.hero-role span:first-child').forEach(el => {
                el.textContent = '';
            });
        }
    }

    // Aggiorna schede progetti
    updateWorkCardsLanguage();

    // Aggiorna testi bottoni toggle expand/collapse
    if (typeof updateProjectsToggleText === 'function') updateProjectsToggleText();
    if (typeof updateExpToggleText === 'function') updateExpToggleText();
}

// Inizializzazione Language Engine
function initLanguageEngine() {
    let saved = 'it';
    try {
        saved = localStorage.getItem('portfolio_lang') || 'it';
    } catch(e) {}
    setLanguage(saved);

    const toggleBtn = document.getElementById('langToggleBtn');
    const langMenu = document.getElementById('langMenu');

    if (toggleBtn && langMenu) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Chiudi menu tema se aperto
            const themeMenu = document.getElementById('themeMenu');
            if (themeMenu && themeMenu.classList.contains('open')) {
                themeMenu.classList.remove('open');
                const tBtn = document.getElementById('themeToggleBtn');
                if (tBtn) tBtn.setAttribute('aria-expanded', 'false');
            }

            const isOpen = langMenu.classList.contains('open');
            if (isOpen) {
                closeLangMenu();
            } else {
                openLangMenu();
            }
        });

        // Selezione lingua da menu
        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.addEventListener('click', (e) => {
                e.stopPropagation();
                const chosen = opt.getAttribute('data-lang');
                setLanguage(chosen);
                closeLangMenu();
            });
        });

        // Chiusura al click esterno
        document.addEventListener('click', (e) => {
            if (!langMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
                closeLangMenu();
            }
        });

        // Chiusura con tasto Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLangMenu();
        });
    }

    function openLangMenu() {
        langMenu.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closeLangMenu() {
        if (langMenu) langMenu.classList.remove('open');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }
}
initLanguageEngine();

// Funzione per aggiornare il contenuto localizzato delle card progetti
function updateWorkCardsLanguage() {
    const projectsData = (typeof window !== 'undefined' && window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
    const wCards = document.querySelectorAll('.work-card');
    wCards.forEach((card, index) => {
        const pid = card.getAttribute('data-project-id');
        const raw = (pid && projectsData.find(p => p.id === pid)) || projectsData[index];
        if (!raw) return;
        const localized = (window.getProjectLocalized) ? window.getProjectLocalized(raw, currentLang) : raw;
        const catEl = card.querySelector('.work-card-cat');
        const titleEl = card.querySelector('.work-card-info h3');
        const descEl = card.querySelector('.work-card-info p');
        if (catEl && localized.category) catEl.textContent = localized.category;
        if (titleEl && localized.title) titleEl.textContent = localized.title;
        if (descEl && localized.shortDesc) descEl.textContent = localized.shortDesc;
    });
}

// ==================== 2. VENICE LIVE TIME ====================
function updateVeniceTime() {
    const el = document.getElementById('veniceTime');
    if (!el) return;
    try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('it-IT', {
            timeZone: 'Europe/Rome',
            hour: '2-digit',
            minute: '2-digit'
        });
        const tzPart = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Europe/Rome',
            timeZoneName: 'short'
        }).formatToParts(now).find(p => p.type === 'timeZoneName');
        const tzLabel = (tzPart && tzPart.value) ? tzPart.value : 'CET';
        el.textContent = `Venice, IT • ${timeStr} ${tzLabel}`;
    } catch(e) {}
}
updateVeniceTime();
setInterval(updateVeniceTime, 30000);

// ==================== 3. LENIS SMOOTH SCROLL ====================
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const isWindowsOS = /Win/i.test(navigator.platform || navigator.userAgent || '');
const lenisInstance = new Lenis({
    lerp: isWindowsOS ? 0.08 : 0.09,
    smoothWheel: true,
    wheelMultiplier: isWindowsOS ? 0.85 : 1.0,
    touchMultiplier: 1.0,
    touchInertiaMultiplier: 0.8,
    smoothTouch: false,
    syncTouch: false
});

// Blocca lo scroll finché il caricamento reale non è completato
lenisInstance.stop();

lenisInstance.on('scroll', ScrollTrigger.update);

// Sincronizzazione precisa tra Lenis e GSAP Ticker senza lag smoothing (evita scatti)
gsap.ticker.add((time) => {
    lenisInstance.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Scorrimento fluido tramite Lenis per tutti i link interni (#about, #work, ecc.)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        lenisInstance.scrollTo(target, {
            duration: 1.25,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
    });
});

// ==================== 4. CURSOR & AMBIENT SPOTLIGHT ====================
const techCursor = document.querySelector('.tech-cursor');
const ambientGlow = document.getElementById('ambientGlow');
const isFinePointer = Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
// On touch devices (iOS/Android), native scroll runs on the compositor thread;
// a subtle scrub interpolation eliminates frame-stepping on JS-driven transforms.
const scrollScrubMode = isFinePointer ? true : 0.14;
let isHeroVisible = true;

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX;
let glowY = mouseY;
let glowRafId = null;

function animateAmbientGlow() {
    if (!ambientGlow || !heroRevealed) {
        glowRafId = null;
        return;
    }
    const dx = mouseX - glowX;
    const dy = mouseY - glowY;
    glowX += dx * 0.08;
    glowY += dy * 0.08;
    ambientGlow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0) translate(-50%, -50%)`;

    if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        glowRafId = requestAnimationFrame(animateAmbientGlow);
    } else {
        glowRafId = null;
    }
}

if (isFinePointer) {
    document.body.classList.add('has-custom-cursor');
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (techCursor) {
            techCursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        }
        if (ambientGlow && heroRevealed && !glowRafId) {
            glowRafId = requestAnimationFrame(animateAmbientGlow);
        }
    }, { passive: true });
} else {
    if (techCursor) techCursor.style.display = 'none';
    document.body.classList.remove('has-custom-cursor');
}

// Spotlight Mouse-tracking on Bento & Work Cards (idempotente, nessun listener duplicato)
function initSpotlightCards() {
    if (!isFinePointer) return;
    const cards = document.querySelectorAll('.skill-bento-card, .work-card, .cert-card');
    cards.forEach(card => {
        if (card.dataset.spotlightBound === '1') return;
        card.dataset.spotlightBound = '1';
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        }, { passive: true });
    });
}
initSpotlightCards();

// Cursor Hover Effects
if (isFinePointer && techCursor) {
    document.querySelectorAll('.hoverable, a, button, .lightbox-image, .work-card').forEach(el => {
        el.addEventListener('mouseenter', () => { techCursor.classList.add('hovering'); });
        el.addEventListener('mouseleave', () => { techCursor.classList.remove('hovering'); });
    });
}

// ==================== 5. SCROLL PROGRESS ====================
const scrollProg = document.getElementById('scrollProgress');
lenisInstance.on('scroll', ({ progress }) => {
    if (scrollProg) scrollProg.style.transform = `scaleY(${progress})`;
});

// ==================== 6. MOBILE MENU ====================
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        menuOpen = !menuOpen;
        mobileMenu.classList.toggle('open', menuOpen);
        mobileMenu.setAttribute('aria-hidden', String(!menuOpen));
        menuToggle.setAttribute('aria-expanded', String(menuOpen));
        menuToggle.innerHTML = menuOpen
            ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
            : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>';
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuOpen) closeMobileMenu();
    });
}

function closeMobileMenu() {
    menuOpen = false;
    if (mobileMenu) {
        mobileMenu.classList.remove('open');
        mobileMenu.setAttribute('aria-hidden', 'true');
    }
    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>';
    }
}

// ==================== 7. NAV SCROLL EFFECT ====================
const navBar = document.querySelector('.nav-bar');
if (navBar) {
    ScrollTrigger.create({
        start: 50,
        onEnter: () => navBar.classList.add('scrolled'),
        onLeaveBack: () => navBar.classList.remove('scrolled')
    });
}

// ==================== 8. TYPING EFFECT ====================
roles = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang].hero_roles)
    ? TRANSLATIONS[currentLang].hero_roles
    : ['Full-Stack Developer', 'Creative Technologist', 'Ingegnere iOS & Swift', 'Specialista IT & DevOps'];

function typeRole() {
    if (typingTimeout) {
        clearTimeout(typingTimeout);
        typingTimeout = null;
    }
    if (!isHeroVisible) return;
    const roleTexts = document.querySelectorAll('.hero-role span:first-child');
    if (!roles || roles.length === 0) return;
    const cur = roles[rIdx] || roles[0];
    if (!deleting) {
        const txt = cur.substring(0, cIdx + 1);
        roleTexts.forEach(el => { el.textContent = txt; });
        cIdx++;
        if (cIdx === cur.length) {
            deleting = true;
            typingTimeout = setTimeout(typeRole, 2400);
            return;
        }
        typingTimeout = setTimeout(typeRole, 65);
    } else {
        const txt = cur.substring(0, cIdx - 1);
        roleTexts.forEach(el => { el.textContent = txt; });
        cIdx--;
        if (cIdx === 0) {
            deleting = false;
            rIdx = (rIdx + 1) % roles.length;
            typingTimeout = setTimeout(typeRole, 350);
            return;
        }
        typingTimeout = setTimeout(typeRole, 30);
    }
}

function startRoleTyping() {
    if (typingTimeout) {
        clearTimeout(typingTimeout);
        typingTimeout = null;
    }
    rIdx = 0;
    cIdx = 0;
    deleting = false;
    typeRole();
}

// ==================== 9. REAL PRELOADER & HERO REVEALS ====================
let preloaderDismissed = false;
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setPreloaderStatus(key) {
    const statusEl = document.getElementById('preloaderStatus');
    if (!statusEl) return;
    statusEl.setAttribute('data-i18n', key);
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.it;
    if (dict && dict[key]) {
        statusEl.textContent = dict[key];
    }
}

function waitForDOMReady() {
    if (document.readyState !== 'loading') return Promise.resolve();
    return new Promise(resolve => {
        document.addEventListener('DOMContentLoaded', resolve, { once: true });
    });
}

function waitForTailwindStyles(timeoutMs = 4500) {
    return new Promise(resolve => {
        const start = performance.now();
        const probe = document.createElement('div');
        probe.className = 'hidden';
        probe.setAttribute('aria-hidden', 'true');
        document.body.appendChild(probe);

        function check() {
            if (getComputedStyle(probe).display === 'none') {
                probe.remove();
                resolve(true);
                return;
            }
            if (performance.now() - start >= timeoutMs) {
                probe.remove();
                resolve(false);
                return;
            }
            requestAnimationFrame(check);
        }
        requestAnimationFrame(check);
    });
}

function waitForWindowLoad(timeoutMs = 9000) {
    if (document.readyState === 'complete') return Promise.resolve();
    return new Promise(resolve => {
        const timer = setTimeout(() => {
            window.removeEventListener('load', onLoad);
            resolve();
        }, timeoutMs);
        function onLoad() {
            clearTimeout(timer);
            resolve();
        }
        window.addEventListener('load', onLoad, { once: true });
    });
}

function waitForFontsReady(onStep, timeoutMs = 6500) {
    if (!document.fonts || typeof document.fonts.load !== 'function') {
        if (onStep) onStep(1);
        return Promise.resolve();
    }
    const criticalFaces = [
        '800 1em Syne',
        '700 1em Syne',
        '400 1em "Space Grotesk"',
        '500 1em "Space Grotesk"',
        '700 1em "Space Grotesk"'
    ];
    let done = 0;
    const total = criticalFaces.length;
    const facePromises = criticalFaces.map(face =>
        document.fonts.load(face).catch(() => []).finally(() => {
            done++;
            if (onStep) onStep(done / total);
        })
    );
    return Promise.race([
        Promise.all([Promise.all(facePromises), document.fonts.ready.catch(() => {})]),
        new Promise(resolve => setTimeout(resolve, timeoutMs))
    ]);
}

function waitForCriticalImagesAndDecode(onStep, timeoutMs = 8500) {
    const eagerImages = Array.from(document.images).filter(img => {
        const src = img.getAttribute('src');
        return Boolean(src) && img.getAttribute('loading') !== 'lazy' && !img.closest('.work-card-extra');
    });
    if (eagerImages.length === 0) {
        if (onStep) onStep(1);
        return Promise.resolve();
    }

    let completed = 0;
    const total = eagerImages.length;
    const markDone = () => {
        completed++;
        if (onStep) onStep(completed / total);
    };

    const tasks = eagerImages.map(img => {
        const loadDone = new Promise(resolve => {
            if (img.complete) {
                resolve();
                return;
            }
            const finish = () => {
                img.removeEventListener('load', finish);
                img.removeEventListener('error', finish);
                resolve();
            };
            img.addEventListener('load', finish, { once: true });
            img.addEventListener('error', finish, { once: true });
        });

        const decoded = loadDone.then(() => {
            if (typeof img.decode === 'function') {
                return img.decode().catch(() => {});
            }
            return Promise.resolve();
        });

        return Promise.race([
            decoded,
            new Promise(resolve => setTimeout(resolve, timeoutMs))
        ]).finally(markDone);
    });

    return Promise.all(tasks);
}

function nextFrames(count = 2) {
    return new Promise(resolve => {
        let remaining = count;
        function tick() {
            remaining--;
            if (remaining <= 0) resolve();
            else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    });
}

let heroParallaxInitialized = false;
function initHeroParallax() {
    if (heroParallaxInitialized || prefersReducedMotion) return;
    heroParallaxInitialized = true;
    const heroEl = document.querySelector('.hero');
    if (!heroEl) return;
    gsap.to(heroEl.querySelector('.hero-content'), {
        y: -110,
        ease: 'none',
        force3D: true,
        immediateRender: false,
        scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: scrollScrubMode }
    });
    gsap.to(heroEl.querySelector('.hero-object'), {
        y: -180,
        x: -60,
        ease: 'none',
        force3D: true,
        immediateRender: false,
        scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: scrollScrubMode }
    });
}

function revealSite() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;

    const preloader = document.getElementById('preloader');
    const preloaderInner = preloader ? preloader.querySelector('.preloader-inner') : null;
    const liveRegion = document.getElementById('preloaderLiveRegion');
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.it;
    if (liveRegion && dict && dict.loader_ready) {
        liveRegion.textContent = dict.loader_ready;
    }

    if (preloader) {
        preloader.style.pointerEvents = 'none';
    }
    if (preloaderInner) {
        preloaderInner.style.animation = 'none';
    }

    if (prefersReducedMotion) {
        gsap.set('.hero-badge', { y: 0, opacity: 1 });
        gsap.set('.hero-line', { yPercent: 0, y: 0, opacity: 1 });
        gsap.set('.hero-role', { y: 0, opacity: 1 });
        gsap.set('.hero-subtitle', { y: 0, opacity: 1 });
        gsap.set('.hero-object', { yPercent: -50, y: 0, opacity: 1, scale: 1 });
        gsap.set('.hero-scroll', { y: 0, opacity: 1 });
        gsap.to(preloader, {
            opacity: 0,
            duration: 0.35,
            ease: 'power2.out',
            onComplete: () => {
                if (preloader) preloader.style.display = 'none';
                document.body.classList.remove('is-preloading');
                lenisInstance.start();
                ScrollTrigger.refresh();
                heroRevealed = true;
                startRoleTyping();
            }
        });
        return;
    }

    // Pre-normalize transforms on GPU compositor before starting the reveal timeline
    gsap.set('.hero-object', { yPercent: -50, y: 14, scale: 0.92, opacity: 0, force3D: true });
    gsap.set('.hero-line', { yPercent: 50, y: 0, opacity: 0, force3D: true });
    gsap.set('.hero-badge', { y: 10, opacity: 0, force3D: true });
    gsap.set(['.hero-role', '.hero-subtitle', '.hero-scroll'], { y: 8, opacity: 0, force3D: true });

    const preTl = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => {
            gsap.set(['.hero-badge', '.hero-line', '.hero-role', '.hero-subtitle', '.hero-scroll', '.hero-object'], {
                clearProps: 'willChange'
            });
            initHeroParallax();
        }
    });

    preTl
        .to('.preloader-inner', { y: -10, opacity: 0, duration: 0.45, ease: 'power2.inOut' })
        .to(preloader, {
            opacity: 0,
            duration: 0.65,
            ease: 'power2.inOut',
            onComplete: () => {
                if (preloader) {
                    preloader.style.visibility = 'hidden';
                    preloader.style.display = 'none';
                }
                document.body.classList.remove('is-preloading');
                lenisInstance.start();
            }
        }, '-=0.18')
        .to('.hero-badge', { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out' }, '-=0.3')
        .to('.hero-line', { yPercent: 0, y: 0, opacity: 1, duration: 1.35, ease: 'power3.out', stagger: 0.14 }, '-=0.78')
        .to('.hero-object', { y: 0, scale: 1, opacity: 1, duration: 1.45, ease: 'power3.out' }, '-=1.22')
        .to('.hero-role', { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' }, '-=0.92')
        .to('.hero-subtitle', { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' }, '-=0.72')
        .to('.hero-scroll', { y: 0, opacity: 1, duration: 0.85, ease: 'power2.out' }, '-=0.62')
        .call(() => {
            heroRevealed = true;
            startRoleTyping();
        }, null, '-=0.6');
}

function runRealPreloader() {
    const progressEl = document.getElementById('preloaderProgress');
    const progressFillEl = document.getElementById('preloaderProgressFill');
    const percentEl = document.getElementById('preloaderPercent');

    let targetProgress = 8;
    let displayProgress = 0;
    let stageCeiling = 24;
    let readinessComplete = false;
    let visualDone = false;
    let lastRenderedPercent = -1;

    const startTime = performance.now();
    const minCalmDuration = prefersReducedMotion ? 150 : 900;
    let lastFrameTime = startTime;
    let rafId = null;

    const renderProgress = (val) => {
        const clamped = Math.min(100, Math.max(0, val));
        if (progressFillEl) {
            progressFillEl.style.transform = `scaleX(${(clamped / 100).toFixed(4)})`;
        }
        const rounded = Math.round(clamped);
        if (rounded !== lastRenderedPercent) {
            lastRenderedPercent = rounded;
            if (percentEl) percentEl.textContent = `${rounded}%`;
            if (progressEl) progressEl.setAttribute('aria-valuenow', String(rounded));
        }
    };

    const setTarget = (value, nextCeiling) => {
        if (value > targetProgress) targetProgress = Math.min(100, value);
        if (typeof nextCeiling === 'number' && nextCeiling > stageCeiling) {
            stageCeiling = Math.min(100, nextCeiling);
        }
    };

    function tickProgress(now) {
        const dt = Math.min((now - lastFrameTime) / 1000, 0.033);
        lastFrameTime = now;

        // Calm continuous trickle capped below phase ceiling so bar never freezes or jumps
        if (!readinessComplete && targetProgress < stageCeiling - 1.5) {
            targetProgress = Math.min(stageCeiling - 1.5, targetProgress + dt * 5.5);
        }

        // Velocity-capped exponential smoothing for calm, zero-jerk motion
        const dampingSpeed = readinessComplete ? 6.0 : 4.2;
        const maxStep = (readinessComplete ? 78 : 54) * dt;
        const desiredStep = (targetProgress - displayProgress) * (1 - Math.exp(-dampingSpeed * dt));
        displayProgress += Math.min(desiredStep, maxStep);

        renderProgress(displayProgress);

        if (readinessComplete && !visualDone && (now - startTime) >= minCalmDuration && displayProgress >= 99.3) {
            visualDone = true;
            renderProgress(100);
            setTimeout(revealSite, prefersReducedMotion ? 80 : 200);
            return;
        }

        rafId = requestAnimationFrame(tickProgress);
    }

    rafId = requestAnimationFrame(tickProgress);

    (async function orchestrateLoad() {
        try {
            setPreloaderStatus('loader_init');
            await waitForDOMReady();
            setTarget(16, 30);

            setPreloaderStatus('loader_styles');
            await waitForTailwindStyles();
            setTarget(28, 48);

            await waitForWindowLoad();
            setTarget(46, 68);

            setPreloaderStatus('loader_fonts');
            await waitForFontsReady((ratio) => {
                setTarget(46 + ratio * 20, 68);
            });
            setTarget(66, 88);

            setPreloaderStatus('loader_assets');
            await waitForCriticalImagesAndDecode((ratio) => {
                setTarget(66 + ratio * 22, 90);
            });
            setTarget(88, 96);

            // Stabilize layout and calibrate all ScrollTriggers BEFORE the final calm glide to 100%
            await nextFrames(2);
            initScrollAnimations();
            ScrollTrigger.refresh(true);
            await nextFrames(2);

            setPreloaderStatus('loader_ready');
            targetProgress = 100;
            stageCeiling = 100;
            readinessComplete = true;
        } catch (err) {
            initScrollAnimations();
            ScrollTrigger.refresh();
            setPreloaderStatus('loader_ready');
            targetProgress = 100;
            stageCeiling = 100;
            readinessComplete = true;
        }
    })();

    // Emergency fallback only if an external resource hangs completely offline
    setTimeout(() => {
        if (!readinessComplete) {
            initScrollAnimations();
            ScrollTrigger.refresh();
            targetProgress = 100;
            stageCeiling = 100;
            readinessComplete = true;
        }
        setTimeout(() => {
            if (!preloaderDismissed) {
                if (rafId) cancelAnimationFrame(rafId);
                renderProgress(100);
                revealSite();
            }
        }, 1200);
    }, 11500);
}

runRealPreloader();

// ==================== 10. SCROLL ANIMATIONS & GSAP SETUP ====================
function initScrollAnimations() {
    if (scrollAnimationsInitialized) return;
    scrollAnimationsInitialized = true;
    gsap.registerPlugin(ScrollTrigger);

    // Floating 3D Scene animation (paused automatically when off-screen)
    let cubeFloatTween = null;
    if (!prefersReducedMotion) {
        cubeFloatTween = gsap.to('.cube-scene', { y: '-=16', duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.0, force3D: true });
    }

    // Interactive Holographic Cube 3D Physics
    document.querySelectorAll('.hero-object').forEach(heroObj => {
        const cube = heroObj.querySelector('.cube');
        const scene = heroObj.querySelector('.cube-scene');

        heroObj.addEventListener('mouseenter', () => {
            if (techCursor) techCursor.classList.add('dot-mode');
            const targetZ = window.innerWidth < 768 ? '100px' : '150px';
            gsap.to(cube, { '--cube-z': targetZ, duration: 0.6, ease: 'back.out(1.5)' });
        });

        heroObj.addEventListener('mousemove', (e) => {
            const rect = heroObj.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const distX = (e.clientX - centerX) / (rect.width / 2);
            const distY = (e.clientY - centerY) / (rect.height / 2);
            const distance = Math.min(Math.sqrt(distX * distX + distY * distY), 1);

            const baseZ = window.innerWidth < 768 ? 75 : 120;
            const maxAddZ = window.innerWidth < 768 ? 45 : 110;
            const targetZ = baseZ + ((1 - distance) * maxAddZ);

            gsap.to(cube, { '--cube-z': `${targetZ}px`, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
            gsap.to(scene, { rotationX: -distY * 24, rotationY: distX * 24, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
        });

        heroObj.addEventListener('mouseleave', () => {
            if (techCursor) techCursor.classList.remove('dot-mode');
            const baseZ = window.innerWidth < 768 ? '75px' : '120px';
            gsap.to(cube, { '--cube-z': baseZ, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
            gsap.to(scene, { rotationX: 0, rotationY: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
        });
    });

    // Floating 3D Octahedron Beacon animation (paused automatically when off-screen)
    let octaFloatTween = null;
    if (!prefersReducedMotion) {
        octaFloatTween = gsap.to('.octa-scene', { y: '-=14', duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5, force3D: true });
    }

    // Pause heavy off-screen 3D & marquee animations to guarantee 60/120fps scrolling
    if ('IntersectionObserver' in window) {
        const heroSection = document.querySelector('.hero');
        const marqueeSection = document.querySelector('.marquee-track')?.closest('section');
        const contactSection = document.getElementById('contact');

        const animObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const target = entry.target;
                const isVisible = entry.isIntersecting;
                target.classList.toggle('is-offscreen', !isVisible);
                if (target === heroSection) {
                    isHeroVisible = isVisible;
                    if (cubeFloatTween) {
                        isVisible ? cubeFloatTween.play() : cubeFloatTween.pause();
                    }
                    if (isVisible && heroRevealed && !typingTimeout) {
                        typingTimeout = setTimeout(typeRole, 250);
                    } else if (!isVisible && typingTimeout) {
                        clearTimeout(typingTimeout);
                        typingTimeout = null;
                    }
                }
                if (target === contactSection && octaFloatTween) {
                    isVisible ? octaFloatTween.play() : octaFloatTween.pause();
                }
            });
        }, { rootMargin: '120px 0px' });

        if (heroSection) animObserver.observe(heroSection);
        if (marqueeSection) animObserver.observe(marqueeSection);
        if (contactSection) animObserver.observe(contactSection);
    }

    // Interactive Holographic Diamond Beacon 3D Physics
    document.querySelectorAll('.cta-object').forEach(ctaObj => {
        const octa = ctaObj.querySelector('.octahedron');
        const scene = ctaObj.querySelector('.octa-scene');
        if (!octa || !scene) return;

        const isMobile = () => window.innerWidth < 768;
        const getBaseZ = () => isMobile() ? 31 : 45;
        const getMaxAddZ = () => isMobile() ? 32 : 60;

        ctaObj.addEventListener('mouseenter', () => {
            if (techCursor) techCursor.classList.add('dot-mode');
            const targetZ = isMobile() ? '55px' : '88px';
            gsap.to(octa, { '--octa-z': targetZ, duration: 0.6, ease: 'back.out(1.5)', overwrite: 'auto' });
        });

        ctaObj.addEventListener('mousemove', (e) => {
            const rect = ctaObj.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const distX = (e.clientX - centerX) / (rect.width / 2);
            const distY = (e.clientY - centerY) / (rect.height / 2);
            const distance = Math.min(Math.sqrt(distX * distX + distY * distY), 1);

            const baseZ = getBaseZ();
            const maxAddZ = getMaxAddZ();
            const targetZ = baseZ + ((1 - distance) * maxAddZ);

            gsap.to(octa, { '--octa-z': `${targetZ}px`, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
            gsap.to(scene, { rotationX: -distY * 22, rotationY: distX * 22, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
        });

        ctaObj.addEventListener('mouseleave', () => {
            if (techCursor) techCursor.classList.remove('dot-mode');
            const baseZ = `${getBaseZ()}px`;
            gsap.to(octa, { '--octa-z': baseZ, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
            gsap.to(scene, { rotationX: 0, rotationY: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
        });

        // Touch support on mobile devices
        ctaObj.addEventListener('touchstart', () => {
            const openZ = isMobile() ? '58px' : '90px';
            gsap.to(octa, { '--octa-z': openZ, duration: 0.5, ease: 'back.out(1.5)', overwrite: 'auto' });
        }, { passive: true });

        ctaObj.addEventListener('touchend', () => {
            const baseZ = `${getBaseZ()}px`;
            gsap.to(octa, { '--octa-z': baseZ, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
        }, { passive: true });
    });

    // CTA Beacon scroll entrance
    if (!prefersReducedMotion) {
        gsap.from('.cta-3d-wrapper', {
            scale: 0.75,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
                trigger: '#contact',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    }

    // Hero Parallax is attached after Hero reveal completes (initHeroParallax) to prevent transform conflicts

    // Text line reveals
    if (prefersReducedMotion) {
        gsap.set('.reveal-line-inner', { y: 0 });
        gsap.set('#aboutLine', { scaleX: 1 });
    } else {
        gsap.utils.toArray('.reveal-line-inner').forEach(el => {
            gsap.to(el, {
                y: 0,
                duration: 0.9,
                ease: 'power3.out',
                force3D: true,
                scrollTrigger: {
                    trigger: el.closest('.reveal-line'),
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // About draw line (GPU compositor-only scaleX, zero layout recalc)
        gsap.to('#aboutLine', {
            scaleX: 1,
            duration: 1.4,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: { trigger: '#aboutLine', start: 'top 85%', toggleActions: 'play none none none' }
        });
    }

    // Animated Stat Counters
    document.querySelectorAll('.stat-item').forEach(item => {
        const target = parseInt(item.dataset.target, 10);
        const numEl = item.querySelector('.stat-num');
        ScrollTrigger.create({
            trigger: item,
            start: 'top 88%',
            once: true,
            onEnter: () => {
                gsap.to({ val: 0 }, {
                    val: target,
                    duration: 1.8,
                    ease: 'power2.out',
                    onUpdate: function () {
                        numEl.textContent = Math.round(this.targets()[0].val) + '+';
                    }
                });
            }
        });
    });

    // ---- APPROACH STICKY SECTION ----
    const approachWrapperEl = document.querySelector('.approach-wrapper');
    const approachStickyEl = document.querySelector('.approach-sticky');
    const steps = gsap.utils.toArray('.approach-step');
    const stepNum = document.getElementById('stepNumber');

    if (steps.length > 1 && approachWrapperEl) {
        steps.forEach((s, i) => { if (i > 0) gsap.set(s, { y: 60, opacity: 0 }); });

        const getApproachTravel = () => {
            if (!approachWrapperEl || !approachStickyEl) return window.innerHeight * 3;
            return Math.max(1, approachWrapperEl.offsetHeight - approachStickyEl.offsetHeight);
        };

        const aTl = gsap.timeline({
            defaults: { force3D: true },
            scrollTrigger: {
                trigger: '.approach-wrapper',
                start: 'top top',
                end: () => `+=${getApproachTravel()}`,
                scrub: scrollScrubMode,
                invalidateOnRefresh: true
            }
        });

        for (let i = 1; i < steps.length; i++) {
            const pos = (i - 1) / (steps.length - 1);
            aTl.to(steps[i - 1], { y: -50, opacity: 0, duration: 0.25, ease: 'none' }, pos);
            if (stepNum) {
                aTl.to(stepNum, { opacity: 0, y: -15, duration: 0.08, ease: 'none' }, pos);
                const label = 'step' + i;
                aTl.addLabel(label, pos + 0.1);
                aTl.set(stepNum, { textContent: '0' + (i + 1) }, label);
                aTl.to(stepNum, { opacity: 1, y: 0, duration: 0.08, ease: 'none' }, label);
            }
            aTl.to(steps[i], { y: 0, opacity: 1, duration: 0.25, ease: 'none' }, pos + 0.1);
        }
    }

    // ---- HORIZONTAL WORK SCROLL ----
    const workTrack = document.querySelector('.work-track');
    const workWrapperEl = document.querySelector('.work-wrapper');
    const workSectionEl = document.querySelector('.work-section');

    function getWorkScrollDistance() {
        if (!workTrack) return 0;
        const viewportW = document.documentElement.clientWidth || window.innerWidth;
        return Math.max(0, workTrack.scrollWidth - viewportW);
    }

    function syncWorkWrapperHeight() {
        if (!workWrapperEl || !workTrack) return;
        const dist = getWorkScrollDistance();
        const stickyH = workSectionEl ? workSectionEl.offsetHeight : window.innerHeight;
        workWrapperEl.style.height = `${Math.round(stickyH + dist)}px`;
    }
    window.syncWorkWrapperHeight = syncWorkWrapperHeight;

    if (workTrack && workWrapperEl) {
        syncWorkWrapperHeight();
        const tween = gsap.to(workTrack, {
            x: () => -getWorkScrollDistance(),
            ease: 'none',
            force3D: true
        });

        ScrollTrigger.create({
            trigger: '.work-wrapper',
            start: 'top top',
            end: () => `+=${Math.max(1, getWorkScrollDistance())}`,
            animation: tween,
            scrub: scrollScrubMode,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
                syncWorkWrapperHeight();
            }
        });
    }

    // ---- BENTO SKILLS ANIMATION ----
    if (!prefersReducedMotion) {
        gsap.utils.toArray('.skill-bento-card').forEach((card, i) => {
            gsap.from(card, {
                y: 35,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                force3D: true,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 88%',
                    toggleActions: 'play none none none'
                },
                delay: (i % 2) * 0.12,
                onStart: () => card.classList.add('is-revealing'),
                onComplete: () => {
                    card.classList.remove('is-revealing');
                    gsap.set(card, { clearProps: 'transform,opacity' });
                }
            });
        });
    }

    // ---- TIMELINE EXPERIENCE PROGRESS ----
    const timelineSection = document.getElementById('timelineSection');
    const timelineFill = document.getElementById('timelineFill');
    const timelineDots = document.querySelectorAll('.timeline-dot');

    if (timelineFill && timelineSection) {
        gsap.to(timelineFill, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: timelineSection,
                start: 'top 60%',
                end: 'bottom 60%',
                scrub: scrollScrubMode
            }
        });
    }

    timelineDots.forEach(dot => {
        ScrollTrigger.create({
            trigger: dot.closest('.timeline-entry'),
            start: 'top 60%',
            onEnter: () => dot.classList.add('active'),
            onLeaveBack: () => dot.classList.remove('active')
        });
    });

    // ---- CTA SCALE EFFECT ----
    if (!prefersReducedMotion) {
        gsap.to('.cta-text', {
            scale: 0.9,
            opacity: 0.4,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
                trigger: '#contact',
                start: 'top bottom',
                end: 'bottom top',
                scrub: scrollScrubMode
            }
        });
    }

    // Init project overlay & cards
    initProjectOverlayLogic();
}

// ==================== 11. PROJECT OVERLAY & MODAL LOGIC ====================
function initProjectOverlayLogic() {
    const projectsData = (typeof window !== 'undefined' && window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
    const overlay = document.getElementById('projectOverlay');
    const closeBtn = document.getElementById('closeOverlayBtn');
    const overlayScrollArea = document.getElementById('overlayScrollArea');
    let overlayLenis = null;
    let overlayRafId = null;

    function rafOverlay(time) {
        if (overlayLenis) {
            overlayLenis.raf(time);
            overlayRafId = requestAnimationFrame(rafOverlay);
        }
    }

    function initOverlayLenis() {
        if (overlayRafId) cancelAnimationFrame(overlayRafId);
        if (overlayLenis) {
            overlayLenis.destroy();
            overlayLenis = null;
        }
        if (!isFinePointer || !overlayScrollArea) return;

        overlayLenis = new Lenis({
            wrapper: overlayScrollArea,
            content: overlayScrollArea.querySelector('.overlay-lenis-content'),
            lerp: isWindowsOS ? 0.07 : 0.08,
            smoothWheel: true,
            wheelMultiplier: isWindowsOS ? 0.85 : 1.0,
            smoothTouch: false,
            syncTouch: false
        });
        overlayRafId = requestAnimationFrame(rafOverlay);
    }

    const wCards = document.querySelectorAll('.work-card');
    wCards.forEach((card, index) => {
        card.style.pointerEvents = 'auto';
        card.style.cursor = 'pointer';

        card.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const pid = card.getAttribute('data-project-id');
            const rawData = (pid && projectsData.find(p => p.id === pid)) || projectsData[index];
            if (!rawData) return;
            const data = (window.getProjectLocalized) ? window.getProjectLocalized(rawData, currentLang) : rawData;

            const heroImgEl = document.getElementById('overlayHeroImg');
            heroImgEl.src = data.hero;
            heroImgEl.alt = data.title || '';
            heroImgEl.style.objectPosition = data.heroPosition || 'center center';
            document.getElementById('overlayCat').textContent = data.category;
            document.getElementById('overlayTitle').textContent = data.title;
            document.getElementById('overlayDesc').innerHTML = data.desc;
            document.getElementById('overlayRole').textContent = data.role;
            document.getElementById('overlayYear').textContent = data.year;

            const linkEl = document.getElementById('overlayLink');
            const linkContainer = document.getElementById('overlayLinkContainer');
            if (data.link && data.link !== '#') {
                linkEl.href = data.link;
                linkContainer.style.display = 'block';
            } else {
                linkContainer.style.display = 'none';
            }

            const tagsContainer = document.getElementById('overlayTags');
            tagsContainer.innerHTML = '';
            (data.tags || []).forEach(tag => {
                const span = document.createElement('span');
                span.className = 'text-[10px] tracking-[0.15em] uppercase text-text-sec border border-white/15 px-4 py-1.5 rounded-full bg-white/5';
                span.textContent = tag;
                tagsContainer.appendChild(span);
            });

            const galleryContainer = document.getElementById('overlayGallery');
            const gallerySection = document.getElementById('gallerySection');
            galleryContainer.innerHTML = '';

            if (data.gallerySections && data.gallerySections.length > 0) {
                if (gallerySection) gallerySection.style.display = 'block';
                galleryContainer.className = 'space-y-12';
                data.gallerySections.forEach(sec => {
                    const block = document.createElement('div');
                    block.className = 'space-y-4';

                    const header = document.createElement('div');
                    header.className = 'flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10';

                    const titleWrap = document.createElement('div');
                    const h4 = document.createElement('h4');
                    h4.className = 'font-display font-bold text-lg md:text-xl text-text';
                    h4.textContent = (typeof sec.title === 'object' ? (sec.title[currentLang] || sec.title.it) : sec.title) || '';
                    titleWrap.appendChild(h4);

                    if (sec.subtitle) {
                        const sub = document.createElement('p');
                        sub.className = 'text-text-sec text-xs md:text-sm mt-1';
                        sub.textContent = typeof sec.subtitle === 'object' ? (sec.subtitle[currentLang] || sec.subtitle.it) : sec.subtitle;
                        titleWrap.appendChild(sub);
                    }
                    header.appendChild(titleWrap);

                    if (sec.badge) {
                        const badge = document.createElement('span');
                        badge.className = 'self-start sm:self-center text-[10px] font-mono uppercase tracking-[0.15em] text-text-sec border border-white/15 px-3 py-1 rounded-full bg-white/5 whitespace-nowrap';
                        badge.textContent = sec.badge;
                        header.appendChild(badge);
                    }
                    block.appendChild(header);

                    const grid = document.createElement('div');
                    grid.className = (sec.images && sec.images.length === 1)
                        ? 'grid grid-cols-1 max-w-2xl gap-4 md:gap-6'
                        : 'grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6';

                    (sec.images || []).forEach(imgSrc => {
                        const img = document.createElement('img');
                        img.src = imgSrc;
                        img.alt = h4.textContent || data.title || '';
                        img.className = 'w-full h-auto object-contain rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:opacity-80 transition-all duration-300 lightbox-image';
                        img.loading = 'lazy';
                        grid.appendChild(img);
                    });

                    block.appendChild(grid);
                    galleryContainer.appendChild(block);
                });
            } else if (data.gallery && data.gallery.length > 0) {
                if (gallerySection) gallerySection.style.display = 'block';
                galleryContainer.className = 'grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6';
                data.gallery.forEach(imgSrc => {
                    const img = document.createElement('img');
                    img.src = imgSrc;
                    img.alt = data.title || '';
                    img.className = 'w-full h-auto object-contain rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:opacity-80 transition-all duration-300 lightbox-image';
                    img.loading = 'lazy';
                    galleryContainer.appendChild(img);
                });
            } else {
                if (gallerySection) gallerySection.style.display = 'none';
            }

            // Stop main Lenis and slide in overlay
            lenisInstance.stop();
            gsap.set(overlay, { display: 'flex', yPercent: 100 });
            overlayScrollArea.scrollTop = 0;

            gsap.to(overlay, {
                yPercent: 0,
                duration: 0.75,
                ease: 'power4.out',
                onComplete: () => {
                    initOverlayLenis();
                }
            });

            if (techCursor) {
                techCursor.style.opacity = '0';
                document.body.classList.remove('has-custom-cursor');
            }
        });
    });

    function closeOverlay() {
        if (overlayRafId) cancelAnimationFrame(overlayRafId);
        if (overlayLenis) {
            overlayLenis.destroy();
            overlayLenis = null;
        }

        gsap.to(overlay, {
            yPercent: 100,
            duration: 0.65,
            ease: 'power3.inOut',
            onComplete: () => {
                gsap.set(overlay, { display: 'none' });
                lenisInstance.start();
                if (techCursor) {
                    techCursor.style.opacity = '1';
                    if (isFinePointer) document.body.classList.add('has-custom-cursor');
                }
            }
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeOverlay();
        });
    }

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay && overlay.style.display === 'flex' && !isLightboxOpen) {
            closeOverlay();
        }
    });
}

// ==================== 12. GLOBAL LIGHTBOX ====================
const globalLightbox = document.getElementById('globalLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightboxBtn = document.getElementById('closeLightboxBtn');
let isLightboxOpen = false;

function openLightbox(src) {
    if (!globalLightbox || !lightboxImg) return;
    isLightboxOpen = true;
    lightboxImg.src = src;
    globalLightbox.classList.remove('pointer-events-none');

    gsap.to(globalLightbox, { opacity: 1, duration: 0.4, ease: 'power2.out' });
    gsap.to(lightboxImg, { scale: 1, duration: 0.5, ease: 'back.out(1.2)' });
}

function closeLightbox() {
    if (!globalLightbox || !isLightboxOpen) return;
    isLightboxOpen = false;

    gsap.to(globalLightbox, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.inOut',
        onComplete: () => {
            globalLightbox.classList.add('pointer-events-none');
            lightboxImg.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
        }
    });
    gsap.to(lightboxImg, { scale: 0.95, duration: 0.3, ease: 'power2.inOut' });
}

const projectOverlay = document.getElementById('projectOverlay');
if (projectOverlay) {
    projectOverlay.addEventListener('click', (e) => {
        if (e.target.tagName === 'IMG' && (e.target.closest('#overlayGallery') || e.target.classList.contains('lightbox-image'))) {
            openLightbox(e.target.src);
        }
    });

    projectOverlay.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'IMG' && (e.target.closest('#overlayGallery') || e.target.classList.contains('lightbox-image'))) {
            if (techCursor) techCursor.classList.add('hovering');
        }
    });
    projectOverlay.addEventListener('mouseout', (e) => {
        if (e.target.tagName === 'IMG' && (e.target.closest('#overlayGallery') || e.target.classList.contains('lightbox-image'))) {
            if (techCursor) techCursor.classList.remove('hovering');
        }
    });
}

if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
if (globalLightbox) {
    globalLightbox.addEventListener('click', (e) => {
        if (e.target === globalLightbox || e.target.classList.contains('lightbox-content-wrapper')) {
            closeLightbox();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isLightboxOpen) closeLightbox();
});

// ==================== 13. EXPAND / COLLAPSE SECTIONS ====================
// Projects Expand / Collapse
const toggleProjectsBtn = document.getElementById('toggleProjectsBtn');
const toggleProjectsText = document.getElementById('toggleProjectsText');
const toggleProjectsIcon = document.getElementById('toggleProjectsIcon');
const extraCards = document.querySelectorAll('.work-card-extra');
const workWrapper = document.querySelector('.work-wrapper');
const allWorkCards = document.querySelectorAll('.work-card');

function updateProjectsToggleText() {
    const el = document.getElementById('toggleProjectsText');
    if (!el) return;
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.it;
    el.textContent = projectsExpanded ? t.work_toggle_less : `${t.work_toggle_all}`;
}

if (toggleProjectsBtn && extraCards.length > 0) {
    toggleProjectsBtn.addEventListener('click', () => {
        projectsExpanded = !projectsExpanded;
        if (projectsExpanded) {
            if (lenisInstance) {
                lenisInstance.scrollTo(workWrapper, { duration: 0.25, offset: 0 });
            } else if (workWrapper) {
                workWrapper.scrollIntoView({ behavior: 'smooth' });
            }

            extraCards.forEach(card => {
                card.style.display = 'block';
                gsap.to(card, { opacity: 1, duration: 0.4, ease: 'power2.out' });
            });
            updateProjectsToggleText();
            if (toggleProjectsIcon) toggleProjectsIcon.style.transform = 'rotate(180deg)';
            if (workWrapper) workWrapper.classList.add('is-expanded');

            if (typeof window.syncWorkWrapperHeight === 'function') window.syncWorkWrapperHeight();
            ScrollTrigger.refresh();
            initSpotlightCards();
        } else {
            if (lenisInstance) {
                lenisInstance.scrollTo(workWrapper, { duration: 0.55, offset: 0 });
            } else if (workWrapper) {
                workWrapper.scrollIntoView({ behavior: 'smooth' });
            }

            setTimeout(() => {
                extraCards.forEach(card => {
                    gsap.to(card, {
                        opacity: 0,
                        duration: 0.28,
                        ease: 'power2.in',
                        onComplete: () => {
                            card.style.display = 'none';
                        }
                    });
                });
                updateProjectsToggleText();
                if (toggleProjectsIcon) toggleProjectsIcon.style.transform = 'rotate(0deg)';
                if (workWrapper) workWrapper.classList.remove('is-expanded');

                setTimeout(() => {
                    if (typeof window.syncWorkWrapperHeight === 'function') window.syncWorkWrapperHeight();
                    ScrollTrigger.refresh();
                }, 310);
            }, 260);
        }
    });
}

// Experience Expand / Collapse
const toggleExpBtn = document.getElementById('toggleExperienceBtn');
const toggleExpText = document.getElementById('toggleExpText');
const toggleExpIcon = document.getElementById('toggleExpIcon');
const extraExp = document.getElementById('extraExperience');

function updateExpToggleText() {
    const el = document.getElementById('toggleExpText');
    if (!el) return;
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.it;
    el.textContent = expExpanded ? t.experience_toggle_less : t.experience_toggle_all;
}

if (toggleExpBtn && extraExp) {
    toggleExpBtn.addEventListener('click', () => {
        expExpanded = !expExpanded;
        if (expExpanded) {
            extraExp.classList.add('is-expanded');
            updateExpToggleText();
            if (toggleExpIcon) toggleExpIcon.style.transform = 'rotate(180deg)';
            setTimeout(() => { ScrollTrigger.refresh(); }, 400);
        } else {
            const expSection = document.getElementById('experience');
            if (lenisInstance) {
                lenisInstance.scrollTo(expSection, { duration: 0.6, offset: -20 });
            } else if (expSection) {
                expSection.scrollIntoView({ behavior: 'smooth' });
            }

            setTimeout(() => {
                extraExp.classList.remove('is-expanded');
                updateExpToggleText();
                if (toggleExpIcon) toggleExpIcon.style.transform = 'rotate(0deg)';
                setTimeout(() => { ScrollTrigger.refresh(); }, 400);
            }, 250);
        }
    });
}
