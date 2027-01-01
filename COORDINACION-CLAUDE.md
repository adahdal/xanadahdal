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
