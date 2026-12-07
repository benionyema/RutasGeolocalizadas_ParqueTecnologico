Plataforma web de rutas a pie geolocalizadas, todas con salida en el Parque Tecnológico de Fuerteventura (antiguo aeropuerto de Los Estancos, Puerto del Rosario; 28.52365, -13.89290). Trabajo A3.1, realizado de forma individual.

Autor: Benedit Onyema Emose

Diseño en Figma (solo lectura): https://www.figma.com/design/YzcUBxPW9E2TtiGaMndk5W/El-equipo-de-Benedit-Onyema-Emose-team-library?node-id=0-1&t=HMXf2hCMg9dbYoRY-1

Idiomas: español e inglés (selector en la cabecera)
Páginas
Página	Qué contiene
index.html	Portada con el punto de salida, tarjetas de las rutas destacadas y planificador de visita (formulario con validación)
rutas.html	Mapa Leaflet con capas, geolocalización, filtros, listado de rutas y alternativa textual al mapa
licencias.html	Licencias de la obra, créditos de fotografías, software y datos de terceros, declaración de accesibilidad
Estructura del repositorio
index.html · rutas.html · licencias.html
css/style.css            Estilos propios sobre Bootstrap (tokens de color, foco, componentes)
js/common.js             Idioma ES/EN, panel de accesibilidad, lectura en voz alta
js/core.js               Carga del GeoJSON, distancias y ayudas de React
js/react-home.js         React: tarjetas destacadas y planificador
js/react-rutas.js        Mapa Leaflet (JS) + React: filtros, listado y geolocalización
data/rutas.geojson       Rutas (LineString) e hitos (Point)
images/                  Fotografías de las tres rutas
LICENSE                  Licencia MIT del código
Tecnología: qué es HTML/JS y qué es React

El sitio no está hecho todo en React. Cada parte usa la herramienta que le corresponde, y todo se carga por CDN, sin compilar.

Parte	Tecnología	Dónde
Estructura, menú, pie, formularios base	HTML5 semántico + Bootstrap 5.3.3	*.html
Estilos y paleta	CSS propio con variables	css/style.css
Idioma, panel de accesibilidad, voz	JavaScript normal	js/common.js
Mapa, capas y marcadores	Leaflet 1.9.4 (JavaScript normal)	js/react-rutas.js
Tarjetas destacadas, planificador, filtros, listado, geolocalización	React 18.3.1 + htm 3.1.1	js/react-home.js, js/react-rutas.js

React se reserva para lo que cambia según lo que hace la persona (filtrar, validar un formulario, mostrar el resultado de la geolocalización). El resto es HTML estático.

Funcionalidades

Mapa y geolocalización

Tres capas base: callejero (OpenStreetMap), topográfico (OpenTopoMap) y satélite (Esri World Imagery).
Marcador fijo en el punto de salida y trazado de cada ruta con sus hitos.
Botón Ubicarme (posición puntual) y Seguir mi posición (en tiempo real). Calcula la distancia al Parque Tecnológico y la precisión.
Gestión de errores: navegador sin geolocalización, permiso denegado, posición no disponible, tiempo agotado, página sin HTTPS y falta de conexión.

Filtros y listado: por dificultad, por paisaje (barranco, costa, pueblos, historia) y por distancia máxima. El mapa muestra solo las rutas filtradas.

Planificador: la persona indica días (1 a 7) e intereses, y la web propone un orden de rutas. Valida los datos y asocia cada error a su campo.

Rutas disponibles (trazado aproximado, solo ida)

Ruta	Dificultad	Paisaje	Distancia	Desnivel (estimado)
Parque Tecnológico – Los Estancos – Tetir	Media	Pueblos, barranco	9,8 km	70 m
Parque Tecnológico – Barranco de Río Cabras – Puerto del Rosario	Fácil	Barranco, costa	4,1 km	30 m
Parque Tecnológico – Casillas del Ángel	Difícil	Pueblos, historia	14,1 km	150 m

Las distancias se calculan en el navegador a partir de las coordenadas del GeoJSON (fórmula de Haversine), no están escritas a mano.

Diseño y paleta de colores

Cada color sale del paisaje de la isla y se eligió comprobando el contraste WCAG.

Color	Valor	Origen	Uso	Contraste
Basalto	#12232A	Roca volcánica	Texto y fondos oscuros	15,1 : 1 sobre cal
Atlántico	#0A6F7A	El mar	Enlaces y botones	5,5 : 1 sobre cal; 5,9 : 1 con texto blanco
Jable	#E8D5A3	Arena clara de dunas y playas	Superficies secundarias	11,1 : 1 con texto basalto
Cal	#F6F8F6	Casas encaladas	Fondo general	
Cochinilla	#A3264B	Tinte tradicional canario	Avisos, errores, dificultad alta	6,7 : 1 sobre cal

