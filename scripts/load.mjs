// Loads the browser data files into Node without a bundler.
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const root = new URL("..", import.meta.url);
export function load() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const f of ["js/data.js", "js/i18n.js"]) vm.runInContext(readFileSync(new URL(f, root), "utf8"), sandbox, { filename: f });
  return { D: sandbox.window.SB_DATA, I: sandbox.window.SB_I18N, core: require("../js/core.js"), R: require("../js/render.js") };
}
export { root };
