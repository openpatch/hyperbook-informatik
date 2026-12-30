// Leihladen: Gegenstände ausleihen, vormerken und zurückgeben. Die Komponente
// macht die Regeln der Knobelaufgabe „Leihladen“ sichtbar:
//   – Ein Gegenstand ist verfügbar oder an genau ein Mitglied verliehen.
//   – Ein verliehener Gegenstand kann vorgemerkt werden; Vormerkungen stehen in
//     der Reihenfolge, in der sie gemacht wurden.
//   – Ein Mitglied hat höchstens drei Gegenstände.
//   – Bei der Rückgabe bekommt ihn das erste vorgemerkte Mitglied, das noch
//     ausleihen darf. Wer davor steht und schon drei hat, behält seinen Platz.
//   – Zurückgegebene Gegenstände landen beim Mitglied, das zuletzt zurückgegebene oben.
//
// Die Startlage entspricht Main.java auf der Seite: Anna hat die Bohrmaschine,
// Ben hat Zelt, Beamer und Waffeleisen, die Bohrmaschine haben Ben, Cem und Dila
// vorgemerkt. Die Leiter ist verfügbar.
//
// Keine Attribute. Der Zustand wird nicht gespeichert.
//
// In einen eigenen Block gekapselt, damit sich die Hilfsfunktionen nicht mit
// denen anderer Komponenten auf derselben Seite überschneiden.

