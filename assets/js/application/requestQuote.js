/**
 * APLICACIÓN — Caso de uso "Solicitar cotización" (asistente de 3 pasos).
 * Puertos: quoteRequest (dominio), notifier { send(text) }, clock { today() }.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.App = root.App || {}).makeRequestQuote = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  return function makeRequestQuote({ quoteRequest, notifier, clock, advisorName }) {
    return {
      /** Errores de un paso; objeto vacío = puede avanzar. */
      checkStep: (step, input) => quoteRequest.validateStep(step, input, clock.today()),

      submit(input) {
        const result = quoteRequest.createQuoteRequest(input, clock.today());
        if (result.ok) notifier.send(quoteRequest.toMessage(result.value, advisorName));
        return result;
      },
    };
  };
});
