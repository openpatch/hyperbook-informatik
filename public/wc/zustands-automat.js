// Zustands-Automat: Geräte als Automaten mit Eingaben und Aktionen. Das Diagramm
// entsteht aus einer Tabelle, läuft Schritt für Schritt und lässt sich mit
// Eingabefolgen testen. (Für Wörter und Sprachen gibt es automat-labor.)
{
  const element = (name, klasse, text) => {
    const e = document.createElement(name);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const knopf = (text, tat, klasse) => {
    const k = element("button", klasse, text);
    k.type = "button";
    k.addEventListener("click", tat);
    return k;
  };
  const NS = "http://www.w3.org/2000/svg";
  const svg = (name, werte = {}, text) => {
    const e = document.createElementNS(NS, name);
    for (const [k, v] of Object.entries(werte)) e.setAttribute(k, v);
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const teile = (text, trenner) => (text ?? "").split(trenner).map((t) => t.trim()).filter(Boolean);
  const HOCH = 44;
  const breite = (z) => Math.max(76, z.name.length * 9.5 + 26);
  const innen = (z, x, y) => Math.abs(x - z.x) <= breite(z) / 2 + 3 && Math.abs(y - z.y) <= HOCH / 2 + 3;
  const gleich = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

  class ZustandsAutomat extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.fest = this.hasAttribute("fest");
      this.eingaben = teile(this.getAttribute("eingaben"), ";");
      this.aktionen = this.hasAttribute("aktionen") ? teile(this.getAttribute("aktionen"), ";") : null;
      this.maximum = Math.min(12, Number(this.getAttribute("max-zustaende")) || 8);
      this.bilder = Object.fromEntries(teile(this.getAttribute("bild"), ";").map((b) => b.split("=").map((t) => t.trim())));
      // Test: "Taste, Taste => aus" (Endzustand) oder "Taste => ! Licht an, Licht aus" (Aktionen)
      this.tests = teile(this.getAttribute("tests"), ";;").map((t) => {
        const [folge, soll] = t.split("=>").map((s) => s.trim());
        return { folge: teile(folge, ","), soll, aktionen: soll.startsWith("!") ? teile(soll.slice(1), ",") : null };
      });
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      const namen = teile(this.getAttribute("zustaende") ?? ">aus; an", ";").map((z) => {
        const [name, ort] = z.replace(/^>/, "").split("@");
        const [x, y] = (ort ?? "").split(",").map(Number);
        return { name: name.trim(), start: z.startsWith(">"), x, y };
      });
      const zustaende = namen.map((z, i) => {
        const w = Math.PI + (2 * Math.PI * i) / namen.length;
        return { name: z.name, x: Number.isFinite(z.x) ? z.x : 300 + 200 * Math.cos(w), y: Number.isFinite(z.y) ? z.y : 170 + 110 * Math.sin(w) };
      });
      // wege[zustand][eingabe] = { nach, aktion } oder null
      const wege = zustaende.map(() => this.eingaben.map(() => null));
      for (const u of teile(this.getAttribute("uebergaenge"), ";;")) {
        const [von, eingabe, nach, aktion = ""] = u.split("|").map((t) => t.trim());
        const [i, e, j] = [zustaende.findIndex((z) => z.name === von), this.eingaben.indexOf(eingabe), zustaende.findIndex((z) => z.name === nach)];
        if (i < 0 || e < 0 || j < 0) console.warn("zustands-automat: unbekannter Übergang", u);
        else wege[i][e] = { nach: j, aktion };
      }
      return { zustaende, wege, start: Math.max(0, namen.findIndex((z) => z.start)), folge: [] };
    }

    uebernimm({ zustaende, wege, start, folge }) {
      const n = zustaende?.length;
      const passt = Array.isArray(zustaende) && n > 0 && n <= 12 && zustaende.every((z) => typeof z.name === "string" && Number.isFinite(z.x) && Number.isFinite(z.y)) &&
        Array.isArray(wege) && wege.length === n && wege.every((w) => w.length === this.eingaben.length && w.every((u) => u === null || (u.nach >= 0 && u.nach < n && typeof u.aktion === "string"))) &&
        Number.isInteger(start) && start >= 0 && start < n && Array.isArray(folge) && folge.every((e) => e >= 0 && e < this.eingaben.length);
      if (!passt) return;
      this.stand = this.fest ? { ...this.stand, folge } : { zustaende, wege, start, folge };
    }

    // --- Speicher -------------------------------------------------------
    get tabelle() {
      return window.hyperbook?.store?.db?.custom;
    }

    async lade() {
      if (!this.id || !this.tabelle) return;
      try {
        const zeile = await this.tabelle.get(this.id);
        if (zeile) this.uebernimm(JSON.parse(zeile.payload));
      } catch (fehler) {
        console.warn("zustands-automat: Stand nicht lesbar", fehler);
      }
    }

    // Kurze Pause, damit nicht jede Bewegung einzeln gespeichert wird.
    speichere() {
      clearTimeout(this.uhr);
      if (!this.id || !this.tabelle) return;
      this.uhr = setTimeout(async () => {
        try {
          await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, ...this.stand }) });
        } catch (fehler) {
          console.warn("zustands-automat: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    // --- Automat ausführen ----------------------------------------------
    // Liefert die Schritte; bei einem fehlenden Übergang endet der Lauf mit `haengt`.
    laufe(folge) {
      let ort = this.stand.start;
      const schritte = [];
      for (const e of folge) {
        const weg = this.stand.wege[ort][e];
        if (!weg) return { ort, schritte, haengt: e };
        schritte.push({ von: ort, e, ...weg });
        ort = weg.nach;
      }
      return { ort, schritte };
    }

    pruefeTest({ folge, soll, aktionen }) {
      const nummern = folge.map((f) => this.eingaben.findIndex((e) => gleich(e, f)));
      const lauf = this.laufe(nummern);
      const name = this.stand.zustaende[lauf.ort].name;
      if (lauf.haengt !== undefined) return { gut: false, ist: `bleibt in „${name}“ hängen: kein Übergang für „${this.eingaben[lauf.haengt]}“` };
      if (!aktionen) return { gut: gleich(name, soll), ist: `endet in „${name}“` };
      const getan = lauf.schritte.map((s) => s.aktion).filter(Boolean);
      return { gut: getan.length === aktionen.length && getan.every((a, i) => gleich(a, aktionen[i])), ist: `Aktionen: ${getan.join(", ") || "keine"}` };
    }

    // Lücken, unerreichbare Zustände und Sackgassen
    analysiere() {
      const { zustaende, wege, start } = this.stand;
      const da = new Set([start]);
      for (const i of da) wege[i].forEach((w) => w && da.add(w.nach));
      const funde = [];
      zustaende.forEach((z, i) => {
        const fehlt = this.eingaben.filter((_, e) => !wege[i][e]);
        if (fehlt.length) funde.push(`„${z.name}“: Es fehlt ein Übergang für ${fehlt.join(", ")}.`);
        if (!da.has(i)) funde.push(`„${z.name}“ ist vom Start aus nie zu erreichen.`);
        if (zustaende.length > 1 && !wege[i].some((w) => w && w.nach !== i)) funde.push(`„${z.name}“ ist eine Sackgasse: Kein Übergang führt hinaus.`);
      });
      return funde;
    }

    // --- Darstellung ----------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); --stark: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); --linie: var(--color-spacer, #a4a4a4); --grund: var(--color-background, white); }
          * { box-sizing: border-box; }
          [hidden] { display: none !important; }
          .rahmen { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 14px; border: 1px solid var(--linie); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
          .titel, .marke { font-weight: bold; overflow-wrap: anywhere; }
          .reihe { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
          p { margin: 0; }
          button, input, select, textarea { font: inherit; color: var(--color-text, black); background: var(--grund); border: 1px solid var(--linie); border-radius: 6px; max-width: 100%; }
          button { min-height: 44px; padding: 6px 14px; cursor: pointer; }
          button:hover { border-color: var(--color-text, black); }
          button:disabled { opacity: .55; cursor: default; }
          button[aria-pressed="true"], button.haupt { background: var(--stark); color: var(--grund); font-weight: bold; }
          input, select { min-height: 44px; padding: 6px 8px; }
          :is(button, input, select, textarea, summary, [tabindex]):focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          .flaeche { overflow-x: auto; border: 1px solid var(--linie); border-radius: 6px; background: var(--grund); }
          .flaeche svg { display: block; width: 100%; min-width: 460px; height: auto; }
          text { fill: var(--color-text, black); font: 15px sans-serif; text-anchor: middle; }
          .halo { paint-order: stroke; stroke: var(--grund); stroke-width: 5px; stroke-linejoin: round; font-size: 14px; }
          .weg { fill: none; stroke: var(--color-text, black); stroke-width: 1.8; }
          .weg.an { stroke: var(--stark); stroke-width: 4; }
          marker path { fill: var(--color-text, black); }
          .knoten { cursor: grab; touch-action: none; }
          .knoten rect { fill: var(--grund); stroke: var(--color-text, black); stroke-width: 2; }
          .knoten.an rect { fill: var(--stark); } .knoten.an text { fill: var(--grund); font-weight: bold; }
          .knoten:focus { outline: none; } .knoten:focus-visible rect { stroke-width: 5; }
          .betrieb { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 14px; align-items: center; }
          .geraet { min-width: 96px; min-height: 96px; display: grid; place-items: center; font-size: 2.4rem; text-align: center; }
          .geraet svg { width: 90px; height: 110px; }
          .rechts { display: grid; gap: 8px; }
          .spur { overflow-wrap: anywhere; line-height: 1.5; }
          .breit { overflow-x: auto; }
          table { border-collapse: collapse; }
          th, td { padding: 6px; border: 1px solid var(--linie); text-align: left; vertical-align: top; }
          td select, td input { display: block; width: 100%; min-width: 118px; margin-bottom: 4px; }
          td.start { text-align: center; } td.start input { width: 24px; min-width: 24px; min-height: 24px; margin: 10px auto; }
          details { border-top: 1px solid var(--linie); padding-top: 6px; }
          summary { min-height: 40px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: bold; }
          summary::before { content: "▸"; } details[open] > summary::before { content: "▾"; }
          ul { margin: 0; padding-left: 1.2em; line-height: 1.5; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <p class="aufgabe"></p>
          <div class="flaeche" tabindex="0" role="region" aria-label="Zustandsübergangsdiagramm"></div>
          <div class="betrieb">
            <div class="geraet" aria-hidden="true"></div>
            <div class="rechts"><div class="reihe eingaben" role="group" aria-label="Eingaben"></div><p class="jetzt" role="status"></p><p class="spur"></p></div>
          </div>
          <details class="tabelle"><summary></summary><div class="breit"><table></table></div><div class="reihe bearbeiten" style="margin-top:8px"></div></details>
          <details class="tests"><summary>Testen</summary><p class="reihe"></p><div class="breit"><table></table></div></details>
          <details class="analyse"><summary>Auf Lücken untersuchen</summary><ul></ul></details>
        </div>`;
      this.$ = (a) => this.shadowRoot.querySelector(a);
      this.$(".titel").textContent = this.getAttribute("titel") ?? "Automat";
      this.$(".aufgabe").textContent = this.getAttribute("aufgabe") ?? "";
      this.$(".aufgabe").hidden = !this.hasAttribute("aufgabe");
      this.$(".tabelle summary").textContent = this.fest ? "Als Tabelle" : "Automat bearbeiten";
      this.$(".tabelle").open = !this.fest;
      this.$(".tests").hidden = !this.tests.length;
      this.$(".analyse").hidden = !this.hasAttribute("analyse");
      this.$(".geraet").hidden = !Object.keys(this.bilder).length;
      this.$(".eingaben").append(
        ...this.eingaben.map((e, i) => {
          const k = knopf(e, () => { if (this.laufe(this.stand.folge).haengt === undefined) this.aendere(() => this.stand.folge.push(i)); }, "haupt");
          return k;
        }),
        knopf("↶ zurück", () => this.aendere(() => this.stand.folge.pop())),
        knopf("Neu starten", () => this.aendere(() => { this.stand.folge = []; })),
      );
      if (!this.fest) {
        this.neu = knopf("+ Zustand", () => this.aendere(() => {
          const { zustaende, wege } = this.stand;
          let n = zustaende.length + 1;
          while (zustaende.some((z) => z.name === `Z${n}`)) n++;
          zustaende.push({ name: `Z${n}`, x: 80 + ((zustaende.length * 130) % 480), y: 300 });
          wege.push(this.eingaben.map(() => null));
        }, true));
        this.$(".bearbeiten").append(this.neu, knopf("Zurücksetzen", () => this.aendere(() => { this.stand = this.anfang(); }, true)));
      }
      this.$(".tests .reihe").append(knopf("Alle Tests ausführen", () => this.zeigeTests(true), "haupt"));
      this.zeigeTests(false);
      this.zeigeTabelle();
    }

    aendere(tat, tabelleNeu = false) {
      tat();
      if (tabelleNeu) this.zeigeTabelle();
      this.zeige();
      this.speichere();
    }

    loesche(i) {
      const { zustaende, wege } = this.stand;
      zustaende.splice(i, 1);
      wege.splice(i, 1);
      this.stand.wege = wege.map((w) => w.map((u) => (!u || u.nach === i ? null : { ...u, nach: u.nach > i ? u.nach - 1 : u.nach })));
      if (this.stand.start >= i) this.stand.start = Math.max(0, this.stand.start - (this.stand.start > i ? 1 : 0));
      this.stand.start = Math.min(this.stand.start, zustaende.length - 1);
      this.stand.folge = [];
    }

    zeigeTabelle() {
      const { zustaende, wege, start } = this.stand;
      const kopf = element("tr");
      kopf.append(...["Zustand", ...this.eingaben.map((e) => `bei „${e}“`), ...(this.fest ? [] : ["Start", ""])].map((t) => element("th", "", t)));
      const zeilen = zustaende.map((z, i) => {
        const tr = element("tr");
        const name = element("td");
        if (this.fest) name.append(`${i === start ? "→ " : ""}${z.name}`);
        else {
          const feld = element("input");
          feld.value = z.name;
          feld.maxLength = 18;
          feld.setAttribute("aria-label", `Name von Zustand ${i + 1}`);
          feld.addEventListener("change", () => this.aendere(() => { z.name = feld.value.trim() || z.name; }, true));
          name.append(feld);
        }
        tr.append(name);
        this.eingaben.forEach((e, k) => {
          const td = element("td");
          const u = wege[i][k];
          if (this.fest) td.append(u ? `→ ${zustaende[u.nach].name}${u.aktion ? ` / ${u.aktion}` : ""}` : "–");
          else {
            const ziel = element("select");
            ziel.setAttribute("aria-label", `Von ${z.name} bei ${e} nach`);
            ziel.append(new Option("– fehlt –", -1), ...zustaende.map((n, j) => new Option(`→ ${n.name}`, j)));
            ziel.value = u ? u.nach : -1;
            const aktion = this.aktionen ? element("select") : element("input");
            if (this.aktionen) aktion.append(new Option("keine Aktion", ""), ...this.aktionen.map((a) => new Option(a, a)));
            else { aktion.placeholder = "Aktion (optional)"; aktion.maxLength = 24; }
            aktion.setAttribute("aria-label", `Aktion von ${z.name} bei ${e}`);
            aktion.value = u?.aktion ?? "";
            aktion.disabled = !u;
            ziel.addEventListener("change", () => this.aendere(() => {
              wege[i][k] = Number(ziel.value) < 0 ? null : { nach: Number(ziel.value), aktion: aktion.value };
              aktion.disabled = !wege[i][k];
            }));
            aktion.addEventListener("input", () => this.aendere(() => { if (wege[i][k]) wege[i][k].aktion = aktion.value; }));
            td.append(ziel, aktion);
          }
          tr.append(td);
        });
        if (!this.fest) {
          const td = element("td", "start");
          const wahl = element("input");
          wahl.type = "radio";
          wahl.name = "start";
          wahl.checked = i === start;
          wahl.setAttribute("aria-label", `${z.name} ist Startzustand`);
          wahl.addEventListener("change", () => this.aendere(() => { this.stand.start = i; }));
          td.append(wahl);
          const weg = element("td");
          const k = knopf("✕", () => this.aendere(() => this.loesche(i), true));
          k.setAttribute("aria-label", `${z.name} löschen`);
          k.disabled = zustaende.length < 2;
          weg.append(k);
          tr.append(td, weg);
        }
        return tr;
      });
      this.$(".tabelle table").replaceChildren(kopf, ...zeilen);
      if (this.neu) this.neu.disabled = zustaende.length >= this.maximum;
    }

    zeigeTests(ausfuehren) {
      this.getestet = ausfuehren;
      const kopf = element("tr");
      kopf.append(...["Eingaben", "erwartet", "Ergebnis"].map((t) => element("th", "", t)));
      const zeilen = this.tests.map((t) => {
        const tr = element("tr");
        const e = ausfuehren ? this.pruefeTest(t) : null;
        tr.append(
          element("td", "", t.folge.join(", ") || "(keine)"),
          element("td", "", t.aktionen ? `Aktionen: ${t.aktionen.join(", ") || "keine"}` : `endet in „${t.soll}“`),
          element("td", "", e ? (e.gut ? "✓ bestanden" : `✗ ${e.ist}`) : "noch nicht getestet"),
        );
        return tr;
      });
      this.$(".tests table").replaceChildren(kopf, ...zeilen);
    }

    zeichne(ort, letzter) {
      const { zustaende, wege, start } = this.stand;
      const kanten = new Map();
      wege.forEach((w, i) => w.forEach((u, e) => {
        if (!u) return;
        const k = `${i}-${u.nach}`;
        if (!kanten.has(k)) kanten.set(k, { i, j: u.nach, zeilen: [], an: false });
        kanten.get(k).zeilen.push(this.eingaben[e] + (u.aktion ? ` / ${u.aktion}` : ""));
        if (letzter && letzter.von === i && letzter.e === e) kanten.get(k).an = true;
      }));
      const xs = zustaende.flatMap((z) => [z.x - breite(z) / 2 - 60, z.x + breite(z) / 2 + 60]);
      const schleife = (i) => kanten.get(`${i}-${i}`)?.zeilen.length ?? 0;
      const ys = zustaende.flatMap((z, i) => [z.y - 70 - 18 * Math.max(2, schleife(i)), z.y + 60]);
      const [x0, x1] = [Math.min(0, ...xs), Math.max(600, ...xs)];
      const [y0, y1] = [Math.min(...ys), Math.max(...ys)];
      const bild = svg("svg", { viewBox: `${x0} ${y0} ${x1 - x0} ${y1 - y0}` });
      const defs = svg("defs");
      const pfeil = svg("marker", { id: "pfeil", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 13, markerHeight: 13, markerUnits: "userSpaceOnUse", orient: "auto-start-reverse" });
      pfeil.append(svg("path", { d: "M0 0L10 5L0 10z" }));
      defs.append(pfeil);
      bild.append(defs);
      const schilder = [];
      const schild = (x, y, zeilen, hoch) => {
        const t = svg("text", { class: "halo", x, y: hoch ? y - (zeilen.length - 1) * 17 : y - ((zeilen.length - 1) * 17) / 2 + 5 });
        zeilen.forEach((z, n) => t.append(svg("tspan", { x, dy: n ? 17 : 0 }, z)));
        schilder.push(t);
      };
      for (const { i, j, zeilen, an } of kanten.values()) {
        const [a, b] = [zustaende[i], zustaende[j]];
        let d;
        if (i === j) {
          d = `M${a.x - 20} ${a.y - HOCH / 2}C${a.x - 46} ${a.y - 72} ${a.x + 46} ${a.y - 72} ${a.x + 20} ${a.y - HOCH / 2 - 3}`;
          schild(a.x, a.y - 66, zeilen, true);
        } else {
          const [dx, dy] = [b.x - a.x, b.y - a.y];
          const l = Math.hypot(dx, dy) || 1;
          const bogen = kanten.has(`${j}-${i}`) ? 58 : 12;
          const [mx, my] = [(a.x + b.x) / 2 - (dy / l) * -bogen, (a.y + b.y) / 2 + (dx / l) * -bogen];
          const punkte = Array.from({ length: 61 }, (_, n) => {
            const t = n / 60;
            return [(1 - t) ** 2 * a.x + 2 * t * (1 - t) * mx + t * t * b.x, (1 - t) ** 2 * a.y + 2 * t * (1 - t) * my + t * t * b.y];
          }).filter(([x, y]) => !innen(a, x, y) && !innen(b, x, y));
          if (punkte.length < 2) continue;
          d = `M${punkte.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L")}`;
          schild(...punkte[Math.floor(punkte.length / 2)], zeilen);
        }
        bild.append(svg("path", { class: an ? "weg an" : "weg", d, "marker-end": "url(#pfeil)" }));
      }
      const s = zustaende[start];
      bild.append(svg("path", { class: "weg", d: `M${s.x - breite(s) / 2 - 44} ${s.y}H${s.x - breite(s) / 2 - 3}`, "marker-end": "url(#pfeil)" }));
      zustaende.forEach((z, i) => {
        const g = svg("g", { class: i === ort ? "knoten an" : "knoten", tabindex: 0, role: "button", "aria-label": `Zustand ${z.name}, mit Pfeiltasten verschieben` });
        g.append(svg("rect", { x: z.x - breite(z) / 2, y: z.y - HOCH / 2, width: breite(z), height: HOCH, rx: 22 }), svg("text", { x: z.x, y: z.y + 5 }, z.name));
        g.addEventListener("pointerdown", (e) => this.greife(e, bild, z));
        g.addEventListener("keydown", (e) => {
          const weg = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
          if (!weg) return;
          e.preventDefault();
          z.x += weg[0];
          z.y += weg[1];
          this.zeige();
          this.speichere();
          this.shadowRoot.querySelectorAll(".knoten")[i].focus();
        });
        bild.append(g);
      });
      bild.append(...schilder);
      this.$(".flaeche").replaceChildren(bild);
    }

    greife(e, bild, z) {
      e.preventDefault();
      const matrix = bild.getScreenCTM().inverse();
      const punkt = (ev) => new DOMPoint(ev.clientX, ev.clientY).matrixTransform(matrix);
      const p = punkt(e);
      const [dx, dy] = [z.x - p.x, z.y - p.y];
      const bewege = (ev) => {
        const q = punkt(ev);
        z.x = Math.round(q.x + dx);
        z.y = Math.round(q.y + dy);
        this.zeige();
      };
      const los = () => {
        removeEventListener("pointermove", bewege);
        removeEventListener("pointerup", los);
        removeEventListener("pointercancel", los);
        this.speichere();
      };
      addEventListener("pointermove", bewege);
      addEventListener("pointerup", los);
      addEventListener("pointercancel", los);
    }

    zeigeGeraet(name) {
      const [art, wert] = (this.bilder[name] ?? "text:?").split(":").map((t) => t.trim());
      const geraet = this.$(".geraet");
      if (art === "ampel") {
        const an = wert.split("+");
        const bild = svg("svg", { viewBox: "0 0 60 130" });
        bild.append(svg("rect", { x: 5, y: 2, width: 50, height: 126, rx: 10, fill: "#222" }));
        [["rot", "#ff4136"], ["gelb", "#ffdc00"], ["grün", "#2ecc40"]].forEach(([f, farbe], i) => bild.append(svg("circle", { cx: 30, cy: 25 + i * 40, r: 16, fill: an.includes(f) ? farbe : "#4a4a4a" })));
        geraet.replaceChildren(bild);
      } else if (art === "lampe") {
        const hell = Number(wert);
        const bild = svg("svg", { viewBox: "0 0 90 110" });
        if (hell) bild.append(svg("circle", { cx: 45, cy: 42, r: 28 + 14 * hell, fill: "#ffd84d", opacity: 0.25 + 0.3 * hell }));
        bild.append(svg("circle", { cx: 45, cy: 42, r: 25, fill: hell ? "#ffd84d" : "#9a9a9a", stroke: "#444", "stroke-width": 2, "fill-opacity": hell ? 0.4 + 0.6 * hell : 1 }), svg("rect", { x: 34, y: 66, width: 22, height: 24, rx: 4, fill: "#555" }));
        geraet.replaceChildren(bild);
      } else geraet.textContent = wert ?? art;
    }

    zeige() {
      const { zustaende, folge } = this.stand;
      const lauf = this.laufe(folge);
      const letzter = lauf.schritte.at(-1);
      this.zeichne(lauf.ort, lauf.haengt === undefined ? letzter : null);
      const name = zustaende[lauf.ort].name;
      if (!this.$(".geraet").hidden) this.zeigeGeraet(name);
      this.$(".jetzt").textContent = lauf.haengt !== undefined
        ? `Kein Übergang: In „${name}“ ist nicht festgelegt, was bei „${this.eingaben[lauf.haengt]}“ passiert.`
        : `Zustand: ${name}${letzter?.aktion ? ` · Aktion: ${letzter.aktion}` : ""}`;
      this.$(".spur").textContent = folge.length
        ? `Weg: ${zustaende[this.stand.start].name}${lauf.schritte.map((s) => ` –${this.eingaben[s.e]}→ ${zustaende[s.nach].name}`).join("")}`
        : "Weg: noch keine Eingabe";
      if (this.getestet) this.zeigeTests(true);
      const funde = this.analysiere();
      this.$(".analyse ul").replaceChildren(...(funde.length ? funde : ["Keine Lücken, keine Sackgassen, alles erreichbar. Ob der Automat das Richtige tut, zeigen nur Tests."]).map((f) => element("li", "", f)));
    }
  }

  if (!customElements.get("zustands-automat")) customElements.define("zustands-automat", ZustandsAutomat);
}
