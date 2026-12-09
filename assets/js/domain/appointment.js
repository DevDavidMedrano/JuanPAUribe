/**
 * DOMINIO — Cita de asesoría (tarjeta "Agenda tu asesoría").
 * Reglas puras: sin DOM, sin red, sin fechas del sistema (se reciben como parámetro).
 */
(function (root, factory) {
  const isNode = typeof module === "object" && module.exports;
  const api = factory(isNode ? require("./validators.js") : root.App.validators);
  if (isNode) module.exports = api;
  else root.App.appointment = api;
})(typeof window !== "undefined" ? window : globalThis, function (v) {
  "use strict";

  /**
   * @param {object} input  Datos crudos del formulario.
   * @param {string} today  Fecha de hoy en formato YYYY-MM-DD.
   * @returns {{ok: true, value: object} | {ok: false, errors: Record<string,string>}}
   */
  function createAppointment(input, today) {
    const data = {
      service: v.clean(input.service),
      date: v.clean(input.date),
      time: v.clean(input.time),
      name: v.clean(input.name),
      email: v.clean(input.email).toLowerCase(),
      phone: v.onlyDigits(input.phone),
    };

    const errors = {};
    if (!data.service) errors.service = "Selecciona un servicio.";
    if (!v.isIsoDate(data.date)) errors.date = "Elige una fecha.";
    else if (today && data.date < today) errors.date = "La fecha no puede ser anterior a hoy.";
    if (!data.time) errors.time = "Elige un horario.";
    if (data.name.length < 3) errors.name = "Escribe tu nombre completo.";
    if (!v.isEmail(data.email)) errors.email = "Escribe un correo válido.";
    if (!v.isPhone(data.phone)) errors.phone = "Escribe tu WhatsApp a 10 dígitos.";

    return Object.keys(errors).length
      ? { ok: false, errors }
      : { ok: true, value: Object.freeze(data) };
  }

  /** Texto que recibe el asesor. */
  function toMessage(appointment, advisorName) {
    return [
      `Hola ${advisorName}, quiero agendar una asesoría.`,
      `• Servicio: ${appointment.service}`,
      `• Fecha: ${v.formatDate(appointment.date)}`,
      `• Horario: ${appointment.time}`,
      `• Nombre: ${appointment.name}`,
      `• Correo: ${appointment.email}`,
      `• WhatsApp: ${appointment.phone}`,
    ].join("\n");
  }

  return { createAppointment, toMessage };
});
