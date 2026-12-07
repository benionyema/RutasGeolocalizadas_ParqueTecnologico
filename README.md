# Fuerteventura a pie · A3.1
Autor: Benedit Onyema Emose · Rutas a pie desde el Parque Tecnológico (28.52365, -13.89290).

## Qué es HTML/JS y qué es React
- **HTML + CSS + JS normal + Bootstrap 5**: estructura, maquetación, menú, idioma (`js/common.js`), panel de accesibilidad, voz y el mapa Leaflet (`js/react-rutas.js`, parte del mapa).
- **React (CDN + htm, sin compilar)**, solo en lo interactivo: tarjetas destacadas y formulario con validación (`js/react-home.js`), filtros, listado y geolocalización (`js/react-rutas.js`). Helpers y carga del GeoJSON en `js/core.js`.

## Probar en local
Necesita servidor (por `fetch`): `python3 -m http.server 8000` y abrir http://localhost:8000. La geolocalización funciona en localhost y en HTTPS.

## Criterio de la rúbrica → dónde se cumple
| Criterio | Dónde |
|---|---|
| 1 Mapa y origen | `rutas.html`, `data/rutas.geojson` (3 rutas desde 28.52365,-13.89290), capas callejero/topográfico/satélite, geolocalización y distancia en `Geo` |
| 2 Figma | `docs/GUIA-FIGMA.md`; el CSS usa los mismos tokens |
| 3 Accesibilidad AA | Contraste calculado (índice, sección paleta), foco visible, enlace saltar, ARIA, alternativa textual `#tramos`, errores de formulario |
| 4 Propiedad intelectual | `licencias.html`, `LICENSE`, `docs/CERTIFICACION.md` (certificado: tú) |
| 5 Código | Módulos en `js/`, `fetch` con manejo de errores, permisos GPS denegados gestionados |
| 6 Usabilidad | Mobile-first Bootstrap, filtros por dificultad, paisaje y distancia, aviso sin conexión |
| 7 Despliegue |  GitHub Pages (HTTPS) 