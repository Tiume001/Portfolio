// Unica sorgente di verità per progetti e dati biografici
// Condivisa tra il portfolio moderno (index.html) e la modalità retrò (retro/index.html)

window.PORTFOLIO_PROJECTS = [
    {
        id: "villa-timea",
        title: "Villa Timea — Marsala",
        category: "Web / Hospitality",
        shortDesc: "Sito ufficiale multilingua (IT/EN/DE) per villa panoramica vista Egadi: galleria zoom 3.5x, mappa Leaflet interattiva, 5 palette live e prenotazione diretta.",
        desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Sito web ufficiale di presentazione e prenotazione diretta per <strong>Villa Timea</strong> a Marsala (Sicilia), dimora esclusiva con piscina panoramica, campo da tennis regolamentare, cantina storica nel tufo e vista sulle Isole Egadi. Progettato interamente in <strong>HTML5, CSS3 e JavaScript Vanilla</strong> senza dipendenze esterne da CDN per garantire caricamenti istantanei.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Hero & Esperienza Editoriale</h4><p class='mb-4'>L'apertura mette subito in risalto gli elementi distintivi della proprietà con navigazione rapida, switch multilingua istantaneo (<strong>Italiano, Inglese e Tedesco</strong>) e accesso immediato ai canali di prenotazione diretta senza commissioni (WhatsApp, telefono ed email).</p><img src='assets/projects/villa-tom/site-hero.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Hero e Navigazione' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Tour Fotografico & Lightbox Zoom 3.5x</h4><p class='mb-4'>La galleria filtrabile per categorie (Piscina & Panorama, Interni, Camere, Tennis, Cantina Storica) integra un visualizzatore interattivo con zoom fino a 3.5x, drag-to-pan, rotella mouse e pinch-to-zoom multi-touch su smartphone.</p><img src='assets/projects/villa-tom/site-gallery.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Tour Fotografico' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Mappa Leaflet & Navigazione GPS One-Touch</h4><p class='mb-4'>Mappa interattiva basata su <strong>Leaflet</strong> salvato localmente con coordinate precise in Contrada Fontanelle, pulsanti one-touch per Google Maps e Waze e modulo preventivo interattivo a tariffa diretta garantita.</p><img src='assets/projects/villa-tom/site-map.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Mappa Interattiva Leaflet' loading='lazy'></div>",
        role: "Design & Full-Stack Frontend",
        year: "2026",
        link: "https://www.villatimea.it",
        hero: "assets/projects/villa-tom/cover.webp",
        heroPosition: "50% 66%",
        tags: ["HTML5", "CSS3", "JavaScript", "Leaflet", "i18n"],
        gallery: [
            "assets/projects/villa-tom/site-hero.webp",
            "assets/projects/villa-tom/site-gallery.webp",
            "assets/projects/villa-tom/site-map.webp",
            "assets/projects/villa-tom/facciata.webp",
            "assets/projects/villa-tom/tramonto.webp",
            "assets/projects/villa-tom/salone.webp"
        ],
        i18n: {
            it: {
                title: "Villa Timea — Marsala",
                category: "Web / Hospitality",
                shortDesc: "Sito ufficiale multilingua (IT/EN/DE) per villa panoramica vista Egadi: galleria zoom 3.5x, mappa Leaflet interattiva e prenotazione diretta.",
                role: "Design & Frontend Developer"
            },
            en: {
                title: "Villa Timea — Sicily",
                category: "Web / Hospitality",
                shortDesc: "Multilingual (IT/EN/DE) official website for a panoramic Sicilian villa overlooking the Egadi Islands: 3.5x zoom gallery, Leaflet map, and direct booking.",
                role: "Design & Frontend Developer",
                desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Official showcase and direct-booking website for <strong>Villa Timea</strong> in Marsala (Sicily), an exclusive residence featuring a private panoramic pool, full-size tennis court, historic tuff cellar, and views of the Egadi Islands. Crafted in pure <strong>HTML5, CSS3, and Vanilla JavaScript</strong> with locally bundled assets for instant load times.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Hero & Editorial Experience</h4><p class='mb-4'>The landing view highlights the property's signature amenities with instant trilingual switching (<strong>Italian, English, and German</strong>) and zero-commission direct booking via WhatsApp, phone, and an interactive quote form.</p><img src='assets/projects/villa-tom/site-hero.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Hero & Navigation' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Photo Tour & 3.5x Interactive Lightbox</h4><p class='mb-4'>Category-filtered gallery (Pool & Panorama, Interiors, Rooms, Tennis, Historic Cellar) with a custom 3.5x zoom viewer supporting mouse wheel, double-click, drag-to-pan, and mobile pinch-to-zoom.</p><img src='assets/projects/villa-tom/site-gallery.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Interactive Gallery' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Leaflet Map & One-Touch GPS</h4><p class='mb-4'>Locally hosted <strong>Leaflet</strong> map pinpointing the villa in Marsala with one-touch Google Maps and Waze navigation links alongside a direct-rate availability form.</p><img src='assets/projects/villa-tom/site-map.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Leaflet Interactive Map' loading='lazy'></div>"
            },
            es: {
                title: "Villa Timea — Sicilia",
                category: "Web / Hospitality",
                shortDesc: "Sitio web multilingüe (IT/EN/DE) para villa panorámica con vistas a las Egadi: galería con zoom 3.5x, mapa Leaflet y reserva directa.",
                role: "Diseño y Desarrollo Frontend",
                desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Sitio web oficial de presentación y reserva directa para <strong>Villa Timea</strong> en Marsala (Sicilia), residencia exclusiva con piscina panorámica, pista de tenis privada, bodega histórica excavada en toba y vistas a las Islas Egadi. Desarrollado íntegramente en <strong>HTML5, CSS3 y JavaScript Vanilla</strong> con recursos locales para una carga instantánea.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Hero y Experiencia Editorial</h4><p class='mb-4'>La portada resalta los espacios exclusivos de la propiedad con cambio de idioma inmediato (<strong>Italiano, Inglés y Alemán</strong>) y contacto directo sin comisiones por WhatsApp, teléfono y formulario de presupuesto.</p><img src='assets/projects/villa-tom/site-hero.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Portada' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Galería Interactiva con Zoom 3.5x</h4><p class='mb-4'>Tour fotográfico filtrable por estancias con visor interactivo hasta 3.5x, arrastre panorámico y gestos táctiles pinch-to-zoom en dispositivos móviles.</p><img src='assets/projects/villa-tom/site-gallery.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Galería Fotográfica' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Mapa Leaflet y Navegación GPS</h4><p class='mb-4'>Mapa interactivo en <strong>Leaflet</strong> alojado localmente con acceso rápido a Google Maps y Waze para llegar directamente a la villa.</p><img src='assets/projects/villa-tom/site-map.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Villa Timea — Mapa Interactivo' loading='lazy'></div>"
            }
        }
    },
    {
        id: "tour-guide",
        title: "Guida Turistica App",
        category: "Web / Presentazione",
        shortDesc: "Web app multilingua con login riservato per ascolto tracce audio offline, mappe e PDF informativi.",
        desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Una web app moderna, sviluppata in HTML, CSS e JavaScript Vanilla, pensata per arricchire l'esperienza dei turisti durante i tour guidati. L'accesso è riservato e protetto da username e password.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Multilingua & Home Page</h4><p class='mb-4'>L'interfaccia principale permette agli utenti di selezionare la propria lingua, offrendo un'esperienza su misura per turisti internazionali, con un design pulito e contemporaneo.</p><img src='assets/projects/tour-guide/home.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Home Multilingua' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Pagine delle Attrazioni & Audio</h4><p class='mb-4'>Ogni attrazione ha una sua pagina dedicata con immagini specifiche e testi approfonditi. Inoltre, include tracce audio che possono essere riprodotte direttamente online o scaricate sul dispositivo per l'ascolto offline.</p><img src='assets/projects/tour-guide/attrazione.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Pagina Attrazione' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Documentazione PDF</h4><p class='mb-4'>Per chi preferisce leggere l'intero itinerario o stamparlo, l'applicazione genera e mette a disposizione un PDF completo, impaginato professionalmente, scaricabile con un clic.</p><img src='assets/projects/tour-guide/pdfDowload.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Download PDF' loading='lazy'></div>",
        role: "Frontend Developer",
        year: "2023",
        link: "https://veniceguide.github.io",
        hero: "assets/projects/tour-guide/cover.webp",
        tags: ["HTML", "CSS", "JavaScript"],
        gallery: [
            "assets/projects/tour-guide/cover.webp",
            "assets/projects/tour-guide/home.webp",
            "assets/projects/tour-guide/attrazione.webp",
            "assets/projects/tour-guide/pdfDowload.webp"
        ],
        i18n: {
            it: {
                title: "Guida Turistica App",
                category: "Web / Presentazione",
                shortDesc: "Web app multilingua con login riservato per ascolto tracce audio offline, mappe e PDF informativi.",
                role: "Frontend Developer"
            },
            en: {
                title: "Tourist Guide App",
                category: "Web / Showcase",
                shortDesc: "Multilingual web app with private login for offline audio tracks, interactive maps, and PDF brochures.",
                role: "Frontend Developer",
                desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>A modern web app built with vanilla HTML, CSS, and JavaScript, designed to enhance the experience of tourists on guided tours. Access is private and protected by username and password.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Multilingual & Home Page</h4><p class='mb-4'>The main interface lets visitors pick their preferred language, delivering a tailored experience for international travelers with a clean, contemporary design.</p><img src='assets/projects/tour-guide/home.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Multilingual Home' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Attraction Pages & Audio</h4><p class='mb-4'>Each attraction features a dedicated page with curated images and detailed historical descriptions, along with audio tracks that can be played online or downloaded for offline use.</p><img src='assets/projects/tour-guide/attrazione.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Attraction Page' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>PDF Documentation</h4><p class='mb-4'>For visitors who prefer printing or reading the full itinerary, the application generates a professionally formatted PDF brochure downloadable in one click.</p><img src='assets/projects/tour-guide/pdfDowload.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Download PDF' loading='lazy'></div>"
            },
            es: {
                title: "App Guía Turística",
                category: "Web / Presentación",
                shortDesc: "Aplicación web multilingüe con acceso privado para reproducción de audio offline, mapas y folletos en PDF.",
                role: "Desarrollador Frontend",
                desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Una aplicación web moderna desarrollada en HTML, CSS y JavaScript Vanilla, pensada para enriquecer la experiencia de los turistas en visitas guiadas. El acceso es privado y seguro mediante usuario y contraseña.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Multilingüe y Página de Inicio</h4><p class='mb-4'>La interfaz principal permite a los visitantes elegir su idioma preferido, brindando una experiencia personalizada a turistas internacionales con un diseño limpio y actual.</p><img src='assets/projects/tour-guide/home.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Inicio Multilingüe' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Atracciones y Pistas de Audio</h4><p class='mb-4'>Cada atracción cuenta con su página dedicada con fotografías y textos detallados, además de pistas de audio que pueden reproducirse en línea o descargarse para su uso sin conexión.</p><img src='assets/projects/tour-guide/attrazione.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Página de Atracción' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Documentación en PDF</h4><p class='mb-4'>Para quienes prefieren leer o imprimir el recorrido completo, la aplicación genera un folleto en PDF maquetado profesionalmente, descargable con un clic.</p><img src='assets/projects/tour-guide/pdfDowload.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Descarga PDF' loading='lazy'></div>"
            }
        }
    },
    {
        id: "maritime-logistics",
        title: "Gestionale Logistica Marittima",
        category: "iOS / macOS / Web PWA",
        shortDesc: "Suite logistica multipiattaforma per lavori marittimi e terrestri (iOS/macOS nativo + Web App PWA Windows/Android) con MapKit JS 3D, navigatore canali Dijkstra, Supabase e Cloudflare R2.",
        desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Suite gestionale completa per la <strong>logistica marittima, lagunare e terrestre</strong>, strutturata in architettura whitelabel e multi-ruolo (Amministratori e Operatori). Nata come applicativo nativo Apple in <strong>Swift</strong> (iOS/macOS con accesso biometrico Face ID / Touch ID), si è evoluta in un ecosistema <strong>cross-platform</strong> affiancato da una <strong>Web App PWA</strong> per <strong>Windows, Android e Desktop</strong> sviluppata con <strong>Next.js 16, React 19, TypeScript, Tailwind CSS v4 e Framer Motion</strong>.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Mappa GIS 3D, Progressive LOD & Navigatore Live</h4><p class='mb-4'>Il cuore cartografico utilizza <strong>Apple MapKit JS 5</strong> (firma JWT ES256 server-side, viste Standard, Satellite e 3D con fallback automatico su <strong>Leaflet / OpenStreetMap</strong>). Gestisce centinaia di punti operativi a 60/120fps tramite <strong>Progressive LOD</strong> e integra un <strong>routing multimodale</strong>: pathfinder <strong>Dijkstra</strong> su grafo di canali navigabili via mare e <strong>Apple Directions / CarPlay</strong> su strada, con navigatore live <em>Course-Up</em> (filtro GPS Kalman 2D, bussola, svolte, ETA e velocità in nodi/km/h).</p><img src='assets/projects/venezia-app/win-percorso-mare.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Mappa GIS e Routing Via Mare (Web App PWA)' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Cloud, Storage Cloudflare R2 & Telemetria Ambientale</h4><p class='mb-4'>Database relazionale e sincronizzazione live su <strong>Supabase</strong> (PostgreSQL, Row-Level Security e Realtime) affiancati da <strong>Cloudflare R2</strong> (Object Storage S3-compatible con upload diretto tramite Presigned URL e zero egress fee) per foto e allegati di cantiere. In testata sono integrati widget meteo (<strong>Apple WeatherKit</strong>) e <strong>livelli di marea / franchigia ponti</strong> in tempo reale.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Flusso Operativo, Codici CER / FIR RENTRI & Report PDF</h4><p class='mb-4'>Include agenda giornaliera con passaggi multipli e assegnazione flotta (barche e mezzi terrestri), anagrafica <strong>codici CER</strong> con gestione <strong>FIR digitale RENTRI / cartaceo</strong>, calendario presenze e ore operatori, esportazione <strong>Report PDF</strong> (singoli e multi-istanza) e <strong>importatore Excel</strong> con geolocalizzazione automatica e risoluzione dei conflitti.</p><img src='assets/projects/venezia-app/esempioExcelToImport.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Esempio Tabella Excel per Importazione' loading='lazy'></div>",
        role: "Lead Full-Stack & iOS Developer",
        year: "2024 — 2026",
        link: "#",
        hero: "assets/projects/venezia-app/rete-login.webp",
        heroPosition: "50% 8%",
        tags: ["Next.js 16", "React 19", "Swift", "MapKit JS", "Supabase", "Cloudflare R2"],
        gallerySections: [
            {
                id: "web-win-android",
                badge: "Windows • Android • Desktop",
                title: {
                    it: "Web App Cross-Platform (PWA)",
                    en: "Cross-Platform Web App (PWA)",
                    es: "Web App Multiplataforma (PWA)"
                },
                subtitle: {
                    it: "Interfaccia Next.js 16 / React 19 accessibile da Windows, Android e browser desktop con MapKit JS 5, routing via mare, catalogo CER, import Excel, report PDF e archivio.",
                    en: "Next.js 16 / React 19 interface across Windows, Android, and desktop browsers with MapKit JS 5, sea routing, CER catalog, Excel importer, PDF reports, and archive.",
                    es: "Interfaz Next.js 16 / React 19 para Windows, Android y escritorio con MapKit JS 5, rutas marítimas, catálogo CER, importador Excel, reportes PDF y archivo."
                },
                images: [
                    "assets/projects/venezia-app/rete-login.webp",
                    "assets/projects/venezia-app/win-mappa-lavori.webp",
                    "assets/projects/venezia-app/win-percorso-mare.webp",
                    "assets/projects/venezia-app/win-mappa-ecobolle.webp",
                    "assets/projects/venezia-app/win-materiali.webp",
                    "assets/projects/venezia-app/win-import-excel.webp",
                    "assets/projects/venezia-app/win-report.webp",
                    "assets/projects/venezia-app/win-archivio.webp"
                ]
            },
            {
                id: "native-apple",
                badge: "iOS • macOS • Swift",
                title: {
                    it: "App Nativa Apple (iOS / macOS)",
                    en: "Native Apple App (iOS / macOS)",
                    es: "App Nativa Apple (iOS / macOS)"
                },
                subtitle: {
                    it: "Versione nativa Swift per iPhone, iPad e Mac con MapKit, agenda cantieri, codici CER e import Excel.",
                    en: "Native Swift client for iPhone, iPad, and Mac with MapKit, daily schedule, CER catalog, and Excel import.",
                    es: "Cliente nativo en Swift para iPhone, iPad y Mac con MapKit, agenda diaria, catálogo CER e importación Excel."
                },
                images: [
                    "assets/projects/venezia-app/0Cover.webp",
                    "assets/projects/venezia-app/mappa1.webp",
                    "assets/projects/venezia-app/mappa2.webp",
                    "assets/projects/venezia-app/mappa3.webp",
                    "assets/projects/venezia-app/mappa4.webp",
                    "assets/projects/venezia-app/facciataProgramma5.webp",
                    "assets/projects/venezia-app/facciataCodiciCER6.webp",
                    "assets/projects/venezia-app/FacciataImportExcel7.webp",
                    "assets/projects/venezia-app/supabase.webp"
                ]
            }
        ],
        gallery: [
            "assets/projects/venezia-app/rete-login.webp",
            "assets/projects/venezia-app/win-mappa-lavori.webp",
            "assets/projects/venezia-app/win-percorso-mare.webp",
            "assets/projects/venezia-app/win-mappa-ecobolle.webp",
            "assets/projects/venezia-app/win-materiali.webp",
            "assets/projects/venezia-app/win-import-excel.webp",
            "assets/projects/venezia-app/win-report.webp",
            "assets/projects/venezia-app/win-archivio.webp",
            "assets/projects/venezia-app/0Cover.webp",
            "assets/projects/venezia-app/mappa1.webp",
            "assets/projects/venezia-app/mappa2.webp",
            "assets/projects/venezia-app/mappa3.webp",
            "assets/projects/venezia-app/mappa4.webp",
            "assets/projects/venezia-app/facciataProgramma5.webp",
            "assets/projects/venezia-app/facciataCodiciCER6.webp",
            "assets/projects/venezia-app/FacciataImportExcel7.webp",
            "assets/projects/venezia-app/supabase.webp"
        ],
        i18n: {
            it: {
                title: "Gestionale Logistica Marittima",
                category: "iOS / macOS / Web PWA",
                shortDesc: "Suite logistica multipiattaforma per lavori marittimi e terrestri (iOS/macOS nativo + Web App PWA Windows/Android) con MapKit JS 3D, navigatore canali Dijkstra, Supabase e Cloudflare R2.",
                role: "Lead Full-Stack & iOS Developer"
            },
            en: {
                title: "Maritime Logistics Suite",
                category: "iOS / macOS / Web PWA",
                shortDesc: "Cross-platform maritime & land logistics suite (native iOS/macOS + Windows/Android PWA) with 3D MapKit JS, Dijkstra waterway navigation, Supabase, and Cloudflare R2.",
                role: "Lead Full-Stack & iOS Developer",
                desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>End-to-end management suite for <strong>maritime, lagoon, and land logistics</strong> built with a whitelabel, role-based architecture (Admins & Field Operators). Originally built as a native <strong>Swift</strong> Apple app (iOS/macOS with Face ID / Touch ID), it has evolved into a <strong>cross-platform</strong> ecosystem paired with a <strong>Windows, Android & Desktop Web App PWA</strong> engineered with <strong>Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Framer Motion</strong>.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>3D GIS Map, Progressive LOD & Live Navigator</h4><p class='mb-4'>Powered by <strong>Apple MapKit JS 5</strong> (server-side ES256 JWT signing, Standard/Satellite/3D views with automatic <strong>Leaflet / OpenStreetMap</strong> fallback). Renders hundreds of markers at 60/120fps via <strong>Progressive LOD</strong> and delivers <strong>multimodal routing</strong>: a custom <strong>Dijkstra</strong> waterway pathfinder for boats and <strong>Apple Directions / CarPlay</strong> for trucks, plus a <em>Course-Up</em> live navigation HUD (2D Kalman GPS smoothing, compass, turn-by-turn, ETA, and knots/km/h speed).</p><img src='assets/projects/venezia-app/win-percorso-mare.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='GIS Map & Sea Routing (Web App PWA)' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Cloud, Cloudflare R2 Storage & Telemetry</h4><p class='mb-4'>Built on <strong>Supabase</strong> (PostgreSQL, Row-Level Security, Realtime) and <strong>Cloudflare R2</strong> (S3-compatible object storage with direct presigned URL uploads and zero egress fees) for site media attachments, with live <strong>Apple WeatherKit</strong> forecasts and <strong>real-time tide / bridge clearance</strong> telemetry.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Operations, CER / Digital FIR & PDF Reporting</h4><p class='mb-4'>Features a daily multi-stop agenda for crews and fleet (boats & trucks), full <strong>CER waste catalog</strong> with <strong>RENTRI digital & paper FIR</strong> tracking, operator timesheet calendar, single & batch <strong>PDF reports</strong>, and an automated <strong>Excel importer</strong> with conflict resolution and instant geolocation.</p><img src='assets/projects/venezia-app/esempioExcelToImport.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Excel Import Example' loading='lazy'></div>"
            },
            es: {
                title: "Gestión de Logística Marítima",
                category: "iOS / macOS / Web PWA",
                shortDesc: "Suite logística multiplataforma para trabajos marítimos y terrestres (iOS/macOS nativo + Web App PWA Windows/Android) con MapKit JS 3D, navegación Dijkstra, Supabase y Cloudflare R2.",
                role: "Desarrollador Principal Full-Stack e iOS",
                desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Suite integral de gestión para <strong>logística marítima, lagunar y terrestre</strong> con arquitectura whitelabel y control por roles (Administradores y Operadores). Nacida como app nativa en <strong>Swift</strong> para Apple (iOS/macOS con Face ID / Touch ID), ha evolucionado a un ecosistema <strong>multiplataforma</strong> con <strong>Web App PWA</strong> para <strong>Windows, Android y escritorio</strong> construida con <strong>Next.js 16, React 19, TypeScript, Tailwind CSS v4 y Framer Motion</strong>.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Mapa GIS 3D, Progressive LOD y Navegador en Vivo</h4><p class='mb-4'>Motor cartográfico <strong>Apple MapKit JS 5</strong> (firma JWT ES256 en servidor, vistas Estándar/Satélite/3D y respaldo <strong>Leaflet / OpenStreetMap</strong>). Renderiza cientos de marcadores a 60/120fps con <strong>Progressive LOD</strong> y ofrece <strong>rutas multimodales</strong>: algoritmo <strong>Dijkstra</strong> sobre red de canales para embarcaciones y <strong>Apple Directions / CarPlay</strong> por carretera, con navegación en vivo <em>Course-Up</em> (GPS Kalman 2D, brújula, giros y ETA).</p><img src='assets/projects/venezia-app/win-percorso-mare.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Mapa GIS y Rutas Marítimas (Web App PWA)' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Cloud, Almacenamiento Cloudflare R2 y Telemetría</h4><p class='mb-4'>Respaldado por <strong>Supabase</strong> (PostgreSQL, RLS y Realtime) y <strong>Cloudflare R2</strong> (almacenamiento S3 con carga directa mediante URLs prefirmadas sin costes de egress) para fotos y documentos, junto a widgets en vivo de <strong>Apple WeatherKit</strong> y <strong>niveles de marea</strong>.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Flujo Operativo, Códigos CER / FIR y Reportes PDF</h4><p class='mb-4'>Agenda diaria multiparada para equipos y flota (barcos y camiones), registro <strong>CER</strong> con <strong>FIR digital RENTRI</strong>, calendario de horas trabajadas, exportación <strong>PDF</strong> individual o múltiple e importación masiva desde <strong>Excel</strong> con geolocalización automática.</p><img src='assets/projects/venezia-app/esempioExcelToImport.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Ejemplo Excel' loading='lazy'></div>"
            }
        }
    },
    {
        id: "old-portfolio",
        title: "Vecchio Portfolio",
        category: "Web / Portfolio",
        shortDesc: "Il mio precedente portfolio personale, ancora attivo come archivio storico dei miei primi lavori e della mia evoluzione tecnica.",
        desc: "Il mio precedente portfolio personale, sviluppato nativamente in HTML, CSS e JavaScript. Il sito è ospitato su GitHub Pages e integra Firebase per la gestione completa dell'autenticazione, permettendo un sistema di login tramite account Google, email classica o numero di telefono. Il sito include diverse sezioni funzionali mostrate nella galleria: dalla Home (1), alla gestione dinamica degli Appunti (2), l'interfaccia di Login sicura (3), una bacheca per le Certificazioni (4), l'archivio dei Progetti (5), per concludersi con una 'Sezione Nerd' (6) dedicata alle passioni più tecniche.",
        role: "Frontend Developer",
        year: "2021",
        link: "https://webauth-38128.web.app",
        hero: "assets/projects/old-portfolio/cover.webp",
        tags: ["HTML", "CSS", "JS", "Firebase", "GitHub"],
        gallery: [
            "assets/projects/old-portfolio/01-home.webp",
            "assets/projects/old-portfolio/02-appunti.webp",
            "assets/projects/old-portfolio/03-login.webp",
            "assets/projects/old-portfolio/04-certificazioni.webp",
            "assets/projects/old-portfolio/05-progetti.webp",
            "assets/projects/old-portfolio/06-sezione-nerd.webp"
        ],
        i18n: {
            it: {
                title: "Vecchio Portfolio",
                category: "Web / Portfolio",
                shortDesc: "Il mio precedente portfolio personale, ancora attivo come archivio storico dei miei primi lavori e della mia evoluzione tecnica.",
                role: "Frontend Developer"
            },
            en: {
                title: "Legacy Portfolio",
                category: "Web / Portfolio",
                shortDesc: "My previous personal portfolio, still live as a historical archive of my early work and engineering evolution.",
                role: "Frontend Developer",
                desc: "My previous personal portfolio, built natively with HTML, CSS, and JavaScript. Hosted on GitHub Pages with Firebase Authentication supporting Google sign-in, email, and phone authentication. Features diverse functional modules shown in the gallery: Home (1), Notes management (2), secure Auth interface (3), Credentials showcase (4), Projects archive (5), and a technical 'Nerd Corner' (6)."
            },
            es: {
                title: "Portafolio Anterior",
                category: "Web / Portafolio",
                shortDesc: "Mi anterior portafolio personal, aún activo como archivo histórico de mis primeros proyectos y evolución técnica.",
                role: "Desarrollador Frontend",
                desc: "Mi anterior portafolio personal, desarrollado en HTML, CSS y JavaScript nativos. Alojado en GitHub Pages e integrado con Firebase Authentication (Google, correo y teléfono). Incluye módulos funcionales mostrados en la galería: Inicio (1), notas dinámicas (2), inicio de sesión seguro (3), certificaciones (4), archivo de proyectos (5) y una sección técnica 'Nerd Corner' (6)."
            }
        }
    },
    {
        id: "matrix-voip",
        title: "Matrix VoIP Network",
        category: "DevOps / Networking",
        shortDesc: "Infrastruttura di comunicazione privata su dominio personale con PBX, Matrix ed Element, orchestrata con Docker e resa invisibile da Tailscale.",
        desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Progettazione e implementazione di un'infrastruttura di comunicazione e messaggistica privata ad alta sicurezza. Un ecosistema decentralizzato e indipendente che garantisce il controllo totale sui propri dati.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Virtualizzazione (Docker)</h4><p class='mb-4'>L'intero ecosistema è containerizzato tramite <strong>Docker</strong>, permettendo di avviare, gestire e aggiornare i servizi (tra cui il server Matrix e il PBX VoIP) in ambienti isolati. L'orchestrazione è supportata da script di automazione (<code>.command</code>) che semplificano il deploy e la manutenzione.</p><img src='assets/projects/matrix-voip/docker.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Configurazione Docker' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Sicurezza & Tunneling (Tailscale)</h4><p class='mb-4'>Per esporre i servizi in totale sicurezza, ho implementato una rete virtuale privata mesh utilizzando <strong>Tailscale</strong>. In questo modo i server comunicano tramite IP privati isolati, rendendo l'infrastruttura invisibile e inaccessibile dall'esterno se non tramite il tunnel crittografato.</p><img src='assets/projects/matrix-voip/tailscale.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Rete Privata Tailscale' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Messaggistica Sovrana (Matrix & Element)</h4><p class='mb-4'>Svincolandosi dai server pubblici, il sistema utilizza il dominio personale <strong>mattiascarpa.it</strong> come nodo Matrix proprietario. Sfruttando il client <strong>Element</strong>, il setup offre un ambiente di chat crittografata end-to-end senza alcun tracciamento di terze parti.</p><img src='assets/projects/matrix-voip/Element.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Client Chat Element' loading='lazy'></div>",
        role: "DevOps Engineer",
        year: "2023",
        link: "#",
        hero: "assets/projects/matrix-voip/cover.webp",
        tags: ["Docker", "Matrix", "Tailscale", "Element"],
        gallery: [
            "assets/projects/matrix-voip/cover.webp",
            "assets/projects/matrix-voip/docker.webp",
            "assets/projects/matrix-voip/tailscale.webp",
            "assets/projects/matrix-voip/Element.webp"
        ],
        i18n: {
            it: {
                title: "Matrix VoIP Network",
                category: "DevOps / Networking",
                shortDesc: "Infrastruttura di comunicazione privata su dominio personale con PBX, Matrix ed Element, orchestrata con Docker e resa invisibile da Tailscale.",
                role: "DevOps Engineer"
            },
            en: {
                title: "Matrix VoIP Network",
                category: "DevOps / Networking",
                shortDesc: "Private communication infrastructure on personal domain with PBX, Matrix, and Element, containerized with Docker and secured via Tailscale.",
                role: "DevOps Engineer",
                desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Design and implementation of a private, high-security messaging and VoIP communication infrastructure. A decentralized, self-hosted ecosystem granting complete data ownership.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Virtualization (Docker)</h4><p class='mb-4'>The stack is containerized via <strong>Docker</strong>, enabling isolated deployment, management, and upgrades of services including the Matrix homeserver and VoIP PBX. Automated shell scripts streamline deployment and maintenance.</p><img src='assets/projects/matrix-voip/docker.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Docker Configuration' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Security & Tunneling (Tailscale)</h4><p class='mb-4'>To expose services securely, a point-to-point mesh VPN was implemented via <strong>Tailscale</strong>. Servers communicate through isolated private IPs, keeping the infrastructure completely invisible to the open Internet without port forwarding.</p><img src='assets/projects/matrix-voip/tailscale.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Tailscale Private Mesh' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Sovereign Messaging (Matrix & Element)</h4><p class='mb-4'>Free from third-party servers, the setup utilizes personal domain <strong>mattiascarpa.it</strong> as a federated Matrix node. Using <strong>Element</strong> clients, it provides an end-to-end encrypted messaging environment without tracking.</p><img src='assets/projects/matrix-voip/Element.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Element Chat Client' loading='lazy'></div>"
            },
            es: {
                title: "Matrix VoIP Network",
                category: "DevOps / Redes",
                shortDesc: "Infraestructura de comunicación privada en dominio propio con PBX, Matrix y Element, orquestada con Docker y protegida con Tailscale.",
                role: "Ingeniero DevOps",
                desc: "<div class='text-sm md:text-base leading-relaxed'><p class='mb-4'>Diseño e implementación de una infraestructura privada de mensajería y voz IP de alta seguridad. Un ecosistema descentralizado y soberano que garantiza control total sobre los datos.</p><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Virtualización (Docker)</h4><p class='mb-4'>Todo el ecosistema está contenerizado mediante <strong>Docker</strong>, permitiendo gestionar y actualizar servicios (servidor Matrix y PBX VoIP) en entornos aislados con scripts de automatización.</p><img src='assets/projects/matrix-voip/docker.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Configuración Docker' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Seguridad y Túneles (Tailscale)</h4><p class='mb-4'>Para conectar servicios con total seguridad se implementó una red virtual privada mesh con <strong>Tailscale</strong>, comunicando servidores mediante IPs privadas e invisibles a Internet público.</p><img src='assets/projects/matrix-voip/tailscale.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Red Privada Tailscale' loading='lazy'><h4 class='text-white font-display font-semibold text-lg mb-2 mt-6'>Mensajería Segura (Matrix y Element)</h4><p class='mb-4'>Utilizando el dominio propio <strong>mattiascarpa.it</strong> como nodo Matrix independiente y la app <strong>Element</strong>, ofrece chat cifrado de extremo a extremo sin rastreo de terceros.</p><img src='assets/projects/matrix-voip/Element.webp' class='w-full rounded-lg mt-4 mb-2 border border-white/10 lightbox-image cursor-pointer hover:opacity-80 transition-opacity' alt='Cliente Element' loading='lazy'></div>"
            }
        }
    },
    {
        id: "personal-alpha",
        title: "Sito Personale Alpha",
        category: "Web / Personale",
        shortDesc: "Sito web personale sviluppato per testare nuove tecnologie e gestire contenuti in maniera dinamica.",
        desc: "Primo di due progetti personali sviluppati con l'intento di spingere al limite le mie conoscenze frontend. Questo sito funge da sandbox per testare approcci headless, integrazione con CMS moderni e l'uso avanzato di utility-first CSS come Tailwind. È il banco di prova per i componenti che poi riutilizzo nei progetti dei clienti.",
        role: "Creator",
        year: "2022",
        link: "#",
        hero: "project_placeholder.svg",
        tags: ["React", "Tailwind"],
        gallery: ["project_placeholder.svg"],
        i18n: {
            it: {
                title: "Sito Personale Alpha",
                category: "Web / Personale",
                shortDesc: "Sito web personale sviluppato per testare nuove tecnologie e gestire contenuti in maniera dinamica.",
                role: "Creator"
            },
            en: {
                title: "Personal Website Alpha",
                category: "Web / Personal",
                shortDesc: "Personal website built to experiment with modern headless workflows and dynamic content management.",
                role: "Creator",
                desc: "First of two personal projects crafted to push frontend boundaries. This project acts as an architectural playground for testing headless CMS integrations, modern build tools, and advanced utility-first CSS in Tailwind, establishing reusable components for client projects."
            },
            es: {
                title: "Sitio Personal Alpha",
                category: "Web / Personal",
                shortDesc: "Sitio web personal desarrollado para experimentar con nuevas tecnologías y gestión dinámica de contenidos.",
                role: "Creador",
                desc: "Primero de dos proyectos personales creados para ampliar conocimientos frontend. Funciona como banco de pruebas para flujos headless, integración con CMS modernos y uso avanzado de Tailwind CSS."
            }
        }
    },
    {
        id: "personal-beta",
        title: "Sito Personale Beta",
        category: "Web / Personale",
        shortDesc: "Applicazione web sperimentale incentrata su layout innovativi e prestazioni di alto livello.",
        desc: "Progetto web sperimentale focalizzato esclusivamente sul lato estetico e interattivo. L'obiettivo era padroneggiare la libreria GSAP e testare layout asimmetrici, transizioni pagina complesse e rendering a 60fps costanti sfruttando l'architettura di Next.js.",
        role: "Creative Developer",
        year: "2024",
        link: "#",
        hero: "project_placeholder.svg",
        tags: ["Next.js", "GSAP"],
        gallery: ["project_placeholder.svg"],
        i18n: {
            it: {
                title: "Sito Personale Beta",
                category: "Web / Personale",
                shortDesc: "Applicazione web sperimentale incentrata su layout innovativi e prestazioni di alto livello.",
                role: "Creative Developer"
            },
            en: {
                title: "Personal Website Beta",
                category: "Web / Personal",
                shortDesc: "Experimental web application focused on creative layouts, 60fps animations, and bleeding-edge performance.",
                role: "Creative Developer",
                desc: "Experimental web application focused on visual elegance and fluid interactivity. Explores GSAP motion choreography, asymmetrical editorial layouts, complex page transitions, and solid 60fps rendering atop Next.js."
            },
            es: {
                title: "Sitio Personal Beta",
                category: "Web / Personal",
                shortDesc: "Aplicación web experimental enfocada en diseños innovadores y rendimiento de alto nivel a 60 fps.",
                role: "Desarrollador Creativo",
                desc: "Proyecto web experimental enfocado en la estética y la interacción fluida. Diseñado para explorar coreografías GSAP, composiciones asimétricas y transiciones a 60 fps constantes con Next.js."
            }
        }
    }
];

