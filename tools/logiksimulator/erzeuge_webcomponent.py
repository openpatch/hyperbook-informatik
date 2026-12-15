#!/usr/bin/env python3
"""Erzeugt public/wc/logik-simulator.js aus quellen/logiksimulator/Logiksimulator.html.

Die HTML-Datei bleibt die Quelle (läuft eigenständig offline). Dieses Skript
verpackt sie in eine Web Component mit Shadow DOM:

- CSS, Markup und Skript wandern in den Shadow Root; jede Instanz bekommt ihren
  eigenen Zustand (das Skript läuft in einer Funktion pro Element).
- Gespeichert wird im Hyperbook-Store (store.custom) statt im localStorage.
- Eine Vorlage (Teilen-Code „LS1.…“ oder JSON) im Element ist der
  Ausgangszustand; der Knopf „Zurücksetzen“ stellt ihn wieder her.

Jede Ersetzung prüft, dass ihr Suchtext genau so oft vorkommt wie erwartet.
Ändert sich die Quelle, bricht das Skript mit einer Meldung ab, statt still
eine kaputte Komponente zu erzeugen.

Aufruf:  python3 tools/logiksimulator/erzeuge_webcomponent.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "quellen/logiksimulator/Logiksimulator.html"
OUT = ROOT / "public/wc/logik-simulator.js"


def sub(text, old, new, count=1, regex=False):
    found = len(re.findall(old, text, re.S)) if regex else text.count(old)
    if found != count:
        sys.exit(f"Erwartet {count}× gefunden, tatsächlich {found}×: {old[:90]!r}")
    return re.sub(old, lambda _: new, text, flags=re.S) if regex else text.replace(old, new)


html = SRC.read_text(encoding="utf-8")
css = re.search(r"<style>(.*?)</style>", html, re.S).group(1)
body = re.search(r"<body>(.*?)<script>", html, re.S).group(1)
script = re.search(r"<script>(.*?)</script>", html, re.S).group(1)

# ---------------------------------------------------------------- CSS
css = sub(css, ":root{", ":host{")
css = sub(
    css,
    "html,body{margin:0;height:100%;overflow:hidden;",
    ":host{display:block;position:relative;margin:1rem 0;height:var(--ls-hoehe,600px);overflow:hidden;"
    "border:1px solid var(--line);border-radius:12px;color-scheme:light;line-height:normal;text-align:left;font-size:16px;",
)
css = sub(css, r"body\{padding:env\([^}]*\}\n", "", regex=True)
# Container statt Viewport: das Buch ist schmaler als das Fenster.
# (Nicht auf :host – Containment würde position:fixed von Menüs und Dialogen einfangen.)
css = sub(css, "#app{display:grid;", "#app{container-type:inline-size;display:grid;")
css = sub(css, "@media (max-width:", "@container (max-width:", count=2)
# Schlanke Hülle im Hyperbook-Look: Farben, Schrift und Dunkelmodus kommen aus den
# Hyperbook-Variablen (sie erben in den Shadow Root), die Werkzeugleiste wird kompakt.
css += """
:host{
  --bg:var(--color-background,#fff); --panel:var(--color-background,#fff); --panel-2:var(--color-nav,#f4f7fb);
  --ink:var(--color-text,#1e293b); --muted:color-mix(in srgb,var(--color-text-deactivated,#64748b) 70%,var(--ink)); --line:var(--color-nav-border,#d7dde5);
  --accent:var(--color-brand,#2563eb); --accent-weak:color-mix(in srgb,var(--accent) 18%,transparent);
  --accent-line:color-mix(in srgb,var(--accent) 50%,transparent);
  --zero:color-mix(in srgb,#9aa5b4 70%,var(--ink)); --one-text:color-mix(in srgb,#16a34a 65%,var(--ink));
  --danger:color-mix(in srgb,#dc2626 75%,var(--ink));
  font-family:inherit;height:min(var(--ls-hoehe,600px),85svh);border-radius:8px;background:var(--bg)
}
:host(:fullscreen){height:100vh;margin:0;border:0;border-radius:0}
:host([hidden]){display:none}
.brand,.hlbl{display:none}
header{gap:4px;padding:4px 6px;background:var(--panel-2)}
.btn{height:32px;padding:0 9px;border-radius:6px;font-size:13.5px;background:var(--panel);color:var(--ink)}
.btn.icon{width:32px}
.btn svg{width:16px;height:16px}
.btn:hover,.seg button:hover,.pal-item:hover,.menu button:hover,.pal-item .more:hover{background:var(--panel-2)}
.btn.primary{background:color-mix(in srgb,var(--accent) 75%,var(--ink));color:var(--bg);border-color:transparent}
.btn.primary:hover{background:color-mix(in srgb,var(--accent) 75%,var(--ink));filter:brightness(1.08)}
.btn.on,.seg button.on,#zoomCtl .btn.on{background:var(--accent-weak);border-color:var(--accent-line);color:var(--ink)}
.sep{height:20px;margin:0 2px}
.seg{border-radius:6px}
.seg button{height:30px;background:var(--panel);color:var(--ink)}
.seg.dir button{width:30px;font-size:15px}
#palette{width:180px;padding:4px 6px 16px;background:var(--panel)}
.pal-h{margin:10px 4px 4px;font-size:11px}
.pal-item{padding:4px;gap:6px;border-radius:6px}
.pal-item svg.ico{width:44px;height:33px}
.pal-item .t{font-size:13px}
.pal-item .d{display:none}
#stage{background-color:var(--bg);background-image:radial-gradient(circle,color-mix(in srgb,var(--line) 45%,var(--bg)) 1.1px,transparent 1.3px)}
#stage.editing{background-color:color-mix(in srgb,#eab308 8%,var(--bg))}
#emptyHint,#emptyHint b{color:var(--muted)}
.body{fill:var(--panel);stroke:var(--ink)}
.sym,.cname,.lbl{fill:var(--ink)}
.pin{fill:var(--panel);stroke:var(--ink)}
.seghandle{fill:var(--panel)}
.floating,.menu,.modal,#tcard,#tt,#props select{background:var(--panel);color:var(--ink)}
.floating,.menu,.modal,#tcard{border-radius:8px}
#editBanner{color:#713f12}
#props input[type=text],.modal input[type=text],.modal textarea{background:var(--panel);color:var(--ink)}
.tthead{background:var(--panel-2)}
.tthead .ci{color:color-mix(in srgb,var(--accent) 45%,var(--ink))} .tthead .co{color:color-mix(in srgb,#ea580c 55%,var(--ink))}
.ttrow .v1{color:var(--one-text)}
.ttrow>div{border-right-color:var(--line)}
.ttrow .ci{background:color-mix(in srgb,#3b82f6 6%,transparent)} .ttrow .co{background:color-mix(in srgb,#f97316 6%,transparent)}
.ttrow.cur>div{background:color-mix(in srgb,#facc15 35%,transparent) !important}
.ttrow .v0{color:var(--muted)}
.help kbd{background:var(--panel-2)}
.toast{color:var(--bg)}
@container (max-width:1100px){#bRun .lbltxt,#bFile .lbltxt,#bTable .lbltxt,#bReset .lbltxt,#bHelp .lbltxt{display:none}}
#props select{font-size:16px}
/* Wertetabelle als Überlagerung, damit die Arbeitsfläche ihre Breite behält */
#tt{position:absolute;top:0;right:0;bottom:0;z-index:5;width:min(340px,85%);box-shadow:-8px 0 24px rgba(0,0,0,.18)}
/* Schmale Geräte: Bauteilleiste nur mit Symbol und Kurzname */
@container (max-width:640px){
  #palette{width:76px;padding:4px 4px 12px}
  .pal-h,.pal-empty{display:none}
  .pal-item{flex-direction:column;gap:2px;padding:4px 2px;text-align:center}
  .pal-item svg.ico{width:40px;height:30px}
  .pal-item .t{font-size:10px;font-weight:600;line-height:1.15;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere}
  .pal-item .more{top:2px;right:0;transform:none;width:24px;height:24px;font-size:16px}
  .sep{display:none}
  #props{max-width:calc(100% - 64px)}
}
/* Finger statt Maus: größere Trefferflächen */
@media (pointer:coarse){
  .btn{height:40px}.btn.icon{width:40px}
  .seg button{height:38px}.seg.dir button{width:38px}
  #zoomCtl .btn{height:40px;width:40px}
}
"""

# ---------------------------------------------------------------- Markup
ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
body = sub(
    body,
    '<div class="spacer"></div>',
    '<div class="spacer"></div>\n'
    f'    <button class="btn" id="bReset" title="Auf den Ausgangszustand zurücksetzen">{ICON}<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg><span class="lbltxt">Zurücksetzen</span></button>\n'
    f'    <button class="btn icon" id="bFull" title="Vollbild">{ICON}<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>',
)

body = sub(body, r'\s*<div class="brand">.*?</div>Logiksimulator</div>', "", regex=True)

# ---------------------------------------------------------------- Skript
s = script
s = sub(s, "'use strict';", "")
# DOM-Zugriffe auf den Shadow Root umlenken
s = sub(s, "const $ = s => document.querySelector(s);", "const $ = s => root.querySelector(s);")
s = sub(s, "document.querySelectorAll(", "root.querySelectorAll(", count=3)
s = sub(s, "document.querySelector(st.target)", "root.querySelector(st.target)")
s = sub(s, "document.elementFromPoint(", "root.elementFromPoint(")
s = sub(s, "document.activeElement", "root.activeElement", count=2)
# Menüs im Shadow Root einhängen, damit sie gestylt sind; Klicks durch den Shadow Root hindurch erkennen
s = sub(s, "document.body.appendChild(m);", "root.appendChild(m);")
s = sub(s, "if (!m.contains(ev.target))", "if (!ev.composedPath().includes(m))")

# Tastatur und Zwischenablage nur, wenn zuletzt in diesen Simulator geklickt wurde
s = sub(s, "document.addEventListener('keydown', e => {", "document.addEventListener('keydown', e => {\n  if (!active) return;")
s = sub(s, "document.addEventListener('copy', e => onCopyCut(e, false));", "document.addEventListener('copy', e => { if (active) onCopyCut(e, false); });")
s = sub(s, "document.addEventListener('cut', e => onCopyCut(e, true));", "document.addEventListener('cut', e => { if (active) onCopyCut(e, true); });")
s = sub(s, "document.addEventListener('paste', e => {", "document.addEventListener('paste', e => {\n  if (!active) return;")

# Links mit #code=… gehören zur Einzeldatei, nicht zur Buchseite
s = sub(s, "function canLink() { return /^https?:$/.test(location.protocol) && !inArtifact(); }", "function canLink() { return false; }")

# Speichern im Hyperbook-Store statt im localStorage
s = sub(s, "localStorage.setItem(STORE_KEY, JSON.stringify(", "saveState(JSON.stringify(")
s = sub(s, "function persist() {\n", "function persist() {\n  if (!ready) return;\n")
s = sub(s, "function restore() {\n  try {\n    const d = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');\n",
        "function restore(d) {\n  try {\n")

# Name und Anschlüsse eigener Bausteine stehen auf hellem Pastell: dunkel lassen, auch im Dunkelmodus
s = sub(s, 'class="cname">${esc(d.name)}</text>', 'class="cname" style="fill:#1e293b">${esc(d.name)}</text>')

# Ausgeschalteter Schalter: dunkle Ziffer auf hellem Grund statt Weiß auf Hellgrau
s = sub(s, 'style="fill:#fff;font-size:18px"', 'style="fill:${on ? \'#fff\' : \'#334155\'};font-size:18px"')
# Eingeschalteter Schalter: dunkleres Grün, damit die weiße 1 genug Kontrast hat
s = sub(s, "s += D.rect(6, 7, W - 18, H - 7, `rx=\"6\" fill=\"${on ? COL.one : '#cbd5e1'}\"`);", "s += D.rect(6, 7, W - 18, H - 7, `rx=\"6\" fill=\"${on ? '#15803d' : '#cbd5e1'}\"`);")
# Zahlenanzeige: Rand sichtbar auf hellem und dunklem Hintergrund
s = sub(s, 'fill="#0f172a" stroke="#0f172a"', 'fill="#0f172a" stroke="#64748b"')
# Safari-Gesten nur im Simulator abfangen, sonst ist Pinch-Zoom auf der ganzen Buchseite gesperrt
s = sub(s, "document.addEventListener('gesturestart', e => e.preventDefault());", "host.addEventListener('gesturestart', e => e.preventDefault());")

# Hauptschleife nur, solange das Element im Dokument hängt
s = sub(s, "  requestAnimationFrame(loop);\n}\n", "  if (host.isConnected) requestAnimationFrame(loop); else looping = false;\n}\n")

# Start: Zustand aus dem Store, sonst Vorlage; kein Willkommensdialog, kein Code im Link
init_new = """async function init() {
  defaultState = await readDefault();
  if (!restore(await loadState()) && defaultState) restore(defaultState);
  sanitizeAll();
  updateOrientBtns(); updateRunBtn(); updateUndoBtns();
  buildPalette(); rebuild(); updateEditBanner();
  ready = true;
  requestAnimationFrame(() => { fitView(); });
  looping = true; requestAnimationFrame(loop);
}"""
s = sub(s, r"function init\(\) \{\n  restore\(\);.*?\n\}\n(?=window\.LS)", init_new + "\n", regex=True)
s = sub(s, "window.LS = {", "host.LS = {")

# Anbindung an Element und Store
glue = r"""
/* ---------- Einbettung ins Hyperbook ---------- */
let ready = false, looping = false, active = false, defaultState = null;
const storeId = host.id ? 'logik-simulator:' + host.id : null;
/* Der Store liegt je nach Hyperbook-Version unter hyperbook.store.db (aktuell) oder global als store */
function db() {
  if (!storeId) return null;
  if (typeof hyperbook !== 'undefined' && hyperbook.store && hyperbook.store.db) return hyperbook.store.db;
  if (typeof store !== 'undefined' && store) return store.db || (store.custom ? store : null);
  return null;
}
async function loadState() {
  const d = db(); if (!d) return null;
  try { const e = await d.custom.get(storeId); return e && e.payload ? JSON.parse(e.payload) : null; } catch (e) { return null; }
}
function saveState(json) {
  const d = db(); if (!d) return;
  d.custom.put({id: storeId, payload: json}).catch(() => {});
}
/* ---------- Vorlage in Textform ----------
   eingaenge: A, B=1        Schalter (=1: eingeschaltet)
   T = takt(2)              Takt mit 2 Hz (0.5, 1, 2, 4, 8)
   X = und(A, B, …)         und, oder (2–8 Eingänge), nicht, xor, nand, nor
   Zahl = anzeige(C, S)     Zahlenanzeige, höchstwertiges Bit zuerst
   ausgaenge: S, C          LEDs; ohne Angabe alle Gatter, die nichts weiter speisen
   # Kommentar
   Zeilen durch Zeilenumbruch oder ; getrennt. */
const DSL_GATES = {und: 'AND', oder: 'OR', nicht: 'NOT'};
const DSL_CHIPS = {xor: 'XOR', nand: 'NAND', nor: 'NOR'};
function dslError(msg, line) { return new Error(line ? `${msg}\nZeile: „${line}“` : msg); }
function parseDsl(text) {
  const lines = text.split(/[;\n]/).map(l => l.replace(/#.*$/, '').trim()).filter(Boolean);
  const nodes = [], by = new Map(); let outs = null; let tmp = 0;
  const NAME = /^[A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*$/;
  const add = n => { if (by.has(n.name)) throw dslError(`„${n.name}“ ist doppelt vergeben.`); by.set(n.name, n); nodes.push(n); return n; };
  for (const line of lines) {
    let m = line.match(/^(eingaenge|eingänge|ausgaenge|ausgänge)\s*:\s*(.*)$/i);
    if (m) {
      const items = m[2].split(',').map(s => s.trim()).filter(Boolean);
      if (/^ein/i.test(m[1])) for (const it of items) {
        const [nm, v] = it.split('=').map(s => s.trim());
        if (!NAME.test(nm) || (v !== undefined && !/^[01]$/.test(v))) throw dslError(`Eingang „${it}“ verstehe ich nicht. Beispiel: A oder A=1`, line);
        add({name: nm, type: 'SWITCH', args: [], props: {on: v === '1' ? 1 : 0}});
      } else outs = (outs || []).concat(items);
      continue;
    }
    m = line.match(/^([^=\s]+)\s*=\s*([a-zA-ZäöüÄÖÜ]+)\s*\(([^)]*)\)$/);
    if (!m || !NAME.test(m[1])) throw dslError('Diese Zeile verstehe ich nicht. Beispiel: Y = und(A, B)', line);
    const [, name, kindRaw, argText] = m, kind = kindRaw.toLowerCase();
    const args = argText.split(',').map(s => s.trim()).filter(Boolean);
    if (kind === 'takt') {
      const f = args.length ? +args[0] : 1;
      if (!FREQS.includes(f)) throw dslError(`Ein Takt kann ${FREQS.join(', ')} Hz haben.`, line);
      add({name, type: 'CLOCK', args: [], props: {freq: f}}); continue;
    }
    for (const a of args) if (!by.has(a)) throw dslError(`„${a}“ ist noch nicht definiert. Eingänge und Gatter müssen vor ihrer Verwendung stehen.`, line);
    if (kind === 'anzeige') {
      if (args.length < 1 || args.length > MAX_DISPLAY_BITS) throw dslError(`Eine Anzeige hat 1 bis ${MAX_DISPLAY_BITS} Eingänge.`, line);
      add({name, type: 'NUMBER', args, props: {bits: args.length}, sink: true}); continue;
    }
    if (kind === 'nicht') {
      if (args.length !== 1) throw dslError('NICHT hat genau einen Eingang.', line);
      add({name, type: 'NOT', args, props: {}}); continue;
    }
    if (args.length < 2 || args.length > 8) throw dslError(`${kindRaw} braucht 2 bis 8 Eingänge.`, line);
    if (DSL_GATES[kind]) { add({name, type: DSL_GATES[kind], args, props: {n: args.length}}); continue; }
    if (kind === 'xor') {  // mehrere Eingänge: XOR-Bausteine hintereinander
      let prev = args[0];
      for (let i = 1; i < args.length; i++) {
        const nm = i === args.length - 1 ? name : `${name}_${++tmp}`;
        add({name: nm, type: 'CUSTOM', chip: ['xor', 2], args: [prev, args[i]], props: {}}); prev = nm;
      }
      continue;
    }
    if (DSL_CHIPS[kind]) { add({name, type: 'CUSTOM', chip: [kind, args.length], args, props: {}}); continue; }
    throw dslError(`Unbekanntes Bauteil „${kindRaw}“. Erlaubt: und, oder, nicht, xor, nand, nor, takt, anzeige.`, line);
  }
  if (!nodes.length) throw dslError('Die Vorlage ist leer.');
  const used = new Set(nodes.flatMap(n => n.args));
  if (!outs) outs = nodes.filter(n => !used.has(n.name) && !['SWITCH', 'CLOCK', 'NUMBER'].includes(n.type)).map(n => n.name);
  for (const o of outs) {
    if (!by.has(o)) throw dslError(`Ausgang „${o}“ ist nicht definiert.`);
    add({name: '→' + o, label: o, type: 'LED', args: [o], props: {color: 'green'}, sink: true});
  }
  return nodes;
}
/* Ebenen von oben nach unten (Signal ↓), in jeder Ebene unter die Quellen gerückt */
function layoutDsl(nodes, lib) {
  const by = new Map(nodes.map(n => [n.name, n]));
  const lv = n => n.lvl ?? (n.lvl = n.args.length ? 1 + Math.max(...n.args.map(a => lv(by.get(a)))) : 0);
  nodes.forEach(lv);
  const last = Math.max(0, ...nodes.filter(n => !n.sink).map(n => n.lvl)) + 1;
  nodes.filter(n => n.sink).forEach(n => n.lvl = last);
  const ids = new Set(), comps = [], wires = [];
  for (const n of nodes) {
    let id = 'g_' + n.name.replace(/[^\w]/g, '_'); while (ids.has(id)) id += '_'; ids.add(id);
    n.comp = {id, type: n.type, x: 0, y: 0, rot: 1, label: n.label ?? (['SWITCH', 'CLOCK', 'NUMBER'].includes(n.type) ? n.name : ''), props: n.props};
    if (n.def) n.comp.def = n.def;
    n.g = geom(n.comp, lib);
    comps.push(n.comp);
  }
  let y = 0;
  for (let L = 0; L <= last; L++) {
    const row = nodes.filter(n => n.lvl === L);
    if (!row.length) continue;
    for (const n of row) n.want = n.args.length ? n.args.reduce((s, a, i) => { const src = by.get(a); return s + src.comp.x + src.g.outs[0].x - n.g.ins[i].x; }, 0) / n.args.length : null;
    if (L > 0) row.sort((a, b) => a.want - b.want);
    let cursor = -Infinity;
    for (const n of row) {
      const x = snap10(Math.max(n.want ?? cursor, cursor === -Infinity ? 0 : cursor));
      n.comp.x = x; n.comp.y = y; cursor = x + n.g.w + 40;
    }
    y = snap10(y + Math.max(...row.map(n => n.g.h)) + 70);
  }
  let k = 0;
  for (const n of nodes) n.args.forEach((a, i) => wires.push({id: 'w' + (++k), from: {c: by.get(a).comp.id, p: 0}, to: {c: n.comp.id, p: i}}));
  return {comps, wires};
}
/* XOR, NAND, NOR gibt es nicht als Gatter: als Baustein aus UND, ODER, NICHT erzeugen */
function dslChip(kind, n, lib) {
  const id = `vorlage-${kind}${n}`;
  if (lib[id]) return id;
  const pins = range(n).map(i => String.fromCharCode(65 + i));
  const inner = kind === 'xor' ? 'X = oder(A, B); U = und(A, B); N = nicht(U); Y = und(X, N)'
    : `Z = ${kind === 'nand' ? 'und' : 'oder'}(${pins.join(', ')}); Y = nicht(Z)`;
  const nodes = parseDsl(`eingaenge: ${pins.join(', ')}; ${inner}; ausgaenge: Y`);
  const circ = layoutDsl(nodes, lib);
  const name = DSL_CHIPS[kind] + (n > 2 ? n : '');
  const ins = nodes.filter(x => x.type === 'SWITCH'), led = nodes.find(x => x.type === 'LED');
  lib[id] = {id, name, color: {xor: '#dbeafe', nand: '#fef3c7', nor: '#dcfce7'}[kind], modified: 1,
    inputs: ins.map(x => ({id: x.comp.id, name: x.name})), outputs: [{id: led.comp.id, name: 'Y'}], circuit: circ};
  return id;
}
function dslToPayload(text) {
  const nodes = parseDsl(text), lib = {};
  for (const n of nodes) if (n.chip) n.def = dslChip(n.chip[0], n.chip[1], lib);
  return {app: 'logiksim', v: 2, kind: 'circuit', circuit: layoutDsl(nodes, lib), library: lib};
}
/* Vorlage: Textform im Element, Teilen-Code (Attribut vorlage oder Text) oder JSON einer gespeicherten Datei */
async function readDefault() {
  const t = (host.getAttribute('vorlage') || host.textContent || '').trim();
  if (!t) return null;
  try {
    let p = t.startsWith('{') ? JSON.parse(t) : /^LS[01]\./.test(t) ? await decodeCode(t) : dslToPayload(t);
    if (p && p.format === 'logikwerk') p = fromLogikwerk(p);
    if (!p || p.app !== 'logiksim') throw new Error('keine Logiksimulator-Daten');
    return {v: 2, circuit: p.kind === 'circuit' ? p.circuit : {comps: [], wires: []}, library: p.library || {}};
  } catch (e) {
    console.warn('logik-simulator: Vorlage nicht lesbar', e);
    showError(new Error('Die Vorlage dieses Simulators ist fehlerhaft: ' + e.message));
    return null;
  }
}
function resetAll() {
  if (tut) endTutorial();
  closeMenus();
  editing = null; selection = null; pendingPin = null; fileHandle = null;
  circuit = {comps: [], wires: []}; library = {};
  if (defaultState) restore(Object.assign(clone(defaultState), {settings, tutorialDone}));
  undoStack = []; redoStack = [];
  sanitizeAll(); updateOrientBtns(); updateUndoBtns();
  buildPalette(); rebuild(); updateEditBanner(); fitView(); persist();
  toast(defaultState ? 'Die Vorlage ist wiederhergestellt.' : 'Die Arbeitsfläche ist leer.');
}
$('#bReset').onclick = () => confirmBox('Zurücksetzen?',
  (defaultState ? 'Die Schaltung wird auf die Vorlage zurückgesetzt.' : 'Die Arbeitsfläche wird geleert.') +
  ' Deine Änderungen und eigenen Bausteine gehen dabei verloren.', 'Zurücksetzen', resetAll, true);
if (host.requestFullscreen) {
  $('#bFull').onclick = () => document.fullscreenElement === host ? document.exitFullscreen() : host.requestFullscreen().catch(() => {});
  document.addEventListener('fullscreenchange', () => { if (ready) requestAnimationFrame(() => { fitView(); placeTut(); }); });
} else $('#bFull').style.display = 'none';
document.addEventListener('pointerdown', e => { active = e.composedPath().includes(host); }, true);
document.addEventListener('focusin', e => { active = e.composedPath().includes(host); });
host._resume = () => { if (ready && !looping) { looping = true; lastT = performance.now(); requestAnimationFrame(loop); } };
"""
s = sub(s, "\n/* ---------- Hauptschleife ---------- */", glue + "\n/* ---------- Hauptschleife ---------- */")

hoehe_js = r"""
  const h = host.getAttribute('hoehe');
  if (h) host.style.setProperty('--ls-hoehe', /^\d+$/.test(h) ? h + 'px' : h);
"""

out = f"""/* Logiksimulator als Web Component – ERZEUGT, nicht von Hand bearbeiten.
   Quelle: quellen/logiksimulator/Logiksimulator.html
   Generator: python3 tools/logiksimulator/erzeuge_webcomponent.py

   <logik-simulator id="…" hoehe="600" dock="Logiksimulator: …">…Vorlage…</logik-simulator>
*/
(() => {{
'use strict';
const CSS = {json.dumps(css, ensure_ascii=False)};
const HTML = {json.dumps(body.strip(), ensure_ascii=False)};

function logiksim(host) {{
  const root = host.shadowRoot || host.attachShadow({{mode: 'open'}});
  root.innerHTML = '<style>' + CSS + '</style>' + HTML;
{hoehe_js}
{s}
}}

/* Hyperbook lädt dock.js/dock.css nur für Direktiven mit dock (remarkDock), nicht für
   eigene Elemente: dann selbst nachladen – aus demselben Asset-Ordner, einmal je Seite. */
function ladeDock() {{
  if (window.__logikSimDock || document.querySelector('script[src*="/dock.js"]')) return;
  const ref = document.querySelector('script[src*="/__hyperbook_assets/"]');
  if (!ref) return;
  window.__logikSimDock = true;
  const base = ref.src.replace(/[^/?]*(\\?.*)?$/, ''), v = (ref.src.match(/\\?v=[^&]*/) || [''])[0];
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = base + 'dock.css' + v;
  const js = document.createElement('script'); js.src = base + 'dock.js' + v;
  document.head.append(css, js);
}}

class LogikSimulator extends HTMLElement {{
  connectedCallback() {{
    if (this._started) {{ if (this._resume) this._resume(); return; }}
    this._started = true;
    // dock="Logiksimulator: …" wie bei den Hyperbook-Direktiven; dock.js sucht beim
    // DOMContentLoaded nach data-dock, das Element ist dann schon verbunden.
    if (this.hasAttribute('dock') && !this.hasAttribute('data-dock')) this.setAttribute('data-dock', this.getAttribute('dock') || 'Logiksimulator');
    if (this.hasAttribute('data-dock')) ladeDock();
    // Shadow Root sofort anhängen: verdeckt den Vorlagentext, bis der Simulator steht
    if (!this.shadowRoot) this.attachShadow({{mode: 'open'}});
    // Skripte stehen im <head>: auf die Kindknoten (Vorlage als Text) warten
    const start = () => logiksim(this);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {{once: true}});
    else start();
  }}
}}
if (!customElements.get('logik-simulator')) customElements.define('logik-simulator', LogikSimulator);
}})();
"""
OUT.write_text(out, encoding="utf-8")
print(f"{OUT.relative_to(ROOT)} geschrieben ({len(out) // 1024} KiB)")
