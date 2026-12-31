// Prompt-Baukasten: fünf Bausteine füllen, zusammensetzen, kopieren.
// Es gibt keine Verbindung zu einem Chatbot. Die automatische Prüfung schaut
// nur auf Formales (leer? Lücke? Zeilenzahl?) und sagt das auch.
{
  const VERSION = 1;
  const LUECKE = "___";

  const BAUSTEINE = [
    {
      name: "ziel",
      titel: "Ziel",
      frage: "Was soll der Code leisten? Ein bis zwei Sätze.",
      vorschlaege: ["Schreibe eine Java-Methode, die ___.", "Sie soll mir dabei helfen, ___."],
      fehlt: "Das Ziel fehlt. Ohne Ziel rät das System, was du willst.",
    },
    {
      name: "vorgaben",
      titel: "Vorgaben",
      frage: "Sprache, Methodenkopf, Datentypen, Regeln.",
      vorschlaege: ["Der Methodenkopf lautet: ___", "Die Methode bekommt ___ und liefert ___.", "Es gilt die Regel: ___"],
      fehlt: "Vorgaben fehlen. Name, Parameter und Rückgabetyp wählt dann das System.",
    },
    {
      name: "beispiele",
      titel: "Beispiele",
      frage: "Je Zeile ein Aufruf mit dem Ergebnis, das du selbst ausgerechnet hast.",
      vorschlaege: ["Normalfall: ___ ergibt ___", "Grenzfall: ___ ergibt ___", "Sonderfall: ___ ergibt ___"],
      fehlt: "Beispiele fehlen. An ihnen erkennt man, wie du die Regeln meinst.",
    },
    {
      name: "einschraenkungen",
      titel: "Einschränkungen",
      frage: "Was soll nicht vorkommen? Was kennst du noch nicht?",
      vorschlaege: ["Benutze nur Schleifen, Verzweigungen und Felder.", "Verwende keine Bibliotheken.", "Frag nach, wenn eine Angabe fehlt."],
      fehlt: "Einschränkungen fehlen. Der Code kann dann Dinge enthalten, die du noch nicht kennst.",
    },
    {
      name: "ausgabeform",
      titel: "Ausgabeform",
      frage: "Wie soll die Antwort aussehen?",
      vorschlaege: ["Gib nur die Methode aus, ohne Hauptprogramm.", "Kommentiere jeden Abschnitt kurz auf Deutsch.", "Nenne am Ende, welche Annahmen du getroffen hast."],
      fehlt: "Die Ausgabeform fehlt. Umfang und Aufbau der Antwort bleiben offen.",
    },
  ];

  const SELBSTCHECK = [
    "Eine Person, die die Aufgabe nicht kennt, könnte den Code nach diesem Prompt schreiben.",
    "Unter meinen Beispielen ist mindestens ein Grenzfall.",
    "Die erwarteten Ergebnisse habe ich selbst ausgerechnet.",
    "Der Prompt enthält keine persönlichen Daten.",
  ];

  let zaehler = 0;

  class PromptBaukasten extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.praefix = `pb${++zaehler}`;
      this.speichereBald = () => {
        clearTimeout(this.uhr);
        this.offen = true;
        this.uhr = setTimeout(() => this.speichere(), 300);
      };
      this.beimVerlassen = () => this.offen && this.speichere();
    }

    async connectedCallback() {
      window.addEventListener("pagehide", this.beimVerlassen);
      if (this.bereit) return; // wurde nur im Dokument verschoben
      this.bereit = true;
      this.selbstcheck = this.liste("selbstcheck") ?? SELBSTCHECK;
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    disconnectedCallback() {
      window.removeEventListener("pagehide", this.beimVerlassen);
      this.beimVerlassen();
    }

    // "A | B | C" -> ["A", "B", "C"]; ohne Leerzeichen um den Strich wird nicht
    // getrennt, damit || in Java-Bedingungen stehen bleibt.
    liste(attribut) {
      const roh = this.getAttribute(attribut);
      return roh === null ? null : roh.split(" | ").map((t) => t.trim()).filter(Boolean);
    }

    anfang() {
      const texte = {};
      BAUSTEINE.forEach((b) => (texte[b.name] = (this.liste(b.name) ?? []).join("\n")));
      return { texte, haken: this.selbstcheck.map(() => false) };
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
        const { texte, haken } = JSON.parse(zeile.payload);
        BAUSTEINE.forEach((b) => {
          if (typeof texte?.[b.name] === "string") this.stand.texte[b.name] = texte[b.name];
        });
        if (Array.isArray(haken) && haken.length === this.selbstcheck.length) this.stand.haken = haken.map((h) => h === true);
      } catch (fehler) {
        console.warn("prompt-baukasten: Stand nicht lesbar", fehler);
      }
    }

    async speichere() {
      clearTimeout(this.uhr);
      this.offen = false;
      if (!this.id || !this.tabelle) return;
      try {
        await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: VERSION, ...this.stand }) });
      } catch (fehler) {
        console.warn("prompt-baukasten: Stand nicht gespeichert", fehler);
      }
    }

    // --- Prompt und formale Prüfung -------------------------------------
    prompt() {
      return BAUSTEINE.map((b) => [b.titel, this.stand.texte[b.name].trim()])
        .filter(([, text]) => text)
        .map(([titel, text]) => `${titel}:\n${text}`)
        .join("\n\n");
    }

    hinweise() {
      const liste = [];
      BAUSTEINE.forEach((b) => {
        const text = this.stand.texte[b.name].trim();
        if (!text) return liste.push([false, b.fehlt]);
        if (text.includes(LUECKE)) return liste.push([false, `${b.titel}: Hier steht noch eine Lücke (${LUECKE}).`]);
        const zeilen = text.split("\n").filter((z) => z.trim()).length;
        if (b.name === "beispiele" && zeilen < 2) return liste.push([false, "Beispiele: Es ist erst eine Zeile. Ergänze einen Grenzfall."]);
        liste.push([true, `${b.titel}: ausgefüllt.`]);
      });
      return liste;
    }

    // --- Darstellung ----------------------------------------------------
    el(name, eigenschaften = {}, ...kinder) {
      const e = Object.assign(document.createElement(name), eigenschaften);
      e.append(...kinder);
      return e;
    }

    baue() {
      const p = this.praefix;
      const stil = this.el("style", { textContent: STIL });

      this.felder = {};
      const linke = this.el("div", { className: "bausteine" });
      BAUSTEINE.forEach((b, nr) => {
        const feld = this.el("textarea", { id: `${p}-${b.name}`, rows: b.name === "ziel" ? 2 : 3, value: this.stand.texte[b.name], spellcheck: false });
        feld.setAttribute("aria-describedby", `${p}-${b.name}-frage`);
        feld.addEventListener("input", () => {
          this.stand.texte[b.name] = feld.value;
          this.zeige();
          this.speichereBald();
        });
        feld.addEventListener("blur", this.beimVerlassen);
        this.felder[b.name] = feld;
        const vorschlaege = this.el("div", { className: "vorschlaege" });
        vorschlaege.setAttribute("role", "group");
        vorschlaege.setAttribute("aria-label", `Textbausteine für ${b.titel}`);
        (this.liste(`vorschlaege-${b.name}`) ?? b.vorschlaege).forEach((text) => {
          const knopf = this.el("button", { type: "button", className: "vorschlag", textContent: `+ ${text}` });
          knopf.addEventListener("click", () => this.fuegeEin(b.name, text));
          vorschlaege.append(knopf);
        });
        linke.append(
          this.el(
            "section",
            {},
            this.el("label", { htmlFor: feld.id, textContent: `${nr + 1}. ${b.titel}` }),
            this.el("p", { id: `${p}-${b.name}-frage`, className: "frage", textContent: this.getAttribute(`frage-${b.name}`) ?? b.frage }),
            vorschlaege,
            feld,
          ),
        );
      });

      this.vorschau = this.el("pre", { tabIndex: 0 });
      this.vorschau.setAttribute("role", "region");
      this.vorschau.setAttribute("aria-label", "Fertiger Prompt");
      this.kopierknopf = this.el("button", { type: "button", className: "haupt", textContent: "Prompt kopieren" });
      this.kopierknopf.addEventListener("click", () => this.kopiere());
      this.leerknopf = this.el("button", { type: "button", className: "neben", textContent: "Zurücksetzen" });
      this.leerknopf.addEventListener("click", () => this.setzeZurueck());
      this.leerknopf.addEventListener("blur", () => this.frageAb(false));
      this.meldung = this.el("p", { className: "meldung" });
      this.meldung.setAttribute("role", "status");

      this.formal = this.el("ul", { className: "formal" });
      const selbst = this.el("div", { className: "selbst" });
      this.haken = this.selbstcheck.map((text, i) => {
        const box = this.el("input", { type: "checkbox", checked: this.stand.haken[i] });
        box.addEventListener("change", () => {
          this.stand.haken[i] = box.checked;
          this.speichere();
        });
        selbst.append(this.el("label", {}, box, this.el("span", { textContent: text })));
        return box;
      });

      const rechte = this.el(
        "div",
        { className: "ergebnis" },
        this.el("h4", { textContent: "Dein Prompt" }),
        this.vorschau,
        this.el("div", { className: "knoepfe" }, this.kopierknopf, this.leerknopf),
        this.meldung,
        this.el("h4", { textContent: "Fehlt noch etwas?" }),
        this.el("p", { className: "frage", textContent: "Automatisch geprüft wird nur, ob Felder leer sind, ob Lücken übrig sind und ob mindestens zwei Beispielzeilen dastehen. Ob dein Prompt gut ist, beurteilst du selbst." }),
        this.formal,
        this.el("h4", { textContent: "Das prüfst du selbst" }),
        selbst,
      );

      const kopf = this.el("p", { className: "aufgabe", textContent: this.getAttribute("aufgabe") ?? "Setze aus den fünf Bausteinen einen Prompt zusammen." });
      this.shadowRoot.replaceChildren(stil, this.el("div", { className: "rahmen" }, kopf, this.el("div", { className: "spalten" }, linke, rechte)));
    }

    zeige() {
      const text = this.prompt();
      this.vorschau.textContent = text || "Noch leer. Fülle links oder oben einen Baustein aus.";
      this.vorschau.classList.toggle("leer", !text);
      this.kopierknopf.disabled = !text;
      this.meldung.textContent = "";
      this.formal.replaceChildren(
        ...this.hinweise().map(([ok, hinweis]) =>
          this.el("li", { className: ok ? "da" : "fehlt" }, this.el("span", { className: "zeichen", textContent: ok ? "✓" : "!" }), this.el("span", { textContent: hinweis })),
        ),
      );
    }

    fuegeEin(name, text) {
      const feld = this.felder[name];
      const alt = feld.value.replace(/\s+$/, "");
      const start = alt ? alt.length + 1 : 0;
      feld.value = alt ? `${alt}\n${text}` : text;
      this.stand.texte[name] = feld.value;
      this.zeige();
      this.speichere();
      // Die erste Lücke gleich markieren: Lostippen ersetzt sie.
      const luecke = feld.value.indexOf(LUECKE, start);
      feld.focus();
      if (luecke >= 0) feld.setSelectionRange(luecke, luecke + LUECKE.length);
      else feld.setSelectionRange(feld.value.length, feld.value.length);
    }

    async kopiere() {
      try {
        await navigator.clipboard.writeText(this.prompt());
        this.meldung.textContent = "Kopiert. Lies den Prompt vor dem Abschicken noch einmal durch.";
      } catch {
        // Ohne Erlaubnis oder ohne https: Text markieren, Kopieren per Tastatur.
        const bereich = document.createRange();
        bereich.selectNodeContents(this.vorschau);
        const auswahl = getSelection();
        auswahl.removeAllRanges();
        auswahl.addRange(bereich);
        this.vorschau.focus();
        this.meldung.textContent = "Der Browser erlaubt das Kopieren nicht. Der Text im Kasten ist markiert. Kopiere ihn selbst, zum Beispiel mit Strg+C.";
      }
    }

    frageAb(an) {
      this.sicher = an;
      this.leerknopf.textContent = an ? "Wirklich zurücksetzen?" : "Zurücksetzen";
    }

    setzeZurueck() {
      if (!this.sicher) return this.frageAb(true);
      this.frageAb(false);
      this.stand = this.anfang();
      BAUSTEINE.forEach((b) => (this.felder[b.name].value = this.stand.texte[b.name]));
      this.haken.forEach((box) => (box.checked = false));
      this.zeige();
      this.meldung.textContent = "Zurückgesetzt.";
      this.speichere();
    }
  }

  const STIL = `
    :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
    * { box-sizing: border-box; }
    .rahmen { padding: 14px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); color: var(--color-text, black); font-size: 1rem; line-height: 1.45; }
    p { margin: 0; }
    h4 { margin: 14px 0 6px; font-size: 1rem; }
    .ergebnis h4:first-child { margin-top: 0; }
    .aufgabe { margin-bottom: 14px; font-weight: bold; overflow-wrap: anywhere; }
    .spalten { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
    @container (min-width: 720px) { .spalten { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .bausteine { display: grid; gap: 16px; align-content: start; }
    section > label { font-weight: bold; }
    .frage { font-size: 0.9rem; margin-bottom: 6px; }
    .vorschlaege { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
    button { min-height: 44px; padding: 6px 12px; border-radius: 6px; font: inherit; cursor: pointer; max-width: 100%; overflow-wrap: anywhere; }
    .vorschlag { font-size: 0.875rem; text-align: left; border: 1px dashed var(--color-text, black); background: var(--color-background, white); color: var(--color-text, black); }
    .haupt { border: 2px solid transparent; font-weight: bold; background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
    .haupt:disabled { background: var(--color-background, white); color: var(--color-text, black); border: 2px dashed var(--color-spacer, #a4a4a4); cursor: not-allowed; }
    .neben { border: 2px solid var(--color-spacer, #a4a4a4); background: var(--color-background, white); color: var(--color-text, black); }
    button:not(:disabled):hover { border-color: var(--color-text, black); border-style: solid; }
    button:focus-visible, textarea:focus-visible, pre:focus-visible, input:focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
    textarea { display: block; width: 100%; padding: 8px; resize: vertical; field-sizing: content; min-height: 5.5rem; border: 1px solid var(--color-text, black); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: 1rem/1.4 ui-monospace, monospace; }
    pre { margin: 0; padding: 10px; min-height: 6rem; max-height: 26rem; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: 0.9rem/1.45 ui-monospace, monospace; }
    pre.leer { font-style: italic; }
    .knoepfe { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
    .meldung { min-height: 1.45em; margin-top: 6px; font-size: 0.9rem; }
    ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
    li, .selbst label { display: grid; grid-template-columns: 1.5rem minmax(0, 1fr); gap: 8px; }
    .zeichen { font-weight: bold; text-align: center; }
    .da .zeichen { color: color-mix(in srgb, #15803d 55%, var(--color-text, black)); }
    .fehlt .zeichen { color: color-mix(in srgb, #b45309 55%, var(--color-text, black)); }
    .selbst label { min-height: 44px; align-items: center; cursor: pointer; }
    .selbst input { width: 1.25rem; height: 1.25rem; margin: 0; accent-color: var(--color-brand, #9a621a); }
  `;

  if (!customElements.get("prompt-baukasten")) customElements.define("prompt-baukasten", PromptBaukasten);
}
