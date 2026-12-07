const test = require("node:test");
const assert = require("node:assert");
const core = require("../js/core.js");

test("straight line: on pace counts as on track", () => {
  const r = core.checkMeasure({ kind: "reduction_pct", baseline: 0, baselineYear: 2000, target: 100, latest: 50, latestYear: 2010 }, 2020);
  assert.strictEqual(r.status, "on_track");
  assert.strictEqual(r.needed, 50);
  assert.strictEqual(r.actual, 50);
});

test("straight line: below the line is behind", () => {
  const r = core.checkMeasure({ kind: "reduction_pct", baseline: 0, baselineYear: 2006, target: 100, latest: 31, latestYear: 2022 }, 2050);
  assert.strictEqual(r.status, "behind");
  assert.strictEqual(r.needed, 36.4);
});

test("reduction in absolute units", () => {
  const r = core.checkMeasure({ kind: "reduction", baseline: 219306, baselineYear: 2006, target: 109653, latest: 112057, latestYear: 2024 }, 2030);
  assert.strictEqual(r.status, "on_track");
  assert.strictEqual(r.needed, 75);
  assert.strictEqual(r.actual, 97.8);
});

test("share measures start from their own baseline", () => {
  const r = core.checkMeasure({ kind: "share", baseline: 6, baselineYear: 2016, target: 100, latest: 30, latestYear: 2024 }, 2030);
  assert.strictEqual(r.status, "behind");
  assert.strictEqual(r.actual, 25.5);
});

test("missing year or baseline can't be checked", () => {
  assert.strictEqual(core.checkMeasure({ kind: "reduction_pct", baseline: 0, baselineYear: 2019, target: 45, latest: 10 }, 2030).status, "cannot_check");
  assert.strictEqual(core.checkMeasure(null, 2030).status, "cannot_check");
});

test("two measures that disagree make a goal mixed", () => {
  const g = { deadline: 2030, measures: [
    { kind: "reduction", baseline: 100, baselineYear: 2016, target: 80, latest: 99, latestYear: 2024 },
    { kind: "reduction", baseline: 100, baselineYear: 2016, target: 80, latest: 81, latestYear: 2024 }
  ] };
  assert.strictEqual(core.checkGoal(g).status, "mixed");
});

test("a fixed status wins over measures", () => {
  assert.strictEqual(core.checkGoal({ status: "done", deadline: 2025 }).status, "done");
});

test("CSV quotes every field", () => {
  const csv = core.toCSV([{ id: "a", category: "c", goal: { en: 'Say "hi", ok' }, deadline: 2030, status: "done", checked: "2026-12-07", sources: [] }]);
  assert.match(csv, /"Say ""hi"", ok"/);
});
