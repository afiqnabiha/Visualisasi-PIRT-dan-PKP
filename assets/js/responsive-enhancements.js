/* Small progressive enhancements; all original content and external data sources remain intact. */
(function () {
  "use strict";
  var header = document.querySelector(".header-area");
  var trigger = document.querySelector(".menu-trigger");
  var nav = document.querySelector(".header-area .nav");

  if (trigger && nav) {
    trigger.setAttribute("role", "button");
    trigger.setAttribute("tabindex", "0");
    trigger.setAttribute("aria-controls", "primary-navigation");
    trigger.setAttribute("aria-expanded", "false");
    nav.id = nav.id || "primary-navigation";

    function toggleMenu(force) {
      var open = typeof force === "boolean" ? force : trigger.getAttribute("aria-expanded") !== "true";
      trigger.setAttribute("aria-expanded", String(open));
      trigger.classList.toggle("active", open);
      nav.style.display = open ? "block" : "none";
    }
    /* Capture prevents the legacy jQuery menu handler from toggling twice. */
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      toggleMenu();
    }, true);
    trigger.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMenu();
      }
      if (event.key === "Escape") toggleMenu(false);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 991px)").matches) toggleMenu(false);
      });
    });
    window.addEventListener("resize", function () {
      if (!window.matchMedia("(max-width: 991px)").matches) {
        nav.style.display = "";
        trigger.setAttribute("aria-expanded", "false");
        trigger.classList.remove("active");
      } else if (trigger.getAttribute("aria-expanded") !== "true") {
        nav.style.display = "none";
      }
    });
  }

  function updateHeader() {
    if (header) header.classList.toggle("background-header", window.scrollY > 40);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* External dashboards and forms remain embedded; this only keeps them inside the viewport. */
  document.querySelectorAll(".tableauPlaceholder").forEach(function (node) {
    node.style.maxWidth = "100%";
  });
})();
