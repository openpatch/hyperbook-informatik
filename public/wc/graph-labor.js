// Graph-Labor: einen Graphen zeichnen, als Matrix und Liste lesen und mit
// Breitensuche, Tiefensuche oder Dijkstra schrittweise durchlaufen.
// Reihenfolge: Nachbarn werden immer alphabetisch besucht. Haben bei Dijkstra
// mehrere offene Knoten dieselbe Entfernung, kommt der alphabetisch erste dran.
{
  const FUNKTIONEN = ["bearbeiten", "art", "matrix", "liste", "breitensuche", "tiefensuche", "dijkstra", "vorhersage"];
  const VERFAHREN = { breitensuche: "Breitensuche", tiefensuche: "Tiefensuche", dijkstra: "Dijkstra" };
  const SPEICHER = { breitensuche: "Schlange", tiefensuche: "Stapel", dijkstra: "Entfernungstabelle" };
  const TIPP = {
    breitensuche: "Wer steht vorne in der Schlange?",
    tiefensuche: "Welcher Knoten liegt oben auf dem Stapel, und welcher Nachbar davon ist alphabetisch der erste unmarkierte? Gibt es keinen, geht es einen Knoten zurück.",
    dijkstra: "Welcher offene Knoten hat die kleinste Entfernung? Bei Gleichstand zählt das Alphabet.",
  };
  const WERKZEUGE = {
    knoten: ["Knoten", "Tippe auf eine freie Stelle, um einen Knoten zu setzen. Ziehe Knoten mit Maus oder Finger, oder verschiebe den ausgewählten Knoten mit den Pfeiltasten."],
    kante: ["Kante", "Wähle nacheinander zwei Knoten. Tippst du auf eine Kante, bekommt sie das eingestellte Gewicht."],
    loeschen: ["Löschen", "Tippe auf einen Knoten oder eine Kante. Mit einem Knoten verschwinden auch seine Kanten."],
  };
  const MAX = 14;
  const NAME = /^[\p{L}\d]{1,8}$/u;
  const nachName = (a, b) => a.localeCompare(b, "de", { numeric: true });
  const zahl = (w) => (w === Infinity ? "∞" : String(Math.round(w * 1000) / 1000).replace(".", ","));
  const leseGewicht = (text) => {
    const t = String(text).trim().replace(",", ".");
    const w = /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
    return w >= 0 && w <= 9999 ? w : null;
  };
  const plural = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;

  // el("button", { type: "button" }, "Text", kind) – Text landet nie in innerHTML.
  const el = (name, attribute = {}, ...kinder) => {
    const e = document.createElement(name);
    for (const [k, v] of Object.entries(attribute)) {
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, "");
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    e.append(...kinder);
    return e;
  };
  const svg = (name, attribute = {}, ...kinder) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [k, v] of Object.entries(attribute)) if (v != null) e.setAttribute(k, v);
    e.append(...kinder);
    return e;
  };

  // --- Graph ----------------------------------------------------------------
  const nachbarn = (g, n) => {
    const l = [];
    for (const k of g.kanten) {
      if (k.a === n) l.push({ n: k.b, w: g.gewichtet ? k.w : 1 });
      else if (!g.gerichtet && k.b === n) l.push({ n: k.a, w: g.gewichtet ? k.w : 1 });
    }
    return l.sort((x, y) => nachName(x.n, y.n));
  };
  const finde = (g, a, b) => g.kanten.find((k) => (k.a === a && k.b === b) || (!g.gerichtet && k.a === b && k.b === a));
  const namen = (g) => g.knoten.map((k) => k.n).sort(nachName);

  const leseKnoten = (text) =>
    (text ?? "").split(";").map((t) => t.trim().split(/\s+/)).filter((t) => t[0]).map(([n, x, y], i) => ({
      n,
      x: Number.isFinite(parseFloat(x)) ? parseFloat(x) : 10 + ((i * 37) % 80),
      y: Number.isFinite(parseFloat(y)) ? parseFloat(y) : 10 + ((i * 53) % 80),
    }));
  const leseKanten = (text) =>
    (text ?? "").split(";").map((t) => /^\s*([^\s-]+)\s*-\s*([^\s-]+)(?:\s+(\S+))?\s*$/.exec(t)).filter(Boolean)
      .map(([, a, b, w]) => ({ a, b, w: leseGewicht(w ?? "1") ?? 1 }));

  const gueltig = (g) => {
    if (!g || !Array.isArray(g.knoten) || !Array.isArray(g.kanten) || g.knoten.length > MAX) return false;
    const n = new Set(g.knoten.map((k) => k.n));
    return (
      n.size === g.knoten.length &&
      g.knoten.every((k) => NAME.test(k.n) && Number.isFinite(k.x) && Number.isFinite(k.y)) &&
      g.kanten.every((k) => n.has(k.a) && n.has(k.b) && k.a !== k.b && Number.isFinite(k.w) && k.w >= 0)
    );
  };

  // --- Verfahren: liefern alle Zwischenstände als Liste ---------------------
  // zustand: gemerkt | aktiv | fertig (fehlt = unberührt), neu: der Knoten, der
  // in diesem Schritt an der Reihe ist (danach fragt die Vorhersage).
  const rest = (g, z) => namen(g).filter((n) => !z[n]);
  const schluss = (g, z) => {
    const r = rest(g, z);
    return r.length ? ` Nicht erreicht: ${r.join(", ")}.` : " Alle Knoten wurden erreicht.";
  };

  const breitensuche = (g, start) => {
    const z = { [start]: "gemerkt" };
    const vor = {};
    const schlange = [start];
    const folge = [];
    const bilder = [{ text: `Start: ${start} wird markiert und eingereiht.`, z: { ...z }, speicher: [...schlange], folge: [], vor: {}, neu: null }];
    while (schlange.length) {
      const v = schlange.shift();
      for (const n in z) if (z[n] === "aktiv") z[n] = "fertig";
      z[v] = "aktiv";
      folge.push(v);
      const neue = nachbarn(g, v).map((x) => x.n).filter((n) => !z[n]);
      for (const n of neue) {
        z[n] = "gemerkt";
        vor[n] = v;
        schlange.push(n);
      }
      let text = `${v} wird vorne entnommen. ` + (neue.length ? `Markiert und eingereiht: ${neue.join(", ")}.` : "Es gibt keinen unmarkierten Nachbarn.");
      if (!schlange.length) text += ` Die Schlange ist leer, die Suche ist fertig.${schluss(g, z)}`;
      bilder.push({ text, z: { ...z }, speicher: [...schlange], folge: [...folge], vor: { ...vor }, neu: v });
    }
    return bilder;
  };

  const tiefensuche = (g, start) => {
    const z = { [start]: "aktiv" };
    const vor = {};
    const stapel = [start];
    const folge = [start];
    const bilder = [{ text: `Start: ${start} wird markiert und auf den Stapel gelegt.`, z: { ...z }, speicher: [...stapel], folge: [...folge], vor: {}, neu: null }];
    while (stapel.length) {
      const v = stapel.at(-1);
      const n = nachbarn(g, v).map((x) => x.n).find((x) => !z[x]);
      let text;
      if (n) {
        z[v] = "gemerkt";
        z[n] = "aktiv";
        vor[n] = v;
        stapel.push(n);
        folge.push(n);
        text = `Von ${v} geht es zum ersten unmarkierten Nachbarn ${n}. ${n} wird markiert und auf den Stapel gelegt.`;
      } else {
        stapel.pop();
        z[v] = "fertig";
        if (stapel.length) z[stapel.at(-1)] = "aktiv";
        text = `${v} hat keinen unmarkierten Nachbarn mehr und wird vom Stapel genommen. ` +
          (stapel.length ? `Zurück zu ${stapel.at(-1)}.` : `Der Stapel ist leer, die Suche ist fertig.${schluss(g, z)}`);
      }
      bilder.push({ text, z: { ...z }, speicher: [...stapel], folge: [...folge], vor: { ...vor }, neu: n ?? null });
    }
    return bilder;
  };

  const dijkstra = (g, start) => {
    const z = { [start]: "gemerkt" };
    const vor = {};
    const dist = Object.fromEntries(namen(g).map((n) => [n, n === start ? 0 : Infinity]));
    const folge = [];
    const bilder = [{ text: `Start: ${start} bekommt die Entfernung 0, alle anderen Knoten ∞.`, z: { ...z }, dist: { ...dist }, folge: [], vor: {}, neu: null, anders: [start] }];
    for (;;) {
      const offen = namen(g).filter((n) => !folge.includes(n) && dist[n] < Infinity);
      if (!offen.length) break;
      const v = offen.reduce((b, n) => (dist[n] < dist[b] ? n : b));
      for (const n in z) if (z[n] === "aktiv") z[n] = "fertig";
      z[v] = "aktiv";
      folge.push(v);
      const saetze = [];
      const anders = [];
      for (const { n, w } of nachbarn(g, v)) {
        if (folge.includes(n)) continue;
        const neu = Math.round((dist[v] + w) * 1e6) / 1e6;
        if (neu < dist[n]) {
          saetze.push(`${n}: ${zahl(dist[n])} wird zu ${zahl(neu)}`);
          dist[n] = neu;
          vor[n] = v;
          z[n] = "gemerkt";
          anders.push(n);
        } else saetze.push(`${n}: ${zahl(dist[n])} bleibt, denn über ${v} wären es ${zahl(neu)}`);
      }
      let text = `${v} hat unter den offenen Knoten die kleinste Entfernung (${zahl(dist[v])}) und ist fertig. ` + (saetze.length ? `${saetze.join("; ")}.` : "Kein offener Nachbar ist zu prüfen.");
      if (!namen(g).some((n) => !folge.includes(n) && dist[n] < Infinity)) text += ` Es gibt keinen erreichbaren offenen Knoten mehr.${schluss(g, z)}`;
      bilder.push({ text, z: { ...z }, dist: { ...dist }, folge: [...folge], vor: { ...vor }, neu: v, anders });
    }
    return bilder;
  };
  const RECHNE = { breitensuche, tiefensuche, dijkstra };

  const STIL = `
    :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); line-height: 1.45;
      --stark: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black));
      --gut: color-mix(in srgb, #047857 55%, var(--color-text, black));
      --schlecht: color-mix(in srgb, #b91c1c 55%, var(--color-text, black)); }
    * { box-sizing: border-box; }
    [hidden] { display: none !important; }
    .rahmen { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
    .aufgabe { font-weight: bold; overflow-wrap: anywhere; }
    .zeile { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .klein { font-size: .9rem; margin: 0; }
    button, select, input[type="text"] { min-height: 44px; border: 2px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; padding: 4px 12px; max-width: 100%; }
    button { cursor: pointer; border-color: var(--stark); }
    button[aria-pressed="true"], button.haupt { background: var(--stark); color: var(--color-background, white); font-weight: bold; }
    button:disabled { cursor: default; border-style: dashed; border-color: var(--color-spacer, #a4a4a4); background: transparent; color: var(--color-text, black); font-weight: normal; }
    input[type="text"] { width: 6.5em; }
    input[type="checkbox"] { width: 22px; height: 22px; accent-color: var(--stark); }
    label { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }
    :is(button, select, input, summary, g[tabindex]):focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
    svg { display: block; width: 100%; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); font-family: inherit; user-select: none; -webkit-user-select: none; }
    svg text { fill: var(--color-text, black); text-anchor: middle; dominant-baseline: central; pointer-events: none; }
    g.knoten { cursor: pointer; touch-action: none; }
    g.knoten rect.form { fill: var(--color-background, white); stroke: var(--color-text, black); stroke-width: 2; }
    g.knoten text.name { font-weight: bold; font-size: 16px; }
    g.gemerkt rect.form { fill: color-mix(in srgb, #f59e0b 25%, var(--color-background, white)); stroke-dasharray: 5 3; stroke-width: 3; }
    g.fertig rect.form { fill: color-mix(in srgb, #10b981 25%, var(--color-background, white)); stroke-width: 3; }
    g.aktiv rect.form { fill: var(--stark); stroke-width: 3; }
    g.aktiv text.name { fill: var(--color-background, white); }
    g.wahl rect.form { stroke: var(--stark); stroke-width: 5; stroke-dasharray: none; }
    .nr circle { fill: var(--color-text, black); }
    .nr text { fill: var(--color-background, white); font-size: 12px; font-weight: bold; }
    text.dist { font-size: 13px; }
    g.aktiv text.dist { fill: var(--color-background, white); }
    .kante path.linie { fill: none; stroke: color-mix(in srgb, var(--color-text, black) 60%, var(--color-background, white)); stroke-width: 2; }
    .kante path.spitze { fill: color-mix(in srgb, var(--color-text, black) 60%, var(--color-background, white)); }
    .kante path.treffer { fill: none; stroke: transparent; stroke-width: 26; }
    .kante.baum path.linie { stroke: var(--stark); stroke-width: 5; }
    .kante.weg path.linie { stroke: var(--gut); stroke-width: 8; }
    .kante.baum path.spitze { fill: var(--stark); } .kante.weg path.spitze { fill: var(--gut); }
    .kante rect { fill: var(--color-background, white); }
    .kante text { font-size: 14px; }
    .waehlbar { cursor: pointer; }
    .kasten { padding: 10px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); min-width: 0; }
    .kasten h4 { margin: 0 0 6px; font-size: 1rem; }
    .zellen { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
    .zelle { min-width: 36px; padding: 4px 8px; border: 2px solid var(--color-text, black); text-align: center; font-weight: bold; }
    .rolle { overflow-x: auto; }
    table { border-collapse: collapse; }
    th, td { border: 1px solid var(--color-spacer, #a4a4a4); padding: 4px 9px; text-align: center; background: var(--color-background, white); color: var(--color-text, black); }
    tr.an > *, td.an, th.an { background: color-mix(in srgb, #f59e0b 25%, var(--color-background, white)); }
    td.neu { font-weight: bold; text-decoration: underline; }
    .paar { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
    summary { min-height: 44px; display: list-item; padding: 9px 0; font-weight: bold; cursor: pointer; }
    ul { list-style: none; margin: 0; padding: 0; } li { padding: 3px 4px; overflow-wrap: anywhere; } li.an { background: color-mix(in srgb, #f59e0b 25%, var(--color-background, white)); }
    .gut { color: var(--gut); font-weight: bold; } .schlecht { color: var(--schlecht); font-weight: bold; }
    .legende span { display: inline-block; padding: 1px 8px; margin: 2px 4px 2px 0; border: 2px solid var(--color-text, black); border-radius: 12px; color: var(--color-text, black); background: var(--color-background, white); }
    .legende .g { border-style: dashed; background: color-mix(in srgb, #f59e0b 25%, var(--color-background, white)); }
    .legende .a { background: var(--stark); color: var(--color-background, white); }
    .legende .f { background: color-mix(in srgb, #10b981 25%, var(--color-background, white)); }
    @container (max-width: 420px) { th, td { padding: 4px 6px; } }
    @container (min-width: 700px) { .paar { grid-template-columns: repeat(2, minmax(0, 1fr)); } }`;

  class GraphLabor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.werkzeug = "knoten";
      this.wahl = null; // ausgewählter Knoten
      this.verlauf = []; // für "Rückgängig"
      this.meldung = ["", ""];
      this.antwort = ["", ""];
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      const f = this.getAttribute("funktionen");
      this.fkt = new Set(f === null ? FUNKTIONEN : f.split(",").map((x) => x.trim().toLowerCase()).filter((x) => FUNKTIONEN.includes(x)));
      this.g = this.startgraph();
      this.lauf = this.neuerLauf(this.getAttribute("start"));
      await this.lade();
      this.baue();
      this.zeige();
      new ResizeObserver(() => {
        const b = this.flaeche.clientWidth;
        if (b && b !== this.breite) this.zeichne();
      }).observe(this.flaeche);
    }

    startgraph() {
      const g = {
        knoten: leseKnoten(this.getAttribute("knoten")),
        kanten: [],
        gerichtet: this.hasAttribute("gerichtet"),
        gewichtet: this.hasAttribute("gewichtet"),
      };
      for (const k of leseKanten(this.getAttribute("kanten"))) if (!finde(g, k.a, k.b)) g.kanten.push(k);
      if (gueltig(g)) return g;
      console.warn("graph-labor: Startgraph ungültig", this.id);
      return { ...g, knoten: [], kanten: [] };
    }

    verfahren() {
      return Object.keys(VERFAHREN).filter((v) => this.fkt.has(v));
    }

    neuerLauf(start, algo) {
      const da = namen(this.g);
      const moeglich = this.verfahren().filter((v) => v !== "dijkstra" || this.g.gewichtet);
      const wunsch = algo ?? this.lauf?.algo ?? this.getAttribute("algorithmus");
      return {
        algo: moeglich.includes(wunsch) ? wunsch : moeglich[0] ?? null,
        start: da.includes(start) ? start : da.includes(this.lauf?.start) ? this.lauf.start : da[0] ?? null,
        schritt: 0,
        vorhersage: this.lauf?.vorhersage ?? false,
        auf: false,
        fragen: 0,
        treffer: 0,
        fehl: false,
        ziel: "",
      };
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
        const { g, lauf } = JSON.parse(zeile.payload);
        if (!gueltig(g)) return;
        this.g = { knoten: g.knoten, kanten: g.kanten, gerichtet: !!g.gerichtet, gewichtet: !!g.gewichtet };
        this.lauf = { ...this.neuerLauf(lauf?.start, lauf?.algo), vorhersage: !!lauf?.vorhersage && this.fkt.has("vorhersage") };
        const n = this.bilder().length;
        for (const k of ["schritt", "fragen", "treffer"]) if (Number.isInteger(lauf?.[k]) && lauf[k] >= 0) this.lauf[k] = lauf[k];
        this.lauf.schritt = Math.max(0, Math.min(this.lauf.schritt, n - 1));
        this.lauf.auf = !!lauf?.auf;
        this.lauf.fehl = !!lauf?.fehl;
        if (namen(this.g).includes(lauf?.ziel)) this.lauf.ziel = lauf.ziel;
      } catch (fehler) {
        console.warn("graph-labor: Stand nicht lesbar", fehler);
      }
    }

    speichere() {
      clearTimeout(this.uhr);
      this.uhr = setTimeout(async () => {
        if (!this.id || !this.tabelle) return;
        try {
          await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, g: this.g, lauf: this.lauf }) });
        } catch (fehler) {
          console.warn("graph-labor: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    bilder() {
      const { algo, start } = this.lauf;
      return algo && start ? RECHNE[algo](this.g, start) : [];
    }

    // --- Verändern ------------------------------------------------------
    // Jede Änderung am Graphen beginnt den Durchlauf von vorn.
    aendere(tu, meldung = "") {
      const alt = JSON.stringify(this.g);
      tu(this.g);
      if (JSON.stringify(this.g) !== alt) {
        this.verlauf.push(alt);
        if (this.verlauf.length > 50) this.verlauf.shift();
        this.lauf = this.neuerLauf(this.lauf.start);
        this.antwort = ["", ""];
        this.speichere();
      }
      if (!this.g.knoten.some((k) => k.n === this.wahl)) this.wahl = null;
      this.meldung = [meldung, ""];
      this.pruefung.textContent = "";
      this.zeige();
    }

    melde(text, art = "schlecht") {
      this.meldung = [text, art];
      this.zeige();
    }

    neuerKnoten(x, y) {
      if (this.g.knoten.length >= MAX) return this.melde(`Mehr als ${MAX} Knoten passen hier nicht hinein.`);
      const da = new Set(namen(this.g));
      let n = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].find((b) => !da.has(b));
      if (x === undefined) {
        // freie Stelle suchen: möglichst weit weg von allen Knoten
        let best = -1;
        for (let i = 5; i <= 95; i += 15) for (let j = 5; j <= 95; j += 15) {
          const d = Math.min(200, ...this.g.knoten.map((k) => Math.hypot(k.x - i, k.y - j)));
          if (d > best) [best, x, y] = [d, i, j];
        }
      }
      this.wahl = n;
      this.aendere((g) => g.knoten.push({ n, x, y }), `Knoten ${n} ist da. Du kannst ihn oben umbenennen.`);
      this.fokus(n);
    }

    benenneUm() {
      const alt = this.wahl;
      const neu = this.nameFeld.value.trim();
      if (!alt || neu === alt) return;
      if (!NAME.test(neu)) return this.melde("Ein Name besteht aus 1 bis 8 Buchstaben oder Ziffern.");
      if (namen(this.g).includes(neu)) return this.melde(`Einen Knoten ${neu} gibt es schon. Namen müssen eindeutig sein.`);
      if (this.lauf.start === alt) this.lauf.start = neu;
      this.wahl = neu;
      this.aendere((g) => {
        for (const k of g.knoten) if (k.n === alt) k.n = neu;
        for (const k of g.kanten) {
          if (k.a === alt) k.a = neu;
          if (k.b === alt) k.b = neu;
        }
      }, `Aus ${alt} wurde ${neu}.`);
    }

    gewichtJetzt() {
      if (!this.g.gewichtet) return 1;
      const w = leseGewicht(this.gewichtFeld.value);
      if (w === null) this.melde("Das Gewicht muss eine Zahl von 0 bis 9999 sein. Negative Gewichte sind hier nicht erlaubt, weil Dijkstra damit falsch rechnen kann.");
      return w;
    }

    tippeKnoten(n) {
      if (this.lauf.vorhersage && this.offeneFrage()) return this.rate(n);
      if (!this.fkt.has("bearbeiten")) this.wahl = this.wahl === n ? null : n;
      else if (this.werkzeug === "loeschen") return this.loescheKnoten(n);
      else if (this.werkzeug === "kante") {
        const a = this.wahl;
        if (a && a !== n) {
          const w = this.gewichtJetzt();
          if (w === null) return;
          this.wahl = null;
          const da = finde(this.g, a, n);
          const pfeil = this.g.gerichtet ? "→" : "–";
          return this.aendere((g) => (da ? (finde(g, a, n).w = w) : g.kanten.push({ a, b: n, w })),
            da ? (this.g.gewichtet ? `Die Kante ${a}${pfeil}${n} hat jetzt das Gewicht ${zahl(w)}.` : `Die Kante ${a}${pfeil}${n} gibt es schon.`) : `Kante ${a}${pfeil}${n} eingefügt.`);
        }
        this.wahl = a === n ? null : n;
        this.meldung = [this.wahl ? `${n} ist gewählt. Wähle jetzt den zweiten Knoten.` : "", ""];
      } else this.wahl = this.wahl === n ? null : n;
      this.zeige();
    }

    loescheKnoten(n) {
      this.aendere((g) => {
        g.knoten = g.knoten.filter((k) => k.n !== n);
        g.kanten = g.kanten.filter((k) => k.a !== n && k.b !== n);
      }, `Knoten ${n} und alle seine Kanten sind gelöscht.`);
    }

    tippeKante(a, b) {
      if (!this.fkt.has("bearbeiten") || (this.lauf.vorhersage && this.offeneFrage())) return;
      const pfeil = this.g.gerichtet ? "→" : "–";
      if (this.werkzeug === "loeschen") this.aendere((g) => (g.kanten = g.kanten.filter((k) => !(k.a === a && k.b === b))), `Kante ${a}${pfeil}${b} gelöscht.`);
      else if (this.werkzeug === "kante" && this.g.gewichtet) {
        const w = this.gewichtJetzt();
        if (w !== null) this.aendere((g) => (g.kanten.find((k) => k.a === a && k.b === b).w = w), `Die Kante ${a}${pfeil}${b} hat jetzt das Gewicht ${zahl(w)}.`);
      }
    }

    pruefe() {
      const soll = { gerichtet: this.g.gerichtet, gewichtet: this.g.gewichtet, kanten: leseKanten(this.getAttribute("soll")) };
      const text = this.getAttribute("soll");
      const n = new Set(text.split(";").map((t) => t.trim()).filter((t) => t && !t.includes("-")));
      for (const k of soll.kanten) n.add(k.a).add(k.b);
      const da = new Set(namen(this.g));
      const saetze = [];
      const fehlen = [...n].filter((x) => !da.has(x)).sort(nachName);
      const mehr = [...da].filter((x) => !n.has(x));
      if (fehlen.length) saetze.push(`Es ${fehlen.length === 1 ? "fehlt der" : "fehlen die"} Knoten ${fehlen.join(", ")}.`);
      if (mehr.length) saetze.push(`Nicht verlangt: Knoten ${mehr.join(", ")}.`);
      let fehlt = 0, dreh = 0, gewicht = 0;
      for (const k of soll.kanten) {
        const ist = finde(this.g, k.a, k.b);
        if (ist) gewicht += this.g.gewichtet && ist.w !== k.w ? 1 : 0;
        else if (this.g.gerichtet && finde(this.g, k.b, k.a) && !finde(soll, k.b, k.a)) dreh++;
        else fehlt++;
      }
      const zuviel = this.g.kanten.filter((k) => !finde(soll, k.a, k.b)).length - dreh;
      if (dreh) saetze.push(`${plural(dreh, "Kante zeigt", "Kanten zeigen")} in die falsche Richtung.`);
      if (fehlt) saetze.push(`${plural(fehlt, "Kante fehlt", "Kanten fehlen")} noch.`);
      if (zuviel > 0) saetze.push(`${plural(zuviel, "Kante ist", "Kanten sind")} zu viel.`);
      if (gewicht) saetze.push(`${plural(gewicht, "Kante hat", "Kanten haben")} ein anderes Gewicht.`);
      this.pruefung.className = saetze.length ? "schlecht" : "gut";
      this.pruefung.textContent = saetze.length ? `Noch nicht: ${saetze.join(" ")}` : "✓ Richtig, dein Graph passt zur Aufgabe.";
    }

    // --- Durchlaufen ----------------------------------------------------
    naechsteFrage() {
      const b = this.bilder();
      for (let i = this.lauf.schritt + 1; i < b.length; i++) if (b[i].neu) return i;
      return -1;
    }

    offeneFrage() {
      return this.lauf.algo && this.naechsteFrage() > 0;
    }

    rate(n) {
      const b = this.bilder();
      const i = this.naechsteFrage();
      if (b[this.lauf.schritt].folge.includes(n)) {
        this.antwort = [`${n} war schon an der Reihe.`, ""];
        return this.zeige();
      }
      if (!this.lauf.fehl) this.lauf.fragen++;
      if (b[i].neu === n) {
        if (!this.lauf.fehl) this.lauf.treffer++;
        this.lauf.fehl = false;
        this.lauf.schritt = i;
        if (this.naechsteFrage() < 0) this.lauf.schritt = b.length - 1;
        this.antwort = [`✓ Richtig, ${n} ist an der Reihe.`, "gut"];
      } else {
        this.lauf.fehl = true;
        this.antwort = [`✗ ${n} ist noch nicht an der Reihe. ${TIPP[this.lauf.algo]}`, "schlecht"];
      }
      this.speichere();
      this.zeige();
    }

    gehe(schritt) {
      this.lauf.schritt = Math.max(0, Math.min(schritt, this.bilder().length - 1));
      this.antwort = ["", ""];
      this.speichere();
      this.zeige();
    }

    starte(start, algo) {
      this.lauf = this.neuerLauf(start, algo);
      this.antwort = ["", ""];
      this.speichere();
      this.zeige();
    }

    // --- Aufbau ---------------------------------------------------------
    baue() {
      const knopf = (text, tu, extra = {}) => el("button", { type: "button", onclick: tu, ...extra }, text);
      const aufgabe = this.getAttribute("aufgabe");

      this.werkzeugKnoepfe = Object.entries(WERKZEUGE).map(([k, [text]]) => {
        const b = knopf(text, () => {
          this.werkzeug = k;
          this.wahl = null;
          this.meldung = ["", ""];
          this.zeige();
        });
        b.dataset.w = k;
        return b;
      });
      this.nameFeld = el("input", { type: "text", maxlength: "8", autocomplete: "off", onkeydown: (e) => e.key === "Enter" && this.benenneUm() });
      this.nameTeil = el("span", { class: "zeile" }, el("label", {}, "Name", this.nameFeld), knopf("Umbenennen", () => this.benenneUm()));
      this.gewichtFeld = el("input", { type: "text", inputmode: "decimal", value: "1", autocomplete: "off" });
      this.gewichtTeil = el("label", {}, "Gewicht", this.gewichtFeld);
      this.neuKnopf = knopf("Knoten hinzufügen", () => this.neuerKnoten());
      this.zurueckKnopf = knopf("Rückgängig", () => {
        const alt = this.verlauf.pop();
        if (!alt) return;
        this.g = JSON.parse(alt);
        this.wahl = null;
        this.starte(this.lauf.start);
      });
      this.artTeil = el("span", { class: "zeile" }, ...[["gerichtet", "gerichtet"], ["gewichtet", "gewichtet"]].map(([k, text]) => {
        const c = el("input", {
          type: "checkbox",
          onchange: () => this.aendere((g) => {
            g[k] = c.checked;
            if (k === "gerichtet" && !g.gerichtet) {
              // Hin- und Rückkante fallen zusammen
              const alle = g.kanten;
              g.kanten = [];
              for (const x of alle) if (!finde(g, x.a, x.b)) g.kanten.push(x);
            }
          }),
        });
        this[k + "Feld"] = c;
        return el("label", {}, c, text);
      }));
      this.hinweis = el("p", { class: "klein" });
      this.meldeZeile = el("p", { class: "klein", role: "status" });
      const bearbeiten = this.fkt.has("bearbeiten");
      this.werkzeugKasten = el("div", { class: "paarlos" },
        el("div", { class: "zeile", role: "group", "aria-label": "Werkzeug" }, ...this.werkzeugKnoepfe),
        this.hinweis,
        el("div", { class: "zeile" }, this.neuKnopf, this.nameTeil, this.gewichtTeil, this.fkt.has("art") ? this.artTeil : ""),
        el("div", { class: "zeile" }, this.zurueckKnopf,
          knopf("Ausgangsgraph", () => this.aendere((g) => Object.assign(g, this.startgraph()), "Der Ausgangsgraph ist wieder da.")),
          knopf("Leeren", () => this.aendere((g) => Object.assign(g, { knoten: [], kanten: [] }), "Die Zeichenfläche ist leer."))));
      this.werkzeugKasten.style.cssText = "display:grid;gap:8px";
      this.werkzeugKasten.hidden = !bearbeiten;

      this.flaeche = svg("svg", { role: "group", "aria-label": "Zeichnung des Graphen" });
      this.verdrahteFlaeche();
      const soll = this.hasAttribute("soll");
      this.pruefung = el("p", { role: "status", style: "margin:0" });

      // Durchlauf
      this.algoKnoepfe = this.verfahren().map((v) => {
        const b = knopf(VERFAHREN[v], () => this.starte(this.lauf.start, v));
        b.dataset.v = v;
        return b;
      });
      this.startWahl = el("select", { onchange: () => this.starte(this.startWahl.value) });
      this.vorherFeld = el("input", { type: "checkbox", onchange: () => {
        this.lauf.vorhersage = this.vorherFeld.checked;
        this.starte(this.lauf.start);
      } });
      this.zurueck = knopf("Zurück", () => this.gehe(this.lauf.schritt - 1));
      this.weiter = knopf("Nächster Schritt", () => this.gehe(this.lauf.schritt + 1), { class: "haupt" });
      this.ende = knopf("Bis zum Ende", () => this.gehe(Infinity));
      this.vorn = knopf("Von vorn", () => this.starte(this.lauf.start));
      this.frage = el("div", { class: "zeile", role: "group" });
      this.antwortZeile = el("p", { class: "klein", role: "status" });
      this.text = el("p", { style: "margin:0", "aria-live": "polite" });
      this.aufKnopf = knopf("", () => {
        this.lauf.auf = !this.lauf.auf;
        this.speichere();
        this.zeige();
      });
      this.speicherKasten = el("div", { class: "kasten" });
      this.zielWahl = el("select", { onchange: () => {
        this.lauf.ziel = this.zielWahl.value;
        this.speichere();
        this.zeige();
      } });
      this.wegText = el("span", { role: "status" });
      this.zielTeil = el("div", { class: "zeile" }, el("label", {}, "Weg zeigen nach", this.zielWahl), this.wegText);
      this.laufKasten = el("div", { style: "display:grid;gap:8px;grid-template-columns:minmax(0,1fr)" },
        el("div", { class: "zeile" },
          el("span", { class: "zeile", role: "group", "aria-label": "Verfahren" }, ...this.algoKnoepfe),
          el("label", {}, "Startknoten", this.startWahl),
          this.fkt.has("vorhersage") ? el("label", {}, this.vorherFeld, "Vorhersagen") : ""),
        el("p", { class: "klein" }, `Nachbarn werden in alphabetischer Reihenfolge besucht.${this.fkt.has("dijkstra") ? " Haben bei Dijkstra mehrere offene Knoten dieselbe Entfernung, entscheidet ebenfalls das Alphabet." : ""}`),
        el("div", { class: "zeile" }, this.zurueck, this.weiter, this.ende, this.vorn),
        this.frage, this.antwortZeile,
        this.text, this.aufKnopf, this.speicherKasten, this.zielTeil,
        el("p", { class: "klein legende" }, el("span", {}, "unberührt"), el("span", { class: "g" }, "vorgemerkt"), el("span", { class: "a" }, "gerade aktiv"), el("span", { class: "f" }, "fertig"),
          ` Die kleine Zahl am Knoten gibt an, als wievielter er besucht wurde.${this.fkt.has("dijkstra") ? " Bei Dijkstra steht die Entfernung im Knoten." : ""} Dicke Linien führen zum Vorgänger.`));
      this.laufKasten.hidden = !this.verfahren().length;

      // Darstellungen
      const offen = !this.hasAttribute("verdeckt");
      this.matrix = el("div", { class: "rolle", tabindex: "0", role: "region", "aria-label": "Adjazenzmatrix" });
      this.liste = el("ul");
      const teile = [];
      if (this.fkt.has("matrix")) teile.push(el("details", { class: "kasten", open: offen }, el("summary", {}, "Adjazenzmatrix"), this.matrix));
      if (this.fkt.has("liste")) teile.push(el("details", { class: "kasten", open: offen }, el("summary", {}, "Adjazenzliste"), this.liste));

      this.shadowRoot.replaceChildren(el("style", {}, STIL), el("div", { class: "rahmen" },
        aufgabe ? el("div", { class: "aufgabe" }, aufgabe) : "",
        this.werkzeugKasten, this.meldeZeile, this.flaeche,
        soll ? el("div", { class: "zeile" }, knopf("Prüfen", () => this.pruefe(), { class: "haupt" }), this.pruefung) : "",
        this.laufKasten,
        teile.length ? el("div", { class: "paar" }, ...teile) : ""));
    }

    verdrahteFlaeche() {
      const f = this.flaeche;
      const ort = (e) => {
        const r = f.getBoundingClientRect();
        const grenze = (v) => Math.max(0, Math.min(100, Math.round(v * 10) / 10));
        return [grenze(((e.clientX - r.left - 34) / (r.width - 68)) * 100), grenze(((e.clientY - r.top - 34) / (r.height - 68)) * 100)];
      };
      f.addEventListener("pointerdown", (e) => {
        this.gezogen = false;
        const k = e.target.closest?.("g.knoten");
        if (!k || e.button !== 0) return;
        this.zug = { n: k.dataset.n, x: e.clientX, y: e.clientY, alt: JSON.stringify(this.g) };
      });
      f.addEventListener("pointermove", (e) => {
        if (!this.zug) return;
        if (!this.gezogen && Math.hypot(e.clientX - this.zug.x, e.clientY - this.zug.y) < 6) return;
        if (!this.gezogen) f.setPointerCapture(e.pointerId);
        this.gezogen = true;
        const k = this.g.knoten.find((x) => x.n === this.zug.n);
        [k.x, k.y] = ort(e);
        this.zeichne();
      });
      const los = () => {
        if (this.zug && this.gezogen) {
          this.verlauf.push(this.zug.alt);
          this.speichere();
          this.zeige();
        }
        this.zug = null;
      };
      f.addEventListener("pointerup", los);
      f.addEventListener("pointercancel", los);
      f.addEventListener("click", (e) => {
        if (this.gezogen) {
          this.gezogen = false;
          return;
        }
        const k = e.target.closest("g.knoten");
        const kante = e.target.closest("g.kante");
        if (k) this.tippeKnoten(k.dataset.n);
        else if (kante && this.werkzeug !== "knoten") this.tippeKante(kante.dataset.a, kante.dataset.b);
        else if (!kante && this.fkt.has("bearbeiten") && this.werkzeug === "knoten" && !(this.lauf.vorhersage && this.offeneFrage())) this.neuerKnoten(...ort(e));
      });
      f.addEventListener("keydown", (e) => {
        const k = e.target.closest("g.knoten");
        const kante = e.target.closest("g.kante");
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (k) this.tippeKnoten(k.dataset.n);
          else if (kante) this.tippeKante(kante.dataset.a, kante.dataset.b);
          return;
        }
        if (!k) return;
        const weg = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
        if (weg) {
          e.preventDefault();
          const x = this.g.knoten.find((q) => q.n === k.dataset.n);
          x.x = Math.max(0, Math.min(100, x.x + weg[0]));
          x.y = Math.max(0, Math.min(100, x.y + weg[1]));
          this.speichere();
          this.zeichne();
        } else if (e.key === "Delete" && this.fkt.has("bearbeiten") && !(this.lauf.vorhersage && this.offeneFrage())) this.loescheKnoten(k.dataset.n);
      });
    }

    fokus(n) {
      [...this.flaeche.querySelectorAll("g.knoten")].find((k) => k.dataset.n === n)?.focus();
    }

    // --- Anzeige --------------------------------------------------------
    zeige() {
      const bearbeiten = this.fkt.has("bearbeiten");
      for (const b of this.werkzeugKnoepfe) b.setAttribute("aria-pressed", String(b.dataset.w === this.werkzeug));
      this.hinweis.textContent = WERKZEUGE[this.werkzeug][1];
      this.neuKnopf.hidden = this.werkzeug !== "knoten";
      this.nameTeil.hidden = this.werkzeug !== "knoten" || !this.wahl;
      if (this.nameFeld.dataset.n !== this.wahl) {
        this.nameFeld.value = this.wahl ?? "";
        this.nameFeld.dataset.n = this.wahl ?? "";
      }
      this.gewichtTeil.hidden = this.werkzeug !== "kante" || !this.g.gewichtet;
      this.zurueckKnopf.disabled = !this.verlauf.length;
      this.gerichtetFeld.checked = this.g.gerichtet;
      this.gewichtetFeld.checked = this.g.gewichtet;
      this.meldeZeile.textContent = this.meldung[0];
      this.meldeZeile.className = `klein ${this.meldung[1]}`;
      this.meldeZeile.hidden = !bearbeiten;
      this.zeigeLauf();
      this.zeichne();
      this.zeigeMatrix();
      this.zeigeListe();
    }

    zeigeLauf() {
      const { lauf } = this;
      const alle = this.bilder();
      const bild = alle[lauf.schritt];
      const da = namen(this.g);
      for (const b of this.algoKnoepfe) {
        b.setAttribute("aria-pressed", String(b.dataset.v === lauf.algo));
        b.disabled = b.dataset.v === "dijkstra" && !this.g.gewichtet;
        b.title = b.disabled ? "Dijkstra braucht einen gewichteten Graphen." : "";
      }
      this.startWahl.replaceChildren(...da.map((n) => el("option", { value: n }, n)));
      this.startWahl.value = lauf.start ?? "";
      this.vorherFeld.checked = lauf.vorhersage;
      const letzter = !bild || lauf.schritt >= alle.length - 1;
      const frage = lauf.vorhersage && !letzter && this.naechsteFrage() > 0;
      for (const b of [this.zurueck, this.weiter, this.ende]) b.hidden = lauf.vorhersage;
      this.zurueck.disabled = lauf.schritt === 0;
      this.weiter.disabled = this.ende.disabled = letzter;
      this.vorn.disabled = !bild || (lauf.schritt === 0 && !lauf.fragen);

      // Vorhersage
      const hatFokus = this.frage.contains(this.shadowRoot.activeElement);
      this.frage.replaceChildren();
      if (frage) {
        this.frage.setAttribute("aria-label", "Vorhersage");
        this.frage.append(el("span", {}, lauf.algo === "breitensuche" ? "Welcher Knoten wird als Nächstes entnommen?" : lauf.algo === "tiefensuche" ? "Welcher Knoten wird als Nächstes neu besucht?" : "Welcher Knoten wird als Nächstes fertig?"),
          ...da.filter((n) => !bild.folge.includes(n)).map((n) => el("button", { type: "button", onclick: () => this.rate(n) }, n)));
        if (hatFokus) this.frage.querySelector("button")?.focus();
      }
      this.antwortZeile.textContent = this.antwort[0] + (lauf.vorhersage && lauf.fragen ? ` Auf Anhieb richtig: ${lauf.treffer} von ${lauf.fragen}.` : "");
      this.antwortZeile.className = `klein ${this.antwort[1]}`;

      this.text.textContent = bild ? `Schritt ${lauf.schritt}: ${bild.text}` : "Setze zuerst einen Knoten.";
      const verdeckt = frage && !lauf.auf;
      this.aufKnopf.hidden = !frage;
      this.aufKnopf.textContent = `${SPEICHER[lauf.algo] ?? ""} ${lauf.auf ? "verdecken" : "aufdecken (Tipp)"}`;
      this.verdeckt = verdeckt;
      this.bild = bild;

      const kasten = this.speicherKasten;
      kasten.replaceChildren();
      kasten.hidden = !bild;
      if (bild) {
        kasten.append(el("h4", {}, SPEICHER[lauf.algo]));
        if (verdeckt) kasten.append(el("p", { class: "klein" }, `Verdeckt. Führe ${lauf.algo === "tiefensuche" ? "ihn" : "sie"} auf Papier mit und sage den nächsten Knoten voraus.`));
        else if (lauf.algo === "dijkstra") kasten.append(this.entfernungen(bild, da));
        else {
          const [links, rechts] = lauf.algo === "breitensuche" ? ["vorne →", "← hinten"] : ["unten", "← oben"];
          kasten.append(el("div", { class: "zellen" }, el("span", { class: "klein" }, links),
            ...(bild.speicher.length ? bild.speicher.map((n) => el("span", { class: "zelle" }, n)) : [el("span", {}, "(leer)")]),
            el("span", { class: "klein" }, rechts)));
        }
        kasten.append(el("p", { class: "klein", style: "margin-top:8px" }, `${lauf.algo === "dijkstra" ? "Fertig" : "Besucht"} in dieser Reihenfolge: ${bild.folge.join(", ") || "noch keiner"}`));
      }

      // Weg am Ende
      this.weg = [];
      this.zielTeil.hidden = !(bild && letzter && alle.length > 1);
      if (!this.zielTeil.hidden) {
        const ziele = bild.folge.filter((n) => n !== lauf.start).sort(nachName);
        if (!ziele.includes(lauf.ziel)) lauf.ziel = "";
        this.zielWahl.replaceChildren(el("option", { value: "" }, "–"), ...ziele.map((n) => el("option", { value: n }, n)));
        this.zielWahl.value = lauf.ziel;
        this.wegText.textContent = "";
        if (lauf.ziel) {
          for (let n = lauf.ziel; n; n = bild.vor[n]) this.weg.unshift(n);
          let summe = 0;
          for (let i = 1; i < this.weg.length; i++) summe += finde(this.g, this.weg[i - 1], this.weg[i]).w;
          this.wegText.textContent = `${this.weg.join(" → ")}: ${plural(this.weg.length - 1, "Kante", "Kanten")}${this.g.gewichtet ? `, Gesamtgewicht ${zahl(summe)}` : ""}`;
        }
      }
    }

    entfernungen(bild, da) {
      const kopf = el("tr", {}, ...["Knoten", "Entfernung", "Vorgänger", "fertig"].map((t) => el("th", { scope: "col" }, t)));
      const zeilen = da.map((n) => el("tr", { class: bild.neu === n ? "an" : null },
        el("th", { scope: "row" }, n),
        el("td", { class: bild.anders.includes(n) ? "neu" : null }, zahl(bild.dist[n])),
        el("td", {}, bild.vor[n] ?? "–"),
        el("td", {}, bild.folge.includes(n) ? "✓" : "")));
      return el("div", { class: "rolle", tabindex: "0", role: "region", "aria-label": "Entfernungstabelle" }, el("table", {}, kopf, ...zeilen));
    }

    zeichne() {
      const f = this.flaeche;
      const b = f.clientWidth || 600;
      const h = Math.round(Math.max(270, Math.min(400, b * 0.6)));
      this.breite = f.clientWidth;
      f.setAttribute("viewBox", `0 0 ${b} ${h}`);
      f.style.height = `${h + 2}px`;
      const fokus = this.shadowRoot.activeElement?.closest?.("g[data-n], g[data-a]");
      const { n: fn, a: fa, b: fb } = fokus?.dataset ?? {};
      const ort = Object.fromEntries(this.g.knoten.map((k) => [k.n, { x: 34 + (k.x / 100) * (b - 68), y: 34 + (k.y / 100) * (h - 68), w: Math.max(40, 18 + k.n.length * 10) }]));
      const bild = this.laufKasten.hidden ? null : this.bild;
      const drin = (p, o, r) => {
        const dx = Math.max(0, Math.abs(p.x - o.x) - (o.w / 2 - 20));
        return Math.hypot(dx, p.y - o.y) < r;
      };
      const aktivK = this.fkt.has("bearbeiten") && this.werkzeug !== "knoten";
      const pfeil = this.g.gerichtet ? "→" : "–";

      const kanten = this.g.kanten.map((k) => {
        const p = ort[k.a], q = ort[k.b];
        const l = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        const doppelt = this.g.gerichtet && this.g.kanten.some((x) => x.a === k.b && x.b === k.a);
        const bogen = doppelt ? 26 : 0;
        const c = { x: (p.x + q.x) / 2 - ((q.y - p.y) / l) * bogen, y: (p.y + q.y) / 2 + ((q.x - p.x) / l) * bogen };
        const punkt = (t) => ({ x: (1 - t) ** 2 * p.x + 2 * t * (1 - t) * c.x + t * t * q.x, y: (1 - t) ** 2 * p.y + 2 * t * (1 - t) * c.y + t * t * q.y });
        const d = `M${p.x} ${p.y}Q${c.x} ${c.y} ${q.x} ${q.y}`;
        const teile = [svg("path", { class: "treffer", d }), svg("path", { class: "linie", d })];
        if (this.g.gerichtet) {
          let t = 1;
          while (t > 0.5 && drin(punkt(t), q, 23)) t -= 0.005;
          const s = punkt(t), v = punkt(t - 0.03);
          const w = Math.atan2(s.y - v.y, s.x - v.x);
          const eck = (r) => `${s.x - 14 * Math.cos(w + r)} ${s.y - 14 * Math.sin(w + r)}`;
          teile.push(svg("path", { class: "spitze", d: `M${s.x} ${s.y}L${eck(0.45)}L${eck(-0.45)}Z` }));
        }
        if (this.g.gewichtet) {
          const m = punkt(0.5);
          const breit = zahl(k.w).length * 8 + 8;
          teile.push(svg("rect", { x: m.x - breit / 2, y: m.y - 10, width: breit, height: 20, rx: 4 }), svg("text", { x: m.x, y: m.y }, zahl(k.w)));
        }
        const baum = bild && (bild.vor[k.b] === k.a || (!this.g.gerichtet && bild.vor[k.a] === k.b));
        const i = this.weg?.findIndex((n, j) => (n === k.a && this.weg[j + 1] === k.b) || (!this.g.gerichtet && n === k.b && this.weg[j + 1] === k.a));
        const g = svg("g", {
          class: `kante${baum ? " baum" : ""}${i >= 0 ? " weg" : ""}${aktivK ? " waehlbar" : ""}`,
          tabindex: aktivK ? "0" : null, role: aktivK ? "button" : "img",
          "aria-label": `Kante ${k.a}${pfeil}${k.b}${this.g.gewichtet ? `, Gewicht ${zahl(k.w)}` : ""}${aktivK ? (this.werkzeug === "loeschen" ? ", löschen" : ", Gewicht setzen") : ""}`,
        }, ...teile);
        g.dataset.a = k.a;
        g.dataset.b = k.b;
        return g;
      });

      const knoten = [...this.g.knoten].sort((x, y) => nachName(x.n, y.n)).map((k) => {
        const o = ort[k.n];
        const z = bild?.z[k.n];
        const nr = bild ? bild.folge.indexOf(k.n) : -1;
        const mitDist = bild?.dist && !this.verdeckt;
        const teile = [
          svg("rect", { x: o.x - o.w / 2 - 3, y: o.y - 23, width: o.w + 6, height: 46, fill: "transparent" }),
          svg("rect", { class: "form", x: o.x - o.w / 2, y: o.y - 20, width: o.w, height: 40, rx: 20 }),
          svg("text", { class: "name", x: o.x, y: mitDist ? o.y - 6 : o.y }, k.n),
        ];
        if (nr >= 0) teile.push(svg("g", { class: "nr" }, svg("circle", { cx: o.x + o.w / 2 - 2, cy: o.y - 18, r: 10 }), svg("text", { x: o.x + o.w / 2 - 2, y: o.y - 18 }, String(nr + 1))));
        if (mitDist) teile.push(svg("text", { class: "dist", x: o.x, y: o.y + 10 }, zahl(bild.dist[k.n])));
        const g = svg("g", {
          class: `knoten ${z ?? ""}${this.wahl === k.n ? " wahl" : ""}`, tabindex: "0", role: "button",
          "aria-label": `Knoten ${k.n}, ${{ gemerkt: "vorgemerkt", aktiv: "gerade aktiv", fertig: "fertig" }[z] ?? "unberührt"}${mitDist ? `, Entfernung ${bild.dist[k.n] === Infinity ? "unendlich" : zahl(bild.dist[k.n])}` : ""}${this.wahl === k.n ? ", ausgewählt" : ""}`,
        }, ...teile);
        g.dataset.n = k.n;
        return g;
      });
      f.replaceChildren(...kanten, ...knoten);
      if (!this.g.knoten.length) f.append(svg("text", { x: b / 2, y: h / 2 }, "Noch keine Knoten"));
      if (fn) this.fokus(fn);
      else if (fa) kanten.find((k) => k.dataset.a === fa && k.dataset.b === fb)?.focus();
    }

    zeigeMatrix() {
      const da = namen(this.g);
      const an = (n) => (n === this.wahl ? "an" : null);
      const wert = (a, b) => {
        const k = finde(this.g, a, b);
        return this.g.gewichtet ? (k ? zahl(k.w) : "–") : k ? "1" : "0";
      };
      const tabelle = el("table", {},
        el("tr", {}, el("th", {}, this.g.gerichtet ? "von ↓ nach →" : ""), ...da.map((n) => el("th", { scope: "col", class: an(n) }, n))),
        ...da.map((a) => el("tr", { class: an(a) }, el("th", { scope: "row" }, a), ...da.map((b) => el("td", { class: an(b) }, wert(a, b))))));
      this.matrix.replaceChildren(da.length ? tabelle : "Noch keine Knoten.");
    }

    zeigeListe() {
      const da = namen(this.g);
      this.liste.replaceChildren(...da.map((n) => {
        const l = nachbarn(this.g, n);
        return el("li", { class: n === this.wahl ? "an" : null }, el("strong", {}, n), " → ", l.length ? l.map((x) => x.n + (this.g.gewichtet ? ` (${zahl(x.w)})` : "")).join(", ") : "(leer)");
      }));
    }
  }

  if (!customElements.get("graph-labor")) customElements.define("graph-labor", GraphLabor);
}
