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

## Plan operativo de lanzamiento (2027-01-02, borrador interno, sin publicar)
Alcance: programa grabado de diastasis/recuperacion posparto (8 sesiones), prenatal 72 h grabada/hibrida y listas de interes 200 h / 390 h. Nada de esto esta a la venta. No se fijan precios, fechas, acreditaciones ni contenidos que Xana no haya dado. No se toca el sitio publicado, ni cobros ni campañas.

### 1. Estado real (verificado)
- Publicado: main 5c84cc4. Paginas yoga-online.html / online-yoga.html con lista de interes y 5 segmentos: ytt_200h, formacion_390h, prenatal_72h, prenatal_grabada_hibrida, programas_grabados.
- Indexacion: Google aceptó la solicitud de yoga-online.html; online-yoga.html en tramite (segun GPT). Bing: 25 URL enviadas y confirmadas. Solicitud no es indexacion: revisar en 7 y 14 dias en Search Console (cobertura, consultas) y no reenviar.
- Brevo y GA4: sin verificar. Hasta entonces el segmento viaja como `[Interest: ...]` dentro de MENSAJE y generate_lead lleva segment/source_page solo en gracias-prenatal.html con consentimiento.
- Datos dados por Xana sobre el programa posparto (memoria, nov 2026): 8 sesiones grabadas, en orden, compra unica con acceso permanente, metodo que parte de hipopresivos, tres niveles (solo sesiones / sesiones + 1 clase privada / sesiones + 4 clases privadas). Nombre comercial, contenido por sesion, duracion y requisitos: NO definidos.
- Hueco: la lista de interes no tiene segmento propio para diastasis (cae en programas_grabados) y el sitio no anuncia el programa, a proposito.

### 2. Orden de lanzamiento propuesto
Orden: (A) diastasis grabada, (B) prenatal grabada/hibrida, (C) listas 200 h / 390 h en paralelo y sin construir nada.
Motivo: A es el unico con contenido ya concebido por Xana, formato cerrado (8 sesiones, compra unica) y sin depender de un reconocimiento externo; B depende de confirmar reconocimiento con YAI y ROPEC; 200 h / 390 h solo necesitan captar interes y confirmar formato. Es una propuesta de orden, la decision es de Xana.

### 3. Puertas (no se avanza sin cumplirlas)
Puerta 0 (captacion honesta): segmento propio `diastasis_grabada` solo cuando Xana decida hacer visible el programa. Hasta entonces, programas_grabados.
Puerta 1 (contenido): guion de las 8 sesiones aprobado por Xana, con avisos de salud, contraindicaciones y cuando derivar a un profesional sanitario (criterio profesional suyo, idealmente contrastado con una fisioterapeuta de suelo pelvico; no lo inventa Claude). Sin esto no se publica la pagina del programa.
Puerta 2 (reconocimiento): el programa de diastasis no se presenta como formacion acreditada. Para prenatal grabada/hibrida: consultar por escrito a YAI y ROPEC y guardar la respuesta antes de escribir "reconocida" o "computable". Mientras, texto actual: "en preparacion, reconocimiento por confirmar".
Puerta 3 (venta): plataforma elegida segun los criterios de la Fase 2 de este documento, terminos de venta de contenido digital (desistimiento, reembolso, IVA UE), encargado de tratamiento en la politica de privacidad, revision con su gestoria. Sin esto no hay enlace de compra.
Puerta 4 (medicion): Brevo (atributo o listas por segmento) y GA4 (dimensiones segment y source_page, evento clave generate_lead) verificados con acceso. Sin esto, las cifras de interes se leen a mano desde Brevo.

### 4. Secuencia y responsables
Semana 1 (sin publicar)
- Claude: borrador de pagina del programa de diastasis (ES/EN) con estructura editorial del sitio, fotos propias, FAQ y JSON-LD alineados, con huecos marcados para lo que Xana no ha dicho; borrador de formulario con segmento nuevo; guion de preguntas para Xana (una sola ronda, respuestas cortas). Queda en rama de revision, no en main.
- Xana: nombre del programa, idioma del primero, que hay en cada sesion (aunque sea en una linea), duracion aproximada por sesion solo si ya la tiene, fotos/video propios que quiera usar.
- GPT/Xana: acceso a Brevo y GA4 para cerrar la puerta 4 (crear atributo INTERES_SEL y dimensiones; una prueba real con datos marcados y borrado posterior del contacto).
Semana 2
- Xana: avisos de salud y derivacion (puerta 1). Consulta escrita a YAI y ROPEC sobre prenatal grabada/hibrida (puerta 2); Claude redacta el correo para que lo envie ella.
- Claude: revision SEO de las paginas nuevas (titulo, descripcion, canonical, hreflang, FAQ, sitemap, llms.txt), QA, y plan de contenido organico (ver 5).
Semana 3 en adelante (solo con puertas 1 a 4)
- Decidir plataforma (Fase 2), terminos, politica de privacidad; preventa o lista de espera con fecha unicamente cuando Xana la fije.
- Publicacion de la pagina del programa y apertura del segmento en la lista de interes, con nueva solicitud de indexacion de esa URL solo.

### 5. Captacion organica (sin campañas ni pago)
- Instagram y comunidad: contenido propio de Xana sobre recuperacion posparto y suelo pelvico, que lleva a yoga-online.html (lista de interes). No se anuncia el programa hasta la puerta 1.
- SEO: una pagina por programa, consultas por intencion (recuperacion posparto, diastasis, yoga prenatal online) verificadas en Search Console antes de elegir titulos; no prometer posicionamiento.
- Listas 200 h / 390 h: mantener los dos segmentos, confirmar con Xana formato y edicion para poder responder a quien se apunta; 390 h sin afirmar habilitacion ni reconocimiento ROPEC.
- Medicion de decision: solicitudes por segmento en Brevo en 4 semanas desde la indexacion; el umbral lo pone Xana. Sin umbral definido no se interpreta la cifra.

### 6. Riesgos
- Salud: presentar un programa de diastasis sin avisos ni derivacion es el mayor riesgo; por eso puerta 1.
- Reconocimiento: mezclar el 72 h presencial (ya con reconocimiento indicado por Xana) con versiones grabadas/hibridas (sin confirmar).
- Medicion: sin Brevo/GA4 verificados, una prueba de interes puede perderse o no atribuirse.
- Legal/fiscal: venta de contenido digital a consumidores de la UE; revisar con su gestoria.

### 7. Decisiones imprescindibles de Xana (una sola ronda)
1. Confirmar que el primero es el programa de diastasis/posparto y su idioma.
2. Nombre del programa y contenido por sesion (lo que ya tenga).
3. Si quiere hacerlo visible ya como lista de interes propia (segmento nuevo) o esperar a tener el guion.
4. Autorizar el envio de la consulta a YAI y ROPEC (texto preparado por Claude).
Todo lo demas lo preparo yo sin pedirle mas mensajes.

### 8. Verificacion en iPhone/Safari
Sin acceso a iPhone ni Safari reales desde esta sesion. Verificado solo en Chromium (motor de Chrome) con 3D activa en produccion desde el navegador integrado y con el respaldo simulado. El recorrido de las siete flores en Safari/iOS queda SIN comprobar; hace falta que alguien lo pruebe en un iPhone (abrir la home con ?xd-debug=1, comprobar que se lee "3D activa" o la razon del respaldo, y que los nueve enlaces funcionan).
