/**
 * UI — Barra de navegación: desplegable de Servicios, panel móvil y enlace activo.
 */
(function (root) {
  "use strict";

  const App = (root.App = root.App || {});
  App.ui = App.ui || {};

  const MOBILE = root.matchMedia("(max-width: 1080px)");

  App.ui.mountNavbar = function mountNavbar(header) {
    const nav = header.querySelector("[data-nav]");
    const openBtn = header.querySelector("[data-nav-open]");
    const closeBtn = header.querySelector("[data-nav-close]");
    const backdrop = header.querySelector("[data-nav-backdrop]");
    const toggles = [...header.querySelectorAll("[data-submenu-toggle]")];

    const closeSubmenus = (except) =>
      toggles.forEach((t) => t !== except && t.setAttribute("aria-expanded", "false"));

    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-visible", open);
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("is-locked", open);
      if (open) closeBtn.focus();
    }

    openBtn.addEventListener("click", () => setMenu(true));
    closeBtn.addEventListener("click", () => {
      setMenu(false);
      openBtn.focus();
    });
    backdrop.addEventListener("click", () => setMenu(false));

    toggles.forEach((toggle) =>
      toggle.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") !== "true";
        closeSubmenus(toggle);
        toggle.setAttribute("aria-expanded", String(open));
      })
    );

    // Cualquier enlace del menú cierra panel y submenús.
    nav.addEventListener("click", (e) => {
      if (!e.target.closest("a")) return;
      closeSubmenus();
      if (MOBILE.matches) setMenu(false);
    });

    document.addEventListener("click", (e) => {
      if (!MOBILE.matches && !e.target.closest(".nav__item--dropdown")) closeSubmenus();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeSubmenus();
      if (nav.classList.contains("is-open")) {
        setMenu(false);
        openBtn.focus();
      }
    });

    MOBILE.addEventListener("change", () => setMenu(false));

    // Fondo blanco en la barra al bajar, para que se lea sobre cualquier sección.
    const onScroll = () => header.classList.toggle("is-scrolled", root.scrollY > 10);
    root.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    highlightCurrentSection(nav);
  };

  /** Marca en el menú la sección visible. */
  function highlightCurrentSection(nav) {
    const links = [...nav.querySelectorAll('.nav__link[href^="#"]')];
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if (!("IntersectionObserver" in root) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-20% 0px -75% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }
})(window);
