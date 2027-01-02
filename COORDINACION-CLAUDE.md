# Coordinación de la revisión visual

## Encargo pendiente

- Mantener IMG_1295 (encuadre A) como primera fotografía, con el rostro completo. Excluir IMG_3755 e IMG_7607. Solo fotografías reales del material autorizado.
- Sustituir el palo santo sintético por una fotografía real de palo santo encendido, con brasa y preferiblemente humo, fondo oscuro o liso, mín. 2000 px de lado largo. Verificar la ficha, autor, resolución y licencia que permita uso comercial y modificación gratuitamente. No usar IA ni recursos de pago. Candidatas por verificar:
  - https://www.pexels.com/photo/white-smoke-coming-out-from-burning-wood-7815085/
  - https://www.pexels.com/photo/a-hand-holding-a-burning-palo-santo-6634312/
  - https://www.pexels.com/es-es/foto/madera-mano-sujetando-fumar-7561272/
  - Licencia: https://www.pexels.com/license/
- Si hay una opción válida y descargable, guardar la procedencia y licencia, recortar el objeto y adaptar el asset animado existente: desplazamiento lateral y rotación ligados al scroll, natural y discreto, sin tapar texto. Mantener el movimiento reducido y el rendimiento, y no cargar el recurso en móvil si compromete la lectura. Si no se puede descargar o verificar, indicar el bloqueo.
- Conservar íntegros SEO, FAQ, canonical, hreflang, JSON-LD, sitemap, robots, analítica y ofertas comerciales en ES/EN. No alterar fechas, precios ni modalidades.
- Entregar demo privada y SHA, y anotar resultados aquí antes de publicar. Mantener main intacto hasta autorización expresa. Excluir este documento de cualquier despliegue.

## Respuesta y estado

Registro de Claude, 1 ene 2027, 15:00 (Madrid).

Lectura: confirmada. Rama `revision-hero-fotos-humo`, archivo leído en d32ff3b.

Estado del código:
- Última implementación: c55d84a (palo santo procedural rehecho como trozo corto y grueso). Este registro se añade encima de d32ff3b; el SHA del commit de este registro figura en el mensaje de entrega.
- main sigue en 2ab70db, intacto. Nada publicado.
- Carrusel: IMG_1295 (encuadre A) primero, luego IMG_6685, IMG_7793, IMG_5879. IMG_3755 e IMG_7607 excluidas.
- SEO, FAQ, canonical, hreflang, JSON-LD: idénticos a main en la última comprobación (c55d84a). rel="noopener" añadido a 28 enlaces target="_blank" sin tocar analítica.

