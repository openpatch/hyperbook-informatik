// Sortier-Karten: Aussagen oder Beispiele in Kategorien einordnen, per Antippen,
// Ziehen oder Tastatur. Mit `offen` gibt es keine richtige Lösung.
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
  const teile = (text, trenner) => (text ?? "").split(trenner).map((t) => t.trim()).filter(Boolean);

  class SortierKarten extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.offen = this.hasAttribute("offen");
      this.kategorien = teile(this.getAttribute("kategorien"), "|");
      // Karte: "Text => Kategorie + Kategorie => Begründung"
      this.karten = teile(this.getAttribute("karten"), ";;").map((k) => {
        const [text, richtig, grund] = k.split("=>").map((t) => t.trim());
        const orte = teile(richtig, " + ").map((r) => this.kategorien.indexOf(r));
        if (!this.offen && (!orte.length || orte.includes(-1))) console.warn("sortier-karten: unbekannte Kategorie", k);
        return { text, orte, grund };
      });
      this.gewaehlt = null;
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      return { orte: this.karten.map(() => -1), geprueft: false };
    }

    uebernimm({ orte, geprueft }) {
      const passt = Array.isArray(orte) && orte.length === this.karten.length &&
        orte.every((o) => Number.isInteger(o) && o >= -1 && o < this.kategorien.length);
      if (passt) this.stand = { orte, geprueft: geprueft === true && !this.offen };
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
        console.warn("sortier-karten: Stand nicht lesbar", fehler);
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
          console.warn("sortier-karten: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    // --- Bedienung ------------------------------------------------------
    lege(karte, ort) {
      if (karte === null) return;
      this.stand.orte[karte] = ort;
      this.stand.geprueft = false;
      this.gewaehlt = null;
      this.zeige();
      this.speichere();
      // Der Tastaturfokus wandert zur nächsten Karte, die noch keinen Platz hat.
      (this.shadowRoot.querySelector(".vorrat .karte") ?? this.pruefKnopf).focus({ preventScroll: true });
    }

    waehle(karte) {
      this.gewaehlt = this.gewaehlt === karte ? null : karte;
      this.zeige();
      this.shadowRoot.querySelector(`[data-karte="${karte}"]`)?.focus({ preventScroll: true });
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
          .vorrat { display: flex; flex-wrap: wrap; gap: 8px; min-height: 20px; }
          .spalten { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 10px; }
          .spalte { display: flex; flex-direction: column; gap: 8px; padding: 8px; border: 2px dashed var(--linie); border-radius: 8px; min-height: 110px; }
          .spalte.ziel { border-color: var(--color-text, black); }
          .kopf { width: 100%; font-weight: bold; }
          .karte { text-align: left; line-height: 1.35; touch-action: manipulation; }
          .spalte .karte { width: 100%; }
          .karte .zeichen { font-weight: bold; }
          .grund { display: block; margin-top: 4px; font-size: .9em; font-weight: normal; }
          .richtig { border: 2px solid #2e8b3d; } .falsch { border: 2px dashed #d3392f; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <p class="anleitung"></p>
          <div class="vorrat" role="group" aria-label="Karten ohne Platz"></div>
          <div class="spalten"></div>
          <div class="reihe unten"></div>
          <p class="meldung" role="status"></p>
        </div>`;
      this.$ = (a) => this.shadowRoot.querySelector(a);
      this.$(".titel").textContent = this.getAttribute("titel") ?? "Ordne zu";
      this.$(".anleitung").textContent = "Wähle eine Karte und danach die Überschrift, unter die sie gehört. Ziehen geht auch.";
      this.pruefKnopf = knopf("Prüfen", () => { this.stand.geprueft = true; this.gewaehlt = null; this.zeige(); this.speichere(); }, "haupt");
      this.pruefKnopf.hidden = this.offen;
      this.$(".unten").append(this.pruefKnopf, knopf("Neu beginnen", () => { this.stand = this.anfang(); this.gewaehlt = null; this.zeige(); this.speichere(); }));
      this.spalten = this.kategorien.map((name, ort) => {
        const spalte = element("div", "spalte");
        const kopf = knopf(name, () => this.lege(this.gewaehlt, ort), "kopf");
        spalte.append(kopf);
        this.empfaengt(spalte, ort);
        return { spalte, kopf, name };
      });
      this.$(".spalten").append(...this.spalten.map((s) => s.spalte));
      this.empfaengt(this.$(".vorrat"), -1);
    }

    empfaengt(feld, ort) {
      feld.addEventListener("dragover", (e) => { if (this.gezogen !== undefined) { e.preventDefault(); feld.classList.add("ziel"); } });
      feld.addEventListener("dragleave", () => feld.classList.remove("ziel"));
      feld.addEventListener("drop", (e) => {
        e.preventDefault();
        feld.classList.remove("ziel");
        if (this.gezogen !== undefined) this.lege(this.gezogen, ort);
        this.gezogen = undefined;
      });
    }

    zeigeKarte(i) {
      const { text, orte, grund } = this.karten[i];
      const k = knopf("", () => this.waehle(i), "karte");
      k.dataset.karte = i;
      k.draggable = true;
      k.setAttribute("aria-pressed", String(this.gewaehlt === i));
      k.addEventListener("dragstart", (e) => { this.gezogen = i; e.dataTransfer.setData("text/plain", text); });
      k.addEventListener("dragend", () => { this.gezogen = undefined; });
      const ort = this.stand.orte[i];
      if (this.stand.geprueft && ort >= 0) {
        const gut = orte.includes(ort);
        k.classList.add(gut ? "richtig" : "falsch");
        k.append(element("span", "zeichen", gut ? "✓ richtig: " : "✗ noch nicht: "), text);
        if (gut && grund) k.append(element("span", "grund", grund));
      } else k.append(text);
      return k;
    }

    zeige() {
      const { orte, geprueft } = this.stand;
      this.$(".vorrat").replaceChildren(...orte.flatMap((o, i) => (o < 0 ? [this.zeigeKarte(i)] : [])));
      this.spalten.forEach(({ spalte, kopf, name }, ort) => {
        const karten = orte.flatMap((o, i) => (o === ort ? [this.zeigeKarte(i)] : []));
        spalte.replaceChildren(kopf, ...karten);
        kopf.textContent = this.gewaehlt === null ? name : `${name} ← hierher`;
        kopf.disabled = this.gewaehlt === null;
        kopf.style.opacity = 1;
      });
      const liegt = orte.filter((o) => o >= 0).length;
      const gut = orte.filter((o, i) => this.karten[i].orte.includes(o)).length;
      this.pruefKnopf.disabled = !liegt;
      this.$(".meldung").textContent = geprueft
        ? gut === orte.length ? `Alle ${gut} Karten liegen richtig.` : `${gut} von ${orte.length} Karten liegen richtig.`
        : `${liegt} von ${orte.length} Karten eingeordnet.`;
    }
  }

  if (!customElements.get("sortier-karten")) customElements.define("sortier-karten", SortierKarten);
}
