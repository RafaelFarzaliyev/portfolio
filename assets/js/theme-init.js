(function () {
  "use strict";
  var THEME_KEY = "rf-portfolio-theme";
  var theme = null;
  try {
    var stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") theme = stored;
  } catch (e) { /* ignore */ }
  if (!theme) {
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    theme = prefersDark ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
})();
