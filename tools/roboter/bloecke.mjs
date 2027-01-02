// Kleine Schreibhilfe für EV3-Programme: aus kurzen Funktionsaufrufen entsteht
// das JSON, das Codebude in main.blocks erwartet.
let nummer = 0;
const zahlen = {
  ev3_drive_for: ["AMOUNT", "STEER"], ev3_steer_for: ["STEER", "AMOUNT", "SPEED"], ev3_steer: ["STEER"], ev3_steer_speed: ["STEER", "SPEED"],
  ev3_drive_speed: ["SPEED"], ev3_show: ["VALUE"], ev3_beep: ["FREQUENCY", "TIME"], ev3_wait: ["TIME"], ev3_repeat: ["TIMES"],
  ev3_is_reflect: ["VALUE"], ev3_is_distance: ["VALUE"], ev3_add: ["A", "B"], ev3_random: ["A", "B"], ev3_compare: ["A", "B"], ev3_set: ["VALUE"], ev3_change: ["VALUE"],
};
export const variablen = new Set();

// felder: feste Auswahl; eingaben: Zahl, Block oder Liste von Blöcken
export function block(type, felder = {}, eingaben = {}, kommentar = "") {
  const id = `b${++nummer}`, b = { type, id };
  if (Object.keys(felder).length) b.fields = felder;
  const inputs = {};
  for (const [name, wert] of Object.entries(eingaben)) {
    if (Array.isArray(wert)) { if (wert.length) inputs[name] = { block: kette(wert) }; }
    else if (zahlen[type]?.includes(name)) {
      inputs[name] = { shadow: { type: "ev3_number", id: `${id}${name}`, fields: { NUM: typeof wert === "number" ? wert : 0 } } };
      if (typeof wert !== "number") inputs[name].block = wert;
    } else if (wert) inputs[name] = { block: wert };
  }
  if (Object.keys(inputs).length) b.inputs = inputs;
  if (kommentar) b.icons = { comment: { text: kommentar, pinned: true, height: 90, width: 220 } };
  return b;
}
function kette(liste) {
  liste.forEach((b, i) => { if (liste[i + 1]) b.next = { block: liste[i + 1] }; });
  return liste[0];
}
const v = (name) => { variablen.add(name); return { id: name }; };

export const start = (...b) => kette([block("ev3_start"), ...b]);
export const definiere = (name, ...b) => kette([block("ev3_define", { NAME: name }), ...b]);
export const rufe = (name) => block("ev3_call", { NAME: name });
export const tempo = (n, k) => block("ev3_drive_speed", {}, { SPEED: n }, k);
export const fahreFuer = (n, einheit = "cm", lenkung = 0, richtung = "forward") => block("ev3_drive_for", { DIRECTION: richtung, UNIT: einheit }, { AMOUNT: n, STEER: lenkung });
export const lenkeFuer = (lenkung, n, einheit, mit) => block("ev3_steer_for", { UNIT: einheit }, { STEER: lenkung, AMOUNT: n, SPEED: mit });
export const fahreLos = (lenkung = 0, k) => block("ev3_steer", {}, { STEER: lenkung }, k);
export const halte = () => block("ev3_drive_stop");
export const warteBis = (test, k) => block("ev3_wait_until", {}, { IF: test }, k);
export const warte = (n) => block("ev3_wait", {}, { TIME: n });
export const immer = (...b) => block("ev3_forever", {}, { DO: b });
export const mal = (n, ...b) => block("ev3_repeat", {}, { TIMES: n, DO: b });
export const bis = (test, ...b) => block("ev3_until", {}, { IF: test, DO: b });
export const falls = (test, dann, sonst) => sonst ? block("ev3_if_else", {}, { IF: test, DO: dann, ELSE: sonst }) : block("ev3_if", {}, { IF: test, DO: dann });
export const stoppe = () => block("ev3_stop", { WHAT: "all" });
export const text = (t, zeile = 1) => block("ev3_text", { TEXT: t, LINE: `${zeile}` });
export const zeige = (n, zeile = 1) => block("ev3_show", { LINE: `${zeile}` }, { VALUE: n });
export const licht = (l) => block("ev3_light", { LIGHT: l });
export const ton = (hz, s) => block("ev3_beep", {}, { FREQUENCY: hz, TIME: s });
export const abstand = () => block("ev3_distance", { PORT: "4" });
export const helligkeit = () => block("ev3_reflect", { PORT: "3" });
export const istAbstand = (op, n) => block("ev3_is_distance", { PORT: "4", OP: op, UNIT: "cm" }, { VALUE: n });
export const istHell = (op, n) => block("ev3_is_reflect", { PORT: "3", OP: op }, { VALUE: n });
export const istFarbe = (f) => block("ev3_is_color", { PORT: "3", COLOR: f });
export const gedrueckt = () => block("ev3_is_pressed", { PORT: "1", STATE: "pressed" });
export const winkel = () => block("ev3_angle", { PORT: "2" });
export const winkelNull = () => block("ev3_gyro_reset", { PORT: "2" });
export const rechne = (a, op, b) => block("ev3_add", { OP: op }, { A: a, B: b });
export const vergleiche = (a, op, b) => block("ev3_compare", { OP: op }, { A: a, B: b });
export const und = (a, b) => block("ev3_and", {}, { A: a, B: b });
export const oder = (a, b) => block("ev3_or", {}, { A: a, B: b });
export const nicht = (a) => block("ev3_not", {}, { A: a });
export const setze = (name, wert) => block("ev3_set", { VAR: v(name) }, { VALUE: wert });
export const aendere = (name, wert) => block("ev3_change", { VAR: v(name) }, { VALUE: wert });
export const hole = (name) => block("ev3_get", { VAR: v(name) });

/** Ein ganzes Projekt. bauen() liefert die Stapel; so beginnt jede Nummerierung bei 1. */
export function projekt(welt, bauen) {
  nummer = 0;
  variablen.clear();
  const stapel = bauen();
  stapel.forEach((b, i) => { b.x = 40 + 400 * i; b.y = 40; });
  return {
    version: 1,
    ports: { 1: { type: "touch" }, 2: { type: "gyro" }, 3: { type: "color" }, 4: { type: "ultrasonic" }, A: { type: "medium" }, B: { type: "large" }, C: { type: "large" } },
    drive: ["B", "C"], wheel: 5.6, track: 12, world: welt,
    blocks: { blocks: { languageVersion: 0, blocks: stapel }, ...variablen.size ? { variables: [...variablen].map((name) => ({ name, id: name })) } : {} },
  };
}
