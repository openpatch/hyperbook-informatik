// Rangierbahnhof: Wagen vom Einfahrgleis über ein Stumpfgleis (Abstellgleis)
// auf das Ausfahrgleis rangieren, sodass sie in der Reihenfolge 1, 2, …, n
// ausfahren. Einfahr- und Ausfahrgleis verhalten sich wie Schlangen, das
// Abstellgleis wie ein Stapel.
//
// Rangierschritte wie in der Aufgabe auf der Hyperbook-Seite:
//   A  vordersten Wagen des Einfahrgleises auf das Abstellgleis schieben
//   Z  vorderen Wagen des Abstellgleises ans Ende des Ausfahrgleises ziehen
//
// Attribute:
//   zug     "3,1,2,5,4"   Wagen auf dem Einfahrgleis, vorne zuerst (1 bis n, n ≤ 8)
//   eigene                (optional) Eingabefeld für eine eigene Reihenfolge
//
// Ein Z mit dem falschen Wagen ist erlaubt: Der Wagen wird rot markiert, und
// „Rückgängig“ nimmt den Schritt zurück. Geht es nicht mehr weiter, meldet die
// Komponente eine Sackgasse.
//
// In einen eigenen Block gekapselt, damit sich die Hilfsfunktionen nicht mit
// denen anderer Komponenten auf derselben Seite überschneiden.

