const test = require("node:test");
const assert = require("node:assert");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");
const core = require("../js/core.js");

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ["js/data.js", "js/i18n.js"]) vm.runInContext(readFileSync(f, "utf8"), sandbox);
const D = sandbox.window.SB_DATA, I = sandbox.window.SB_I18N;
const BILINGUAL = ["title", "goal", "latestText", "why", "leftBehind", "atWork"];

test("every goal has both languages, sources, a checked date, and a guide", () => {
  const ids = new Set();
  for (const g of D.goals) {
    assert.ok(!ids.has(g.id), `duplicate id ${g.id}`); ids.add(g.id);
    assert.match(g.id, /^[a-z0-9-]+$/);
    for (const k of BILINGUAL) {
      assert.ok(g[k] && g[k].en && g[k].es, `${g.id}: ${k} needs en and es`);
    }
    for (const k of ["note", "statusReason"]) if (g[k]) assert.ok(g[k].en && g[k].es, `${g.id}: ${k}`);
    if (g.citySays && g.citySays.text) assert.ok(g.citySays.text.en && g.citySays.text.es, `${g.id}: citySays`);
    assert.strictEqual(g.possibilities.length, 3, `${g.id}: three possibilities`);
    assert.ok(g.questions.length >= 2, `${g.id}: questions`);
    for (const p of [...g.possibilities, ...g.questions]) assert.ok(p.en && p.es, `${g.id}: possibility/question`);
    assert.ok(g.sources.length > 0, `${g.id}: sources`);
    for (const s of g.sources) assert.match(s.url, /^https:\/\//, `${g.id}: https source`);
    assert.match(g.checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(I.en.category[g.category] && I.es.category[g.category], `${g.id}: category label`);
    assert.ok(Number.isInteger(g.deadline));
    assert.ok(I.en.fixTrack[g.fixTrack] && I.es.fixTrack[g.fixTrack], `${g.id}: fixTrack`);
    if (g.status) {
      assert.ok(core.STATUSES.includes(g.status));
      assert.ok(g.statusReason, `${g.id}: fixed status needs a reason`);
    } else {
      assert.ok(g.measures && g.measures.length, `${g.id}: needs measures or a status`);
      for (const m of g.measures) assert.ok(m.label.en && m.label.es);
    }
  }
});

test("interface strings exist in both languages", () => {
  const en = Object.keys(I.en).sort(), es = Object.keys(I.es).sort();
  assert.deepStrictEqual(en, es);
  for (const k of en) {
    if (Array.isArray(I.en[k])) assert.strictEqual(I.en[k].length, I.es[k].length, k);
    if (I.en[k] && typeof I.en[k] === "object" && !Array.isArray(I.en[k])) assert.deepStrictEqual(Object.keys(I.en[k]).sort(), Object.keys(I.es[k]).sort(), k);
  }
  for (const s of core.STATUSES) assert.ok(I.en.status[s] && I.es.status[s], s);
});

test("identity-first language", () => {
  const text = readFileSync("js/data.js", "utf8") + readFileSync("js/i18n.js", "utf8") + readFileSync("index.html", "utf8") + readFileSync("discuss.html", "utf8");
  assert.ok(!/people with disabilities/i.test(text), "use 'Disabled people'");
  assert.ok(!/personas con discapacidad/i.test(text), "use 'personas discapacitadas'");
});
