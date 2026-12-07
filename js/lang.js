/* Language choice, shared by both pages. ?lang=es wins, then a saved choice, then English. */
(function () {
  "use strict";
  var KEY = "sb-lang";

  function get() {
    var q = /[?&]lang=(en|es)\b/.exec(location.search);
    if (q) return q[1];
    try { var s = localStorage.getItem(KEY); if (s === "en" || s === "es") return s; } catch (e) { /* storage blocked */ }
    return "en";
  }
  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* storage blocked */ }
  }
  /* Fill every [data-i] element with its string. */
  function apply(lang, t) {
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i]"), function (el) {
      var v = t[el.getAttribute("data-i")];
      if (typeof v === "string") el.textContent = v;
    });
    var b = document.getElementById("lang");
    if (b) {
      b.textContent = t.langButton;
      b.setAttribute("aria-label", t.langButtonLabel);
      b.setAttribute("lang", lang === "en" ? "es" : "en");
    }
  }
  window.SBLang = { get: get, save: save, apply: apply };
})();
