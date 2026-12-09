# AGENTS.md — JuanPa Uribe · Agente de Seguros (Billions Capital)

Lee también `MEMORY.md` (estado, decisiones y pendientes) y `README.md` (estructura y cambios frecuentes).

- Landing page **estática**: HTML + CSS + JavaScript puro. Sin frameworks, sin build, sin `package.json`, sin backend.
  Se abre con doble clic en `index.html` (debe seguir funcionando con `file://`). Si algo exige otra herramienta,
  coméntalo con el usuario antes de agregarla.
- El diseño es del usuario (carpeta `Inf/`) y debe quedar **igual**. Solo se cambia para mejorar, y cada cambio respecto
  al diseño se le explica al usuario. Ver qué imagen corresponde a qué en `MEMORY.md`.
- UI y textos en español de México. Nunca escribir marcas, nombres ni teléfono fijos en JS: van en
  `assets/js/config/site.config.js` (el HTML solo trae un respaldo para cuando no hay JS).
- **Arquitectura limpia por capas** (ver `README.md`). Regla de dependencias: `ui → application → domain`; la
  infraestructura (WhatsApp, reloj) se inyecta en `assets/js/main.js`, que es el único punto de composición.
  - `domain/`: reglas puras, sin DOM ni red. Lo común va en `domain/validators.js`.
  - `application/`: un caso de uso por archivo, recibe sus puertos como parámetros.
  - `ui/`: solo DOM; no valida reglas de negocio.
- Los scripts son **clásicos con `defer`** (no ES modules, que fallan en `file://`). Cada archivo de
  dominio/aplicación/infraestructura usa el patrón UMD del proyecto: en el navegador cuelga de `window.App`,
  en Node se exporta con `module.exports` para las pruebas. El orden de los `<script>` en `index.html` importa.
- CSS por capas: `base/` (tokens + reset) → `components/` → `sections/`. Colores, fuentes y medidas en
  `assets/css/base/tokens.css`. Íconos: sprite SVG al inicio de `index.html` (`<use href="#i-...">`).
- En escritorio todo el diseño (portada, servicios, agenda y cifras) debe caber en **una pantalla**: las alturas
  usan `vh` mediante variables de `tokens.css` (`--hero-h`, `--card-img-h`, `--field-h`, `--band-pad`).
  Verificar a **1920×950** (pantalla del usuario), 1280×720 y 390 px de ancho sin scroll horizontal.
- **Pruebas mínimas**, solo de lógica: `node --test` (Node 24, sin dependencias), en `tests/`. No agregar frameworks
  de pruebas. Capturas con Chrome headless (`C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new
  --screenshot`); para estados interactivos, un HTML con `<iframe>` en el scratchpad y `--allow-file-access-from-files`.
- Repositorio git **público** en GitHub (`DevDavidMedrano/JuanPAUribe`, rama `main`). Commits solo si el usuario lo pide.
  Lo trabaja también un compañero del usuario. Herramientas temporales (npm, scripts) van en el scratchpad, nunca en el proyecto.
- Imágenes externas solo con licencia libre (Unsplash) y anotadas en `README.md`.
