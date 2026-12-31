// Q-Lernen: Eine Figur lernt in einer Gitterwelt durch Belohnung.
// Q-Tabelle, vorgerechnete Aktualisierung, viele Episoden, Verlauf.
// Die Zufallszahlen stimmen mit java.util.Random überein. Mit gleichem
// Startwert liefern Komponente und Java-Programm deshalb dieselbe Tabelle.
{
  const MAX_SCHRITTE = 100; // danach wird eine Episode abgebrochen
  const MAX_EPISODEN = 5000;
  const AKTIONEN = [
    { name: "hoch", pfeil: "↑", dz: -1, ds: 0 },
    { name: "rechts", pfeil: "→", dz: 0, ds: 1 },
    { name: "runter", pfeil: "↓", dz: 1, ds: 0 },
    { name: "links", pfeil: "←", dz: 0, ds: -1 },
  ];
  const ARTEN = {
    ".": { name: "frei", zeichen: "", lohn: "schritt" },
    S: { name: "Start", zeichen: "S", lohn: "schritt" },
    Z: { name: "Ziel", zeichen: "🏁", lohn: "ziel", ende: true },
    z: { name: "kleines Ziel", zeichen: "🍪", lohn: "klein", ende: true },
    F: { name: "Falle", zeichen: "🕳️", lohn: "falle", ende: true },
    B: { name: "Bonus", zeichen: "💎", lohn: "bonus" },
    "#": { name: "Hindernis", zeichen: "" },
  };
  const LOHN = { schritt: -1, ziel: 10, klein: 3, falle: -10, bonus: 2 };
  const REGLER = { lernrate: "Lernrate α", abzinsung: "Abzinsung γ", erkundungsrate: "Erkundungsrate ε" };
  const TEILE = ["steuern", "schritt", "episoden", "tabelle", "rechnung", "verlauf", "einstellungen"];

  // Derselbe Generator wie java.util.Random (nur nextDouble)
  class Zufall {
    constructor(startwert) {
      this.s = (BigInt(startwert) ^ 0x5deece66dn) & 0xffffffffffffn;
    }
    next(bits) {
      this.s = (this.s * 0x5deece66dn + 0xbn) & 0xffffffffffffn;
      return Number(this.s >> BigInt(48 - bits));
    }
    nextDouble() {
      return (this.next(26) * 134217728 + this.next(27)) / 9007199254740992;
    }
  }

  class Lerner {
    constructor({ welt, aktionen = [0, 1, 2, 3], lohn = LOHN, lernrate = 0.5, abzinsung = 0.9, erkundungsrate = 0.2, startwert = 1 }) {
      Object.assign(this, { welt, aktionen, lohn, lernrate, abzinsung, erkundungsrate, startwert });
      this.zeilen = welt.split("/");
      this.spalten = this.zeilen[0].length;
      this.felder = [...this.zeilen.join("")];
      this.start = this.felder.indexOf("S");
      this.vergiss();
    }

    vergiss() {
      this.zufall = new Zufall(this.startwert);
      this.q = this.felder.map(() => this.aktionen.map(() => 0));
      this.zustand = this.start;
      this.weg = [this.start];
      this.summe = 0;
      this.fertig = false;
      this.summen = [];
    }

    istEnde(z) {
      return ARTEN[this.felder[z]].ende === true;
    }

    folgezustand(z, a) {
      const { dz, ds } = AKTIONEN[this.aktionen[a]];
      const zeile = Math.floor(z / this.spalten) + dz;
      const spalte = (z % this.spalten) + ds;
      if (zeile < 0 || zeile >= this.zeilen.length || spalte < 0 || spalte >= this.spalten) return z;
      const neu = zeile * this.spalten + spalte;
      return this.felder[neu] === "#" ? z : neu;
    }

    belohnung(neu) {
      return this.lohn[ARTEN[this.felder[neu]].lohn];
    }

    // Eine zufällige Aktion würfeln. Beim Nutzen ersetzt nur eine wirklich
    // bessere Aktion die gewürfelte, bei Gleichstand entscheidet also der Zufall.
    waehleAktion(z) {
      const erkunden = this.zufall.nextDouble() < this.erkundungsrate;
      let a = Math.floor(this.zufall.nextDouble() * this.aktionen.length);
      if (!erkunden) for (let i = 0; i < this.aktionen.length; i++) if (this.q[z][i] > this.q[z][a]) a = i;
      return { a, erkunden };
    }

    // Was würde sich ändern? Verändert noch nichts.
    rechne(a) {
      const z = this.zustand;
      const neu = this.folgezustand(z, a);
      const r = this.belohnung(neu);
      const ende = this.istEnde(neu);
      const alt = this.q[z][a];
      const max = ende ? 0 : Math.max(...this.q[neu]);
      const zielwert = r + this.abzinsung * max;
      return { z, a, neu, r, ende, alt, max, zielwert, wert: alt + this.lernrate * (zielwert - alt) };
    }

    uebernimm(s) {
      this.q[s.z][s.a] = s.wert;
      this.zustand = s.neu;
      this.weg.push(s.neu);
      this.summe += s.r;
      this.fertig = s.ende || this.weg.length > MAX_SCHRITTE;
      if (this.fertig) this.summen.push(this.summe);
    }

    neueEpisode() {
      this.zustand = this.start;
      this.weg = [this.start];
      this.summe = 0;
      this.fertig = false;
    }

    episode() {
      if (this.fertig) this.neueEpisode();
      while (!this.fertig) this.uebernimm(this.rechne(this.waehleAktion(this.zustand).a));
    }

    // Nur nutzen, nie erkunden. art: ziel | unbekannt | kreis
    besterWeg() {
      const weg = [this.start];
      let z = this.start;
      let summe = 0;
      while (!this.istEnde(z)) {
        if (this.q[z].every((w) => w === 0)) return { weg, summe, art: "unbekannt" };
        z = this.folgezustand(z, this.q[z].indexOf(Math.max(...this.q[z])));
        summe += this.belohnung(z);
        const schleife = weg.includes(z);
        weg.push(z);
        if (schleife) return { weg, summe, art: "kreis" };
      }
      return { weg, summe, art: "ende" };
    }
  }

  // Rundet genau wie Math.round in Java, damit die Tabellen übereinstimmen.
  const runde = (x, n) => Math.round(x * 10 ** n) / 10 ** n;
  const zahl = (x, n = 2) => {
    const r = runde(x, n) || 0;
    return String(r).replace("-", "−").replace(".", ",");
  };
  const klammer = (x, n) => (x < 0 ? `(${zahl(x, n)})` : zahl(x, n));
  const lies = (text) => (String(text).trim() === "" ? NaN : Number(String(text).trim().replace(/[−–]/g, "-").replace(",", ".")));

  function pruefeWelt(text) {
    const w = String(text ?? "").replace(/\s/g, "");
    const zeilen = w.split("/");
    const ok =
      zeilen.length <= 6 && zeilen[0].length >= 1 && zeilen[0].length <= 8 && w.length > 1 &&
      zeilen.every((z) => z.length === zeilen[0].length && [...z].every((f) => f in ARTEN)) && w.split("S").length === 2;
    return ok ? w : null;
  }

  class KiQLernen extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      const attribut = (name, sonst, min, max) => {
        const w = lies(this.getAttribute(name) ?? sonst);
        return Number.isFinite(w) ? Math.min(max, Math.max(min, w)) : sonst;
      };
      const lohn = {};
      for (const art in LOHN) lohn[art] = attribut(art, LOHN[art], -100, 100);
      const erlaubt = (this.getAttribute("aktionen") ?? "").split(",").map((n) => AKTIONEN.findIndex((a) => a.name === n.trim())).filter((i) => i >= 0);
      const wunsch = (this.getAttribute("ansicht") ?? "").split(",").map((t) => t.trim()).filter((t) => TEILE.includes(t));
      this.teile = new Set(wunsch.length ? wunsch : TEILE);
      this.bearbeitbar = this.hasAttribute("bearbeitbar");
      this.rechnen = this.hasAttribute("rechnen");
      if (this.hasAttribute("welt") && !pruefeWelt(this.getAttribute("welt"))) console.warn("ki-q-lernen: Welt ungültig, Standardwelt wird benutzt");
      this.anfang = {
        welt: pruefeWelt(this.getAttribute("welt")) ?? "...Z/.#.F/S...",
        aktionen: erlaubt.length ? [...new Set(erlaubt)] : [0, 1, 2, 3],
        lohn,
        lernrate: attribut("lernrate", 0.5, 0, 1),
        abzinsung: attribut("abzinsung", 0.9, 0, 1),
        erkundungsrate: attribut("erkundungsrate", 0.2, 0, 1),
        startwert: Math.round(attribut("startwert", 1, 0, 999999)),
      };
      this.l = new Lerner(structuredClone(this.anfang));
      this.pinsel = "#";
      await this.lade();
      this.baue();
      this.zeige();
      let breite = 0;
      this.beobachter = new ResizeObserver(() => {
        const neu = this.$(".bild").clientWidth;
        if (neu && neu !== breite && this.teile.has("verlauf")) this.zeigeVerlauf();
        breite = neu;
      });
      this.beobachter.observe(this.$(".bild"));
    }

    // --- Speicher -------------------------------------------------------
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
        const bruch = (x) => Number.isFinite(x) && x >= 0 && x <= 1;
        const welt = this.bearbeitbar ? pruefeWelt(s.welt) : this.anfang.welt;
        if (welt !== s.welt || !["lernrate", "abzinsung", "erkundungsrate"].every((r) => bruch(s[r])) || !Number.isInteger(s.startwert)) return;
        const lohn = { ...this.anfang.lohn };
        if (this.bearbeitbar) for (const art in lohn) if (Number.isFinite(s.lohn?.[art]) && Math.abs(s.lohn[art]) <= 100) lohn[art] = s.lohn[art];
        const l = new Lerner({ welt, aktionen: this.anfang.aktionen, lohn, lernrate: s.lernrate, abzinsung: s.abzinsung, erkundungsrate: s.erkundungsrate, startwert: s.startwert });
        const zustandOk = (z) => Number.isInteger(z) && z >= 0 && z < l.felder.length && l.felder[z] !== "#";
        const ok =
          Array.isArray(s.q) && s.q.length === l.q.length && s.q.every((r) => Array.isArray(r) && r.length === l.aktionen.length && r.every(Number.isFinite)) &&
          Array.isArray(s.weg) && s.weg.length > 0 && s.weg.length <= MAX_SCHRITTE + 1 && s.weg.every(zustandOk) &&
          Array.isArray(s.summen) && s.summen.length <= MAX_EPISODEN && s.summen.every(Number.isFinite) &&
          /^\d{1,15}$/.test(s.zufall) && Number.isFinite(s.summe);
        if (!ok) return;
        Object.assign(l, { q: s.q, weg: s.weg, summen: s.summen, summe: s.summe });
        l.zustand = s.weg.at(-1);
        l.fertig = l.istEnde(l.zustand) || s.weg.length > MAX_SCHRITTE;
        l.zufall.s = BigInt(s.zufall) & 0xffffffffffffn;
        this.l = l;
        if (typeof s.rechnen === "boolean") this.rechnen = s.rechnen;
      } catch (fehler) {
        console.warn("ki-q-lernen: Stand nicht lesbar", fehler);
      }
    }

    async speichere() {
      if (!this.id || !this.tabelle) return;
      const { welt, lohn, lernrate, abzinsung, erkundungsrate, startwert, q, weg, summe, summen, zufall } = this.l;
      try {
        await this.tabelle.put({
          id: this.id,
          payload: JSON.stringify({ version: 1, welt, lohn, lernrate, abzinsung, erkundungsrate, startwert, q, weg, summe, summen, zufall: String(zufall.s), rechnen: this.rechnen }),
        });
      } catch (fehler) {
        console.warn("ki-q-lernen: Stand nicht gespeichert", fehler);
      }
    }

    speichereBald() {
      clearTimeout(this.wecker);
      this.wecker = setTimeout(() => this.speichere(), 300);
    }

    // --- Bedienung ------------------------------------------------------
    schritt(a) {
      if (this.offen) return;
      if (this.l.summen.length >= MAX_EPISODEN) return;
      if (this.l.fertig) this.l.neueEpisode();
      let grund = "Du hast die Aktion gewählt.";
      if (a === undefined) {
        const wahl = this.l.waehleAktion(this.l.zustand);
        a = wahl.a;
        grund = wahl.erkunden ? "Die Figur erkundet: Die Aktion ist ausgewürfelt." : "Die Figur nutzt den größten Wert der Zeile. Bei Gleichstand entscheidet der Zufall.";
      }
      const s = { ...this.l.rechne(a), grund, lernrate: this.l.lernrate, abzinsung: this.l.abzinsung };
      if (this.rechnen && this.teile.has("rechnung")) {
        this.offen = s;
        this.meldung = "";
        this.zeige();
        this.$(".antwort").value = "";
        this.$(".antwort").focus({ preventScroll: true });
        return;
      }
      this.wendeAn(s);
    }

    wendeAn(s) {
      this.l.uebernimm(s);
      this.offen = null;
      this.letzter = s;
      this.text = this.satz(s);
      this.zeige();
      this.speichere();
    }

    satz(s) {
      const { l } = this;
      const name = AKTIONEN[l.aktionen[s.a]].name;
      const start = s.neu === s.z ? `Feld ${s.z}, Aktion ${name}: Dort geht es nicht weiter, die Figur steht wieder auf Feld ${s.neu}.` : `Feld ${s.z}, Aktion ${name}: Die Figur geht auf Feld ${s.neu}.`;
      const ende = s.ende
        ? ` ${ARTEN[l.felder[s.neu]].name.replace(/^./, (c) => c.toUpperCase())}! Die Episode ist zu Ende. Summe der Belohnungen: ${zahl(l.summe)}. Der nächste Schritt beginnt wieder am Start.`
        : l.fertig ? ` Nach ${MAX_SCHRITTE} Schritten wird die Episode abgebrochen. Summe der Belohnungen: ${zahl(l.summe)}.` : "";
      return `${start} Belohnung: ${zahl(s.r)}.${ende}`;
    }

    pruefeAntwort() {
      const wert = lies(this.$(".antwort").value);
      const s = this.offen;
      if (Number.isFinite(wert) && Math.abs(wert - s.wert) < 0.0051) {
        this.meldung = "Richtig gerechnet!";
        this.wendeAn(s);
        this.zurueckZumKnopf();
        return;
      }
      this.meldung = !Number.isFinite(wert)
        ? "Gib eine Zahl ein, zum Beispiel −0,5."
        : Math.abs(wert - s.zielwert) < 0.0051
          ? "Das ist der Zielwert. Der alte Wert rückt aber nur um den Anteil α darauf zu."
          : s.ende && s.r !== 0
            ? "Noch nicht. Nach dem Ende kommt keine Belohnung mehr: Der größte Wert danach zählt als 0."
            : "Noch nicht. Berechne zuerst den Zielwert, dann den Unterschied zum alten Wert.";
      this.$(".meldung").textContent = this.meldung;
      this.$(".antwort").focus({ preventScroll: true });
    }

    loese() {
      this.meldung = "";
      this.wendeAn(this.offen);
      this.zurueckZumKnopf();
    }

    zurueckZumKnopf() {
      (this.teile.has("schritt") ? this.$(".schritt") : this.$(".steuern button"))?.focus({ preventScroll: true });
    }

    laufe(anzahl) {
      if (this.offen) return;
      const n = Math.min(anzahl, MAX_EPISODEN - this.l.summen.length);
      if (n <= 0) return;
      for (let i = 0; i < n; i++) this.l.episode();
      this.letzter = null;
      const art = this.l.istEnde(this.l.zustand) ? `Sie endet auf Feld ${this.l.zustand} (${ARTEN[this.l.felder[this.l.zustand]].name})` : `Sie wurde nach ${MAX_SCHRITTE} Schritten abgebrochen`;
      this.text = `${n === 1 ? "Eine Episode gespielt." : `${n} Episoden gespielt. Zu sehen ist die letzte.`} ${art}. Summe der Belohnungen: ${zahl(this.l.summe)}.`;
      this.zeige();
      this.speichere();
    }

    vergiss(text = "Alles vergessen: Alle Q-Werte sind wieder 0.") {
      this.l.vergiss();
      this.offen = null;
      this.letzter = null;
      this.meldung = "";
      this.text = text;
      this.zeige();
      this.speichere();
    }

    male(feld) {
      const f = [...this.l.felder];
      if (f[feld] === "S") {
        this.text = "Den Start kannst du nicht übermalen. Setze ihn mit dem Werkzeug „Start“ auf ein anderes Feld.";
        return this.zeige();
      }
      if (this.pinsel === "S") f[this.l.start] = ".";
      f[feld] = this.pinsel;
      const welt = Array.from({ length: this.l.zeilen.length }, (_, i) => f.slice(i * this.l.spalten, (i + 1) * this.l.spalten).join("")).join("/");
      const { aktionen, lohn, lernrate, abzinsung, erkundungsrate, startwert } = this.l;
      this.l = new Lerner({ welt, aktionen, lohn, lernrate, abzinsung, erkundungsrate, startwert });
      this.vergiss("Die Welt ist verändert. Die Figur beginnt neu zu lernen.");
      this.$(`[data-feld="${feld}"]`)?.focus({ preventScroll: true });
    }

    // --- Aufbau ---------------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); --stark: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); }
          * { box-sizing: border-box; }
          .rahmen { padding: 14px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
          h3 { margin: 0 0 6px; font-size: 1.1rem; overflow-wrap: anywhere; }
          h4 { margin: 0 0 6px; font-size: 1rem; }
          p { margin: 6px 0; }
          .klein { font-size: .9rem; }
          .teil { margin-top: 12px; padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); }
          .oben { display: grid; gap: 0 12px; }
          .gitter { display: grid; gap: 3px; max-width: 560px; }
          .feld { container-type: inline-size; position: relative; aspect-ratio: 1; min-width: 0; padding: 0; border: 1px solid var(--color-spacer, #777); border-radius: 5px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; }
          button.feld { cursor: pointer; min-height: 0; font-weight: 400; }
          .feld.wand { background: repeating-linear-gradient(45deg, var(--color-spacer, #a4a4a4) 0 5px, transparent 5px 10px); }
          .feld.weg { border: 3px solid var(--stark); }
          .feld.spur { background: color-mix(in srgb, var(--color-brand, #9a621a) 14%, var(--color-background, white)); }
          .feld span { position: absolute; line-height: 1; }
          .nr { top: 5%; left: 6%; font-size: max(10px, 17cqi); }
          .art { top: 5%; right: 6%; font-size: max(11px, 23cqi); font-weight: 700; }
          .pfeil { left: 0; right: 0; bottom: 27%; text-align: center; font-size: max(13px, 27cqi); font-weight: 700; }
          .max { left: 0; right: 0; bottom: 6%; text-align: center; font-size: max(9px, 17cqi); }
          .figur { left: 6%; top: 30%; font-size: max(13px, 32cqi); }
          .mitfigur .pfeil { left: 42%; }
          .legende { display: flex; flex-wrap: wrap; gap: 2px 14px; margin: 8px 0 0; padding: 0; list-style: none; font-size: .9rem; }
          .status { min-height: 3em; }
          .knoepfe { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; align-items: center; }
          button { min-height: 44px; padding: 6px 14px; border: 2px solid var(--color-brand, #9a621a); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; font-weight: 600; cursor: pointer; }
          button.haupt { background: var(--stark); color: var(--color-background, white); }
          button:disabled { border-style: dashed; cursor: not-allowed; font-weight: 400; background: var(--color-background, white); color: var(--color-text, black); }
          :focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          input, select { min-height: 44px; max-width: 100%; padding: 6px 8px; border: 1px solid var(--color-spacer, #777); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; }
          input[type="range"] { width: 100%; padding: 0; border: 0; accent-color: var(--color-brand, #9a621a); }
          input[type="checkbox"] { width: 22px; height: 22px; min-height: 0; accent-color: var(--color-brand, #9a621a); }
          .antwort, .startwert, .lohn input { width: 6.5em; }
          label { font-size: .95rem; }
          .haken { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; }
          .regler, .lohn { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 8px 18px; }
          .regler label, .lohn label { display: grid; gap: 2px; }
          .rolle { overflow: auto; max-height: 460px; }
          table { border-collapse: collapse; width: 100%; font-variant-numeric: tabular-nums; font-size: .95rem; }
          th, td { padding: 5px 7px; border: 1px solid var(--color-spacer, #a4a4a4); text-align: right; white-space: nowrap; }
          thead th { position: sticky; top: 0; background: var(--color-nav, #f5f5f5); text-align: center; }
          tbody th { text-align: left; font-weight: 600; }
          tr.hier th { background: color-mix(in srgb, var(--color-brand, #9a621a) 14%, var(--color-background, white)); }
          td.best { font-weight: 700; }
          td.neu { outline: 3px solid var(--stark); outline-offset: -3px; }
          .formel { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 4px 10px; margin: 6px 0; }
          .formel dt { font-weight: 600; } .formel dd { margin: 0; overflow-wrap: anywhere; }
          .regel { overflow-wrap: anywhere; }
          svg { display: block; width: 100%; height: auto; }
          svg text { fill: var(--color-text, black); font: 12px system-ui, sans-serif; }
          .achse { stroke: var(--color-spacer, #a4a4a4); }
          .linie { fill: none; stroke: var(--stark); stroke-width: 2.5; }
          .punkt { fill: var(--color-text, black); opacity: .45; }
          [hidden] { display: none !important; }
          @container (min-width: 780px) { .oben.zwei { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; } }
          @container (max-width: 460px) { .rahmen { padding: 8px; } .teil { padding: 8px; } th, td { padding: 4px; font-size: .82rem; } .formel { grid-template-columns: minmax(0, 1fr); } .formel dd { margin-bottom: 6px; } }
        </style>
        <div class="rahmen">
          <h3></h3>
          <p class="aufgabe"></p>
          <div class="oben">
            <div class="teil">
              <div class="werkzeug" hidden><label>Feldart zum Setzen <select class="pinsel"></select></label></div>
              <div class="gitter"></div>
              <ul class="legende"></ul>
              <p class="status" role="status"></p>
              <p class="klein bester"></p>
              <div class="steuern knoepfe" role="group" aria-label="Selbst steuern"></div>
              <div class="knoepfe">
                <button type="button" class="haupt schritt">Figur macht einen Schritt</button>
                <span class="episoden knoepfe" style="margin:0"></span>
                <button type="button" class="vergiss">Alles vergessen</button>
              </div>
            </div>
            <div class="teil tabelle">
              <h4>Q-Tabelle</h4>
              <div class="rolle" tabindex="0" role="region" aria-label="Q-Tabelle"><table></table></div>
              <p class="klein">Fett: größter Wert der Zeile. Auf Endfeldern wird nichts mehr entschieden, sie haben keine Zeile.</p>
            </div>
          </div>
          <div class="teil rechnung">
            <h4>So ändert sich ein Q-Wert</h4>
            <p class="regel">Q(z, a) ← Q(z, a) + α · (r + γ · max Q(z′, ·) − Q(z, a))</p>
            <label class="haken"><input type="checkbox" class="selbst"> Erst selbst rechnen</label>
            <p class="grund klein"></p>
            <dl class="formel"></dl>
            <form class="frage knoepfe" hidden>
              <label>Neuer Wert <input class="antwort" inputmode="text" autocomplete="off"></label>
              <button type="submit" class="haupt">Prüfen</button>
              <button type="button" class="loese">Rechnung zeigen</button>
            </form>
            <p class="meldung" role="status"></p>
          </div>
          <div class="teil verlauf">
            <h4>Summe der Belohnungen je Episode</h4>
            <div class="bild"></div>
            <p class="klein verlaufstext"></p>
          </div>
          <div class="teil einstellungen">
            <h4>Einstellungen</h4>
            <div class="regler"></div>
            <div class="lohn" hidden></div>
            <p><label>Startwert für den Zufall <input type="number" class="startwert" min="0" max="999999" step="1"></label></p>
            <p class="klein">Mit demselben Startwert und denselben Klicks entsteht nach <em>Alles vergessen</em> wieder genau dieselbe Tabelle.</p>
          </div>
        </div>`;
      const $ = (this.$ = (wahl) => this.shadowRoot.querySelector(wahl));
      const neu = (tag, eigenschaften) => Object.assign(document.createElement(tag), eigenschaften);
      $("h3").textContent = this.getAttribute("titel") ?? "Eine Figur lernt ihren Weg";
      $(".aufgabe").textContent = this.getAttribute("aufgabe") ?? "";
      $(".aufgabe").hidden = !this.hasAttribute("aufgabe");
      for (const teil of TEILE) $("." + teil).hidden = !this.teile.has(teil);
      $(".bester").hidden = !this.teile.has("tabelle");
      $(".oben").classList.toggle("zwei", this.teile.has("tabelle"));

      this.l.aktionen.forEach((nr, a) => {
        const k = neu("button", { type: "button", textContent: `${AKTIONEN[nr].pfeil} ${AKTIONEN[nr].name}` });
        k.addEventListener("click", () => this.schritt(a));
        $(".steuern").append(k);
      });
      $(".schritt").addEventListener("click", () => this.schritt());
      for (const n of [1, 10, 100, 1000]) {
        const k = neu("button", { type: "button", textContent: n === 1 ? "1 Episode" : `${n} Episoden` });
        k.addEventListener("click", () => this.laufe(n));
        $(".episoden").append(k);
      }
      const nurSteuern = !this.teile.has("tabelle") && !this.teile.has("episoden");
      if (nurSteuern) $(".vergiss").textContent = "Zurück zum Start";
      $(".vergiss").addEventListener("click", () => this.vergiss(nurSteuern ? `Die Figur steht wieder auf Feld ${this.l.start}.` : undefined));
      $(".frage").addEventListener("submit", (e) => {
        e.preventDefault();
        this.pruefeAntwort();
      });
      $(".loese").addEventListener("click", () => this.loese());
      $(".selbst").checked = this.rechnen;
      $(".selbst").addEventListener("change", (e) => {
        this.rechnen = e.target.checked;
        if (this.offen && !this.rechnen) this.wendeAn(this.offen);
        else this.speichere();
      });

      for (const [name, text] of Object.entries(REGLER)) {
        const aussen = neu("label", {});
        const beschriftung = neu("span", {});
        const r = neu("input", { type: "range", min: 0, max: 1, step: 0.05, value: this.l[name] });
        const zeig = () => (beschriftung.textContent = `${text} = ${zahl(this.l[name])}`);
        zeig();
        r.dataset.regler = name;
        r.addEventListener("input", () => {
          this.l[name] = Number(r.value);
          if (this.offen) {
            Object.assign(this.offen, this.rechneOffen());
            this.zeigeRechnung();
          }
          zeig();
          this.speichereBald();
        });
        aussen.append(beschriftung, r);
        $(".regler").append(aussen);
      }
      $(".startwert").value = this.l.startwert;
      $(".startwert").addEventListener("change", (e) => {
        const w = Math.round(Number(e.target.value));
        this.l.startwert = Number.isFinite(w) ? Math.min(999999, Math.max(0, w)) : 1;
        e.target.value = this.l.startwert;
        this.vergiss(`Startwert ${this.l.startwert}: Die Figur beginnt neu zu lernen.`);
      });

      if (this.bearbeitbar) {
        $(".werkzeug").hidden = false;
        for (const [zeichen, art] of Object.entries(ARTEN)) $(".pinsel").append(neu("option", { value: zeichen, textContent: `${art.name} ${art.zeichen === "S" ? "" : art.zeichen}`.trim() }));
        $(".pinsel").value = this.pinsel;
        $(".pinsel").addEventListener("change", (e) => (this.pinsel = e.target.value));
        $(".lohn").hidden = false;
        const namen = { schritt: "Belohnung freies Feld", ziel: "Belohnung Ziel", klein: "Belohnung kleines Ziel", falle: "Belohnung Falle", bonus: "Belohnung Bonus" };
        for (const [art, name] of Object.entries(namen)) {
          const aussen = neu("label", { textContent: name });
          const feld = neu("input", { type: "number", min: -100, max: 100, step: "any", value: this.l.lohn[art] });
          feld.dataset.lohn = art;
          feld.addEventListener("change", () => {
            const w = feld.value === "" ? NaN : Number(feld.value);
            if (Number.isFinite(w)) this.l.lohn = { ...this.l.lohn, [art]: Math.min(100, Math.max(-100, w)) };
            feld.value = this.l.lohn[art];
            this.vergiss("Die Belohnungen sind verändert. Die Figur beginnt neu zu lernen.");
          });
          aussen.append(feld);
          $(".lohn").append(aussen);
        }
      }
    }

    rechneOffen() {
      return { ...this.l.rechne(this.offen.a), lernrate: this.l.lernrate, abzinsung: this.l.abzinsung };
    }

    // --- Anzeige --------------------------------------------------------
    zeige() {
      const { l } = this;
      this.zeigeGitter();
      if (this.teile.has("tabelle")) this.zeigeTabelle();
      if (this.teile.has("rechnung")) this.zeigeRechnung();
      if (this.teile.has("verlauf")) this.zeigeVerlauf();
      const voll = l.summen.length >= MAX_EPISODEN;
      this.$(".status").textContent = voll
        ? `${this.text ?? ""} ${MAX_EPISODEN} Episoden sind genug. Klicke auf „Alles vergessen“, um neu zu beginnen.`
        : this.offen ? "Berechne zuerst den neuen Q-Wert. Dann geht die Figur weiter." : (this.text ?? (l.weg.length > 1 || l.summen.length ? `Dein letzter Stand: ${l.summen.length} ${l.summen.length === 1 ? "Episode" : "Episoden"} gespielt. Die Figur steht auf Feld ${l.zustand}.` : `Die Figur steht auf Feld ${l.zustand}.`));
      this.shadowRoot.querySelectorAll(".steuern button, .schritt, .episoden button").forEach((k) => (k.disabled = Boolean(this.offen) || voll));
    }

    zeigeGitter() {
      const { l } = this;
      const zeigeQ = this.teile.has("tabelle");
      const b = l.besterWeg();
      const gitter = this.$(".gitter");
      gitter.style.gridTemplateColumns = `repeat(${l.spalten}, minmax(0, 1fr))`;
      gitter.style.maxWidth = `${Math.min(560, l.spalten * 105)}px`;
      const teil = (klasse, text) => Object.assign(document.createElement("span"), { className: klasse, textContent: text });
      gitter.replaceChildren(
        ...l.felder.map((art, z) => {
          const feld = document.createElement(this.bearbeitbar ? "button" : "div");
          feld.className = "feld";
          feld.dataset.feld = z;
          const hier = z === l.zustand;
          if (art === "#") feld.classList.add("wand");
          else feld.append(teil("nr", z));
          if (ARTEN[art].zeichen) feld.append(teil("art", ARTEN[art].zeichen));
          if (l.weg.includes(z)) feld.classList.add("spur");
          if (zeigeQ && b.art === "ende" && b.weg.includes(z)) feld.classList.add("weg");
          let beste = "";
          if (zeigeQ && art !== "#" && !l.istEnde(z) && l.q[z].some((w) => w !== 0)) {
            const max = Math.max(...l.q[z]);
            const a = l.q[z].map((w, i) => (w === max ? i : -1)).filter((i) => i >= 0);
            feld.append(teil("pfeil", a.map((i) => AKTIONEN[l.aktionen[i]].pfeil).join("")), teil("max", zahl(max, 1)));
            beste = `, bester Wert ${zahl(max)} für ${a.map((i) => AKTIONEN[l.aktionen[i]].name).join(" und ")}`;
          }
          if (hier) {
            feld.classList.add("mitfigur");
            feld.append(teil("figur", "🤖"));
          }
          const text = `Feld ${z}: ${ARTEN[art].name}${hier ? ", hier steht die Figur" : ""}${beste}`;
          feld.setAttribute("aria-label", text);
          if (this.bearbeitbar) {
            feld.type = "button";
            feld.addEventListener("click", () => this.male(z));
          } else feld.setAttribute("role", "img");
          return feld;
        }),
      );
      const arten = [...new Set(["S", ".", ...l.felder])].filter((a) => l.felder.includes(a) || a === ".");
      this.$(".legende").replaceChildren(
        ...arten.map((a) => {
          const { name, zeichen, lohn, ende } = ARTEN[a];
          return Object.assign(document.createElement("li"), {
            textContent: a === "#" ? "▨ Hindernis: nicht betretbar" : `${zeichen ? zeichen + " " : ""}${name === "Start" ? "Start" : name}: ${zahl(l.lohn[lohn])}${ende ? " (Ende)" : ""}`,
          });
        }),
      );
      const kette = b.weg.join(" → ");
      this.$(".bester").textContent =
        b.art === "unbekannt" ? "Bester Weg laut Tabelle: noch nicht bekannt."
        : b.art === "kreis" ? `Die besten Aktionen führen nicht zu einem Ende: ${kette} …`
        : `Bester Weg laut Tabelle: ${kette}. Summe der Belohnungen: ${zahl(b.summe)}.`;
    }

    zeigeTabelle() {
      const { l } = this;
      const el = (tag, text, klasse = "") => Object.assign(document.createElement(tag), { textContent: text, className: klasse });
      const kopf = document.createElement("thead");
      const kz = document.createElement("tr");
      kz.append(el("th", "Zustand"), ...l.aktionen.map((nr) => el("th", `${AKTIONEN[nr].pfeil} ${AKTIONEN[nr].name}`)));
      kopf.append(kz);
      const rumpf = document.createElement("tbody");
      l.q.forEach((werte, z) => {
        if (l.felder[z] === "#" || l.istEnde(z)) return;
        const reihe = el("tr", "", z === l.zustand ? "hier" : "");
        const max = Math.max(...werte);
        const wach = werte.some((w) => w !== 0);
        const kopfzelle = el("th", `Feld ${z}`);
        kopfzelle.scope = "row";
        reihe.append(
          kopfzelle,
          ...werte.map((w, a) => el("td", zahl(w), [wach && w === max ? "best" : "", this.letzter?.z === z && this.letzter.a === a ? "neu" : ""].join(" ").trim())),
        );
        rumpf.append(reihe);
      });
      this.$("table").replaceChildren(kopf, rumpf);
    }

    zeigeRechnung() {
      const s = this.offen ?? this.letzter;
      const liste = this.$(".formel");
      this.$(".frage").hidden = !this.offen;
      this.$(".meldung").textContent = this.meldung ?? "";
      liste.replaceChildren();
      if (!s) {
        this.$(".grund").textContent = "Mache einen einzelnen Schritt. Dann steht hier die Rechnung.";
        return;
      }
      this.$(".grund").textContent = s.grund;
      const name = AKTIONEN[this.l.aktionen[s.a]].name;
      const zeilen = [
        ["Schritt", `Zustand z = ${s.z}, Aktion a = ${name}, neuer Zustand z′ = ${s.neu}`],
        ["Belohnung", `r = ${zahl(s.r)} (${ARTEN[this.l.felder[s.neu]].name})`],
        ["Alter Wert", `Q(${s.z}, ${name}) = ${zahl(s.alt, 4)}`],
        ["Danach möglich", s.ende ? `0, denn auf Feld ${s.neu} ist die Episode zu Ende` : `max Q(${s.neu}, ·) = ${zahl(s.max, 4)}, der größte Wert in der Zeile von Feld ${s.neu}`],
      ];
      if (!this.offen)
        zeilen.push(
          ["Zielwert", `r + γ · max Q(z′, ·) = ${zahl(s.r)} + ${zahl(s.abzinsung)} · ${klammer(s.max, 4)} = ${zahl(s.zielwert, 4)}`],
          ["Fehler", `Zielwert − alter Wert = ${zahl(s.zielwert, 4)} − ${klammer(s.alt, 4)} = ${zahl(s.zielwert - s.alt, 4)}`],
          ["Neuer Wert", `alter Wert + α · Fehler = ${zahl(s.alt, 4)} + ${zahl(s.lernrate)} · ${klammer(s.zielwert - s.alt, 4)} = ${zahl(s.wert, 4)}`],
        );
      else zeilen.push(["Einstellungen", `α = ${zahl(s.lernrate)}, γ = ${zahl(s.abzinsung)}. Runde auf zwei Nachkommastellen.`]);
      for (const [a, b] of zeilen) liste.append(Object.assign(document.createElement("dt"), { textContent: a }), Object.assign(document.createElement("dd"), { textContent: b }));
    }

    zeigeVerlauf() {
      const { summen } = this.l;
      const n = summen.length;
      const text = this.$(".verlaufstext");
      if (!n) {
        this.$(".bild").replaceChildren();
        text.textContent = "Hier erscheint die Kurve, sobald eine Episode zu Ende ist.";
        return;
      }
      const block = Math.max(1, Math.ceil(n / 200));
      const punkte = [];
      for (let i = 0; i < n; i += block) {
        const teil = summen.slice(i, i + block);
        punkte.push([i + 1 + (teil.length - 1) / 2, teil.reduce((a, b) => a + b, 0) / teil.length]);
      }
      const B = Math.max(240, Math.min(900, this.$(".bild").clientWidth || 640)), H = 210, L = 46, R = 12, O = 12, U = 44;
      const roh = punkte.map((p) => p[1]);
      const min = Math.min(0, ...roh);
      const max = Math.max(0, ...roh);
      const spanne = max - min || 1;
      const x = (i) => L + ((i - 1) / Math.max(1, n - 1)) * (B - L - R);
      const y = (w) => O + ((max - w) / spanne) * (H - O - U);
      const marken = [...new Set([min, 0, max])].filter((w) => w === 0 || Math.abs(y(w) - y(0)) > 14);
      const mittel = punkte.map((_, i) => {
        const f = roh.slice(Math.max(0, i - 9), i + 1);
        return f.reduce((a, b) => a + b, 0) / f.length;
      });
      this.$(".bild").innerHTML = `<svg viewBox="0 0 ${B} ${H}" role="img">
        ${marken.map((w) => `<line class="achse" x1="${L}" x2="${B - R}" y1="${y(w)}" y2="${y(w)}"/><text x="${L - 6}" y="${y(w) + 4}" text-anchor="end">${zahl(w, 1)}</text>`).join("")}
        ${punkte.map(([i, w]) => `<circle class="punkt" cx="${x(i).toFixed(1)}" cy="${y(w).toFixed(1)}" r="2.5"/>`).join("")}
        <polyline class="linie" points="${punkte.map(([i], k) => `${x(i).toFixed(1)},${y(mittel[k]).toFixed(1)}`).join(" ")}"/>
        <text x="${L}" y="${H - 26}">1</text><text x="${B - R}" y="${H - 26}" text-anchor="end">${n}</text><text x="${(L + B) / 2}" y="${H - 8}" text-anchor="middle">Episode</text></svg>`;
      const letzte = summen.slice(-20);
      const schnitt = zahl(letzte.reduce((a, b) => a + b, 0) / letzte.length);
      text.textContent = `${n} ${n === 1 ? "Episode" : "Episoden"}. ${letzte.length === 1 ? `Summe: ${schnitt}.` : `Mittel der letzten ${letzte.length}: ${schnitt}.`} ${block > 1 ? `Punkte: Mittel aus je ${block} Episoden.` : "Punkte: einzelne Episoden."} Linie: Mittel der letzten 10 Punkte.`;
      this.$("svg").setAttribute("aria-label", text.textContent);
    }
  }

  // Für Prüfskripte erreichbar, ohne den globalen Bereich zu belegen.
  KiQLernen.Lerner = Lerner;

  if (!customElements.get("ki-q-lernen")) customElements.define("ki-q-lernen", KiQLernen);
}
