// Static checks: CSP hosts, no inline scripts, built pages up to date.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
let fail = 0;
const err = (m) => { console.error("FAIL " + m); fail++; };
for (const f of ["index.html", "discuss.html"]) {
  const h = readFileSync(f, "utf8");
  if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(h)) err(`${f}: inline <script> (CSP forbids it)`);
  const csp = /Content-Security-Policy" content="([^"]+)"/.exec(h);
  if (!csp) err(`${f}: missing CSP`);
  else if (/script-src[^;]*'unsafe-inline'/.test(csp[1])) err(`${f}: script-src must not allow 'unsafe-inline'`);
  if (!/<html lang="en">/.test(h)) err(`${f}: needs lang attribute`);
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) err(`${f}: img without alt`);
}
const before = ["index.html", "discuss.html", "data/scoreboard.csv", "data/scoreboard.json"].map((f) => readFileSync(f, "utf8"));
execFileSync("node", ["scripts/build.mjs"]);
const after = ["index.html", "discuss.html", "data/scoreboard.csv", "data/scoreboard.json"].map((f) => readFileSync(f, "utf8"));
if (before.some((b, i) => b !== after[i])) err("built files were out of date; run `npm run build` and commit");
if (fail) process.exit(1);
console.log("checks passed");