window.getProjectLocalized = function(project, lang) {
    lang = lang || 'it';
    if (!project) return project;
    const t = (project.i18n && project.i18n[lang]) ? project.i18n[lang] : null;
    if (!t) return project;
    return {
        ...project,
        title: t.title || project.title,
        category: t.category || project.category,
        shortDesc: t.shortDesc || project.shortDesc,
        desc: t.desc || project.desc,
        role: t.role || project.role
    };
};

window.PORTFOLIO_INFO = {
    name: "Mattia Scarpa",
    role: "Full-Stack Developer & IT Specialist",
    location: "Venezia, Italia",
    email: "info@mattiascarpa.it",
    website: "https://mattiascarpa.it",
    github: "https://github.com/Tiume001",
    linkedin: "https://www.linkedin.com/in/mattia-scarpa-a20a6b277/",
    experience: [
        {
            year: "2026",
            role: "Freelance Web Designer & Developer",
            company: "Villa Timea — Marsala, Sicily",
            desc: "Progettazione e sviluppo del sito web ufficiale multilingua (IT/EN/DE) zero-dipendenze con galleria zoom 3.5x, mappa Leaflet locale, 5 palette cromatiche live e prenotazione diretta senza commissioni."
        },
        {
            year: "2026",
            role: "IT Specialist",
            company: "Eyelink s.r.l. — Venice",
            desc: "Progettazione e deploy dell'infrastruttura IT per nave da crociera/trasporto marittimo. Configurazione server bare-metal ESXi e reti ad alta affidabilità per ambiente isolato."
        },
        {
            year: "2026",
            role: "Freelance Frontend Developer",
            company: "Tour Guide Business — Venice",
            desc: "Web app custom multilingua per audioguide turistiche a Venezia, con audio offline, mappe interattive e generazione brochure PDF."
        },
        {
            year: "2023 — 2026",
            role: "E-Waste Logistics & Internal Developer",
            company: "Re.Te. s.r.l. — Venice",
            desc: "Logistica marittima smaltimento RAEE nei canali di Venezia. Sviluppo interno di suite multipiattaforma (iOS/macOS Swift + Web App PWA Next.js) con mappa geospaziale, routing e database."
        },
        {
            year: "2016",
            role: "Digitalization & Data Management",
            company: "Ca' Foscari University Library — Venice",
            desc: "Digitalizzazione manoscritti storici, catalogazione e migrazione nei sistemi archivistici bibliotecari."
        }
    ],
    skills: {
        frontend: ["React 19", "Next.js 16 (PWA)", "TypeScript", "Swift / iOS", "MapKit JS 5", "Leaflet / OSM", "Tailwind CSS v4", "GSAP & Lenis", "Framer Motion", "i18n"],
        backend: ["PostgreSQL", "Supabase", "Cloudflare R2 (S3)", "Node.js", "Python / FastAPI", "PHP / Laravel", "REST APIs"],
        infrastructure: ["Docker", "Tailscale / WireGuard", "VMware ESXi", "vSphere", "Libraesva ESG", "MailStore"],
        tools: ["Git / GitHub", "Vercel & GitHub Pages", "Anthropic Claude API", "Figma", "Zsh / Bash Automation"]
    }
};
