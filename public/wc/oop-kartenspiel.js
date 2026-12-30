// Kartenspiel reihum: Ablegespiel am Tisch, von Hand gespielt. Die Komponente
// zeigt den Sachzusammenhang der Knobelaufgabe „Kartenspiel reihum“ und daneben,
// wie die Datenstrukturen der Klasse Spiel gerade belegt sind:
//   reihe            Schlange, vorne ist am Zug; nach dem Zug hinten wieder einreihen
//   ablagestapel     Stapel, nur die oberste Karte zählt
//   nachziehstapel   Stapel, verdeckt; ist er leer, wird nachgemischt (mischeNach)
//   Hand             Liste, jede Karte darf gewählt werden
//
// Regeln: Eine Karte passt, wenn Farbe oder Wert mit der obersten Ablagekarte
// übereinstimmt. Wer keine passende Karte hat, zieht. Eine 7 kehrt die Richtung um.
// Gezogen werden darf nur, wenn keine Karte passt – wie in macheEtwas().
//
// Die Startlage entspricht Teil b) der Aufgabe. Keine Attribute, kein Speichern.
//
// In einen eigenen Block gekapselt, damit sich die Hilfsfunktionen nicht mit
// denen anderer Komponenten auf derselben Seite überschneiden.

{
  const START = {
    sitze: ["Ada", "Ben", "Cem"], // im Uhrzeigersinn
    reihe: ["Ada", "Ben", "Cem"],
    haende: {
      Ada: [["gruen", 3], ["blau", 5], ["rot", 7]],
      Ben: [["rot", 2], ["gruen", 9]],
      Cem: [["blau", 7], ["gelb", 5]],
    },
    nachzieh: [["gelb", 1]], // unten -> oben
    ablage: [["rot", 5]], // unten -> oben
    uhrzeiger: true,
  };

  const FARBEN = {
    rot: { hinter: "#dc2626", text: "white", name: "rot" },
    blau: { hinter: "#2563eb", text: "white", name: "blau" },
    gruen: { hinter: "#15803d", text: "white", name: "grün" },
    gelb: { hinter: "#facc15", text: "#1f2937", name: "gelb" },
  };

  const esc = (t) => String(t).replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[z]);
  const kopie = (o) => JSON.parse(JSON.stringify(o));
  const kname = (k) => `${(FARBEN[k[0]] || { name: k[0] }).name} ${k[1]}`;

  class OopKartenspiel extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
      this.aufgedeckt = false;
      this.neuStarten();
    }

    neuStarten() {
      this.z = kopie(START);
      this.verlauf = [];
      this.zuege = 0;
      this.meldung = { art: "info", zeilen: [`${this.z.reihe[0]} ist am Zug. Klicke eine passende Karte an – oder ziehe, wenn keine passt.`] };
      this.render();
    }

    oben() {
      return this.z.ablage[this.z.ablage.length - 1];
    }

    passt(k) {
      const o = this.oben();
      return !o || k[0] === o[0] || k[1] === o[1];
    }

    sichern() {
      this.verlauf.push({ z: kopie(this.z), zuege: this.zuege });
    }

    rueckgaengig() {
      if (this.verlauf.length === 0) return;
      const v = this.verlauf.pop();
      this.z = v.z;
      this.zuege = v.zuege;
      this.meldung = { art: "info", zeilen: ["Letzten Zug zurückgenommen."] };
      this.render();
    }

    // Wer gespielt hat, wird vorne entnommen und hinten wieder eingereiht.
    weiterreichen() {
      this.z.reihe.push(this.z.reihe.shift());
    }

    // Wie kehreUm(): alle umdrehen, dann den Vordersten wieder nach hinten.
    kehreUm() {
      this.z.reihe.reverse();
      this.weiterreichen();
      this.z.uhrzeiger = !this.z.uhrzeiger;
    }

    // Wie mischeNach(): oberste Ablagekarte bleibt, der Rest kommt einzeln umgelegt
    // auf den Nachziehstapel. Liefert die umgelegten Karten in Umlegereihenfolge.
    mischeNach() {
      const oben = this.z.ablage.pop();
      const umgelegt = [];
      while (this.z.ablage.length > 0) {
        const k = this.z.ablage.pop();
        this.z.nachzieh.push(k);
        umgelegt.push(k);
      }
      if (oben) this.z.ablage.push(oben);
      return umgelegt;
    }

    lege(index) {
      const s = this.z.reihe[0];
      const hand = this.z.haende[s];
      const k = hand[index];
      if (!this.passt(k)) {
        this.meldung = { art: "fehler", zeilen: [`${kname(k)} passt weder in der Farbe noch im Wert zu ${kname(this.oben())}.`] };
        this.render();
        return;
      }
      this.sichern();
      hand.splice(index, 1);
      this.z.ablage.push(k);
      this.weiterreichen();
      this.zuege++;
      const zeilen = [`${s} legt ${kname(k)} ab und reiht sich hinten in die Schlange ein.`];
      if (k[1] === 7) {
        this.kehreUm();
        zeilen.push(`Eine 7: Die Spielrichtung kehrt sich um. ${s} bleibt hinten, die anderen stehen jetzt umgekehrt davor.`);
      }
      if (hand.length === 0) zeilen.push(`${s} hat keine Karten mehr und gewinnt!`);
      zeilen.push(`Jetzt ist ${this.z.reihe[0]} am Zug.`);
      this.meldung = { art: "ok", zeilen };
      this.render();
    }

    ziehe() {
      const s = this.z.reihe[0];
      const hand = this.z.haende[s];
      const passend = hand.find((k) => this.passt(k));
      if (passend) {
        this.meldung = { art: "fehler", zeilen: [`${s} hat eine passende Karte (${kname(passend)}) und muss nicht ziehen.`] };
        this.render();
        return;
      }
      this.sichern();
      const zeilen = [];
      if (this.z.nachzieh.length === 0) {
        const umgelegt = this.mischeNach();
        if (umgelegt.length > 0) {
          zeilen.push(`Der Nachziehstapel ist leer – mischeNach(): ${kname(this.oben())} bleibt liegen, ${umgelegt.map(kname).join(", dann ")} ${umgelegt.length === 1 ? "wird" : "werden"} einzeln auf den Nachziehstapel gelegt.`);
        }
      }
      const k = this.z.nachzieh.pop();
      if (k) {
        hand.push(k);
        zeilen.push(`${s} kann nicht legen und zieht ${kname(k)}. Die Karte kommt ans Ende der Hand.`);
      } else {
        zeilen.push(`${s} kann nicht legen, aber es gibt keine Karte zum Ziehen.`);
      }
      this.weiterreichen();
      this.zuege++;
      zeilen.push(`Jetzt ist ${this.z.reihe[0]} am Zug.`);
      this.meldung = { art: "ok", zeilen };
      this.render();
    }

    // --- Zeichnen ------------------------------------------------------------

    karteHtml(k, extra = "", attr = "") {
      const f = FARBEN[k[0]] || { hinter: "#666", text: "white", name: k[0] };
      return `<span class="karte ${extra}" style="background:${f.hinter};color:${f.text}" title="${esc(kname(k))}" ${attr}><span class="w">${k[1]}</span><span class="f">${esc(f.name)}</span></span>`;
    }

    sitzHtml(name, i, n) {
      const winkel = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      const links = 50 + 37 * Math.cos(winkel);
      const oben = 52 + 32 * Math.sin(winkel);
      const amZug = this.z.reihe[0] === name;
      const hand = this.z.haende[name]
        .map((k, j) =>
          amZug
            ? `<button class="karten-knopf" data-index="${j}">${this.karteHtml(k, this.passt(k) ? "passend" : "")}</button>`
            : this.karteHtml(k, "klein"),
        )
        .join("");
      return `
        <div class="sitz ${amZug ? "am-zug" : ""}" style="left:${links}%;top:${oben}%">
          <div class="sname">${esc(name)}${amZug ? ' <span class="marke">am Zug</span>' : ""}</div>
          <div class="hand">${hand || '<span class="leer">keine Karten</span>'}</div>
        </div>`;
    }

    render() {
      const z = this.z;
      const n = z.sitze.length;
      const ablageListe = z.ablage.slice().reverse();
      const nachziehListe = z.nachzieh.slice().reverse();
      const pfeil = z.uhrzeiger ? "↻" : "↺";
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
          @media (max-width: 700px) { .spalten { grid-template-columns: 1fr; } }
          .tisch {
            position: relative; height: 430px; border-radius: 50% / 42%;
            background: var(--color-nav, #f5f5f5);
            border: 2px solid var(--color-spacer, #a4a4a4);
          }
          .mitte {
            position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
            display: flex; gap: 18px; align-items: flex-end;
          }
          .stapelbild { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 0.8em; }
          .rueckseite {
            width: 42px; height: 60px; border-radius: 6px;
            background: repeating-linear-gradient(45deg, var(--color-brand, #007864) 0 5px, transparent 5px 10px);
            border: 2px solid var(--color-brand, #007864);
            display: flex; align-items: center; justify-content: center; font-weight: 700;
          }
          .rueckseite .anz { background: var(--color-background, white); border-radius: 4px; padding: 0 4px; }
          .richtung { position: absolute; left: 50%; top: calc(50% + 52px); transform: translateX(-50%); font-size: 0.85em; white-space: nowrap; }
          .richtung .pf { font-size: 1.6em; vertical-align: middle; color: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); }
          .sitz {
            position: absolute; transform: translate(-50%, -50%);
            background: var(--color-background, white);
            border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px;
            padding: 5px 7px; max-width: 46%; min-width: 120px;
          }
          .sitz.am-zug { border: 2px solid var(--color-brand, #007864); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-brand, #007864) 25%, transparent); }
          .sname { font-weight: 700; margin-bottom: 4px; }
          .marke { font-size: 0.75em; font-weight: 600; color: var(--color-background, white); background: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); border-radius: 999px; padding: 0 6px; }
          .hand { display: flex; flex-wrap: wrap; gap: 4px; }
          .karte {
            display: inline-flex; flex-direction: column; align-items: center; justify-content: center;
            width: 42px; height: 60px; border-radius: 6px; font-weight: 700; line-height: 1.1;
            border: 2px solid rgba(0,0,0,0.25);
          }
          .karte .w { font-size: 1.3em; }
          .karte .f { font-size: 0.65em; font-weight: 600; }
          .karte.klein { width: 32px; height: 44px; }
          .karte.klein .w { font-size: 1em; }
          .karte.passend { outline: 3px solid var(--color-sync-ok, #15803d); outline-offset: 1px; }
          .karten-knopf { all: unset; cursor: pointer; border-radius: 6px; }
          .karten-knopf:hover .karte, .karten-knopf:focus-visible .karte { transform: translateY(-3px); }
          .leer { font-size: 0.85em; opacity: 0.75; font-style: italic; }
          h4 { margin: 0 0 6px; font-size: 1em; }
          .struktur { border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; padding: 8px 10px; margin-bottom: 8px; }
          .struktur code { font-family: ui-monospace, monospace; font-size: 0.92em; }
          .art { font-size: 0.8em; opacity: 0.8; }
          .schlange { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; margin-top: 4px; }
          .schlange .el {
            border: 1.5px solid var(--color-brand, #007864); border-radius: 5px; padding: 2px 8px;
            font-family: ui-monospace, monospace; font-size: 0.9em;
          }
          .schlange .el.vorn { background: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); color: var(--color-background, white); }
          .ende { font-size: 0.75em; opacity: 0.8; }
          .stapelliste { display: flex; flex-direction: column; gap: 3px; margin-top: 4px; align-items: flex-start; }
          .zeile { display: flex; gap: 6px; align-items: center; font-size: 0.85em; }
          .verdeckt { font-size: 0.85em; opacity: 0.8; }
          label { font-size: 0.85em; display: inline-flex; gap: 4px; align-items: center; cursor: pointer; }
          .meldung { margin-top: 12px; padding: 8px 10px; border-radius: 6px; border-left: 4px solid var(--color-spacer, #a4a4a4); }
          .meldung.ok { border-color: var(--color-sync-ok, #15803d); }
          .meldung.fehler { border-color: var(--color-sync-error, #b91c1c); }
          .meldung p { margin: 2px 0; }
          .unten { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; align-items: center; }
          button.k {
            font: inherit; font-size: 0.9em; padding: 6px 12px; border-radius: 6px; cursor: pointer;
            border: 1px solid var(--color-brand, #007864);
            background: var(--color-background, white); color: var(--color-text, black);
          }
          button.k.haupt { background: color-mix(in srgb, var(--color-brand, #007864) 80%, var(--color-text, black)); color: var(--color-background, white); font-weight: 600; }
          button.k:disabled { opacity: 0.4; cursor: default; }
          .zuege { font-size: 0.85em; opacity: 0.8; margin-left: auto; }
        </style>
        <div class="container">
          <div class="spalten">
            <div class="tisch">
              ${z.sitze.map((name, i) => this.sitzHtml(name, i, n)).join("")}
              <div class="mitte">
                <div class="stapelbild">
                  <div class="rueckseite"><span class="anz">${z.nachzieh.length}</span></div>
                  Nachziehstapel
                </div>
                <div class="stapelbild">
                  ${this.oben() ? this.karteHtml(this.oben()) : '<span class="leer">leer</span>'}
                  Ablagestapel
                </div>
              </div>
              <div class="richtung"><span class="pf">${pfeil}</span> ${z.uhrzeiger ? "im Uhrzeigersinn" : "gegen den Uhrzeigersinn"}</div>
            </div>
            <div>
              <h4>So sieht es im Objekt <code>Spiel</code> aus</h4>
              <div class="struktur">
                <code>reihe</code> <span class="art">Queue&lt;Spieler&gt;</span>
                <div class="schlange"><span class="ende">vorne</span>${z.reihe.map((r, i) => `<span class="el${i === 0 ? " vorn" : ""}">${esc(r)}</span>`).join("")}<span class="ende">hinten</span></div>
              </div>
              <div class="struktur">
                <code>ablagestapel</code> <span class="art">Stack&lt;Karte&gt;, oben zuerst</span>
                <div class="stapelliste">${ablageListe.map((k, i) => `<span class="zeile">${this.karteHtml(k, "klein")}${i === 0 ? "← top()" : ""}</span>`).join("") || '<span class="leer">leer</span>'}</div>
              </div>
              <div class="struktur">
                <code>nachziehstapel</code> <span class="art">Stack&lt;Karte&gt;, oben zuerst</span>
                <div><label><input type="checkbox" class="aufdecken" ${this.aufgedeckt ? "checked" : ""}> aufdecken</label></div>
                ${this.aufgedeckt
                  ? `<div class="stapelliste">${nachziehListe.map((k, i) => `<span class="zeile">${this.karteHtml(k, "klein")}${i === 0 ? "← top()" : ""}</span>`).join("") || '<span class="leer">leer</span>'}</div>`
                  : `<div class="verdeckt">${z.nachzieh.length} ${z.nachzieh.length === 1 ? "Karte" : "Karten"}, verdeckt</div>`}
              </div>
              <div class="art">Jede Hand ist eine <code>List&lt;Karte&gt;</code> – vorne die erste Karte.</div>
            </div>
          </div>
          <div class="meldung ${this.meldung.art}">${this.meldung.zeilen.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
          <div class="unten">
            <button class="k haupt knopf-ziehen">${esc(z.reihe[0])} zieht eine Karte</button>
            <button class="k knopf-zurueck" ${this.verlauf.length === 0 ? "disabled" : ""}>↶ Rückgängig</button>
            <button class="k knopf-neu">Neu starten</button>
            <span class="zuege">Züge: ${this.zuege}</span>
          </div>
        </div>`;

      const r = this.shadowRoot;
      r.querySelectorAll(".karten-knopf").forEach((b) => b.addEventListener("click", () => this.lege(Number(b.dataset.index))));
      r.querySelector(".knopf-ziehen").addEventListener("click", () => this.ziehe());
      r.querySelector(".knopf-zurueck").addEventListener("click", () => this.rueckgaengig());
      r.querySelector(".knopf-neu").addEventListener("click", () => this.neuStarten());
      r.querySelector(".aufdecken").addEventListener("change", (e) => {
        this.aufgedeckt = e.target.checked;
        this.render();
      });
    }
  }

  customElements.define("oop-kartenspiel", OopKartenspiel);
}
