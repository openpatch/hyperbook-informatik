// Grammatik-Ableitung: Regeln schrittweise anwenden, Ableitung und Ableitungsbaum ansehen,
// eigene Grammatiken schreiben und gegen Testwörter prüfen.
//
// Festlegungen (dieselben wie im Lernpfad „Automaten und formale Sprachen“):
// - Links vom Pfeil steht genau ein Nichtterminal. Ein großer Buchstabe A–Z ist ein Nichtterminal,
//   jedes andere Zeichen ein Terminal. Kommen Namen in spitzen Klammern vor (<Satz>), sind nur sie Nichtterminale.
// - rechtsregulär: nur A → aB, A → a, A → ε. linksregulär: nur A → Ba, A → a, A → ε.
{
  const EPS = "ε";
  const zeichenVon = (text) => Array.from(text ?? "");
  const zeigeWort = (wort) => (wort === "" ? EPS : wort);

  // --- Logik ohne Oberfläche ---------------------------------------------
  // Ein Symbol ist { t: Text, n: true, wenn Nichtterminal }.
  function liesRegeln(text) {
    const spitz = /<[^<>]+>/.test(text ?? "");
    const regeln = [];
    const fehler = [];
    const symbole = (roh) => (roh.replace(/\s+/g, "").match(spitz ? /<[^<>]+>|[^]/gu : /[^]/gu) ?? [])
      .filter((t) => t !== EPS)
      .map((t) => ({ t: t === "_" ? " " : t, n: spitz ? /^<.+>$/.test(t) : /^[A-Z]$/.test(t) }));
    (text ?? "").split(/[;\n]/).forEach((zeile) => {
      if (!zeile.trim()) return;
      const m = zeile.match(/^(.*?)(?:→|->)(.*)$/);
      if (!m) { fehler.push(`In „${zeile.trim()}“ fehlt der Pfeil. Schreibe zum Beispiel S -> aS.`); return; }
      const links = symbole(m[1]);
      if (links.length !== 1 || !links[0].n) {
        fehler.push(`In „${zeile.trim()}“ muss links genau ein Nichtterminal stehen.`);
        return;
      }
      for (const rechts of m[2].split("|")) {
        if (!rechts.trim()) { fehler.push(`In „${zeile.trim()}“ ist eine rechte Seite leer. Schreibe ε für das leere Wort.`); continue; }
        const r = { links: links[0].t, rechts: symbole(rechts) };
        if (!regeln.some((q) => zeigeRegel(q) === zeigeRegel(r))) regeln.push(r);
      }
    });
    if (!regeln.length && !fehler.length) fehler.push("Es gibt noch keine Regel.");
    const definiert = new Set(regeln.map((r) => r.links));
    for (const n of new Set(regeln.flatMap((r) => r.rechts.filter((s) => s.n && !definiert.has(s.t)).map((s) => s.t)))) {
      fehler.push(`Für ${n} gibt es keine Regel.`);
    }
    return { regeln, fehler };
  }

  const zeigeRechts = (r) => r.rechts.map((s) => (s.t === " " ? "␣" : s.t)).join("") || EPS;
  const zeigeRegel = (r) => `${r.links} → ${zeigeRechts(r)}`;

  // Welche Form hat die Grammatik? stoerer ist je Form die erste Regel, die nicht passt.
  function art(regeln) {
    const form = (r) => r.rechts.map((s) => (s.n ? "N" : "t")).join("");
    const rechts = regeln.find((r) => !["", "t", "tN"].includes(form(r)));
    const links = regeln.find((r) => !["", "t", "Nt"].includes(form(r)));
    return { rechtsregulaer: !rechts, linksregulaer: !links, stoerer: { rechtsregulaer: rechts, linksregulaer: links } };
  }

  // Wortproblem: Menge aller (Nichtterminal, von, bis) wachsen lassen, bis nichts mehr dazukommt.
  function enthaelt(regeln, start, wortText) {
    const wort = zeichenVon(wortText);
    const n = wort.length;
    const bekannt = new Map(); // "A von" -> Menge der möglichen Enden
    for (let neu = true; neu; ) {
      neu = false;
      for (const r of regeln) for (let i = 0; i <= n; i++) {
        let enden = new Set([i]);
        for (const s of r.rechts) {
          const weiter = new Set();
          for (const k of enden) {
            if (s.n) (bekannt.get(`${s.t} ${k}`) ?? []).forEach((e) => weiter.add(e));
            else if (wort[k] === s.t) weiter.add(k + 1);
          }
          enden = weiter;
        }
        const schluessel = `${r.links} ${i}`;
        if (!bekannt.has(schluessel)) bekannt.set(schluessel, new Set());
        for (const e of enden) if (!bekannt.get(schluessel).has(e)) { bekannt.get(schluessel).add(e); neu = true; }
      }
    }
    return bekannt.get(`${start} 0`)?.has(n) ?? false;
  }

  // Alle erzeugten Wörter bis zur Länge max. Bricht bei mehr als 3000 Wörtern je Nichtterminal ab.
  function woerterBis(regeln, start, max, grenze = 3000) {
    const menge = new Map(regeln.map((r) => [r.links, new Set()]));
    let gekappt = false;
    for (let neu = true; neu && !gekappt; ) {
      neu = false;
      for (const r of regeln) {
        let teile = new Set([""]);
        for (const s of r.rechts) {
          const weiter = new Set();
          for (const t of teile) for (const w of s.n ? menge.get(s.t) ?? [] : [s.t]) if (t.length + w.length <= max) weiter.add(t + w);
          teile = weiter;
          if (teile.size > grenze * 4) { gekappt = true; break; }
        }
        if (gekappt) break;
        const ziel = menge.get(r.links);
        for (const t of teile) if (!ziel.has(t)) { ziel.add(t); neu = true; }
        if (ziel.size > grenze) gekappt = true;
      }
    }
    const woerter = [...(menge.get(start) ?? [])].sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
    return { woerter, gekappt };
  }

  function liesTests(text) {
    return (text ?? "").split(";").map((t) => t.trim()).filter(Boolean).flatMap((t) => {
      const i = t.lastIndexOf(":");
      const soll = t.slice(i + 1).trim();
      if (i < 0 || (soll !== "ja" && soll !== "nein")) {
        console.warn("grammatik-ableitung: Testwort nicht lesbar:", t);
        return [];
      }
      const wort = t.slice(0, i).trim();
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
  function svg(name, eigenschaften = {}, text = null) {
    const e = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [k, w] of Object.entries(eigenschaften)) e.setAttribute(k, w);
    if (text !== null) e.textContent = text;
    return e;
  }
  const FORM = { rechtsregulaer: "rechtsregulär", linksregulaer: "linksregulär" };

  class GrammatikAbleitung extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.schritte = [];
      this.wahl = null;
      this.geprueft = false;
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.aenderbar = this.hasAttribute("aendern");
      this.nur = (this.getAttribute("nur") ?? "ableitung baum").split(/[\s,]+/);
      this.anfang = (this.getAttribute("regeln") ?? "S → aS | ε").split(";").map((z) => z.trim()).filter(Boolean).join("\n");
      this.text = this.anfang;
      this.ziel = (this.getAttribute("ziel") ?? "").replaceAll(EPS, "").replaceAll("_", " ");
      this.tests = liesTests(this.getAttribute("tests"));
      this.uebernimm();
      await this.lade();
      this.baue();
      this.zeige();
    }

    uebernimm() {
      Object.assign(this, liesRegeln(this.text));
      this.start = this.getAttribute("start") && this.regeln.some((r) => r.links === this.getAttribute("start")) ? this.getAttribute("start") : this.regeln[0]?.links ?? "S";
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
        if (d.version !== 1) return;
        if (this.aenderbar && typeof d.text === "string") { this.text = d.text; this.uebernimm(); }
        if (typeof d.ziel === "string") this.ziel = d.ziel;
        if (Array.isArray(d.schritte)) {
          for (const s of d.schritte.slice(0, 60)) {
            const symbol = this.satzform()[s?.stelle];
            if (!symbol?.n || this.regeln[s.regel]?.links !== symbol.t) break;
            this.schritte.push({ stelle: s.stelle, regel: s.regel });
          }
        }
      } catch (fehler) {
        console.warn("grammatik-ableitung: Stand nicht lesbar", fehler);
      }
    }

    speichere() {
      if (!this.id || !this.tabelle) return;
      clearTimeout(this.uhr);
      this.uhr = setTimeout(async () => {
        try {
          await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, text: this.text, ziel: this.ziel, schritte: this.schritte }) });
        } catch (fehler) {
          console.warn("grammatik-ableitung: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    // --- Ableitung ---
    // Spielt die Schritte durch und liefert alle Satzformen und den Baum.
    spieleDurch() {
      const wurzel = { t: this.start, n: true, kinder: null };
      let form = [wurzel];
      const formen = [form];
      for (const { stelle, regel } of this.schritte) {
        const knoten = form[stelle];
        const rechts = this.regeln[regel].rechts;
        knoten.kinder = rechts.length ? rechts.map((s) => ({ ...s, kinder: null })) : [{ t: EPS, n: false, leer: true, kinder: null }];
        form = [...form.slice(0, stelle), ...knoten.kinder.filter((k) => !k.leer), ...form.slice(stelle + 1)];
        formen.push(form);
      }
      return { wurzel, formen };
    }

    satzform() {
      return this.spieleDurch().formen.at(-1);
    }

    // --- Aufbau ---
    baue() {
      const stil = el("style");
      stil.textContent = STIL;
      const rahmen = el("div", { className: "rahmen" }, el("strong", { className: "titel", textContent: this.getAttribute("titel") ?? "Grammatik-Ableitung" }));
      if (this.getAttribute("aufgabe")) rahmen.append(el("p", { textContent: this.getAttribute("aufgabe") }));
      const knopf = (text, klick, mehr = {}) => el("button", { type: "button", textContent: text, klick, ...mehr });
      this.knopf = knopf;
      if (this.aenderbar) {
        this.regelFeld = el("textarea", { value: this.text, rows: 5, spellcheck: false, autocapitalize: "off" });
        this.regelFeld.addEventListener("input", () => {
          clearTimeout(this.tippUhr);
          this.tippUhr = setTimeout(() => this.neueRegeln(this.regelFeld.value), 300);
        });
        rahmen.append(el("label", { className: "feld" }, el("span", { textContent: "Regeln: eine Zeile je Nichtterminal, -> als Pfeil, | trennt Möglichkeiten" }), this.regelFeld),
          el("div", { className: "leiste" }, ...["→", "|", "ε"].map((z) => knopf(z, () => { this.regelFeld.setRangeText(z, this.regelFeld.selectionStart, this.regelFeld.selectionEnd, "end"); this.regelFeld.focus(); this.neueRegeln(this.regelFeld.value); }, { ariaLabel: `${z} einfügen` })),
            knopf("Regeln zurücksetzen", () => { this.regelFeld.value = this.anfang; this.neueRegeln(this.anfang); })));
      } else {
        rahmen.append(el("div", { className: "regeln", textContent: this.text.replaceAll("->", "→") }));
      }
      this.hinweis = el("p", { className: "klein", role: "status" });
      rahmen.append(this.hinweis);

      if (this.nur.includes("ableitung")) {
        this.zielFeld = el("input", { type: "text", value: this.ziel, autocomplete: "off", autocapitalize: "off", spellcheck: false });
        this.zielFeld.addEventListener("input", () => { this.ziel = this.zielFeld.value.trim().replaceAll(EPS, ""); this.zeigeAbleitung(); this.speichere(); });
        this.form = el("div", { className: "form", role: "group", "aria-label": "Satzform" });
        this.regelWahl = el("div", { className: "leiste", role: "group", "aria-label": "Passende Regeln" });
        this.zurueck = knopf("Schritt zurück", () => { this.schritte.pop(); this.wahl = null; this.zeigeAbleitung(); this.speichere(); });
        this.neu = knopf("Von vorn", () => { this.schritte = []; this.wahl = null; this.zeigeAbleitung(); this.speichere(); });
        this.kette = el("p", { className: "kette" });
        this.ausgabe = el("p", { className: "ausgabe", role: "status" });
        rahmen.append(el("section", {}, el("strong", { textContent: "Ableitung" }),
          el("div", { className: "leiste" }, el("label", { className: "feld" }, el("span", { textContent: "Zielwort (freiwillig)" }), this.zielFeld)),
          this.form, this.regelWahl, el("div", { className: "leiste" }, this.zurueck, this.neu), this.ausgabe, this.kette));
        if (this.nur.includes("baum")) {
          this.baum = svg("svg", { class: "baum", role: "img" });
          rahmen.append(el("details", { open: true }, el("summary", { textContent: "Ableitungsbaum" }), el("div", { className: "scroll weiss" }, this.baum)));
        }
      }
      const max = Math.min(10, Number(this.getAttribute("woerter")) || 0);
      if (max) {
        this.liste = el("p", { className: "kette", role: "status" });
        rahmen.append(el("section", {}, knopf(`Alle Wörter bis Länge ${max} zeigen`, () => {
          if (this.fehler.length) { this.liste.textContent = "Behebe zuerst die Fehler in den Regeln."; return; }
          const { woerter, gekappt } = woerterBis(this.regeln, this.start, max);
          this.liste.textContent = gekappt ? "Das sind zu viele Wörter für eine Liste." : woerter.length ? `${woerter.length} ${woerter.length === 1 ? "Wort" : "Wörter"}: ${woerter.map(zeigeWort).join(", ")}` : "Kein Wort bis zu dieser Länge. Kommst du je zu einem Wort ohne Nichtterminale?";
        }), this.liste));
      }
      if (this.tests.length) {
        this.testTafel = el("div", { className: "scroll" });
        this.testText = el("p", { className: "ausgabe", role: "status" });
        rahmen.append(el("section", {}, el("strong", { textContent: "Testwörter" }), el("div", { className: "leiste" }, knopf("Testwörter prüfen", () => { this.geprueft = true; this.zeigeTests(); }, { className: "wichtig" })), this.testTafel, this.testText));
      }
      this.shadowRoot.append(stil, rahmen);
    }

    neueRegeln(text) {
      clearTimeout(this.tippUhr);
      if (text === this.text) return;
      this.text = text;
      this.uebernimm();
      this.schritte = [];
      this.wahl = null;
      this.geprueft = false;
      if (this.liste) this.liste.textContent = "";
      this.zeige();
      this.speichere();
    }

    zeige() {
      this.hinweis.className = this.fehler.length ? "klein schlecht" : "klein";
      if (this.fehler.length) this.hinweis.textContent = this.fehler.slice(0, 3).join(" ");
      else {
        const a = art(this.regeln);
        const formen = Object.keys(FORM).filter((f) => a[f]).map((f) => FORM[f]);
        this.hinweis.textContent = `Startsymbol: ${this.start}.` + (this.hasAttribute("form-zeigen") ? ` Form der Grammatik: ${formen.length ? formen.join(" und ") : "kontextfrei, weder rechts- noch linksregulär"}.` : "");
      }
      this.zeigeAbleitung();
      this.zeigeTests();
    }

    zeigeAbleitung() {
      if (!this.form) return;
      const kaputt = this.fehler.length > 0;
      const { wurzel, formen } = kaputt ? { wurzel: null, formen: [[]] } : this.spieleDurch();
      const form = formen.at(-1);
      const text = (f) => f.map((s) => s.t).join("") || EPS;
      this.zurueck.disabled = this.neu.disabled = !this.schritte.length;
      this.kette.textContent = kaputt ? "" : formen.map(text).join(" ⇒ ");
      this.ausgabe.className = "ausgabe";
      this.form.replaceChildren();
      this.regelWahl.replaceChildren();
      if (kaputt) { this.ausgabe.textContent = "Behebe zuerst die Fehler in den Regeln."; this.baum?.replaceChildren(); return; }

      const offen = form.map((s, i) => (s.n ? i : -1)).filter((i) => i >= 0);
      if (!offen.includes(this.wahl)) this.wahl = offen[0] ?? null;
      form.forEach((s, i) => this.form.append(s.n
        ? this.knopf(s.t, () => { this.wahl = i; this.zeigeAbleitung(); this.form.children[i]?.focus(); }, { ariaPressed: String(i === this.wahl), ariaLabel: `Nichtterminal ${s.t}, Stelle ${i + 1}` })
        : el("span", { textContent: s.t === " " ? "\u00a0" : s.t })));
      if (!form.length) this.form.append(el("span", { textContent: EPS }));
      if (this.wahl !== null && this.schritte.length < 60) {
        const symbol = form[this.wahl].t;
        this.regeln.forEach((r, i) => {
          if (r.links !== symbol) return;
          this.regelWahl.append(this.knopf(zeigeRegel(r), () => {
            this.schritte.push({ stelle: this.wahl, regel: i });
            // Beim linkesten offenen Nichtterminal weitermachen.
            this.wahl = null;
            this.zeigeAbleitung();
            this.speichere();
            (this.regelWahl.firstChild ?? this.neu).focus();
          }, { className: "regel" }));
        });
      }
      const wort = text(form);
      const ziel = this.zielFeld.value.trim() !== "";
      if (offen.length) this.ausgabe.textContent = this.schritte.length >= 60 ? "Nach 60 Schritten ist hier Schluss. Beginne von vorn." : `Wähle eine Regel für ${form[this.wahl].t}${offen.length > 1 ? " oder ein anderes Nichtterminal" : ""}.`;
      else if (ziel && wort !== zeigeWort(this.ziel)) { this.ausgabe.textContent = `Fertig abgeleitet ist ${wort}. Das Ziel war ${zeigeWort(this.ziel)}. Geh ein paar Schritte zurück.`; this.ausgabe.classList.add("schlecht"); }
      else { this.ausgabe.textContent = `Fertig: ${wort} ist in ${this.schritte.length} ${this.schritte.length === 1 ? "Schritt" : "Schritten"} abgeleitet und gehört zur Sprache der Grammatik.`; this.ausgabe.classList.add("gut"); }
      if (this.baum) this.zeichneBaum(wurzel, text(form));
    }

    zeichneBaum(wurzel, wort) {
      const breite = (k) => Math.max(34, k.t.length * 9 + 16);
      const miss = (k) => (k.b = Math.max(breite(k), (k.kinder ?? []).reduce((s, c) => s + miss(c), 0)));
      miss(wurzel);
      let tiefe = 0;
      const teile = [];
      const setze = (k, x, d) => {
        tiefe = Math.max(tiefe, d);
        k.x = x + k.b / 2;
        const y = 22 + d * 52;
        const summe = (k.kinder ?? []).reduce((s, c) => s + c.b, 0);
        let cx = x + (k.b - summe) / 2;
        for (const c of k.kinder ?? []) {
          setze(c, cx, d + 1);
          teile.unshift(svg("line", { x1: k.x, y1: y + 10, x2: c.x, y2: y + 52 - 13, class: "ast" }));
          cx += c.b;
        }
        teile.push(svg("text", { x: k.x, y: y + 5, "text-anchor": "middle", class: k.n ? "nicht" : "terminal" }, k.t === " " ? "␣" : k.t));
      };
      setze(wurzel, 0, 0);
      const h = 44 + tiefe * 52;
      this.baum.replaceChildren(...teile);
      this.baum.setAttribute("viewBox", `0 0 ${wurzel.b} ${h}`);
      this.baum.setAttribute("aria-label", `Ableitungsbaum mit ${tiefe + 1} Ebenen. Die Blätter ergeben von links nach rechts ${wort}.`);
      this.baum.style.width = `${wurzel.b}px`;
      this.baum.style.height = `${h}px`;
    }

    zeigeTests() {
      if (!this.testTafel) return;
      this.testText.className = "ausgabe";
      this.testText.textContent = "";
      const aktiv = this.geprueft && !this.fehler.length;
      let falsch = 0;
      const reihen = this.tests.map(({ wort, soll }) => {
        const ist = aktiv ? enthaelt(this.regeln, this.start, wort) : null;
        if (aktiv && ist !== soll) falsch++;
        return el("tr", {}, el("td", { className: "wort", textContent: zeigeWort(wort) }), el("td", { textContent: soll ? "erzeugen" : "nicht erzeugen" }),
          el("td", { textContent: ist === null ? "–" : ist ? "erzeugt" : "nicht erzeugt" }),
          el("td", { className: ist === null ? "" : ist === soll ? "gut" : "schlecht", textContent: ist === null ? "" : ist === soll ? "✓ stimmt" : "✗ falsch" }));
      });
      this.testTafel.replaceChildren(el("table", {}, el("tr", {}, ...["Wort", "soll", "ist", ""].map((t) => el("th", { scope: "col", textContent: t }))), ...reihen));
      if (!this.geprueft) return;
      if (!aktiv) { this.testText.textContent = "Behebe zuerst die Fehler in den Regeln."; this.testText.classList.add("schlecht"); return; }
      const verlangt = this.getAttribute("verlangt");
      const a = art(this.regeln);
      let stoerer = null;
      if (verlangt === "regulaer") stoerer = a.rechtsregulaer || a.linksregulaer ? null : a.stoerer.rechtsregulaer;
      else if (FORM[verlangt]) stoerer = a.stoerer[verlangt];
      this.testText.textContent = falsch ? `${this.tests.length - falsch} von ${this.tests.length} Testwörtern ${this.tests.length - falsch === 1 ? "stimmt" : "stimmen"}.`
        : stoerer ? `Alle Testwörter stimmen, aber die Grammatik ist nicht ${FORM[verlangt] ?? "regulär"}: ${zeigeRegel(stoerer)} hat nicht die passende Form.`
        : `Alle ${this.tests.length} Testwörter stimmen. Ein Beweis ist das noch nicht: Begründe zusätzlich, warum deine Regeln genau die gesuchten Wörter erzeugen.`;
      this.testText.classList.add(falsch || stoerer ? "schlecht" : "gut");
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
    textarea { width: 100%; font: 1rem/1.5 monospace; resize: vertical; }
    .regeln { white-space: pre-wrap; overflow-wrap: anywhere; font: 1.05rem/1.6 monospace; margin: 8px 0; padding: 8px 12px; background: var(--color-background, white); border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; }
    .form { display: flex; flex-wrap: wrap; gap: 2px; align-items: center; min-height: 48px; font: 1.25rem monospace; }
    .form button { min-width: 44px; padding: 4px 10px; font-weight: bold; }
    .form button[aria-pressed="true"] { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
    .regel { font-family: monospace; }
    .kette { font-family: monospace; font-size: 1rem; }
    .weiss { background: var(--color-background, white); border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; padding: 8px; }
    .baum { display: block; margin: 0 auto; max-width: none; }
    .ast { stroke: var(--color-text, black); stroke-width: 1.4; }
    .nicht { font: bold 16px monospace; fill: var(--color-text, black); }
    .terminal { font: 16px monospace; fill: color-mix(in srgb, var(--color-brand, #9a621a) 70%, var(--color-text, black)); }
  `;

  // Für Prüfskripte: dieselbe Logik ohne Oberfläche.
  GrammatikAbleitung.logik = { liesRegeln, liesTests, enthaelt, woerterBis, art };

  if (!customElements.get("grammatik-ableitung")) customElements.define("grammatik-ableitung", GrammatikAbleitung);
}
