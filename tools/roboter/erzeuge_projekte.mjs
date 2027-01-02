// Schreibt die EV3-Projekte des Lernpfads „Helfer im Alltag“ ins Buch:
//   node tools/roboter/erzeuge_projekte.mjs
import fs from "node:fs";
import { projekte, projekt } from "./projekte.mjs";

for (const p of projekte.filter((p) => p.ort)) {
  const ordner = new URL(`../../book/mittelstufe/roboter/${p.ort}/${p.name}/`, import.meta.url);
  fs.mkdirSync(ordner, { recursive: true });
  fs.writeFileSync(new URL("main.blocks", ordner), JSON.stringify(projekt(p.welt, p.bauen), null, 1) + "\n");
  console.log(`${p.ort}/${p.name}/main.blocks`);
}
