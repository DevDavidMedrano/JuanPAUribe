/**
 * UI — Formulario "Agenda tu asesoría".
 * Solo traduce DOM <-> caso de uso; las reglas viven en el dominio.
 */
(function (root) {
  "use strict";

  const App = (root.App = root.App || {});
  App.ui = App.ui || {};

  /**
   * @param {HTMLFormElement} form
   * @param {(input: object) => {ok: boolean, errors?: object}} schedule  Caso de uso.
   * @param {{ minDate: string }} options
   */
  App.ui.mountBookingForm = function mountBookingForm(form, schedule, { minDate }) {
    const status = form.querySelector("[data-form-status]");
    const field = (name) => form.elements.namedItem(name);

    if (field("date")) field("date").min = minDate;

    function clearErrors() {
      form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute("aria-invalid"));
      form.querySelectorAll("[data-error-for]").forEach((el) => (el.textContent = ""));
    }

    function showErrors(errors) {
      Object.entries(errors).forEach(([name, message]) => {
        const input = field(name);
        const slot = form.querySelector(`[data-error-for="${name}"]`);
        if (input) input.setAttribute("aria-invalid", "true");
        if (slot) slot.textContent = message;
      });
      const first = field(Object.keys(errors)[0]);
      if (first) first.focus();
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();
      status.textContent = "";

      const result = schedule(Object.fromEntries(new FormData(form)));
      if (!result.ok) return showErrors(result.errors);

      form.reset();
      status.textContent = "¡Listo! Te abrimos WhatsApp para confirmar tu asesoría.";
    });

    // Limpia el error de un campo en cuanto el usuario lo corrige.
    form.addEventListener("input", (event) => {
      const name = event.target.name;
      if (!name) return;
      event.target.removeAttribute("aria-invalid");
      const slot = form.querySelector(`[data-error-for="${name}"]`);
      if (slot) slot.textContent = "";
    });
  };
})(window);
