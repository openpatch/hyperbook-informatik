// Grafik-Vergleich: dasselbe Bild als Pixelgrafik und als Vektorgrafik vergrößern.
// Der Speicherbedarf beider Fassungen läuft mit.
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
  // Formen auf einer Fläche von 100 mal 100, die letzte liegt oben.
  const MOTIVE = {
    boot: [
      { form: "rect", x: 0, y: 0, width: 100, height: 100, fill: "#bfe3ff" },
      { form: "circle", cx: 78, cy: 22, r: 12, fill: "#ffcc33" },
      { form: "polygon", points: "48,14 48,62 18,62", fill: "#e4572e" },
      { form: "polygon", points: "52,24 52,62 76,62", fill: "#ffffff" },
      { form: "polygon", points: "14,66 86,66 74,82 26,82", fill: "#6b3e1f" },
      { form: "rect", x: 0, y: 80, width: 100, height: 20, fill: "#1f6fb2" },
    ],
    gesicht: [
      { form: "circle", cx: 50, cy: 50, r: 46, fill: "#ffd84d" },
      { form: "circle", cx: 34, cy: 40, r: 7, fill: "#333333" },
      { form: "circle", cx: 66, cy: 40, r: 7, fill: "#333333" },
      { form: "polygon", points: "28,60 72,60 60,76 40,76", fill: "#b3261e" },
    ],
  };
  const alsText = (formen) => [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">`,
    ...formen.map(({ form, ...werte }) => `  <${form} ${Object.entries(werte).map(([k, v]) => `${k}="${v}"`).join(" ")}/>`),
    "</svg>",
  ].join("\n");
  function trifft(f, x, y) {
    if (f.form === "rect") return x >= f.x && x < f.x + f.width && y >= f.y && y < f.y + f.height;
    if (f.form === "circle") return Math.hypot(x - f.cx, y - f.cy) <= f.r;
    const p = f.points.split(" ").map((s) => s.split(",").map(Number));
    let drin = false;
    p.forEach(([ax, ay], i) => {
      const [bx, by] = p[(i + 1) % p.length];
      if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) drin = !drin;
    });
    return drin;
  }
  const zahl = (n) => n.toLocaleString("de-DE");
  const STUFEN = [8, 16, 32, 64, 128, 256];

  class GrafikVergleich extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.formen = MOTIVE[this.getAttribute("motiv")] ?? MOTIVE.boot;
      this.quelltext = alsText(this.formen);
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      const pixel = Number(this.getAttribute("pixel"));
      return { pixel: STUFEN.includes(pixel) ? pixel : 32, zoom: 1 };
    }

    uebernimm({ pixel, zoom }) {
      if (STUFEN.includes(pixel) && zoom >= 1 && zoom <= 16) this.stand = { pixel, zoom };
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
        console.warn("grafik-vergleich: Stand nicht lesbar", fehler);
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
          console.warn("grafik-vergleich: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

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
          .haelften { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
          figure { margin: 0; display: grid; gap: 6px; align-content: start; }
          .fenster { aspect-ratio: 1; overflow: hidden; border: 2px solid var(--color-text, black); background: white; }
          canvas, .fenster svg { display: block; width: 100%; height: 100%; }
          canvas { image-rendering: pixelated; }
          label { display: grid; gap: 4px; font-weight: bold; }
          input[type="range"] { width: 100%; padding: 0; accent-color: var(--stark); }
          .speicher { line-height: 1.45; overflow-wrap: anywhere; }
          pre { margin: 0; padding: 10px; overflow-x: auto; border: 1px solid var(--linie); border-radius: 6px; background: var(--grund); font-size: .9rem; }
          summary { min-height: 40px; cursor: pointer; font-weight: bold; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <div class="haelften">
            <figure><div class="marke">Pixelgrafik</div><div class="fenster"><canvas role="img" aria-label="Das Bild als Pixelgrafik"></canvas></div><p class="speicher p"></p></figure>
            <figure><div class="marke">Vektorgrafik</div><div class="fenster v"></div><p class="speicher q"></p></figure>
          </div>
          <label><span class="zoomtext"></span><input type="range" class="zoom" min="0" max="4" step="0.25"></label>
          <label><span class="pixeltext"></span><input type="range" class="pixel" min="0" max="5" step="1"></label>
          <details><summary>Quelltext der Vektorgrafik</summary><pre tabindex="0"></pre></details>
        </div>`;
      this.$ = (a) => this.shadowRoot.querySelector(a);
      this.$(".titel").textContent = this.getAttribute("titel") ?? "Pixel oder Vektor?";
      this.$("pre").textContent = this.quelltext;
      this.$(".v").innerHTML = this.quelltext; // eigener, fester Text
      this.$(".v svg").setAttribute("role", "img");
      this.$(".v svg").setAttribute("aria-label", "Das Bild als Vektorgrafik");
      this.$(".zoom").addEventListener("input", (e) => this.aendere({ zoom: 2 ** Number(e.target.value) }));
      this.$(".pixel").addEventListener("input", (e) => this.aendere({ pixel: STUFEN[Number(e.target.value)] }));
    }

    aendere(neu) {
      Object.assign(this.stand, neu);
      this.zeige();
      this.speichere();
    }

    zeige() {
      const { pixel, zoom } = this.stand;
      this.$(".zoom").value = Math.log2(zoom);
      this.$(".pixel").value = STUFEN.indexOf(pixel);
      this.$(".zoomtext").textContent = `Vergrößerung: ${zahl(Math.round(zoom * 10) / 10)}-fach`;
      this.$(".pixeltext").textContent = `Auflösung der Pixelgrafik: ${pixel} × ${pixel} Pixel`;
      const c = this.$("canvas");
      if (c.width !== pixel || !this.gemalt) {
        c.width = c.height = pixel;
        const stift = c.getContext("2d");
        const s = 100 / pixel;
        for (let y = 0; y < pixel; y++) for (let x = 0; x < pixel; x++) {
          stift.fillStyle = this.formen.findLast((f) => trifft(f, (x + 0.5) * s, (y + 0.5) * s))?.fill ?? "#ffffff";
          stift.fillRect(x, y, 1, 1);
        }
        this.gemalt = true;
      }
      // Beide Bilder zeigen denselben Ausschnitt um den Punkt (62, 40).
      const [mx, my] = [62, 40];
      const breit = 100 / zoom;
      const [x, y] = [mx, my].map((m) => Math.max(0, Math.min(100 - breit, m - breit / 2)));
      this.$(".v svg").setAttribute("viewBox", `${x} ${y} ${breit} ${breit}`);
      c.style.transformOrigin = "0 0";
      c.style.transform = `scale(${zoom}) translate(${-x}%, ${-y}%)`;
      const bytes = pixel * pixel * 3;
      this.$(".p").textContent = `${pixel} · ${pixel} Pixel · 3 Byte = ${zahl(bytes)} Byte`;
      this.$(".q").textContent = `${zahl(new TextEncoder().encode(this.quelltext).length)} Byte Text, egal wie groß`;
    }
  }

  if (!customElements.get("grafik-vergleich")) customElements.define("grafik-vergleich", GrafikVergleich);
}
