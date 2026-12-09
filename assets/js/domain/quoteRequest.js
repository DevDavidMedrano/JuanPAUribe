/**
 * DOMINIO — Solicitud de cotización (ventana "Solicita tu cotización", 3 pasos).
 * Paso 1: datos de contacto + servicios + mensaje. Paso 2: fecha y horario.
 */
(function (root, factory) {
  const isNode = typeof module === "object" && module.exports;
  const api = factory(isNode ? require("./validators.js") : root.App.validators);
  if (isNode) module.exports = api;
  else root.App.quoteRequest = api;
})(typeof window !== "undefined" ? window : globalThis, function (v) {
  "use strict";

  const MESSAGE_MAX = 500;
  const STEP_FIELDS = {
    1: ["name", "phone", "email", "state", "services", "message"],
    2: ["date", "time"],
  };

  function normalize(input) {
    const services = Array.isArray(input.services) ? input.services : [input.services];
    return {
      name: v.clean(input.name),
      phone: v.onlyDigits(input.phone),
      email: v.clean(input.email).toLowerCase(),
      state: v.clean(input.state),
      services: services.map(v.clean).filter(Boolean),
      message: String(input.message || "").trim(),
      date: v.clean(input.date),
      time: v.clean(input.time),
    };
  }

  function validate(data, today) {
    const errors = {};
    if (data.name.length < 3) errors.name = "Escribe tu nombre completo.";
    if (!v.isPhone(data.phone)) errors.phone = "Escribe tu teléfono a 10 dígitos.";
    if (!v.isEmail(data.email)) errors.email = "Escribe un correo válido.";
    if (!data.state) errors.state = "Selecciona tu estado.";
    if (!data.services.length) errors.services = "Elige al menos un servicio.";
    if (data.message.length > MESSAGE_MAX) errors.message = `Máximo ${MESSAGE_MAX} caracteres.`;
    if (!v.isIsoDate(data.date)) errors.date = "Elige una fecha.";
    else if (today && data.date < today) errors.date = "La fecha no puede ser anterior a hoy.";
    if (!data.time) errors.time = "Elige un horario.";
    return errors;
  }

  /** Errores solo de los campos de un paso (para avanzar en el asistente). */
  function validateStep(step, input, today) {
    const errors = validate(normalize(input), today);
    return Object.fromEntries(
      Object.entries(errors).filter(([field]) => STEP_FIELDS[step].includes(field))
    );
  }

  function createQuoteRequest(input, today) {
    const data = normalize(input);
    const errors = validate(data, today);
    return Object.keys(errors).length
      ? { ok: false, errors }
      : { ok: true, value: Object.freeze(data) };
  }

  function toMessage(q, advisorName) {
    const lines = [
      `Hola ${advisorName}, quiero solicitar una cotización.`,
      `• Servicios: ${q.services.join(", ")}`,
      `• Asesoría: ${v.formatDate(q.date)} a las ${q.time}`,
      `• Nombre: ${q.name}`,
      `• Teléfono: ${q.phone}`,
      `• Correo: ${q.email}`,
      `• Estado: ${q.state}`,
    ];
    if (q.message) lines.push(`• Mensaje: ${q.message}`);
    return lines.join("\n");
  }

  return { MESSAGE_MAX, validateStep, createQuoteRequest, toMessage };
});
