// Krypto-Scheibe: außen das Klartextalphabet, innen das Geheimtextalphabet.
// Mit `wort` dreht sich die Scheibe nach jedem Buchstaben weiter (Vigenère).
{
  const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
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
  const saeubere = (text, maximum) => text.normalize("NFC").replace(/ß/g, "SS").toUpperCase()
    .replace(/Ä/g, "AE").replace(/Ö/g, "OE").replace(/Ü/g, "UE").replace(/[^A-Z]/g, "").slice(0, maximum);
  const wert = (z) => ALPHABET.indexOf(z);

  class KryptoScheibe extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.mitWort = this.hasAttribute("wort");
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      const schluessel = Number(this.getAttribute("schluessel") ?? 3);
      return {
        schluessel: Number.isInteger(schluessel) ? ((schluessel % 26) + 26) % 26 : 3,
        buchstabe: 0,
        text: this.getAttribute("text") ?? "GEHEIM",
        wort: this.getAttribute("wort") || "HUND",
        platz: 0,
        zurueck: this.getAttribute("richtung") === "entschluesseln",
      };
    }

    uebernimm(s) {
      const passt = [s.schluessel, s.buchstabe].every((n) => Number.isInteger(n) && n >= 0 && n < 26) &&
        typeof s.text === "string" && typeof s.wort === "string" && Number.isInteger(s.platz) && s.platz >= 0;
      if (passt) this.stand = { schluessel: s.schluessel, buchstabe: s.buchstabe, text: s.text, wort: s.wort, platz: s.platz, zurueck: s.zurueck === true };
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
        console.warn("krypto-scheibe: Stand nicht lesbar", fehler);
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
          console.warn("krypto-scheibe: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    baue() {
      const ring = (radius, klasse) => [...ALPHABET].map((z, i) => {
        const w = (i * 360) / 26;
        return `<g class="${klasse}" data-i="${i}" transform="rotate(${w}) translate(0 ${-radius})"><circle r="13"></circle><text dy="6">${z}</text></g>`;
      }).join("");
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
          .haelften { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 18px; align-items: center; }
          @container (max-width: 640px) { .haelften { grid-template-columns: minmax(0, 1fr); } svg { max-width: 340px; margin: auto; } }
          svg { display: block; width: 100%; height: auto; }
          .aussen { fill: var(--grund); stroke: var(--color-text, black); stroke-width: 1.5; }
          .innen { fill: color-mix(in srgb, var(--stark) 22%, var(--grund)); stroke: var(--color-text, black); stroke-width: 1.5; }
          text { fill: var(--color-text, black); font: bold 17px monospace; text-anchor: middle; }
          g circle { fill: transparent; }
          g.k { cursor: pointer; }
          g.an circle { fill: var(--stark); } g.an text { fill: var(--grund); }
          .dreh { transition: transform .35s; }
          @media (prefers-reduced-motion: reduce) { .dreh { transition: none; } }
          .rechts { display: grid; gap: 12px; }
          .paar { font: bold 1.3rem monospace; }
          label { font-weight: bold; }
          input { width: 100%; font-family: monospace; }
          .breit { overflow-x: auto; }
          table { border-collapse: collapse; font-family: monospace; font-size: 1.05rem; }
          th, td { min-width: 30px; padding: 4px 6px; border: 1px solid var(--linie); text-align: center; }
          th { font-family: sans-serif; font-size: .85rem; text-align: left; position: sticky; left: 0; background: var(--color-nav, #f5f5f5); }
          td.an { background: var(--stark); color: var(--grund); font-weight: bold; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <div class="haelften">
            <svg viewBox="-170 -170 340 340" role="img">
              <circle class="aussen" r="166"></circle>${ring(148, "k")}
              <g class="dreh"><circle class="innen" r="129"></circle>${ring(112, "g")}<circle class="aussen" r="92"></circle></g>
              <text class="mitte" dy="-6"></text><text class="mitte2" dy="18" style="font-size:14px"></text>
            </svg>
            <div class="rechts"></div>
          </div>
          <div class="breit" tabindex="0" role="region" aria-label="Verschlüsselung Buchstabe für Buchstabe"></div>
        </div>`;
      this.$ = (a) => this.shadowRoot.querySelector(a);
      this.$(".titel").textContent = this.getAttribute("titel") ?? (this.mitWort ? "Scheibe mit Schlüsselwort" : "Caesar-Scheibe");
      this.shadowRoot.querySelectorAll("g.k").forEach((g) => g.addEventListener("click", () => {
        if (!this.mitWort) this.aendere({ buchstabe: Number(g.dataset.i) });
      }));
      const rechts = this.$(".rechts");
      this.paar = element("output", "paar");
      if (this.mitWort) {
        const richtung = element("div", "reihe");
        this.hin = knopf("Verschlüsseln", () => this.aendere({ zurueck: false, platz: 0 }));
        this.her = knopf("Entschlüsseln", () => this.aendere({ zurueck: true, platz: 0 }));
        richtung.append(this.hin, this.her);
        this.felder = ["text", "wort"].map((name) => {
          const zeile = element("div");
          const marke = element("label", "", name === "text" ? "Text" : "Schlüsselwort");
          const feld = element("input");
          feld.id = marke.htmlFor = name;
          feld.spellcheck = false;
          feld.autocomplete = "off";
          feld.maxLength = name === "text" ? 60 : 12;
          feld.addEventListener("input", () => this.aendere({ [name]: feld.value, platz: 0 }));
          zeile.append(marke, feld);
          return { zeile, feld, name };
        });
        const schritte = element("div", "reihe");
        this.zurueckKnopf = knopf("◀ zurück", () => this.aendere({ platz: this.stand.platz - 1 }));
        this.weiterKnopf = knopf("weiter ▶", () => this.aendere({ platz: this.stand.platz + 1 }), "haupt");
        schritte.append(this.zurueckKnopf, this.weiterKnopf, knopf("Zurücksetzen", () => this.aendere(this.anfang())));
        rechts.append(richtung, ...this.felder.map((f) => f.zeile), schritte, this.paar);
      } else {
        const drehen = element("div", "reihe");
        drehen.append(
          knopf("◀ drehen", () => this.aendere({ schluessel: (this.stand.schluessel + 25) % 26 })),
          knopf("drehen ▶", () => this.aendere({ schluessel: (this.stand.schluessel + 1) % 26 })),
        );
        const wahl = element("div");
        const marke = element("label", "", "Klartextbuchstabe (außen)");
        this.auswahl = element("select");
        this.auswahl.id = marke.htmlFor = "wahl";
        this.auswahl.append(...[...ALPHABET].map((z, i) => new Option(z, i)));
        this.auswahl.addEventListener("change", () => this.aendere({ buchstabe: Number(this.auswahl.value) }));
        wahl.append(marke, element("br"), this.auswahl);
        rechts.append(drehen, wahl, this.paar, knopf("Zurücksetzen", () => this.aendere(this.anfang())));
      }
    }

    aendere(neu) {
      Object.assign(this.stand, neu);
      this.zeige();
      this.speichere();
    }

    zeige() {
      const s = this.stand;
      let schluessel = s.schluessel;
      let klar = s.buchstabe;
      this.$(".breit").hidden = !this.mitWort;
      if (this.mitWort) {
        const text = saeubere(s.text, 60);
        const wort = saeubere(s.wort, 12);
        const fertig = !text || !wort;
        s.platz = Math.min(s.platz, Math.max(0, text.length - 1));
        const paare = [...text].map((z, i) => {
          const k = fertig ? 0 : wert(wort[i % wort.length]);
          const anderes = ALPHABET[(wert(z) + (s.zurueck ? 26 - k : k)) % 26];
          return { k, eingabe: z, ausgabe: anderes, klar: s.zurueck ? anderes : z, geheim: s.zurueck ? z : anderes };
        });
        const jetzt = paare[s.platz];
        schluessel = jetzt?.k ?? 0;
        klar = jetzt ? wert(jetzt.klar) : 0;
        this.felder.forEach(({ feld, name }) => { if (feld.value !== s[name]) feld.value = s[name]; });
        this.hin.setAttribute("aria-pressed", String(!s.zurueck));
        this.her.setAttribute("aria-pressed", String(s.zurueck));
        this.zurueckKnopf.disabled = s.platz <= 0;
        this.weiterKnopf.disabled = fertig || s.platz >= text.length - 1;
        this.paar.textContent = fertig ? "Gib Text und Schlüsselwort ein."
          : `Schlüssel ${ALPHABET[jetzt.k]} = ${jetzt.k}: ${jetzt.eingabe} → ${jetzt.ausgabe}`;
        const tabelle = element("table");
        const zeile = (name, zeichen) => {
          const tr = element("tr");
          const th = element("th", "", name);
          th.scope = "row";
          tr.append(th, ...paare.map((p, i) => element("td", i === s.platz ? "an" : "", zeichen(p, i))));
          return tr;
        };
        if (!fertig) {
          tabelle.append(
            zeile(s.zurueck ? "Geheimtext" : "Klartext", (p) => p.eingabe),
            zeile("Schlüsselwort", (p) => ALPHABET[p.k]),
            zeile(s.zurueck ? "Klartext" : "Geheimtext", (p, i) => (i <= s.platz ? p.ausgabe : "·")),
          );
        }
        this.$(".breit").replaceChildren(tabelle);
      } else {
        this.auswahl.value = String(klar);
        this.paar.textContent = `Schlüssel ${schluessel}: ${ALPHABET[klar]} → ${ALPHABET[(klar + schluessel) % 26]}`;
      }
      const geheim = (klar + schluessel) % 26;
      // Die innere Scheibe dreht sich auf dem kürzeren Weg.
      const ziel = (-schluessel * 360) / 26;
      this.winkel = this.winkel === undefined ? ziel : ziel + 360 * Math.round((this.winkel - ziel) / 360);
      this.$(".dreh").style.transform = `rotate(${this.winkel}deg)`;
      this.shadowRoot.querySelectorAll("g.k").forEach((g) => g.classList.toggle("an", Number(g.dataset.i) === klar));
      this.shadowRoot.querySelectorAll("g.g").forEach((g) => g.classList.toggle("an", Number(g.dataset.i) === geheim));
      this.$(".mitte").textContent = `Schlüssel ${schluessel}`;
      this.$(".mitte2").textContent = `A → ${ALPHABET[schluessel]}`;
      this.$("svg").setAttribute("aria-label", `Außen ${ALPHABET[klar]} steht über innen ${ALPHABET[geheim]}. Schlüssel ${schluessel}.`);
    }
  }

  if (!customElements.get("krypto-scheibe")) customElements.define("krypto-scheibe", KryptoScheibe);
}
