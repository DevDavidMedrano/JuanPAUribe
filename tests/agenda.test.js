// Pruebas mínimas de la lógica (sin dependencias): node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");

const appointment = require("../assets/js/domain/appointment.js");
const makeScheduleAppointment = require("../assets/js/application/scheduleAppointment.js");
const createWhatsAppNotifier = require("../assets/js/infrastructure/whatsappNotifier.js");

const valid = {
  service: "Seguro de Auto",
  date: "2026-12-10",
  time: "10:00 a.m.",
  name: "  Ana   López ",
  email: "Ana@Correo.com",
  phone: "55 1234 5678",
};

test("rechaza datos inválidos y fecha pasada", () => {
  const r = appointment.createAppointment({ ...valid, date: "2026-12-01", email: "x", phone: "123" }, "2026-12-08");
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ["date", "email", "phone"]);
});

test("agendar envía a WhatsApp el mensaje con los datos normalizados", () => {
  let opened = "";
  const schedule = makeScheduleAppointment({
    appointment,
    notifier: createWhatsAppNotifier("525513530478", (url) => (opened = url)),
    clock: { today: () => "2026-12-08" },
    advisorName: "JuanPa Uribe",
  });

  assert.equal(schedule(valid).ok, true);
  assert.ok(opened.startsWith("https://wa.me/525513530478?text="));
  const text = decodeURIComponent(opened.split("text=")[1]);
  assert.match(text, /Seguro de Auto/);
  assert.match(text, /10\/12\/2026/);
  assert.match(text, /Ana López/);
  assert.match(text, /ana@correo\.com/);
  assert.match(text, /5512345678/);
});
