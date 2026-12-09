# MEMORY.md — JuanPa Uribe · Agente de Seguros

Estado y decisiones del proyecto. Léelo junto con `AGENTS.md` antes de tocar nada.

## Origen (carpeta `Inf/`)

- `WhatsApp Image 2026-12-08 at 5.11.41 PM.jpeg` — **diseño principal** (1280×720): menú claro, portada, servicios,
  tarjeta "Agenda tu asesoría" y franja de cifras.
- `2.jpeg` = `3.jpeg` (archivos idénticos) — menú oscuro con submenú y panel móvil. Ya **no** se usa el menú oscuro
  (el usuario eligió el claro); de aquí solo se tomó el submenú (Auto, Vida, Retiro) y el panel móvil.
- `3.5.jpeg` — ventana "Solicita tu cotización" (3 pasos) que abre "Agendar asesoría".
- `4.webp` — foto real de JuanPa (fondo de oficina gris). Copiada a `assets/img/asesor.webp`.

## Datos del negocio

- Asesor: JuanPa Uribe, Agente de Seguros, Billions Capital (Financial Services).
- Teléfono / WhatsApp: 55 1353 0478 → `525513530478` (México).
- Horarios de asesoría: **de ejemplo** (9 a.m.–1 p.m. y 4–6 p.m.); confirmar con el usuario.

## Decisiones (2026-12-08)

- Stack: HTML/CSS/JS puro con arquitectura limpia, pruebas mínimas con `node --test`. Pedido del usuario.
- Sin backend: la agenda, la cotización y el chatbot **abren WhatsApp** (`wa.me`) con el mensaje ya escrito.
  Para guardar solicitudes haría falta un backend o un servicio de formularios: nuevo adaptador en `infrastructure/`.
- Menú: versión **clara** del diseño principal. Botón azul marino = llamar (`tel:`), dorado = WhatsApp. En el diseño
  ambos tenían ícono de WhatsApp; se separaron a propósito. Entre 1081 y 1320 px se oculta el del teléfono.
- Ancho casi completo (márgenes ~6.5 %), texto más grande desde 1600 px y todo en una pantalla en escritorio
  (pantalla del usuario: 1920×1080 al 100 %).
- Colores "más vivos" por petición del usuario (tokens actualizados: navy `#06184d`, dorado `#ffc20e`).
- Fondo del hero: `fondo-oficina.jpg` (Unsplash), desenfocado y aclarado con CSS. Escudo de cristal redibujado en SVG.
- Logo: recreación SVG (`assets/img/logo.svg`); no hay logo original.
- Chatbot: **asistente guiado** (botones + palabras clave), sin IA, elegido por el usuario. Contenido en
  `config/chatbot.knowledge.js`. Las coberturas y requisitos son generales: **pendiente que JuanPa los valide**.
  Para usar IA, cambiar el adaptador `chatResponder` en `main.js` (requiere servidor para la clave de la API).
- Ventana de cotización (`3.5.jpeg`): paso 1 datos + servicios + mensaje (botón "Continuar", en el diseño decía
  "Enviar solicitud"), paso 2 fecha y horario ("Enviar solicitud"), paso 3 confirmación. Se agregaron Hogar y
  Gastos Médicos a los servicios (en el diseño solo Auto, Vida y Retiro) porque existen como tarjetas.
  La abren: "Agendar asesoría", "Cotizar ahora", el submenú de Servicios, el pie y el chatbot.
- La tarjeta "Agenda tu asesoría" junto a los servicios se mantiene como en el diseño principal.
- Fotos de las tarjetas: reemplazadas por fotos de Unsplash parecidas al diseño (WebP 800×400) porque las
  recortadas del mockup se veían pixeladas. Altura de foto = `--card-img-h` (11.6vh).
- Celular (≤520 px) más completo, parecido a escritorio: foto con curvas y frase en la portada, beneficios en
  3 columnas, botones lado a lado, tarjetas de servicios de 2 en 2 y cifras en 2×2. Tablet (≤860) también
  muestra curvas y frase.
- v1.0 empaquetada en `Proyectos/JuanPAUribe v1.0.rar` para un compañero.
- Repositorio **público** `DevDavidMedrano/JuanPAUribe` (rama `main`), elegido por el usuario sabiendo que incluye
  la foto y el teléfono de JuanPa y los diseños de `Inf/`.

## Pendientes

- Foto de JuanPa **sin fondo** para poner el escudo detrás de la persona como en el diseño. El auto mode bloqueó
  `@imgly/background-removal-node`; alternativa: el usuario la recorta con Paint ("Quitar fondo") y la deja en `Inf/`.
- Validar con JuanPa: horarios, textos del chatbot y cifras (+10 años, +500 clientes).
- Hosting de la página: aún no definido (GitHub Pages es una opción, el repo ya es público).

## Estado (2026-12-08)

- Hecho: página completa (menú claro con submenú y panel móvil, portada, servicios, agenda, cifras, pie),
  chatbot y ventana de cotización de 3 pasos.
- Verificado: 4 pruebas (`node --test`); capturas a 1920×950, 1280×720, 1366×657 y 390 px.
