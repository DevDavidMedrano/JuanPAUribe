/**
 * UI — Burbuja de chat flotante.
 * Habla con un `responder` asíncrono ({ start(), reply({ optionId } | { text }) }),
 * así puede cambiarse el asistente guiado por uno con IA sin tocar este archivo.
 */
(function (root) {
  "use strict";

  const App = (root.App = root.App || {});
  App.ui = App.ui || {};

  const TYPING_MS = 550;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /**
   * @param {HTMLElement} el            Contenedor [data-chat]
   * @param {object} responder          Puerto del asistente
   * @param {(action: object) => void} onAction  Qué hacer con acciones (whatsapp, book)
   */
  App.ui.mountChatWidget = function mountChatWidget(el, responder, onAction) {
    const toggle = el.querySelector("[data-chat-toggle]");
    const panel = el.querySelector("[data-chat-panel]");
    const closeBtn = el.querySelector("[data-chat-close]");
    const log = el.querySelector("[data-chat-log]");
    const optionsBox = el.querySelector("[data-chat-options]");
    const form = el.querySelector("[data-chat-form]");
    const input = form.elements.namedItem("message");

    let started = false;
    let busy = false;

    function setOpen(open) {
      panel.hidden = !open;
      el.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (open) {
        if (!started) {
          started = true;
          respond(() => responder.start());
        }
        input.focus();
      } else {
        toggle.focus();
      }
    }

    function addMessage(text, from) {
      const bubble = document.createElement("p");
      bubble.className = `chat__msg chat__msg--${from}`;
      bubble.textContent = text;
      log.appendChild(bubble);
      log.scrollTop = log.scrollHeight;
      return bubble;
    }

    function renderOptions(options) {
      optionsBox.replaceChildren(
        ...options.map((option) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "chat__chip";
          btn.textContent = option.label;
          btn.addEventListener("click", () => {
            addMessage(option.label, "user");
            respond(() => responder.reply({ optionId: option.id }));
          });
          return btn;
        })
      );
    }

    async function respond(getReply) {
      if (busy) return;
      busy = true;
      optionsBox.replaceChildren();
      const typing = addMessage("", "bot");
      typing.classList.add("chat__msg--typing");
      typing.setAttribute("aria-label", "Escribiendo…");

      try {
        const [reply] = await Promise.all([getReply(), wait(TYPING_MS)]);
        typing.remove();
        addMessage(reply.text, "bot");
        renderOptions(reply.options || []);
        if (reply.action) onAction(reply.action, { close: () => setOpen(false) });
      } catch (error) {
        typing.remove();
        addMessage("Ups, algo falló. Intenta de nuevo o escríbele a JuanPa por WhatsApp.", "bot");
      } finally {
        busy = false;
      }
    }

    toggle.addEventListener("click", () => setOpen(panel.hidden));
    closeBtn.addEventListener("click", () => setOpen(false));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text || busy) return;
      input.value = "";
      addMessage(text, "user");
      respond(() => responder.reply({ text }));
    });

    el.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) setOpen(false);
    });
  };
})(window);
