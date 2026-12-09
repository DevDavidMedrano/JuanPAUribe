/**
 * Punto de composición: aquí (y solo aquí) se conectan las capas.
 * config -> dominio -> aplicación <- infraestructura -> UI
 */
(function (root) {
  "use strict";

  const {
    config,
    appointment,
    makeScheduleAppointment,
    createWhatsAppNotifier,
    ui,
  } = root.App;

  // --- Infraestructura -------------------------------------------------------
  const clock = {
    today() {
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      return now.toISOString().slice(0, 10);
    },
  };

  const openInNewTab = (url) => {
    const win = root.open(url, "_blank");
    if (win) win.opener = null;
    else root.location.href = url; // bloqueador de ventanas: abre en la misma pestaña
  };

  const whatsapp = createWhatsAppNotifier(config.whatsappNumber, openInNewTab);

  // --- Aplicación ------------------------------------------------------------
  const scheduleAppointment = makeScheduleAppointment({
    appointment,
    notifier: whatsapp,
    clock,
    advisorName: config.advisorName,
  });

  // --- UI --------------------------------------------------------------------
  ui.mountNavbar(document.querySelector("[data-site-header]"));

  ui.mountBookingForm(
    document.querySelector("[data-booking-form]"),
    scheduleAppointment,
    { minDate: clock.today() }
  );

  // Ventana "Solicita tu cotización" (3 pasos)
  const requestQuote = root.App.makeRequestQuote({
    quoteRequest: root.App.quoteRequest,
    notifier: whatsapp,
    clock,
    advisorName: config.advisorName,
  });

  const quoteModal = ui.mountQuoteModal(document.querySelector("[data-quote]"), requestQuote, {
    minDate: clock.today(),
    messageMax: root.App.quoteRequest.MESSAGE_MAX,
  });

  // "Agendar asesoría", "Cotizar ahora" y el submenú abren la ventana
  // (con el servicio ya marcado si el enlace trae data-service).
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-quote]");
    if (!trigger) return;
    event.preventDefault();
    quoteModal.open(trigger.dataset.service);
  });

  // --- Asistente (chat) ------------------------------------------------------
  // Adaptador local del puerto `responder`. Para usar IA, sustitúyelo por uno que
  // llame a tu servidor y devuelva la misma forma: { text, options, action }.
  const bot = root.App.createChatbot(root.App.chatbotKnowledge);
  const chatResponder = {
    start: async () => bot.start(),
    reply: async ({ optionId, text }) => (optionId ? bot.choose(optionId) : bot.ask(text)),
  };

  ui.mountChatWidget(document.querySelector("[data-chat]"), chatResponder, (action, chat) => {
    if (action.type === "whatsapp") {
      whatsapp.send(config.whatsappGreeting);
    } else if (action.type === "book") {
      setTimeout(() => {
        chat.close();
        quoteModal.open(action.service);
      }, 900);
    }
  });

  // Datos de contacto desde la configuración.
  document.querySelectorAll("[data-whatsapp-link]").forEach((a) => {
    a.href = whatsapp.buildUrl(config.whatsappGreeting);
  });
  document.querySelectorAll("[data-phone-text]").forEach((el) => {
    el.textContent = config.phoneDisplay;
  });
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})(window);
