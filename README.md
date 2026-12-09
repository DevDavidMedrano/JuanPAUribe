# JuanPa Uribe · Agente de Seguros (Billions Capital)

Landing page estática: **HTML + CSS + JavaScript puro**, sin frameworks, sin build y sin dependencias.
Se abre con doble clic en `index.html` o se sube tal cual a cualquier hosting estático
(GitHub Pages, Netlify, Hostinger, cPanel…).

Diseño de referencia: carpeta `Inf/`.

## Estructura (arquitectura limpia)

```
index.html                     Marcado + sprite de íconos SVG
assets/
  css/
    base/        tokens.css (colores, fuentes, radios) · base.css (reset, utilidades)
    components/  buttons · navbar · service-card · booking-form · quote-modal · chat-widget
    sections/    hero · main (servicios, cifras, pie)
  js/
    config/          site.config.js        Datos del negocio (teléfono, WhatsApp, nombres)
                     chatbot.knowledge.js  Preguntas y respuestas del asistente
    domain/          validators.js         Reglas compartidas (correo, teléfono, fecha)
                     appointment.js        Cita de la tarjeta "Agenda tu asesoría"
                     quoteRequest.js       Solicitud de cotización (ventana de 3 pasos)
                     chatbot.js            Motor del asistente guiado
    application/     scheduleAppointment.js Caso de uso "Agendar asesoría"
                     requestQuote.js       Caso de uso "Solicitar cotización"
    infrastructure/  whatsappNotifier.js   Adaptador: envía la cita por wa.me
    ui/              navbar · bookingForm · quoteModal · chatWidget  Solo DOM
    main.js          Punto de composición: conecta las capas
  img/              Imágenes
tests/               Pruebas mínimas: agenda, cotización y asistente
```

Regla de dependencias: `ui → application → domain`; la infraestructura se **inyecta** en `main.js`.
El dominio no toca DOM ni red.

## Cambios frecuentes

| Quiero cambiar…            | Archivo |
|----------------------------|---------|
| Teléfono / WhatsApp        | `assets/js/config/site.config.js` (y el respaldo `href` en `index.html`) |
| Colores o tipografía       | `assets/css/base/tokens.css` |
| Servicios u horarios        | `index.html` (tarjetas y `<select>` del formulario) |
| Enviar citas a correo/API/CRM | Nuevo adaptador en `assets/js/infrastructure/` con `send(text)` y cambiarlo en `main.js` |

## Pruebas

Requiere Node 18+ (sin instalar nada):

```
node --test
```

## Imágenes

- `asesor.webp`: foto de JuanPa (original en `Inf/4.webp`).
- `edificio.jpg`: panel de la ventana de cotización, de Unsplash (`photo-1486406146926-c627a92ad1ab`).
- `servicio-*.webp` (800×400, Unsplash): auto `1617469767053-d3b523a0b982`, vida `1609220136736-443140cffec6`,
  hogar `1570129477492-45c003edd2be`, gastos médicos `1584982751601-97dcc096659c`. El encuadre de cada una se
  ajusta con `style="--focus: x y"` en su `<img>`.
- `fondo-oficina.jpg`: fondo del hero, de Unsplash (foto `photo-1604328698692-f76ea9498e76`).
  La licencia de Unsplash permite uso comercial gratis y sin atribución obligatoria.
  El desenfoque y el tono claro se aplican con CSS en `sections/hero.css`.

## Pendientes

- Para que el escudo quede *detrás* del asesor como en el diseño, hace falta su foto **sin fondo**
  (PNG/WebP transparente).
- El logo es una recreación SVG (`assets/img/logo.svg`); si tienes el original, sustitúyelo.
