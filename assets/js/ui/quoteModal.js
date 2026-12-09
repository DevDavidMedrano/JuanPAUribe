/**
 * UI — Ventana "Solicita tu cotización" (asistente de 3 pasos sobre <dialog>).
 * Solo maneja DOM; validar y enviar lo hace el caso de uso inyectado.
 */
(function (root) {
  "use strict";

  const App = (root.App = root.App || {});
  App.ui = App.ui || {};

  /**
   * @param {HTMLDialogElement} dialog
   * @param {{ checkStep(step, input): object, submit(input): object }} useCase
   * @param {{ minDate: string, messageMax: number }} options
   */
  App.ui.mountQuoteModal = function mountQuoteModal(dialog, useCase, { minDate, messageMax }) {
    const form = dialog.querySelector("[data-quote-form]");
    const steps = [...dialog.querySelectorAll("[data-step]")];
    const indicators = [...dialog.querySelectorAll("[data-step-indicator]")];
    const summary = dialog.querySelector("[data-quote-summary]");
    const counter = dialog.querySelector("[data-quote-counter]");
    const field = (name) => form.elements.namedItem(name);

    field("date").min = minDate;
    let current = 1;
    let sentInput = null;

    function read() {
      const data = new FormData(form);
      return { ...Object.fromEntries(data), services: data.getAll("services") };
    }

    function goTo(step) {
      current = step;
      steps.forEach((el) => (el.hidden = Number(el.dataset.step) !== step));
      indicators.forEach((el) => {
        const n = Number(el.dataset.stepIndicator);
        el.classList.toggle("is-current", n === step);
        el.classList.toggle("is-done", n < step);
        if (n === step) el.setAttribute("aria-current", "step");
        else el.removeAttribute("aria-current");
      });
      const pane = steps.find((el) => !el.hidden);
      const first = pane && pane.querySelector("input, select, textarea, button");
      if (first) first.focus();
    }

    function clearErrors() {
      form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute("aria-invalid"));
      form.querySelectorAll("[data-error-for]").forEach((el) => (el.textContent = ""));
    }

    function showErrors(errors) {
      Object.entries(errors).forEach(([name, message]) => {
        const slot = form.querySelector(`[data-error-for="${name}"]`);
        if (slot) slot.textContent = message;
        form.querySelectorAll(`[name="${name}"]`).forEach((el) => el.setAttribute("aria-invalid", "true"));
      });
      const first = form.querySelector(`[name="${Object.keys(errors)[0]}"]`);
      if (first) first.focus();
    }

    function updateCounter() {
      counter.textContent = `${field("message").value.length} / ${messageMax}`;
    }

    function reset() {
      form.reset();
      clearErrors();
      updateCounter();
      sentInput = null;
    }

    function next() {
      clearErrors();
      const errors = useCase.checkStep(1, read());
      if (Object.keys(errors).length) return showErrors(errors);
      summary.textContent = read().services.join(" · ");
      goTo(2);
    }

    function submit() {
      clearErrors();
      const input = read();
      const result = useCase.submit(input);
      if (!result.ok) {
        const step1 = useCase.checkStep(1, input);
        if (Object.keys(step1).length) goTo(1);
        return showErrors(result.errors);
      }
      sentInput = input;
      goTo(3);
    }

    // Enter en el paso 1 avanza; en el paso 2 envía.
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (current === 1) next();
      else if (current === 2) submit();
    });

    dialog.querySelector("[data-quote-next]").addEventListener("click", next);
    dialog.querySelector("[data-quote-back]").addEventListener("click", () => goTo(1));
    dialog.querySelector("[data-quote-resend]").addEventListener("click", () => sentInput && useCase.submit(sentInput));
    dialog.querySelectorAll("[data-quote-close]").forEach((btn) => btn.addEventListener("click", () => dialog.close()));

    // Clic fuera de la tarjeta (sobre el fondo oscuro) cierra.
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("is-locked");
      if (current === 3) reset();
    });

    form.addEventListener("input", (event) => {
      const { name } = event.target;
      if (name === "message") updateCounter();
      if (!name) return;
      form.querySelectorAll(`[name="${name}"]`).forEach((el) => el.removeAttribute("aria-invalid"));
      const slot = form.querySelector(`[data-error-for="${name}"]`);
      if (slot) slot.textContent = "";
    });

    updateCounter();

    return {
      /** Abre la ventana; `service` (opcional) se marca de inicio. */
      open(service) {
        if (current === 3) reset();
        clearErrors();
        if (service) {
          const option = form.querySelector(`input[name="services"][value="${CSS.escape(service)}"]`);
          if (option) option.checked = true;
        }
        dialog.showModal();
        document.body.classList.add("is-locked");
        goTo(1);
      },
    };
  };
})(window);
