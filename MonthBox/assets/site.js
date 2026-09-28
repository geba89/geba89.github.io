/*
 * MonthBox website helpers - plain JavaScript, no dependencies.
 *
 * HOW TO GO LIVE: paste the App Store link below, e.g.
 *   var APP_STORE_URL = "https://apps.apple.com/app/monthbox/id6756750726";
 * Every download button and the "Leave a Review" link then start working.
 * Until then they show "Coming soon to the App Store" instead of a dead link.
 * (Also add the Smart App Banner meta tag in index.html - see the comment there.)
 */
(function () {
  "use strict";

  var APP_STORE_URL = "";

  // Download buttons: <a class="btn" data-app-store-link> ... <span data-label>...</span></a>
  document.querySelectorAll("[data-app-store-link]").forEach(function (button) {
    var label = button.querySelector("[data-label]");

    if (APP_STORE_URL) {
      button.setAttribute("href", APP_STORE_URL);
      button.setAttribute("rel", "noopener");
      button.removeAttribute("aria-disabled");
      if (label) {
        label.innerHTML = "<small>Download on the</small>App Store";
      }
    } else {
      // An <a> without href isn't focusable or clickable - exactly right for "coming soon"
      button.removeAttribute("href");
      button.setAttribute("aria-disabled", "true");
      if (label) {
        label.innerHTML = "<small>Coming soon to the</small>App Store";
      }
    }
  });

  // Links that only make sense once the app is live (e.g. "Leave a Review")
  document.querySelectorAll("[data-requires-app-store]").forEach(function (element) {
    if (APP_STORE_URL) {
      var link = element.querySelector("a[data-review-link]");
      if (link) {
        link.setAttribute("href", APP_STORE_URL + (APP_STORE_URL.indexOf("?") === -1 ? "?" : "&") + "action=write-review");
      }
      element.hidden = false;
    } else {
      element.hidden = true;
    }
  });

  // Keep the copyright year current
  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });
})();
