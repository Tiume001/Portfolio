# Mattia Scarpa — Portfolio Personale

Portfolio personale di **Mattia Scarpa** (`mattiascarpa.it`), sviluppato in **HTML5, CSS3 e Vanilla JavaScript** senza build step, con doppia esperienza interattiva: **Portfolio Moderno (2026)** e **Modalità Retrò Windows 95 (1995)**.

## 🚀 Tecnologie e Librerie

* **HTML5, CSS3 & Tailwind CSS**: Design system basato su CSS Custom Properties, tipografia fluida (`Space Grotesk` + `Syne`) e layout responsive.
* **Vanilla JavaScript**: Logica di stato, i18n, theme engine, modali e Window Manager Win95 interamente nativi.
* **GSAP + ScrollTrigger**: Animazioni scroll-driven, sezione *Approach* sticky, scorrimento orizzontale della sezione *Work* e reveal tipografici.
* **Lenis Smooth Scroll**: Scorrimento fluido sincronizzato al ticker GSAP con `gsap.ticker.lagSmoothing(0)`.

## ✨ Funzionalità Principali

* **6 Temi Colore + Pre-Hydration anti-FOUC**: Obsidian Silver, Cyber Emerald, Electric Cyan, Violet Synth, Solar Amber, Neon Crimson salvati in `localStorage`.
* **Multilingua (IT / EN / ES)**: Traduzione dinamica di interfaccia, ruoli in hero, progetti, competenze, certificazioni ed esperienze.
* **Preloader Reale**: Traccia DOM, fogli di stile, font critici e decodifica delle immagini *eager*, calibrando `ScrollTrigger` prima del reveal.
* **Oggetti 3D Interattivi**: Cubo olografico CSS 3D nella Hero e ottaedro 3D nella sezione Contatti, con pausa automatica tramite `IntersectionObserver` quando fuori viewport.
* **Modale Case Study & Lightbox**: Overlay a tutto schermo con istanza Lenis dedicata (distrutta alla chiusura) e lightbox globale per zoom immagini.
* **Modalità Retrò 1995 (`/retro/`)**: Desktop Windows 95 funzionante con finestre trascinabili, Netscape Navigator 3.0, Blocco Note (`Curriculum.txt`), Esplora Risorse, terminale MS-DOS interattivo e audio procedurale via Web Audio API.

## ⚡ Ottimizzazioni di Fluidità & Prestazioni

* **Zero-jank Scroll**: `gsap.ticker.lagSmoothing(0)` + `ScrollTrigger.config({ ignoreMobileResize: true })` per eliminare micro-scatti tra Lenis e GSAP.
* **GPU Hygiene**: Rimozione di `backdrop-filter` pesanti dagli elementi in movimento/3D, `contain: layout style paint` sulle card, rumore fotografico leggero 128×128, `animateAmbientGlow` on-demand solo su puntatori precisi e pausa automatica delle animazioni off-screen.
* **Asset WebP Ottimizzati**: Immagini dei progetti convertite in WebP ridimensionate (~93% più leggere rispetto ai PNG originali).

## 🛠 Come Avviare e Aggiornare

Non è richiesto alcun processo di build:
1. Avvia un server locale statico (es. *Live Server* su VS Code oppure `python3 -m http.server`).
2. Per aggiungere o modificare progetti e dati biografici, aggiorna [assets/data/projects.js](assets/data/projects.js) (sorgente unica condivisa tra portfolio moderno e Modalità 1995).
3. Per pubblicare su GitHub Pages, esegui [push_to_github.command](push_to_github.command).
