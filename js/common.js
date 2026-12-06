/* Idioma (ES/EN), panel de accesibilidad y lectura en voz alta. JavaScript normal, sin React. */
(function () {
    const D = {
        es: {
            title_home: "Inicio", title_rutas: "Mapa de rutas", title_licencias: "Licencias y créditos", brand: "Fuerteventura a pie",
            skip: "Saltar al contenido", nav_home: "Inicio", nav_routes: "Rutas", nav_legal: "Licencias", lang_label: "Idioma",
            a11y_btn: "Accesibilidad", a11y_title: "Opciones de accesibilidad", a11y_text: "Tamaño del texto", a11y_smaller: "Reducir", a11y_reset: "Normal", a11y_larger: "Aumentar",
            a11y_cb: "Modo daltonismo", a11y_cb_d: "Cambia a una paleta azul y naranja y refuerza los símbolos.", a11y_voice: "Lectura en voz alta", a11y_read: "Leer esta página", a11y_stop: "Detener", a11y_reading: "Leyendo la página…", a11y_stopped: "Lectura detenida.", a11y_nospeech: "Tu navegador no admite lectura en voz alta.", close: "Cerrar",
            hero_title: "Todas las rutas salen del mismo punto", hero_lead: "Tres caminos a pie desde el Parque Tecnológico de Fuerteventura, el antiguo aeropuerto de Los Estancos, hacia barrancos, costa y pueblos.", coord_label: "Punto de partida de todas las rutas", north: "N", west: "O", cta_routes: "Explorar el mapa", cta_plan: "Planificar mi visita",
            feat_title: "Rutas destacadas", feat_lead: "Elige una y ábrela en el mapa.", card_view: "Ver en el mapa", card_missing: "Falta la foto. Guárdala como", photo_alt: "Paisaje de la ruta {n}", load_err: "No se pudieron cargar las rutas. Recarga la página o inténtalo más tarde.",
            diff_easy: "Fácil", diff_medium: "Media", diff_hard: "Difícil", distance: "Distancia", ascent: "Desnivel (estimado)", km: "km", oneway: "solo ida",
            plan_title: "Planifica tu visita", plan_lead: "Dinos cuántos días tienes y qué te interesa. Te proponemos un orden de rutas.", plan_days: "Días disponibles (de 1 a 7)", plan_int: "¿Qué te interesa?", int_barranco: "Barrancos", int_costa: "Costa", int_pueblos: "Pueblos", int_historia: "Historia", plan_submit: "Proponer rutas",
            err_sum: "Revisa estos errores antes de continuar:", err_days_req: "Indica cuántos días tienes.", err_days_range: "Los días deben ser un número entero entre 1 y 7.", err_int: "Elige al menos un interés.",
            plan_result: "Tu propuesta", plan_day: "Día {n}", plan_match: "Coincide con", plan_none: "ninguno de tus intereses, pero es la opción más cercana", plan_extra: "Tienes más días que rutas: repetimos las más afines a tus intereses.",
            pal_title: "El color de la isla", pal_lead: "Cada color sale del paisaje de Fuerteventura y cumple contraste AA (WCAG).",
            pal_basalto_n: "Basalto", pal_basalto_d: "Roca volcánica. Texto y fondos oscuros: 15,1 a 1 sobre cal.",
            pal_atlantico_n: "Atlántico", pal_atlantico_d: "El mar. Color de acción en enlaces y botones: 5,5 a 1 sobre cal y 5,9 a 1 con texto blanco.",
            pal_jable_n: "Jable", pal_jable_d: "Arena clara de dunas y playas. Superficies secundarias; con texto basalto da 11,1 a 1.",
            pal_cal_n: "Cal", pal_cal_d: "El blanco de las casas encaladas. Fondo general, para que el resto respire.",
            pal_cochinilla_n: "Cochinilla", pal_cochinilla_d: "El rojo del tinte tradicional canario. Avisos, errores y dificultad alta: 6,7 a 1 sobre cal.",
            pal_note: "El color nunca va solo: la dificultad lleva siempre texto y símbolo, y el modo daltonismo cambia a una paleta azul y naranja.",
            pal_font: "Tipografías: Bricolage Grotesque en los títulos y Atkinson Hyperlegible, diseñada para mejorar la legibilidad, en el texto.",
            rutas_title: "Mapa de rutas", rutas_lead: "Todas salen de 28.52365, -13.89290. Filtra, abre una ruta o comprueba a qué distancia estás.",
            map_label: "Mapa interactivo de las rutas desde el Parque Tecnológico de Fuerteventura", map_skip: "Ir a la alternativa textual del mapa",
            locate: "Ubicarme", follow: "Seguir mi posición", unfollow: "Dejar de seguir", geo_wait: "Buscando tu posición…", geo_dist: "Estás a {d} km del Parque Tecnológico (precisión de unos {a} m).",
            geo_unsupported: "Tu navegador no permite geolocalización. Puedes usar el listado de rutas igualmente.", geo_denied: "No diste permiso de ubicación. Actívalo en los ajustes del navegador y vuelve a pulsar el botón.", geo_unavailable: "No se pudo determinar tu posición. Comprueba el GPS o la conexión.", geo_timeout: "La búsqueda de tu posición tardó demasiado. Inténtalo de nuevo al aire libre.", geo_https: "La geolocalización solo funciona con HTTPS.",
            offline: "Sin conexión: el mapa base puede no cargarse, pero el listado de rutas sigue disponible.",
            f_title: "Filtrar rutas", f_diff: "Dificultad", f_all: "Todas", f_cat: "Paisaje", f_dist: "Distancia máxima: {n} km", results: "{n} rutas encontradas", none: "Ninguna ruta cumple los filtros. Amplía la distancia o elige otra dificultad o paisaje.",
            open_map: "Mostrar en el mapa", text_title: "Alternativa textual al mapa: tramos e hitos", leg: "Tramo {n}: de «{a}» a «{b}», {d} km.", start: "Salida", popup_start: "Parque Tecnológico de Fuerteventura (punto de salida)", you: "Tu posición", layer_street: "Callejero", layer_topo: "Topográfico", layer_sat: "Satélite",
            foot_copy: "© 2026 Benedit Onyema Emose. Contenidos y rutas: CC BY-NC-SA 4.0. Código: MIT.", foot_map: "Cartografía: © OpenStreetMap, © OpenTopoMap, imágenes © Esri.", foot_legal: "Licencias y créditos",
            leg_title: "Licencias y créditos", leg_lead: "Qué licencia tiene esta obra y de dónde viene cada foto, dato y herramienta.", leg_own_t: "Licencias de esta obra", leg_own_p: "Autoría: Benedit Onyema Emose. Textos, diseño y trazados propios: Creative Commons BY-NC-SA 4.0. Código fuente: licencia MIT.",
            leg_ph_t: "Créditos de las fotografías", col_file: "Archivo", col_author: "Autor/a", col_license: "Licencia", col_link: "Enlace de origen", ph_pending: "Pendiente de rellenar",
            leg_sw_t: "Software, datos y tipografías de terceros", col_item: "Elemento", col_use: "Uso",
            leg_a11y_t: "Declaración de accesibilidad", leg_a11y_p: "Esta web busca cumplir WCAG 2.1 nivel AA: contraste mínimo, navegación completa por teclado con foco visible, enlace para saltar al contenido, formularios con errores asociados a cada campo, alternativa textual al mapa, selector de idioma, tamaño de texto, modo daltonismo y lectura en voz alta. Si encuentras una barrera, escribe al autor.",
            leg_cert_t: "Certificado de autoría", leg_cert_p: "El registro de autoría con sellado de tiempo y huella digital se adjunta en el dosier de evidencias (carpeta docs/ del repositorio)."
        },
        en: {
            title_home: "Home", title_rutas: "Route map", title_licencias: "Licences and credits", brand: "Fuerteventura on foot",
            skip: "Skip to content", nav_home: "Home", nav_routes: "Routes", nav_legal: "Licences", lang_label: "Language",
            a11y_btn: "Accessibility", a11y_title: "Accessibility options", a11y_text: "Text size", a11y_smaller: "Smaller", a11y_reset: "Default", a11y_larger: "Larger",
            a11y_cb: "Colour-blind mode", a11y_cb_d: "Switches to a blue and orange palette and reinforces symbols.", a11y_voice: "Read aloud", a11y_read: "Read this page", a11y_stop: "Stop", a11y_reading: "Reading the page…", a11y_stopped: "Reading stopped.", a11y_nospeech: "Your browser does not support read aloud.", close: "Close",
            hero_title: "Every route starts from the same point", hero_lead: "Three walks from the Fuerteventura Technology Park, the former Los Estancos airport, towards ravines, coast and villages.", coord_label: "Starting point of every route", north: "N", west: "W", cta_routes: "Explore the map", cta_plan: "Plan my visit",
            feat_title: "Featured routes", feat_lead: "Pick one and open it on the map.", card_view: "View on the map", card_missing: "Photo missing. Save it as", photo_alt: "Landscape of the route {n}", load_err: "The routes could not be loaded. Reload the page or try again later.",
            diff_easy: "Easy", diff_medium: "Moderate", diff_hard: "Hard", distance: "Distance", ascent: "Ascent (estimated)", km: "km", oneway: "one way",
            plan_title: "Plan your visit", plan_lead: "Tell us how many days you have and what interests you. We suggest an order of routes.", plan_days: "Days available (1 to 7)", plan_int: "What interests you?", int_barranco: "Ravines", int_costa: "Coast", int_pueblos: "Villages", int_historia: "History", plan_submit: "Suggest routes",
            err_sum: "Please fix these errors before continuing:", err_days_req: "Enter how many days you have.", err_days_range: "Days must be a whole number from 1 to 7.", err_int: "Choose at least one interest.",
            plan_result: "Your suggestion", plan_day: "Day {n}", plan_match: "Matches", plan_none: "none of your interests, but it is the closest option", plan_extra: "You have more days than routes, so we repeat the ones closest to your interests.",
            pal_title: "The colour of the island", pal_lead: "Each colour comes from Fuerteventura's landscape and meets AA contrast (WCAG).",
            pal_basalto_n: "Basalt", pal_basalto_d: "Volcanic rock. Text and dark backgrounds: 15.1 to 1 on whitewash.",
            pal_atlantico_n: "Atlantic", pal_atlantico_d: "The sea. Action colour for links and buttons: 5.5 to 1 on whitewash and 5.9 to 1 with white text.",
            pal_jable_n: "Jable", pal_jable_d: "Pale sand of dunes and beaches. Secondary surfaces; with basalt text it gives 11.1 to 1.",
            pal_cal_n: "Whitewash", pal_cal_d: "The white of the lime-washed houses. General background, so the rest can breathe.",
            pal_cochinilla_n: "Cochineal", pal_cochinilla_d: "The red of the traditional Canarian dye. Warnings, errors and hard difficulty: 6.7 to 1 on whitewash.",
            pal_note: "Colour never works alone: difficulty always has text and a symbol, and colour-blind mode switches to a blue and orange palette.",
            pal_font: "Typefaces: Bricolage Grotesque for headings and Atkinson Hyperlegible, designed for legibility, for body text.",
            rutas_title: "Route map", rutas_lead: "All start at 28.52365, -13.89290. Filter, open a route or check how far you are.",
            map_label: "Interactive map of the routes from the Fuerteventura Technology Park", map_skip: "Go to the text alternative to the map",
            locate: "Find me", follow: "Follow my position", unfollow: "Stop following", geo_wait: "Finding your position…", geo_dist: "You are {d} km from the Technology Park (accuracy about {a} m).",
            geo_unsupported: "Your browser does not support geolocation. You can still use the route list.", geo_denied: "Location permission was denied. Enable it in the browser settings and press the button again.", geo_unavailable: "Your position could not be determined. Check your GPS or connection.", geo_timeout: "Finding your position took too long. Try again outdoors.", geo_https: "Geolocation only works over HTTPS.",
            offline: "Offline: the base map may not load, but the route list is still available.",
            f_title: "Filter routes", f_diff: "Difficulty", f_all: "All", f_cat: "Landscape", f_dist: "Maximum distance: {n} km", results: "{n} routes found", none: "No route matches the filters. Increase the distance or choose another difficulty or landscape.",
            open_map: "Show on the map", text_title: "Text alternative to the map: stages and landmarks", leg: "Stage {n}: from “{a}” to “{b}”, {d} km.", start: "Start", popup_start: "Fuerteventura Technology Park (starting point)", you: "Your position", layer_street: "Streets", layer_topo: "Topographic", layer_sat: "Satellite",
            foot_copy: "© 2026 Benedit Onyema Emose. Content and routes: CC BY-NC-SA 4.0. Code: MIT.", foot_map: "Maps: © OpenStreetMap, © OpenTopoMap, imagery © Esri.", foot_legal: "Licences and credits",
            leg_title: "Licences and credits", leg_lead: "Which licence covers this work and where every photo, dataset and tool comes from.", leg_own_t: "Licences of this work", leg_own_p: "Author: Benedit Onyema Emose. Own texts, design and routes: Creative Commons BY-NC-SA 4.0. Source code: MIT licence.",
            leg_ph_t: "Photo credits", col_file: "File", col_author: "Author", col_license: "Licence", col_link: "Source link", ph_pending: "To be filled in",
            leg_sw_t: "Third-party software, data and typefaces", col_item: "Item", col_use: "Use",
            leg_a11y_t: "Accessibility statement", leg_a11y_p: "This site aims to meet WCAG 2.1 level AA: minimum contrast, full keyboard navigation with visible focus, skip link, form errors tied to each field, a text alternative to the map, language selector, text size, colour-blind mode and read aloud. If you find a barrier, contact the author.",
            leg_cert_t: "Authorship certificate", leg_cert_p: "The authorship registration with timestamp and digital fingerprint is attached to the evidence file (docs/ folder of the repository)."
        }
    };
    const S = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch (e) { } } };
    let lang = S.get('lang') || ((navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es');
    const t = (k, p) => { let s = (D[lang] && D[lang][k]) || D.es[k] || k; if (p) for (const x in p) s = s.replace('{' + x + '}', p[x]); return s };
    const root = document.documentElement, synth = window.speechSynthesis;
    function apply() {
        root.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
        document.querySelectorAll('[data-i18n-attr]').forEach(e => e.dataset.i18nAttr.split(';').forEach(p => { const [a, k] = p.split(':'); e.setAttribute(a, t(k)) }));
        document.querySelectorAll('.lang-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
        document.title = t('title_' + document.body.dataset.page) + ' · ' + t('brand');
    }
    function setLang(l) { lang = l; S.set('lang', l); stop(); apply(); window.dispatchEvent(new Event('langchange')) }
    window.I18N = { t, get lang() { return lang }, set: setLang };

    /* Panel de accesibilidad (Bootstrap offcanvas: atrapa el foco y cierra con Esc) */
    let fs = parseFloat(S.get('fs')) || 1, cb = S.get('cb') === '1';
    function applyA11y() {
        root.style.setProperty('--fs', fs); root.dataset.cb = cb ? '1' : '0';
        const b = document.getElementById('cb-toggle'); if (b) b.checked = cb; S.set('fs', fs); S.set('cb', cb ? '1' : '0')
    }
    applyA11y();
    function chunks(txt) { return txt.replace(/\s+/g, ' ').match(/[^.!?:]+[.!?:]?/g) || [] }
    function read() {
        const st = document.getElementById('voice-status');
        if (!synth) { st.textContent = t('a11y_nospeech'); return }
        synth.cancel(); const l = lang === 'en' ? 'en-GB' : 'es-ES';
        const v = synth.getVoices().find(x => x.lang.replace('_', '-').startsWith(lang));
        chunks(document.getElementById('main').innerText).forEach(c => { const u = new SpeechSynthesisUtterance(c); u.lang = l; if (v) u.voice = v; synth.speak(u) });
        st.textContent = t('a11y_reading')
    }
    function stop() { if (synth) synth.cancel(); const st = document.getElementById('voice-status'); if (st) st.textContent = '' }
    document.body.insertAdjacentHTML('beforeend', `<div class="offcanvas offcanvas-end" tabindex="-1" id="a11y-panel" aria-labelledby="a11y-h">
<div class="offcanvas-header"><h2 class="h4 m-0" id="a11y-h" data-i18n="a11y_title"></h2><button type="button" class="btn-close" data-bs-dismiss="offcanvas" data-i18n-attr="aria-label:close"></button></div>
<div class="offcanvas-body"><h3 class="h5" data-i18n="a11y_text"></h3>
<div class="btn-group mb-4" role="group" aria-labelledby="a11y-h"><button class="btn btn-outline-dark" id="fs-down" data-i18n="a11y_smaller"></button><button class="btn btn-outline-dark" id="fs-reset" data-i18n="a11y_reset"></button><button class="btn btn-outline-dark" id="fs-up" data-i18n="a11y_larger"></button></div>
<div class="form-check form-switch mb-4"><input class="form-check-input" type="checkbox" role="switch" id="cb-toggle"><label class="form-check-label fw-bold" for="cb-toggle" data-i18n="a11y_cb"></label><div class="form-text" data-i18n="a11y_cb_d"></div></div>
<h3 class="h5" data-i18n="a11y_voice"></h3><div class="d-flex gap-2"><button class="btn btn-primary" id="voice-read" data-i18n="a11y_read"></button><button class="btn btn-outline-dark" id="voice-stop" data-i18n="a11y_stop"></button></div>
<p id="voice-status" role="status" class="mt-2"></p></div></div>`);
    document.getElementById('fs-down').onclick = () => { fs = Math.max(.9, +(fs - .15).toFixed(2)); applyA11y() };
    document.getElementById('fs-up').onclick = () => { fs = Math.min(1.6, +(fs + .15).toFixed(2)); applyA11y() };
    document.getElementById('fs-reset').onclick = () => { fs = 1; applyA11y() };
    document.getElementById('cb-toggle').onchange = e => { cb = e.target.checked; applyA11y(); window.dispatchEvent(new Event('cbchange')) };
    document.getElementById('voice-read').onclick = read;
    document.getElementById('voice-stop').onclick = () => { stop(); document.getElementById('voice-status').textContent = t('a11y_stopped') };
    document.querySelectorAll('.lang-btn').forEach(b => b.onclick = () => setLang(b.dataset.lang));
    applyA11y(); apply();
})();
