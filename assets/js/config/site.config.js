/**
 * Configuración del negocio: único lugar para datos que cambian (teléfono, nombres).
 * La página lee estos valores al cargar; el HTML solo trae un respaldo por si JS falla.
 */
(function (root) {
  "use strict";

  const App = (root.App = root.App || {});

  App.config = Object.freeze({
    advisorName: "JuanPa Uribe",
    brandName: "Billions Capital",
    phoneDisplay: "55 1353 0478",
    /** Número internacional sin "+" ni espacios (52 = México). */
    whatsappNumber: "525513530478",
    whatsappGreeting: "Hola JuanPa, me gustaría recibir asesoría sobre seguros.",
  });
})(typeof window !== "undefined" ? window : globalThis);
