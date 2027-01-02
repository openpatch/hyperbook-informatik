// Alle EV3-Projekte des Lernpfads „Helfer im Alltag“. `ort` ist der Ordner im Buch;
// Projekte ohne `ort` sind Lösungen. Sie werden nur geprüft und stehen im Buch als Text.
import * as B from "./bloecke.mjs";
const { start, definiere, rufe, tempo, fahreFuer, lenkeFuer, fahreLos, halte, warteBis, warte, immer, mal, bis, falls, stoppe, text, zeige, licht, ton, abstand, helligkeit, istAbstand, istHell, istFarbe, gedrueckt, winkel, winkelNull, rechne, vergleiche, oder, setze, aendere, hole, projekt } = B;

const RECHTS = () => definiere("rechts drehen", winkelNull(), tempo(15), fahreLos(100), warteBis(vergleiche(winkel(), "GT", 87)), halte(), warte(0.2));
const LINKS = () => definiere("links drehen", winkelNull(), tempo(15), fahreLos(-100), warteBis(vergleiche(winkel(), "LT", -87)), halte(), warte(0.2));
const ZURWAND = () => definiere("bis zur Wand", tempo(30), fahreLos(), warteBis(istAbstand("LT", 8)), halte());
// merkt sich, ob der Roboter länger als zwei Sekunden festhängt
const klemmt = (r, m) => { r.seit = r.isStuck ? r.seit ?? r.now : undefined; if (r.now - r.seit > 2000) m.add("klemmt"); };
const auf = (r, x, y, d = 6) => Math.hypot(r.x - x, r.y - y) < d;

