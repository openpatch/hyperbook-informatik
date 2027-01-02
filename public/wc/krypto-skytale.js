// Krypto-Skytale: ein Band um einen Stab wickeln. Der Umfang des Stabs (wie viele
// Buchstaben einmal herum passen) ist der Schlüssel.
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
  const saeubere = (text) => text.normalize("NFC").replace(/ß/g, "SS").toUpperCase()
    .replace(/Ä/g, "AE").replace(/Ö/g, "OE").replace(/Ü/g, "UE").replace(/[^A-Z]/g, "").slice(0, 60);

  class KryptoSkytale extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.maximum = Math.min(12, Math.max(3, Number(this.getAttribute("max")) || 8));
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      return {
        text: this.getAttribute("text") ?? "TREFFEN AM ALTEN TURM",
        umfang: Math.min(this.maximum, Math.max(1, Number(this.getAttribute("umfang")) || 4)),
        zurueck: this.getAttribute("richtung") === "entschluesseln",
      };
    }

    uebernimm({ text, umfang, zurueck }) {
      if (typeof text === "string" && Number.isInteger(umfang) && umfang >= 1 && umfang <= this.maximum) {
        this.stand = { text, umfang, zurueck: zurueck === true };
      }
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
        console.warn("krypto-skytale: Stand nicht lesbar", fehler);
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
          console.warn("krypto-skytale: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    // Zeilen laufen am Stab entlang, das Band läuft in Spalten um ihn herum.
    // felder[zeile][spalte] ist { zeichen, platz }; platz zählt auf dem Band.
    wickle() {
      const { umfang, zurueck } = this.stand;
      let text = saeubere(this.stand.text);
      const spalten = Math.ceil(text.length / umfang);
      const gefuellt = spalten * umfang - text.length;
      text += "X".repeat(gefuellt);
      const felder = Array.from({ length: umfang }, (_, z) => Array.from({ length: spalten }, (_, s) => {
        const platz = s * umfang + z;
        return { zeichen: text[zurueck ? platz : z * spalten + s], platz };
      }));
      const band = Array.from({ length: spalten * umfang }, (_, i) => felder[i % umfang][Math.floor(i / umfang)].zeichen).join("");
      return { felder, band, gelesen: felder.map((z) => z.map((f) => f.zeichen).join("")).join(""), gefuellt };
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
          input.text { width: 100%; font-family: monospace; }
          label { display: block; font-weight: bold; margin-bottom: 4px; }
          .umfang { min-width: 9rem; text-align: center; font-weight: bold; }
          .rolle { overflow-x: auto; padding: 4px; }
          .stab { display: flex; align-items: stretch; width: max-content; min-width: 100%; }
          .ende { flex: 1 0 22px; margin: 6px 0; background: linear-gradient(#7a4d1d, #d9a566 35%, #b07a3b 70%, #5b3711); }
          .ende.links { border-radius: 14px 0 0 14px; } .ende.rechts { border-radius: 0 14px 14px 0; }
          .bandspalte { display: grid; border-left: 2px solid #8a6a3a; transform: skewY(-3deg); background: linear-gradient(#c9ab78, #fff3d6 40%, #fbe7bd 70%, #b8975f); }
          .feld { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; min-height: 0; border: 0; border-radius: 0; background: none; color: #1b1206; font: bold 1.15rem monospace; }
          .feld.an { background: #1b1206; color: #fff3d6; }
          .band { display: flex; width: max-content; background: #fbe7bd; border: 1px solid #8a6a3a; }
          .band .feld { width: 26px; height: 32px; font-size: 1rem; }
          .band .feld.neu { border-left: 2px solid #8a6a3a; }
          output { display: block; padding: 8px; border: 2px solid var(--stark); border-radius: 6px; background: var(--grund); font-family: monospace; font-size: 1.05rem; overflow-wrap: anywhere; min-height: 40px; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <div class="reihe richtung" role="group" aria-label="Richtung"></div>
          <div><label for="t"></label><input id="t" class="text" spellcheck="false" autocomplete="off" autocapitalize="characters" maxlength="90"></div>
          <div class="reihe stellen" role="group" aria-label="Umfang des Stabs"></div>
          <div class="rolle" tabindex="0" role="region" aria-label="Stab mit Band"><div class="stab"></div></div>
          <div><div class="marke">Das Band, abgewickelt</div><div class="rolle" tabindex="0" role="region" aria-label="Abgewickeltes Band"><div class="band"></div></div></div>
          <div><div class="marke ergebnis"></div><output></output></div>
          <p class="hinweis" role="status"></p>
          <div class="reihe unten"></div>
        </div>`;
      this.$ = (a) => this.shadowRoot.querySelector(a);
      this.$(".titel").textContent = this.getAttribute("titel") ?? "Skytale";
      this.hin = knopf("Verschlüsseln", () => this.aendere({ zurueck: false }));
      this.her = knopf("Entschlüsseln", () => this.aendere({ zurueck: true }));
      this.$(".richtung").append(this.hin, this.her);
      this.$("input").addEventListener("input", (e) => this.aendere({ text: e.target.value }));
      this.duenner = knopf("dünner", () => this.aendere({ umfang: this.stand.umfang - 1 }));
      this.dicker = knopf("dicker", () => this.aendere({ umfang: this.stand.umfang + 1 }));
      this.anzeige = element("span", "umfang");
      this.$(".stellen").append(this.duenner, this.anzeige, this.dicker);
      this.$(".unten").append(
        knopf("Ergebnis übernehmen und Richtung wechseln", () => {
          const { band, gelesen } = this.wickle();
          this.aendere({ text: this.stand.zurueck ? gelesen : band, zurueck: !this.stand.zurueck });
        }),
        knopf("Zurücksetzen", () => this.aendere(this.anfang())),
      );
    }

    aendere(neu) {
      Object.assign(this.stand, neu);
      this.zeige();
      this.speichere();
    }

    markiere(platz) {
      this.shadowRoot.querySelectorAll(".feld").forEach((f) => f.classList.toggle("an", Number(f.dataset.platz) === platz));
    }

    zeige() {
      const { umfang, zurueck, text } = this.stand;
      const { felder, band, gelesen, gefuellt } = this.wickle();
      if (this.$("input").value !== text) this.$("input").value = text;
      this.$("label").textContent = zurueck ? "Geheimtext auf dem Band" : "Klartext";
      this.hin.setAttribute("aria-pressed", String(!zurueck));
      this.her.setAttribute("aria-pressed", String(zurueck));
      this.duenner.disabled = umfang <= 1;
      this.dicker.disabled = umfang >= this.maximum;
      this.anzeige.textContent = `Umfang: ${umfang}`;
      const feld = (zeichen, platz, neu) => {
        const f = knopf(zeichen, () => this.markiere(platz), neu ? "feld neu" : "feld");
        f.dataset.platz = platz;
        f.setAttribute("aria-label", `${zeichen}, Platz ${platz + 1} auf dem Band`);
        f.addEventListener("pointerenter", () => this.markiere(platz));
        return f;
      };
      const spalten = (felder[0] ?? []).map((_, s) => {
        const spalte = element("div", "bandspalte");
        spalte.append(...felder.map((zeile) => feld(zeile[s].zeichen, zeile[s].platz)));
        return spalte;
      });
      this.$(".stab").replaceChildren(element("div", "ende links"), ...spalten, element("div", "ende rechts"));
      this.$(".band").replaceChildren(...[...band].map((z, i) => feld(z, i, i % umfang === 0)));
      this.$(".ergebnis").textContent = zurueck ? "Am Stab entlang gelesen" : "Geheimtext";
      this.$("output").textContent = zurueck ? gelesen : band;
      this.$(".hinweis").textContent = !band ? "Gib einen Text aus Buchstaben ein."
        : umfang === 1 ? "Bei Umfang 1 bleibt der Text unverändert."
          : gefuellt ? `Damit das Band genau passt, wurde am Ende ${gefuellt === 1 ? "ein X" : `${gefuellt}-mal X`} ergänzt.` : "";
    }
  }

  if (!customElements.get("krypto-skytale")) customElements.define("krypto-skytale", KryptoSkytale);
}
