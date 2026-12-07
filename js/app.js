/* Scoreboard page: language, filters, and re-rendering. */
(function () {
  "use strict";
  var D = window.SB_DATA, I = window.SB_I18N, core = window.SBCore, R = window.SBRender, L = window.SBLang;
  var lang = L.get();
  var $ = function (id) { return document.getElementById(id); };

  function options(select, entries, t) {
    var current = select.value;
    select.innerHTML = '<option value="">' + R.esc(t.all) + "</option>" + entries.map(function (e) {
      return '<option value="' + R.esc(e[0]) + '">' + R.esc(e[1]) + "</option>";
    }).join("");
    select.value = current;
  }

  function renderFilters(t) {
    var counts = core.summarize(D.goals);
    var used = core.STATUSES.filter(function (s) { return counts[s] > 0; });
    options($("f-status"), used.map(function (s) { return [s, t.status[s] + " (" + counts[s] + ")"]; }), t);
    var cats = [];
    D.goals.forEach(function (g) { if (cats.indexOf(g.category) < 0) cats.push(g.category); });
    options($("f-cat"), cats.map(function (c) { return [c, t.category[c]]; }), t);
  }

  function applyFilters(t) {
    var s = $("f-status").value, c = $("f-cat").value, shown = 0;
    Array.prototype.forEach.call(document.querySelectorAll(".card"), function (el) {
      var ok = (!s || el.getAttribute("data-status") === s) && (!c || el.getAttribute("data-category") === c);
      el.hidden = !ok;
      if (ok) shown += 1;
    });
    $("showing").textContent = R.fill(t.showing, { n: shown, total: D.goals.length });
  }

  function render() {
    var t = I[lang];
    L.apply(lang, t);
    var counts = core.summarize(D.goals);
    $("linescore").innerHTML = R.linescore(counts, D.goals.length, t);
    $("cards").innerHTML = R.cards(D.goals, t, lang, core);
    $("pilots").textContent = D.meta.pilotsConfirmed
      ? R.fill(t.aboutPilotsConfirmed, { pilots: D.meta.pilots.join(lang === "es" ? " y " : " and ") })
      : t.aboutPilotsPending;
    renderFilters(t);
    applyFilters(t);
  }

  $("lang").addEventListener("click", function () {
    lang = lang === "en" ? "es" : "en";
    L.save(lang);
    render();
  });
  $("f-status").addEventListener("change", function () { applyFilters(I[lang]); });
  $("f-cat").addEventListener("change", function () { applyFilters(I[lang]); });
  $("filters").addEventListener("submit", function (e) { e.preventDefault(); });

  render();
})();
