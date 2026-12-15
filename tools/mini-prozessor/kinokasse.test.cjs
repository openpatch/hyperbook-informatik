// node --test tools/mini-prozessor/kinokasse.test.cjs
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const lese = datei => fs.readFileSync(path.resolve(__dirname, "../..", datei), "utf8");
const aufgabe = lese("book/mittelstufe/rechner/04-software/02-prozessor.md").split("## Wahlaufgabe")[1];
const programme = Array.from(aufgabe.matchAll(/```text\n([\s\S]*?)\n```/g), m => m[1].split("\n"));
const daten = aufgabe.match(/speicher="([^"]+)"/)[1].split(";").map(Number);
let Rechner;
const kontext = {
  HTMLElement: class {},
  customElements: { define(name, klasse) { Rechner = klasse; } },
};
vm.runInNewContext(lese("public/wc/mini-prozessor.js"), kontext);

function pruefe(stufe, eingaben, soll) {
  // Den Befehlszyklus ohne Browser mit den Beispielen aus dem Buch ausführen.
  const cpu = Object.create(Rechner.prototype);
  const speicher = Object.assign([...daten], eingaben);
  const code = programme[stufe - 1].map(text => kontext.mpUebersetze(text, speicher.length));
  assert.equal(code.length, [4, 6, 9][stufe - 1]);
  Object.assign(speicher, code);
  Object.assign(cpu, {
    speicher, zeilen: speicher, phase: 0, schritte: 0, bz: 0, akku: 0,
    pause() {}, anzeigen() {},
  });
  while (!cpu.ende && cpu.schritte < 300) cpu.schritt();
  assert.equal(cpu.br, 0);
  assert.equal(cpu.ende, true);
  assert.equal(cpu.speicher[15], soll);
}

test("Stufe 1 – zwei Karten", () => {
  pruefe(1, {}, 10);
  pruefe(1, {12: 7}, 14);
});

test("Stufe 2 – Rückgeld", () => {
  pruefe(2, {}, 5);
  pruefe(2, {11: 50, 12: 8}, 26);
});

test("Stufe 3 – null bis zehn Karten", () => {
  for (let anzahl = 0; anzahl <= 10; anzahl++) {
    pruefe(3, {13: anzahl}, 5 * anzahl);
  }
});

test("Der bedingte Sprung belegt ein Byte mit fünf Adressbits", () => {
  assert.equal(kontext.mpUebersetze("SPRINGE BEI NULL 8", 16), 0b11001000);
  assert.equal(kontext.mpUebersetze("springe bei null 31", 32), 0b11011111);
  assert.throws(() => kontext.mpUebersetze("SPRINGE BEI NULL 16", 16));
});