Decisiones de diseño:

Atlántico no se usa como texto sobre jable (4,1 : 1, no cumple 4,5 : 1).
El color nunca va solo: la dificultad lleva texto y símbolo (● fácil, ◆ media, ▲ difícil) y cada ruta del mapa tiene un trazo distinto (continuo, discontinuo, punteado), con un borde blanco para verse sobre el satélite.
Modo daltonismo: cambia a una paleta azul #005A8D y naranja #8F3E00, también en las líneas del mapa.
Portada: gira en torno al punto de salida, con curvas de nivel alrededor de las coordenadas. Las tarjetas tienen un corte inclinado, como un estrato.
Tipografías: Bricolage Grotesque en los títulos y Atkinson Hyperlegible en el texto, diseñada para mejorar la legibilidad.
Accesibilidad (WCAG 2.1 AA)
Enlace «Saltar al contenido», jerarquía de títulos coherente y HTML semántico.
Foco visible con doble anillo (:focus-visible) válido sobre fondos claros y oscuros.
Navegación completa por teclado; el panel de accesibilidad se cierra con Esc.
Etiquetas en todos los campos; errores de formulario enlazados al campo (aria-invalid, aria-describedby) y resumen con foco.
Zonas dinámicas anunciadas con role="status", role="alert" y aria-live.
Alternativa textual al mapa (#tramos): cada ruta con sus tramos, distancias e hitos, navegable con lector de pantalla.
Panel de accesibilidad: tamaño de texto, modo daltonismo y lectura en voz alta (Web Speech API) en el idioma elegido.
Se respeta prefers-reduced-motion.
Auditoría: [pendiente: puntuación Lighthouse de cada página y herramienta usada] (informe en el dosier de evidencias).
Propiedad intelectual y licencias
Contenidos, textos, diseño y rutas propias: Creative Commons BY-NC-SA 4.0.
Código fuente: licencia MIT (LICENSE).
Fotografías: autor y enlace de origen en licencias.html.
Cartografía: © OpenStreetMap contributors (ODbL), © OpenTopoMap (CC BY-SA), imágenes © Esri. Atribuciones visibles en el pie y en el propio mapa.
Software y tipografías de terceros: Bootstrap (MIT), React (MIT), htm (Apache-2.0), Leaflet (BSD-2-Clause), Atkinson Hyperlegible y Bricolage Grotesque (SIL OFL 1.1).
Certificado de autoría: [pendiente: plataforma, identificador y fecha del registro] (PDF en el dosier de evidencias).
Cumplimiento de la rúbrica
Criterio	Dónde se cumple
1. Mapa y origen en el Parque Tecnológico	rutas.html, data/rutas.geojson (3 rutas con inicio en 28.52365, -13.89290), capas callejero y satélite, geolocalización con distancia al origen, hitos con ventana emergente
2. Figma y layout	Enlace en la cabecera de este README; el CSS usa los mismos tokens de color y tipografía
3. Accesibilidad AA	Sección «Accesibilidad» de este README, alternativa textual #tramos, panel de accesibilidad, auditoría en el dosier
4. Propiedad intelectual	licencias.html, LICENSE, certificado en el dosier, atribuciones en el pie
5. Arquitectura de código y datos	Código separado por responsabilidad en js/, fetch del GeoJSON con control de errores, gestión del rechazo de permisos GPS
6. Usabilidad, rendimiento y responsive	Mobile-first con Bootstrap, filtros por dificultad, paisaje y distancia, aviso sin conexión, sin compilación ni dependencias pesadas
Ejecutar en local

La web carga el GeoJSON con fetch, así que no funciona abriendo el archivo con doble clic. Usa un servidor:

bash
python3 -m http.server 8000

Abre http://localhost:8000. La geolocalización funciona en localhost y en HTTPS.

Limitaciones conocidas
Los trazados son aproximados (tramos rectos entre puntos de referencia) y el desnivel es una estimación. No están pensados como guía de navegación. Antes de usarlos en el campo, sustitúyelos por tracks reales en data/rutas.geojson.
Las distancias se miden en línea recta entre puntos del trazado y son de solo ida.
El sitio depende de CDN (Bootstrap, React, Leaflet, Google Fonts) y de servidores de teselas externos: sin conexión el mapa base no se carga, aunque el listado de rutas sigue disponible.
Las voces de la lectura en voz alta dependen del navegador y del sistema.
En verano el sol aprieta y no hay sombra en las rutas. Lleva agua y consulta el tiempo antes de salir.