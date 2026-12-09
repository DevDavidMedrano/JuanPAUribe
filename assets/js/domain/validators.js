/**
 * DOMINIO — Reglas compartidas (correo, teléfono, fechas). Puras, sin DOM.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else (root.App = root.App || {}).validators = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

  const clean = (value) => String(value || "").trim().replace(/\s+/g, " ");
  const onlyDigits = (value) => String(value || "").replace(/\D/g, "");

  return {
    clean,
    onlyDigits,
    isEmail: (value) => EMAIL.test(value),
    /** 10 dígitos (México) o con lada internacional, hasta 13. */
    isPhone: (digits) => digits.length >= 10 && digits.length <= 13,
    isIsoDate: (value) => ISO_DATE.test(value),
    /** YYYY-MM-DD -> DD/MM/YYYY */
    formatDate(iso) {
      const [y, m, d] = iso.split("-");
      return `${d}/${m}/${y}`;
    },
  };
});
