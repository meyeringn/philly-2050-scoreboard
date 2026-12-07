/* Philly 2050 Scoreboard: pure logic. No DOM, no network.
   Works in the browser (window.SBCore) and in Node tests (module.exports). */
(function (root) {
  "use strict";

  var STATUSES = ["on_track", "behind", "mixed", "in_progress", "done", "not_reported", "cannot_check"];

  function round1(n) { return Math.round(n * 10) / 10; }

  /* Straight-line check for one measure.
     kind "reduction": baseline and latest are amounts (tons, MWh); target is the amount to reach.
     kind "reduction_pct": baseline is 0, latest is % already cut, target is % to cut.
     kind "share": baseline, latest and target are percentages of a whole (e.g. % renewable).
     Returns { status, needed, actual, unit } where needed/actual are % of the way to the target. */
  function checkMeasure(m, deadline) {
    if (!m || m.latest == null || m.latestYear == null || m.baselineYear == null) {
      return { status: "cannot_check", needed: null, actual: null };
    }
    var span = deadline - m.baselineYear;
    if (span <= 0) return { status: "cannot_check", needed: null, actual: null };
    var elapsed = Math.min(Math.max(m.latestYear - m.baselineYear, 0), span);
    var neededFrac = elapsed / span;
    var actualFrac;
    if (m.kind === "reduction") {
      actualFrac = (m.baseline - m.latest) / (m.baseline - m.target);
    } else if (m.kind === "reduction_pct" || m.kind === "share") {
      actualFrac = (m.latest - m.baseline) / (m.target - m.baseline);
    } else {
      return { status: "cannot_check", needed: null, actual: null };
    }
    var status = actualFrac >= 1 ? "on_track" : (actualFrac + 1e-9 >= neededFrac ? "on_track" : "behind");
    return {
      status: status,
      needed: round1(neededFrac * 100),
      actual: round1(Math.min(actualFrac, 9.99) * 100)
    };
  }

  /* Status for a whole goal. A goal either has measures (checked by straight line)
     or a fixed status with a reason (milestones, missing data). */
  function checkGoal(goal) {
    if (goal.status) {
      return { status: goal.status, parts: [] };
    }
    var parts = (goal.measures || []).map(function (m) {
      var r = checkMeasure(m, goal.deadline);
      r.measure = m;
      return r;
    });
    if (!parts.length) return { status: "not_reported", parts: [] };
    var kinds = parts.map(function (p) { return p.status; });
    var unique = kinds.filter(function (k, i) { return kinds.indexOf(k) === i; });
    var status = unique.length === 1 ? unique[0] : (unique.indexOf("cannot_check") > -1 ? "cannot_check" : "mixed");
    return { status: status, parts: parts };
  }

  function summarize(goals) {
    var counts = {};
    STATUSES.forEach(function (s) { counts[s] = 0; });
    goals.forEach(function (g) { counts[checkGoal(g).status] += 1; });
    return counts;
  }

  /* CSV with a header row; every field quoted. */
  function toCSV(goals, lang) {
    lang = lang || "en";
    var rows = [["id", "category", "goal", "deadline", "scoreboard_check", "city_says", "latest", "latest_year", "needed_pct_of_way", "actual_pct_of_way", "checked", "sources"]];
    goals.forEach(function (g) {
      var c = checkGoal(g);
      var first = c.parts[0] || {};
      rows.push([
        g.id, g.category, g.goal[lang], g.deadline, c.status,
        g.citySays ? g.citySays.rating : "",
        g.latestText ? g.latestText[lang] : "",
        g.latestYear || (first.measure ? first.measure.latestYear : ""),
        first.needed == null ? "" : first.needed,
        first.actual == null ? "" : first.actual,
        g.checked,
        (g.sources || []).map(function (s) { return s.url; }).join(" ")
      ]);
    });
    return rows.map(function (r) {
      return r.map(function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\n") + "\n";
  }

  var api = { STATUSES: STATUSES, checkMeasure: checkMeasure, checkGoal: checkGoal, summarize: summarize, toCSV: toCSV };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SBCore = api;
})(typeof window !== "undefined" ? window : this);
