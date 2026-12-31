// Regex-Tester: einen regulären Ausdruck gegen Beispielwörter prüfen, in der Schreibweise des Unterrichts oder in Java.
//
// Der Ausdruck wird hier selbst gelesen und in einen Automaten übersetzt. Geprüft wird immer das ganze Wort.
// Weil alle Möglichkeiten gleichzeitig verfolgt werden, kann kein Ausdruck den Browser einfrieren.
//
// Festlegungen (dieselben wie im Lernpfad „Automaten und formale Sprachen“):
// - Unterricht: Zeichen, ε, Aneinanderhängen, |, *, Klammern. Abkürzungen: +, ?, {n}, {n,m}, [abc], [0-9].
//   Der Punkt und alle anderen Zeichen stehen für sich selbst.
// - Java: Ausschnitt der Klasse Pattern. Der Punkt steht für ein beliebiges Zeichen, \d, \w, \s sind Zeichenklassen,
//   Sonderzeichen werden mit \ geschützt. Ein ε gibt es nicht.
{
  const EPS = "ε";
  const MAX_ZUSTAENDE = 20000;
  const zeichenVon = (text) => Array.from(text ?? "");
  const zeigeWort = (wort) => (wort === "" ? EPS : wort.replaceAll(" ", "␣"));
  class Meldung extends Error {}

  // --- Logik ohne Oberfläche ---------------------------------------------
  // Baum: {a:"leer"} | {a:"z", bereiche, nicht, text} | {a:"folge", teile} | {a:"oder", teile} | {a:"mal", kind, min, max}
  function lies(text, java) {
    const z = zeichenVon(java ? text : text.replace(/\s/g, ""));
    let i = 0;
    const ort = () => `Stelle ${i + 1}`;
    const zahl = () => { let s = ""; while (/[0-9]/.test(z[i] ?? "")) s += z[i++]; return s; };
    const einzeln = (c) => ({ a: "z", bereiche: [[c, c]], text: c });
    const KLASSEN = { d: [["0", "9"]], w: [["a", "z"], ["A", "Z"], ["0", "9"], ["_", "_"]], s: [[" ", " "], ["\t", "\r"]] };

    function oder() {
      const teile = [folge()];
      while (z[i] === "|") { i++; teile.push(folge()); }
      return teile.length === 1 ? teile[0] : { a: "oder", teile };
    }
    function folge() {
      const teile = [];
      while (i < z.length && z[i] !== "|" && z[i] !== ")") teile.push(wiederholt());
      if (!teile.length && !java) throw new Meldung(`An ${ort()} fehlt etwas. Schreibe ε, wenn du das leere Wort meinst.`);
      return teile.length === 1 ? teile[0] : teile.length ? { a: "folge", teile } : { a: "leer" };
    }
    function wiederholt() {
      let kind = atom();
      for (let erstes = true; ; erstes = false) {
        const c = z[i];
        if (!["*", "+", "?", "{"].includes(c)) return kind;
        if (!erstes && java) throw new Meldung(`An ${ort()} stehen zwei Wiederholungszeichen hintereinander. Das wertet der Tester in der Java-Schreibweise nicht aus.`);
        let min = 0, max = Infinity;
        if (c === "+") min = 1;
        if (c === "?") max = 1;
        i++;
        if (c === "{") {
          const n = zahl();
          if (!n) throw new Meldung(`Nach { an Stelle ${i} fehlt eine Zahl, zum Beispiel {3} oder {2,4}.`);
          min = max = Number(n);
          if (z[i] === ",") {
            i++;
            const m = zahl();
            max = m ? Number(m) : Infinity;
          }
          if (z[i] !== "}") throw new Meldung(`An ${ort()} fehlt die schließende Klammer }.`);
          i++;
          if (max < min) throw new Meldung("In {n,m} darf n nicht größer als m sein.");
          if (min > 200 || (max !== Infinity && max > 200)) throw new Meldung("Mehr als 200 Wiederholungen rechnet der Tester nicht aus.");
        }
        kind = { a: "mal", kind, min, max };
      }
    }
    function atom() {
      const c = z[i];
      if (["*", "+", "?", "{"].includes(c)) throw new Meldung(`Vor ${c} an ${ort()} fehlt etwas, das wiederholt werden soll.`);
      if (c === "(") {
        const auf = i + 1;
        i++;
        if (java && z[i] === "?") throw new Meldung("Besondere Gruppen mit (? wertet der Tester nicht aus.");
        const innen = oder();
        if (z[i] !== ")") throw new Meldung(`Die Klammer ( an Stelle ${auf} wird nicht geschlossen.`);
        i++;
        return innen;
      }
      if (c === "[") return klasse();
      if (!java) {
        if (c === "]" || c === "}") throw new Meldung(`An ${ort()} steht ${c} ohne passende öffnende Klammer.`);
        i++;
        return c === EPS ? { a: "leer" } : einzeln(c);
      }
      if (c === EPS) throw new Meldung("In Java gibt es kein ε. Nimm ? oder eine leere Möglichkeit wie (a|).");
      if (c === "^" || c === "$") throw new Meldung(`${c} ist hier nicht nötig: matches prüft ohnehin das ganze Wort.`);
      i++;
      if (c === ".") return { a: "z", bereiche: [["\n", "\n"], ["\r", "\r"]], nicht: true, text: "." };
      if (c === "\\") return schutz();
      return einzeln(c);
    }
    function schutz() {
      const c = z[i];
      if (c === undefined) throw new Meldung("Am Ende steht ein einzelnes \\. Danach fehlt ein Zeichen.");
      i++;
      if (KLASSEN[c]) return { a: "z", bereiche: KLASSEN[c], text: `\\${c}` };
      if (KLASSEN[c.toLowerCase()]) return { a: "z", bereiche: KLASSEN[c.toLowerCase()], nicht: true, text: `\\${c}` };
      if (/[0-9A-Za-z]/.test(c)) throw new Meldung(`\\${c} wertet der Tester nicht aus. Es gehen \\d, \\w, \\s und geschützte Sonderzeichen wie \\.`);
      return einzeln(c);
    }
    function klasse() {
      const auf = i + 1;
      i++;
      const nicht = z[i] === "^";
      if (nicht) { if (!java) throw new Meldung("Ein ^ in eckigen Klammern gibt es nur in der Java-Schreibweise."); i++; }
      const bereiche = [];
      while (i < z.length && z[i] !== "]") {
        let von = z[i++];
        if (java && (von === "[" || (von === "&" && z[i] === "&"))) throw new Meldung("Verschachtelte Klassen und && wertet der Tester nicht aus.");
        if (java && von === "\\") {
          const s = schutz();
          if (s.nicht) throw new Meldung(`${s.text} in eckigen Klammern wertet der Tester nicht aus.`);
          if (s.bereiche.length > 1 || s.bereiche[0][0] !== s.bereiche[0][1]) { bereiche.push(...s.bereiche); continue; }
          von = s.bereiche[0][0];
        }
        if (z[i] === "-" && z[i + 1] !== undefined && z[i + 1] !== "]") {
          i++;
          let bis = z[i++];
          if (java && bis === "\\") bis = schutz().bereiche[0][0];
          if (bis.codePointAt(0) < von.codePointAt(0)) throw new Meldung(`Der Bereich ${von}-${bis} läuft rückwärts.`);
          bereiche.push([von, bis]);
        } else bereiche.push([von, von]);
      }
      if (z[i] !== "]") throw new Meldung(`Die Klammer [ an Stelle ${auf} wird nicht geschlossen.`);
      if (!bereiche.length) throw new Meldung(`Die eckigen Klammern an Stelle ${auf} sind leer.`);
      i++;
      return { a: "z", bereiche, nicht, eckig: true };
    }

    if (!z.length) return { a: "leer" };
    const baum = oder();
    if (i < z.length) throw new Meldung(`An ${ort()} steht ) ohne passende öffnende Klammer.`);
    return baum;
  }

  const passt = (k, c) => {
    const p = c.codePointAt(0);
    return k.bereiche.some(([a, b]) => a.codePointAt(0) <= p && p <= b.codePointAt(0)) !== !!k.nicht;
  };

  // Automat mit ε-Übergängen nach dem Baum: leer[z] sind Folgezustände ohne Zeichen, zeichen[z] = [Klasse, Ziel].
  function baueAutomat(baum) {
    const leer = [], zeichen = [];
    const neu = () => {
      if (leer.length >= MAX_ZUSTAENDE) throw new Meldung("Der Ausdruck wird durch die vielen Wiederholungen zu groß.");
      zeichen.push(null);
      return leer.push([]) - 1;
    };
    const baue = (k, von) => {
      if (k.a === "leer") return von;
      if (k.a === "z") { const s = neu(), n = neu(); leer[von].push(s); zeichen[s] = [k, n]; return n; }
      if (k.a === "folge") return k.teile.reduce((s, t) => baue(t, s), von);
      if (k.a === "oder") { const n = neu(); for (const t of k.teile) { const s = neu(); leer[von].push(s); leer[baue(t, s)].push(n); } return n; }
      let s = von;
      for (let i = 0; i < k.min; i++) s = baue(k.kind, s);
      const ende = neu();
      if (k.max === Infinity) {
        const mitte = neu();
        leer[s].push(mitte);
        leer[baue(k.kind, mitte)].push(mitte);
        leer[mitte].push(ende);
      } else {
        for (let i = k.min; i < k.max; i++) { leer[s].push(ende); const a = neu(); leer[s].push(a); s = baue(k.kind, a); }
        leer[s].push(ende);
      }
      return ende;
    };
    const start = neu();
    return { leer, zeichen, start, ende: baue(baum, start) };
  }

  function laeuft(automat, wort) {
    const huelle = (menge) => {
      const stapel = [...menge];
      while (stapel.length) for (const n of automat.leer[stapel.pop()]) if (!menge.has(n)) { menge.add(n); stapel.push(n); }
      return menge;
    };
    let menge = huelle(new Set([automat.start]));
    for (const c of zeichenVon(wort)) {
      const neu = new Set();
      for (const z of menge) { const u = automat.zeichen[z]; if (u && passt(u[0], c)) neu.add(u[1]); }
      menge = huelle(neu);
      if (!menge.size) return false;
    }
    return menge.has(automat.ende);
  }

  // Liefert { pruefe(wort), baum } oder { fehler }.
  function uebersetze(text, java) {
    try {
      const baum = lies(text, java);
      const automat = baueAutomat(baum);
      return { baum, pruefe: (wort) => laeuft(automat, wort) };
    } catch (e) {
      if (e instanceof Meldung) return { fehler: e.message };
      if (e instanceof RangeError) return { fehler: "Der Ausdruck ist zu tief verschachtelt." };
      throw e;
    }
  }

  // Unterrichtsschreibweise als Java-Ausdruck: Sonderzeichen schützen, ε als leere Möglichkeit.
  function alsJava(k, stufe = 0) {
    const klammer = (s, noetig) => (noetig ? `(${s})` : s);
    if (k.a === "leer") return "()";
    if (k.a === "z") {
      if (!k.eckig) return /[\\.[\](){}*+?^$|]/.test(k.text) ? `\\${k.text}` : k.text;
      const s = (c) => (/[\\[\]^&-]/.test(c) ? `\\${c}` : c);
      return `[${k.bereiche.map(([a, b]) => (a === b ? s(a) : `${s(a)}-${s(b)}`)).join("")}]`;
    }
    if (k.a === "oder") return klammer(k.teile.map((t) => (t.a === "leer" ? "" : alsJava(t, 0))).join("|"), stufe > 0);
    if (k.a === "folge") return klammer(k.teile.map((t) => alsJava(t, 1)).join(""), stufe > 1);
    const w = k.min === 0 && k.max === Infinity ? "*" : k.min === 1 && k.max === Infinity ? "+" : k.min === 0 && k.max === 1 ? "?" : k.min === k.max ? `{${k.min}}` : `{${k.min},${k.max === Infinity ? "" : k.max}}`;
    return klammer(alsJava(k.kind, 2) + w, stufe > 1);
  }

  function liesTests(text) {
    return (text ?? "").split(";").map((t) => t.trim()).filter(Boolean).flatMap((t) => {
      const i = t.lastIndexOf(":");
      const soll = t.slice(i + 1).trim();
      if (i < 0 || (soll !== "ja" && soll !== "nein")) {
        console.warn("regex-tester: Testwort nicht lesbar:", t);
        return [];
      }
      const wort = t.slice(0, i).trim().replaceAll("␣", " ");
      return [{ wort: wort === EPS ? "" : wort, soll: soll === "ja" }];
    });
  }

  // --- Oberfläche ----------------------------------------------------------
  function el(name, eigenschaften = {}, ...kinder) {
    const e = document.createElement(name);
    for (const [k, w] of Object.entries(eigenschaften)) {
      if (k === "klick") e.addEventListener("click", w);
      else if (k in e) e[k] = w;
      else e.setAttribute(k, w);
    }
    e.append(...kinder.filter((k) => k !== null && k !== undefined));
    return e;
  }

  class RegexTester extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.eigene = [];
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.fest = this.hasAttribute("fest");
      this.java = this.getAttribute("schreibweise") === "java";
      this.ausdruck = this.getAttribute("ausdruck") ?? "";
      this.tests = liesTests(this.getAttribute("tests"));
      await this.lade();
      this.baue();
      this.zeige();
    }

    get tabelle() {
      return window.hyperbook?.store?.db?.custom;
    }

    async lade() {
      if (!this.id || !this.tabelle) return;
      try {
        const zeile = await this.tabelle.get(this.id);
        if (!zeile) return;
        const d = JSON.parse(zeile.payload);
        if (d.version !== 1) return;
        if (!this.fest && typeof d.ausdruck === "string") this.ausdruck = d.ausdruck.slice(0, 300);
        if (this.hasAttribute("wechsel") && typeof d.java === "boolean") this.java = d.java;
        if (Array.isArray(d.eigene)) this.eigene = d.eigene.filter((w) => typeof w === "string").slice(0, 30);
      } catch (fehler) {
        console.warn("regex-tester: Stand nicht lesbar", fehler);
      }
    }

    speichere() {
      if (!this.id || !this.tabelle) return;
      clearTimeout(this.uhr);
      this.uhr = setTimeout(async () => {
        try {
          await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, ausdruck: this.ausdruck, java: this.java, eigene: this.eigene }) });
        } catch (fehler) {
          console.warn("regex-tester: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    baue() {
      const stil = el("style");
      stil.textContent = STIL;
      const knopf = (text, klick, mehr = {}) => el("button", { type: "button", textContent: text, klick, ...mehr });
      this.knopf = knopf;
      const rahmen = el("div", { className: "rahmen" }, el("strong", { className: "titel", textContent: this.getAttribute("titel") ?? "Regex-Tester" }));
      if (this.getAttribute("aufgabe")) rahmen.append(el("p", { textContent: this.getAttribute("aufgabe") }));
      this.schreibweise = el("p", { className: "klein" });
      if (this.hasAttribute("wechsel")) {
        this.wahl = ["Unterricht", "Java"].map((name, i) => knopf(name, () => { this.java = i === 1; this.zeige(); this.speichere(); }));
        rahmen.append(el("div", { className: "leiste", role: "group", "aria-label": "Schreibweise" }, ...this.wahl));
      }
      this.feld = el("input", { type: "text", value: this.ausdruck, readOnly: this.fest, maxLength: 300, autocomplete: "off", autocapitalize: "off", spellcheck: false });
      this.feld.addEventListener("input", () => { this.ausdruck = this.feld.value; this.zeige(); this.speichere(); });
      rahmen.append(this.schreibweise, el("label", { className: "feld breit" }, el("span", { textContent: "regulärer Ausdruck" }), this.feld));
      if (!this.fest) {
        this.hilfen = el("div", { className: "leiste" });
        rahmen.append(this.hilfen);
      }
      this.meldung = el("p", { className: "ausgabe", role: "status" });
      this.javaZeile = el("p", { className: "klein java" });
      this.tafel = el("div", { className: "scroll" });
      this.eigen = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: false, maxLength: 200 });
      const form = el("form", { className: "leiste" }, el("label", { className: "feld" }, el("span", { textContent: "eigenes Testwort (leer = ε)" }), this.eigen), el("button", { type: "submit", textContent: "Wort hinzufügen" }));
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const wort = this.eigen.value.replaceAll(EPS, "");
        if (!this.eigene.includes(wort) && !this.tests.some((t) => t.wort === wort) && this.eigene.length < 30) { this.eigene.push(wort); this.speichere(); }
        this.eigen.value = "";
        this.zeige();
      });
      rahmen.append(this.meldung, this.javaZeile, this.tafel, form);
      this.shadowRoot.append(stil, rahmen);
    }

    zeige() {
      this.schreibweise.textContent = this.java
        ? "Schreibweise: Java. Der Punkt steht für ein beliebiges Zeichen, \\d für eine Ziffer, \\. für einen Punkt."
        : "Schreibweise: Unterricht. | heißt „oder“, * „beliebig oft“, ε ist das leere Wort. Alle übrigen Zeichen stehen für sich selbst, auch der Punkt.";
      this.wahl?.forEach((k, i) => k.setAttribute("aria-pressed", String((i === 1) === this.java)));
      this.hilfen?.replaceChildren(...(this.java ? ["|", "*", "+", "?", "[0-9]", "\\d", "\\."] : ["|", "*", "+", "?", "ε", "[0-9]"]).map((t) => this.knopf(t, () => {
        this.feld.setRangeText(t, this.feld.selectionStart, this.feld.selectionEnd, "end");
        this.ausdruck = this.feld.value;
        this.feld.focus();
        this.zeige();
        this.speichere();
      }, { ariaLabel: `${t} einfügen` })));
      const leer = this.ausdruck.trim() === "";
      const r = leer ? {} : uebersetze(this.ausdruck, this.java);
      let falsch = 0;
      const mitSoll = this.tests.length > 0;
      const reihen = [...this.tests, ...this.eigene.map((wort) => ({ wort, soll: null }))].map(({ wort, soll }) => {
        const ist = r.pruefe ? r.pruefe(wort) : null;
        if (ist !== null && soll !== null && ist !== soll) falsch++;
        const zellen = [el("td", { className: "wort", textContent: zeigeWort(wort) })];
        if (mitSoll) zellen.push(el("td", { textContent: soll === null ? "eigenes Wort" : soll ? "passt" : "passt nicht" }));
        zellen.push(el("td", { textContent: ist === null ? "–" : ist ? "passt" : "passt nicht" }));
        if (mitSoll) zellen.push(el("td", { className: ist === null || soll === null ? "" : ist === soll ? "gut" : "schlecht", textContent: ist === null || soll === null ? "" : ist === soll ? "✓ stimmt" : "✗ falsch" }));
        if (soll === null) zellen.push(el("td", {}, this.knopf("✕", () => { this.eigene = this.eigene.filter((w) => w !== wort); this.zeige(); this.speichere(); }, { ariaLabel: `Testwort ${zeigeWort(wort)} entfernen` })));
        return el("tr", {}, ...zellen);
      });
      this.tafel.replaceChildren(...(reihen.length ? [el("table", {}, el("tr", {}, ...(mitSoll ? ["Wort", "soll", "ist", ""] : ["Wort", "Ergebnis"]).map((t) => el("th", { scope: "col", textContent: t }))), ...reihen)] : []));
      this.meldung.className = "ausgabe";
      if (leer) this.meldung.textContent = "Gib einen Ausdruck ein.";
      else if (r.fehler) { this.meldung.textContent = `Ungültiger Ausdruck: ${r.fehler}`; this.meldung.classList.add("schlecht"); }
      else if (!mitSoll) this.meldung.textContent = "Gültiger Ausdruck.";
      else {
        this.meldung.textContent = falsch ? `${this.tests.length - falsch} von ${this.tests.length} Testwörtern ${this.tests.length - falsch === 1 ? "stimmt" : "stimmen"}.` : `Alle ${this.tests.length} Testwörter stimmen. Fällt dir ein Wort ein, das deinen Ausdruck widerlegt?`;
        this.meldung.classList.add(falsch ? "schlecht" : "gut");
      }
      const text = r.baum ? (this.java ? this.ausdruck : alsJava(r.baum)) : null;
      this.javaZeile.replaceChildren(...(text === null ? [] : ["In Java: ", el("code", { textContent: `wort.matches("${text.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}")` })]));
    }
  }

  const STIL = `
    :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
    * { box-sizing: border-box; }
    .rahmen { padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
    .titel { display: block; overflow-wrap: anywhere; }
    p { margin: 8px 0; overflow-wrap: anywhere; }
    .klein { font-size: 0.9rem; }
    section, .werkzeug { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--color-spacer, #a4a4a4); }
    .leiste { display: flex; flex-wrap: wrap; gap: 8px; align-items: end; margin: 8px 0; }
    .scroll { overflow-x: auto; max-width: 100%; }
    button, input[type="text"], textarea { min-height: 44px; border: 1px solid var(--color-text, black); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; padding: 6px 12px; max-width: 100%; }
    button { cursor: pointer; }
    button:disabled { cursor: default; border-style: dashed; border-color: var(--color-spacer, #a4a4a4); color: color-mix(in srgb, var(--color-text, black) 70%, var(--color-background, white)); }
    button.wichtig, button[type="submit"] { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); border-color: transparent; }
    button:focus-visible, input:focus-visible, textarea:focus-visible, summary:focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
    input[type="text"] { width: 180px; font-family: monospace; font-size: 1rem; }
    .feld { display: flex; flex-direction: column; gap: 2px; font-size: 0.85rem; max-width: 100%; }
    summary { cursor: pointer; padding: 10px 0; }
    table { border-collapse: collapse; background: var(--color-background, white); color: var(--color-text, black); }
    th, td { border: 1px solid var(--color-spacer, #a4a4a4); padding: 6px 10px; text-align: left; }
    td.wort { font-family: monospace; font-size: 1rem; }
    .fehler, .schlecht { color: color-mix(in srgb, #b91c1c 60%, var(--color-text, black)); font-weight: bold; }
    .gut { color: color-mix(in srgb, #047857 60%, var(--color-text, black)); font-weight: bold; }
    .meldung:empty, .ausgabe:empty { display: none; }
    .breit input { width: 100%; font-size: 1.15rem; }
    .java code { overflow-wrap: anywhere; }
    .java:empty { display: none; }
    button[aria-pressed="true"] { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
  `;

  // Für Prüfskripte: dieselbe Logik ohne Oberfläche.
  RegexTester.logik = { uebersetze, alsJava, liesTests };

  if (!customElements.get("regex-tester")) customElements.define("regex-tester", RegexTester);
}
