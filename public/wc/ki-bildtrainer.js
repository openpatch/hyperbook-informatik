// KI-Bildtrainer: kleine Bilder aus 8 mal 8 Pixeln zeichnen, benennen und damit
// ein Modell trainieren. Alles rechnet im Browser, ohne Kamera und ohne Internet.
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
  const N = 8;
  const FARBEN = ["#2563eb", "#c2410c", "#7e22ce"];
  const FORMEN = {
    Kreis: [".###.", "#...#", "#...#", "#...#", ".###."],
    Kreuz: ["#...#", ".#.#.", "..#..", ".#.#.", "#...#"],
    Pfeil: ["..#..", ".###.", "#.#.#", "..#..", "..#.."],
  };
  const male = (form, x, y) => {
    const p = Array(N * N).fill(0);
    FORMEN[form].forEach((zeile, j) => [...zeile].forEach((z, i) => { if (z === "#") p[(y + j) * N + x + i] = 1; }));
    return p;
  };
  const orte = (bedingung) => Array.from({ length: 16 }, (_, i) => [i % 4, Math.floor(i / 4)]).filter(([x, y]) => bedingung(x, y));
  const VORLAGEN = {
    // Beide Formen kommen überall vor.
    gemischt: () => orte(() => true),
    // Jede Form kommt nur auf ihrer eigenen Seite vor.
    schief: (k, i) => orte((x) => (i % 2 ? x === 3 : x === 0)),
    leer: () => [],
  };

  // Testbilder: an zwölf Stellen, jedes mit einem Klecks, damit keines im Training vorkam.
  const testbild = (form, x, y, k) => {
    const p = male(form, x, y);
    const i = (x * 13 + y * 29 + k * 7) % (N * N);
    p[i] = 1 - p[i];
    return p;
  };

  // Ein Neuron je Klasse (Softmax). Gleiche Bilder ergeben immer dasselbe Modell.
  function trainiere(bilder, klassen) {
    const g = Array.from({ length: klassen }, () => new Float64Array(N * N + 1));
    for (let runde = 0; runde < 400; runde++) {
      const a = g.map(() => new Float64Array(N * N + 1));
      for (const { p, k } of bilder) {
        const w = rate(g, p);
        for (let c = 0; c < klassen; c++) {
          const f = w[c] - (c === k ? 1 : 0);
          for (let i = 0; i < N * N; i++) if (p[i]) a[c][i] += f;
          a[c][N * N] += f;
        }
      }
      g.forEach((z, c) => z.forEach((_, i) => { z[i] -= 0.5 * (a[c][i] / bilder.length + 0.002 * z[i]); }));
    }
    return g;
  }
  function rate(g, p) {
    const s = g.map((z) => z.reduce((summe, w, i) => summe + (i === N * N ? w : w * p[i]), 0));
    const m = Math.max(...s);
    const e = s.map((x) => Math.exp(x - m));
    const summe = e.reduce((x, y) => x + y, 0);
    return e.map((x) => x / summe);
  }

  class KiBildtrainer extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.eigene = this.hasAttribute("eigene");
      this.namen = (this.getAttribute("klassen") ?? "Kreis|Kreuz").split("|").map((k) => k.trim()).filter(Boolean).slice(0, 3);
      this.mitTest = !this.eigene && this.namen.every((n) => FORMEN[n]);
      this.testbilder = this.mitTest ? this.namen.flatMap((n, k) => orte((x, y) => (x + y) % 4 !== 3).map(([x, y]) => ({ p: testbild(n, x, y, k), k }))) : [];
      this.zeichnung = Array(N * N).fill(0);
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      const vorlage = VORLAGEN[this.getAttribute("vorlage")] ?? VORLAGEN.leer;
      const bilder = this.mitTest ? this.namen.flatMap((n, k) => vorlage(n, k).map(([x, y]) => ({ p: male(n, x, y), k }))) : [];
      return { namen: this.namen, bilder, trainiert: false };
    }

    uebernimm({ namen, bilder, trainiert }) {
      const passt = Array.isArray(namen) && namen.length === this.namen.length && Array.isArray(bilder) && bilder.length <= 120 &&
        bilder.every((b) => typeof b.p === "string" && /^[01]{64}$/.test(b.p) && b.k >= 0 && b.k < namen.length);
      if (!passt) return;
      this.stand = { namen: this.eigene ? namen.map(String) : this.namen, bilder: bilder.map((b) => ({ k: b.k, p: [...b.p].map(Number) })), trainiert: trainiert === true };
      if (this.stand.trainiert && bilder.length) this.modell = trainiere(this.stand.bilder, namen.length);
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
        console.warn("ki-bildtrainer: Stand nicht lesbar", fehler);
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
          console.warn("ki-bildtrainer: Stand nicht gespeichert", fehler);
        }
      }, 300);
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
          .haelften { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 18px; align-items: start; }
          @container (max-width: 600px) { .haelften { grid-template-columns: minmax(0, 1fr); } }
          .leinwand { display: grid; grid-template-columns: repeat(8, 1fr); width: 100%; max-width: 250px; aspect-ratio: 1; border: 2px solid var(--color-text, black); touch-action: none; }
          .leinwand button { min-height: 0; padding: 0; border: 1px solid var(--linie); border-radius: 0; background: white; }
          .leinwand button[aria-pressed="true"] { background: #111; }
          .klasse { display: grid; gap: 6px; padding: 8px; border: 1px solid var(--linie); border-left: 6px solid var(--f); border-radius: 6px; background: var(--grund); }
          .klassen { display: grid; gap: 8px; }
          .bilder { display: flex; flex-wrap: wrap; gap: 4px; }
          .bilder button { min-height: 0; padding: 0; line-height: 0; border: 2px solid var(--linie); border-radius: 4px; background: white; }
          .bilder .falsch { border: 3px solid #d3392f; } .bilder .richtig { border: 3px solid #2e8b3d; }
          canvas { width: 34px; height: 34px; image-rendering: pixelated; }
          .balken { display: grid; grid-template-columns: minmax(4rem, auto) minmax(0, 1fr) 3.5rem; gap: 8px; align-items: center; }
          .spur { height: 18px; border: 1px solid var(--linie); border-radius: 4px; background: var(--grund); overflow: hidden; }
          .spur i { display: block; height: 100%; background: var(--f); }
          .karten { display: flex; flex-wrap: wrap; gap: 14px; }
          .karten canvas { width: 120px; height: 120px; border: 1px solid var(--linie); }
          .karten figure { margin: 0; } figcaption { font-size: .9em; }
          .block { display: grid; gap: 8px; }
          details { border-top: 1px solid var(--linie); padding-top: 6px; }
          summary { min-height: 40px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: bold; }
          summary::before { content: "▸"; } details[open] > summary::before { content: "▾"; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <div class="haelften">
            <div class="block"><div class="marke">Zeichenfeld</div><div class="leinwand" role="group" aria-label="Zeichenfeld, 8 mal 8 Pixel"></div><div class="reihe loeschen"></div></div>
            <div class="block"><div class="marke">Trainingsbilder</div><div class="klassen"></div><div class="reihe training"></div></div>
          </div>
          <p class="meldung" role="status"></p>
          <div class="block urteil"><div class="marke">Was sagt das Modell zu deiner Zeichnung?</div><div class="block raten"></div></div>
          <details class="test"><summary>Mit Testbildern prüfen</summary><div class="block"><p class="quote"></p><div class="bilder"></div></div></details>
          <details class="blick"><summary>Worauf achtet das Modell?</summary><div class="block"><p>Farbige Pixel sprechen für die Klasse, graue dagegen. Je kräftiger, desto wichtiger.</p><div class="karten"></div></div></details>
        </div>`;
      this.$ = (a) => this.shadowRoot.querySelector(a);
      this.$(".titel").textContent = this.getAttribute("titel") ?? "Bildtrainer";
      this.felder = this.zeichnung.map((_, i) => {
        const k = knopf("", (e) => { if (e.detail === 0) this.male(i, 1 - this.zeichnung[i]); });
        k.setAttribute("aria-label", `Zeile ${Math.floor(i / N) + 1}, Spalte ${(i % N) + 1}`);
        k.dataset.i = i;
        return k;
      });
      const feld = this.$(".leinwand");
      feld.append(...this.felder);
      const unter = (e) => this.shadowRoot.elementFromPoint(e.clientX, e.clientY)?.dataset?.i;
      feld.addEventListener("pointerdown", (e) => {
        const i = unter(e);
        if (i === undefined) return;
        feld.setPointerCapture(e.pointerId);
        this.stift = 1 - this.zeichnung[i];
        this.male(Number(i), this.stift);
      });
      feld.addEventListener("pointermove", (e) => {
        const i = unter(e);
        if (this.stift !== undefined && i !== undefined) this.male(Number(i), this.stift);
      });
      ["pointerup", "pointercancel"].forEach((n) => feld.addEventListener(n, () => { this.stift = undefined; }));
      this.$(".loeschen").append(knopf("Feld leeren", () => { this.zeichnung.fill(0); this.zeige(); }));
      this.los = knopf("Trainieren", () => {
        this.modell = trainiere(this.stand.bilder, this.stand.namen.length);
        this.stand.trainiert = true;
        this.zeige();
        this.sichere();
      }, "haupt");
      this.$(".training").append(this.los, knopf("Zurücksetzen", () => { this.stand = this.anfang(); this.modell = null; this.zeichnung.fill(0); this.zeige(); this.sichere(); }));
      this.$(".test").hidden = !this.mitTest;
    }

    // Bilder werden als kurze Zeichenkette gespeichert.
    sichere() {
      const { stand } = this;
      this.stand = { ...stand, bilder: stand.bilder.map((b) => ({ k: b.k, p: b.p.join("") })) };
      const gespeichert = this.stand;
      this.stand = stand;
      clearTimeout(this.uhr);
      if (!this.id || !this.tabelle) return;
      this.uhr = setTimeout(() => this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, ...gespeichert }) }).catch((f) => console.warn("ki-bildtrainer: Stand nicht gespeichert", f)), 300);
    }

    male(i, wert) {
      if (this.zeichnung[i] === wert) return;
      this.zeichnung[i] = wert;
      this.zeigeZeichnung();
    }

    miniatur(p, farbe) {
      const c = element("canvas");
      c.width = c.height = N;
      const stift = c.getContext("2d");
      p.forEach((w, i) => { stift.fillStyle = farbe ? farbe(w) : w ? "#111" : "#fff"; stift.fillRect(i % N, Math.floor(i / N), 1, 1); });
      return c;
    }

    // Das Modell passt nur zu den Bildern, mit denen es trainiert wurde.
    datenGeaendert(text) {
      this.stand.trainiert = false;
      this.modell = null;
      this.zeige(text);
      this.sichere();
    }

    zeigeZeichnung() {
      this.felder.forEach((k, i) => k.setAttribute("aria-pressed", String(this.zeichnung[i] === 1)));
      const leer = !this.zeichnung.some(Boolean);
      this.hinzu?.forEach((k) => { k.disabled = leer; });
      const raten = this.$(".raten");
      if (!this.modell || leer) {
        raten.replaceChildren(element("p", "", !this.modell ? "Noch nichts. Trainiere zuerst." : "Zeichne etwas in das Feld."));
        return;
      }
      raten.replaceChildren(...rate(this.modell, this.zeichnung).map((w, k) => {
        const zeile = element("div", "balken");
        zeile.style.setProperty("--f", FARBEN[k]);
        const spur = element("div", "spur");
        const balken = element("i");
        balken.style.width = `${w * 100}%`;
        spur.append(balken);
        zeile.append(element("span", "", this.stand.namen[k]), spur, element("span", "", `${Math.round(w * 100)} %`));
        return zeile;
      }));
    }

    zeige(text) {
      const { namen, bilder } = this.stand;
      this.hinzu = [];
      this.$(".klassen").replaceChildren(...namen.map((name, k) => {
        const kasten = element("div", "klasse");
        kasten.style.setProperty("--f", FARBEN[k]);
        const kopf = element("div", "reihe");
        if (this.eigene) {
          const feld = element("input");
          feld.value = name;
          feld.maxLength = 16;
          feld.setAttribute("aria-label", `Name der Klasse ${k + 1}`);
          feld.addEventListener("change", () => { namen[k] = feld.value.trim() || namen[k]; this.zeige(); this.sichere(); });
          kopf.append(feld);
        }
        const dazu = knopf(this.eigene ? "Zeichnung hinzufügen" : `Zeichnung als „${name}“ hinzufügen`, () => {
          bilder.push({ p: [...this.zeichnung], k });
          this.zeichnung.fill(0);
          this.datenGeaendert();
        });
        this.hinzu.push(dazu);
        kopf.append(dazu);
        const galerie = element("div", "bilder");
        bilder.forEach((b, i) => {
          if (b.k !== k) return;
          const bild = knopf("", () => { bilder.splice(i, 1); this.datenGeaendert(); });
          bild.append(this.miniatur(b.p));
          bild.title = "Anklicken zum Entfernen";
          bild.setAttribute("aria-label", `Trainingsbild ${name} entfernen`);
          galerie.append(bild);
        });
        kasten.append(kopf, galerie);
        return kasten;
      }));
      const jede = namen.every((_, k) => bilder.some((b) => b.k === k));
      this.los.disabled = !jede;
      this.$(".meldung").textContent = text ?? (this.modell
        ? `Trainiert mit ${bilder.length} Bildern. Fehler auf den Trainingsbildern: ${bilder.filter((b) => this.beste(b.p) !== b.k).length}.`
        : jede ? "Bereit zum Trainieren. Ein Klick auf ein Trainingsbild entfernt es." : "Jede Klasse braucht mindestens ein Bild.");
      this.zeigeZeichnung();
      this.$(".quote").textContent = "Trainiere zuerst.";
      this.$(".test .bilder").replaceChildren();
      this.$(".karten").replaceChildren();
      if (!this.modell) return;
      const urteile = this.testbilder.map((b) => ({ ...b, gut: this.beste(b.p) === b.k }));
      const gut = urteile.filter((u) => u.gut).length;
      this.$(".quote").textContent = `${gut} von ${urteile.length} Testbildern sind richtig erkannt. Rot umrandete Bilder hält das Modell für etwas anderes. Ein Klick lädt ein Testbild in das Zeichenfeld.`;
      this.$(".test .bilder").append(...urteile.map((u) => {
        const bild = knopf("", () => { this.zeichnung = [...u.p]; this.zeigeZeichnung(); }, u.gut ? "richtig" : "falsch");
        bild.append(this.miniatur(u.p));
        bild.setAttribute("aria-label", `${namen[u.k]}, ${u.gut ? "richtig" : "falsch"} erkannt`);
        return bild;
      }));
      const groesste = Math.max(...this.modell.flatMap((z) => [...z.slice(0, N * N)].map(Math.abs)), 1e-9);
      this.$(".karten").append(...this.modell.map((z, k) => {
        const figur = element("figure");
        const farbe = (w) => `color-mix(in srgb, ${w > 0 ? FARBEN[k] : "#777"} ${Math.round((Math.abs(w) / groesste) * 100)}%, white)`;
        const mischen = (w) => { const f = farbe(w); return CSS.supports("color", f) ? f : "white"; };
        figur.append(this.miniatur([...z.slice(0, N * N)], mischen), element("figcaption", "", namen[k]));
        return figur;
      }));
    }

    beste(p) {
      const w = rate(this.modell, p);
      return w.indexOf(Math.max(...w));
    }
  }

  if (!customElements.get("ki-bildtrainer")) customElements.define("ki-bildtrainer", KiBildtrainer);
}
