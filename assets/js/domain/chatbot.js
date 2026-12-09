/**
 * DOMINIO — Motor del asistente guiado.
 * Puro: recibe la base de conocimiento y devuelve respuestas { text, options, action }.
 * No sabe nada del DOM ni de WhatsApp.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.App = root.App || {}).createChatbot = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  /** minúsculas, sin acentos ni signos */
  const normalize = (text) =>
    ` ${String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim()} `;

  return function createChatbot(knowledge) {
    const { topics } = knowledge;

    const toReply = (node, topicId = null) => ({
      topicId,
      text: node.text,
      options: (node.options || []).map((id) => ({ id, label: topics[id].label })),
      action: node.action || null,
    });

    return {
      start: () => toReply(knowledge.greeting),

      /** El usuario tocó un botón. */
      choose(topicId) {
        const topic = topics[topicId];
        return topic ? toReply(topic, topicId) : toReply(knowledge.fallback);
      },

      /** El usuario escribió texto libre: gana el tema con más palabras clave al inicio de palabra. */
      ask(text) {
        const query = normalize(text);
        let best = null;
        let bestScore = 0;
        for (const [id, topic] of Object.entries(topics)) {
          const score = (topic.keywords || []).filter((kw) => query.includes(` ${kw}`)).length;
          if (score > bestScore) {
            best = id;
            bestScore = score;
          }
        }
        return best ? toReply(topics[best], best) : toReply(knowledge.fallback);
      },
    };
  };
});
