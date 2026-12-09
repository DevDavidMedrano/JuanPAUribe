/**
 * INFRAESTRUCTURA — Adaptador de WhatsApp (wa.me).
 * Implementa el puerto `notifier.send(text)`. Para cambiar a correo/API/CRM,
 * crea otro adaptador con la misma forma y cámbialo en main.js.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.App = root.App || {}).createWhatsAppNotifier = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  /**
   * @param {string} number  Número internacional solo dígitos (ej. 525513530478).
   * @param {(url: string) => void} open  Cómo abrir la URL (inyectado para poder probarlo).
   */
  return function createWhatsAppNotifier(number, open) {
    const buildUrl = (text) =>
      `https://wa.me/${number}` + (text ? `?text=${encodeURIComponent(text)}` : "");

    return {
      buildUrl,
      send(text) {
        open(buildUrl(text));
      },
    };
  };
});
