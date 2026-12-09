/**
 * APLICACIÓN — Caso de uso "Agendar asesoría".
 * Orquesta dominio + puertos. No sabe si el aviso viaja por WhatsApp, correo o una API:
 * eso lo decide quien le inyecta `notifier` (ver main.js).
 *
 * Puertos que recibe:
 *   - appointment: { createAppointment, toMessage }   (dominio)
 *   - notifier:    { send(text) }                     (infraestructura)
 *   - clock:       { today(): "YYYY-MM-DD" }          (infraestructura)
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.App = root.App || {}).makeScheduleAppointment = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  return function makeScheduleAppointment({ appointment, notifier, clock, advisorName }) {
    return function scheduleAppointment(input) {
      const result = appointment.createAppointment(input, clock.today());
      if (result.ok) notifier.send(appointment.toMessage(result.value, advisorName));
      return result;
    };
  };
});
