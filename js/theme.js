// INFO: created by claude, 2026-12-07 ~13:30.
// Light/dark theme. Loaded in <head> (not a module) so the page never flashes the wrong theme.
// The only thing stored is the word "light" or "dark" in this browser (localStorage), so the
// choice survives moving between pages. No health data is ever stored.
(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage blocked: fall back to system */ }
  // INFO: edit claude 2026-12-07 ~19:20: default is light; dark only if the reader picked it
  document.documentElement.dataset.theme = saved === "dark" ? "dark" : "light";
  window.setTheme = function (t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) { /* ignore */ }
  };
})();
