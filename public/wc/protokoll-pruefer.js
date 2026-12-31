// Protokoll-Prüfer: Lernende tragen Regeln ein (Zustand, Nachricht, Antwort,
// Folgezustand). Die Komponente sucht Lücken, Mehrdeutigkeiten und Sackgassen
// und spielt Testabläufe durch.
{
  const woerter = (text) => text.trim().split(/\s+/).filter(Boolean);
  // GROSS steht wörtlich da, klein ist ein Platzhalter für ein Wort,
  // "..." am Ende eines Platzhalters nimmt den ganzen Rest auf.
  const istPlatz = (w) => w !== w.toUpperCase() && w === w.toLowerCase();
  const istEreignis = (text) => text.startsWith("[");
  const passt = (muster, text) => {
    if (istEreignis(muster) || istEreignis(text)) return muster.toLowerCase() === text.toLowerCase() ? {} : null;
    const m = woerter(muster);
    const t = woerter(text);
    const werte = {};
    for (let i = 0; i < m.length; i++) {
      if (m[i].endsWith("...") && i === m.length - 1) {
        if (t.length <= i) return null;
        werte[m[i]] = t.slice(i).join(" ");
        return werte;
      }
      if (t[i] === undefined || (!istPlatz(m[i]) && m[i] !== t[i])) return null;
      if (istPlatz(m[i])) werte[m[i]] = t[i];
    }
    return m.length === t.length ? werte : null;
  };
  // Genaue Regeln gehen vor "*". Zuerst zählt die Nachricht, dann der Zustand.
  const finde = (regeln, zustand, text) => {
    const stufen = [
      (r) => r.z === zustand && r.n !== "*" && passt(r.n, text),
      (r) => r.z === "*" && r.n !== "*" && passt(r.n, text),
      (r) => !istEreignis(text) && r.z === zustand && r.n === "*",
      (r) => !istEreignis(text) && r.z === "*" && r.n === "*",
    ];
    for (const stufe of stufen) {
      const treffer = regeln.filter(stufe);
      if (treffer.length) return treffer;
    }
    return [];
  };
  const SPALTEN = [
    ["z", "Zustand", "NEU"],
    ["n", "Nachricht", "ANMELDEN name"],
    ["a", "Antwort", "WILLKOMMEN name"],
    ["f", "Folgezustand", "WARTEND"],
  ];
  const teile = (text, trenner) => (text ?? "").split(trenner).map((t) => t.trim()).filter(Boolean);
  const liesRegel = (zeile) => {
    const [z = "", n = "", a = "", f = ""] = zeile.split("|").map((t) => t.trim());
    return { z, n, a, f };
  };
  const liesTest = (zeile) => {
    const i = zeile.indexOf(":");
    const name = i > 0 ? zeile.slice(0, i).trim() : "Testablauf";
    return { name, schritte: teile(i > 0 ? zeile.slice(i + 1) : zeile, ">") };
  };
  const el = (name, eigenschaften = {}, ...kinder) => {
    const e = document.createElement(name);
    for (const [k, v] of Object.entries(eigenschaften)) {
      if (k === "klick") e.addEventListener("click", v);
      else if (v !== undefined && v !== null) e.setAttribute(k, v);
    }
    e.append(...kinder.filter((k) => k !== null && k !== undefined));
    return e;
  };

  class ProtokollPruefer extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.regeln = [];
      this.eigeneTests = "";
    }

    async connectedCallback() {
      if (this.bereit) return; // wurde nur im Dokument verschoben
      this.bereit = true;
      this.start = (this.getAttribute("start") ?? "NEU").trim().toUpperCase();
      this.ende = teile(this.getAttribute("ende") ?? "BEENDET", ",").map((x) => x.toUpperCase());
      this.verlangt = teile(this.getAttribute("nachrichten"), ";");
      this.tests = teile(this.getAttribute("tests"), ";;").map(liesTest);
      this.regeln = this.vorgabe();
      await this.lade();
      this.baue();
      this.zeigeRegeln();
      this.zeigeText();
    }

    vorgabe() {
      const regeln = teile(this.getAttribute("regeln"), ";;").map(liesRegel);
      return regeln.length ? regeln : [{ z: this.start, n: "", a: "", f: "" }];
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
        const { regeln, eigeneTests } = JSON.parse(zeile.payload);
        const gut = Array.isArray(regeln) && regeln.every((r) => r && ["z", "n", "a", "f"].every((k) => typeof r[k] === "string"));
        if (gut && regeln.length) this.regeln = regeln.map(({ z, n, a, f }) => ({ z, n, a, f }));
        if (typeof eigeneTests === "string") this.eigeneTests = eigeneTests;
      } catch (fehler) {
        console.warn("protokoll-pruefer: Stand nicht lesbar", fehler);
      }
    }

    speichere(sofort = false) {
      clearTimeout(this.uhr);
      const schreibe = async () => {
        if (!this.id || !this.tabelle) return;
        try {
          await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, regeln: this.regeln, eigeneTests: this.eigeneTests }) });
        } catch (fehler) {
          console.warn("protokoll-pruefer: Stand nicht gespeichert", fehler);
        }
      };
      if (sofort) schreibe();
      else this.uhr = setTimeout(schreibe, 300);
    }

    // --- Prüfung --------------------------------------------------------
    pruefe() {
      const alle = this.regeln.map((r, i) => ({ nr: i + 1, z: r.z.trim().toUpperCase(), n: r.n.trim(), a: r.a.trim(), f: r.f.trim().toUpperCase() }));
      const benutzt = alle.filter((r) => r.z || r.n || r.a || r.f);
      const maengel = [];
      for (const r of benutzt) {
        const leer = SPALTEN.filter(([k]) => !r[k]).map(([, name]) => name);
        if (leer.length) maengel.push(`Regel ${r.nr}: ${leer.length > 1 ? "Es fehlen" : "Es fehlt"} ${leer.join(" und ")}. Gibt es keine Antwort, schreibe einen Strich (-).`);
      }
      const regeln = benutzt.filter((r) => r.z && r.n);
      const folge = (r, z) => (!r.f || r.f === "GLEICH" ? z : r.f);

      const zustaende = [...new Set([this.start, ...regeln.map((r) => r.z), ...regeln.map((r) => r.f)])].filter((z) => z && z !== "*" && z !== "GLEICH");
      // Welche Zustände erreicht man vom Startzustand aus?
      const erreicht = new Set([this.start]);
      for (const z of erreicht) {
        if (this.ende.includes(z)) continue;
        for (const r of regeln) if (r.z === z || r.z === "*") erreicht.add(folge(r, z));
      }
      for (const z of zustaende) {
        if (!erreicht.has(z)) maengel.push(`Zustand ${z} wird nie erreicht. Ist der Name überall gleich geschrieben?`);
        else if (!this.ende.includes(z) && !regeln.some((r) => r.z === z || r.z === "*")) maengel.push(`Zustand ${z} ist eine Sackgasse: Keine Regel führt heraus. Endzustand ist nur ${this.ende.join(", ")}.`);
      }

      const muster = this.verlangt.length ? [...this.verlangt] : [];
      for (const n of regeln.map((r) => r.n)) if (n !== "*" && !muster.some((m) => passt(m, n) || passt(n, m) || m === n)) muster.push(n);
      const probe = (m) => (istEreignis(m) ? m : woerter(m).map((w) => (istPlatz(w) ? "beispiel" : w)).join(" "));
      const offen = zustaende.filter((z) => erreicht.has(z) && !this.ende.includes(z));
      const matrix = offen.map((z) => ({ z, felder: muster.map((m) => {
        const t = finde(regeln, z, probe(m));
        return { m, regeln: t.map((r) => r.nr), art: t.length > 1 ? "doppelt" : t.length ? "ok" : istEreignis(m) ? "egal" : "fehlt" };
      }) }));

      const eigene = this.eigeneTests.split("\n").map((t) => t.trim()).filter(Boolean).map(liesTest);
      const laeufe = [...this.tests, ...eigene].map(({ name, schritte }) => {
        let z = this.start;
        const spur = [];
        let urteil = "ok";
        for (const text of schritte) {
          if (this.ende.includes(z)) {
            spur.push({ z, text, problem: `In ${z} ist das Gespräch beendet. Danach kommt nichts mehr an.` });
            urteil = "ende";
            break;
          }
          const t = finde(regeln, z, text);
          if (t.length !== 1) {
            urteil = t.length ? "doppelt" : "fehlt";
            spur.push({ z, text, problem: t.length ? `Mehrdeutig: Die Regeln ${t.map((r) => r.nr).join(" und ")} passen ${t.length > 2 ? "alle" : "beide"}.` : `Lücke: In ${z} gibt es keine Regel dafür.` });
            break;
          }
          const r = t[0];
          const werte = passt(r.n, text) ?? {};
          const neu = folge(r, z);
          spur.push({ z, text, antwort: woerter(r.a).map((w) => werte[w] ?? w).join(" ") || "-", neu, nr: r.nr });
          z = neu;
        }
        return { name, spur, urteil, z };
      });
      return { anzahl: regeln.length, maengel, muster, matrix, laeufe };
    }

    // --- Darstellung ----------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
          * { box-sizing: border-box; }
          .rahmen { padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
          .titel, h4 { font-weight: bold; margin: 0; font-size: 1rem; overflow-wrap: anywhere; }
          p { margin: 0; overflow-wrap: anywhere; }
          .klein { font-size: 0.875rem; }
          .regeln { display: grid; gap: 6px; }
          .regel, .kopf { display: grid; grid-template-columns: 2em minmax(0, 0.9fr) minmax(0, 1.2fr) minmax(0, 1.4fr) minmax(0, 0.9fr) 44px; gap: 6px; align-items: center; }
          .kopf { font-weight: bold; font-size: 0.875rem; }
          .nr { text-align: right; font-size: 0.875rem; }
          label span { display: none; }
          input, textarea { width: 100%; min-height: 44px; padding: 6px 8px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: 0.9rem monospace; }
          textarea { min-height: 96px; resize: vertical; }
          ::placeholder { color: color-mix(in srgb, var(--color-text, black) 70%, var(--color-background, white)); opacity: 1; font-style: italic; }
          button { min-height: 44px; padding: 6px 12px; border: 2px solid var(--color-brand, #9a621a); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; font-size: 0.9rem; cursor: pointer; }
          button.haupt { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
          button.weg { padding: 0; }
          button:focus-visible, input:focus-visible, textarea:focus-visible, summary:focus-visible, .breit:focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          .knoepfe { display: flex; flex-wrap: wrap; gap: 6px; }
          .ergebnis { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
          .karte { border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-background, white); padding: 10px; display: grid; gap: 8px; grid-template-columns: minmax(0, 1fr); }
          .breit { overflow-x: auto; }
          table { border-collapse: collapse; font-size: 0.875rem; }
          th, td { border: 1px solid var(--color-spacer, #a4a4a4); padding: 6px 8px; text-align: left; }
          thead th, tbody th { font-family: monospace; }
          .gut { color: color-mix(in srgb, #047857 55%, var(--color-text, black)); font-weight: bold; }
          .schlecht { color: color-mix(in srgb, #b91c1c 55%, var(--color-text, black)); font-weight: bold; }
          ol, ul { margin: 0; padding-left: 1.6em; display: grid; gap: 4px; }
          code { font-family: monospace; overflow-wrap: anywhere; }
          summary { cursor: pointer; min-height: 32px; overflow-wrap: anywhere; }
          @container (max-width: 620px) {
            .kopf { display: none; }
            .regel { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; padding: 8px; background: var(--color-background, white); }
            .nr { text-align: left; font-weight: bold; align-self: center; }
            .regel .weg { grid-row: 1; grid-column: 2; justify-self: end; width: 44px; }
            label span { display: block; font-size: 0.875rem; }
          }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <p class="aufgabe"></p>
          <p class="klein">Schreibweise: <code>GROSS</code> steht wörtlich da, <code>klein</code> ist ein Platzhalter für ein Wort, <code>text...</code> für beliebig viele Wörter. <code>[in Klammern]</code> steht ein Ereignis auf dem Server. <code>*</code> bedeutet „jeder andere Zustand“ oder „jede andere Nachricht“, <code>GLEICH</code> „der Zustand bleibt“.</p>
          <div class="regeln"></div>
          <div class="knoepfe">
            <button type="button" class="neu">Regel hinzufügen</button>
            <button type="button" class="haupt pruefen">Protokoll prüfen</button>
            <button type="button" class="zurueck">Zurücksetzen</button>
          </div>
          <details class="tests"><summary>Eigene Testabläufe</summary>
            <p class="klein">Ein Ablauf je Zeile: Name, Doppelpunkt, dann die Nachrichten mit <code>&gt;</code> getrennt.</p>
            <textarea aria-label="Eigene Testabläufe" spellcheck="false"></textarea></details>
          <details class="text"><summary>Regeln als Text (zum Kopieren und Einfügen)</summary>
            <p class="klein">Eine Regel je Zeile, Spalten mit <code>|</code> getrennt.</p>
            <textarea aria-label="Regeln als Text" spellcheck="false"></textarea>
            <div class="knoepfe"><button type="button" class="uebernehmen">Text übernehmen</button></div></details>
          <p class="meldung" role="status"></p>
          <div class="ergebnis"></div>
        </div>`;
      const $ = (sel) => this.shadowRoot.querySelector(sel);
      this.teil = $;
      $(".titel").textContent = this.getAttribute("titel") ?? "Protokoll-Prüfer";
      const aufgabe = this.getAttribute("aufgabe");
      if (aufgabe) $(".aufgabe").textContent = aufgabe;
      else $(".aufgabe").remove();
      $(".tests textarea").value = this.eigeneTests;
      $(".tests textarea").placeholder = `Zu früh: ${(this.verlangt.at(-1) ?? "ENDE")} > ${this.verlangt[0] ?? "ANMELDEN Ada"}`;
      $(".tests textarea").addEventListener("input", (e) => {
        this.eigeneTests = e.target.value;
        this.veraltet();
        this.speichere();
      });
      $(".neu").addEventListener("click", () => {
        this.regeln.push({ z: this.regeln.at(-1)?.f.replace(/^gleich$/i, "") || "", n: "", a: "", f: "" });
        this.geaendert();
        this.shadowRoot.querySelectorAll(".regel")[this.regeln.length - 1].querySelector("input").focus();
      });
      $(".pruefen").addEventListener("click", () => this.zeigeErgebnis());
      $(".zurueck").addEventListener("click", () => {
        if (!confirm("Alle eigenen Regeln und Testabläufe löschen und neu beginnen?")) return;
        this.regeln = this.vorgabe();
        this.eigeneTests = "";
        $(".tests textarea").value = "";
        this.geaendert();
      });
      $(".uebernehmen").addEventListener("click", () => {
        const neu = $(".text textarea").value.split("\n").filter((z) => z.trim()).map(liesRegel);
        if (!neu.length) return this.melde("Im Textfeld steht keine Regel.");
        this.regeln = neu;
        this.geaendert();
        this.melde(`${neu.length} ${neu.length === 1 ? "Regel" : "Regeln"} übernommen.`);
      });
    }

    melde(text) {
      this.teil(".meldung").textContent = text;
    }

    veraltet() {
      if (!this.teil(".ergebnis").childElementCount) return;
      this.teil(".ergebnis").replaceChildren();
      this.melde("Du hast etwas geändert. Prüfe das Protokoll noch einmal.");
    }

    geaendert() {
      this.veraltet();
      this.zeigeRegeln();
      this.zeigeText();
      this.speichere(true);
    }

    zeigeText() {
      this.teil(".text textarea").value = this.regeln.map((r) => `${r.z} | ${r.n} | ${r.a} | ${r.f}`).join("\n");
    }

    zeigeRegeln() {
      const kopf = el("div", { class: "kopf", "aria-hidden": "true" }, el("span"), ...SPALTEN.map(([, name]) => el("span", {}, name)));
      const zeilen = this.regeln.map((r, i) => {
        const felder = SPALTEN.map(([k, name, beispiel]) => {
          const feld = el("input", { type: "text", "aria-label": `Regel ${i + 1}: ${name}`, placeholder: i === 0 ? beispiel : "", autocomplete: "off", spellcheck: "false", autocapitalize: "off" });
          feld.value = r[k];
          feld.addEventListener("input", () => {
            r[k] = feld.value;
            this.veraltet();
            this.zeigeText();
            this.speichere();
          });
          return el("label", {}, el("span", {}, name), feld);
        });
        const weg = el("button", { type: "button", class: "weg", "aria-label": `Regel ${i + 1} löschen`, klick: () => {
          this.regeln.splice(i, 1);
          if (!this.regeln.length) this.regeln.push({ z: this.start, n: "", a: "", f: "" });
          this.geaendert();
          const alle = this.shadowRoot.querySelectorAll(".weg");
          alle[Math.min(i, alle.length - 1)].focus();
        } }, "✕");
        return el("div", { class: "regel", role: "group", "aria-label": `Regel ${i + 1}` }, el("span", { class: "nr" }, `${i + 1}`), ...felder, weg);
      });
      this.teil(".regeln").replaceChildren(kopf, ...zeilen);
    }

    zeigeErgebnis() {
      const e = this.pruefe();
      const ziel = this.teil(".ergebnis");
      if (!e.anzahl) {
        ziel.replaceChildren();
        return this.melde("Trage zuerst mindestens eine Regel mit Zustand und Nachricht ein.");
      }
      const felder = e.matrix.flatMap((z) => z.felder);
      const luecken = felder.filter((f) => f.art === "fehlt").length;
      const doppelt = felder.filter((f) => f.art === "doppelt").length;
      const geschafft = e.laeufe.filter((l) => l.urteil === "ok").length;
      const gut = !luecken && !doppelt && !e.maengel.length && geschafft === e.laeufe.length;
      const zahl = (n, einer, viele) => `${n} ${n === 1 ? einer : viele}`;
      this.melde(gut
        ? "✓ Keine Lücke, nichts mehrdeutig, alle Testabläufe laufen durch. Ob die Antworten auch sinnvoll sind, musst du selbst prüfen."
        : `✗ ${zahl(luecken, "Lücke", "Lücken")}, ${zahl(doppelt, "mehrdeutige Stelle", "mehrdeutige Stellen")}, ${zahl(e.maengel.length, "weiterer Hinweis", "weitere Hinweise")}. Erfolgreiche Testabläufe: ${geschafft} von ${e.laeufe.length}.`);
      const zeichen = { ok: (f) => el("span", { class: "gut" }, `✓ Regel ${f.regeln[0]}`), fehlt: () => el("span", { class: "schlecht" }, "✗ Lücke"), doppelt: (f) => el("span", { class: "schlecht" }, `✗ doppelt: ${f.regeln.join(", ")}`), egal: () => el("span", {}, "–") };
      const matrix = el("div", { class: "karte" }, el("h4", {}, "Zu jedem Zustand jede Nachricht"),
        el("p", { class: "klein" }, "Ein Strich steht bei Ereignissen ohne Regel. Überlege, ob sie in diesem Zustand wirklich nicht eintreten können."),
        el("div", { class: "breit", tabindex: "0", role: "group", "aria-label": "Tabelle der Zustände und Nachrichten" }, el("table", {},
          el("thead", {}, el("tr", {}, el("td", {}, ""), ...e.muster.map((m) => el("th", { scope: "col" }, m)))),
          el("tbody", {}, ...e.matrix.map((z) => el("tr", {}, el("th", { scope: "row" }, z.z), ...z.felder.map((f) => el("td", {}, zeichen[f.art](f)))))))));
      const maengel = e.maengel.length ? el("div", { class: "karte" }, el("h4", {}, "Weitere Hinweise"), el("ul", {}, ...e.maengel.map((m) => el("li", {}, m)))) : null;
      const laeufe = e.laeufe.length ? el("div", { class: "karte" }, el("h4", {}, "Testabläufe"), ...e.laeufe.map((l) => {
        const d = el("details", l.urteil === "ok" ? {} : { open: "" },
          el("summary", {}, el("span", { class: l.urteil === "ok" ? "gut" : "schlecht" }, l.urteil === "ok" ? "✓ " : "✗ "), `${l.name}${l.urteil === "ok" ? ` (endet in ${l.z})` : ""}`),
          el("ol", {}, ...l.spur.map((s) => el("li", {}, el("code", {}, s.z), ": ", el("code", {}, s.text), " → ", s.problem ? el("span", { class: "schlecht" }, s.problem) : el("span", {}, el("code", {}, s.antwort), `, weiter in `, el("code", {}, s.neu), ` (Regel ${s.nr})`)))));
        return d;
      })) : null;
      ziel.replaceChildren(...[matrix, maengel, laeufe].filter(Boolean));
    }
  }

  if (!customElements.get("protokoll-pruefer")) customElements.define("protokoll-pruefer", ProtokollPruefer);
}
