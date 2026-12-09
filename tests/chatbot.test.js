// Prueba mínima del asistente: contenido íntegro + entiende texto libre.
const test = require("node:test");
const assert = require("node:assert/strict");

const knowledge = require("../assets/js/config/chatbot.knowledge.js");
const createChatbot = require("../assets/js/domain/chatbot.js");

test("todos los botones apuntan a temas existentes y el bot entiende texto libre", () => {
  const nodes = [knowledge.greeting, knowledge.fallback, ...Object.values(knowledge.topics)];
  for (const node of nodes)
    for (const id of node.options || []) assert.ok(knowledge.topics[id], `falta el tema "${id}"`);

  const bot = createChatbot(knowledge);
  assert.equal(bot.ask("Quiero asegurar mi CARRO").topicId, "auto");
  assert.equal(bot.ask("¿cuánto cuesta?").topicId, "precio");
  assert.equal(bot.ask("asdfgh").topicId, null); // respuesta por defecto
  assert.deepEqual(bot.choose("cotizar-vida").action, { type: "book", service: "Seguro de Vida" });
});
