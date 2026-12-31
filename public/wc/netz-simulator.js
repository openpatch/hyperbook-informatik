// Netz-Simulator: Clients und ein Server auf einer Seite. Die Lernenden senden
// Nachrichten nach einem Protokoll, sehen den Verlauf als Sequenzdiagramm und
// können Störungen einschalten. Gespeichert werden nur die Aktionen; beim Laden
// werden sie erneut durchgespielt. Deshalb darf kein Protokoll Zufall benutzen.
{
  const GESTEN = ["SCHERE", "STEIN", "PAPIER"];
  const SCHLAEGT = { SCHERE: "PAPIER", STEIN: "SCHERE", PAPIER: "STEIN" };
  const STOERUNGEN = {
    verspaetet: "Verspätung: Du stellst jede Nachricht selbst zu.",
    verloren: "Verlust: Nachrichten gehen verloren, Verbindungen reißen ab.",
    unerlaubt: "Unerlaubtes: Clients dürfen alles senden.",
  };
  const woerter = (text) => text.trim().split(/\s+/).filter(Boolean);
  const nichts = (notiz) => ({ antworten: [], notiz });

  // --- Protokolle ---------------------------------------------------------
  // Jedes Protokoll liefert: zustand(c) aus Sicht des Servers, sicht(alt, text)
  // für die Sicht des Clients, befehle(sicht, c), erlaubt(sicht, text) und die
  // Ereignisse verbunden, getrennt und empfange.

  // Schere, Stein, Papier. Fassung 1 kennt keine Fehlermeldungen, Fassung 2 schon.
  const spiel = (streng) => ({ namen }) => {
    const s = namen.map(() => ({ z: "NEU", name: null, wahl: null, gegner: null }));
    const zurueck = (c) => Object.assign(s[c], { z: "NEU", name: null, wahl: null, gegner: null });
    const fehler = (c, nr, text) =>
      streng ? { antworten: [{ an: c, text: `FEHLER ${nr} ${text}` }] } : nichts("keine Regel – ignoriert");
    const verlasse = (c) => {
      const g = s[c].gegner;
      if (g === null || s[g].gegner !== c) return [];
      Object.assign(s[g], { z: "WARTEND", wahl: null, gegner: null });
      return [{ an: g, text: "GEGNERWEG" }];
    };
    return {
      start: "NEU",
      zustand: (c) => s[c].z,
      daten: () => s.map((x, c) => (x.wahl ? `Wahl von ${x.name}: ${x.wahl}` : null)).filter(Boolean),
      sicht(alt, text) {
        const k = woerter(text)[0];
        return { WILLKOMMEN: "WARTEND", START: "AMZUG", ANGENOMMEN: "GEWAEHLT", ERGEBNIS: "AMZUG", GEGNERWEG: "WARTEND", TSCHUESS: "BEENDET" }[k] ?? alt;
      },
      befehle: (sicht, c) => [`ANMELDEN ${namen[c]}`, ...GESTEN.map((g) => `WAHL ${g}`), "ENDE"].map((text) => ({ text })),
      erlaubt(sicht, text) {
        const w = woerter(text);
        if (w[0] === "ANMELDEN") return sicht === "NEU" && w.length === 2;
        if (w[0] === "WAHL") return sicht === "AMZUG" && w.length === 2 && GESTEN.includes(w[1]);
        return w[0] === "ENDE" && w.length === 1 && (streng || sicht !== "NEU");
      },
      verbunden(c) {
        zurueck(c);
        return [];
      },
      getrennt(c) {
        const a = streng ? verlasse(c) : [];
        if (streng) zurueck(c);
        else if (s[c].gegner !== null || s[c].z === "WARTEND") return { antworten: [], notiz: "keine Regel für den Abbruch" };
        return { antworten: a };
      },
      empfange(c, text) {
        const w = woerter(text);
        const ich = s[c];
        if (w[0] === "ENDE" && w.length === 1) {
          if (ich.z === "NEU" && !streng) return nichts("keine Regel – ignoriert");
          const a = [{ an: c, text: "TSCHUESS", schliesst: true }, ...verlasse(c)];
          zurueck(c);
          ich.z = "BEENDET";
          return { antworten: a };
        }
        if (w[0] === "ANMELDEN") {
          if (ich.z !== "NEU") return fehler(c, 2, "NICHT_ERLAUBT");
          if (w.length !== 2) return fehler(c, 3, "UNGUELTIG");
          if (streng && s.some((x) => x.name === w[1])) return fehler(c, 4, "NAME_VERGEBEN");
          if (s.some((x) => x.gegner !== null)) return fehler(c, 5, "SPIEL_VOLL");
          const g = s.findIndex((x, i) => i !== c && x.z === "WARTEND");
          Object.assign(ich, { z: "WARTEND", name: w[1] });
          const a = [{ an: c, text: `WILLKOMMEN ${w[1]}` }];
          if (g >= 0) {
            Object.assign(ich, { z: "AMZUG", gegner: g });
            Object.assign(s[g], { z: "AMZUG", gegner: c });
            a.push({ an: c, text: `START ${s[g].name}` }, { an: g, text: `START ${ich.name}` });
          }
          return { antworten: a };
        }
        if (w[0] === "WAHL") {
          if (ich.z !== "AMZUG") return fehler(c, 2, "NICHT_ERLAUBT");
          if (w.length !== 2 || !GESTEN.includes(w[1])) return fehler(c, 3, "UNGUELTIG");
          Object.assign(ich, { z: "GEWAEHLT", wahl: w[1] });
          const a = [{ an: c, text: "ANGENOMMEN" }];
          const er = s[ich.gegner];
          if (er.wahl) {
            const urteil = (x, y) => (x === y ? "UNENTSCHIEDEN" : SCHLAEGT[x] === y ? "GEWONNEN" : "VERLOREN");
            a.push({ an: c, text: `ERGEBNIS ${urteil(ich.wahl, er.wahl)} ${er.wahl}` }, { an: ich.gegner, text: `ERGEBNIS ${urteil(er.wahl, ich.wahl)} ${ich.wahl}` });
            for (const x of [ich, er]) Object.assign(x, { z: "AMZUG", wahl: null });
          }
          return { antworten: a };
        }
        return fehler(c, 1, "UNBEKANNT");
      },
    };
  };

  const echo = ({ namen }) => ({
    start: "VERBUNDEN",
    frei: true,
    zustand: () => "VERBUNDEN",
    daten: () => [],
    sicht: (alt) => alt,
    befehle: () => [{ text: "Hallo" }, { text: "Ist da jemand?" }],
    erlaubt: () => true,
    verbunden: () => [],
    getrennt: () => nichts(),
    empfange: (c, text) => ({ antworten: [{ an: c, text }] }),
  });

  const raten = ({ namen, geheim }) => {
    const s = namen.map(() => ({ z: "NEU", n: 0 }));
    return {
      start: "NEU",
      frei: true,
      zustand: (c) => s[c].z,
      daten: () => s.map((x, c) => (x.z === "RATEN" ? `Versuche von ${namen[c]}: ${x.n}` : null)).filter(Boolean),
      sicht(alt, text) {
        return { BEREIT: "RATEN", TREFFER: "NEU", TSCHUESS: "BEENDET" }[woerter(text)[0]] ?? alt;
      },
      befehle: () => [{ text: "START" }, { text: "TIPP 50", feld: true }, { text: "ENDE" }],
      erlaubt(sicht, text) {
        if (text === "START") return sicht === "NEU";
        return text === "ENDE" || (sicht === "RATEN" && /^TIPP \d+$/.test(text));
      },
      verbunden(c) {
        s[c] = { z: "NEU", n: 0 };
        return [];
      },
      getrennt: () => nichts(),
      empfange(c, text) {
        const ich = s[c];
        if (text === "ENDE") {
          ich.z = "BEENDET";
          return { antworten: [{ an: c, text: "TSCHUESS", schliesst: true }] };
        }
        if (text === "START" && ich.z === "NEU") {
          s[c] = { z: "RATEN", n: 0 };
          return { antworten: [{ an: c, text: "BEREIT 1 100" }] };
        }
        const m = /^TIPP (\d+)$/.exec(text);
        if (!m || ich.z !== "RATEN") return { antworten: [{ an: c, text: "FEHLER" }] };
        ich.n++;
        const zahl = Number(m[1]);
        if (zahl === geheim) ich.z = "NEU";
        return { antworten: [{ an: c, text: zahl === geheim ? `TREFFER ${ich.n}` : zahl < geheim ? "ZU_KLEIN" : "ZU_GROSS" }] };
      },
    };
  };

  const chat = ({ namen }) => {
    const s = namen.map(() => ({ z: "NEU", name: null }));
    const andere = (c, text) => s.map((x, i) => ({ an: i, text })).filter((a) => a.an !== c && s[a.an].z === "IMCHAT");
    const geh = (c) => {
      const a = s[c].z === "IMCHAT" ? andere(c, `INFO ${s[c].name} geht`) : [];
      s[c] = { z: "NEU", name: null };
      return a;
    };
    return {
      start: "NEU",
      frei: true,
      zustand: (c) => s[c].z,
      daten: () => [`Im Chat: ${s.filter((x) => x.name).map((x) => x.name).join(", ") || "niemand"}`],
      sicht: (alt, text) => ({ WILLKOMMEN: "IMCHAT", TSCHUESS: "BEENDET" })[woerter(text)[0]] ?? alt,
      befehle: (sicht, c) => [{ text: `ANMELDEN ${namen[c]}` }, { text: "SAGE Hallo zusammen", feld: true }, { text: "ENDE" }],
      erlaubt(sicht, text) {
        const w = woerter(text);
        if (w[0] === "ANMELDEN") return sicht === "NEU" && w.length === 2;
        if (w[0] === "SAGE") return sicht === "IMCHAT" && w.length > 1;
        return text === "ENDE";
      },
      verbunden(c) {
        s[c] = { z: "NEU", name: null };
        return [];
      },
      getrennt: (c) => ({ antworten: geh(c) }),
      empfange(c, text) {
        const w = woerter(text);
        if (w[0] === "ENDE" && w.length === 1) {
          const a = geh(c);
          s[c].z = "BEENDET";
          return { antworten: [{ an: c, text: "TSCHUESS", schliesst: true }, ...a] };
        }
        if (w[0] === "ANMELDEN" && w.length === 2 && s[c].z === "NEU") {
          s[c] = { z: "IMCHAT", name: w[1] };
          return { antworten: [{ an: c, text: `WILLKOMMEN ${w[1]}` }, ...andere(c, `INFO ${w[1]} kommt`)] };
        }
        if (w[0] === "SAGE" && w.length > 1 && s[c].z === "IMCHAT") {
          const t = `NACHRICHT ${s[c].name} ${w.slice(1).join(" ")}`;
          return { antworten: [{ an: c, text: t }, ...andere(c, t)] };
        }
        return { antworten: [{ an: c, text: "FEHLER" }] };
      },
    };
  };

  // Regeln aus einem protokoll-pruefer. Muster: GROSS steht wörtlich da, klein
  // ist ein Platzhalter, "..." am Ende nimmt den Rest auf.
  const istPlatz = (w) => w !== w.toUpperCase() && w === w.toLowerCase();
  const passt = (muster, text) => {
    if (muster.startsWith("[") || text.startsWith("[")) return muster.toLowerCase() === text.toLowerCase() ? {} : null;
    const m = woerter(muster);
    const t = woerter(text);
    const werte = {};
    for (let i = 0; i < m.length; i++) {
      if (m[i].endsWith("...") && i === m.length - 1) {
        if (t.length <= i) return null;
        werte[m[i]] = t.slice(i).join(" ");
        return werte;
      }
      if (t[i] === undefined || (!istPlatz(m[i]) && m[i] !== t[i])) return null;
      if (istPlatz(m[i])) werte[m[i]] = t[i];
    }
    return m.length === t.length ? werte : null;
  };
  const eigen = ({ namen, regeln, start, ende }) => {
    const s = namen.map(() => ({ z: start }));
    const finde = (z, text) => {
      const ereignis = text.startsWith("[");
      const stufen = [
        (r) => r.z === z && r.n !== "*" && passt(r.n, text),
        (r) => r.z === "*" && r.n !== "*" && passt(r.n, text),
        (r) => !ereignis && r.z === z && r.n === "*",
        (r) => !ereignis && r.z === "*" && r.n === "*",
      ];
      for (const stufe of stufen) {
        const treffer = regeln.filter(stufe);
        if (treffer.length) return treffer;
      }
      return [];
    };
    const muster = [...new Set(regeln.map((r) => r.n).filter((n) => n !== "*"))];
    return {
      start,
      frei: true,
      eigen: true,
      ereignisse: muster.filter((n) => n.startsWith("[")),
      zustand: (c) => s[c].z,
      daten: () => [],
      sicht: (alt) => alt,
      befehle: () => muster.filter((n) => !n.startsWith("[")).map((text) => ({ text, feld: woerter(text).some((w) => istPlatz(w) || w.endsWith("...")) })),
      erlaubt: () => true,
      verbunden(c) {
        s[c].z = start;
        return [];
      },
      getrennt: () => nichts(),
      empfange(c, text) {
        const treffer = finde(s[c].z, text);
        if (!treffer.length) return nichts(`Lücke: keine Regel in ${s[c].z}`);
        if (treffer.length > 1) return nichts(`mehrdeutig: ${treffer.length} Regeln in ${s[c].z}`);
        const r = treffer[0];
        const werte = passt(r.n, text) ?? {};
        if (r.f && r.f !== "GLEICH") s[c].z = r.f;
        const schluss = ende.includes(s[c].z);
        const antworten = [];
        for (const teil of r.a.split("+").map((t) => t.trim()).filter((t) => t && t !== "-" && t !== "–")) {
          const m = /^(alle|andere):\s*(.*)$/i.exec(teil);
          const inhalt = woerter(m ? m[2] : teil).map((w) => werte[w] ?? (w === "ich" ? namen[c] : w)).join(" ");
          const wohin = !m ? [c] : namen.map((_, i) => i).filter((i) => m[1].toLowerCase() === "alle" || i !== c);
          for (const an of wohin) antworten.push({ an, text: inhalt });
        }
        const letzte = antworten.filter((a) => a.an === c).pop();
        if (schluss && letzte) letzte.schliesst = true;
        return { antworten };
      },
    };
  };

  const PROTOKOLLE = { spiel: spiel(false), "spiel-fehler": spiel(true), echo, raten, chat, eigen };

  // --- Hilfen für die Darstellung -----------------------------------------
  const el = (name, eigenschaften = {}, ...kinder) => {
    const e = document.createElement(name);
    for (const [k, v] of Object.entries(eigenschaften)) {
      if (k === "klick") e.addEventListener("click", v);
      else if (k === "disabled" || k === "checked") e[k] = v;
      else if (v !== undefined && v !== null) e.setAttribute(k, v);
    }
    e.append(...kinder.filter((k) => k !== null && k !== undefined));
    return e;
  };
  const svg = (name, eigenschaften = {}, text) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [k, v] of Object.entries(eigenschaften)) e.setAttribute(k, v);
    if (text !== undefined) e.textContent = text;
    return e;
  };

  class NetzSimulator extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.aktionen = [];
      this.regeln = [];
    }

    async connectedCallback() {
      if (this.bereit) return; // wurde nur im Dokument verschoben
      this.bereit = true;
      this.namen = (this.getAttribute("clients") ?? "Ada, Ben").split(",").map((n) => n.trim().replace(/\s+/g, "_")).filter(Boolean).slice(0, 4);
      if (!this.namen.length) this.namen = ["Ada"];
      const liste = (name, sonst) => (this.getAttribute(name) ?? sonst).split(/[\s,]+/).filter((x) => x in STOERUNGEN);
      this.angebot = liste("stoerungen", "verspaetet verloren unerlaubt");
      this.anfangs = liste("an", "").filter((x) => this.angebot.includes(x));
      this.schalter = new Set(this.anfangs);
      this.art = this.getAttribute("protokoll") in PROTOKOLLE ? this.getAttribute("protokoll") : "spiel";
      await this.lade();
      await this.ladeRegeln();
      this.baue();
      this.spieleNach();
      this.zeige();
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
        const stand = JSON.parse(zeile.payload);
        const arten = ["verbinde", "sende", "zustellen", "verlieren", "trenne", "ereignis"];
        if (Array.isArray(stand.aktionen) && stand.aktionen.every((a) => Array.isArray(a) && arten.includes(a[0]) && Number.isInteger(a[1]))) this.aktionen = stand.aktionen;
        if (Array.isArray(stand.schalter)) this.schalter = new Set(stand.schalter.filter((x) => this.angebot.includes(x)));
      } catch (fehler) {
        console.warn("netz-simulator: Stand nicht lesbar", fehler);
      }
    }

    // Holt die Regeln eines protokoll-pruefer auf derselben oder einer anderen Seite.
    async ladeRegeln() {
      if (this.art !== "eigen") return;
      const quelle = this.getAttribute("quelle");
      const dort = quelle && document.getElementById(quelle);
      let regeln = dort?.regeln;
      try {
        if (!regeln && quelle && this.tabelle) regeln = JSON.parse((await this.tabelle.get(quelle))?.payload ?? "{}").regeln;
      } catch (fehler) {
        console.warn("netz-simulator: Regeln nicht lesbar", fehler);
      }
      if (!Array.isArray(regeln)) regeln = [];
      const text = (x) => String(x ?? "").trim();
      this.regeln = regeln.map((r) => ({ z: text(r.z).toUpperCase(), n: text(r.n), a: text(r.a), f: text(r.f).toUpperCase() })).filter((r) => r.z && r.n);
    }

    async speichere() {
      if (!this.id || !this.tabelle) return;
      try {
        await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, aktionen: this.aktionen, schalter: [...this.schalter] }) });
      } catch (fehler) {
        console.warn("netz-simulator: Stand nicht gespeichert", fehler);
      }
    }

    // --- Ablauf ---------------------------------------------------------
    get haelt() {
      return this.schalter.has("verspaetet") || this.schalter.has("verloren");
    }

    tue(...aktion) {
      this.aktionen.push([...aktion, this.haelt ? 1 : 0]);
      this.fuehreAus(this.aktionen.at(-1));
      this.zeige();
      this.speichere();
    }

    spieleNach() {
      const start = (this.getAttribute("start") ?? "NEU").trim().toUpperCase();
      this.protokoll = PROTOKOLLE[this.art]({
        namen: this.namen,
        geheim: Number(this.getAttribute("geheim") ?? 37),
        regeln: this.regeln,
        start,
        ende: (this.getAttribute("ende") ?? "BEENDET").split(",").map((x) => x.trim().toUpperCase()),
      });
      this.verbunden = this.namen.map(() => false);
      this.sichten = this.namen.map(() => null);
      this.post = this.namen.map(() => []);
      this.verlauf = [];
      this.zeile = 0;
      for (const a of this.aktionen) this.fuehreAus(a);
    }

    fuehreAus(aktion) {
      const art = aktion[0];
      const x = aktion[1];
      const haelt = aktion.at(-1) === 1;
      if (art === "zustellen" || art === "verlieren") {
        const n = this.verlauf[x];
        if (!n || n.art !== "nachricht" || n.stand !== "unterwegs") return;
        if (art === "zustellen") return this.kommtAn(n, ++this.zeile, haelt);
        n.stand = "verloren";
        if (n.schliesst) this.beende(n.an, "getrennt");
        return;
      }
      if (x < 0 || x >= this.namen.length) return;
      if (art === "verbinde" && !this.verbunden[x]) {
        this.verbunden[x] = true;
        this.sichten[x] = this.protokoll.start;
        this.post[x] = [];
        this.verlauf.push({ art: "system", c: x, text: "verbindet sich", zeile: ++this.zeile });
        this.protokoll.verbunden(x);
      } else if (art === "trenne" && this.verbunden[x]) {
        this.beende(x, "Verbindung abgebrochen");
        this.antworte(this.protokoll.getrennt(x), haelt);
      } else if (art === "sende" && this.verbunden[x]) {
        this.schicke(x, "server", String(aktion[2]), haelt);
      } else if (art === "ereignis") {
        this.verlauf.push({ art: "notiz", text: `${aktion[2]} bei ${this.namen[x]}`, zeile: ++this.zeile });
        this.antworte(this.protokoll.empfange(x, String(aktion[2])), haelt);
      }
    }

    beende(c, text) {
      this.verbunden[c] = false;
      this.verlauf.push({ art: "system", c, text, zeile: ++this.zeile });
      for (const n of this.verlauf) if (n.stand === "unterwegs" && (n.von === c || n.an === c)) n.stand = "verloren";
    }

    wartetDavor(n) {
      return this.verlauf.some((m) => m !== n && m.stand === "unterwegs" && m.von === n.von && m.an === n.an && m.nr < n.nr);
    }

    schicke(von, an, text, haelt, schliesst = false) {
      const n = { art: "nachricht", nr: this.verlauf.length, von, an, text, ab: ++this.zeile, bis: null, stand: "unterwegs", schliesst };
      this.verlauf.push(n);
      if (an !== "server" && !this.verbunden[an]) n.stand = "verloren";
      // Auf einer Verbindung überholen sich Nachrichten nicht.
      else if (!haelt && !this.wartetDavor(n)) this.kommtAn(n, n.ab, haelt);
    }

    kommtAn(n, zeile, haelt) {
      n.stand = "angekommen";
      n.bis = zeile;
      if (n.an === "server") return this.antworte(this.protokoll.empfange(n.von, n.text), haelt);
      this.sichten[n.an] = this.protokoll.sicht(this.sichten[n.an], n.text);
      this.post[n.an].push(n.text);
      if (n.schliesst) this.beende(n.an, "Verbindung beendet");
    }

    antworte({ antworten, notiz }, haelt) {
      if (notiz) this.verlauf.push({ art: "notiz", text: notiz, zeile: ++this.zeile });
      // „alle“ und „andere“ meint bei eigenen Regeln nur verbundene Clients.
      for (const a of antworten) if (!this.protokoll.eigen || this.verbunden[a.an]) this.schicke("server", a.an, a.text, haelt, a.schliesst);
    }

    // --- Darstellung ----------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
          * { box-sizing: border-box; }
          .rahmen { padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
          .titel { font-weight: bold; }
          .titel, .aufgabe { overflow-wrap: anywhere; }
          .schalter { display: grid; gap: 4px; }
          .schalter label { display: flex; gap: 8px; align-items: center; min-height: 32px; cursor: pointer; }
          input[type="checkbox"] { width: 20px; height: 20px; flex: none; accent-color: var(--color-brand, #9a621a); }
          .rechner { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); }
          section { border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-background, white); padding: 10px; display: grid; gap: 8px; align-content: start; min-width: 0; }
          section.server { border: 2px solid var(--color-brand, #9a621a); }
          h4 { margin: 0; font-size: 1rem; }
          p { margin: 0; overflow-wrap: anywhere; }
          .klein { font-size: 0.875rem; }
          code, .post { font-family: monospace; overflow-wrap: anywhere; }
          .post { margin: 0; padding: 6px 8px; border: 1px dashed var(--color-spacer, #a4a4a4); border-radius: 6px; min-height: 4.6em; white-space: pre-wrap; font-size: 0.875rem; }
          .knoepfe { display: flex; flex-wrap: wrap; gap: 6px; }
          button { min-height: 44px; padding: 6px 10px; border: 2px solid var(--color-brand, #9a621a); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; font-size: 0.875rem; cursor: pointer; overflow-wrap: anywhere; }
          button.nachricht { font-family: monospace; }
          button.haupt { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
          button:disabled { border-color: var(--color-spacer, #a4a4a4); border-style: dashed; cursor: not-allowed; color: color-mix(in srgb, var(--color-text, black) 75%, var(--color-background, white)); }
          button:focus-visible, input:focus-visible, summary:focus-visible, .bild:focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          form { display: flex; gap: 6px; }
          form input { flex: 1; min-width: 0; min-height: 44px; padding: 6px 8px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: 0.95rem monospace; }
          ::placeholder { color: color-mix(in srgb, var(--color-text, black) 70%, var(--color-background, white)); opacity: 1; font-style: italic; }
          table { border-collapse: collapse; width: 100%; font-size: 0.875rem; }
          th, td { text-align: left; padding: 4px 6px 4px 0; border-bottom: 1px solid var(--color-spacer, #a4a4a4); overflow-wrap: anywhere; }
          .unterwegs { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
          .unterwegs li { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; padding: 6px 8px; background: var(--color-background, white); }
          .unterwegs span { flex: 1 1 200px; min-width: 0; overflow-wrap: anywhere; }
          .bild { overflow: auto; max-height: 440px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-background, white); }
          svg { display: block; margin: 0 auto; }
          .koepfe { position: sticky; top: 0; min-width: min-content; background: var(--color-background, white); }
          svg text { font: 12px monospace; fill: var(--color-text, black); paint-order: stroke; stroke: var(--color-background, white); stroke-width: 4px; }
          svg .kopf { font: bold 13px sans-serif; stroke: none; }
          svg .kasten { fill: var(--color-nav, #f5f5f5); stroke: var(--color-text, black); }
          svg .linie { stroke: var(--color-spacer, #a4a4a4); stroke-width: 2; }
          svg .pfeil { stroke: var(--color-text, black); stroke-width: 1.8; fill: none; }
          svg .spitze { fill: var(--color-text, black); }
          svg .offen { stroke-dasharray: 5 4; }
          svg .verloren { stroke: color-mix(in srgb, #b91c1c 55%, var(--color-text, black)); }
          svg .rot { fill: color-mix(in srgb, #b91c1c 55%, var(--color-text, black)); font-weight: bold; }
          svg .notiz, svg .system { font-style: italic; }
          summary { cursor: pointer; min-height: 32px; }
          ol { margin: 6px 0 0; padding-left: 2em; font-size: 0.875rem; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <div class="aufgabe"></div>
          <div class="schalter" role="group" aria-label="Störungen"></div>
          <div class="rechner"></div>
          <div class="post-unterwegs"></div>
          <p class="meldung klein" role="status"></p>
          <div class="bild" tabindex="0" role="group" aria-label="Sequenzdiagramm, Text steht darunter"></div>
          <details><summary>Verlauf als Text</summary><ol></ol></details>
          <div class="knoepfe fuss"></div>
        </div>`;
      this.teil = (sel) => this.shadowRoot.querySelector(sel);
      this.teil(".titel").textContent = this.getAttribute("titel") ?? "Netz-Simulator";
      const aufgabe = this.getAttribute("aufgabe");
      if (aufgabe) this.teil(".aufgabe").textContent = aufgabe;
      else this.teil(".aufgabe").remove();
      if (!this.angebot.length) this.teil(".schalter").remove();
      this.entwurf = this.namen.map(() => "");
    }

    zeige() {
      const fokus = this.shadowRoot.activeElement?.dataset?.k;
      this.zeigeSchalter();
      this.zeigeRechner();
      this.zeigeUnterwegs();
      this.zeigeDiagramm();
      this.zeigeText();
      this.teil(".fuss").replaceChildren(...[
        el("button", { type: "button", "data-k": "zurueck", disabled: !this.aktionen.length, klick: () => { this.aktionen.pop(); this.spieleNach(); this.melde("Der letzte Schritt ist zurückgenommen."); this.zeige(); this.speichere(); } }, "Schritt zurück"),
        el("button", { type: "button", "data-k": "neu", disabled: !this.aktionen.length, klick: () => { this.aktionen = []; this.spieleNach(); this.melde("Alles steht wieder am Anfang."); this.zeige(); this.speichere(); } }, "Neu beginnen"),
        this.art === "eigen" ? el("button", { type: "button", "data-k": "regeln", klick: async () => { await this.ladeRegeln(); this.aktionen = []; this.spieleNach(); this.melde(`${this.regeln.length} ${this.regeln.length === 1 ? "Regel" : "Regeln"} übernommen.`); this.zeige(); this.speichere(); } }, "Regeln neu laden") : null,
      ].filter(Boolean));
      if (fokus) this.setzeFokus(fokus);
    }

    // Nach dem Neuzeichnen soll die Tastatur dort weitermachen, wo sie war.
    setzeFokus(k) {
      const alle = [...this.shadowRoot.querySelectorAll("[data-k]")];
      const gruppe = k.split("|")[0];
      const ziel = alle.find((e) => e.dataset.k === k && !e.disabled) ?? alle.find((e) => e.dataset.k.split("|")[0] === gruppe && !e.disabled) ?? alle.find((e) => !e.disabled);
      ziel?.focus({ preventScroll: true });
    }

    melde(text) {
      this.teil(".meldung").textContent = text;
    }

    zeigeSchalter() {
      this.teil(".schalter")?.replaceChildren(
        ...this.angebot.map((s) =>
          el("label", {}, (() => {
            const box = el("input", { type: "checkbox", checked: this.schalter.has(s), "data-k": `schalter|${s}` });
            box.addEventListener("change", () => {
              box.checked ? this.schalter.add(s) : this.schalter.delete(s);
              this.zeige();
              this.speichere();
            });
            return box;
          })(), el("span", {}, STOERUNGEN[s]))),
      );
    }

    sende(c, text) {
      const t = woerter(text).join(" ");
      if (!t) return this.melde("Schreibe zuerst eine Nachricht.");
      if (!this.schalter.has("unerlaubt") && !this.protokoll.erlaubt(this.sichten[c], t)) {
        return this.melde(`${this.namen[c]} darf „${t}“ jetzt nicht senden. ${this.angebot.includes("unerlaubt") ? "Schalte „Unerlaubtes“ ein, wenn du es trotzdem versuchen willst." : ""}`);
      }
      this.entwurf[c] = "";
      const vorher = this.verlauf.length;
      this.melde("");
      this.tue("sende", c, t);
      this.melde(this.verlauf.slice(vorher).map((e) => this.satz(e)).join(" "));
    }

    zeigeRechner() {
      const alles = this.schalter.has("unerlaubt");
      const clients = this.namen.map((name, c) => {
        const da = this.verbunden[c];
        const befehle = this.protokoll.befehle(this.sichten[c], c);
        const k = `c${c}`;
        const feld = el("input", { type: "text", "data-k": `${k}|feld`, "aria-label": `Nachricht von ${name}`, placeholder: "eigene Nachricht", autocomplete: "off", spellcheck: "false", maxlength: "80", disabled: !da });
        feld.value = this.entwurf[c];
        feld.addEventListener("input", () => (this.entwurf[c] = feld.value));
        const formular = el("form", {}, feld, el("button", { type: "submit", "data-k": `${k}|senden`, disabled: !da }, "Senden"));
        formular.addEventListener("submit", (e) => { e.preventDefault(); this.sende(c, feld.value); });
        return el("section", { "aria-label": `Client ${name}` },
          el("h4", {}, `Client ${name}`),
          el("p", { class: "klein" }, !da ? "nicht verbunden" : this.protokoll.eigen ? "verbunden" : `verbunden · hält sich für: ${this.sichten[c]}`),
          el("pre", { class: "post", "aria-label": `Zuletzt empfangen von ${name}` }, this.post[c].slice(-3).join("\n") || "(noch nichts empfangen)"),
          el("div", { class: "knoepfe" },
            da ? null : el("button", { type: "button", class: "haupt", "data-k": `${k}|verbinden`, klick: () => { this.tue("verbinde", c); this.melde(`${name} ist mit dem Server verbunden.`); } }, "Verbinden"),
            ...(da ? befehle.map((b) => el("button", { type: "button", class: "nachricht", "data-k": `${k}|${b.text}`, disabled: !b.feld && !alles && !this.protokoll.erlaubt(this.sichten[c], b.text), klick: () => {
              if (!b.feld) return this.sende(c, b.text);
              this.entwurf[c] = b.text;
              feld.value = b.text;
              feld.focus();
            } }, b.feld ? `${b.text} …` : b.text)) : []),
            da && this.schalter.has("verloren") ? el("button", { type: "button", "data-k": `${k}|trennen`, klick: () => { this.tue("trenne", c); this.melde(`Die Verbindung von ${name} ist abgerissen.`); } }, "Verbindung abreißen lassen") : null,
          ),
          da && (alles || this.protokoll.frei) ? formular : null,
        );
      });
      const daten = this.protokoll.daten();
      const zeilen = this.namen.map((n, c) => el("tr", {}, el("td", {}, n), el("td", {}, this.verbunden[c] ? this.protokoll.zustand(c) : this.protokoll.zustand(c) === this.protokoll.start || this.protokoll.zustand(c) === "BEENDET" ? "–" : `${this.protokoll.zustand(c)} (Verbindung weg)`)));
      const server = el("section", { class: "server", "aria-label": "Server" },
        el("h4", {}, "Server"),
        el("p", { class: "klein" }, "So sieht der Server die Lage:"),
        el("table", {}, el("thead", {}, el("tr", {}, el("th", { scope: "col" }, "Client"), el("th", { scope: "col" }, "Zustand"))), el("tbody", {}, ...zeilen)),
        ...daten.map((d) => el("p", { class: "klein" }, d)),
        this.art === "eigen" && !this.regeln.length ? el("p", { class: "klein" }, "Noch keine Regeln gefunden. Trage sie in die Tabelle ein und lade sie dann neu.") : null,
        ...(this.protokoll.ereignisse ?? []).map((e) => el("div", { class: "knoepfe" }, ...this.namen.map((n, c) => el("button", { type: "button", "data-k": `server|${e}${c}`, disabled: !this.verbunden[c], klick: () => this.tue("ereignis", c, e) }, `${e} bei ${n}`)))),
      );
      const links = Math.ceil(this.namen.length / 2);
      this.teil(".rechner").replaceChildren(...clients.slice(0, links), server, ...clients.slice(links));
    }

    zeigeUnterwegs() {
      const offen = this.verlauf.filter((n) => n.stand === "unterwegs");
      const ort = this.teil(".post-unterwegs");
      if (!offen.length) {
        ort.replaceChildren(...(this.haelt ? [el("p", { class: "klein" }, "Im Netz ist gerade keine Nachricht unterwegs.")] : []));
        return;
      }
      ort.replaceChildren(
        el("p", {}, "Unterwegs im Netz: Entscheide, was als Nächstes passiert."),
        el("ul", { class: "unterwegs" }, ...offen.map((n) => {
          const zu = this.wartetDavor(n);
          return el("li", {},
            el("span", {}, `${this.wer(n.von)} → ${this.wer(n.an)}: `, el("code", {}, n.text), zu ? " (wartet auf die frühere Nachricht)" : ""),
            el("button", { type: "button", "data-k": `netz|z${n.nr}`, disabled: zu, "aria-label": `Zustellen: ${n.text} an ${this.wer(n.an)}`, klick: () => { this.tue("zustellen", n.nr); this.melde(`„${n.text}“ ist angekommen.`); } }, "zustellen"),
            this.schalter.has("verloren") ? el("button", { type: "button", "data-k": `netz|v${n.nr}`, disabled: zu, "aria-label": `Verlieren: ${n.text} an ${this.wer(n.an)}`, klick: () => { this.tue("verlieren", n.nr); this.melde(`„${n.text}“ ist verloren gegangen.`); } }, "verlieren") : null);
        })),
      );
    }

    wer(x) {
      return x === "server" ? "Server" : this.namen[x];
    }

    satz(e) {
      if (e.art === "system") return `${this.namen[e.c]}: ${e.text}.`;
      if (e.art === "notiz") return `Server: ${e.text}.`;
      return `${this.wer(e.von)} an ${this.wer(e.an)}: ${e.text}${e.stand === "angekommen" ? (e.bis > e.ab ? " (später angekommen)" : "") : ` (${e.stand})`}.`;
    }

    zeigeText() {
      this.teil("ol").replaceChildren(...this.verlauf.map((e) => el("li", {}, this.satz(e))));
    }

    zeigeDiagramm() {
      const kasten = this.teil(".bild");
      const links = Math.ceil(this.namen.length / 2);
      const spuren = [...this.namen.keys()].slice(0, links).concat("server", [...this.namen.keys()].slice(links));
      const breit = Math.max(...this.verlauf.filter((e) => e.art === "nachricht").map((e) => e.text.length), 18) * 7.3 + 36;
      const abstand = Math.min(Math.max(breit, 170), 330);
      const rand = 64;
      const hoehe = 36;
      const y = (zeile) => 16 + zeile * hoehe;
      const w = 2 * rand + abstand * (spuren.length - 1);
      const h = y(this.zeile) + 28;
      const x = (wer) => rand + spuren.indexOf(wer) * abstand;
      const bild = svg("svg", { width: w, height: h, viewBox: `0 0 ${w} ${h}`, "aria-hidden": "true" });
      const kopf = svg("svg", { width: w, height: 44, viewBox: `0 0 ${w} 44`, "aria-hidden": "true" });
      for (const s of spuren) {
        bild.append(svg("line", { class: "linie", x1: x(s), y1: 0, x2: x(s), y2: h - 6 }));
        kopf.append(
          svg("line", { class: "linie", x1: x(s), y1: 38, x2: x(s), y2: 44 }),
          svg("rect", { class: "kasten", x: x(s) - 56, y: 8, width: 112, height: 30, rx: s === "server" ? 0 : 8, "stroke-width": s === "server" ? 2.5 : 1 }),
          svg("text", { class: "kopf", x: x(s), y: 28, "text-anchor": "middle" }, this.wer(s).slice(0, 13)),
        );
      }
      const kurz = (t) => (t.length > 42 ? `${t.slice(0, 41)}…` : t);
      for (const e of this.verlauf) {
        if (e.art !== "nachricht") {
          const ort = e.art === "system" ? e.c : "server";
          const amRand = spuren.indexOf(ort) === 0 ? "start" : spuren.indexOf(ort) === spuren.length - 1 ? "end" : "middle";
          const versatz = { start: -56, end: 56, middle: 0 }[amRand];
          bild.append(svg("text", { class: e.art, x: x(ort) + versatz, y: y(e.zeile), "text-anchor": amRand }, kurz(e.text)));
          continue;
        }
        const x1 = x(e.von);
        const x2 = x(e.an);
        const richtung = Math.sign(x2 - x1);
        const y1 = y(e.ab) - 4;
        const da = e.stand === "angekommen";
        const y2 = da ? y(e.bis) + (e.bis === e.ab ? 6 : 0) : y1 + 6;
        const ende = da ? x2 : x1 + (x2 - x1) * 0.6;
        bild.append(svg("line", { class: `pfeil ${e.stand === "unterwegs" ? "offen" : ""} ${e.stand === "verloren" ? "verloren" : ""}`, x1, y1, x2: ende, y2 }));
        if (da) {
          const winkel = Math.atan2(y2 - y1, x2 - x1);
          const p = (d, a) => `${x2 - d * Math.cos(winkel + a)},${y2 - d * Math.sin(winkel + a)}`;
          bild.append(svg("polygon", { class: "spitze", points: `${x2},${y2} ${p(11, 0.4)} ${p(11, -0.4)}` }));
        } else {
          bild.append(svg("text", { class: e.stand === "verloren" ? "rot" : "", x: ende + richtung * 6, y: y2 + 4, "text-anchor": richtung > 0 ? "start" : "end" }, e.stand === "verloren" ? "✗ verloren" : "… unterwegs"));
        }
        bild.append(svg("text", { x: x1 + richtung * 10, y: y1 - 6, "text-anchor": richtung > 0 ? "start" : "end" }, kurz(e.text)));
      }
      // Die Köpfe bleiben beim Scrollen stehen, damit klar ist, wem welche Linie gehört.
      kasten.replaceChildren(el("div", { class: "koepfe" }, kopf), bild);
      kasten.scrollTop = kasten.scrollHeight;
    }
  }

  if (!customElements.get("netz-simulator")) customElements.define("netz-simulator", NetzSimulator);
}
