// Prueba mínima de la solicitud de cotización (3 pasos).
const test = require("node:test");
const assert = require("node:assert/strict");

const quoteRequest = require("../assets/js/domain/quoteRequest.js");
const makeRequestQuote = require("../assets/js/application/requestQuote.js");

test("valida por paso y envía la solicitud completa por WhatsApp", () => {
  let sent = "";
  const useCase = makeRequestQuote({
    quoteRequest,
    notifier: { send: (text) => (sent = text) },
    clock: { today: () => "2026-12-08" },
    advisorName: "JuanPa Uribe",
  });

  const step1 = {
    name: "Ana López",
    phone: "55 1234 5678",
    email: "ana@correo.com",
    state: "Jalisco",
    services: ["Seguro de Auto", "Retiro"],
    message: "",
  };

  // Paso 1 sin servicios: solo marca ese error (no pide fecha todavía).
  assert.deepEqual(Object.keys(useCase.checkStep(1, { ...step1, services: [] })), ["services"]);
  assert.deepEqual(useCase.checkStep(1, step1), {});

  // Paso 2 completo: envía.
  const result = useCase.submit({ ...step1, date: "2026-12-10", time: "10:00 a.m." });
  assert.equal(result.ok, true);
  assert.match(sent, /Seguro de Auto, Retiro/);
  assert.match(sent, /10\/12\/2026 a las 10:00 a\.m\./);
  assert.match(sent, /Jalisco/);
  assert.doesNotMatch(sent, /Mensaje/); // mensaje vacío no se incluye
});
