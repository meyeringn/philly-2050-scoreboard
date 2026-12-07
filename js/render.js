/* Philly 2050 Scoreboard: HTML string templates.
   Used in the browser (window.SBRender) and by scripts/build.mjs, which writes the
   English version into index.html and discuss.html so the pages read without JavaScript. */
(function (root) {
  "use strict";

  var ICON = { on_track: "▲", behind: "▼", mixed: "◆", in_progress: "→", done: "★", not_reported: "?", cannot_check: "…" };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function fill(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ""; });
  }
  function fmt(n, lang) {
    return Number(n).toLocaleString(lang === "es" ? "es-US" : "en-US", { maximumFractionDigits: 1 });
  }

  function badge(status, t) {
    return '<span class="badge badge--' + esc(status) + '"><span class="badge__icon" aria-hidden="true">' +
      ICON[status] + "</span> " + esc(t.status[status]) + "</span>";
  }

  function meter(part, t, lang) {
    var m = part.measure;
    var needed = part.needed, actual = part.actual;
    var shown = Math.max(0, Math.min(actual, 100));
    return '<div class="line">' +
      '<p class="line__label">' + esc(m.label[lang]) + "</p>" +
      '<div class="line__nums">' +
        '<div class="num"><span class="num__k">' + esc(fill(t.needed, { year: m.latestYear })) + '</span>' +
          '<span class="num__v">' + fmt(needed, lang) + '%</span><span class="num__u">' + esc(t.ofTheWay) + "</span></div>" +
        '<div class="num num--actual"><span class="num__k">' + esc(t.reported) + " (" + m.latestYear + ')</span>' +
          '<span class="num__v">' + fmt(actual, lang) + '%</span><span class="num__u">' + esc(t.ofTheWay) + "</span></div>" +
      "</div>" +
      '<div class="track" aria-hidden="true"><span class="track__fill track__fill--' + esc(part.status) + '" style="width:' + shown + '%"></span>' +
        '<span class="track__mark" style="left:' + Math.max(0, Math.min(needed, 100)) + '%"></span></div>' +
    "</div>";
  }

  function sourcesList(g, t) {
    return '<ul class="sources">' + (g.sources || []).map(function (s) {
      return '<li><a href="' + esc(s.url) + '">' + esc(s.title) + "</a> <span class=\"src-meta\">" + esc(s.publisher) + ", " + esc(s.date) + "</span></li>";
    }).join("") + "</ul>" +
      '<p class="checked">' + esc(t.checked) + ": " + esc(g.checked) + "</p>";
  }

  function card(g, t, lang, core) {
    var c = core.checkGoal(g);
    var city = g.citySays && g.citySays.rating ? t.cityRating[g.citySays.rating] : t.noCityRating;
    var html = '<article class="card" id="' + esc(g.id) + '" data-status="' + esc(c.status) + '" data-category="' + esc(g.category) + '">' +
      '<p class="card__meta"><span>' + esc(t.category[g.category]) + "</span><span>" + esc(fill(t.due, { year: g.deadline })) + "</span></p>" +
      '<h3 class="card__title">' + esc(g.title[lang]) + "</h3>" +
      '<p class="card__goal">' + esc(g.goal[lang]) + "</p>" +
      (g.fixTrack ? '<p class="fix"><span class="fix__k">' + esc(t.fixList) + ":</span> " + esc(t.fixTrack[g.fixTrack]) + "</p>" : "") +
      '<dl class="readings">' +
        '<div><dt>' + esc(t.ourCheck) + "</dt><dd>" + badge(c.status, t) + "</dd></div>" +
        '<div><dt>' + esc(t.citySays) + '</dt><dd class="city">' + esc(city) + "</dd></div>" +
      "</dl>";
    if (c.parts.length) {
      html += c.parts.map(function (p) { return meter(p, t, lang); }).join("");
    } else if (g.statusReason) {
      html += '<p class="reason">' + esc(g.statusReason[lang]) + "</p>";
    }
    html += '<p class="latest"><strong>' + esc(t.latest) + ":</strong> " + esc(g.latestText[lang]) + "</p>";
    if (g.citySays && g.citySays.text) html += '<p class="citytext">' + esc(g.citySays.text[lang]) + "</p>";
    if (g.note) html += '<p class="note"><strong>' + esc(t.note) + ":</strong> " + esc(g.note[lang]) + "</p>";
    html += "<details><summary>" + esc(t.details) + "</summary>" +
      "<h4>" + esc(t.why) + "</h4><p>" + esc(g.why[lang]) + "</p>" +
      "<h4>" + esc(t.leftBehind) + "</h4><p>" + esc(g.leftBehind[lang]) + "</p>" +
      "<h4>" + esc(t.atWork) + "</h4><p>" + esc(g.atWork[lang]) + "</p>" +
      "<h4>" + esc(t.sources) + "</h4>" + sourcesList(g, t) +
      "</details>" +
      '<p class="card__discuss"><a href="discuss.html#guide-' + esc(g.id) + '">' + esc(t.discussLink) + " →</a></p>" +
      "</article>";
    return html;
  }

  function cards(goals, t, lang, core) {
    return goals.map(function (g) { return card(g, t, lang, core); }).join("");
  }

  function linescore(counts, total, t) {
    var order = ["on_track", "behind", "mixed", "in_progress", "done", "not_reported", "cannot_check"];
    return '<ul class="linescore">' + order.map(function (s) {
      return '<li class="ls ls--' + s + '"><span class="ls__n">' + counts[s] + '</span><span class="ls__k"><span aria-hidden="true">' + ICON[s] + "</span> " + esc(t.status[s]) + "</span></li>";
    }).join("") + "</ul>" +
      '<p class="scoreline">' + esc(fill(t.scoreLine, { total: total, notrep: counts.not_reported })) + "</p>";
  }

  function guide(g, t, lang, core) {
    var c = core.checkGoal(g);
    var nums = c.parts.length
      ? "<ul>" + c.parts.map(function (p) {
          return "<li>" + esc(p.measure.label[lang]) + ": " + esc(fill(t.needed, { year: p.measure.latestYear })) + " " + fmt(p.needed, lang) + "% " + esc(t.ofTheWay) +
            "; " + esc(t.reported.toLowerCase()) + " " + fmt(p.actual, lang) + "%.</li>";
        }).join("") + "</ul>"
      : "";
    return '<article class="guide" id="guide-' + esc(g.id) + '">' +
      '<p class="card__meta"><span>' + esc(t.category[g.category]) + "</span><span>" + esc(fill(t.due, { year: g.deadline })) + "</span></p>" +
      "<h2>" + esc(g.title[lang]) + "</h2>" +
      (g.fixTrack ? '<p class="fix fix--guide"><strong>' + esc(t.fixList) + ": " + esc(t.fixTrack[g.fixTrack]) + ".</strong> " + esc(t.fixTrackWhy[g.fixTrack]) + "</p>" : "") +
      "<h3>" + esc(t.gGoal) + "</h3><p>" + esc(g.goal[lang]) + "</p>" +
      "<h3>" + esc(t.gNumbers) + "</h3><p>" + badge(c.status, t) + "</p>" + nums +
      "<p>" + esc(g.latestText[lang]) + "</p>" +
      (g.citySays && g.citySays.text ? "<p>" + esc(g.citySays.text[lang]) + "</p>" : "") +
      "<h3>" + esc(t.gLeftBehind) + '</h3><p class="prompt">' + esc(t.gLeftBehindSub) + "</p><p>" + esc(g.leftBehind[lang]) + "</p>" +
      "<h3>" + esc(t.gPossibilities) + "</h3><p class=\"prompt\">" + esc(t.gPossPrompt) + "</p>" +
      "<ol>" + g.possibilities.map(function (p) { return "<li>" + esc(p[lang]) + "</li>"; }).join("") + "</ol>" +
      '<p class="eco">' + esc(t.gEco) + "</p>" +
      "<h3>" + esc(t.gQuestions) + "</h3><ul>" + g.questions.map(function (q) { return "<li>" + esc(q[lang]) + "</li>"; }).join("") + "</ul>" +
      "<h3>" + esc(t.gWork) + "</h3><p>" + esc(g.atWork[lang]) + "</p>" +
      "<h3>" + esc(t.sources) + "</h3>" + sourcesList(g, t) +
      "</article>";
  }

  function guides(goals, t, lang, core) {
    return goals.map(function (g) { return guide(g, t, lang, core); }).join("");
  }

  function fixList(t) {
    return ["plan_with_us", "alert_everyone", "life_without_car", "power_people", "design_access"].map(function (k) {
      return "<li><strong>" + esc(t.fixTrack[k]) + ".</strong> " + esc(t.fixTrackWhy[k]) + "</li>";
    }).join("");
  }

  function list(items) {
    return items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
  }

  var api = { esc: esc, fill: fill, card: card, cards: cards, linescore: linescore, guide: guide, guides: guides, list: list, fixList: fixList, ICON: ICON };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SBRender = api;
})(typeof window !== "undefined" ? window : this);
