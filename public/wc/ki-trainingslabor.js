// KI-Trainingslabor: ein kleines neuronales Netz im Browser trainieren.
// Läuft ohne Bibliothek und ohne Internet. Gleicher Startwert, gleiche
// Einstellungen: gleiches Ergebnis, auf jedem Gerät. Deshalb rechnet das
// Labor mit einer eigenen Exponentialfunktion aus reinen Grundrechenarten.
{
  const FARBEN_HELL = ["#1d4ed8", "#c2410c", "#15803d", "#7e22ce"];
  const FARBEN_DUNKEL = ["#7db0ff", "#ffa25c", "#5fdc8c", "#d0a0ff"];
  const ZEICHEN = ["●", "■", "▲", "◆"];
  const SCHICHTEN = [0, 1, 2, 3];
  const NEURONEN = [2, 4, 8, 16];
  const LERNRATEN = [0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1];
  const MAX_DURCHLAEUFE = 5000;
  const MAX_ZEILEN = 400;

  // --- Rechnen ------------------------------------------------------------
  function zufall(startwert) {
    let a = (Math.imul(startwert, 2654435761) ^ 0x9e3779b9) >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function exp(x) {
    if (x > 700) x = 700;
    if (x < -700) return 0;
    let k = 0;
    while (x > 0.5 || x < -0.5) {
      x /= 2;
      k++;
    }
    let summe = 1;
    let glied = 1;
    for (let i = 1; i < 12; i++) {
      glied *= x / i;
      summe += glied;
    }
    while (k-- > 0) summe *= summe;
    return summe;
  }

  function tanh(x) {
    if (x > 20) return 1;
    if (x < -20) return -1;
    const e = exp(-2 * x);
    return (1 - e) / (1 + e);
  }

  function mische(feld, wuerfel) {
    for (let i = feld.length - 1; i > 0; i--) {
      const j = Math.floor(wuerfel() * (i + 1));
      [feld[i], feld[j]] = [feld[j], feld[i]];
    }
    return feld;
  }

  // Netz mit tanh in den Zwischenschichten und Softmax am Ausgang, trainiert
  // mit Mini-Batches und Schwung (Momentum).
  class Netz {
    constructor(groessen, startwert) {
      const w = zufall(startwert * 31 + 7);
      this.groessen = groessen;
      this.gewichte = [];
      this.schwung = [];
      this.gradient = [];
      this.aktiv = groessen.map((n) => new Float64Array(n));
      this.delta = groessen.map((n) => new Float64Array(n));
      for (let s = 0; s < groessen.length - 1; s++) {
        const ein = groessen[s];
        const aus = groessen[s + 1];
        const g = new Float64Array((ein + 1) * aus);
        const weite = Math.sqrt(3 / ein);
        for (let i = 0; i < g.length; i++) g[i] = i % (ein + 1) === ein ? 0 : (w() * 2 - 1) * weite;
        this.gewichte.push(g);
        this.schwung.push(new Float64Array(g.length));
        this.gradient.push(new Float64Array(g.length));
      }
    }

    vorwaerts(eingabe) {
      this.aktiv[0].set(eingabe);
      const letzte = this.gewichte.length - 1;
      for (let s = 0; s <= letzte; s++) {
        const von = this.aktiv[s];
        const nach = this.aktiv[s + 1];
        const g = this.gewichte[s];
        let i = 0;
        for (let n = 0; n < nach.length; n++) {
          let summe = 0;
          for (let v = 0; v < von.length; v++) summe += g[i++] * von[v];
          summe += g[i++];
          nach[n] = s === letzte ? summe : tanh(summe);
        }
      }
      const aus = this.aktiv[letzte + 1];
      let max = -Infinity;
      for (const z of aus) if (z > max) max = z;
      let summe = 0;
      for (let n = 0; n < aus.length; n++) summe += aus[n] = exp(aus[n] - max);
      for (let n = 0; n < aus.length; n++) aus[n] /= summe;
      return aus;
    }

    lerne(stapel, lernrate) {
      for (const g of this.gradient) g.fill(0);
      const letzte = this.gewichte.length - 1;
      for (const { x, y } of stapel) {
        const aus = this.vorwaerts(x);
        const d = this.delta[letzte + 1];
        for (let n = 0; n < aus.length; n++) d[n] = aus[n] - (n === y ? 1 : 0);
        for (let s = letzte; s >= 0; s--) {
          const von = this.aktiv[s];
          const dn = this.delta[s + 1];
          const dv = this.delta[s];
          const g = this.gewichte[s];
          const grad = this.gradient[s];
          dv.fill(0);
          let i = 0;
          for (let n = 0; n < dn.length; n++) {
            for (let v = 0; v < von.length; v++) {
              dv[v] += dn[n] * g[i];
              grad[i++] += dn[n] * von[v];
            }
            grad[i++] += dn[n];
          }
          if (s > 0) for (let v = 0; v < von.length; v++) dv[v] *= 1 - von[v] * von[v];
        }
      }
      for (let s = 0; s <= letzte; s++) {
        const g = this.gewichte[s];
        const m = this.schwung[s];
        const grad = this.gradient[s];
        for (let i = 0; i < g.length; i++) {
          m[i] = 0.9 * m[i] - (lernrate * grad[i]) / stapel.length;
          g[i] += m[i];
        }
      }
    }

    klasse(eingabe) {
      const aus = this.vorwaerts(eingabe);
      let bester = 0;
      for (let n = 1; n < aus.length; n++) if (aus[n] > aus[bester]) bester = n;
      return bester;
    }
  }

  // --- Eingebaute Datensätze (alle Werte sind erfunden) ---------------------
  function erzeuge(startwert, anzahl, zeile) {
    const w = zufall(startwert);
    const normal = (mitte, streuung) => {
      let s = -6;
      for (let i = 0; i < 12; i++) s += w();
      return mitte + s * streuung;
    };
    const rund = (x, stellen = 0) => Math.round(x * 10 ** stellen) / 10 ** stellen;
    const zwischen = (x, a, b) => Math.min(b, Math.max(a, x));
    return Array.from({ length: anzahl }, (_, i) => zeile({ i, w, normal, rund, zwischen }));
  }

  const DATENSAETZE = {
    songs: {
      name: "Songs: Party oder Entspannen?",
      spalten: ["Tempo (Schläge/min)", "Energie (1–10)", "Dauer (s)"],
      ziel: "Stimmung",
      zeilen: () =>
        erzeuge(4, 60, ({ i, normal, rund, zwischen }) => {
          const party = i % 2 === 0;
          return [
            rund(zwischen(normal(party ? 124 : 94, 19), 55, 180)),
            rund(zwischen(normal(party ? 6.4 : 4.6, 1.3), 1, 10), 1),
            rund(zwischen(normal(205, 30), 120, 320)),
            party ? "Party" : "Entspannen",
          ];
        }),
    },
    pflanzen: {
      name: "Zimmerpflanzen: Gedeiht sie?",
      spalten: ["Wasser (ml/Woche)", "Licht (Std./Tag)", "Topfhöhe (cm)"],
      ziel: "Zustand",
      zeilen: () =>
        erzeuge(8, 90, ({ i, w, rund }) => {
          const gut = i % 2 === 0;
          let a, b, r;
          do {
            a = w() * 2 - 1;
            b = w() * 2 - 1;
            r = a * a + b * b;
          } while (gut ? r > 0.2 : r < 0.36 || r > 1);
          return [rund(250 + a * 220), rund(7 + b * 5.5, 1), rund(10 + w() * 20), gut ? "gedeiht" : "kränkelt"];
        }),
    },
    wetter: {
      name: "Wetter: Regnet es morgen?",
      spalten: ["Luftdruck (hPa)", "Luftfeuchte (%)", "Temperatur (°C)"],
      ziel: "Morgen",
      zeilen: () =>
        erzeuge(21, 70, ({ i, normal, rund, zwischen }) => {
          const regen = i % 2 === 0;
          return [
            rund(zwischen(normal(regen ? 1007 : 1018, 8), 980, 1040)),
            rund(zwischen(normal(regen ? 76 : 63, 10), 30, 100)),
            rund(normal(14, 6)),
            regen ? "Regen" : "trocken",
          ];
        }),
    },
    baelle: {
      name: "Bälle in der Sporthalle",
      spalten: ["Durchmesser (mm)", "Gewicht (g)", "Sprunghöhe (cm)"],
      ziel: "Ball",
      zeilen: () =>
        erzeuge(13, 75, ({ i, normal, rund }) => {
          const [name, d, g, h] = [
            ["Tischtennisball", 40, 3, 76],
            ["Golfball", 43, 45, 74],
            ["Tennisball", 66, 57, 58],
          ][i % 3];
          return [rund(normal(d, 1.4), 1), Math.max(1, rund(normal(g, 2.5), 1)), rund(normal(h, 5)), name];
        }),
    },
  };

  const zahl = (text) => {
    const t = String(text).trim();
    return /^[-+]?\d+([.,]\d+)?$/.test(t) ? Number(t.replace(",", ".")) : NaN;
  };

  // Tabelle -> { name, spalten, ziel, klassen, zeilen: [{ werte, klasse }] }
  function pruefeTabelle(zellen, name) {
    if (zellen.length < 9) throw new Error("Du brauchst eine Kopfzeile und mindestens 8 Datenzeilen.");
    if (zellen.length - 1 > MAX_ZEILEN) throw new Error(`Höchstens ${MAX_ZEILEN} Datenzeilen sind möglich.`);
    const kopf = zellen[0].map((z) => z.trim());
    if (kopf.length < 2) throw new Error("Du brauchst mindestens ein Merkmal und eine Klasse in der letzten Spalte. Trenne die Spalten mit Semikolon.");
    if (kopf.length > 7) throw new Error("Höchstens 6 Merkmale sind möglich.");
    const klassen = [];
    const zeilen = zellen.slice(1).map((z, i) => {
      if (z.length !== kopf.length) throw new Error(`Zeile ${i + 2} hat ${z.length} statt ${kopf.length} Spalten.`);
      const werte = z.slice(0, -1).map((t, s) => {
        const w = zahl(t);
        if (Number.isNaN(w)) throw new Error(`Zeile ${i + 2}: „${String(t).trim()}“ in der Spalte „${kopf[s]}“ ist keine Zahl.`);
        return w;
      });
      const klasse = String(z[z.length - 1]).trim();
      if (!klasse) throw new Error(`Zeile ${i + 2} hat keine Klasse.`);
      if (!klassen.includes(klasse)) klassen.push(klasse);
      return { werte, klasse: klassen.indexOf(klasse) };
    });
    if (klassen.length < 2 || klassen.length > 4) throw new Error(`Möglich sind 2 bis 4 Klassen. Gefunden: ${klassen.length}.`);
    return { name, spalten: kopf.slice(0, -1), ziel: kopf[kopf.length - 1], klassen, zeilen };
  }

  function ausText(text) {
    const zellen = text
      .split(/\r?\n/)
      .filter((z) => z.trim())
      .map((z) => z.split(z.includes("\t") ? "\t" : ";"));
    return pruefeTabelle(zellen, "Eigene Daten");
  }

  function ausAttribut(text, name) {
    return pruefeTabelle(
      text.split(";").filter((z) => z.trim()).map((z) => z.split(",")),
      name,
    );
  }

  function eingebaut(schluessel) {
    const d = DATENSAETZE[schluessel];
    return pruefeTabelle([[...d.spalten, d.ziel], ...d.zeilen()], d.name);
  }

  // Ein Versuch: Aufteilung, Skalierung, Netz und Verlauf.
  class Versuch {
    constructor(daten, e) {
      this.daten = daten;
      this.e = e;
      const w = zufall(e.startwert);
      this.training = [];
      this.test = [];
      // Je Klasse aufteilen, damit beide Mengen alle Klassen enthalten.
      daten.klassen.forEach((_, k) => {
        const eigene = mische(daten.zeilen.map((z, i) => i).filter((i) => daten.zeilen[i].klasse === k), w);
        const n = eigene.length > 1 ? Math.max(1, Math.round((eigene.length * e.testanteil) / 100)) : 0;
        this.test.push(...eigene.slice(0, n));
        this.training.push(...eigene.slice(n));
      });
      this.mitte = [];
      this.weite = [];
      for (const s of e.merkmale) {
        const werte = this.training.map((i) => daten.zeilen[i].werte[s]);
        const m = werte.reduce((a, b) => a + b, 0) / werte.length;
        const v = werte.reduce((a, b) => a + (b - m) * (b - m), 0) / werte.length;
        this.mitte.push(m);
        this.weite.push(Math.sqrt(v) || 1);
      }
      this.beispiele = this.training.map((i) => ({ x: this.eingabe(daten.zeilen[i].werte), y: daten.zeilen[i].klasse }));
      this.netz = new Netz([e.merkmale.length, ...Array(e.schichten).fill(e.neuronen), daten.klassen.length], e.startwert);
      this.wuerfel = zufall(e.startwert * 7 + 3);
      this.durchlaeufe = 0;
      this.verlauf = [];
      this.miss();
    }

    eingabe(werte) {
      return this.e.merkmale.map((s, i) => (werte[s] - this.mitte[i]) / this.weite[i]);
    }

    vorhersage(werte) {
      return this.netz.klasse(this.eingabe(werte));
    }

    richtig(menge) {
      return menge.filter((i) => this.vorhersage(this.daten.zeilen[i].werte) === this.daten.zeilen[i].klasse).length;
    }

    miss() {
      this.richtigTraining = this.richtig(this.training);
      this.richtigTest = this.richtig(this.test);
      this.verlauf.push([
        this.durchlaeufe,
        1 - this.richtigTraining / this.training.length,
        this.test.length ? 1 - this.richtigTest / this.test.length : 0,
      ]);
    }

    laufe(anzahl) {
      const schritt = 8;
      for (let d = 0; d < anzahl && this.durchlaeufe < MAX_DURCHLAEUFE; d++) {
        mische(this.beispiele, this.wuerfel);
        for (let i = 0; i < this.beispiele.length; i += schritt) this.netz.lerne(this.beispiele.slice(i, i + schritt), this.e.lernrate);
        this.durchlaeufe++;
        const n = this.durchlaeufe;
        if (n <= 100 || (n <= 1000 && n % 10 === 0) || n % 50 === 0) this.miss();
      }
    }
  }

  const prozent = (teil, ganz) => (ganz ? `${Math.round((100 * teil) / ganz)} %` : "–");
  const komma = (x) => String(x).replace(".", ",");

  class KiTrainingslabor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.standard();
      const stand = await this.lade();
      this.baue();
      this.uebernimmDaten();
      this.neuerVersuch();
      this.fuelleEinstellungen();
      this.zeige();
      this.beobachter = new ResizeObserver(() => this.zeichne());
      this.beobachter.observe(this.shadowRoot.querySelector(".bild"));
      document.addEventListener("colorschemechange", () => requestAnimationFrame(() => this.zeichne()));
      if (stand?.durchlaeufe) this.trainiere(stand.durchlaeufe, false);
    }

    standard() {
      const wahl = (name, erlaubt, sonst) => {
        const w = Number(this.getAttribute(name) ?? NaN);
        return erlaubt.includes(w) ? w : sonst;
      };
      this.eigenerText = "";
      this.protokoll = [];
      this.quelle = this.hasAttribute("daten") ? "attribut" : Object.hasOwn(DATENSAETZE, this.getAttribute("datensatz") ?? "") ? this.getAttribute("datensatz") : "songs";
      this.startQuelle = this.quelle;
      this.vorgabe = {
        schichten: wahl("schichten", SCHICHTEN, 1),
        neuronen: wahl("neuronen", NEURONEN, 4),
        lernrate: wahl("lernrate", LERNRATEN, 0.03),
        startwert: this.gueltigerStart(Number(this.getAttribute("startwert") ?? 1)),
        testanteil: Math.min(60, Math.max(10, Number(this.getAttribute("testanteil") ?? 30) || 30)),
      };
      this.einstellung = { ...this.vorgabe };
      this.merkmale = null;
    }

    gueltigerStart(w) {
      return Number.isFinite(w) ? Math.min(9999, Math.max(1, Math.round(w))) : 1;
    }

    ladeQuelle(quelle) {
      if (quelle === "attribut") return ausAttribut(this.getAttribute("daten"), this.getAttribute("daten-name") ?? "Daten dieser Aufgabe");
      if (quelle === "eigene") return ausText(this.eigenerText);
      return eingebaut(quelle);
    }

    uebernimmDaten() {
      try {
        this.daten = this.ladeQuelle(this.quelle);
      } catch (fehler) {
        console.warn("ki-trainingslabor: Datensatz nicht lesbar", fehler);
        this.quelle = "songs";
        this.daten = eingebaut("songs");
        this.merkmale = null;
      }
      const n = this.daten.spalten.length;
      const gueltig = Array.isArray(this.merkmale) && this.merkmale.length && this.merkmale.every((m) => Number.isInteger(m) && m >= 0 && m < n);
      if (!gueltig) {
        const wunsch = this.quelle === this.startQuelle && this.hasAttribute("merkmale")
          ? this.getAttribute("merkmale").split(",").map((m) => Number(m) - 1).filter((m) => m >= 0 && m < n)
          : [];
        this.merkmale = wunsch.length ? wunsch : n > 1 ? [0, 1] : [0];
      }
      this.neuesObjekt = null;
    }

    // --- Speicher ---------------------------------------------------------
    get tabelle() {
      return window.hyperbook?.store?.db?.custom;
    }

    async lade() {
      if (!this.id || !this.tabelle) return null;
      try {
        const zeile = await this.tabelle.get(this.id);
        if (!zeile) return null;
        const s = JSON.parse(zeile.payload);
        if (s.version !== 1) return null;
        const e = s.einstellung ?? {};
        if (SCHICHTEN.includes(e.schichten)) this.einstellung.schichten = e.schichten;
        if (NEURONEN.includes(e.neuronen)) this.einstellung.neuronen = e.neuronen;
        if (LERNRATEN.includes(e.lernrate)) this.einstellung.lernrate = e.lernrate;
        if (e.startwert) this.einstellung.startwert = this.gueltigerStart(e.startwert);
        if (typeof s.eigenerText === "string") this.eigenerText = s.eigenerText;
        if (s.quelle === "eigene" || s.quelle === "attribut" || Object.hasOwn(DATENSAETZE, s.quelle)) this.quelle = s.quelle;
        if (this.quelle === "attribut" && !this.hasAttribute("daten")) this.quelle = this.startQuelle;
        if (Array.isArray(s.merkmale)) this.merkmale = s.merkmale;
        if (Array.isArray(s.protokoll)) this.protokoll = s.protokoll.filter((z) => Array.isArray(z) && z.length === 9).slice(0, 40);
        return { durchlaeufe: Math.min(MAX_DURCHLAEUFE, Math.max(0, Math.floor(Number(s.durchlaeufe) || 0))) };
      } catch (fehler) {
        console.warn("ki-trainingslabor: Stand nicht lesbar", fehler);
        return null;
      }
    }

    speichere() {
      clearTimeout(this.speicherUhr);
      this.speicherUhr = setTimeout(async () => {
        if (!this.id || !this.tabelle) return;
        try {
          await this.tabelle.put({
            id: this.id,
            payload: JSON.stringify({
              version: 1,
              einstellung: this.einstellung,
              merkmale: this.merkmale,
              quelle: this.quelle,
              eigenerText: this.eigenerText,
              durchlaeufe: this.versuch.durchlaeufe,
              protokoll: this.protokoll,
            }),
          });
        } catch (fehler) {
          console.warn("ki-trainingslabor: Stand nicht gespeichert", fehler);
        }
      }, 200);
    }

    // --- Training ---------------------------------------------------------
    neuerVersuch() {
      this.laeuft = false;
      this.versuch = new Versuch(this.daten, { ...this.einstellung, merkmale: this.merkmale });
    }

    trainiere(anzahl, vonHand = true) {
      if (this.laeuft) return;
      const ziel = Math.min(MAX_DURCHLAEUFE, this.versuch.durchlaeufe + anzahl);
      const lauf = this.versuch;
      const ruhig = !vonHand || matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.laeuft = true;
      this.zeigeKnoepfe();
      const weiter = () => {
        if (this.versuch !== lauf) return;
        if (this.laeuft) {
          const ende = performance.now() + (ruhig ? 40 : 12);
          const paket = Math.max(1, Math.ceil(anzahl / 60));
          let erledigt = 0;
          while (lauf.durchlaeufe < ziel && performance.now() < ende && (ruhig || erledigt < paket)) {
            lauf.laufe(1);
            erledigt++;
          }
        }
        if (this.laeuft && lauf.durchlaeufe < ziel) {
          if (!ruhig) {
            lauf.miss();
            lauf.verlauf.pop();
            this.zeichne();
            this.zeigeZahlen(false);
          }
          requestAnimationFrame(weiter);
          return;
        }
        this.laeuft = false;
        if (lauf.verlauf[lauf.verlauf.length - 1][0] !== lauf.durchlaeufe) lauf.miss();
        this.zeige();
        if (vonHand) this.speichere();
      };
      requestAnimationFrame(weiter);
    }

    aendere(aenderung) {
      aenderung();
      this.neuerVersuch();
      this.zeige();
      this.speichere();
    }

    // --- Aufbau -----------------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); font-family: inherit; }
          * { box-sizing: border-box; }
          .rahmen { padding: 14px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
          h3 { margin: 0 0 10px; font-size: 1.1rem; overflow-wrap: anywhere; }
          h4 { margin: 0 0 6px; font-size: 1rem; }
          p { margin: 6px 0; }
          .oben { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
          .felder { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; align-items: end; }
          .felder label { display: grid; gap: 4px; font-size: .9rem; }
          fieldset { margin: 0 0 10px; padding: 8px 10px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; min-width: 0; }
          legend { padding: 0 4px; font-size: .9rem; }
          .merkmale { display: flex; flex-wrap: wrap; gap: 4px 16px; }
          .merkmale label { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; }
          input[type="checkbox"] { width: 22px; height: 22px; accent-color: var(--color-brand, #9a621a); }
          select, input[type="number"], input[type="text"], textarea { width: 100%; min-height: 44px; padding: 6px 8px; border: 1px solid var(--color-spacer, #777); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; }
          textarea { min-height: 170px; font-family: monospace; font-size: .9rem; resize: vertical; }
          .knoepfe { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
          button { min-height: 44px; padding: 6px 14px; border: 2px solid var(--color-brand, #9a621a); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; font-weight: 600; cursor: pointer; }
          button.haupt { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
          button:disabled { border-style: dashed; cursor: not-allowed; font-weight: 400; }
          button:disabled.haupt { background: var(--color-background, white); color: var(--color-text, black); }
          :focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          .bilder { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 14px; }
          .bild, .kurve { position: relative; width: 100%; }
          canvas { display: block; width: 100%; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); }
          .legende { display: flex; flex-wrap: wrap; gap: 2px 14px; margin: 6px 0 0; font-size: .9rem; }
          .ergebnis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 12px 0 0; }
          .ergebnis div { padding: 8px 10px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); }
          .ergebnis b { display: block; font-size: 1.25rem; }
          .rolle { overflow-x: auto; max-width: 100%; max-height: 340px; overflow-y: auto; }
          table { border-collapse: collapse; width: 100%; background: var(--color-background, white); font-size: .9rem; }
          th, td { padding: 5px 8px; border: 1px solid var(--color-spacer, #a4a4a4); text-align: left; }
          details { margin-top: 10px; padding: 0 10px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; }
          summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; font-weight: 600; }
          summary::before { content: "▸"; margin-right: 8px; }
          details[open] > summary::before { content: "▾"; }
          details[open] { padding-bottom: 12px; }
          .fehler { color: color-mix(in srgb, #b91c1c 55%, var(--color-text, black)); font-weight: 600; }
          .klein { font-size: .9rem; }
          [hidden] { display: none !important; }
          @container (max-width: 640px) {
            .felder { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .bilder { grid-template-columns: minmax(0, 1fr); }
          }
          @container (max-width: 420px) { .ergebnis { grid-template-columns: minmax(0, 1fr); } }
        </style>
        <div class="rahmen">
          <h3></h3>
          <label class="datenwahl" hidden>Datensatz <select class="quelle"></select></label>
          <details class="eigene" hidden>
            <summary>Eigene Daten eingeben</summary>
            <p class="klein">Erste Zeile: Namen der Spalten. Danach eine Zeile je Beispiel. Trenne die Spalten mit Semikolon oder füge eine Tabelle aus der Tabellenkalkulation ein. In der letzten Spalte steht die Klasse, davor stehen nur Zahlen. Gib keine Daten über andere Personen ein.</p>
            <textarea aria-label="Eigene Daten" spellcheck="false" placeholder="Breite (cm);Höhe (cm);Art&#10;12,5;3;Blatt A&#10;…"></textarea>
            <p class="datenfehler fehler" role="alert"></p>
            <div class="knoepfe"><button type="button" class="haupt uebernehmen">Daten übernehmen</button><button type="button" class="vorlage">Aktuellen Datensatz als Vorlage einsetzen</button></div>
          </details>
          <details class="ansehen"><summary>Daten ansehen</summary><div class="rolle" tabindex="0" role="region" aria-label="Datentabelle"></div></details>
          <fieldset style="margin-top:10px"><legend>Merkmale, die das Netz sieht</legend><div class="merkmale"></div></fieldset>
          <div class="felder">
            <label>Zwischenschichten <select class="schichten"></select></label>
            <label>Neuronen je Schicht <select class="neuronen"></select></label>
            <label>Lernrate <select class="lernrate"></select></label>
            <label>Startwert <input class="startwert" type="number" min="1" max="9999" step="1" inputmode="numeric"></label>
          </div>
          <div class="knoepfe">
            <button type="button" class="haupt" data-lauf="10">10 Durchläufe</button>
            <button type="button" class="haupt" data-lauf="100">100 Durchläufe</button>
            <button type="button" class="haupt" data-lauf="1000">1000 Durchläufe</button>
            <button type="button" class="halt" disabled>Anhalten</button>
            <button type="button" class="vorn">Von vorn</button>
          </div>
          <div class="bilder">
            <div>
              <h4>Das Modell</h4>
              <div class="bild"><canvas role="img"></canvas></div>
              <div class="legende"></div>
              <p class="klein bildhinweis"></p>
            </div>
            <div>
              <h4>Anteil falscher Antworten</h4>
              <div class="kurve"><canvas role="img"></canvas></div>
              <div class="legende"><span>━ Training</span><span>┅ Test</span></div>
            </div>
          </div>
          <div class="ergebnis">
            <div>Durchläufe <b class="z-lauf"></b></div>
            <div>Training richtig <b class="z-training"></b></div>
            <div>Test richtig <b class="z-test"></b></div>
          </div>
          <p class="meldung klein" role="status"></p>
          <details class="neu"><summary>Neues Beispiel vorhersagen</summary><div class="felder neufelder"></div><p class="antwort" role="status"></p></details>
          <details class="protokoll" open><summary>Versuchsprotokoll</summary>
            <div class="knoepfe"><button type="button" class="merken">Versuch eintragen</button><button type="button" class="kopieren">Protokoll kopieren</button><button type="button" class="leeren">Letzte Zeile löschen</button></div>
            <p class="klein kopiert" role="status"></p>
            <div class="rolle" tabindex="0" role="region" aria-label="Versuchsprotokoll"></div>
          </details>
        </div>`;
      const $ = (wahl) => this.shadowRoot.querySelector(wahl);
      this.$ = $;
      $("h3").textContent = this.getAttribute("titel") ?? "Trainingslabor";

      const option = (wert, text) => Object.assign(document.createElement("option"), { value: wert, textContent: text });
      SCHICHTEN.forEach((s) => $(".schichten").append(option(s, s === 0 ? "keine" : s)));
      NEURONEN.forEach((n) => $(".neuronen").append(option(n, n)));
      LERNRATEN.forEach((l) => $(".lernrate").append(option(l, komma(l))));

      const eigene = this.hasAttribute("eigene-daten");
      if (this.hasAttribute("auswahl") || eigene) {
        $(".datenwahl").hidden = false;
        if (this.hasAttribute("daten")) $(".quelle").append(option("attribut", this.getAttribute("daten-name") ?? "Daten dieser Aufgabe"));
        const namen = this.hasAttribute("auswahl") ? Object.keys(DATENSAETZE) : this.startQuelle === "attribut" ? [] : [this.startQuelle];
        namen.forEach((s) => $(".quelle").append(option(s, DATENSAETZE[s].name)));
        if (eigene) $(".quelle").append(option("eigene", "Eigene Daten"));
      }
      $(".eigene").hidden = !eigene;
      $("textarea").value = this.eigenerText;

      $(".quelle").addEventListener("change", (ev) => {
        if (ev.target.value === "eigene") {
          try {
            ausText(this.eigenerText);
          } catch {
            ev.target.value = this.quelle;
            $(".eigene").open = true;
            $("textarea").focus();
            return;
          }
        }
        this.wechsleQuelle(ev.target.value);
      });
      $(".uebernehmen").addEventListener("click", () => {
        const text = $("textarea").value;
        try {
          ausText(text);
        } catch (fehler) {
          $(".datenfehler").textContent = fehler.message;
          return;
        }
        $(".datenfehler").textContent = "";
        this.eigenerText = text;
        this.wechsleQuelle("eigene");
      });

      $(".vorlage").addEventListener("click", () => {
        const { spalten, ziel, klassen, zeilen } = this.daten;
        $("textarea").value = [[...spalten, ziel], ...zeilen.map((z) => [...z.werte.map(komma), klassen[z.klasse]])].map((z) => z.join(";")).join("\n");
        $(".datenfehler").textContent = "";
      });

      for (const name of ["schichten", "neuronen", "lernrate"]) {
        $("." + name).addEventListener("change", (ev) => this.aendere(() => (this.einstellung[name] = Number(ev.target.value))));
      }
      $(".startwert").addEventListener("change", (ev) => {
        this.aendere(() => (this.einstellung.startwert = this.gueltigerStart(Number(ev.target.value || 1))));
        ev.target.value = this.einstellung.startwert;
      });
      this.shadowRoot.querySelectorAll("[data-lauf]").forEach((k) => k.addEventListener("click", () => this.trainiere(Number(k.dataset.lauf))));
      $(".halt").addEventListener("click", () => (this.laeuft = false));
      $(".vorn").addEventListener("click", () => this.aendere(() => {}));
      $(".merken").addEventListener("click", () => this.trageEin());
      $(".leeren").addEventListener("click", () => {
        this.protokoll.pop();
        this.zeigeProtokoll();
        this.speichere();
      });
      $(".kopieren").addEventListener("click", () => this.kopiere());
    }

    wechsleQuelle(quelle) {
      this.quelle = quelle;
      this.merkmale = null;
      this.uebernimmDaten();
      this.neuerVersuch();
      this.fuelleEinstellungen();
      this.zeige();
      this.speichere();
    }

    fuelleEinstellungen() {
      const { $, einstellung } = this;
      $(".quelle").value = this.quelle;
      for (const name of ["schichten", "neuronen", "lernrate", "startwert"]) $("." + name).value = einstellung[name];

      $(".merkmale").replaceChildren(
        ...this.daten.spalten.map((name, i) => {
          const label = document.createElement("label");
          const kasten = Object.assign(document.createElement("input"), { type: "checkbox", checked: this.merkmale.includes(i) });
          kasten.addEventListener("change", () => {
            const neu = this.daten.spalten.map((_, s) => s).filter((s) => (s === i ? kasten.checked : this.merkmale.includes(s)));
            if (!neu.length) {
              kasten.checked = true;
              $(".meldung").textContent = "Mindestens ein Merkmal braucht das Netz.";
              return;
            }
            this.aendere(() => (this.merkmale = neu));
          });
          label.append(kasten, name);
          return label;
        }),
      );

      const kopf = ["Menge", ...this.daten.spalten, this.daten.ziel];
      this.kopfzeile = kopf;
    }

    // --- Anzeige ----------------------------------------------------------
    zeige() {
      this.zeigeZahlen(true);
      this.zeigeKnoepfe();
      this.zeigeTabelle();
      this.zeigeNeu();
      this.zeigeProtokoll();
      this.zeichne();
    }

    zeigeKnoepfe() {
      const voll = this.versuch.durchlaeufe >= MAX_DURCHLAEUFE;
      this.shadowRoot.querySelectorAll("[data-lauf]").forEach((k) => (k.disabled = this.laeuft || voll));
      this.$(".halt").disabled = !this.laeuft;
      this.$(".merken").disabled = this.laeuft;
      this.$(".neuronen").disabled = this.einstellung.schichten === 0;
    }

    zeigeZahlen(fertig) {
      const v = this.versuch;
      this.$(".z-lauf").textContent = v.durchlaeufe;
      this.$(".z-training").textContent = `${v.richtigTraining} von ${v.training.length} (${prozent(v.richtigTraining, v.training.length)})`;
      this.$(".z-test").textContent = `${v.richtigTest} von ${v.test.length} (${prozent(v.richtigTest, v.test.length)})`;
      if (!fertig) return;
      this.$(".meldung").textContent =
        v.durchlaeufe === 0
          ? "Das Netz ist noch untrainiert. Seine Antworten sind geraten."
          : v.durchlaeufe >= MAX_DURCHLAEUFE
            ? `Nach ${MAX_DURCHLAEUFE} Durchläufen ist Schluss. Wähle „Von vorn“ für einen neuen Versuch.`
            : `Nach ${v.durchlaeufe} Durchläufen: Training ${prozent(v.richtigTraining, v.training.length)} richtig, Test ${prozent(v.richtigTest, v.test.length)} richtig.`;
    }

    tabelleAus(kopf, zeilen) {
      const t = document.createElement("table");
      const zeile = (zellen, art) => {
        const tr = document.createElement("tr");
        zellen.forEach((z) => tr.append(Object.assign(document.createElement(art), { textContent: z })));
        return tr;
      };
      const oben = document.createElement("thead");
      const unten = document.createElement("tbody");
      oben.append(zeile(kopf, "th"));
      unten.append(...zeilen.map((z) => zeile(z, "td")));
      t.append(oben, unten);
      return t;
    }

    zeigeTabelle() {
      const { daten, versuch } = this;
      const reihe = (menge, name) => menge.map((i) => [name, ...daten.zeilen[i].werte.map(komma), daten.klassen[daten.zeilen[i].klasse]]);
      this.$(".ansehen .rolle").replaceChildren(this.tabelleAus(this.kopfzeile, [...reihe(versuch.training, "Training"), ...reihe(versuch.test, "Test")]));
    }

    zeigeNeu() {
      const { daten, merkmale, versuch } = this;
      const mitte = (s) => {
        const w = daten.zeilen.map((z) => z.werte[s]).sort((a, b) => a - b);
        return w[Math.floor(w.length / 2)];
      };
      this.neuesObjekt ??= daten.spalten.map((_, s) => mitte(s));
      const antworte = () => {
        const ziel = this.$(".antwort");
        if (merkmale.some((s) => Number.isNaN(this.neuesObjekt[s]))) {
          ziel.textContent = "Gib in jedes Feld eine Zahl ein.";
          return;
        }
        const aus = [...versuch.netz.vorwaerts(versuch.eingabe(this.neuesObjekt))];
        const k = aus.indexOf(Math.max(...aus));
        ziel.textContent = `Das Modell antwortet: ${ZEICHEN[k]} ${daten.klassen[k]} (Sicherheit laut Modell: ${Math.round(aus[k] * 100)} %)${versuch.durchlaeufe ? "" : " – noch ohne Training geraten"}`;
      };
      this.$(".neufelder").replaceChildren(
        ...merkmale.map((s) => {
          const label = document.createElement("label");
          const feld = Object.assign(document.createElement("input"), { type: "text", inputMode: "decimal", value: komma(this.neuesObjekt[s]) });
          feld.addEventListener("input", () => {
            this.neuesObjekt[s] = zahl(feld.value);
            antworte();
          });
          label.append(daten.spalten[s], feld);
          return label;
        }),
      );
      if (merkmale.some((s) => Number.isNaN(this.neuesObjekt[s]))) this.neuesObjekt = null;
      else antworte();
    }

    // --- Protokoll --------------------------------------------------------
    static KOPF = ["Nr.", "Datensatz", "Merkmale", "Schichten × Neuronen", "Lernrate", "Startwert", "Durchläufe", "Training", "Test"];

    trageEin() {
      const v = this.versuch;
      const e = this.einstellung;
      this.protokoll.push([
        String(this.protokoll.length + 1),
        this.daten.name,
        this.merkmale.map((m) => this.daten.spalten[m]).join(", "),
        e.schichten ? `${e.schichten} × ${e.neuronen}` : "keine",
        komma(e.lernrate),
        String(e.startwert),
        String(v.durchlaeufe),
        prozent(v.richtigTraining, v.training.length),
        prozent(v.richtigTest, v.test.length),
      ]);
      if (this.protokoll.length > 40) this.protokoll.shift();
      this.zeigeProtokoll();
      this.speichere();
    }

    zeigeProtokoll() {
      const leer = this.protokoll.length === 0;
      this.$(".leeren").disabled = leer;
      this.$(".kopieren").disabled = leer;
      this.$(".kopiert").textContent = leer ? "Noch kein Versuch eingetragen." : "";
      this.$(".protokoll .rolle").replaceChildren(...(leer ? [] : [this.tabelleAus(KiTrainingslabor.KOPF, this.protokoll.map((z) => z.map(String)))]));
    }

    async kopiere() {
      const text = [KiTrainingslabor.KOPF, ...this.protokoll].map((z) => z.join("\t")).join("\n");
      try {
        await navigator.clipboard.writeText(text);
        this.$(".kopiert").textContent = "Kopiert. Du kannst das Protokoll jetzt in ein Dokument oder eine Tabelle einfügen.";
      } catch {
        this.$(".kopiert").textContent = "Kopieren ist hier nicht erlaubt. Markiere die Tabelle und kopiere sie von Hand.";
      }
    }

    // --- Zeichnen ---------------------------------------------------------
    farben() {
      const stil = getComputedStyle(this);
      const lies = (n, sonst) => stil.getPropertyValue(n).trim() || sonst;
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.fillStyle = lies("--color-background", "#ffffff");
      const hex = ctx.fillStyle;
      const hell = hex[0] === "#" ? [1, 3, 5].reduce((s, i) => s + parseInt(hex.slice(i, i + 2), 16), 0) / 765 : 1;
      return {
        text: lies("--color-text", "#000"),
        linie: lies("--color-spacer", "#a4a4a4"),
        grund: hex,
        klassen: hell > 0.5 ? FARBEN_HELL : FARBEN_DUNKEL,
      };
    }

    flaeche(leinwand, verhaeltnis) {
      const b = Math.max(200, leinwand.parentElement.clientWidth);
      const h = Math.round(Math.max(210, Math.min(360, b * verhaeltnis)));
      const dpr = window.devicePixelRatio || 1;
      leinwand.width = b * dpr;
      leinwand.height = h * dpr;
      leinwand.style.height = h + "px";
      const ctx = leinwand.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { ctx, b, h };
    }

    zeichne() {
      if (!this.versuch) return;
      const f = this.farben();
      this.zeichneModell(f);
      this.zeichneKurve(f);
      this.$(".legende").replaceChildren(
        ...this.daten.klassen.map((k, i) => {
          const s = document.createElement("span");
          const z = Object.assign(document.createElement("b"), { textContent: ZEICHEN[i] + " " });
          z.style.color = f.klassen[i];
          s.append(z, k);
          return s;
        }),
        Object.assign(document.createElement("span"), { textContent: "gefüllt: Training, hohl: Test, ✕: falsch erkannt" }),
      );
    }

    achsen() {
      const m = this.merkmale;
      const x = m[0];
      const y = m[1] ?? this.daten.spalten.findIndex((_, i) => i !== x);
      return [x, y]; // y ist -1, wenn es nur ein Merkmal gibt
    }

    zeichneModell(f) {
      const { daten, versuch, merkmale } = this;
      const leinwand = this.$(".bild canvas");
      const { ctx, b, h } = this.flaeche(leinwand, 0.72);
      const [ax, ay] = this.achsen();
      const rand = { l: 50, r: 10, o: 10, u: 42 };
      const pb = b - rand.l - rand.r;
      const ph = h - rand.o - rand.u;
      const bereich = (s) => {
        if (s < 0) return [0, 1];
        const w = daten.zeilen.map((z) => z.werte[s]);
        const min = Math.min(...w);
        const max = Math.max(...w);
        const luft = (max - min || 1) * 0.08;
        return [min - luft, max + luft];
      };
      const [x0, x1] = bereich(ax);
      const [y0, y1] = bereich(ay);
      const px = (v) => rand.l + ((v - x0) / (x1 - x0)) * pb;
      const py = (v) => rand.o + (1 - (v - y0) / (y1 - y0)) * ph;
      ctx.clearRect(0, 0, b, h);

      const flaechig = merkmale.length <= 2;
      if (flaechig) {
        const zelle = 7;
        const werte = daten.spalten.map(() => 0);
        ctx.globalAlpha = 0.24;
        for (let i = 0; i < pb; i += zelle) {
          for (let j = 0; j < ph; j += zelle) {
            werte[ax] = x0 + ((i + zelle / 2) / pb) * (x1 - x0);
            if (ay >= 0) werte[ay] = y0 + (1 - (j + zelle / 2) / ph) * (y1 - y0);
            ctx.fillStyle = f.klassen[versuch.vorhersage(werte)];
            ctx.fillRect(rand.l + i, rand.o + j, Math.min(zelle, pb - i), Math.min(zelle, ph - j));
          }
        }
        ctx.globalAlpha = 1;
      }

      ctx.strokeStyle = f.linie;
      ctx.strokeRect(rand.l, rand.o, pb, ph);
      ctx.fillStyle = f.text;
      ctx.font = "12px system-ui, sans-serif";
      const runde = (v, spanne) => komma(spanne < 10 ? Math.round(v * 10) / 10 : Math.round(v));
      ctx.textBaseline = "top";
      for (let i = 0; i <= 4; i++) {
        ctx.textAlign = i === 0 ? "left" : i === 4 ? "right" : "center";
        ctx.fillText(runde(x0 + ((x1 - x0) * i) / 4, x1 - x0), rand.l + (pb * i) / 4, h - rand.u + 5);
      }
      ctx.textAlign = "center";
      ctx.fillText(daten.spalten[ax], rand.l + pb / 2, h - 18);
      if (ay >= 0) {
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        for (let i = 0; i <= 4; i++) ctx.fillText(runde(y0 + ((y1 - y0) * i) / 4, y1 - y0), rand.l - 5, rand.o + ph * (1 - i / 4) + (i === 0 ? -5 : i === 4 ? 6 : 0));
        ctx.save();
        ctx.translate(9, rand.o + ph / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = "center";
        ctx.fillText(daten.spalten[ay], 0, 0);
        ctx.restore();
      }

      const punkt = (i, test) => {
        const z = daten.zeilen[i];
        const x = px(z.werte[ax]);
        const y = ay >= 0 ? py(z.werte[ay]) : rand.o + ph * (0.15 + 0.7 * ((i * 0.618) % 1));
        const r = 5.5;
        ctx.beginPath();
        if (z.klasse === 0) ctx.arc(x, y, r, 0, 7);
        else if (z.klasse === 1) ctx.rect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
        else if (z.klasse === 2) {
          ctx.moveTo(x, y - r * 1.2);
          ctx.lineTo(x + r * 1.15, y + r * 0.9);
          ctx.lineTo(x - r * 1.15, y + r * 0.9);
          ctx.closePath();
        } else {
          ctx.moveTo(x, y - r * 1.3);
          ctx.lineTo(x + r * 1.3, y);
          ctx.lineTo(x, y + r * 1.3);
          ctx.lineTo(x - r * 1.3, y);
          ctx.closePath();
        }
        ctx.fillStyle = test ? f.grund : f.klassen[z.klasse];
        ctx.fill();
        ctx.lineWidth = test ? 2.5 : 1;
        ctx.strokeStyle = test ? f.klassen[z.klasse] : f.grund;
        ctx.stroke();
        if (versuch.vorhersage(z.werte) !== z.klasse) {
          ctx.beginPath();
          for (const s of [-1, 1]) {
            ctx.moveTo(x - 9, y - 9 * s);
            ctx.lineTo(x + 9, y + 9 * s);
          }
          ctx.lineWidth = 2;
          ctx.strokeStyle = f.text;
          ctx.stroke();
        }
      };
      versuch.training.forEach((i) => punkt(i, false));
      versuch.test.forEach((i) => punkt(i, true));
      ctx.lineWidth = 1;

      this.$(".bildhinweis").textContent = flaechig
        ? "Die Hintergrundfarbe zeigt, was das Modell an dieser Stelle antworten würde."
        : "Das Netz sieht mehr als zwei Merkmale. Das Bild zeigt nur die ersten zwei, deshalb gibt es hier keine Hintergrundfarbe.";
      leinwand.setAttribute(
        "aria-label",
        `Punktbild der Daten. Training: ${versuch.richtigTraining} von ${versuch.training.length} richtig, Test: ${versuch.richtigTest} von ${versuch.test.length} richtig.`,
      );
    }

    zeichneKurve(f) {
      const { versuch } = this;
      const leinwand = this.$(".kurve canvas");
      const { ctx, b, h } = this.flaeche(leinwand, 1);
      const rand = { l: 46, r: 10, o: 10, u: 42 };
      const pb = b - rand.l - rand.r;
      const ph = h - rand.o - rand.u;
      const oben = Math.max(0.5, ...versuch.verlauf.map((v) => Math.max(v[1], v[2])));
      const ende = Math.max(10, versuch.durchlaeufe);
      ctx.clearRect(0, 0, b, h);
      ctx.font = "12px system-ui, sans-serif";
      ctx.fillStyle = f.text;
      ctx.strokeStyle = f.linie;
      ctx.strokeRect(rand.l, rand.o, pb, ph);
      ctx.textBaseline = "middle";
      ctx.textAlign = "right";
      for (let i = 0; i <= 4; i++) {
        const y = rand.o + ph * (1 - i / 4);
        ctx.fillText(`${Math.round((oben * 100 * i) / 4)} %`, rand.l - 5, y + (i === 0 ? -5 : i === 4 ? 6 : 0));
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.moveTo(rand.l, y);
        ctx.lineTo(rand.l + pb, y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      ctx.fillText("0", rand.l, h - rand.u + 5);
      ctx.textAlign = "right";
      ctx.fillText(ende, rand.l + pb, h - rand.u + 5);
      ctx.textAlign = "center";
      ctx.fillText("Durchläufe", rand.l + pb / 2, h - 18);
      const linie = (spalte, strich, farbe) => {
        ctx.beginPath();
        versuch.verlauf.forEach((v, i) => {
          const x = rand.l + (v[0] / ende) * pb;
          const y = rand.o + (1 - v[spalte] / oben) * ph;
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        ctx.setLineDash(strich);
        ctx.strokeStyle = farbe;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineWidth = 1;
      };
      linie(1, [], f.klassen[0]);
      linie(2, [6, 4], f.klassen[1]);
      leinwand.setAttribute("aria-label", `Fehlerkurve über ${versuch.durchlaeufe} Durchläufe. Die Zahlen stehen unter dem Bild.`);
    }
  }

  // Für Prüfskripte erreichbar, ohne den globalen Bereich zu belegen.
  KiTrainingslabor.Versuch = Versuch;
  KiTrainingslabor.eingebaut = eingebaut;
  KiTrainingslabor.ausText = ausText;
  KiTrainingslabor.ausAttribut = ausAttribut;

  if (!customElements.get("ki-trainingslabor")) customElements.define("ki-trainingslabor", KiTrainingslabor);
}