export const projekte = [
  { name: "erste-fahrt", ort: "01-messen-entscheiden-handeln", welt: "empty", zeit: 10, pruefe: (r) => r.y < 35 && r.y > 25,
    bauen: () => [start(tempo(30), fahreFuer(20))] },
  { name: "quadrat (Lösung)", welt: "empty", zeit: 60, pruefe: (r) => auf(r, 80, 50, 3) && r.trail.length > 80,
    bauen: () => [start(tempo(20), mal(4, fahreFuer(25), lenkeFuer(100, 193, "degrees", 20)))] },
  { name: "sensoren-anzeigen", ort: "01-messen-entscheiden-handeln", welt: "colours", zeit: 5, pruefe: (r) => r.display.shown.length > 0,
    bauen: () => [start(immer(zeige(abstand(), 1), zeige(helligkeit(), 3), zeige(winkel(), 5), warte(0.1)))] },

  { name: "vor-der-kiste", ort: "02-steuern", welt: "table", zeit: 15, pruefe: (r, o) => o && !r.isStuck && r.x > 50 && r.x < 68,
    bauen: () => [start(tempo(30), fahreLos(), warteBis(istAbstand("LT", 15)), halte(), ton(440, 0.3))] },
  { name: "tischkante", ort: "02-steuern", welt: "table", zeit: 15, pruefe: (r) => r.hasFallen,
    bauen: () => [start(tempo(30), lenkeFuer(100, 193, "degrees", 20), fahreLos(), warte(4), halte())] },
  { name: "tischkante (Lösung)", welt: "table", zeit: 15, pruefe: (r, o) => o && !r.hasFallen && r.y > 80,
    bauen: () => [start(tempo(30), lenkeFuer(100, 193, "degrees", 20), fahreLos(), warteBis(istHell("LT", 10)), halte())] },
  { name: "farben-melden", ort: "02-steuern", welt: "colours", zeit: 30, pruefe: (r, o) => o && r.x < 130,
    bauen: () => [start(tempo(15), fahreLos(), immer(falls(istFarbe("red"), [halte(), licht("red"), ton(220, 0.5), stoppe()])))] },
  { name: "farben-melden (Lösung)", welt: "colours", zeit: 30, merke: (r, m) => m.add(r.led), pruefe: (r, o, m) => o && m.size >= 3,
    bauen: () => [start(tempo(15), fahreLos(), immer(falls(istFarbe("red"), [halte(), licht("red"), ton(220, 0.5), stoppe()]), falls(istFarbe("yellow"), [licht("orange")], [licht("green")])))] },
  { name: "patrouille (Lösung)", welt: "table", zeit: 60, merke: klemmt, pruefe: (r, o, m) => !r.hasFallen && r.trail.length > 150 && !m.has("klemmt"),
    bauen: () => [start(tempo(25), immer(fahreLos(), warteBis(oder(istHell("LT", 10), oder(istAbstand("LT", 12), gedrueckt()))), halte(), fahreFuer(12, "cm", 0, "back"), lenkeFuer(100, 240, "degrees", 25)))] },
  { name: "linie", ort: "02-steuern", welt: "line", zeit: 40, merke: (r, m) => m.add(Math.round(Math.atan2(r.y - 45, r.x - 70) * 4 / Math.PI)), pruefe: (r, o, m) => m.size >= 8,
    bauen: () => [start(tempo(30), immer(falls(istHell("LT", 45), [fahreLos(-25)], [fahreLos(25)]), warte(0.05)))] },
  { name: "linie-sanft (Lösung)", welt: "line", zeit: 40, merke: (r, m) => m.add(Math.round(Math.atan2(r.y - 45, r.x - 70) * 4 / Math.PI)), pruefe: (r, o, m) => m.size >= 8,
    bauen: () => [start(tempo(25), immer(setze("Fehler", rechne(helligkeit(), "SUB", 45)), fahreLos(rechne(hole("Fehler"), "MUL", 0.9))))] },

  { name: "streifen-zaehlen", ort: "03-variablen-bloecke-testen", welt: "colours", zeit: 30, pruefe: (r) => Number(r.display.shown[0]?.text) > 5,
    bauen: () => [start(setze("Streifen", 0), tempo(20), fahreFuer(1), fahreLos(), bis(istAbstand("LT", 8), falls(istHell("LT", 75), [aendere("Streifen", 1), zeige(hole("Streifen"))])), halte())] },
  { name: "streifen-zaehlen (Lösung)", welt: "colours", zeit: 30, pruefe: (r, o) => o && Number(r.display.shown.at(-1)?.text) === 5,
    bauen: () => [start(setze("Streifen", 0), tempo(20), fahreFuer(1), fahreLos(), bis(istAbstand("LT", 5), falls(istHell("LT", 75), [aendere("Streifen", 1), zeige(hole("Streifen")), warteBis(istHell("GT", 80))])), halte())] },
  { name: "labyrinth", ort: "03-variablen-bloecke-testen", welt: "maze", zeit: 60, pruefe: (r, o) => o && r.x > 120 && r.y < 40,
    bauen: () => [start(rufe("bis zur Wand"), rufe("rechts drehen")), RECHTS(), ZURWAND()] },
  { name: "labyrinth (Lösung)", welt: "maze", zeit: 90, pruefe: (r, o) => o && r.x > 115 && r.y > 80,
    bauen: () => [start(rufe("bis zur Wand"), rufe("rechts drehen"), rufe("bis zur Wand"), rufe("rechts drehen"), rufe("bis zur Wand"), rufe("links drehen"), rufe("bis zur Wand"), rufe("links drehen"), tempo(30), fahreLos(), warteBis(istFarbe("green")), halte()), RECHTS(), LINKS(), ZURWAND()] },

  { name: "putzroboter", ort: "04-roboter-als-automat", welt: "table", zeit: 60, pruefe: (r) => r.isStuck,
    bauen: () => [start(setze("Zustand", 1), tempo(25), immer(
      falls(vergleiche(hole("Zustand"), "EQ", 1), [text("FAHREN"), fahreLos(), falls(istHell("LT", 10), [setze("Zustand", 2)])]),
      falls(vergleiche(hole("Zustand"), "EQ", 2), [text("AUSWEICHEN"), halte(), fahreFuer(12, "cm", 0, "back"), lenkeFuer(100, 240, "degrees", 25), setze("Zustand", 1)])))] },
  { name: "putzroboter (Lösung)", welt: "table", zeit: 90, merke: (r, m) => { klemmt(r, m); if (r.led === 2) m.add("rot"); }, pruefe: (r, o, m) => !r.hasFallen && !m.has("klemmt") && m.has("rot"),
    bauen: () => [start(setze("Zustand", 1), tempo(25), immer(
      falls(vergleiche(hole("Zustand"), "EQ", 1), [text("FAHREN"), licht("green"), fahreLos(), falls(istHell("LT", 10), [setze("Zustand", 2)]), falls(oder(istAbstand("LT", 12), gedrueckt()), [setze("Zustand", 3)])]),
      falls(vergleiche(hole("Zustand"), "EQ", 2), [text("AUSWEICHEN"), halte(), fahreFuer(12, "cm", 0, "back"), lenkeFuer(100, 240, "degrees", 25), setze("Zustand", 1)]),
      falls(vergleiche(hole("Zustand"), "EQ", 3), [text("WARNEN"), halte(), licht("red"), ton(440, 0.5), setze("Zustand", 2)])))] },
];
export { projekt };
