// Automat-Labor: DEA, NEA und Kellerautomaten zeichnen, schrittweise ausführen und gegen Testwörter prüfen.
//
// Festlegungen (dieselben wie im Lernpfad „Automaten und formale Sprachen“):
// - DEA: δ ist eine totale Funktion, also genau ein Übergang je Zustand und Zeichen.
// - NEA: ein Startzustand, beliebig viele Übergänge je Zustand und Zeichen, keine ε-Übergänge.
//   Akzeptiert wird, wenn mindestens ein Weg nach dem ganzen Wort in einem Endzustand endet.
// - Kellerautomat (nichtdeterministisch): Jeder Schritt nimmt das oberste Kellerzeichen weg und legt
//   ein Kellerwort ab, dessen linkes Zeichen danach oben liegt. Unten liegt am Anfang #.
//   Akzeptiert wird, wenn das ganze Wort gelesen und ein Endzustand erreicht ist. Der Kellerinhalt ist egal.
{
  const EPS = "ε";
  const R = 24;
  const MAX_KONFIG = 20000;
  const MAX_KELLER = 200;
  const MAX_ANZEIGE = 300;
  const zeichenVon = (text) => Array.from(text ?? "");
  const zeigeWort = (wort) => (wort === "" ? EPS : wort);

  // --- Logik ohne Oberfläche ---------------------------------------------
  function liesZustaende(text) {
    const zustaende = [];
    let start = null;
    for (const teil of (text ?? "").trim().split(/\s+/).filter(Boolean)) {
      const m = teil.match(/^(>?)([^@*>]+)(\*?)(?:@(-?\d+),(-?\d+))?$/);
      if (!m || zustaende.some((z) => z.name === m[2])) {
        console.warn("automat-labor: Zustand nicht lesbar:", teil);
        continue;
      }
      if (m[1]) start = m[2];
      zustaende.push({ name: m[2], ende: !!m[3], x: m[4] === undefined ? null : +m[4], y: m[5] === undefined ? null : +m[5] });
    }
    ordne(zustaende);
    return { zustaende, start: start ?? zustaende[0]?.name ?? null };
  }

  // Ohne Koordinaten: bis vier Zustände in einer Reihe, sonst in zwei Reihen.
  function ordne(zustaende) {
    if (zustaende.every((z) => z.x !== null)) return;
    const n = zustaende.length;
    const spalten = n <= 4 ? n : Math.ceil(n / 2);
    zustaende.forEach((z, i) => {
      z.x = (i % spalten) * 140;
      z.y = Math.floor(i / spalten) * 150;
    });
  }

  function liesUebergaenge(text, typ, zustaende) {
    const liste = [];
    for (const eintrag of (text ?? "").split(";")) {
      const teile = eintrag.trim().split(/\s+/).filter(Boolean);
      if (!teile.length) continue;
      const von = teile[0];
      const nach = teile[teile.length - 1];
      const bekannt = (name) => zustaende.some((z) => z.name === name);
      if (teile.length < 3 || !bekannt(von) || !bekannt(nach)) {
        console.warn("automat-labor: Übergang nicht lesbar:", eintrag);
        continue;
      }
      for (const mitte of teile.slice(1, -1)) {
        const z = zeichenVon(mitte);
        if (typ === "ka") {
          if (z.length < 5 || z[1] !== "," || z[3] !== "/") {
            console.warn("automat-labor: Kellerübergang nicht lesbar:", mitte);
            continue;
          }
          const neu = z.slice(4).join("");
          liste.push({ von, zeichen: z[0], oben: z[2], neu: neu === EPS ? "" : neu, nach });
        } else for (const einzeln of z) liste.push({ von, zeichen: einzeln, nach });
      }
    }
    return liste;
  }

  function liesTests(text) {
    return (text ?? "").split(";").map((t) => t.trim()).filter(Boolean).flatMap((t) => {
      const i = t.lastIndexOf(":");
      const soll = t.slice(i + 1).trim();
      if (i < 0 || (soll !== "ja" && soll !== "nein")) {
        console.warn("automat-labor: Testwort nicht lesbar:", t);
        return [];
      }
      const wort = t.slice(0, i).trim();
      return [{ wort: wort === EPS ? "" : wort, soll: soll === "ja" }];
    });
  }

  const istEnde = (a, name) => a.zustaende.some((z) => z.name === name && z.ende);
  const ziele = (a, von, zeichen) => a.uebergaenge.filter((u) => u.von === von && u.zeichen === zeichen);

  function maengel(a, alphabet) {
    const liste = [];
    for (const z of a.zustaende) for (const c of alphabet) {
      const t = ziele(a, z.name, c);
      if (t.length === 0) liste.push(`Es fehlt der Übergang von ${z.name} mit ${c}.`);
      if (t.length > 1) liste.push(`Mehrdeutig ist ${z.name} mit ${c}: Das führt zu ${t.map((u) => u.nach).join(" und ")}.`);
    }
    return liste;
  }

  // Ein Schritt eines Kellerautomaten für alle Konfigurationen {z, pos, keller}; keller[0] liegt oben.
  function kellerSchritt(a, wort, konfigs) {
    const neu = new Map();
    for (const k of konfigs) for (const u of a.uebergaenge) {
      if (u.von !== k.z || !k.keller.length || u.oben !== k.keller[0]) continue;
      if (u.zeichen !== EPS && u.zeichen !== wort[k.pos]) continue;
      const n = { z: u.nach, pos: k.pos + (u.zeichen === EPS ? 0 : 1), keller: [...zeichenVon(u.neu), ...k.keller.slice(1)], u };
      neu.set(`${n.z} ${n.pos} ${n.keller.join("")}`, n);
    }
    return neu;
  }

  // Liefert { ergebnis: true | false | null, grund }. null heißt: keine Entscheidung möglich.
  function entscheide(a, typ, wortText) {
    const wort = zeichenVon(wortText);
    if (!a.start) return { ergebnis: null, grund: "Es gibt keinen Startzustand." };
    if (typ === "ka") {
      let front = [{ z: a.start, pos: 0, keller: ["#"] }];
      const gesehen = new Set([`${a.start} 0 #`]);
      let gekappt = false;
      while (front.length) {
        if (front.some((k) => k.pos === wort.length && istEnde(a, k.z))) return { ergebnis: true };
        const naechste = [];
        for (const [schluessel, k] of kellerSchritt(a, wort, front)) {
          if (gesehen.has(schluessel)) continue;
          if (k.keller.length > MAX_KELLER || gesehen.size >= MAX_KONFIG) { gekappt = true; continue; }
          gesehen.add(schluessel);
          naechste.push(k);
        }
        front = naechste;
      }
      return gekappt
        ? { ergebnis: null, grund: "Zu viele Möglichkeiten. Prüfe, ob ε-Übergänge den Keller endlos füllen." }
        : { ergebnis: false };
    }
    let menge = new Set([a.start]);
    for (const c of wort) {
      const neu = new Set();
      for (const z of menge) {
        const t = ziele(a, z, c);
        if (typ === "dea" && t.length !== 1) {
          return { ergebnis: null, grund: t.length ? `Mehrdeutig: Von ${z} führt ${c} zu mehreren Zuständen.` : `Von ${z} fehlt der Übergang mit ${c}.` };
        }
        t.forEach((u) => neu.add(u.nach));
      }
      menge = neu;
    }
    return { ergebnis: [...menge].some((z) => istEnde(a, z)) };
  }

  // --- Oberfläche ----------------------------------------------------------
  function el(name, eigenschaften = {}, ...kinder) {
    const e = document.createElement(name);
    for (const [k, w] of Object.entries(eigenschaften)) {
      if (k === "klick") e.addEventListener("click", w);
      else if (k in e && k !== "list") e[k] = w;
      else e.setAttribute(k, w);
    }
    e.append(...kinder.filter((k) => k !== null && k !== undefined));
    return e;
  }
  function svg(name, eigenschaften = {}, ...kinder) {
    const e = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [k, w] of Object.entries(eigenschaften)) e.setAttribute(k, w);
    e.append(...kinder);
    return e;
  }

  // Ziffern und Buchstaben in Folge kürzer schreiben: 0,1,2,3 wird zu 0–3.
  function fasseZusammen(zeichen) {
    const s = [...new Set(zeichen)].sort();
    const teile = [];
    for (let i = 0; i < s.length; ) {
      let j = i;
      while (j + 1 < s.length && /[0-9a-zA-Z]/.test(s[i]) && s[j + 1].codePointAt(0) === s[j].codePointAt(0) + 1) j++;
      if (j - i >= 3) teile.push(`${s[i]}–${s[j]}`);
      else teile.push(...s.slice(i, j + 1));
      i = j + 1;
    }
    return teile.join(", ");
  }

  const TYPNAME = { dea: "DEA", nea: "NEA", ka: "Kellerautomat" };
  let nummer = 0;

  class AutomatLabor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.nr = ++nummer;
      this.gewaehlt = null;
      this.verbindeVon = null;
      this.verlauf = [];
      this.lauf = null;
      this.geprueft = false;
      this.eigene = [];
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      const typ = (this.getAttribute("typ") ?? "dea").toLowerCase();
      this.typ = TYPNAME[typ] ? typ : "dea";
      this.fest = this.hasAttribute("fest");
      this.frei = this.hasAttribute("frei") && !this.fest;
      this.nur = (this.getAttribute("nur") ?? "diagramm tabelle lauf tests").split(/[\s,]+/);
      this.tests = liesTests(this.getAttribute("tests"));
      this.kelleralphabet = this.hasAttribute("kelleralphabet") ? zeichenVon(this.getAttribute("kelleralphabet")) : null;
      this.setzeAnfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    setzeAnfang() {
      const { zustaende, start } = liesZustaende(this.getAttribute("zustaende") ?? ">z0");
      this.automat = { zustaende, start, uebergaenge: liesUebergaenge(this.getAttribute("uebergaenge"), this.typ, zustaende) };
      this.alphabet = [...new Set(zeichenVon(this.getAttribute("alphabet") ?? "ab"))];
    }

    // --- Speicher ---
    get tabelle() {
      return window.hyperbook?.store?.db?.custom;
    }

    async lade() {
      if (!this.id || !this.tabelle) return;
      try {
        const zeile = await this.tabelle.get(this.id);
        if (!zeile) return;
        const d = JSON.parse(zeile.payload);
        const text = (t) => typeof t === "string";
        if (d.version !== 1) return;
        if (Array.isArray(d.eigene)) this.eigene = d.eigene.filter(text).slice(0, 30);
        if (this.fest || !Array.isArray(d.zustaende) || !Array.isArray(d.uebergaenge)) return;
        const namen = new Set(d.zustaende.map((z) => z?.name));
        const gut =
          d.zustaende.every((z) => text(z?.name) && z.name && Number.isFinite(z.x) && Number.isFinite(z.y)) &&
          namen.size === d.zustaende.length &&
          d.uebergaenge.every((u) => u && namen.has(u.von) && namen.has(u.nach) && text(u.zeichen) && (this.typ !== "ka" || (text(u.oben) && text(u.neu)))) &&
          (d.start === null || namen.has(d.start));
        if (!gut) return;
        this.automat = { zustaende: d.zustaende.map((z) => ({ name: z.name, x: z.x, y: z.y, ende: !!z.ende })), start: d.start, uebergaenge: d.uebergaenge };
        if (this.frei && Array.isArray(d.alphabet) && d.alphabet.length && d.alphabet.every(text)) this.alphabet = d.alphabet;
      } catch (fehler) {
        console.warn("automat-labor: Stand nicht lesbar", fehler);
      }
    }

    speichere() {
      if (!this.id || !this.tabelle) return;
      clearTimeout(this.uhr);
      this.uhr = setTimeout(async () => {
        try {
          const payload = JSON.stringify({ version: 1, ...this.automat, alphabet: this.alphabet, eigene: this.eigene });
          await this.tabelle.put({ id: this.id, payload });
        } catch (fehler) {
          console.warn("automat-labor: Stand nicht gespeichert", fehler);
        }
      }, 250);
    }

    // Jede Änderung am Automaten läuft hier durch: merken, ändern, neu zeichnen, speichern.
    aendere(aktion, meldung = "") {
      this.verlauf.push(JSON.stringify([this.automat, this.alphabet]));
      if (this.verlauf.length > 100) this.verlauf.shift();
      aktion();
      this.lauf = null;
      this.geprueft = false;
      this.melde(meldung);
      this.zeige();
      this.speichere();
    }

    melde(text, fehler = false) {
      if (!this.meldung) return;
      this.meldung.textContent = text;
      this.meldung.className = fehler ? "meldung fehler" : "meldung";
    }

    // --- Aufbau ---
    baue() {
      const zeigt = (teil) => this.nur.includes(teil);
      const stil = el("style");
      stil.textContent = STIL;
      const rahmen = el("div", { className: "rahmen" });
      const titel = this.getAttribute("titel") ?? (this.nur.length === 1 ? "" : `Automat-Labor: ${TYPNAME[this.typ]}`);
      if (titel) rahmen.append(el("strong", { className: "titel", textContent: titel }));
      if (this.getAttribute("aufgabe")) rahmen.append(el("p", { textContent: this.getAttribute("aufgabe") }));
      if (this.nur.length > 1) rahmen.append((this.alphabetZeile = el("p", { className: "klein" })));

      if (zeigt("diagramm")) {
        this.bild = svg("svg", { class: "bild" });
        this.kasten = el("div", { className: "scroll diagramm" }, this.bild);
        rahmen.append(this.kasten);
        if (!this.fest) this.baueZiehen();
      }
      if (!this.fest) rahmen.append(this.baueWerkzeug());
      if (zeigt("tabelle")) {
        this.tafel = el("div", { className: "scroll" });
        this.zustand = el("p", { className: "klein", role: "status" });
        const inhalt = [el("summary", { textContent: this.typ === "ka" ? "Übergänge als Tabelle" : "Zustandsübergangstabelle" }), this.tafel];
        rahmen.append(el("details", { open: true }, ...inhalt), this.zustand);
      }
      if (zeigt("lauf")) rahmen.append(this.baueLauf());
      if (zeigt("tests")) rahmen.append(this.baueTests());
      this.shadowRoot.append(stil, rahmen);
    }

    knopf(text, klick, mehr = {}) {
      return el("button", { type: "button", textContent: text, klick, ...mehr });
    }

    feld(name, eingabe) {
      return el("label", { className: "feld" }, el("span", { textContent: name }), eingabe);
    }

    baueWerkzeug() {
      const ka = this.typ === "ka";
      this.rueck = this.knopf("Rückgängig", () => this.rueckgaengig());
      const leiste = el("div", { className: "leiste" },
        this.knopf("+ Zustand", () => this.neuerZustand()),
        this.rueck,
        this.knopf("Zurücksetzen", () => this.aendere(() => { this.setzeAnfang(); this.gewaehlt = null; this.verbindeVon = null; }, "Zurück auf Anfang. Mit „Rückgängig“ holst du deinen Automaten wieder.")));
      this.auswahl = el("div", { className: "leiste auswahl" });
      this.von = el("select");
      this.nach = el("select");
      this.lies = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: false, className: "kurz" });
      const felder = [this.feld("von", this.von), this.feld(ka ? "lies" : "Zeichen", this.lies)];
      if (ka) {
        this.oben = el("input", { type: "text", autocomplete: "off", spellcheck: false, className: "kurz", value: "#" });
        this.neu = el("input", { type: "text", autocomplete: "off", spellcheck: false, className: "kurz" });
        felder.push(this.feld("Keller oben", this.oben), this.feld("ersetze durch", this.neu));
      }
      felder.push(this.feld("nach", this.nach));
      const form = el("form", { className: "leiste" }, ...felder, el("button", { type: "submit", textContent: "Übergang eintragen" }));
      form.addEventListener("submit", (e) => { e.preventDefault(); this.neuerUebergang(); });
      this.meldung = el("p", { className: "meldung", role: "status" });
      this.chips = el("div", { className: "leiste chips", role: "group", "aria-label": "Übergänge löschen" });
      const teile = [leiste, this.auswahl, form, this.meldung, el("details", {}, el("summary", { textContent: "Übergänge löschen" }), this.chips)];
      if (this.frei) {
        this.alphabetFeld = el("input", { type: "text", value: this.alphabet.join(""), autocomplete: "off", spellcheck: false });
        this.alphabetFeld.addEventListener("change", () => this.neuesAlphabet());
        teile.unshift(el("div", { className: "leiste" }, this.feld("Eingabealphabet (alle Zeichen hintereinander)", this.alphabetFeld)));
      }
      const hilfe = ka
        ? "Leere Felder bedeuten ε. Bei „ersetze durch“ liegt das linke Zeichen danach oben: A# legt ein A auf das #."
        : "Mehrere Zeichen auf einmal: Schreibe sie hintereinander, zum Beispiel ab.";
      teile.push(el("p", { className: "klein", textContent: `${hilfe} Zustände verschiebst du mit dem Finger, der Maus oder den Pfeiltasten. Mit der Eingabetaste wählst du einen Zustand aus.` }));
      return el("div", { className: "werkzeug" }, ...teile);
    }

    baueLauf() {
      this.wortFeld = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: false, value: zeichenVon(this.getAttribute("wort") ?? "").filter((c) => c !== EPS).join("") });
      this.wortFeld.addEventListener("input", () => { this.lauf = null; this.zeigeLauf(); this.zeichne(); });
      this.wortFeld.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); this.schritt(); } });
      this.schrittKnopf = this.knopf("Schritt", () => this.schritt());
      this.zurueckKnopf = this.knopf("Schritt zurück", () => { this.lauf.pop(); this.zeigeLauf(); this.zeichne(); });
      this.endeKnopf = this.knopf("Bis zum Ende", () => { let i = 0; do this.schritt(false); while (!this.fertig() && ++i < 400); this.zeigeLauf(); this.zeichne(); });
      this.neuKnopf = this.knopf("Von vorn", () => { this.lauf = null; this.zeigeLauf(); this.zeichne(); });
      this.band = el("div", { className: "band" });
      this.konfigs = el("div", { className: "konfigs" });
      this.ausgabe = el("p", { className: "ausgabe", role: "status" });
      return el("section", {}, el("strong", { textContent: "Schritt für Schritt" }),
        el("div", { className: "leiste" }, this.feld("Wort (leer = ε)", this.wortFeld), this.schrittKnopf, this.zurueckKnopf, this.endeKnopf, this.neuKnopf),
        this.band, this.konfigs, this.ausgabe);
    }

    baueTests() {
      this.eigenFeld = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: false });
      const form = el("form", { className: "leiste" }, this.feld("eigenes Testwort (leer = ε)", this.eigenFeld),
        el("button", { type: "submit", textContent: "Wort hinzufügen" }),
        this.knopf("Testwörter prüfen", () => { this.geprueft = true; this.zeigeTests(); }, { className: "wichtig" }));
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const wort = this.eigenFeld.value.trim().replaceAll(EPS, "");
        const fremd = zeichenVon(wort).find((c) => !this.alphabet.includes(c));
        if (fremd) { this.testText.textContent = `${fremd} gehört nicht zum Alphabet.`; return; }
        if (!this.eigene.includes(wort) && !this.tests.some((t) => t.wort === wort) && this.eigene.length < 30) {
          this.eigene.push(wort);
          this.speichere();
        }
        this.eigenFeld.value = "";
        this.geprueft = true;
        this.zeigeTests();
      });
      this.testTafel = el("div", { className: "scroll" });
      this.testText = el("p", { className: "ausgabe", role: "status" });
      return el("section", {}, el("strong", { textContent: "Testwörter" }), form, this.testTafel, this.testText);
    }

    // --- Bearbeiten ---
    neuerZustand() {
      const { zustaende } = this.automat;
      if (zustaende.length >= 20) return this.melde("Mehr als 20 Zustände passen hier nicht.", true);
      let i = 0;
      while (zustaende.some((z) => z.name === `z${i}`)) i++;
      let x = 0, y = 0;
      const frei = () => zustaende.every((z) => Math.hypot(z.x - x, z.y - y) > 90);
      while (!frei()) { x += 140; if (x > 420) { x = 0; y += 130; } }
      this.aendere(() => {
        zustaende.push({ name: `z${i}`, x, y, ende: false });
        this.automat.start ??= `z${i}`;
        this.gewaehlt = `z${i}`;
      }, `Zustand z${i} ist da.`);
    }

    benenne(alt, neu) {
      if (neu === alt) return;
      if (!/^[^\s@*>;,:]{1,8}$/.test(neu)) return this.melde("Ein Name hat 1 bis 8 Zeichen, ohne Leerzeichen und ohne @ * > ; , :", true);
      if (this.automat.zustaende.some((z) => z.name === neu)) return this.melde(`Den Zustand ${neu} gibt es schon.`, true);
      this.aendere(() => {
        const a = this.automat;
        a.zustaende.find((z) => z.name === alt).name = neu;
        a.uebergaenge.forEach((u) => { if (u.von === alt) u.von = neu; if (u.nach === alt) u.nach = neu; });
        if (a.start === alt) a.start = neu;
        this.gewaehlt = neu;
      }, `${alt} heißt jetzt ${neu}.`);
    }

    loescheZustand(name) {
      this.aendere(() => {
        const a = this.automat;
        a.zustaende = a.zustaende.filter((z) => z.name !== name);
        a.uebergaenge = a.uebergaenge.filter((u) => u.von !== name && u.nach !== name);
        if (a.start === name) a.start = null;
        this.gewaehlt = null;
        this.verbindeVon = null;
      }, `Zustand ${name} ist gelöscht.`);
    }

    neuerUebergang() {
      const von = this.von.value, nach = this.nach.value;
      if (!von || !nach) return this.melde("Lege zuerst einen Zustand an.", true);
      const roh = this.lies.value.replace(/\s/g, "");
      const vorhanden = this.automat.uebergaenge;
      const dazu = [];
      if (this.typ === "ka") {
        const lies = zeichenVon(roh || EPS);
        const oben = zeichenVon(this.oben.value.trim());
        const neu = this.neu.value.replace(/\s/g, "").replaceAll(EPS, "");
        if (lies.length !== 1) return this.melde("Ein Schritt liest höchstens ein Zeichen.", true);
        if (lies[0] !== EPS && !this.alphabet.includes(lies[0])) return this.melde(`${lies[0]} gehört nicht zum Alphabet {${this.alphabet.join(", ")}}.`, true);
        if (oben.length !== 1 || oben[0] === EPS) return this.melde("Bei „Keller oben“ steht genau ein Kellerzeichen. Aus einem leeren Keller geht es nicht weiter.", true);
        const fremd = this.kelleralphabet && [...oben, ...zeichenVon(neu)].find((c) => !this.kelleralphabet.includes(c));
        if (fremd) return this.melde(`${fremd} gehört nicht zum Kelleralphabet {${this.kelleralphabet.join(", ")}}.`, true);
        dazu.push({ von, zeichen: lies[0], oben: oben[0], neu, nach });
      } else {
        const lies = [...new Set(zeichenVon(roh))].filter((c) => c !== "," || this.alphabet.includes(","));
        if (!lies.length || lies.includes(EPS)) return this.melde("Jeder Übergang liest genau ein Zeichen. ε-Übergänge gibt es in diesem Lernpfad nur beim Kellerautomaten.", true);
        const fremd = lies.find((c) => !this.alphabet.includes(c));
        if (fremd) return this.melde(`${fremd} gehört nicht zum Alphabet {${this.alphabet.join(", ")}}.`, true);
        lies.forEach((zeichen) => dazu.push({ von, zeichen, nach }));
      }
      const gleich = (a, b) => a.von === b.von && a.nach === b.nach && a.zeichen === b.zeichen && a.oben === b.oben && a.neu === b.neu;
      const neue = dazu.filter((d) => !vorhanden.some((v) => gleich(v, d)));
      if (!neue.length) return this.melde("Diesen Übergang gibt es schon.", true);
      const doppelt = this.typ === "dea" && neue.find((d) => vorhanden.some((v) => v.von === d.von && v.zeichen === d.zeichen));
      this.aendere(() => vorhanden.push(...neue), doppelt
        ? `Achtung, mehrdeutig: Von ${von} gibt es mit ${doppelt.zeichen} schon einen Übergang. Ein DEA erlaubt nur einen.`
        : "Übergang eingetragen.");
      if (doppelt) this.meldung.className = "meldung fehler";
      this.lies.value = "";
      this.lies.focus();
    }

    neuesAlphabet() {
      const neu = [...new Set(zeichenVon(this.alphabetFeld.value.replace(/[\s,]/g, "")))].filter((c) => c !== EPS).slice(0, 40);
      if (!neu.length) { this.alphabetFeld.value = this.alphabet.join(""); return this.melde("Das Alphabet braucht mindestens ein Zeichen.", true); }
      this.aendere(() => {
        this.alphabet = neu;
        this.automat.uebergaenge = this.automat.uebergaenge.filter((u) => u.zeichen === EPS || neu.includes(u.zeichen));
        this.eigene = this.eigene.filter((w) => zeichenVon(w).every((c) => neu.includes(c)));
      }, "Alphabet geändert. Übergänge mit anderen Zeichen sind entfernt.");
    }

    rueckgaengig() {
      const alt = this.verlauf.pop();
      if (!alt) return;
      [this.automat, this.alphabet] = JSON.parse(alt);
      if (!this.automat.zustaende.some((z) => z.name === this.gewaehlt)) this.gewaehlt = null;
      this.verbindeVon = null;
      this.lauf = null;
      this.geprueft = false;
      this.melde("Letzte Änderung zurückgenommen.");
      this.zeige();
      this.speichere();
    }

    waehle(name) {
      if (this.verbindeVon) {
        this.von.value = this.verbindeVon;
        this.nach.value = name;
        this.melde(`Übergang von ${this.verbindeVon} nach ${name}: Gib jetzt das Zeichen ein.`);
        this.verbindeVon = null;
        this.zeichne();
        this.zeigeAuswahl();
        this.lies.focus();
        return;
      }
      this.gewaehlt = this.gewaehlt === name ? null : name;
      if (this.gewaehlt) this.von.value = name;
      this.zeichne();
      this.zeigeAuswahl();
    }

    baueZiehen() {
      let ziel = null;
      const punkt = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(this.bild.getScreenCTM().inverse());
      this.bild.addEventListener("pointerdown", (e) => {
        const name = e.target.closest?.("[data-zustand]")?.dataset.zustand;
        if (name === undefined || e.button > 0) return;
        const z = this.automat.zustaende.find((q) => q.name === name);
        const p = punkt(e);
        ziel = { z, dx: z.x - p.x, dy: z.y - p.y, x: e.clientX, y: e.clientY, bewegt: false, vorher: JSON.stringify([this.automat, this.alphabet]) };
        this.bild.setPointerCapture(e.pointerId);
      });
      this.bild.addEventListener("pointermove", (e) => {
        if (!ziel) return;
        if (!ziel.bewegt && Math.hypot(e.clientX - ziel.x, e.clientY - ziel.y) < 6) return;
        ziel.bewegt = true;
        const p = punkt(e);
        ziel.z.x = Math.round(Math.min(900, Math.max(-300, p.x + ziel.dx)));
        ziel.z.y = Math.round(Math.min(700, Math.max(-300, p.y + ziel.dy)));
        this.zeichne(true);
      });
      const los = (e) => {
        if (!ziel) return;
        const { z, bewegt, vorher } = ziel;
        ziel = null;
        if (bewegt) {
          this.verlauf.push(vorher);
          this.zeichne();
          this.zeigeWerkzeug();
          this.speichere();
        } else if (e.type === "pointerup") this.waehle(z.name);
      };
      this.bild.addEventListener("pointerup", los);
      this.bild.addEventListener("pointercancel", los);
      this.bild.addEventListener("keydown", (e) => {
        const name = e.target.dataset?.zustand;
        if (name === undefined) return;
        const weg = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
        if (weg) {
          e.preventDefault();
          this.verlauf.push(JSON.stringify([this.automat, this.alphabet]));
          const z = this.automat.zustaende.find((q) => q.name === name);
          z.x += weg[0];
          z.y += weg[1];
          this.zeichne();
          this.zeigeWerkzeug();
          this.speichere();
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.waehle(name);
        } else if (e.key === "Delete") {
          e.preventDefault();
          this.loescheZustand(name);
        } else if (e.key === "Escape" && this.verbindeVon) {
          this.verbindeVon = null;
          this.melde("");
          this.zeichne();
        }
      });
    }

    // --- Lauf ---
    pruefeWort() {
      const wort = zeichenVon(this.wortFeld.value.trim()).filter((c) => c !== EPS);
      const fremd = wort.find((c) => !this.alphabet.includes(c));
      return { wort, fehler: fremd ? `${fremd} gehört nicht zum Alphabet {${this.alphabet.join(", ")}}.` : !this.automat.start ? "Lege zuerst einen Startzustand fest." : null };
    }

    schritt(anzeigen = true) {
      const { wort, fehler } = this.pruefeWort();
      if (fehler) { this.ausgabe.textContent = fehler; return; }
      if (!this.lauf) {
        this.wort = wort;
        this.lauf = [{ konfigs: [{ z: this.automat.start, pos: 0, keller: ["#"] }] }];
      } else if (!this.fertig()) {
        const jetzt = this.lauf[this.lauf.length - 1];
        const a = this.automat;
        if (this.typ === "ka") {
          const neu = [...kellerSchritt(a, wort, jetzt.konfigs).values()].filter((k) => k.keller.length <= MAX_KELLER);
          this.lauf.push({ konfigs: neu.slice(0, MAX_ANZEIGE), gekappt: jetzt.gekappt || neu.length > MAX_ANZEIGE });
        } else {
          const pos = jetzt.konfigs[0].pos;
          const benutzt = jetzt.konfigs.flatMap((k) => ziele(a, k.z, wort[pos]));
          if (this.typ === "dea" && benutzt.length !== 1) {
            const z = jetzt.konfigs[0].z;
            this.lauf.push({ konfigs: jetzt.konfigs, abbruch: benutzt.length
              ? `Abbruch: Von ${z} führt ${wort[pos]} zu ${benutzt.map((u) => u.nach).join(" und ")}. Das ist mehrdeutig, ein DEA erlaubt genau einen Übergang.`
              : `Abbruch: Von ${z} fehlt der Übergang mit ${wort[pos]}. Ein DEA braucht für jedes Zeichen genau einen Übergang.` });
          } else {
            const namen = [...new Set(benutzt.map((u) => u.nach))];
            this.lauf.push({ konfigs: namen.map((z) => ({ z, pos: pos + 1 })), benutzt, pos: pos + 1 });
          }
        }
      }
      if (anzeigen) { this.zeigeLauf(); this.zeichne(); }
    }

    fertig() {
      const s = this.lauf?.[this.lauf.length - 1];
      if (!s) return false;
      if (s.abbruch || !s.konfigs.length) return true;
      if (this.typ === "ka") return s.konfigs.some((k) => k.pos === this.wort.length && istEnde(this.automat, k.z)) || this.lauf.length > 400;
      return s.konfigs[0].pos === this.wort.length;
    }

    zeigeLauf() {
      if (!this.ausgabe) return;
      const s = this.lauf?.[this.lauf.length - 1];
      const fertig = this.fertig();
      this.schrittKnopf.disabled = this.endeKnopf.disabled = fertig;
      this.schrittKnopf.textContent = s ? "Schritt" : "Start";
      this.zurueckKnopf.disabled = !this.lauf || this.lauf.length < 2;
      this.neuKnopf.disabled = !this.lauf;
      this.band.replaceChildren();
      this.konfigs.replaceChildren();
      this.ausgabe.className = "ausgabe";
      if (!s) { this.ausgabe.textContent = ""; return; }
      const ka = this.typ === "ka";
      const n = this.wort.length;
      if (!ka) {
        const pos = s.konfigs[0]?.pos ?? s.pos;
        this.wort.forEach((c, i) => this.band.append(el("span", { className: i < pos ? "gelesen" : i === pos ? "dran" : "", textContent: c })));
      } else {
        s.konfigs.slice(0, 12).forEach((k) => this.konfigs.append(el("div", { className: "konfig" },
          el("span", {}, "Zustand ", el("b", { textContent: k.z })),
          el("span", {}, "Rest ", el("b", { textContent: this.wort.slice(k.pos).join("") || EPS })),
          el("span", { className: "keller", "aria-label": `Keller von oben: ${k.keller.join(" ") || "leer"}` },
            ...(k.keller.length ? k.keller.slice(0, 12) : ["leer"]).map((c) => el("i", { textContent: c })),
            k.keller.length > 12 ? "…" : ""))));
        if (s.konfigs.length > 12) this.konfigs.append(el("span", { textContent: `und ${s.konfigs.length - 12} weitere` }));
      }
      const zustaende = s.konfigs.map((k) => k.z);
      const endet = s.konfigs.filter((k) => (ka ? k.pos === n : true) && istEnde(this.automat, k.z)).map((k) => k.z);
      let text;
      if (s.abbruch) text = s.abbruch;
      else if (!s.konfigs.length) text = `Kein Weg geht weiter. Das Wort ${zeigeWort(this.wort.join(""))} wird nicht akzeptiert.`;
      else if (fertig && endet.length) text = `Akzeptiert: Das Wort ${zeigeWort(this.wort.join(""))} ist ganz gelesen, und ${endet[0]} ist ein Endzustand.`;
      else if (fertig && ka) text = "Nach 400 Schritten gibt es kein Ergebnis. Prüfe, ob ε-Übergänge endlos weiterlaufen.";
      else if (fertig) text = `Nicht akzeptiert: Das Wort ${zeigeWort(this.wort.join(""))} ist ganz gelesen, aber ${zustaende.length === 1 ? `${zustaende[0]} ist kein Endzustand` : "keiner der erreichten Zustände ist ein Endzustand"}.`;
      else if (ka) text = `Schritt ${this.lauf.length - 1}: ${s.konfigs.length === 1 ? "eine Möglichkeit" : `${s.konfigs.length} Möglichkeiten gleichzeitig`}.${s.gekappt ? " Weitere Möglichkeiten sind hier weggelassen." : ""}`;
      else if (this.typ === "nea") text = `Mögliche Zustände: {${zustaende.join(", ")}}. Als Nächstes kommt ${this.wort[s.konfigs[0].pos]}.`;
      else text = `Zustand ${zustaende[0]}. Als Nächstes kommt ${this.wort[s.konfigs[0].pos]}.`;
      this.ausgabe.textContent = text;
      if (fertig) this.ausgabe.classList.add(endet.length && !s.abbruch ? "gut" : "schlecht");
    }

    // --- Anzeige ---
    zeige() {
      if (this.alphabetZeile) {
        this.alphabetZeile.textContent = `Eingabealphabet: {${fasseZusammen(this.alphabet)}}${this.kelleralphabet ? ` · Kelleralphabet: {${this.kelleralphabet.join(", ")}}, am Anfang liegt # im Keller` : ""}`;
      }
      this.zeichne();
      this.zeigeWerkzeug();
      this.zeigeTabelle();
      this.zeigeLauf();
      this.zeigeTests();
    }

    zeigeWerkzeug() {
      if (this.fest) return;
      const { zustaende, uebergaenge } = this.automat;
      this.rueck.disabled = !this.verlauf.length;
      if (this.alphabetFeld) this.alphabetFeld.value = this.alphabet.join("");
      for (const wahl of [this.von, this.nach]) {
        const alt = wahl.value;
        wahl.replaceChildren(...zustaende.map((z) => el("option", { value: z.name, textContent: z.name })));
        if (zustaende.some((z) => z.name === alt)) wahl.value = alt;
      }
      if (this.gewaehlt) this.von.value = this.gewaehlt;
      this.chips.replaceChildren(...uebergaenge.map((u, i) => {
        const text = this.typ === "ka" ? `${u.von}, ${u.zeichen}, ${u.oben} / ${u.neu || EPS}, ${u.nach}` : `${u.von} mit ${u.zeichen} nach ${u.nach}`;
        return this.knopf(`${text} ✕`, () => { this.aendere(() => this.automat.uebergaenge.splice(i, 1), "Übergang gelöscht."); (this.chips.children[i] ?? this.chips.lastChild)?.focus(); }, { ariaLabel: `Übergang löschen: ${text}` });
      }));
      if (!uebergaenge.length) this.chips.append("Es gibt noch keine Übergänge.");
      this.zeigeAuswahl();
    }

    zeigeAuswahl() {
      const z = this.automat.zustaende.find((q) => q.name === this.gewaehlt);
      if (!z) {
        this.auswahl.replaceChildren(el("span", { className: "klein", textContent: "Wähle im Diagramm einen Zustand aus, um ihn zu ändern." }));
        return;
      }
      const name = el("input", { type: "text", value: z.name, maxLength: 8, className: "kurz", autocomplete: "off", spellcheck: false });
      name.addEventListener("change", () => this.benenne(z.name, name.value.trim()));
      const ende = el("input", { type: "checkbox", checked: z.ende });
      ende.addEventListener("change", () => {
        this.aendere(() => (this.automat.zustaende.find((q) => q.name === z.name).ende = ende.checked), `${z.name} ist jetzt ${ende.checked ? "ein" : "kein"} Endzustand.`);
        this.auswahl.querySelector("input[type=checkbox]")?.focus();
      });
      this.auswahl.replaceChildren(
        this.feld("ausgewählter Zustand", name),
        el("label", { className: "haken" }, ende, "Endzustand"),
        this.knopf("Zum Startzustand machen", () => this.aendere(() => (this.automat.start = z.name), `${z.name} ist jetzt der Startzustand.`), { disabled: this.automat.start === z.name }),
        this.knopf("Übergang ziehen", () => { this.verbindeVon = z.name; this.melde(`Wähle jetzt im Diagramm, wohin der Übergang von ${z.name} führt. Auch ${z.name} selbst ist möglich.`); this.zeichne(); this.bild?.querySelector("[data-zustand]")?.focus(); }),
        this.knopf("Zustand löschen", () => this.loescheZustand(z.name)));
    }

    zeigeTabelle() {
      if (!this.tafel) return;
      const a = this.automat;
      const kopf = (texte) => el("tr", {}, ...texte.map((t) => el("th", { scope: "col", textContent: t })));
      const tabelle = el("table");
      if (this.typ === "ka") {
        tabelle.append(kopf(["Zustand", "Eingabe", "Keller oben", "neuer Zustand", "ersetze durch"]),
          ...a.uebergaenge.map((u) => el("tr", {}, ...[u.von, u.zeichen, u.oben, u.nach, u.neu || EPS].map((t) => el("td", { textContent: t })))));
        const enden = a.zustaende.filter((z) => z.ende).map((z) => z.name);
        this.zustand.textContent = `Startzustand: ${a.start ?? "fehlt"} · Endzustände: {${enden.join(", ")}}`;
      } else {
        tabelle.append(kopf(["Zustand", ...this.alphabet]), ...a.zustaende.map((z) => el("tr", {},
          el("th", { scope: "row", textContent: `${z.name === a.start ? "→ " : ""}${z.name}${z.ende ? " (Ende)" : ""}` }),
          ...this.alphabet.map((c) => {
            const t = ziele(a, z.name, c).map((u) => u.nach);
            if (this.typ === "nea") return el("td", { textContent: t.length ? `{${t.join(", ")}}` : "∅" });
            return el("td", { textContent: t.length === 1 ? t[0] : t.length ? `${t.join(", ")} mehrdeutig` : "fehlt", className: t.length === 1 ? "" : "fehler" });
          }))));
        if (this.typ === "dea") {
          const m = maengel(a, this.alphabet);
          if (!a.start) m.unshift("Es fehlt ein Startzustand.");
          this.zustand.textContent = m.length ? `Noch kein DEA. ${m.slice(0, 3).join(" ")}${m.length > 3 ? ` Dazu ${m.length === 4 ? "kommt eine weitere Stelle" : `kommen ${m.length - 3} weitere Stellen`}.` : ""}` : "Gültiger DEA: genau ein Übergang für jeden Zustand und jedes Zeichen.";
          this.zustand.className = m.length ? "klein fehler" : "klein";
        } else this.zustand.textContent = a.start ? "Ein NEA darf hier leere Mengen und Mengen mit mehreren Zuständen haben." : "Es fehlt ein Startzustand.";
      }
      this.tafel.replaceChildren(tabelle);
    }

    zeigeTests() {
      if (!this.testTafel) return;
      const zeilen = [...this.tests, ...this.eigene.map((wort) => ({ wort, soll: null }))];
      this.testText.className = "ausgabe";
      if (!zeilen.length) {
        this.testTafel.replaceChildren();
        this.testText.textContent = "Füge Wörter hinzu, die du prüfen möchtest.";
        return;
      }
      let falsch = 0;
      const mitSoll = this.tests.length > 0;
      const reihen = zeilen.map(({ wort, soll }) => {
        const r = this.geprueft ? entscheide(this.automat, this.typ, wort) : null;
        const passt = r && r.ergebnis === soll;
        if (r && soll !== null && !passt) falsch++;
        const ist = !r ? "–" : r.ergebnis === null ? r.grund : r.ergebnis ? "akzeptiert" : "nicht akzeptiert";
        const zellen = [el("td", { className: "wort", textContent: zeigeWort(wort) })];
        if (mitSoll) zellen.push(el("td", { textContent: soll === null ? "eigenes Wort" : soll ? "akzeptieren" : "nicht akzeptieren" }));
        zellen.push(el("td", { textContent: ist }));
        if (mitSoll) zellen.push(el("td", { className: !r || soll === null ? "" : passt ? "gut" : "schlecht", textContent: !r || soll === null ? "" : passt ? "✓ stimmt" : "✗ falsch" }));
        if (soll === null) zellen.push(el("td", {}, this.knopf("✕", () => { this.eigene = this.eigene.filter((w) => w !== wort); this.speichere(); this.zeigeTests(); }, { ariaLabel: `Testwort ${zeigeWort(wort)} entfernen` })));
        return el("tr", {}, ...zellen);
      });
      const kopf = el("tr", {}, ...(mitSoll ? ["Wort", "soll", "ist", ""] : ["Wort", "Ergebnis"]).map((t) => el("th", { scope: "col", textContent: t })));
      this.testTafel.replaceChildren(el("table", {}, kopf, ...reihen));
      if (!this.geprueft || !mitSoll) { this.testText.textContent = ""; return; }
      const grenze = Number(this.getAttribute("max-zustaende")) || Infinity;
      const anzahl = this.automat.zustaende.length;
      const dea = this.typ !== "dea" || !maengel(this.automat, this.alphabet).length;
      const gut = !falsch && anzahl <= grenze && dea;
      this.testText.textContent = falsch
        ? `${this.tests.length - falsch} von ${this.tests.length} Testwörtern ${this.tests.length - falsch === 1 ? "stimmt" : "stimmen"}.`
        : !dea ? "Alle Testwörter stimmen, aber der Automat ist noch kein DEA. Sieh dir die Tabelle an."
        : anzahl > grenze ? `Alle Testwörter stimmen. Dein Automat hat aber ${anzahl} Zustände, gesucht sind höchstens ${grenze}.`
        : `Alle ${this.tests.length} Testwörter stimmen. Ein Beweis ist das noch nicht: Begründe zusätzlich, warum dein Automat für alle Wörter richtig arbeitet.`;
      this.testText.classList.add(gut ? "gut" : "schlecht");
    }

    beschreibung() {
      const a = this.automat;
      return `Zustandsübergangsdiagramm. Startzustand ${a.start}. Endzustände: ${a.zustaende.filter((z) => z.ende).map((z) => z.name).join(", ") || "keine"}. Übergänge: ${a.uebergaenge.map((u) => `${u.von} nach ${u.nach} mit ${this.beschriftung(u)}`).join("; ")}.`;
    }

    beschriftung(u) {
      return this.typ === "ka" ? `${u.zeichen}, ${u.oben} / ${u.neu || EPS}` : u.zeichen;
    }

    // Beim Ziehen bleibt der Ausschnitt stehen, damit das Bild nicht unter dem Finger wegrutscht.
    zeichne(ausschnittBleibt = false) {
      if (!this.bild) return;
      const { zustaende, uebergaenge, start } = this.automat;
      const s = this.lauf?.[this.lauf.length - 1];
      const aktiv = new Set(s?.konfigs.map((k) => k.z) ?? []);
      const benutzt = new Set((s?.benutzt ?? s?.konfigs.map((k) => k.u).filter(Boolean) ?? []).map((u) => `${u.von} ${u.nach}`));
      const fokus = this.shadowRoot.activeElement?.dataset?.zustand;
      const kasten = { x1: 0, y1: 0, x2: 0, y2: 0, leer: true };
      const merke = (x, y, rx = 0, ry = rx) => {
        if (kasten.leer) Object.assign(kasten, { x1: x - rx, y1: y - ry, x2: x + rx, y2: y + ry, leer: false });
        kasten.x1 = Math.min(kasten.x1, x - rx); kasten.y1 = Math.min(kasten.y1, y - ry);
        kasten.x2 = Math.max(kasten.x2, x + rx); kasten.y2 = Math.max(kasten.y2, y + ry);
      };
      const spitze = `pfeil-${this.nr}`;
      const inhalt = [svg("defs", {}, svg("marker", { id: spitze, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 9, markerHeight: 9, markerUnits: "userSpaceOnUse", orient: "auto-start-reverse" }, svg("path", { d: "M0 0 L10 5 L0 10 z", class: "spitze" })))];
      const texte = [];
      const pfeil = (d, an) => inhalt.push(svg("path", { d, class: an ? "kante an" : "kante", "marker-end": `url(#${spitze})` }));
      const schrift = (zeilen, x, y, anker) => {
        zeilen.forEach((z, i) => {
          const t = svg("text", { x, y: y + i * 17, class: "marke", "text-anchor": anker });
          t.textContent = z;
          texte.push(t);
        });
        const breite = Math.max(...zeilen.map((z) => z.length)) * 8.5;
        const mitte = anker === "middle" ? x : anker === "start" ? x + breite / 2 : x - breite / 2;
        merke(mitte, y + (zeilen.length - 1) * 8.5 - 5, breite / 2 + 4, zeilen.length * 8.5 + 4);
      };

      const gruppen = new Map();
      for (const u of uebergaenge) {
        const k = `${u.von} ${u.nach}`;
        if (!gruppen.has(k)) gruppen.set(k, []);
        gruppen.get(k).push(u);
      }
      const finde = (name) => zustaende.find((z) => z.name === name);
      for (const [k, us] of gruppen) {
        const a = finde(us[0].von), b = finde(us[0].nach);
        const zeilen = this.typ === "ka" ? us.map((u) => this.beschriftung(u)) : [fasseZusammen(us.map((u) => u.zeichen))];
        const an = benutzt.has(k);
        if (a === b) {
          // Schleife dorthin legen, wo am meisten Platz ist, am liebsten nach oben.
          const richtungen = [];
          for (const g of gruppen.values()) {
            const [p, q] = [g[0].von, g[0].nach];
            if (p !== q && (p === a.name || q === a.name)) { const o = finde(p === a.name ? q : p); richtungen.push(Math.atan2(o.y - a.y, o.x - a.x)); }
          }
          if (a.name === start) richtungen.push(Math.PI);
          const abstand = (w) => Math.min(Math.PI, ...richtungen.map((r) => Math.abs(Math.atan2(Math.sin(w - r), Math.cos(w - r)))));
          let w = -Math.PI / 2;
          if (abstand(w) < 0.9) for (const v of [Math.PI / 2, 0, Math.PI]) if (abstand(v) > abstand(w) + 0.2) w = v;
          const p = (winkel, r) => [a.x + r * Math.cos(winkel), a.y + r * Math.sin(winkel)];
          const [x1, y1] = p(w - 0.45, R + 1), [x2, y2] = p(w + 0.45, R + 4), [c1, d1] = p(w - 0.5, R + 48), [c2, d2] = p(w + 0.5, R + 48);
          pfeil(`M${x1} ${y1} C${c1} ${d1} ${c2} ${d2} ${x2} ${y2}`, an);
          const [tx, ty] = p(w, R + 44);
          if (w === 0) schrift(zeilen, tx, ty + 5 - (zeilen.length - 1) * 8.5, "start");
          else if (w === Math.PI) schrift(zeilen, tx, ty + 5 - (zeilen.length - 1) * 8.5, "end");
          else schrift(zeilen, tx, w < 0 ? ty - (zeilen.length - 1) * 17 : ty + 14, "middle");
          continue;
        }
        const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
        const nx = dy / l, ny = -dx / l; // Normale: links in Pfeilrichtung, bei Pfeilen nach rechts also oben
        const imWeg = zustaende.some((z) => {
          if (z === a || z === b) return false;
          const t = ((z.x - a.x) * dx + (z.y - a.y) * dy) / (l * l);
          return t > 0 && t < 1 && Math.abs((z.x - a.x) * nx + (z.y - a.y) * ny) < R + 8;
        });
        const bogen = imWeg ? 110 + l * 0.12 : gruppen.has(`${b.name} ${a.name}`) ? 44 : 0;
        const cx = (a.x + b.x) / 2 + nx * bogen, cy = (a.y + b.y) / 2 + ny * bogen;
        const rand = (z, r) => { const e = Math.hypot(cx - z.x, cy - z.y) || 1; return [z.x + ((cx - z.x) / e) * r, z.y + ((cy - z.y) / e) * r]; };
        const [x1, y1] = rand(a, R + 1), [x2, y2] = rand(b, R + 4);
        pfeil(`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, an);
        const mx = (a.x + b.x) / 2 + nx * (bogen / 2 + 12), my = (a.y + b.y) / 2 + ny * (bogen / 2 + 12);
        const anker = Math.abs(nx) < 0.5 ? "middle" : nx > 0 ? "start" : "end";
        const hoehe = (zeilen.length - 1) * 17;
        const oy = anker === "middle" ? (ny < 0 ? -hoehe + 2 : 10) : 5 - hoehe / 2;
        schrift(zeilen, mx, my + oy, anker);
      }

      const bedienbar = !this.fest;
      for (const z of zustaende) {
        merke(z.x, z.y, R + 6);
        if (z.name === start) {
          pfeil(`M${z.x - R - 34} ${z.y} L${z.x - R - 4} ${z.y}`, false);
          merke(z.x - R - 38, z.y, 2);
        }
        const g = svg("g", { class: `zustand${aktiv.has(z.name) ? " aktiv" : ""}${this.gewaehlt === z.name ? " gewaehlt" : ""}${this.verbindeVon ? " ziel" : ""}${bedienbar ? " bedienbar" : ""}` });
        if (bedienbar) {
          g.dataset.zustand = z.name;
          g.setAttribute("tabindex", "0");
          g.setAttribute("role", "button");
          g.setAttribute("aria-pressed", String(this.gewaehlt === z.name));
          g.setAttribute("aria-label", `Zustand ${z.name}${z.name === start ? ", Startzustand" : ""}${z.ende ? ", Endzustand" : ""}${aktiv.has(z.name) ? ", gerade aktiv" : ""}`);
        }
        g.append(svg("circle", { cx: z.x, cy: z.y, r: R, class: "kreis" }));
        if (z.ende) g.append(svg("circle", { cx: z.x, cy: z.y, r: R - 5, class: "innen" }));
        const t = svg("text", { x: z.x, y: z.y + 5, class: `name${z.name.length > 4 ? z.name.length > 6 ? " lang sehrlang" : " lang" : ""}`, "text-anchor": "middle" });
        t.textContent = z.name;
        g.append(t);
        inhalt.push(g);
      }
      this.bild.replaceChildren(...inhalt, ...texte);
      this.bild.setAttribute("role", bedienbar ? "group" : "img");
      this.bild.setAttribute("aria-label", bedienbar ? "Zustandsübergangsdiagramm" : this.beschreibung());
      if (!ausschnittBleibt) {
        const rand = 12;
        const b = kasten.x2 - kasten.x1 + 2 * rand, h = kasten.y2 - kasten.y1 + 2 * rand;
        this.bild.setAttribute("viewBox", `${kasten.x1 - rand} ${kasten.y1 - rand} ${b} ${h}`);
        this.bild.style.width = `max(${Math.round(b * 0.8)}px, min(100%, ${Math.round(b)}px))`;
        this.bild.style.aspectRatio = `${b} / ${h}`;
      }
      if (fokus !== undefined) this.bild.querySelector(`[data-zustand="${CSS.escape(fokus)}"]`)?.focus();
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
    .diagramm { background: var(--color-background, white); border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; margin: 8px 0; }
    .bild { display: block; margin: 0 auto; }
    button, input[type="text"], select { min-height: 44px; border: 1px solid var(--color-text, black); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; padding: 6px 12px; max-width: 100%; }
    button { cursor: pointer; }
    button:disabled { cursor: default; border-style: dashed; border-color: var(--color-spacer, #a4a4a4); color: color-mix(in srgb, var(--color-text, black) 70%, var(--color-background, white)); }
    button.wichtig, button[type="submit"] { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); border-color: transparent; }
    button:focus-visible, input:focus-visible, select:focus-visible, summary:focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
    input[type="text"] { width: 180px; font-family: monospace; font-size: 1rem; }
    input.kurz { width: 84px; }
    input[type="checkbox"] { width: 22px; height: 22px; }
    .feld { display: flex; flex-direction: column; gap: 2px; font-size: 0.85rem; max-width: 100%; }
    .feld select { font-size: 1rem; }
    .haken { display: flex; gap: 8px; align-items: center; min-height: 44px; }
    .chips button { font-family: monospace; }
    summary { cursor: pointer; padding: 10px 0; }
    table { border-collapse: collapse; background: var(--color-background, white); color: var(--color-text, black); }
    th, td { border: 1px solid var(--color-spacer, #a4a4a4); padding: 6px 10px; text-align: left; }
    td.wort { font-family: monospace; font-size: 1rem; }
    .fehler, .schlecht { color: color-mix(in srgb, #b91c1c 60%, var(--color-text, black)); font-weight: bold; }
    .gut { color: color-mix(in srgb, #047857 60%, var(--color-text, black)); font-weight: bold; }
    .meldung:empty, .ausgabe:empty { display: none; }
    .band { display: flex; flex-wrap: wrap; gap: 4px; }
    .band span { min-width: 32px; padding: 4px 8px; text-align: center; font: 1.1rem monospace; border: 1px solid var(--color-spacer, #a4a4a4); background: var(--color-background, white); }
    .band .gelesen { text-decoration: line-through; }
    .band .dran { border: 3px solid var(--color-text, black); font-weight: bold; }
    .konfigs { display: flex; flex-wrap: wrap; gap: 8px; align-items: start; }
    .konfig { display: flex; flex-direction: column; gap: 4px; min-width: 104px; padding: 8px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); }
    .konfig b { font-family: monospace; }
    .keller { display: flex; flex-direction: column; border: 2px solid var(--color-text, black); border-top: 0; margin-top: 4px; }
    .keller i { font: 1rem monospace; text-align: center; border-bottom: 1px solid var(--color-spacer, #a4a4a4); padding: 2px; }
    .kante { fill: none; stroke: var(--color-text, black); stroke-width: 1.6; }
    .kante.an { stroke-width: 4; }
    .spitze { fill: var(--color-text, black); }
    .marke { font: 15px monospace; fill: var(--color-text, black); stroke: var(--color-background, white); stroke-width: 5px; paint-order: stroke; stroke-linejoin: round; }
    .kreis { fill: var(--color-background, white); stroke: var(--color-text, black); stroke-width: 2; }
    .innen { fill: none; stroke: var(--color-text, black); stroke-width: 1.5; }
    .name { font: 16px sans-serif; fill: var(--color-text, black); }
    .name.lang { font-size: 11px; }
    .name.sehrlang { font-size: 9px; }
    .bedienbar { cursor: pointer; touch-action: none; outline: none; }
    .bedienbar:focus-visible .kreis { stroke-width: 5; }
    .gewaehlt .kreis { stroke-dasharray: 6 4; stroke-width: 4; }
    .ziel .kreis { stroke: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); stroke-width: 4; }
    .aktiv .kreis { fill: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); }
    .aktiv .innen { stroke: var(--color-background, white); }
    .aktiv .name { fill: var(--color-background, white); font-weight: bold; }
  `;

  // Für Prüfskripte: dieselbe Logik ohne Oberfläche.
  AutomatLabor.logik = { liesZustaende, liesUebergaenge, liesTests, entscheide, maengel };

  if (!customElements.get("automat-labor")) customElements.define("automat-labor", AutomatLabor);
}