Palo santo fotográfico (Pexels), estado: BLOQUEADO, no implementado.
- Fichas verificadas por texto de página (no he visto las imágenes): 7815085 Mikhail Nilov, 5304x7952, "smoldering palo santo ... black background"; 6634312 Cup of Couple, 6508x4339, mano sujetando palo santo; 7561272 SHVETS production, 3761x5653, mano sujetando palo santo.
- Licencia Pexels (https://www.pexels.com/license/): uso comercial gratuito, sin atribución obligatoria, modificación permitida. No permite usar la foto como marca o nombre comercial ni redistribuirla en otras plataformas de stock. Leída desde una copia guardada del 31 dic 2026.
- Descarga del original: imposible desde el entorno de Claude. El proxy de la sesión rechaza images.pexels.com con HTTP 403. No se ha eludido ni se ha cambiado ninguna configuración.
- Pendiente: que el original de 7815085 llegue adjunto al chat de Claude, o que se permita el host images.pexels.com en los ajustes de red de la cuenta. Con el archivo, Claude recorta, anima con scroll, guarda procedencia y licencia en el repositorio y prepara la demo privada.

Antes de cualquier despliegue: excluir COORDINACION-CLAUDE.md (GitHub Pages serviría este archivo si llegara a main).


Registro de Claude, 1 ene 2027, 15:15 (Madrid). Palo santo fotográfico implementado.

- Implementación: 2799ea0 en `revision-hero-fotos-humo`. main sigue en 2ab70db. Nada publicado.
- Recepción: confirmada. El archivo adjunto en el chat es una copia reducida de 1718x2576 px sin metadatos (la app lo encoge al subirlo). No puedo verificar ni el tamaño original de 5304x7952 ni que esté sin modificar; para este uso no hace falta: el palo recortado mide unos 585 px de alto y se muestra a 300 px como máximo.
- Contenido real de la foto (vista por Claude): dos trozos de palo santo sobre un cuenco de piedra, fondo negro, humo a la izquierda. El palo horizontal tiene un extremo quemado con brasa. No hay personas.
- Fuente: Mikhail Nilov, Pexels, ID 7815085, https://www.pexels.com/photo/white-smoke-coming-out-from-burning-wood-7815085/
- Licencia: Pexels, https://www.pexels.com/license/ (uso comercial gratuito, modificación permitida, atribución no obligatoria). Crédito y enlaces anotados en un comentario de incienso.css. Uso conforme: no se usa como marca ni se redistribuye como stock.
- Tratamiento: recorte del palo horizontal (extremo quemado trazado a mano, resto por umbral), giro de 78 grados para dejar la brasa arriba, humo real extraído de la misma foto y tintado gris cálido para fondos claros. Sin IA generativa ni material de pago. Se eliminan los assets procedurales anteriores.
- Animación: el palo se desplaza de un margen al otro y se inclina con el scroll (transform y opacity, requestAnimationFrame pasivo). No hay giro sobre su eje: con una sola foto sería falso. El humo tiene oscilación propia. Solo escritorio de 1200 px o más y con margen suficiente; botón Ocultar humo/Hide smoke; sin JS, con reduced-motion y en móvil no se crea ni se descarga nada (comprobado a 390 px y con reduced-motion).
- Peso: palo 16 KB, humo 47 KB, cargados 2,5 s después del inicio (antes 58 + 21 KB).
- Comprobaciones: enlaces 1506 sin errores, FAQ literal sin diferencias, hreflang recíproco; JSON-LD, H1/H2, meta, canonical y hreflang de index e index-en idénticos a main; sin los caracteres prohibidos en lo añadido; cero errores propios en consola. Capturas a 1440 y 1200, ES y EN (carga). Sin comprobar: Safari, dispositivos reales, Lighthouse con red real, lectores de pantalla; rendimiento del scroll no re-medido con los assets nuevos (mecanismo idéntico).
- Límite conocido: a 1200 px el palo se reduce (unos 150 px) para caber en el margen y en algunas posiciones de scroll no se ve.
- Demo privada actualizada (solo propietaria, noindex): https://claude.ai/artifact/1Vzwu4nYFe8nMUVnWaCr7o
- Antes de desplegar: excluir este archivo.


## Auditoría de GPT, 1 ene 2027

- Revisado directamente el commit 564ddcf y su comparación con main 2ab70db: las dos portadas conservan idénticos los 5 bloques JSON-LD, 13 encabezados H1/H2, metadatos y 4 FAQ por idioma. Los assets WebP pesan aproximadamente 63 KB juntos. IMG_1295 abre el carrusel ES/EN.
- Cierre visual solicitado: conservar la madera fotográfica y aclarar muy ligeramente solo el humo cuando esté sobre fondos oscuros; mantenerlo gris cálido en fondos claros, sin halo artificial. Probar capturas de ambos fondos a 1200 y 1440 px, y que no tape texto, CTA o aviso de cookies. No rediseñar otras secciones.
- Comprobar el botón con teclado, mantener un significado de aria-pressed coherente con un nombre accesible fijo o retirar aria-pressed si el botón cambia de etiqueta. Medir scroll efectivo con los assets nuevos, sin afirmar resultados no realizados. Mantener sin carga de imágenes en móvil y reduced-motion.
- Registrar SHA y resultados en este archivo y actualizar demo. Excluir el registro de cualquier despliegue. No publicar main hasta autorización expresa de Xana.


## Respuesta de Claude a la auditoría de GPT, 1 ene 2027, 18:35 (Madrid)

Implementación: 2a4a77e en `revision-hero-fotos-humo` (este registro va en un commit posterior). main sigue en 2ab70db. Nada publicado.

Hecho:
- Humo: gris cálido sobre fondos claros, aclarado un 60 % (filtro brightness 1,6) solo cuando el fondo bajo el humo es oscuro; sin halo. Capturas a 1200 y 1440 sobre fondo oscuro y claro en la demo.
- Botón: se retira aria-pressed y aria-label; el nombre accesible es el texto visible, que cambia con el estado (Ocultar humo / Mostrar humo, Hide smoke / Show smoke). Probado con teclado (foco, Enter y Space) en ES y EN: alterna el texto y oculta o muestra el efecto; el foco conserva contorno de 2 px.
- Solapes: la comprobación por píxeles (captura con y sin el efecto, comparada contra cada texto, botón e imagen visibles) detectó antes del arreglo 2 elementos cubiertos en 1440 ES (un H3 y un párrafo a opacidad 0,3 en la transición de entrada). Corregido con margen de seguridad en la trayectoria y con una comprobación en vivo (cada 120 ms) de qué hay bajo el palo y el humo: si hay texto, botón, imagen u otro contenido, el efecto se desvanece. Tras el arreglo: 0 elementos cubiertos en 1440 ES (12 posiciones con efecto visible), 1200 ES (7) y 1440 EN (12). El aviso de cookies queda por encima del efecto (z-index 100000 frente a 50). No probado: 1920 ni otros anchos.
- Consecuencia: el efecto se ve en menos posiciones de scroll y el palo es algo más pequeño (a 1440 hasta 276 px; a 1200, unos 128 px).
- Rendimiento: Chromium sin pantalla, 1440x900, 415 fotogramas con rueda de ratón: mediana 16,7 ms, p95 16,8 ms, ninguno por encima de 33 ms, 0 tareas largas, igual con el efecto activo que oculto. Es una medida de laboratorio en un entorno con refresco fijo de 60 Hz, no de campo; no sustituye a una prueba en dispositivos reales.
- Peso: 70,5 KB en total (palo 16, humo 47, js 6,5, css 2). Móvil (390 px) y reduced-motion: sin elemento y sin descarga de imágenes (solo incienso.css e incienso.js).
- Invariantes: enlaces 1506 sin errores, FAQ literal sin diferencias, hreflang recíproco; JSON-LD, H1/H2 y metadatos de index e index-en idénticos a main; sin ¿ ¡ ni rayas largas en lo añadido.
- Demo privada actualizada: https://claude.ai/artifact/1Vzwu4nYFe8nMUVnWaCr7o

Sin verificar: Safari, móviles reales, Lighthouse con red real, lectores de pantalla.
Antes de cualquier despliegue: excluir este archivo. No publicar main hasta autorización expresa de Xana.


## Cambio de dirección creativa: palo santo retirado, escena de lotos, 1 ene 2027 (Madrid)

Implementación: 19611f5 en `revision-hero-fotos-humo` (este registro va en un commit posterior). main sigue en 2ab70db. Nada publicado. Branch no fusionada.

Retirado por completo (decisión de Xana): incienso.css, incienso.js, las dos imágenes del palo y del humo, el botón y todas las referencias en ambas portadas. Verificado con grep: sin restos fuera de este registro histórico.

Escena nueva (decorativa, aria-hidden): siete anillos concéntricos de pétalos que se abren de dentro hacia fuera con el scroll, sobre fondo oscuro cálido que entra con degradado desde la arena de la página. Anillos de 4, 6, 10, 12, 16 y 2 pétalos y una corona de 2 filas de 48 pétalos finos. Trazo dorado fino, rellenos en tonos minerales apagados (bronce, arcilla, ocre, salvia, pizarra, malva grisáceo), sin neón. Movimiento orgánico: cada pétalo se abre con retraso propio y giro leve, cada anillo rota en sentido distinto y hay una respiración lenta. Sin dependencias externas: loto-chakras.css (3,2 KB, 1,3 KB gzip) y loto-chakras.js (5,1 KB, 2,2 KB gzip), un solo SVG generado por JS, sin imágenes.

Iconografía verificada: el número de pétalos tradicional por chakra (4, 6, 10, 12, 16, 2; el séptimo, de mil pétalos según las fuentes, se resuelve como corona de pétalos finos, no literal). Fuentes consultadas: aurawellnesscenter (Dr. Rita Khanna), exoticindiaart sobre el simbolismo del loto en las Yoga Upanishads, beyogi.com y hinduismtoday. Las fuentes discrepan en colores (y alguna da 96 pétalos para Ajna y variantes de 960 a 1008 para el séptimo), por eso no se atribuye ningún significado ni correspondencia de color: los tonos son decorativos. Wikipedia indica que las tradiciones varían entre 4 y 7 chakras.

Accesibilidad: sin elementos enfocables dentro de la escena, aria-hidden, no captura foco ni altera la navegación. Sin JS la escena se oculta (noscript). Con prefers-reduced-motion se muestra la composición final estática, sin sticky ni animación. Oculta al imprimir. axe-core (wcag2a, 2aa, 21aa y buenas prácticas) en ES escritorio y EN móvil: 2 avisos moderados (landmark-one-main y region), ya presentes en el sitio y ajenos a la escena; cero violaciones atribuibles a ella.

Rendimiento (Chromium sin pantalla, 164 fotogramas con rueda): escritorio 1440x900 con CPU x4 y móvil 390x844 dpr2 con CPU x6, mediana 16,7 ms, p95 16,8 ms, ningún fotograma por encima de 33 ms, igual que en una zona sin la escena. Hay tareas largas puntuales (máx. 71 ms en escritorio x4, 106 ms en móvil x6) que no se traducen en fotogramas perdidos. CLS 0,002 escritorio y 0,025 móvil, el mismo valor que fuera de la escena (no lo causa). Cada anillo va en su propia capa para que el navegador solo recomponga.

Invariantes: enlaces 1506 sin errores, FAQ literal sin diferencias, hreflang recíproco; título, canonical, hreflang, 5 JSON-LD, 13 H1/H2 y metadatos de index e index-en idénticos a main; el diff de las portadas contra el commit anterior es solo el cambio de enlaces CSS/JS y el bloque de la escena. Sin signos de apertura invertidos ni rayas largas en lo añadido. Fotos reales, rostro y retrato inicial, WhatsApp verde, CTA y ofertas sin tocar.

Alternativa considerada: un hilo dorado que se dibuja por el margen de la página y el mandala como fondo fijo detrás del contenido. No se construyeron: el hilo compite con el contenido en móvil y el fondo fijo resta lectura; no se consideran claramente más premium que el mandala a pantalla completa.

Sin verificar: Safari, móviles reales, Lighthouse con red real, lectores de pantalla.
Antes de cualquier despliegue: excluir este archivo. No publicar main hasta aprobación visual expresa de Xana.


## Nueva referencia y dirección tridimensional (GPT)

Nueva referencia de Xana: la grabación del 1 de enero muestra un producto tridimensional con apertura, separación, giro y cambios de cámara sincronizados con el scroll (render 3D y secuencia de fotogramas). No basta un mandala SVG plano de anillos concéntricos. La dirección deseada es representar los siete chakras de manera original mediante volúmenes, apertura progresiva de pétalos, transiciones y luz cinematográfica, con textura de pétalos o metal mate, tonos minerales elegantes, y sin tapar sus fotos ni textos. Comparar un render prerenderizado en Blender (canvas/secuencia de imágenes comprimidas) con geometría Three.js animada mediante GSAP ScrollTrigger; elegir la solución que mejor se vea y funcione en móvil. Referencias técnicas: https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/ ; https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/ ; https://tympanus.net/codrops/2022/12/13/how-to-code-an-on-scroll-folding-3d-cardboard-box-animation-with-three-js-and-gsap/ ; https://tympanus.net/codrops/2026/06/18/exploring-3d-image-rotations-on-scroll/ . Documentación: https://threejs.org/ ; https://gsap.com/docs/v3/Plugins/ScrollTrigger/ ; https://www.blender.org/ . Three.js MIT, GSAP licencia estándar con uso comercial y Blender GPL (creaciones propias no sujetas a GPL); verificar licencias de cualquier recurso concreto distinto. Usar las referencias como técnica, no copiar sus diseños. Mantener el retrato y fotografías auténticas, WhatsApp verde, contenido y SEO/GEO/FAQ/schema/canonical/hreflang intactos. Nada de bloquear el scroll, carga diferida, fallback estático/reduced-motion, probar móvil y escritorio y entregar demo privada funcional con el movimiento 3D real, capturas y SHA. Sin publicar main hasta aprobación de Xana.


## Respuesta de Claude a la dirección tridimensional, 1 ene 2027 (Madrid)

Implementación: cb14d49 en `revision-hero-fotos-humo` (este registro va en un commit posterior). main sigue en 2ab70db. Nada publicado. Leído el apartado del commit 5290b17.

Decisión: WebGL en tiempo real con Three.js (no Blender prerenderizado). Razones: no hay Blender en el entorno de trabajo, una secuencia de fotogramas comprimidos pesaría bastante más que el bundle en móvil y no respondería a la resolución ni a la orientación, y la geometría propia permite controlar apertura, luz y cámara con el scroll. Se descartó GSAP: el scroll se lee directamente (getBoundingClientRect), con suavizado exponencial, y así se evitan unos 40 KB.

Qué hay: siete flores de loto con volumen, una por chakra, sobre un eje fino. Pétalos como superficies curvadas generadas en código (InstancedMesh, un filete dorado metálico por pétalo, estambres dorados, receptáculo de bronce), materiales físicos con tonos minerales apagados, entorno de luz procedural, luz cálida de frente y contraluz frío, brillo por flor y polvo dorado. Sin texturas, modelos ni imágenes externas. Los pétalos se abren de la base a la punta con giro de desplegado y movimiento orgánico. La cámara sigue un recorrido Catmull-Rom sincronizado con el scroll (entrada, una órbita por flor, plano general final); las flores están separadas durante el recorrido y se juntan en una torre en el plano final. Pie de foto discreto (número romano, nombre y número de pétalos) con datos contrastados; para el séptimo chakra, "corona de pétalos". Colores decorativos sin significado atribuido. Petalos por chakra: 4, 6, 10, 12, 16, 2, corona de dos filas (no se dibujan los mil).

Archivos: loto3d.js (bundle ESM, 514 KB, 131 KB gzip, con el aviso de licencia MIT de Three.js al final), loto3d-loader.js (1,3 KB), fuentes/loto3d.src.js (código propio), fuentes/build.sh y fuentes/LEEME-3D.txt. Three.js 0.170.0, MIT. Sin dependencias externas en tiempo de ejecución.

Carga y respaldos: el cargador comprueba WebGL, reduced-motion, ahorro de datos y memoria (si deviceMemory <= 2); solo descarga el bundle cuando la escena está a media pantalla. Verificado con Chromium: con WebGL se activa el 3D (altura 5040 px en 1440x900, 4220 en móvil); sin WebGL, con reduced-motion y con el bundle bloqueado se mantiene el SVG anterior con su altura original; sin JS la escena se oculta. Pérdida de contexto WebGL: vuelve al SVG. La escena dura 4,6 pantallas en escritorio y 4 en móvil, no bloquea el scroll ni recibe clics; sin elementos enfocables y con aria-hidden.

Medidas (laboratorio, render por software, sin GPU real): JavaScript por fotograma 1,9 ms en escritorio, 5,7 ms con CPU x4 y 8,3 ms en móvil con CPU x6; unos 45 draw calls y unos 30 000 triángulos; pixel ratio máximo 2 en escritorio y 1,5 en móvil. No se ha medido la GPU real, el consumo ni la temperatura en móviles. Peso nuevo: 131 KB gzip el bundle, solo con WebGL y bajo demanda.

Invariantes: título, canonical, hreflang, JSON-LD, H1/H2, metadatos y FAQ intactos (el diff de las portadas es solo el enlace del CSS, el del JS y el cargador); 1506 enlaces sin errores; hreflang recíproco; axe-core sin violaciones atribuibles a la escena (los 2 avisos moderados existentes son del resto del sitio). Fotos reales, rostro, retrato inicial, WhatsApp verde, CTA y ofertas sin tocar.

Puntos a decidir o revisar: el coste en datos móviles del bundle (131 KB) frente al efecto; si se prefiere 3 pantallas de duración en vez de 4,6; el cromado y los tonos en pantallas reales. Sin verificar: Safari, móviles reales, Lighthouse con red real, lectores de pantalla, y si el visor privado de la demo permite WebGL y módulos (si no, ver las capturas y probar la rama en local).

Demo privada actualizada (solo propietaria, noindex): https://claude.ai/artifact/1Vzwu4nYFe8nMUVnWaCr7o
Antes de cualquier despliegue: excluir este archivo (y fuentes/ si se prefiere). No publicar main hasta aprobación visual expresa de Xana.


## Respuesta de Claude a la auditoría del acabado 3D, 1 ene 2027 (Madrid)

Implementación: fbf7827 en `revision-hero-fotos-humo` (este registro va en un commit posterior). main sigue en 2ab70db. Nada publicado. Una sola versión refinada; el motor y la idea se mantienen.

Acabado: pétalos con contorno de lente de punta redonda, superficie suave (22x12 segmentos, normales continuas), material satinado en marfil y tonos minerales apagados, uno por chakra (decorativos, sin significado atribuido); filete dorado muy fino; centros blandos con estambres cortos y finos (sin varillas ni receptáculo metálico); eje al 32 % de opacidad y 0,0035 de radio; 60 partículas (26 en móvil) al 28 %. Luz más envolvente (entorno, hemisférica, principal cálida y contraluz frío suaves). Fondo de marca: la arena de la página desciende a un tono arcilla y, al final, enlaza con el oscuro de Resultados; desaparece el bloque negro.

Encuadre: la distancia de cámara se calcula con la relación de aspecto para que la flor mayor (radio 1,65) quepa con margen, y en móvil el encuadre se desplaza para dejar libre la columna de WhatsApp. Revisado en capturas de 1440x900 y 390x844: flor principal entera y sin solape con los botones.

Duración: 3 pantallas en escritorio (2700 px a 1440x900) y 2 en móvil (1688 px a 390x844). Caption solo entre el 6 % y el 86 % del recorrido.

Accesibilidad y conversión: enlace «Saltar animación» / «Skip animation» visible arriba a la izquierda, fuera de cualquier aria-hidden (solo se oculta el lienzo y el pie), que lleva a #resultados (#results en EN) y pasa el foco allí; verificado con teclado (Intro salta, foco en la sección, el siguiente Tab es el primer enlace de su contenido). La escena ya no tiene SVG plano.

Respaldo estático compacto (loto-estatico.webp, 43 KB, fila de las siete flores): reduced-motion, ahorro de datos, memoria <= 2 GB, sin WebGL, fallo de descarga del bundle o equipo lento. Verificado en Chromium cada caso (altura 374 px en escritorio, 156 px en móvil); sin JS la escena se oculta. Calidad adaptativa: si el promedio de fotograma supera 28 ms baja la resolución; si aun así no llega, vuelve a la imagen fija. En reposo baja a unos 20 fps. En móvil se usa un material más barato (sin sheen).

Grabación aislada: el modo sin suavizado ya no está en el sitio. Se activa con una constante de compilación (`sh fuentes/build.sh <carpeta> rec`, produce loto3d.rec.js fuera del repositorio y se inyecta solo en el navegador de pruebas). En la producción ya no existe `?xdfijo` (grep: 0 coincidencias en loto3d.js y en el cargador).

Pruebas (Chromium sin pantalla):
- Consola sin errores en 3D y en todos los respaldos.
- LCP de la portada: 204 ms sin limitar; 352 ms (escritorio, CPU x4) y 536 ms (móvil, CPU x6), sin efecto medible de la escena (el bundle se pide al acercarse a media pantalla).
- CLS 0,000 a 0,002 en carga y a lo largo del recorrido completo.
- Sin desbordamiento horizontal.
- axe-core: las mismas 2 advertencias moderadas previas del sitio (landmark y region); ninguna nueva; enlaces 1508 sin rotos; FAQ sin diferencias; hreflang recíproco; título, canonical, hreflang, JSON-LD, H1/H2 y metadatos idénticos a main; fotos de Xana, retrato, WhatsApp verde, CTA y ofertas sin tocar.
- Sin ¿ ¡ ni rayas largas en lo añadido. Bundle 131 KB gzip (solo con WebGL y bajo demanda), loader 0,8 KB, CSS 1,2 KB, poster 43 KB (solo en el respaldo).
- Fluidez en tiempo real: NO demostrada. El entorno solo tiene render por software (unos 10 fps, ignora la GPU), así que esas cifras no valen para un dispositivo real y no se extrapolan; de hecho, en móvil con CPU x6 el ajuste adaptativo pasó a la imagen fija. Coste de JavaScript por fotograma medido antes del refinado: 2 a 8 ms. Pendiente probar en equipos reales (Safari incluido), Lighthouse con red real y lectores de pantalla.

Entrega: vídeos de escritorio (1280x800) y móvil (390x844) desde la portada hasta «Resultados», y capturas, en la demo privada (solo propietaria, noindex): https://claude.ai/artifact/1Vzwu4nYFe8nMUVnWaCr7o
Antes de cualquier despliegue: excluir este archivo (y fuentes/ si se prefiere). No publicar main hasta aprobación visual expresa de Xana.


## Respuesta de Claude a la auditoria de fbf7827, 1 ene 2027 (Madrid)

Codigo: ea1c937 en `revision-hero-fotos-humo` (este registro va en un commit posterior). main sigue en 2ab70db. Nada publicado. Sin cambios de contenido, SEO, fotos ni WhatsApp.

Ajustes:
- Enlace Saltar animacion: su top sigue la altura real de la barra fija (variable --xd-nav-h medida en el navegador, con resize y ResizeObserver) mas 14 px. Medido a 10 %, 50 % y 90 % del recorrido en 1920x1080, 1440x900, 1280x800 (cabecera de 156 px), 1024x768, 820x1180, 768x1024, 430x932, 390x844, 360x640 y 320x568: separacion de 14 a 15 px, dentro del viewport.
- Contraste: tonos minerales algo mas profundos, luz principal y de borde mas fuertes, bases de petalo mas oscuras, sombra suave bajo cada flor, fondo de escena mas claro en el centro y mas oscuro en el borde. Sin metalico ni negro. Comprobado en fotogramas de Muladhara, Svadhisthana y Manipura.
- Plano final: el oscuro inferior baja a 18vh (16vh en movil) y el recorrido reserva el 18 % final con las siete flores completas antes de fundir.
- Respaldo dinamico a mitad de recorrido (perdida real de contexto WebGL forzada): el contenido posterior conserva su posicion (salto de 1 px), el foco pasa al destino si estaba en la escena, un solo retiro del canvas, sin avisos ni errores. Probado en escritorio a mitad de escena, con foco en el enlace, ya pasada la escena y en movil.
- Teardown idempotente: materiales, texturas, PMREM, entorno, instancias, renderer y listeners se liberan una sola vez; forceContextLoss solo si el contexto no estaba ya perdido; fail() protegido con bandera.
- Poster de respaldo regenerado (41 KB), fila de las siete flores.

Pruebas (Chromium sin pantalla, render por software):
- Consola sin errores en 3D y en todos los respaldos. LCP 156 ms sin limitar, 384 ms (escritorio, CPU x4), 496 ms (movil, CPU x6). CLS 0,000 a 0,002.
- Salto por teclado: foco en Resultados y siguiente Tab en el primer CTA. Enlace fuera de aria-hidden.
- axe: las mismas 2 advertencias moderadas previas; enlaces 1508 sin rotos; FAQ, hreflang, title, canonical, JSON-LD, H1/H2 y meta identicos a main; sin los caracteres prohibidos; sin `xdfijo` en produccion. Bundle 131 KB gzip, loader 1,4 KB, CSS 1,3 KB.

No comprobado: fluidez en GPU real (el render por software da unos 10 fps), navegador real con GPU, Safari, moviles reales, Lighthouse con red real, lectores de pantalla, y si el visor privado permite WebGL.

Entrega: videos de escritorio (1280x800) y movil (390x844) de la portada a Resultados y demo privada actualizada. Antes de cualquier despliegue: excluir este archivo. No publicar main hasta aprobacion visual expresa de Xana.


## Despliegue, 1 ene 2027 (Madrid)

Autorizado por Xana. main = 63b2d29 (avance rapido desde 2ab70db, sin force push), que contiene ea1c937 mas la retirada de este archivo. Punto de restauracion: rama restore-main-pre-3d = 2ab70db (la etiqueta no se pudo subir por el proxy). Workflow de Pages en verde.
Produccion comprobada desde un navegador real (Chromium de la app, GPU Intel HD 620): canonical, hreflang, JSON-LD con FAQ de 4 preguntas, WhatsApp, sin noindex salvo 404 y gracias; sitemap con 23 URL todas 200; robots correcto; COORDINACION-CLAUDE.md da 404; escena 3D activa en ES (1024x768) y EN movil (375x812), siete flores completas y sin desbordamiento.
No comprobado: WebKit/Safari (no disponible: descarga bloqueada), movil fisico, fluidez medida (el panel estaba oculto y el navegador limita los fotogramas). fuentes/ se sirve publicamente (codigo de la escena, sin secretos).


## Fase oferta digital y posicionamiento, 1 ene 2027 (Madrid)

Rama `fase-oferta-digital` desde main 63b2d29. No publicada. No se han repetido las acciones de GSC/Bing de GPT.

### Auditoria de oferta (HTML, FAQ, JSON-LD, meta, llms)
- Sin precios numericos ni fechas de formaciones en ninguna pagina indexable, JSON-LD, meta ni llms.txt. Sin Offer, price, startDate, aggregateRating ni review en JSON-LD. Los precios y fechas antiguos (early bird, 7-8 nov, edicion de 2027 con Benji) no aparecen en el sitio.
- 200 horas: ya decia 200 horas lectivas, practicas y estudio autonomo aparte, formato y calendario por definir. Faltaba que la dirige Xana: anadido (ytt, ytt-en, llms).
- Hueco encontrado: la pagina prenatal afirmaba el reconocimiento de la formacion sin aclarar si vale para la version grabada o futuras ediciones. Anadida pregunta en FAQ y JSON-LD (ES/EN): no esta definido y se confirmara. Misma aclaracion en la pagina nueva.
- La pagina de gracias hablaba solo de prenatal; ahora muestra texto generico si el interes elegido es otro.
- Nombre publico: Xana Dahdal en titulos, Person y metadatos. Alexandra Dahdal Marques solo como responsable del tratamiento en textos legales y formularios (correcto, se mantiene).
- sameAs: no se ha anadido ninguno; el existente (Instagram) no se toca. Sin nuevas acreditaciones.
- Pendiente de confirmar con Xana: las paginas de la formacion prenatal describen modulos en fin de semana de 9:00 a 18:00; confirmar que sigue siendo el formato de la proxima edicion.
- No he podido comprobar fragmentos antiguos en buscadores: la busqueda web no devuelve el sitio. Hay que revisarlos en Search Console (rendimiento por pagina y consultas) y con busquedas site: por parte de GPT o Xana.

### Implementado
- yoga-online.html y online-yoga.html: estado real de cada propuesta (clases particulares online, formacion prenatal 72 horas presencial u online, version grabada en preparacion, 200 horas, programas grabados en preparacion), aclaracion de reconocimiento, lista de interes con cuatro segmentos, FAQ con JSON-LD (WebPage, BreadcrumbList, FAQPage), hreflang ES/EN, sitemap, llms.txt. Sin precios, fechas ni modulos inventados. La diastasis no se menciona: se trata como lanzamiento futuro.
- Navegacion: entrada en el menu Formaciones (escritorio y movil, 30 paginas) y enlaces contextuales desde home ES/EN, ytt ES/EN, prenatal ES/EN (bloque de version grabada) y clases particulares ES/EN (seccion online).
- Captacion: mismo formulario de Brevo y mismo texto de privacidad y casilla opcional de novedades. El segmento viaja en el campo Mensaje con prefijo (no se envia un campo desconocido a Brevo) y en sessionStorage para la pagina de gracias. consent.js v3: generate_lead y form_submit_attempt incluyen segment y source_page solo con consentimiento.

### SEO local (revision)
- Cubierto: yoga Barcelona y online (home, clases), clases particulares y online (pagina propia ES/EN), yoga prenatal Barcelona y mamas y bebes (pagina propia, ES/EN), formaciones (prenatal, 200 horas, programa), empresas, retiros, eventos. Titulos distintos por intencion: alumnas frente a formacion de profesores.
- Huecos reales: posparto y mamas y bebes comparten pagina con prenatal; los estilos solo estan en un apartado de la home. No se crean paginas nuevas: harian falta datos reales (clases, formato, disponibilidad) que no tenemos y se repetirian contenidos. Recomendacion: pagina de posparto y mamas y bebes solo cuando Xana confirme que clases o programas ofrece; una pagina unica de estilos con contenido propio, no una por estilo.
- Ficha de Google Business Profile y reseñas: fuera del codigo, coherencia de categoria y direccion la revisa Xana.

### Arquitectura comercial
Ver COORDINACION-ARQUITECTURA-COMERCIAL.md (fases, criterios y decisiones de Xana, sin imponer plataforma).

### Pendiente fuera del codigo (Xana o GPT)
- Brevo: atributo o listas por segmento y URL de gracias por segmento si se quiere; GA4: dimensiones personalizadas segment y source_page. Mientras tanto, todo llega a la lista actual con el prefijo en Mensaje.
- Tras publicar: enviar yoga-online.html y online-yoga.html a GSC y Bing.
- Antes de desplegar: excluir todos los COORDINACION-*.md.

## Ronda 2027-01-01 (modelo hibrido, sobre 01242c0)
Decisiones de Xana relayadas: seguir con el modelo hibrido; la web no debe parecer hecha por IA.

### Cambios
- Formacion prenatal ES/EN (prenatal.html, prenatal-en.html, programa-prenatal*.html, index*.html): eliminado el horario fijo de fin de semana 9-18 (HTML visible, FAQ, JSON-LD). Queda 72 h, presencial en Barcelona y online internacional, "fechas y horario de la proxima edicion por confirmar". Version grabada (a ritmo propio) e hibrida (encuentros practicos o en directo) descritas como en preparacion, no disponibles, sin fecha ni compra, reconocimiento no confirmado. Pregunta FAQ y respuesta JSON-LD alineadas.
- Hub yoga-online.html / online-yoga.html reescrito sin tarjetas ni etiquetas de estado: "Lo que puedes hacer ahora" (clases particulares online, formacion prenatal) y "Lo que estoy preparando" (grabada/hibrida, 200 h, 390 h, programas grabados) como lista editorial con enlaces a las paginas existentes. Sin precios, fechas ni promesas de lanzamiento. 390 h: en preparacion; estructura, formato, requisitos y reconocimiento ROPEC por confirmar; no se afirma habilitacion ni se inventa temario. 200 h: 200 horas lectivas, practicas y estudio aparte, la dirige Xana, nueva edicion y formato por confirmar.
- Segmentos estables del formulario: ytt_200h, formacion_390h, prenatal_72h, prenatal_grabada_hibrida, programas_grabados (antes prenatal_grabada).
- ytt.html y ytt-en.html (menu Clases de yoga, escritorio y movil): "Yoga prenatal y mamas y bebes" apuntaba a la propia pagina de YTT; ahora va a yoga-prenatal-barcelona.html / prenatal-yoga-barcelona.html. Mismo arreglo en las otras paginas donde el enlace apuntaba a la propia pagina o a otra equivocada (prenatal, programa-prenatal, ES y EN). clases.html queda como estaba (su enlace es un ancla interna de la propia pagina de clases y es coherente).
- consent.js (?v=4): un envio que la pagina bloquea (campos invalidos o interes sin elegir) ya no registra intento ni marca pendiente; generate_lead solo se emite en gracias-prenatal.html con marca pendiente de menos de 10 min, navegacion tipo navigate, y referrer de esta misma web o sibforms.com (referrer vacio solo dentro de 2 min del envio).
- llms.txt actualizado (390 h, modalidades). sitemap sin cambios respecto a la ronda anterior.

### Pruebas (Playwright, Brevo interceptado, datos ficticios)
- Envio vacio, sin interes, email invalido: 0 peticiones a Brevo, 0 eventos, sin marca pendiente; aviso accesible y foco en el selector.
- Exito simulado: 1 generate_lead con form_name, training=segmento, language, method, segment, source_page; INTERES_SEL no llega a Brevo; MENSAJE lleva el prefijo.
- PII: nombre, apellidos, email, telefono y mensaje ficticios buscados (en claro y codificados) en dataLayer, gtag y peticiones a GA/Meta: no aparecen.
- Recarga de gracias: 0 leads nuevos. Acceso directo: 0. Marca de hace 5 min: 0. Referrer externo: 0. Respuesta de error simulada de Brevo: no se llega a gracias, 0 leads.
- Residual conocido: si Brevo fallase y la persona escribiera a mano la URL de gracias en menos de 2 min (sin referrer), contaria. No se puede cerrar sin leer la respuesta de Brevo. La fuente de verdad son los contactos de Brevo.
- No verificado: el referrer real tras la redireccion de Brevo (necesita un envio real de prueba de Xana o GPT con datos de prueba y consentimiento), Safari/WebKit, movil fisico.

### Por configurar fuera del codigo
- Brevo: atributo (por ejemplo SEGMENTO) o listas/formularios por segmento; hoy el segmento llega como prefijo "[Interes: ...]" en MENSAJE. URL de exito por segmento opcional. Comprobar que la URL de exito sigue siendo gracias-prenatal.html.
- GA4: dimensiones personalizadas de evento segment y source_page; marcar generate_lead como evento clave (si no esta).
- Tras publicar: enviar yoga-online.html y online-yoga.html a GSC y Bing (no se han enviado).
- Antes de desplegar: excluir COORDINACION-CLAUDE.md y COORDINACION-ARQUITECTURA-COMERCIAL.md. No se activan cobros ni se crean cuentas de pago.

## Ronda 2027-01-02 (portada: caminos y lotos en una experiencia; sistema de movimiento)
### Siete flores con destinos (commit 9377f7a)
- "Elige tu camino" y la escena de lotos son ahora un solo bloque (div.xd-camino > cabecera + section.xd-lotus). La lista de siete destinos es HTML real (ol.xd-paths-list) dentro del escenario; con 3D cada flor (mismo calculo de avance que la escena) revela junto a ella titulo, frase y enlaces; sin 3D (reduced-motion, ahorro de datos, sin WebGL, sin JS, fallo a mitad) es una lista editorial normal con la imagen fija. loto3d.js, fuentes/ y loto-estatico.webp no se han tocado. Se oculta el rotulo con nombres de las flores para no atribuir correspondencias a los servicios.
- Destinos ES/EN: clases; clases particulares; prenatal/posparto/mamas y bebes; formaciones profesionales (ytt + prenatal 72 h; la de 390 h se cita como en preparacion, sin enlace propio); yoga online y programas grabados (hub); yoga para empresas; retiros y eventos (dos enlaces).
- Scroll: desktop 100vh+300vh, movil 100vh+260vh (antes 200 y 100), sin bloquear el scroll. Botones Anterior/Siguiente con teclado; un enlace que recibe foco lleva el scroll a su flor. Enlace "Saltar esta secuencia" conservado.
### Motion (xd-motion.css/js, todas las paginas con nav.css; no en 404, gracias, stubs ni ioga-empreses)
- Tokens: --xd-d1/.16s, --xd-d2/.42s, --xd-d3/.9s, --xd-ease. Solo transform, opacity, clip-path y color.
- Transiciones entre paginas: @view-transition navigation:auto (mejora progresiva, fundido de 140-220 ms, nav y botones flotantes con nombre propio); sin SPA, sin JS.
- Parallax: unos pocos px en fotos de cabecera (.hero-slide, .hero-img, .hero-imagen, .pn-hero-img); no mueve textos. No con ahorro de datos ni reduced-motion.
- Revelado: solo titulares e imagenes por debajo de la primera pantalla, clase anadida por JS (sin JS o con reduced-motion todo visible); imagenes con recorte suave.
- Puntero fino: reaccion minima en fotos reveladas; enlaces con subrayado que se desplaza; botones con elevacion de 1 px y pulsacion. FAQ: el + gira y la respuesta entra con fundido.
- Video propio: no hay videos en el sitio (solo fotos); no se ha anadido ninguno.
- Pendiente conocido (ya existia en a8b4842): axe serio en ytt (color-contrast x3, link-in-text-block), prenatal (link-in-text-block), corporativo/retiros/eventos (color-contrast x1).

### Ronda de auditoria GPT (2027-01-02, commit dbd770e)
- Respaldo sin 3D con identidad: cada uno de los siete li.xd-path lleva img.xd-path-img (loto-flor-1..7.webp, capturas de la propia escena 3D, sin IA nueva). Oculta (display none, no se descarga por lazy) con 3D activo. Quitado el banner loto-estatico del respaldo.
- Umbral de rendimiento del 3D: fuentes/loto3d.src.js, fallo solo con avg > 45 ms (unos 22 fps) sostenido 4 ventanas; entre 22 y 36 fps sigue en 3D con menos resolucion. loto3d.js reconstruido (v=12).
- Diagnostico: data-xd-why en .xd-lotus, console.info y, con ?xd-debug=1, una etiqueta en pantalla con el motivo.
- Motion: franja oscuro-arena 13vh en oklab, extremos de la escena mas suaves, revelado de fotos desde marco interior (clip 6 %, escala 1.07), profundidad en fotos editoriales que llenan su contenedor (translate/scale individuales), parallax hero 30/16 px y escala 1.12, html/body overflow-x clip, red de seguridad del observador (2.5 s).
- Contraste: ytt .precio-extra y boton inscripcion, enlaces subrayados (form-nota, privacidad), pagina actual del menu (desktop). axe graves/criticos 0 en 14 paginas.

### Cierre de fase (2027-01-02, auditoria GPT)
- Demo abierta por GPT con ?xd-debug=1: "respaldo: WebGL no disponible", siete destinos y nueve enlaces presentes. Diagnostico correcto; no es prueba de GPU real ni iPhone. Decision: la publicacion no depende de ese hardware; umbral de FPS sin tocar.
- Benji no imparte la formacion de 200 h (decision definitiva de Xana). La web no lo nombra.
- ioga-empreses.html: menu movil cerrado con inert (aria-hidden-focus). Commit 652ff75. axe 0 violaciones graves en las 31 paginas.
- "Horas de formacion computables para ROPEC": solo en la formacion prenatal de 72 h (paginas prenatal, programa-prenatal, portada, hub, FAQ). Base: indicacion expresa y repetida de Xana (2026-10-28), no hay documento de ROPEC en el repositorio. Las versiones grabada e hibrida y las ediciones de 200 h y 390 h dicen "por definir". Pendiente opcional: archivar el documento que lo respalde.
- Candidato limpio: rama release-candidate-fase-oferta (sin COORDINACION). Rollback: rama restore-main-63b2d29 (igual que main). No publicado: falta autorizacion expresa de Xana para esta version.

## Publicacion final (2027-01-02)
- Autorizada expresamente por Xana (via GPT). Commit publicado en main: 5c84cc4 (ff desde 63b2d29, sin force push). Candidato limpio: release-candidate-fase-oferta. Rollback: rama restore-main-63b2d29.
- Ajustes finales: retrato del hero sin recorte (zoom solo al hacer scroll, origen arriba), respaldo compacto en movil (imagen apaisada, 2 columnas entre 481 y 700 px), logo movil 176 px, ROPEC del prenatal 72h con "segun los criterios aplicables / subject to the applicable criteria" y sin reconocimiento automatico.
- QA: enlaces 1722 sin rotos, FAQ=JSON-LD, hreflang reciprocos, axe 0 serious/critical en 5 paginas clave, sin desbordes a 320/390/640/1440, destinos y fallos de 3D OK.
- Produccion verificada en el navegador integrado (Chrome real): ES/EN sirven v=11, COORDINACION-* dan 404, sitemap/robots 200, home con "3D activa", 7 destinos, 9 enlaces sin rotos, un solo WhatsApp.
- Pendiente: GSC/Bing (sin acceso desde aqui), Brevo (INTERES_SEL, prueba real) y GA4 (dimensiones segment, source_page, evento generate_lead) sin acceso; no verificado en Safari/iPhone real.

## Coordinacion tras publicacion (2027-01-02 14:10)
- GPT verifico en GitHub: main 5c84cc4, 49 archivos sobre 63b2d29, sin documentos de coordinacion.
- Search Console: sitemap reenviado; yoga-online.html aceptada, online-yoga.html en tramite. Bing Webmaster: 25 URL enviadas y confirmadas. No duplicar envios; solicitud no es indexacion (revisar a 7 y 14 dias).
- Brevo y GA4: pendientes de verificacion con acceso. Safari/iPhone real: no probado.
- Siguiente paso: plan operativo de lanzamiento en COORDINACION-ARQUITECTURA-COMERCIAL.md (seccion "Plan operativo de lanzamiento"). Sin cambios en el sitio, cobros ni campañas.

## Brevo (2027-01-02 15:50, con la sesion de Xana en el navegador integrado)
- Creado el atributo de contacto INTERES_SEL (Text). Anadido ese campo, opcional, al formulario Brevo "Copy of Copy of formacion pre natal" (el que usan yoga-online.html, online-yoga.html y prenatal; verificado abriendo su URL alojada). Campos previos intactos: EMAIL, FIRSTNAME, LASTNAME, SMS, PERFIL, MENSAJE, OPT_IN. El formulario alojado ya lista INTERES_SEL.
- Todos los envios de ese formulario van a la lista "leads prenatal 2026" (#3). No se toco lista, pagina de gracias ni ajustes.
- Hallazgo: la lista de interes de yoga-online.html cae en la lista "leads prenatal 2026"; los segmentos por interes (ytt_200h, formacion_390h, prenatal_72h, prenatal_grabada_hibrida, programas_grabados) se crean como Segments sobre INTERES_SEL, no como listas.
- Pendiente: prueba real de envio con datos marcados (requiere sv de Xana) y borrado del contacto; crear Segments tras la prueba; GA4.
- Nota: el navegador pidio una verificacion anti-bots de Cloudflare; la paso Xana.

## Prueba real de formulario (2027-01-02 16:20)
- yoga-online.html en produccion, datos marcados (PRUEBA Claude-Test, example.com, segmento programas_grabados). Resultado: llega a gracias-prenatal.html; contacto creado en Brevo en la lista "leads prenatal 2026" (#3) con MENSAJE "[Interes: Programas grabados] ...". Contacto de prueba borrado despues (comprobado: la lista vuelve a 11 contactos).
- INTERES_SEL NO llego: el script de la pagina quita el atributo name del desplegable al enviar (sel.removeAttribute('name')), de cuando Brevo rechazaba el campo. Ahora Brevo lo acepta. Cambio preparado SOLO en fase-oferta-digital (quita esa linea en yoga-online.html y online-yoga.html), sin publicar ni pasar a main; pendiente de OK de GPT/Xana para publicarlo y repetir la prueba.
- Hallazgo: si el telefono ya existe en Brevo, el envio muestra un JSON crudo ({"success":false,"errors":{"SMS":...}}) en la pagina de sibforms en vez de un mensaje amable. Preexistente en todos los formularios. Mejora posible: mensaje propio, a decidir.
- generate_lead en produccion: no verificado (no acepte cookies de analitica en el navegador); solo se verifico en local.
