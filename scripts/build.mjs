// Writes the English scoreboard into index.html and discuss.html (so the pages read
// without JavaScript and in link previews), and exports data/scoreboard.csv and .json.
// Run after any change to js/data.js, js/i18n.js, or js/render.js: `npm run build`.
import { readFileSync, writeFileSync } from "node:fs";
import { load, root } from "./load.mjs";
const { D, I, core, R } = load();
const t = I.en;

function between(html, tag, content) {
  const re = new RegExp(`<!--${tag}-->[\\s\\S]*?<!--/${tag}-->`);
  if (!re.test(html)) throw new Error(`marker ${tag} missing`);
  return html.replace(re, `<!--${tag}-->${content}<!--/${tag}-->`);
}

const idx = new URL("index.html", root);
let html = readFileSync(idx, "utf8");
html = between(html, "LS", R.linescore(core.summarize(D.goals), D.goals.length, t));
html = between(html, "CARDS", R.cards(D.goals, t, "en", core));
html = html.replace(/<time id="checked" datetime="[^"]*">[^<]*<\/time>/, `<time id="checked" datetime="${D.meta.checked}">${D.meta.checked}</time>`);
writeFileSync(idx, html);

const dis = new URL("discuss.html", root);
let d = readFileSync(dis, "utf8");
d = between(d, "THINK", R.list(t.dThink));
d = between(d, "FIX", R.fixList(t));
d = between(d, "ACCESS", R.list(t.dAccess));
d = between(d, "ONLINE", R.list(t.dOnline));
d = between(d, "NIGHT", R.list(t.dNight));
d = between(d, "GUIDES", R.guides(D.goals, t, "en", core));
writeFileSync(dis, d);

writeFileSync(new URL("data/scoreboard.csv", root), core.toCSV(D.goals, "en"));
const out = {
  title: "Philly 2050 Scoreboard",
  license: "CC BY 4.0 (credit: Philly 2050 Scoreboard)",
  checked: D.meta.checked,
  method: "https://github.com/meyeringn/philly-2050-scoreboard/blob/main/METHODOLOGY.md",
  goals: D.goals.map((g) => ({ ...g, scoreboardCheck: core.checkGoal(g).status, parts: core.checkGoal(g).parts.map((p) => ({ label: p.measure.label.en, needed: p.needed, actual: p.actual, status: p.status })) }))
};
writeFileSync(new URL("data/scoreboard.json", root), JSON.stringify(out, null, 2) + "\n");
console.log(`built ${D.goals.length} goals`);
