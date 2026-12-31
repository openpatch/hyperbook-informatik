// KI-Entscheidungsbaum: an einem Datensatz einen Baum aus Ja/Nein-Fragen
// bauen, Fehler auf Trainings- und Testdaten zählen und den Baum befragen.
{
  const MAX_TIEFE = 8;
  const MAX_ZEILEN = 200;

  const zahl = (text) => {
    const t = String(text).trim();
    return /^[-+]?\d+([.,]\d+)?$/.test(t) ? Number(t.replace(",", ".")) : NaN;
  };
  const komma = (x) => String(x).replace(".", ",");
  const blatt = () => ({ frage: null, klasse: null });

  // zellen: Tabelle mit Kopfzeile; test: Zeilen ohne Kopf
  function pruefeDaten(zellen, test, mitNamen) {
    const kopf = (zellen[0] ?? []).map((z) => z.trim());
    const ab = mitNamen ? 1 : 0;
    if (kopf.length < ab + 2) throw new Error("Du brauchst mindestens ein Merkmal und in der letzten Spalte die richtige Antwort. Trenne die Spalten mit Semikolon.");
    if (kopf.length > ab + 9) throw new Error("Höchstens 8 Merkmale sind möglich.");
    if (zellen.length < 4) throw new Error("Du brauchst eine Kopfzeile und mindestens 3 Trainingsbeispiele.");
    if (zellen.length > MAX_ZEILEN || test.length > MAX_ZEILEN) throw new Error(`Höchstens ${MAX_ZEILEN} Zeilen sind möglich.`);
    const lies = (zeilen, wo, versatz) =>
      zeilen.map((z, i) => {
        if (z.length !== kopf.length) throw new Error(`${wo}, Zeile ${i + versatz}: ${z.length} statt ${kopf.length} Spalten.`);
        const t = z.map((x) => String(x).trim());
        if (t.some((x) => !x)) throw new Error(`${wo}, Zeile ${i + versatz}: Ein Feld ist leer.`);
        return { name: mitNamen ? t[0] : String(i + 1), werte: t.slice(ab, -1), klasse: t[t.length - 1] };
      });
    const training = lies(zellen.slice(1), "Trainingsdaten", 2);
    const pruefung = lies(test, "Testdaten", 1);
    const spalten = kopf.slice(ab, -1);
    const zahlen = spalten.map((_, s) => [...training, ...pruefung].every((z) => !Number.isNaN(zahl(z.werte[s]))));
    for (const z of [...training, ...pruefung]) z.werte = z.werte.map((w, s) => (zahlen[s] ? zahl(w) : w));
    const klassen = [...new Set(training.map((z) => z.klasse))];
    if (klassen.length < 2) throw new Error("In den Trainingsdaten müssen mindestens zwei verschiedene Antworten vorkommen.");
    if (klassen.length > 6) throw new Error("Höchstens 6 verschiedene Antworten sind möglich.");
    return { namenSpalte: mitNamen ? kopf[0] : "Nr.", spalten, zahlen, ziel: kopf[kopf.length - 1], klassen, training, test: pruefung };
  }

  const ausAttribut = (text) => (text ?? "").split(";").filter((z) => z.trim()).map((z) => z.split(","));
  const ausText = (text) =>
    text
      .split(/\r?\n/)
      .filter((z) => z.trim())
      .map((z) => z.split(z.includes("\t") ? "\t" : ";"));

  const passt = (zeile, { s, w }, zahlen) => (zahlen[s] ? zeile.werte[s] <= w : zeile.werte[s] === w);

  function zaehle(zeilen, klassen) {
    return klassen.map((k) => zeilen.filter((z) => z.klasse === k).length);
  }

  function mehrheit(zeilen, klassen) {
    const n = zaehle(zeilen, klassen);
    return klassen[n.indexOf(Math.max(...n))];
  }

  function moeglicheWerte(daten, zeilen, s) {
    const werte = [...new Set(zeilen.map((z) => z.werte[s]))];
    if (!daten.zahlen[s]) return werte.sort((a, b) => a.localeCompare(b, "de"));
    werte.sort((a, b) => a - b);
    return werte.slice(1).map((w, i) => Number(((w + werte[i]) / 2).toFixed(4)));
  }

  // Alle Fragen ausprobieren: am wenigsten Fehler, bei Gleichstand die einheitlicheren Gruppen.
  function besteFrage(daten, zeilen) {
    let beste = null;
    daten.spalten.forEach((_, s) => {
      for (const w of moeglicheWerte(daten, zeilen, s)) {
        const ja = zeilen.filter((z) => passt(z, { s, w }, daten.zahlen));
        const nein = zeilen.filter((z) => !passt(z, { s, w }, daten.zahlen));
        if (!ja.length || !nein.length) continue;
        let fehler = 0;
        let unrein = 0;
        for (const teil of [ja, nein]) {
          const n = zaehle(teil, daten.klassen);
          fehler += teil.length - Math.max(...n);
          unrein += teil.length - n.reduce((a, x) => a + (x * x) / teil.length, 0);
        }
        if (!beste || fehler < beste.fehler || (fehler === beste.fehler && unrein < beste.unrein - 1e-9)) beste = { s, w, fehler, unrein };
      }
    });
    return beste;
  }

  function baueGanz(daten, knoten, zeilen, tiefe) {
    if (tiefe >= MAX_TIEFE || new Set(zeilen.map((z) => z.klasse)).size < 2) return;
    const b = besteFrage(daten, zeilen);
    if (!b) return;
    Object.assign(knoten, { frage: { s: b.s, w: b.w }, klasse: null, ja: blatt(), nein: blatt() });
    baueGanz(daten, knoten.ja, zeilen.filter((z) => passt(z, knoten.frage, daten.zahlen)), tiefe + 1);
    baueGanz(daten, knoten.nein, zeilen.filter((z) => !passt(z, knoten.frage, daten.zahlen)), tiefe + 1);
  }

  class KiEntscheidungsbaum extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.eigene = null; // { training, test } als Text
      this.wahl = "";
      this.testAktuell = false;
      this.tests = 0;
      this.start = this.leseVorgabe();
      this.daten = this.start;
      this.wurzel = blatt();
      await this.lade();
      this.baue();
      this.zeige();
    }

    leseVorgabe() {
      try {
        return pruefeDaten(ausAttribut(this.getAttribute("daten")), ausAttribut(this.getAttribute("testdaten")), this.hasAttribute("namen"));
      } catch (fehler) {
        if (this.hasAttribute("daten")) console.warn("ki-entscheidungsbaum: Datensatz nicht lesbar", fehler);
        return pruefeDaten(
          ausAttribut("Tier,Flügel,Beine,Klasse;Amsel,ja,2,Vogel;Biene,ja,6,Insekt;Ameise,nein,6,Insekt;Ente,ja,2,Vogel;Käfer,ja,6,Insekt"),
          ausAttribut("Strauß,ja,2,Vogel;Fliege,ja,6,Insekt"),
          true,
        );
      }
    }

    // --- Speicher ---------------------------------------------------------
    get tabelle() {
      return window.hyperbook?.store?.db?.custom;
    }

    async lade() {
      if (!this.id || !this.tabelle) return;
      try {
        const zeile = await this.tabelle.get(this.id);
        if (!zeile) return;
        const s = JSON.parse(zeile.payload);
        if (s.version !== 1) return;
        if (s.eigene && this.hasAttribute("eigene-daten")) {
          this.daten = this.ausEigenen(s.eigene);
          this.eigene = s.eigene;
        }
        const wurzel = this.pruefeBaum(s.baum, 0);
        this.wurzel = wurzel ?? blatt();
        this.tests = Number.isInteger(s.tests) && s.tests > 0 ? s.tests : 0;
        this.testAktuell = !!wurzel && s.testAktuell === true;
      } catch (fehler) {
        console.warn("ki-entscheidungsbaum: Stand nicht lesbar", fehler);
        this.daten = this.start;
        this.eigene = null;
        this.wurzel = blatt();
      }
    }

    pruefeBaum(k, tiefe) {
      if (!k || typeof k !== "object" || tiefe > MAX_TIEFE) return null;
      if (!k.frage) return { frage: null, klasse: this.daten.klassen.includes(k.klasse) ? k.klasse : null };
      const { s, w } = k.frage;
      if (!Number.isInteger(s) || !(s in this.daten.spalten) || typeof w !== (this.daten.zahlen[s] ? "number" : "string")) return null;
      const ja = this.pruefeBaum(k.ja, tiefe + 1);
      const nein = this.pruefeBaum(k.nein, tiefe + 1);
      return ja && nein ? { frage: { s, w }, klasse: null, ja, nein } : null;
    }

    async speichere() {
      if (!this.id || !this.tabelle) return;
      try {
        await this.tabelle.put({
          id: this.id,
          payload: JSON.stringify({ version: 1, baum: this.wurzel, eigene: this.eigene, tests: this.tests, testAktuell: this.testAktuell }),
        });
      } catch (fehler) {
        console.warn("ki-entscheidungsbaum: Stand nicht gespeichert", fehler);
      }
    }

    // --- Baum -------------------------------------------------------------
    // Ein Weg wie "jn" führt von der Wurzel über Ja und Nein zu einem Knoten.
    knotenBei(weg) {
      let k = this.wurzel;
      for (const r of weg) {
        if (!k.frage) return null;
        k = r === "j" ? k.ja : k.nein;
      }
      return k;
    }

    zeilenBei(weg, zeilen = this.daten.training) {
      let k = this.wurzel;
      for (const r of weg) {
        zeilen = zeilen.filter((z) => passt(z, k.frage, this.daten.zahlen) === (r === "j"));
        k = r === "j" ? k.ja : k.nein;
      }
      return zeilen;
    }

    // Antwort eines Blatts: selbst festgelegt, sonst die Mehrheit im Training.
    antwortBei(weg) {
      const k = this.knotenBei(weg);
      if (k.klasse) return k.klasse;
      for (let w = weg; ; w = w.slice(0, -1)) {
        const zeilen = this.zeilenBei(w);
        if (zeilen.length || !w) return mehrheit(zeilen, this.daten.klassen);
      }
    }

    wegVon(zeile) {
      let weg = "";
      let k = this.wurzel;
      while (k.frage) {
        const ja = passt(zeile, k.frage, this.daten.zahlen);
        weg += ja ? "j" : "n";
        k = ja ? k.ja : k.nein;
      }
      return weg;
    }

    fehler(zeilen) {
      return zeilen.filter((z) => this.antwortBei(this.wegVon(z)) !== z.klasse).length;
    }

    frageText({ s, w }, spalte = this.daten.spalten[s]) {
      if (this.daten.zahlen[s]) return `${spalte} höchstens ${komma(w)}?`;
      return w.toLowerCase() === "ja" ? `${spalte}?` : `${spalte}: ${w}?`;
    }

    geaendert() {
      this.testAktuell = false;
      this.befragung = "";
      this.zeige();
      this.shadowRoot.querySelector(`[data-weg="${this.wahl}"]`)?.focus({ preventScroll: true });
      this.speichere();
    }

    // --- Aufbau -----------------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
          * { box-sizing: border-box; }
          .rahmen { padding: 14px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
          h3 { margin: 0 0 8px; font-size: 1.1rem; overflow-wrap: anywhere; }
          h4 { margin: 0 0 8px; font-size: 1rem; }
          p { margin: 6px 0; }
          .klein { font-size: .9rem; }
          .rolle { overflow: auto; max-width: 100%; }
          .baumfeld { padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); }
          ul { list-style: none; margin: 0; padding: 0; }
          .baum { display: flex; width: max-content; min-width: 100%; justify-content: center; }
          .baum li { position: relative; display: flex; flex-direction: column; align-items: center; padding: 0 6px; }
          .baum ul { display: flex; align-items: flex-start; padding-top: 14px; position: relative; }
          .baum ul::before { content: ""; position: absolute; top: 0; left: 50%; height: 14px; border-left: 2px solid var(--color-spacer, #777); }
          .baum ul > li { padding-top: 0; }
          .baum ul > li::before { content: ""; position: absolute; top: 0; height: 2px; background: var(--color-spacer, #777); }
          .baum ul > li:first-child::before { left: 50%; right: 0; }
          .baum ul > li:last-child::before { left: 0; right: 50%; }
          .ast { padding: 3px 8px; margin-top: 2px; font-size: .85rem; font-weight: 600; }
          button { min-height: 44px; padding: 6px 12px; border: 2px solid var(--color-brand, #9a621a); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; font-weight: 600; cursor: pointer; }
          button.haupt { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
          button:disabled { border-style: dashed; cursor: not-allowed; font-weight: 400; background: var(--color-background, white); color: var(--color-text, black); }
          :focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          .knoten { display: grid; gap: 2px; justify-items: center; max-width: 190px; font-weight: 400; font-size: .9rem; border-color: var(--color-spacer, #777); overflow-wrap: anywhere; }
          .knoten strong { font-size: .95rem; }
          .knoten.blatt { border-radius: 22px; }
          .knoten[aria-pressed="true"] { border: 3px solid var(--color-brand, #9a621a); background: color-mix(in srgb, var(--color-brand, #9a621a) 14%, var(--color-background, white)); }
          .feld { display: flex; flex-wrap: wrap; gap: 10px; align-items: end; margin: 8px 0; }
          .feld label { display: grid; gap: 4px; font-size: .9rem; flex: 1 1 160px; min-width: 0; }
          select, textarea { width: 100%; min-height: 44px; padding: 6px 8px; border: 1px solid var(--color-spacer, #777); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; }
          textarea { min-height: 130px; font-family: monospace; font-size: .9rem; resize: vertical; }
          .teil { margin-top: 14px; }
          .ergebnis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 14px 0 0; }
          .ergebnis > div { padding: 8px 10px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); }
          .ergebnis b { display: block; font-size: 1.2rem; }
          table { border-collapse: collapse; width: 100%; background: var(--color-background, white); font-size: .9rem; }
          th, td { padding: 5px 8px; border: 1px solid var(--color-spacer, #a4a4a4); text-align: left; }
          tr.dabei td { background: color-mix(in srgb, var(--color-brand, #9a621a) 14%, var(--color-background, white)); }
          .falsch { color: color-mix(in srgb, #b91c1c 55%, var(--color-text, black)); font-weight: 700; }
          .richtig { color: color-mix(in srgb, #047857 55%, var(--color-text, black)); font-weight: 700; }
          details { margin-top: 10px; padding: 0 10px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; }
          summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; font-weight: 600; }
          summary::before { content: "▸"; margin-right: 8px; }
          details[open] > summary::before { content: "▾"; }
          details[open] { padding-bottom: 12px; }
          .tafel { max-height: 330px; }
          [hidden] { display: none !important; }
          @container (max-width: 620px) {
            .baum { display: block; width: auto; }
            .baum li { display: block; padding: 0; }
            .baum ul { display: block; padding: 6px 0 0 14px; margin-left: 10px; border-left: 2px solid var(--color-spacer, #777); }
            .baum ul::before, .baum ul > li::before { display: none; }
            .baum ul > li + li { margin-top: 8px; }
            .ast { padding: 0 0 2px; }
            .knoten { justify-items: start; text-align: left; max-width: 100%; }
          }
          @container (max-width: 420px) { .ergebnis { grid-template-columns: minmax(0, 1fr); } }
        </style>
        <div class="rahmen">
          <h3></h3>
          <details class="eigene" hidden>
            <summary>Eigene Daten eingeben</summary>
            <p class="klein">Erste Zeile: Namen der Spalten. Danach eine Zeile je Beispiel, die Spalten mit Semikolon getrennt. <span class="namenhinweis"></span>In der letzten Spalte steht die richtige Antwort. Gib keine Daten über andere Personen ein.</p>
            <label>Trainingsdaten (mit Kopfzeile)<textarea class="t-training" spellcheck="false"></textarea></label>
            <label>Testdaten (ohne Kopfzeile, gleiche Spalten)<textarea class="t-test" spellcheck="false"></textarea></label>
            <p class="datenfehler falsch" role="alert"></p>
            <div class="feld"><button type="button" class="haupt uebernehmen">Daten übernehmen</button><button type="button" class="vorgabe">Daten der Aufgabe laden</button></div>
          </details>
          <details class="daten" open><summary>Trainingsdaten</summary><div class="rolle tafel" tabindex="0" role="region" aria-label="Trainingsdaten"></div></details>
          <h4 class="teil">Dein Baum</h4>
          <div class="rolle baumfeld"><ul class="baum"></ul></div>
          <div class="teil bearbeiten" role="group" aria-label="Gewählten Knoten bearbeiten"></div>
          <div class="ergebnis">
            <div>Fehler auf den Trainingsdaten <b class="f-training"></b></div>
            <div>Fehler auf den Testdaten <b class="f-test"></b><span class="klein testzahl"></span></div>
          </div>
          <div class="feld"><button type="button" class="haupt testen">Mit Testdaten prüfen</button><button type="button" class="neu">Baum löschen</button></div>
          <p class="klein status" role="status"></p>
          <details class="testdaten" hidden open><summary>Testdaten und Antworten des Baums</summary><div class="rolle tafel" tabindex="0" role="region" aria-label="Testdaten"></div></details>
          <details class="befragen"><summary>Baum befragen</summary><div class="gespraech"></div></details>
        </div>`;
      const $ = (this.$ = (wahl) => this.shadowRoot.querySelector(wahl));
      $("h3").textContent = this.getAttribute("titel") ?? "Entscheidungsbaum bauen";
      $(".namenhinweis").textContent = this.hasAttribute("namen") ? "Die erste Spalte ist der Name des Beispiels, danach fragt der Baum nicht. " : "";
      $(".eigene").hidden = !this.hasAttribute("eigene-daten");
      const alsText = (d, kopf) =>
        [...(kopf ? [[...(this.hasAttribute("namen") ? [d.namenSpalte] : []), ...d.spalten, d.ziel]] : []), ...(kopf ? d.training : d.test).map((z) => [...(this.hasAttribute("namen") ? [z.name] : []), ...z.werte.map(komma), z.klasse])]
          .map((z) => z.join(";"))
          .join("\n");
      const setze = () => {
        $(".t-training").value = this.eigene?.training ?? alsText(this.start, true);
        $(".t-test").value = this.eigene?.test ?? alsText(this.start, false);
      };
      setze();
      $(".uebernehmen").addEventListener("click", () => {
        const eigene = { training: $(".t-training").value, test: $(".t-test").value };
        try {
          this.daten = this.ausEigenen(eigene);
        } catch (fehler) {
          $(".datenfehler").textContent = fehler.message;
          return;
        }
        $(".datenfehler").textContent = "";
        this.eigene = eigene;
        this.vonVorn();
      });
      $(".vorgabe").addEventListener("click", () => {
        this.eigene = null;
        this.daten = this.start;
        $(".datenfehler").textContent = "";
        setze();
        this.vonVorn();
      });
      $(".neu").addEventListener("click", () => this.vonVorn());
      $(".testen").addEventListener("click", () => {
        this.tests++;
        this.testAktuell = true;
        this.zeige();
        this.speichere();
      });
    }

    ausEigenen({ training, test }) {
      return pruefeDaten(ausText(String(training)), ausText(String(test ?? "")), this.hasAttribute("namen"));
    }

    vonVorn() {
      this.wurzel = blatt();
      this.wahl = "";
      this.tests = 0;
      this.geaendert();
    }

    // --- Anzeige ----------------------------------------------------------
    zeige() {
      if (!this.knotenBei(this.wahl)) this.wahl = "";
      this.$(".baum").replaceChildren(this.zeigeKnoten(""));
      this.zeigeBearbeiten();
      const { training, test } = this.daten;
      const zahlwort = (f, n) => `${f} von ${n}`;
      this.$(".f-training").textContent = zahlwort(this.fehler(training), training.length);
      this.$(".f-test").textContent = !test.length ? "keine Testdaten" : this.testAktuell ? zahlwort(this.fehler(test), test.length) : "noch nicht geprüft";
      this.$(".testzahl").textContent = this.tests ? `Du hast ${this.tests}-mal getestet.` : "";
      this.$(".testen").disabled = !test.length || this.testAktuell;
      this.$(".status").textContent = this.testAktuell ? "" : this.tests ? "Du hast den Baum seit dem letzten Test verändert." : "";
      const ausgewaehlt = new Set(this.zeilenBei(this.wahl));
      this.$(".daten .tafel").replaceChildren(this.tafel(training, ausgewaehlt));
      this.$(".testdaten").hidden = !this.testAktuell;
      this.$(".testdaten .tafel").replaceChildren(this.testAktuell ? this.tafel(test, new Set()) : "");
      this.zeigeGespraech();
    }

    zeigeKnoten(weg) {
      const k = this.knotenBei(weg);
      const zeilen = this.zeilenBei(weg);
      const li = document.createElement("li");
      if (weg) li.append(Object.assign(document.createElement("span"), { className: "ast", textContent: weg.at(-1) === "j" ? "Ja" : "Nein" }));
      const knopf = Object.assign(document.createElement("button"), { type: "button", className: "knoten" + (k.frage ? "" : " blatt") });
      knopf.dataset.weg = weg;
      knopf.setAttribute("aria-pressed", String(weg === this.wahl));
      const n = zaehle(zeilen, this.daten.klassen);
      const verteilung = this.daten.klassen.map((name, i) => [n[i], name]).filter(([a]) => a).map(([a, name]) => `${a} × ${name}`).join(", ");
      const oben = document.createElement("strong");
      oben.textContent = k.frage ? this.frageText(k.frage) : `→ ${this.antwortBei(weg)}`;
      const unten = document.createElement("span");
      unten.textContent = verteilung || "kein Beispiel";
      knopf.append(oben, unten);
      knopf.addEventListener("click", () => {
        this.wahl = weg;
        this.zeige();
        this.shadowRoot.querySelector(`[data-weg="${weg}"]`)?.focus({ preventScroll: true });
      });
      li.append(knopf);
      if (k.frage) {
        const ul = document.createElement("ul");
        ul.append(this.zeigeKnoten(weg + "j"), this.zeigeKnoten(weg + "n"));
        li.append(ul);
      }
      return li;
    }

    zeigeBearbeiten() {
      const weg = this.wahl;
      const k = this.knotenBei(weg);
      const zeilen = this.zeilenBei(weg);
      const { daten } = this;
      const kasten = this.$(".bearbeiten");
      const neu = (art, eigenschaften = {}, ...kinder) => {
        const e = Object.assign(document.createElement(art), eigenschaften);
        e.append(...kinder);
        return e;
      };
      const knopf = (text, tun, klasse = "") => {
        const b = neu("button", { type: "button", textContent: text, className: klasse });
        b.addEventListener("click", tun);
        return b;
      };
      const ort = weg ? "Gewählter Knoten" : "Oberster Knoten";
      if (k.frage) {
        kasten.replaceChildren(
          neu("h4", { textContent: `${ort}: ${this.frageText(k.frage)}` }),
          neu("div", { className: "feld" }, knopf("Diese Frage und alles darunter entfernen", () => {
            Object.assign(k, blatt());
            delete k.ja;
            delete k.nein;
            this.geaendert();
          })),
        );
        return;
      }
      const teile = [neu("h4", { textContent: `${ort}: ${zeilen.length} ${zeilen.length === 1 ? "Beispiel" : "Beispiele"}` })];
      const spalten = daten.spalten.map((_, s) => s).filter((s) => moeglicheWerte(daten, zeilen, s).length > (daten.zahlen[s] ? 0 : 1));
      if (weg.length >= MAX_TIEFE) teile.push(neu("p", { textContent: "Tiefer darf der Baum nicht werden." }));
      else if (!spalten.length) teile.push(neu("p", { textContent: "Hier trennt keine Frage mehr: Alle Beispiele haben dieselben Merkmale." }));
      else {
        const wahlSpalte = neu("select");
        spalten.forEach((s) => wahlSpalte.append(neu("option", { value: s, textContent: daten.spalten[s] })));
        const wahlWert = neu("select");
        const beschriftung = document.createTextNode("");
        const fuelleWerte = () => {
          const s = Number(wahlSpalte.value);
          beschriftung.textContent = daten.zahlen[s] ? "höchstens" : "ist";
          const werte = moeglicheWerte(daten, zeilen, s);
          wahlWert.replaceChildren(...werte.map((w, i) => neu("option", { value: i, textContent: komma(w) })));
          const ja = werte.findIndex((w) => String(w).toLowerCase() === "ja");
          wahlWert.selectedIndex = daten.zahlen[s] ? Math.floor((werte.length - 1) / 2) : Math.max(0, ja);
        };
        wahlSpalte.addEventListener("change", fuelleWerte);
        fuelleWerte();
        const stelle = (frage) => {
          Object.assign(k, { frage, klasse: null, ja: blatt(), nein: blatt() });
          this.geaendert();
        };
        teile.push(
          neu(
            "div",
            { className: "feld" },
            neu("label", {}, "Frage nach", wahlSpalte),
            neu("label", {}, beschriftung, wahlWert),
            knopf("Frage einsetzen", () => {
              const s = Number(wahlSpalte.value);
              stelle({ s, w: moeglicheWerte(daten, zeilen, s)[Number(wahlWert.value)] });
            }, "haupt"),
          ),
        );
        if (this.hasAttribute("automatik")) {
          teile.push(
            neu(
              "div",
              { className: "feld" },
              knopf("Maschine sucht die beste Frage", () => {
                const b = besteFrage(daten, zeilen);
                stelle({ s: b.s, w: b.w });
              }),
              knopf("Maschine baut ab hier alles", () => {
                baueGanz(daten, k, zeilen, weg.length);
                this.geaendert();
              }),
            ),
          );
        }
      }
      const antwort = neu("select");
      antwort.append(neu("option", { value: "", textContent: "Mehrheit der Beispiele" }), ...daten.klassen.map((c) => neu("option", { value: c, textContent: c })));
      antwort.value = k.klasse ?? "";
      antwort.addEventListener("change", () => {
        k.klasse = antwort.value || null;
        this.geaendert();
      });
      teile.push(neu("div", { className: "feld" }, neu("label", {}, "Antwort in diesem Blatt", antwort)));
      kasten.replaceChildren(...teile);
    }

    tafel(zeilen, dabei) {
      const { daten } = this;
      const t = document.createElement("table");
      const reihe = (zellen, art, klasse) => {
        const tr = document.createElement("tr");
        if (klasse) tr.className = klasse;
        zellen.forEach((z) => {
          const td = document.createElement(art);
          if (Array.isArray(z)) [td.textContent, td.className] = z;
          else td.textContent = z;
          tr.append(td);
        });
        return tr;
      };
      const oben = document.createElement("thead");
      const unten = document.createElement("tbody");
      oben.append(reihe([daten.namenSpalte, ...daten.spalten, daten.ziel, "Baum sagt"], "th"));
      for (const z of zeilen) {
        const a = this.antwortBei(this.wegVon(z));
        const ok = a === z.klasse;
        unten.append(reihe([z.name, ...z.werte.map(komma), z.klasse, [`${ok ? "✓" : "✗"} ${a}`, ok ? "richtig" : "falsch"]], "td", dabei.has(z) && this.wahl ? "dabei" : ""));
      }
      t.append(oben, unten);
      return t;
    }

    zeigeGespraech() {
      this.befragung ??= "";
      const k = this.knotenBei(this.befragung) ?? this.wurzel;
      const kasten = this.$(".gespraech");
      const p = Object.assign(document.createElement("p"), { role: "status" });
      const feld = Object.assign(document.createElement("div"), { className: "feld" });
      const knopf = (text, weg, klasse = "") => {
        const b = Object.assign(document.createElement("button"), { type: "button", textContent: text, className: klasse });
        b.addEventListener("click", () => {
          this.befragung = weg;
          this.zeigeGespraech();
          this.$(".gespraech button")?.focus({ preventScroll: true });
        });
        return b;
      };
      if (k.frage) {
        p.textContent = `Frage ${this.befragung.length + 1}: ${this.frageText(k.frage)}`;
        feld.append(knopf("Ja", this.befragung + "j", "haupt"), knopf("Nein", this.befragung + "n", "haupt"));
      } else {
        p.textContent = this.wurzel.frage ? `Der Baum antwortet: ${this.antwortBei(this.befragung)}` : "Dein Baum stellt noch keine Frage. Setze zuerst eine ein.";
      }
      if (this.befragung) feld.append(knopf("Von vorn fragen", ""));
      kasten.replaceChildren(p, feld);
    }
  }

  // Für Prüfskripte erreichbar, ohne den globalen Bereich zu belegen.
  Object.assign(KiEntscheidungsbaum, { pruefeDaten, ausAttribut, besteFrage, baueGanz, blatt, passt, mehrheit });

  if (!customElements.get("ki-entscheidungsbaum")) customElements.define("ki-entscheidungsbaum", KiEntscheidungsbaum);
}
