/* Discussion guides page: language, choosing one guide, printing. */
(function () {
  "use strict";
  var D = window.SB_DATA, I = window.SB_I18N, core = window.SBCore, R = window.SBRender, L = window.SBLang;
  var lang = L.get();
  var $ = function (id) { return document.getElementById(id); };

  function fromHash() {
    var m = /^#guide-([a-z0-9-]+)$/.exec(location.hash);
    return m ? m[1] : "";
  }

  function show(id) {
    Array.prototype.forEach.call(document.querySelectorAll(".guide"), function (el) {
      el.hidden = !!id && el.id !== "guide-" + id;
    });
  }

  function render() {
    var t = I[lang];
    L.apply(lang, t);
    $("think-list").innerHTML = R.list(t.dThink);
    $("fix-list").innerHTML = R.fixList(t);
    $("access-list").innerHTML = R.list(t.dAccess);
    $("online-list").innerHTML = R.list(t.dOnline);
    $("night-list").innerHTML = R.list(t.dNight);
    $("guide-list").innerHTML = R.guides(D.goals, t, lang, core);
    var sel = $("g-select"), current = sel.value || fromHash();
    sel.innerHTML = '<option value="">' + R.esc(t.dAllGuides) + "</option>" + D.goals.map(function (g) {
      return '<option value="' + R.esc(g.id) + '">' + R.esc(g.title[lang]) + "</option>";
    }).join("");
    sel.value = current;
    show(sel.value);
  }

  $("lang").addEventListener("click", function () {
    lang = lang === "en" ? "es" : "en";
    L.save(lang);
    render();
  });
  $("g-select").addEventListener("change", function () {
    var id = this.value;
    show(id);
    if (history.replaceState) history.replaceState(null, "", id ? "#guide-" + id : location.pathname + location.search);
  });
  $("print").addEventListener("click", function () { window.print(); });
  $("guide-picker").addEventListener("submit", function (e) { e.preventDefault(); });
  window.addEventListener("hashchange", function () { $("g-select").value = fromHash(); show(fromHash()); });

  render();
  if (fromHash()) {
    var target = document.getElementById("guide-" + fromHash());
    if (target) target.scrollIntoView();
  }
})();
