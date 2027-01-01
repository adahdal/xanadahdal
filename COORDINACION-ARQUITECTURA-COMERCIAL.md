# Propuesta de arquitectura comercial y tecnologica (borrador para revision)

Estado: propuesta. No se ha contratado, creado ni activado nada. No impone plataforma. Las duraciones y cifras que aparezcan son sugerencias de planificacion, no datos del negocio.

## Punto de partida (real)
- Sitio estatico en GitHub Pages (sin servidor, sin area privada, sin pasarela de pago). Formularios de captacion con Brevo (lista de contactos, consentimiento opcional de novedades). Medicion con GA4 y Meta Pixel solo con consentimiento; el evento de lead se registra al llegar a la pagina de gracias.
- Oferta: clases particulares online (por consulta), formacion prenatal de 72 horas (presencial Barcelona y online), formacion de 200 horas (nueva edicion y formato por confirmar), versiones y programas grabados en preparacion. Sin precios ni fechas publicados.
- El PayPal del negocio ya existe para cobros actuales; no se toca.

## Principio
Validar interes antes de construir. El sitio capta y mide; la venta y el acceso al contenido van en una plataforma aparte, enlazada desde el sitio. Un sitio estatico no puede alojar cuentas de alumnas, pagos ni videos protegidos por si solo.

## Fases
### Fase 0: captacion segmentada (implementada en la rama, pendiente de revision)
- Paginas yoga-online.html y online-yoga.html con estado real de cada propuesta y lista de interes con cuatro segmentos: 200 horas, prenatal 72 horas, version grabada prenatal, programas grabados.
- Medicion: generate_lead con parametros segment y source_page (solo con consentimiento).
- Acciones fuera del codigo (las hacen Xana o GPT en sus cuentas): en Brevo crear el atributo o las listas por segmento y, si se quiere, un formulario por segmento con su URL de gracias; en GA4 registrar segment y source_page como dimensiones personalizadas. Hasta entonces el segmento viaja dentro del campo Mensaje, con el prefijo "Interes:", y se puede filtrar desde Brevo.
- Criterio de salida sugerido: suficientes solicitudes por segmento para decidir cual preparar primero. El umbral lo decide Xana.

### Fase 1: programa grabado piloto
- Elegir un solo programa (el mas pedido en la lista). Cerrar contenido, numero de sesiones, niveles y politica de acceso antes de elegir herramienta.
- Reconocimiento: confirmar con Yoga Alliance International y con ROPEC si una version grabada o independiente tiene reconocimiento y en que terminos. Hasta entonces no se comunica como formacion reconocida.
- Preventa o lista de espera con fecha solo cuando Xana la decida; nunca antes de tener contenido grabado y terminos de venta.

### Fase 2: venta y entrega de cursos grabados
Requisitos a resolver, en este orden: contenido y alojamiento de video, cobro, acceso de la alumna, facturacion e impuestos, soporte.
Categorias de solucion (sin recomendar marca):
1. Plataforma de cursos todo en uno: cobro, area de alumnas y video incluidos. Menos mantenimiento, mas dependencia y comision o cuota.
2. Video alojado aparte y enlace de acceso tras el pago con pasarela propia: mas control y mas trabajo manual o de integracion.
3. Comunidad o membresia alojada: encaja mejor en la fase 4.
Criterios de decision: mantenimiento por una sola persona, propiedad de la lista de contactos (export a Brevo), coste total, compra unica con acceso permanente frente a recurrente, idioma ES/EN, movil, descargas, IVA de ventas a consumidores de la UE, terminos de venta de contenido digital y derecho de desistimiento, politica de reembolso, RGPD y contratos de encargado de tratamiento, y soporte a alumnas. Revisar los terminos legales y fiscales con su gestoria o asesoria; esto no es asesoramiento legal.
Integracion con el sitio: enlaces desde yoga-online.html a la pagina de compra; el sitio no procesa pagos ni guarda datos de pago. El consentimiento y la politica de privacidad se actualizan para el nuevo encargado de tratamiento antes de activarlo.

### Fase 3: directos
- Sesiones en directo por videollamada con cupo de plazas, inscripcion y lista de espera, y grabacion posterior para quien compro. Se puede apoyar en la misma plataforma de la fase 2 o en calendario y videollamada separados.
- Decision previa: si los directos son parte de un programa cerrado o sesiones sueltas.

### Fase 4: membresia (solo si hay demanda recurrente demostrada)
- Contenido nuevo con ritmo sostenible para una persona, cobro recurrente, gestion de bajas y de fallos de pago, y limites claros de lo incluido.
- No empezar sin haber vendido y entregado al menos un programa grabado y medido retencion real.

## Medicion
- Lead por segmento (ya implementado). Clics a pagina de compra, inicio de pago y compra se medirian en la plataforma elegida y se enlazan por UTM, con consentimiento.
- Evitar prometer posicionamiento o rendimiento; revisar resultados en Search Console y en Brevo.

## Decisiones que son de Xana
Que programa grabado va primero, si habra niveles con clases privadas, politica de acceso (permanente o limitado), precios y terminos (no se inventan aqui), idioma del primer programa, y cuando se abre la preventa. Un lanzamiento futuro sobre diastasis y recuperacion posparto queda fuera de lo publico hasta que ella decida, y antes de publicarlo conviene definir avisos de salud, contraindicaciones y derivacion, con criterio profesional.

## Actualizacion 2027-01-01
- Modelo hibrido aprobado por Xana como direccion. Sigue sin elegirse plataforma ni precio; nada de esto esta a la venta.
- Segmentos estables de captacion: ytt_200h, formacion_390h, prenatal_72h, prenatal_grabada_hibrida, programas_grabados. La formacion de 390 h esta en preparacion: estructura, formato, requisitos y reconocimiento ROPEC por confirmar (sin afirmar habilitacion).
- Version grabada (a ritmo propio) e hibrida (encuentros practicos o en directo) de la formacion prenatal: modalidades en preparacion, sin acreditacion confirmada.