{
  const MAX = 3;

  const START = {
    gegenstaende: [
      { nr: 1, name: "Bohrmaschine", ausleiher: "Anna", vormerkungen: ["Ben", "Cem", "Dila"] },
      { nr: 2, name: "Zelt", ausleiher: "Ben", vormerkungen: [] },
      { nr: 3, name: "Beamer", ausleiher: "Ben", vormerkungen: [] },
      { nr: 4, name: "Waffeleisen", ausleiher: "Ben", vormerkungen: [] },
      { nr: 5, name: "Leiter", ausleiher: null, vormerkungen: [] },
    ],
    mitglieder: [
      { name: "Anna", rueckgaben: [] },
      { name: "Ben", rueckgaben: [] },
      { name: "Cem", rueckgaben: [] },
      { name: "Dila", rueckgaben: [] },
    ],
  };

  const esc = (t) => String(t).replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[z]);
  const kopie = (o) => JSON.parse(JSON.stringify(o));

  class OopLeihladen extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
      this.neuStarten();
    }

    neuStarten() {
      this.zustand = kopie(START);
      this.auswahl = "Cem";
      this.verlauf = [];
      this.meldung = { art: "info", zeilen: ["Wähle rechts ein Mitglied aus und probiere aus, was passiert. Was geschieht, wenn Anna die Bohrmaschine zurückgibt?"] };
      this.markiert = null;
      this.render();
    }

    anzahl(name) {
      return this.zustand.gegenstaende.filter((g) => g.ausleiher === name).length;
    }

    mitglied(name) {
      return this.zustand.mitglieder.find((m) => m.name === name);
    }

    sichern() {
      this.verlauf.push(kopie(this.zustand));
    }

    rueckgaengig() {
      if (this.verlauf.length === 0) return;
      this.zustand = this.verlauf.pop();
      this.meldung = { art: "info", zeilen: ["Letzte Aktion zurückgenommen."] };
      this.markiert = null;
      this.render();
    }

    // --- Aktionen ------------------------------------------------------------

    leiheAus(g) {
      const m = this.auswahl;
      if (this.anzahl(m) >= MAX) {
        this.meldung = { art: "fehler", zeilen: [`${m} hat schon ${MAX} Gegenstände und darf nichts mehr ausleihen.`] };
      } else {
        this.sichern();
        g.ausleiher = m;
        this.meldung = { art: "ok", zeilen: [`${m} leiht ${this.artikel(g)} aus.`] };
        this.markiert = { nr: g.nr, name: m };
      }
      this.render();
    }

    merkeVor(g) {
      const m = this.auswahl;
      this.sichern();
      g.vormerkungen.push(m);
      const platz = g.vormerkungen.length;
      const zusatz = g.vormerkungen.indexOf(m) < platz - 1 ? ` ${m} hatte schon vorgemerkt – Vormerkungen dürfen doppelt vorkommen.` : "";
      this.meldung = { art: "ok", zeilen: [`${m} merkt ${this.artikel(g)} vor und steht an Platz ${platz}.${zusatz}`] };
      this.markiert = { nr: g.nr, name: m };
      this.render();
    }

    gibZurueck(g) {
      this.sichern();
      const alt = g.ausleiher;
      const zeilen = [`${alt} gibt ${this.artikel(g)} zurück. Der Gegenstand kommt oben auf die Rückgaben von ${alt}.`];
      this.mitglied(alt).rueckgaben.push(g.name);
      g.ausleiher = null;
      const bleiben = [];
      g.vormerkungen.forEach((name, i) => {
        if (g.ausleiher === null && this.anzahl(name) < MAX) {
          g.ausleiher = name;
          zeilen.push(`${name} (Platz ${i + 1}) darf ausleihen und bekommt ${this.artikel(g)}.`);
        } else {
          if (g.ausleiher === null) zeilen.push(`${name} (Platz ${i + 1}) hat schon ${MAX} Gegenstände und wird übersprungen, behält aber die Vormerkung.`);
          bleiben.push(name);
        }
      });
      g.vormerkungen = bleiben;
      if (g.ausleiher === null) {
        zeilen.push(g.vormerkungen.length > 0 ? "Niemand Vorgemerktes darf ausleihen – der Gegenstand ist jetzt verfügbar." : "Niemand hat vorgemerkt – der Gegenstand ist jetzt verfügbar.");
      }
      this.meldung = { art: "ok", zeilen };
      this.markiert = { nr: g.nr, name: g.ausleiher };
      this.render();
    }

    artikel(g) {
      const weiblich = ["Bohrmaschine", "Leiter"];
      const saechlich = ["Zelt", "Waffeleisen"];
      return (weiblich.includes(g.name) ? "die " : saechlich.includes(g.name) ? "das " : "den ") + g.name;
    }

    // --- Zeichnen ------------------------------------------------------------

    gegenstandHtml(g) {
      const m = this.auswahl;
      const markiert = this.markiert && this.markiert.nr === g.nr;
      const status = g.ausleiher
        ? `bei <strong class="${markiert && this.markiert.name === g.ausleiher ? "neu" : ""}">${esc(g.ausleiher)}</strong>`
        : `<span class="frei">verfügbar</span>`;
      const vormerkungen = g.vormerkungen.length > 0
        ? `<ol class="reihe">${g.vormerkungen.map((n, i) => `<li class="${n === m ? "selbst" : ""}"><span class="platz">${i + 1}.</span> ${esc(n)}</li>`).join("")}</ol>`
        : `<span class="leer">keine</span>`;
      const knoepfe = [];
      if (!g.ausleiher) {
        knoepfe.push(`<button data-aktion="leihen" data-nr="${g.nr}">${esc(m)} leiht aus</button>`);
      } else {
        if (g.ausleiher !== m) knoepfe.push(`<button data-aktion="vormerken" data-nr="${g.nr}">${esc(m)} merkt vor</button>`);
        knoepfe.push(`<button class="haupt" data-aktion="zurueck" data-nr="${g.nr}">${esc(g.ausleiher)} gibt zurück</button>`);
      }
      return `
        <div class="gegenstand ${markiert ? "markiert" : ""}">
          <div class="titel"><span class="inv">Nr. ${g.nr}</span> ${esc(g.name)}</div>
          <div class="status">${status}</div>
          <div class="vm"><span class="vm-titel">vorgemerkt:</span> ${vormerkungen}</div>
          <div class="knoepfe">${knoepfe.join("")}</div>
        </div>`;
    }

    mitgliedHtml(mg) {
      const n = this.anzahl(mg.name);
      const plaetze = Array.from({ length: MAX }, (_, i) => `<span class="slot ${i < n ? "voll" : ""}"></span>`).join("");
      const rueck = mg.rueckgaben.length > 0
        ? `<ol class="stapel">${mg.rueckgaben.slice().reverse().map((r) => `<li>${esc(r)}</li>`).join("")}</ol>`
        : `<span class="leer">noch nichts</span>`;
      return `
        <button class="mitglied ${mg.name === this.auswahl ? "aktiv" : ""}" data-mitglied="${esc(mg.name)}" aria-pressed="${mg.name === this.auswahl}">
          <span class="name">${esc(mg.name)}</span>
          <span class="slots" title="${n} von ${MAX} Gegenständen">${plaetze} <span class="zahl">${n}/${MAX}</span></span>
          <span class="rueck-titel">zurückgegeben (zuletzt oben):</span>
          ${rueck}
        </button>`;
    }

    render() {
      const z = this.zustand;
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; box-sizing: border-box; margin: 1em 0; }
          * { box-sizing: border-box; }
          .container {
            border: 2px solid var(--color-nav-border, #3c3c3c);
            border-radius: 12px; padding: 14px;
            background: var(--color-background, white);
            color: var(--color-text, black);
            font-family: system-ui, sans-serif; font-size: 0.92em;
          }
          .spalten { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 14px; }
          @media (max-width: 640px) { .spalten { grid-template-columns: 1fr; } }
          h4 { margin: 0 0 8px; font-size: 1em; }
          .regal { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px; }
          .gegenstand {
            border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px;
            background: var(--color-nav, #f5f5f5); padding: 8px 10px;
            display: flex; flex-direction: column; gap: 5px;
          }
          .gegenstand.markiert { border: 2px solid var(--color-brand, #007864); }
          .titel { font-weight: 700; }
          .inv { font-family: ui-monospace, monospace; font-weight: 400; opacity: 0.75; font-size: 0.85em; }
          .frei { color: var(--color-sync-ok, #15803d); font-weight: 600; }
          strong.neu { color: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); text-decoration: underline; }
          .vm-titel, .rueck-titel { font-size: 0.85em; opacity: 0.8; }
          .leer { font-size: 0.85em; opacity: 0.75; font-style: italic; }
          ol.reihe { list-style: none; margin: 3px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 4px; }
          ol.reihe li {
            border: 1px solid var(--color-brand, #007864); border-radius: 999px;
            padding: 1px 8px; background: var(--color-background, white); font-size: 0.88em;
          }
          ol.reihe li.selbst { background: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); color: var(--color-background, white); }
          .platz { opacity: 0.75; }
          .knoepfe { display: flex; flex-wrap: wrap; gap: 5px; margin-top: auto; }
          button {
            font: inherit; font-size: 0.86em; padding: 4px 9px; border-radius: 6px; cursor: pointer;
            border: 1px solid var(--color-brand, #007864);
            background: var(--color-background, white); color: var(--color-text, black);
          }
          button.haupt { background: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); color: var(--color-background, white); }
          button:disabled { opacity: 0.4; cursor: default; }
          .mitglieder { display: flex; flex-direction: column; gap: 6px; }
          button.mitglied {
            text-align: left; display: grid; grid-template-columns: 1fr auto; gap: 2px 8px;
            padding: 7px 10px; border-color: var(--color-spacer, #a4a4a4); font-size: 1em;
          }
          button.mitglied.aktiv { border: 2px solid var(--color-brand, #007864); background: var(--color-nav, #f5f5f5); }
          .mitglied .name { font-weight: 700; }
          .mitglied .rueck-titel, .mitglied .leer, .mitglied ol.stapel { grid-column: 1 / -1; }
          .slots { display: inline-flex; gap: 3px; align-items: center; }
          .slot { width: 12px; height: 12px; border-radius: 3px; border: 1.5px solid var(--color-brand, #007864); }
          .slot.voll { background: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); }
          .zahl { font-size: 0.8em; opacity: 0.8; margin-left: 3px; }
          ol.stapel { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; max-width: 12em; }
          ol.stapel li {
            border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 4px;
            padding: 0 6px; font-size: 0.85em; background: var(--color-background, white);
          }
          ol.stapel li:first-child { border-color: var(--color-brand, #007864); font-weight: 600; }
          .hinweis { font-size: 0.85em; opacity: 0.75; margin: 0 0 6px; }
          .meldung { margin-top: 12px; padding: 8px 10px; border-radius: 6px; border-left: 4px solid var(--color-spacer, #a4a4a4); }
          .meldung.ok { border-color: var(--color-sync-ok, #15803d); }
          .meldung.fehler { border-color: var(--color-sync-error, #b91c1c); }
          .meldung p { margin: 2px 0; }
          .unten { display: flex; gap: 8px; margin-top: 10px; }
        </style>
        <div class="container">
          <div class="spalten">
            <div>
              <h4>Gegenstände</h4>
              <div class="regal">${z.gegenstaende.map((g) => this.gegenstandHtml(g)).join("")}</div>
            </div>
            <div>
              <h4>Mitglieder</h4>
              <p class="hinweis">Wer ist gerade am Tresen? Klicke ein Mitglied an.</p>
              <div class="mitglieder">${z.mitglieder.map((m) => this.mitgliedHtml(m)).join("")}</div>
            </div>
          </div>
          <div class="meldung ${this.meldung.art}">${this.meldung.zeilen.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
          <div class="unten">
            <button class="knopf-zurueck" ${this.verlauf.length === 0 ? "disabled" : ""}>↶ Rückgängig</button>
            <button class="knopf-neu">Neu starten</button>
          </div>
        </div>`;

      const r = this.shadowRoot;
      r.querySelectorAll("[data-mitglied]").forEach((b) =>
        b.addEventListener("click", () => {
          this.auswahl = b.dataset.mitglied;
          this.render();
        }),
      );
      r.querySelectorAll("[data-aktion]").forEach((b) =>
        b.addEventListener("click", () => {
          const g = this.zustand.gegenstaende.find((x) => x.nr === Number(b.dataset.nr));
          if (b.dataset.aktion === "leihen") this.leiheAus(g);
          else if (b.dataset.aktion === "vormerken") this.merkeVor(g);
          else this.gibZurueck(g);
        }),
      );
      r.querySelector(".knopf-zurueck").addEventListener("click", () => this.rueckgaengig());
      r.querySelector(".knopf-neu").addEventListener("click", () => this.neuStarten());
    }
  }

  customElements.define("oop-leihladen", OopLeihladen);
}
