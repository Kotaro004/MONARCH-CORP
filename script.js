(function () {
  "use strict";
  var root = document.documentElement;
  var nav = document.getElementById("primary-nav");
  var menu = document.querySelector(".menu-toggle");
  var languageButton = document.querySelector(".language");
  var language = "es";

  function setLanguage(next) {
    language = next === "en" ? "en" : "es";
    root.lang = language;
    document.querySelectorAll("[data-es][data-en]").forEach(function (element) {
      var value = element.getAttribute("data-" + language);
      if (value !== null) element.textContent = value;
    });
    document.querySelectorAll(".nav a").forEach(function (link) {
      link.setAttribute("aria-label", link.textContent.trim());
    });
    languageButton.textContent = language === "es" ? "EN" : "ES";
    languageButton.setAttribute("aria-label", language === "es" ? "Switch to English" : "Cambiar a español");
    document.title = language === "es"
      ? "MONARCH CORP. — Tecnología con propósito."
      : "MONARCH CORP. — Digital technology, built with purpose.";
    var description = document.querySelector('meta[name="description"]');
    description.setAttribute("content", language === "es"
      ? "MONARCH CORP. desarrolla páginas web, software a medida y automatizaciones para empresas y profesionales en España."
      : "MONARCH CORP. builds websites, bespoke software and automation for businesses and professionals in Spain.");
  }

  if (menu && nav) {
    menu.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? (language === "es" ? "Cerrar menú" : "Close menu") : (language === "es" ? "Abrir menú" : "Open menu"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        menu.setAttribute("aria-expanded", "false");
      });
    });
  }
  if (languageButton) languageButton.addEventListener("click", function () {
    setLanguage(language === "es" ? "en" : "es");
  });
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  setLanguage("es");
})();