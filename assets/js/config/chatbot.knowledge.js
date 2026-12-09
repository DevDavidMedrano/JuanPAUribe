/**
 * Contenido del asistente (preguntas frecuentes). Editable sin tocar la lógica.
 *
 * Cada tema:
 *   label    Texto del botón que lleva a este tema.
 *   keywords Palabras (sin acentos, minúsculas) que lo activan al escribir.
 *   text     Respuesta del asistente.
 *   options  Ids de los botones que se muestran después.
 *   action   Opcional: { type: "whatsapp" } o { type: "book", service: "..." }.
 *
 * IMPORTANTE: revisar con JuanPa que las coberturas y requisitos sean correctos.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.App = root.App || {}).chatbotKnowledge = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const SERVICES = ["auto", "vida", "hogar", "gmm", "retiro"];
  const book = (service) => ({ type: "book", service });

  return {
    greeting: {
      text: "¡Hola! 👋 Soy el asistente virtual de JuanPa Uribe. ¿En qué te puedo ayudar hoy?",
      options: [...SERVICES, "cotizar", "humano"],
    },

    fallback: {
      text: "Mmm, esa no la tengo 🤔. Elige una opción o pregúntale directo a JuanPa.",
      options: ["humano", "cotizar", "menu"],
    },

    topics: {
      // ---------- Servicios ----------
      auto: {
        label: "Seguro de Auto",
        keywords: ["auto", "carro", "coche", "vehiculo", "camioneta", "moto", "choque"],
        text:
          "El Seguro de Auto protege tu vehículo y tu patrimonio ante choques, robo y daños a terceros, según el plan que elijas.\n\nPara cotizar solo necesito: marca, modelo, año y código postal.",
        options: ["cotizar-auto", "humano", "menu"],
      },
      vida: {
        label: "Seguro de Vida",
        keywords: ["vida", "familia", "fallecimiento", "falte", "hijos", "esposa", "esposo"],
        text:
          "El Seguro de Vida da respaldo económico a tu familia si llegas a faltar. Algunos planes también incluyen ahorro.\n\nPara cotizar: tu edad, si fumas y la suma asegurada que te gustaría.",
        options: ["cotizar-vida", "humano", "menu"],
      },
      hogar: {
        label: "Seguro de Hogar",
        keywords: ["hogar", "casa", "departamento", "vivienda", "incendio", "sismo", "terremoto"],
        text:
          "El Seguro de Hogar protege tu casa y tus pertenencias ante incendio, robo, fenómenos naturales y daños a terceros, según el plan.\n\nPara cotizar: tipo de vivienda (propia o rentada), valor aproximado y código postal.",
        options: ["cotizar-hogar", "humano", "menu"],
      },
      gmm: {
        label: "Gastos Médicos",
        keywords: ["medico", "medicos", "gastos", "salud", "hospital", "cirugia", "enfermedad", "gmm"],
        text:
          "El Seguro de Gastos Médicos cubre hospitalización, cirugías, medicamentos y estudios por enfermedad o accidente, según el plan.\n\nPara cotizar: edades de quienes se van a asegurar y código postal.",
        options: ["cotizar-gmm", "humano", "menu"],
      },
      retiro: {
        label: "Retiro",
        keywords: ["retiro", "jubilacion", "pension", "ahorro", "ahorrar", "futuro", "ppr"],
        text:
          "Un plan de retiro te ayuda a ahorrar hoy para tener ingresos mañana, con posibles beneficios fiscales.\n\nPara armar tu plan: tu edad y cuánto te gustaría ahorrar al mes.",
        options: ["cotizar-retiro", "humano", "menu"],
      },

      // ---------- Cotizar / agendar ----------
      cotizar: {
        label: "Cotizar un seguro",
        keywords: ["cotizar", "cotizacion", "presupuesto", "agendar", "cita", "asesoria"],
        text: "¡Claro! ¿Qué seguro quieres cotizar?",
        options: ["cotizar-auto", "cotizar-vida", "cotizar-hogar", "cotizar-gmm", "cotizar-retiro"],
      },
      "cotizar-auto": {
        label: "Cotizar Auto",
        text: "¡Perfecto! Te llevo al formulario con «Seguro de Auto» ya elegido. Solo escoge fecha y horario 📅",
        action: book("Seguro de Auto"),
      },
      "cotizar-vida": {
        label: "Cotizar Vida",
        text: "¡Perfecto! Te llevo al formulario con «Seguro de Vida» ya elegido. Solo escoge fecha y horario 📅",
        action: book("Seguro de Vida"),
      },
      "cotizar-hogar": {
        label: "Cotizar Hogar",
        text: "¡Perfecto! Te llevo al formulario con «Seguro de Hogar» ya elegido. Solo escoge fecha y horario 📅",
        action: book("Seguro de Hogar"),
      },
      "cotizar-gmm": {
        label: "Cotizar Gastos Médicos",
        text: "¡Perfecto! Te llevo al formulario con «Gastos Médicos» ya elegido. Solo escoge fecha y horario 📅",
        action: book("Gastos Médicos"),
      },
      "cotizar-retiro": {
        label: "Cotizar Retiro",
        text: "¡Perfecto! Te llevo al formulario con «Retiro» ya elegido. Solo escoge fecha y horario 📅",
        action: book("Retiro"),
      },

      // ---------- Preguntas frecuentes ----------
      precio: {
        label: "¿Cuánto cuesta?",
        keywords: ["precio", "costo", "cuanto", "cuesta", "caro", "barato", "pagar", "mensualidad", "pago"],
        text:
          "El precio depende de tu perfil y de la cobertura que elijas, por eso cada cotización es personalizada. JuanPa compara opciones del mercado para darte la mejor relación costo-beneficio.",
        options: ["cotizar", "humano", "menu"],
      },
      horario: {
        label: "Horarios",
        keywords: ["horario", "hora", "horas", "abren", "atienden", "dias", "cuando"],
        text:
          "Las asesorías se agendan de 9:00 a.m. a 1:00 p.m. y de 4:00 a 6:00 p.m. Elige el día que prefieras en el formulario.",
        options: ["cotizar", "humano", "menu"],
      },
      siniestro: {
        label: "Tengo un siniestro",
        keywords: ["siniestro", "reclamo", "reembolso", "emergencia", "urgente", "ayuda urgente"],
        text:
          "Si tienes un siniestro o una emergencia, escríbele directo a JuanPa por WhatsApp para acompañarte en el proceso.",
        options: ["humano", "menu"],
      },
      nosotros: {
        label: "¿Quién es JuanPa?",
        keywords: ["quien", "juanpa", "uribe", "experiencia", "certificado", "confiable", "billions"],
        text:
          "JuanPa Uribe es asesor certificado de Billions Capital, con más de 10 años de experiencia y más de 500 clientes asesorados. Te acompaña antes, durante y después de contratar.",
        options: ["cotizar", "humano", "menu"],
      },
      gracias: {
        label: "Gracias",
        keywords: ["gracias", "grax", "thanks", "excelente", "genial"],
        text: "¡Con gusto! 😊 Si necesitas algo más, aquí estoy.",
        options: ["menu", "humano"],
      },

      // ---------- Navegación ----------
      humano: {
        label: "Hablar con JuanPa 💬",
        keywords: ["asesor", "humano", "persona", "whatsapp", "llamar", "telefono", "contacto", "hablar", "numero"],
        text: "¡Va! Te abro WhatsApp para que hables directo con JuanPa.",
        action: { type: "whatsapp" },
        options: ["menu"],
      },
      menu: {
        label: "Ver opciones",
        keywords: ["menu", "opciones", "inicio", "hola", "buenas", "buenos", "ayuda"],
        text: "Estas son las opciones con las que te puedo ayudar:",
        options: [...SERVICES, "precio", "horario", "nosotros", "humano"],
      },
    },
  };
});
