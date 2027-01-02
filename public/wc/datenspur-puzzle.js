// Datenspur-Puzzle: Quellen über eine erfundene Person ein- und ausschalten und
// sehen, welche Schlüsse erst durch das Verknüpfen möglich werden.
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
  // Ein Schluss braucht alle Quellen einer der Kombinationen in `aus`.
  // art: "Tatsache" steht so in den Daten, "Vermutung" ist nur wahrscheinlich.
  // wahr: Was wirklich stimmt, zeigt erst die Auflösung.
  const FAELLE = {
    juna: {
      person: "Juna, 15 (erfunden)",
      quellen: {
        lauf: ["Lauf-App", "Öffentliche Runden, Start und Ende immer am Lindenplatz, dienstags und donnerstags gegen 18 Uhr"],
        foto: ["Foto-Profil", "Ein Bild im Vereinstrikot mit der Rückennummer 7 und dem Text: „Endlich 15!“"],
        karte: ["Kundenkarte", "Jede Woche glutenfreies Brot, seit März zusätzlich Hundefutter"],
        musik: ["Musikdienst", "Nachts zwischen 1 und 3 Uhr oft ruhige Lieder, öffentliche Liste „Herzschmerz“"],
        verein: ["Webseite des Vereins", "Mannschaftsliste: Nummer 7, Juna K., Tor. Training mittwochs"],
        suche: ["Suchmaschine", "„Praktikum Tierarztpraxis“, „Zeugnis Bewerbung Muster“, „Hund hat Fieber“"],
        wlan: ["WLAN im Café", "Ein Gerät namens „Junas Handy“, montags von 16 bis 17 Uhr"],
      },
      schluesse: [
        [["foto"], "Tatsache", "Die Person ist gerade 15 geworden.", true],
        [["foto", "verein"], "Tatsache", "Das Foto-Profil gehört Juna K., Torhüterin oder Torhüter mit der Nummer 7.", true],
        [["lauf"], "Vermutung", "Die Person wohnt am Lindenplatz.", true],
        [["lauf", "foto", "verein"], "Vermutung", "Juna K. ist dienstags und donnerstags gegen 18 Uhr allein auf einer bekannten Strecke unterwegs.", true],
        [["lauf", "verein", "wlan"], "Vermutung", "Fast jeder Nachmittag von Juna ist bekannt.", true],
        [["karte"], "Vermutung", "Jemand im Haushalt verträgt kein Gluten.", true],
        [["karte", "foto"], "Vermutung", "Juna hat eine Krankheit namens Zöliakie.", false, "Das Brot ist für den Vater."],
        [["karte", "suche"], "Vermutung", "Die Familie hat seit März einen Hund, und er ist krank.", true],
        [["musik"], "Vermutung", "Die Person schläft schlecht und hat Liebeskummer.", false, "Die Liste gehört zu einem Theaterstück der Schule."],
        [["musik", "suche"], "Vermutung", "Die Person ist in der Schule unkonzentriert und ein Risiko für einen Betrieb.", false, "Das ist reine Spekulation. Trotzdem könnte ein Programm so sortieren."],
        [["suche"], "Vermutung", "Die Person sucht einen Praktikumsplatz bei Tieren.", true],
      ],
    },
    malik: {
      person: "Malik, 16 (erfunden)",
      quellen: {
        spiel: ["Spieleplattform", "Name „malik_drums“, meist online von 22 bis 24 Uhr, Freundesliste öffentlich"],
        video: ["Videoplattform", "Schlagzeug-Videos, im Hintergrund ein Fenster mit Blick auf den Wasserturm"],
        ticket: ["Fahrkarten-App", "Jeden Samstag Fahrt zur Haltestelle Klinikum und zurück"],
        kauf: ["Online-Shop", "Gehörschutz, Trommelstöcke, ein Rezeptheft „Kochen bei Diabetes“"],
        gruppe: ["Gruppenchat, weitergeleitet", "„Malik kann samstags nie, er besucht da seine Oma“"],
        karte: ["Kartendienst", "Bewertung für den Imbiss am Wasserturm: „Bei mir um die Ecke, super!“"],
      },
      schluesse: [
        [["spiel", "video"], "Vermutung", "„malik_drums“ und der Schlagzeuger aus den Videos sind dieselbe Person.", true],
        [["video", "karte"], "Vermutung", "Malik wohnt nah am Wasserturm, das Fenster lässt sich ungefähr finden.", true],
        [["ticket"], "Vermutung", "Die Person ist krank und wird jeden Samstag behandelt.", false, "Die Oma liegt im Klinikum."],
        [["ticket", "kauf"], "Vermutung", "Malik hat Diabetes.", false, "Das Rezeptheft ist ein Geschenk für die Oma."],
        [["ticket", "gruppe"], "Vermutung", "Maliks Oma ist im Klinikum.", true],
        [["ticket", "gruppe", "kauf"], "Vermutung", "Maliks Oma hat Diabetes.", true],
        [["ticket", "video", "karte"], "Vermutung", "Samstags ist Malik nicht zu Hause.", true],
        [["spiel"], "Tatsache", "Die Person ist oft bis Mitternacht online.", true],
        [["kauf", "video"], "Vermutung", "Malik lässt sich mit Werbung für Schlagzeug-Zubehör gut erreichen.", true],
      ],
    },
  };

  class DatenspurPuzzle extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      this.fall = FAELLE[this.getAttribute("fall")] ?? FAELLE.juna;
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      return { an: this.hasAttribute("alle") ? Object.keys(this.fall.quellen) : [], aufgeloest: false };
    }

    uebernimm({ an, aufgeloest }) {
      if (Array.isArray(an) && an.every((q) => this.fall.quellen[q])) this.stand = { an, aufgeloest: aufgeloest === true };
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
        console.warn("datenspur-puzzle: Stand nicht lesbar", fehler);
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
          console.warn("datenspur-puzzle: Stand nicht gespeichert", fehler);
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
          .haelften { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: start; }
          @container (max-width: 640px) { .haelften { grid-template-columns: minmax(0, 1fr); } }
          .quellen, ul { display: grid; gap: 8px; margin: 8px 0 0; padding: 0; list-style: none; }
          .quelle { text-align: left; font-weight: normal !important; line-height: 1.35; }
          .quelle b { display: block; }
          li { padding: 8px 10px; border: 1px solid var(--linie); border-left: 6px solid var(--stark); border-radius: 6px; background: var(--grund); line-height: 1.35; }
          li.Vermutung { border-left-style: dashed; }
          .art { font-weight: bold; }
          .aus, .wahrheit { display: block; margin-top: 4px; font-size: .9em; }
          .wahrheit { font-weight: bold; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <p>Schalte Quellen ein und aus. Rechts steht, was jemand daraus schließen könnte, der <b>alle</b> eingeschalteten Quellen kennt.</p>
          <div class="haelften">
            <div><div class="marke">Quellen</div><div class="quellen"></div></div>
            <div><div class="marke anzahl" role="status"></div><ul></ul></div>
          </div>
          <div class="reihe"></div>
        </div>`;
      this.$ = (a) => this.shadowRoot.querySelector(a);
      this.$(".titel").textContent = this.getAttribute("titel") ?? `Datenspuren von ${this.fall.person}`;
      this.knoepfe = Object.entries(this.fall.quellen).map(([name, [titel, text]]) => {
        const k = knopf("", () => {
          const { an } = this.stand;
          this.aendere({ an: an.includes(name) ? an.filter((q) => q !== name) : [...an, name] });
        }, "quelle");
        k.append(element("b", "", titel), element("span", "", text));
        return [name, k];
      });
      this.$(".quellen").append(...this.knoepfe.map(([, k]) => k));
      this.aufloesen = knopf("", () => this.aendere({ aufgeloest: !this.stand.aufgeloest }));
      this.$(".reihe").append(this.aufloesen, knopf("Neu beginnen", () => this.aendere(this.anfang())));
    }

    aendere(neu) {
      Object.assign(this.stand, neu);
      this.zeige();
      this.speichere();
    }

    zeige() {
      const { an, aufgeloest } = this.stand;
      this.knoepfe.forEach(([name, k]) => k.setAttribute("aria-pressed", String(an.includes(name))));
      const moeglich = this.fall.schluesse.filter(([aus]) => aus.every((q) => an.includes(q)));
      const verknuepft = moeglich.filter(([aus]) => aus.length > 1).length;
      this.$(".anzahl").textContent = `Mögliche Schlüsse: ${moeglich.length}` + (verknuepft ? `, davon ${verknuepft} nur durch Verknüpfen` : "");
      this.$("ul").replaceChildren(...moeglich.map(([aus, art, text, wahr, grund]) => {
        const li = element("li", art);
        li.append(element("span", "art", `${art}: `), text, element("span", "aus", `aus: ${aus.map((q) => this.fall.quellen[q][0]).join(" + ")}`));
        if (aufgeloest) li.append(element("span", "wahrheit", wahr ? "✓ Stimmt." : `✗ Stimmt nicht. ${grund}`));
        return li;
      }));
      if (!moeglich.length) this.$("ul").append(element("li", "", "Noch nichts. Schalte eine Quelle ein."));
      this.aufloesen.textContent = aufgeloest ? "Auflösung verbergen" : "Auflösung: Was stimmt wirklich?";
      this.aufloesen.disabled = !moeglich.length;
    }
  }

  if (!customElements.get("datenspur-puzzle")) customElements.define("datenspur-puzzle", DatenspurPuzzle);
}
