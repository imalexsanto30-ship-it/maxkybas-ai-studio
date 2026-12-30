/* ==========================================================================
   MaxkyBas AI Studio — Minimal Progressive Enhancement Script
   Zero external dependencies, zero network calls, zero cookies or tracking.
   ========================================================================== */

(function () {
  "use strict";

  // 1. Accessible Mobile Navigation Drawer
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navMenu = document.getElementById("primary-navigation");

  if (navToggle && navMenu) {
    var setNavState = function (isOpen) {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navMenu.classList.toggle("is-open", isOpen);
    };

    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      setNavState(!expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setNavState(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setNavState(false);
      }
    });

    var navLinks = navMenu.querySelectorAll("a");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (navMenu.classList.contains("is-open")) {
          setNavState(false);
        }
      });
    });
  }

  // 2. Legal Table-of-Contents Active Section Highlight
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll(".toc__link[href^='#']")
  );

  if (tocLinks.length > 0 && "IntersectionObserver" in window) {
    var sectionMap = new Map();
    tocLinks.forEach(function (link) {
      var targetId = link.getAttribute("href").slice(1);
      var sectionEl = document.getElementById(targetId);
      if (sectionEl) {
        sectionMap.set(sectionEl, link);
      }
    });

    var activateLink = function (activeLink) {
      tocLinks.forEach(function (l) {
        l.classList.toggle("is-active", l === activeLink);
      });
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var matchedLink = sectionMap.get(entry.target);
            if (matchedLink) {
              activateLink(matchedLink);
            }
          }
        });
      },
      {
        rootMargin: "-18% 0px -68% 0px",
        threshold: 0,
      }
    );

    sectionMap.forEach(function (_link, sectionEl) {
      observer.observe(sectionEl);
    });
  }

  // 3. Optional Print / Save-as-PDF Action on Policy Pages
  var printButtons = document.querySelectorAll("[data-print-page]");
  printButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });
})();