{
  const TAKT = 52; // Abstand zweier Wagen in px
  const WAGEN_B = 44;
  const WAGEN_H = 26;
  const GLEIS_Y = 58; // Höhe des Hauptgleises
  const MAX_WAGEN = 8;

  const esc = (t) => String(t).replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[z]);

  class OopRangierbahnhof extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
      this.eigeneModus = this.hasAttribute("eigene");
      this.startZug = this.leseZug(this.getAttribute("zug") || "") || [3, 1, 2, 5, 4];
      this.neuStarten();
    }

    // Liefert die Wagennummern oder null, wenn es keine Reihenfolge von 1 bis n ist.
    leseZug(text) {
      const teile = String(text).split(/[,\s]+/).filter((s) => s.length > 0);
      if (teile.length < 1 || teile.length > MAX_WAGEN) return null;
      const zahlen = teile.map((s) => Number(s));
      const n = zahlen.length;
      const gesehen = new Set();
      for (const z of zahlen) {
        if (!Number.isInteger(z) || z < 1 || z > n || gesehen.has(z)) return null;
        gesehen.add(z);
      }
      return zahlen;
    }

    neuStarten() {
      this.n = this.startZug.length;
      this.einfahrt = this.startZug.slice(); // vorne zuerst
      this.abstell = []; // unten zuerst, oben = letztes Element
      this.ausfahrt = []; // zuerst ausgefahren zuerst
      this.schritte = [];
      this.verlauf = [];
      this.hinweis = null;
      this.render();
    }

    // --- Rangierschritte -----------------------------------------------------

    sichern() {
      this.verlauf.push({
        einfahrt: this.einfahrt.slice(),
        abstell: this.abstell.slice(),
        ausfahrt: this.ausfahrt.slice(),
        schritte: this.schritte.slice(),
      });
    }

    schrittA() {
      if (this.einfahrt.length === 0) {
        this.hinweis = "Auf dem Einfahrgleis steht kein Wagen mehr.";
        this.aktualisieren();
        return;
      }
      this.sichern();
      this.abstell.push(this.einfahrt.shift());
      this.schritte.push("A");
      this.hinweis = null;
      this.aktualisieren();
    }

    schrittZ() {
      if (this.abstell.length === 0) {
        this.hinweis = "Auf dem Abstellgleis steht kein Wagen.";
        this.aktualisieren();
        return;
      }
      this.sichern();
      this.ausfahrt.push(this.abstell.pop());
      this.schritte.push("Z");
      this.hinweis = null;
      this.aktualisieren();
    }

    rueckgaengig() {
      if (this.verlauf.length === 0) return;
      Object.assign(this, this.verlauf.pop());
      this.hinweis = null;
      this.aktualisieren();
    }

    uebernehmen() {
      const feld = this.shadowRoot.querySelector(".eigene input");
      const zug = this.leseZug(feld ? feld.value : "");
      if (!zug) {
        this.eingabeFehler = `Gib die Zahlen 1 bis n (höchstens ${MAX_WAGEN}) je einmal an, getrennt durch Kommas – etwa 2, 3, 1.`;
        this.render();
        return;
      }
      this.eingabeFehler = null;
      this.startZug = zug;
      this.neuStarten();
    }

    // --- Auswertung ----------------------------------------------------------

    naechster() {
      return this.ausfahrt.length + 1;
    }

    falschAusgefahren() {
      return this.ausfahrt.findIndex((nr, i) => nr !== i + 1);
    }

    lage() {
      const falsch = this.falschAusgefahren();
      if (falsch >= 0) {
        const nr = this.ausfahrt[falsch];
        return {
          art: "fehler",
          text: `Wagen ${nr} ist zu früh ausgefahren – an dieser Stelle müsste Wagen ${falsch + 1} stehen. Nimm den Schritt zurück.`,
        };
      }
      if (this.ausfahrt.length === this.n) {
        return { art: "ok", text: `Geschafft: Der Zug fährt sortiert aus – mit ${this.schritte.length} Rangierschritten.` };
      }
      const oben = this.abstell[this.abstell.length - 1];
      if (this.einfahrt.length === 0 && oben !== this.naechster()) {
        return {
          art: "fehler",
          text: `Sackgasse: Wagen ${oben} steht vorne auf dem Abstellgleis und versperrt Wagen ${this.naechster()}. Mit A und Z geht es nicht mehr weiter.`,
        };
      }
      return { art: "info", text: `Als Nächstes muss Wagen ${this.naechster()} aufs Ausfahrgleis.` };
    }

    // --- Zeichnen ------------------------------------------------------------

    masse() {
      const J = 24 + this.n * TAKT + 36; // Weiche
      const stumpfEnde = GLEIS_Y + 48 + (this.n - 1) * TAKT + 34;
      return { J, breite: 2 * J, hoehe: stumpfEnde + 28, stumpfEnde };
    }

    // Mittelpunkt und Drehung eines Wagens.
    position(nr) {
      const { J } = this.masse();
      let i = this.einfahrt.indexOf(nr);
      if (i >= 0) return { x: J - 44 - i * TAKT, y: GLEIS_Y, dreh: 0 };
      i = this.abstell.indexOf(nr);
      if (i >= 0) {
        const vonOben = this.abstell.length - 1 - i;
        return { x: J, y: GLEIS_Y + 48 + vonOben * TAKT, dreh: 90 };
      }
      i = this.ausfahrt.indexOf(nr);
      return { x: J + 44 + (this.n - 1 - i) * TAKT, y: GLEIS_Y, dreh: 0 };
    }

    wagenZeichnen() {
      const naechster = this.naechster();
      const falsch = this.falschAusgefahren();
      for (let nr = 1; nr <= this.n; nr++) {
        const g = this.shadowRoot.querySelector(`.wagen[data-nr="${nr}"]`);
        if (!g) continue;
        const p = this.position(nr);
        g.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.dreh}deg)`;
        g.querySelector(".nummer").style.transform = `rotate(${-p.dreh}deg)`;
        const aus = this.ausfahrt.indexOf(nr);
        g.classList.toggle("falsch", aus >= 0 && falsch >= 0 && aus >= falsch);
        g.classList.toggle("gesucht", nr === naechster && falsch < 0);
        g.classList.toggle("fertig", aus >= 0 && (falsch < 0 || aus < falsch));
      }
    }

    aktualisieren() {
      this.wagenZeichnen();
      const r = this.shadowRoot;
      r.querySelector(".schritte").textContent = this.schritte.length > 0 ? this.schritte.join(" ") : "–";
      r.querySelector(".anzahl").textContent = String(this.schritte.length);
      const lage = this.lage();
      const meldung = r.querySelector(".meldung");
      meldung.className = `meldung ${this.hinweis ? "warnung" : lage.art}`;
      meldung.textContent = this.hinweis || lage.text;
      r.querySelector(".knopf-a").disabled = this.einfahrt.length === 0;
      r.querySelector(".knopf-z").disabled = this.abstell.length === 0;
      r.querySelector(".knopf-zurueck").disabled = this.verlauf.length === 0;
    }

    render() {
      const { J, breite, hoehe, stumpfEnde } = this.masse();
      const schiene = (x1, y1, x2, y2) => `<line class="schiene" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      const schwellen = [];
      for (let x = 16; x < breite - 10; x += 14) schwellen.push(`<line class="schwelle" x1="${x}" y1="${GLEIS_Y - 13}" x2="${x}" y2="${GLEIS_Y + 13}"/>`);
      for (let y = GLEIS_Y + 20; y < stumpfEnde; y += 14) schwellen.push(`<line class="schwelle" x1="${J - 13}" y1="${y}" x2="${J + 13}" y2="${y}"/>`);
      const wagen = [];
      for (let nr = 1; nr <= this.n; nr++) {
        wagen.push(`<g class="wagen" data-nr="${nr}">
          <rect x="${-WAGEN_B / 2}" y="${-WAGEN_H / 2}" width="${WAGEN_B}" height="${WAGEN_H}" rx="5"/>
          <g class="nummer"><text x="0" y="1">${nr}</text></g>
        </g>`);
      }

      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; box-sizing: border-box; margin: 1em 0; }
          * { box-sizing: border-box; }
          .container {
            border: 2px solid var(--color-nav-border, #3c3c3c);
            border-radius: 12px; padding: 14px;
            background: var(--color-background, white);
            color: var(--color-text, black);
            font-family: system-ui, sans-serif;
          }
          .buehne {
            border: 1px solid var(--color-spacer, #a4a4a4);
            border-radius: 8px; background: var(--color-nav, #f5f5f5);
            overflow-x: auto; margin-bottom: 10px;
          }
          svg { display: block; margin: 0 auto; max-width: 100%; height: auto; }
          .schiene { stroke: var(--color-text, black); stroke-width: 2.5; opacity: 0.75; }
          .schwelle { stroke: var(--color-spacer, #a4a4a4); stroke-width: 4; }
          .prellbock { fill: #b91c1c; }
          .beschriftung { fill: var(--color-text, black); font-size: 13px; font-weight: 600; }
          .klein { fill: var(--color-text, black); font-size: 12px; opacity: 0.85; }
          .wagen { transition: transform 0.45s ease; }
          .wagen .nummer { transition: transform 0.45s ease; }
          .wagen rect {
            fill: var(--color-background, white);
            stroke: var(--color-brand, #007864); stroke-width: 2.5;
          }
          .wagen text {
            fill: var(--color-text, black); font-weight: 700; font-size: 15px;
            text-anchor: middle; dominant-baseline: middle;
            font-family: ui-monospace, monospace;
          }
          .wagen.gesucht rect { stroke-dasharray: 5 3; stroke-width: 3.5; }
          .wagen.fertig rect { fill: var(--color-brand, #007864); }
          .wagen.fertig text { fill: var(--color-background, white); }
          .wagen.falsch rect { fill: #b91c1c; stroke: #b91c1c; }
          .wagen.falsch text { fill: white; }
          .steuerung { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 10px; }
          button {
            font: inherit; font-size: 0.9em; padding: 6px 12px; border-radius: 6px; cursor: pointer;
            border: 1px solid var(--color-brand, #007864);
            background: var(--color-background, white); color: var(--color-text, black);
          }
          button.haupt { background: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); color: var(--color-background, white); font-weight: 600; }
          button:disabled { opacity: 0.4; cursor: default; }
          .protokoll { font-size: 0.88em; margin-bottom: 8px; }
          .protokoll .schritte { font-family: ui-monospace, monospace; font-weight: 700; letter-spacing: 0.06em; }
          .meldung { font-size: 0.9em; padding: 8px 10px; border-radius: 6px; border-left: 4px solid var(--color-spacer, #a4a4a4); }
          .meldung.ok { border-color: var(--color-sync-ok, #15803d); }
          .meldung.fehler, .meldung.warnung { border-color: var(--color-sync-error, #b91c1c); }
          .eigene { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; font-size: 0.88em; }
          .eigene input {
            font: inherit; padding: 5px 8px; width: 12em; border-radius: 6px;
            border: 1px solid var(--color-spacer, #a4a4a4);
            background: var(--color-background, white); color: var(--color-text, black);
          }
          .eingabefehler { color: var(--color-sync-error, #b91c1c); width: 100%; }
        </style>
        <div class="container">
          <div class="buehne">
            <svg viewBox="0 0 ${breite} ${hoehe}" width="${breite}" height="${hoehe}" role="img" aria-label="Gleisplan des Rangierbahnhofs">
              ${schwellen.join("")}
              ${schiene(10, GLEIS_Y - 8, breite - 10, GLEIS_Y - 8)}
              ${schiene(10, GLEIS_Y + 8, J - 8, GLEIS_Y + 8)}
              ${schiene(J + 8, GLEIS_Y + 8, breite - 10, GLEIS_Y + 8)}
              ${schiene(J - 8, GLEIS_Y + 8, J - 8, stumpfEnde)}
              ${schiene(J + 8, GLEIS_Y + 8, J + 8, stumpfEnde)}
              <rect class="prellbock" x="${J - 18}" y="${stumpfEnde}" width="36" height="9" rx="2"/>
              <text class="beschriftung" x="14" y="${GLEIS_Y - 26}">Einfahrgleis</text>
              <text class="klein" x="${J - 22}" y="${GLEIS_Y - 26}" text-anchor="end">vorne →</text>
              <text class="beschriftung" x="${breite - 14}" y="${GLEIS_Y - 26}" text-anchor="end">Ausfahrgleis</text>
              <text class="klein" x="${breite - 14}" y="${GLEIS_Y + 30}" text-anchor="end">→ Zielbahnhöfe</text>
              <text class="beschriftung" x="${J + 30}" y="${GLEIS_Y + 52}">Abstellgleis</text>
              <text class="klein" x="${J + 30}" y="${GLEIS_Y + 68}">↑ Ein- und Ausfahrt nur hier</text>
              <text class="klein" x="${J + 30}" y="${stumpfEnde + 8}">Prellbock</text>
              ${wagen.join("")}
            </svg>
          </div>
          <div class="steuerung">
            <button class="haupt knopf-a" title="vordersten Wagen des Einfahrgleises auf das Abstellgleis schieben">A: aufs Abstellgleis</button>
            <button class="haupt knopf-z" title="vorderen Wagen des Abstellgleises ans Ende des Ausfahrgleises ziehen">Z: aufs Ausfahrgleis</button>
            <button class="knopf-zurueck">↶ Rückgängig</button>
            <button class="knopf-neu">Neu starten</button>
          </div>
          <div class="protokoll">Schritte (<span class="anzahl">0</span>): <span class="schritte">–</span></div>
          <div class="meldung"></div>
          ${this.eigeneModus ? `
          <div class="eigene">
            <label>Eigener Zug (vorne zuerst): <input type="text" value="${esc(this.startZug.join(", "))}"></label>
            <button class="knopf-eigene">Zug übernehmen</button>
            ${this.eingabeFehler ? `<span class="eingabefehler">${esc(this.eingabeFehler)}</span>` : ""}
          </div>` : ""}
        </div>`;

      const r = this.shadowRoot;
      r.querySelector(".knopf-a").addEventListener("click", () => this.schrittA());
      r.querySelector(".knopf-z").addEventListener("click", () => this.schrittZ());
      r.querySelector(".knopf-zurueck").addEventListener("click", () => this.rueckgaengig());
      r.querySelector(".knopf-neu").addEventListener("click", () => this.neuStarten());
      if (this.eigeneModus) {
        r.querySelector(".knopf-eigene").addEventListener("click", () => this.uebernehmen());
        r.querySelector(".eigene input").addEventListener("keydown", (e) => {
          if (e.key === "Enter") this.uebernehmen();
        });
      }
      // Erste Stellung ohne Animation setzen.
      r.querySelectorAll(".wagen").forEach((g) => (g.style.transition = "none"));
      this.aktualisieren();
      requestAnimationFrame(() => r.querySelectorAll(".wagen").forEach((g) => (g.style.transition = "")));
    }
  }

  customElements.define("oop-rangierbahnhof", OopRangierbahnhof);
}
