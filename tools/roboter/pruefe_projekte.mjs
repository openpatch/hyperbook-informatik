// Lässt alle EV3-Projekte im Simulator von Codebude laufen, auch die Lösungen:
//   node tools/roboter/pruefe_projekte.mjs ../codebude [--text]
// Der erste Parameter ist ein Klon von https://github.com/openpatch/codebude.
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { projekte, projekt } from "./projekte.mjs";

const quelle = pathToFileURL(path.resolve(process.argv[2] ?? "../codebude", "packages/ev3/src") + path.sep);
const lade = (datei) => import(new URL(datei, quelle));
const { compile } = await lade("compiler.js");
const { Machine } = await lade("machine.js");
const { Robot } = await lade("robot.js");
const { readProject } = await lade("project.js");
const { definitions } = await lade("blocks.js");
const worte = Object.fromEntries(definitions(true).map((d) => [d.type, d]));

// Ein Programm als Text, in den Worten der deutschen Blöcke.
function alsText(b, tiefe = 0) {
  if (!b) return "";
  const d = worte[b.type], unten = [];
  let zeile = d.message0.replace(/%(\d+)/g, (_, n) => {
    const a = d.args0[n - 1];
    if (a.type === "field_image" || a.type === "input_dummy" || a.type === "input_end_row") return "";
    if (a.type === "input_statement") { unten.push(alsText(b.inputs?.[a.name]?.block, tiefe + 1)); return "\u0000"; }
    if (a.type === "input_value") { const i = b.inputs?.[a.name]; return i?.block ? `(${alsText(i.block)})` : `${i?.shadow?.fields.NUM ?? "?"}`; }
    const f = b.fields?.[a.name];
    if (a.type === "field_dropdown") return a.options.find((o) => o[1] === f)?.[0] ?? f;
    return typeof f === "object" ? f.id : f;
  }).replace(/%%/g, "%").replace(/ +/g, " ").trim();
  const e = "    ".repeat(tiefe);
  zeile = zeile.split("\u0000").map((s, i) => (s.trim() ? e + s.trim() + "\n" : "") + (unten[i] ?? "")).join("");
  return (d.output ? zeile.trim() : zeile) + (b.next ? alsText(b.next.block, tiefe) : "");
}

function pruefe(p) {
  const roh = projekt(p.welt, p.bauen), { bytes, problems } = compile(readProject(JSON.stringify(roh)));
  if (problems.length) return { gut: false, bericht: `FEHLER ${p.name} ${JSON.stringify(problems)}` };
  const robot = new Robot(readProject(JSON.stringify(roh))), merk = new Set();
  robot.begin();
  const maschine = new Machine(bytes, robot, () => 0.5);
  let ms = 0;
  for (; ms < p.zeit * 1000 && !maschine.isOver; ms++) { maschine.turn(); robot.step(1); if (ms % 20 === 0) p.merke?.(robot, merk); }
  const gut = p.pruefe(robot, maschine.isOver, merk);
  let bericht = (gut ? "ok    " : "FEHLER") + " " + p.name.padEnd(28) + ` ${ms / 1000}s zuende=${maschine.isOver} x=${robot.x.toFixed(1)} y=${robot.y.toFixed(1)} w=${robot.angle.toFixed(0)} gefallen=${robot.hasFallen} fest=${robot.isStuck} [${robot.display.shown.map((l) => l.text)}] ${[...merk]}`;
  if (process.argv.includes("--text")) bericht += "\n" + roh.blocks.blocks.blocks.map((b) => alsText(b)).join("\n");
  return { gut, bericht };
}

// Jedes Projekt läuft in einem eigenen Faden, höchstens halb so viele wie Prozessorkerne.
if (isMainThread) {
  const ergebnisse = [];
  let naechstes = 0;
  const arbeite = async () => {
    while (naechstes < projekte.length) {
      const i = naechstes++;
      ergebnisse[i] = await new Promise((fertig, fehler) => new Worker(new URL(import.meta.url), { argv: process.argv.slice(2), workerData: i }).once("message", fertig).once("error", fehler));
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.floor(os.availableParallelism() / 2)) }, arbeite));
  for (const e of ergebnisse) console.log(e.bericht);
  process.exitCode = ergebnisse.every((e) => e.gut) ? 0 : 1;
} else parentPort.postMessage(pruefe(projekte[workerData]));
