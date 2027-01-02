// Smart-Home-Regeln: Wenn-dann-Regeln für ein Haus schreiben und einen erfundenen
// Wintertag durchspielen. Zeigt Konflikte, Heizstunden und welche Daten abfließen.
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
  const reihe = (f) => Array.from({ length: 24 }, (_, h) => f(h));
  const zu = (h, ...bereiche) => bereiche.some(([a, b]) => h >= a && h < b);
  // Ein Tag in 24 Stunden. verrat: Was jemand aus dieser Messreihe ablesen kann.
  const SENSOREN = {
    Uhrzeit: { einheit: "Uhr", werte: reihe((h) => h) },
    Helligkeit: { einheit: "%", werte: [0, 0, 0, 0, 0, 0, 0, 5, 20, 45, 60, 70, 75, 70, 55, 35, 15, 5, 0, 0, 0, 0, 0, 0], verrat: "das Wetter und die Tageszeit, für sich allein harmlos" },
    Temperatur: { einheit: "°C", werte: [17, 17, 16, 16, 16, 16, 17, 18, 18, 17, 17, 17, 18, 18, 18, 17, 17, 18, 19, 19, 19, 18, 18, 17], verrat: "ob geheizt wird und damit, ob jemand da ist" },
    Anwesend: { auswahl: ["ja", "nein"], werte: reihe((h) => (zu(h, [8, 15]) ? "nein" : "ja")), verrat: "wann das Haus leer steht" },
    Bewegung: { auswahl: ["ja", "nein"], werte: reihe((h) => (zu(h, [6, 8], [10, 11], [15, 22]) ? "ja" : "nein")), verrat: "wann ihr schlaft, aufsteht und nach Hause kommt" },
    Fenster: { auswahl: ["offen", "zu"], werte: reihe((h) => (zu(h, [7, 8], [16, 18]) ? "offen" : "zu")), verrat: "wann gelüftet wird und wann ein Einstieg offen steht" },
  };
  const GERAETE = { Licht: ["an", "aus"], Heizung: ["an", "aus"], Rollladen: ["zu", "auf"], Alarm: ["an", "aus"] };
  const teile = (text, trenner) => (text ?? "").split(trenner).map((t) => t.trim()).filter(Boolean);

  // "Helligkeit < 20 & Anwesend = ja -> Licht = an"
  function liesRegel(text) {
    const [links, rechts] = text.split("->").map((t) => t.trim());
    const wenn = teile(links, "&").map((b) => {
      const [, sensor, op, wert] = /^(\S+)\s*([<>=])\s*(\S+)$/.exec(b) ?? [];
      return { sensor, op, wert };
    });
    const [geraet, wert] = teile(rechts, "=");
    return { wenn, geraet, wert };
  }
  const regelGut = (r) => GERAETE[r?.geraet]?.includes(r.wert) && Array.isArray(r.wenn) && r.wenn.length > 0 && r.wenn.length < 4 &&
    r.wenn.every((b) => SENSOREN[b.sensor] && (SENSOREN[b.sensor].auswahl ? SENSOREN[b.sensor].auswahl.includes(b.wert) : "<>=".includes(b.op) && typeof b.wert === "string"));

  class SmartHomeRegeln extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      // Ziel: "Licht = an @ 18-22" (von 18 bis vor 22 Uhr)
      this.ziele = teile(this.getAttribute("ziele"), ";;").map((z) => {
        const [, geraet, wert, von, bis] = /^(\S+)\s*=\s*(\S+)\s*@\s*(\d+)-(\d+)$/.exec(z) ?? [];
        if (!geraet) console.warn("smart-home-regeln: Ziel nicht lesbar", z);
        return { geraet, wert, von: Number(von), bis: Number(bis) };
      });
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeigeRegeln();
      this.zeige();
    }

    anfang() {
      const regeln = teile(this.getAttribute("regeln"), ";;").map(liesRegel).filter((r) => regelGut(r) || console.warn("smart-home-regeln: Regel nicht lesbar", r));
      return { regeln: regeln.length ? regeln : [liesRegel("Helligkeit < 20 -> Licht = an")], ort: this.getAttribute("auswertung") === "internet" ? "internet" : "haus" };
    }

    uebernimm({ regeln, ort }) {
      if (Array.isArray(regeln) && regeln.every(regelGut)) this.stand = { regeln, ort: ort === "internet" ? "internet" : "haus" };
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
        console.warn("smart-home-regeln: Stand nicht lesbar", fehler);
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
          console.warn("smart-home-regeln: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    // --- Der Tag --------------------------------------------------------
    gilt(b, h) {
      const s = SENSOREN[b.sensor];
      const ist = s.werte[h];
      if (s.auswahl) return ist === b.wert;
      const soll = Number(b.wert.replace(",", "."));
      return b.op === "<" ? ist < soll : b.op === ">" ? ist > soll : ist === soll;
    }

    spiele() {
      return Object.fromEntries(Object.entries(GERAETE).map(([geraet, werte]) => [geraet, reihe((h) => {
        const aktiv = this.stand.regeln.map((r, i) => ({ r, i })).filter(({ r }) => r.geraet === geraet && r.wenn.every((b) => this.gilt(b, h)));
        const verschieden = new Set(aktiv.map(({ r }) => r.wert));
        return { wert: verschieden.size === 1 ? aktiv[0].r.wert : werte[1], konflikt: verschieden.size > 1 ? aktiv.map(({ i }) => i + 1) : null };
      })]));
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
          .regeln, ul { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
          .regel { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; padding: 8px; border: 1px solid var(--linie); border-radius: 6px; background: var(--grund); }
          .regel input { width: 5rem; }
          .breit { overflow-x: auto; }
          table { border-collapse: collapse; font-size: .85rem; }
          th, td { min-width: 30px; height: 30px; padding: 2px 3px; border: 1px solid var(--linie); text-align: center; background: var(--grund); }
          tbody th { position: sticky; left: 0; padding: 2px 8px; text-align: left; white-space: nowrap; }
          td.aktiv { background: var(--stark); color: var(--grund); font-weight: bold; }
          td.konflikt { background: #a3231b; color: white; font-weight: bold; }
          tr.trenn > * { border-top: 3px solid var(--color-text, black); }
          ul.funde li { line-height: 1.45; }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <div class="marke">Regeln</div>
          <div class="regeln"></div>
          <div class="reihe oben"></div>
          <div class="marke">Ein Wintertag, Stunde für Stunde</div>
          <div class="breit" tabindex="0" role="region" aria-label="Tagesverlauf"></div>
          <ul class="funde" aria-live="polite"></ul>
          <div class="marke">Wo werden die Regeln ausgewertet?</div>
          <div class="reihe orte" role="group" aria-label="Ort der Auswertung"></div>
          <ul class="daten"></ul>
        </div>`;
      this.$ = (a) => this.shadowRoot.querySelector(a);
      this.$(".titel").textContent = this.getAttribute("titel") ?? "Regeln für ein Smart Home";
      this.plus = knopf("+ Regel", () => { this.stand.regeln.push(liesRegel("Uhrzeit > 21 -> Licht = aus")); this.regelnGeaendert(); });
      this.$(".oben").append(this.plus, knopf("Zurücksetzen", () => { this.stand = this.anfang(); this.regelnGeaendert(); }));
      this.orte = [["haus", "auf einem Gerät im Haus"], ["internet", "beim Anbieter im Internet"]].map(([ort, text]) => {
        const k = knopf(text, () => { this.stand.ort = ort; this.zeige(); this.speichere(); });
        k.dataset.ort = ort;
        return k;
      });
      this.$(".orte").append(...this.orte);
    }

    regelnGeaendert() {
      this.zeigeRegeln();
      this.zeige();
      this.speichere();
    }

    zeigeRegeln() {
      const wahl = (werte, wert, name, tat) => {
        const s = element("select");
        s.append(...werte.map((w) => new Option(w, w)));
        s.value = wert;
        s.setAttribute("aria-label", name);
        s.addEventListener("change", () => { tat(s.value); this.regelnGeaendert(); });
        return s;
      };
      const { regeln } = this.stand;
      this.$(".regeln").replaceChildren(...regeln.map((r, i) => {
        const zeile = element("div", "regel");
        zeile.setAttribute("role", "group");
        zeile.setAttribute("aria-label", `Regel ${i + 1}`);
        zeile.append(element("b", "", `${i + 1}.`));
        r.wenn.forEach((b, n) => {
          const s = SENSOREN[b.sensor];
          zeile.append(element("span", "", n ? "und" : "Wenn"), wahl(Object.keys(SENSOREN), b.sensor, "Sensor", (w) => {
            const neu = SENSOREN[w];
            Object.assign(b, { sensor: w, op: neu.auswahl ? "=" : "<", wert: neu.auswahl ? neu.auswahl[0] : "18" });
          }));
          if (s.auswahl) zeile.append(element("span", "", "="), wahl(s.auswahl, b.wert, "Wert", (w) => { b.wert = w; }));
          else {
            const feld = element("input");
            feld.type = "number";
            feld.value = b.wert;
            feld.setAttribute("aria-label", `Grenze in ${s.einheit}`);
            feld.addEventListener("input", () => { b.wert = feld.value; this.zeige(); this.speichere(); });
            zeile.append(wahl(["<", "=", ">"], b.op, "Vergleich", (w) => { b.op = w; }), feld, element("span", "", s.einheit));
          }
        });
        if (r.wenn.length < 3) zeile.append(knopf("+ und", () => { r.wenn.push({ sensor: "Anwesend", op: "=", wert: "ja" }); this.regelnGeaendert(); }));
        if (r.wenn.length > 1) zeile.append(knopf("– und", () => { r.wenn.pop(); this.regelnGeaendert(); }));
        zeile.append(
          element("span", "", "dann"),
          wahl(Object.keys(GERAETE), r.geraet, "Gerät", (w) => { r.geraet = w; r.wert = GERAETE[w][0]; }),
          wahl(GERAETE[r.geraet], r.wert, "Zustand", (w) => { r.wert = w; }),
        );
        const weg = knopf("✕", () => { regeln.splice(i, 1); this.regelnGeaendert(); });
        weg.setAttribute("aria-label", `Regel ${i + 1} löschen`);
        zeile.append(weg);
        return zeile;
      }));
      this.plus.disabled = regeln.length >= 10;
    }

    zeige() {
      const tag = this.spiele();
      const tabelle = element("table");
      const kopf = element("thead");
      const zeile = element("tr");
      zeile.append(element("th", "", "Uhr"), ...reihe((h) => element("th", "", String(h))));
      kopf.append(zeile);
      const rumpf = element("tbody");
      const kurz = { ja: "ja", nein: "–", offen: "offen", zu: "–" };
      const reiheAls = (name, zellen, klasse) => {
        const tr = element("tr", klasse);
        const th = element("th", "", name);
        th.scope = "row";
        tr.append(th, ...zellen);
        rumpf.append(tr);
      };
      for (const [name, s] of Object.entries(SENSOREN)) {
        if (name !== "Uhrzeit") reiheAls(s.einheit ? `${name} (${s.einheit})` : name, s.werte.map((w) => element("td", "", kurz[w] ?? String(w))));
      }
      Object.entries(tag).forEach(([name, stunden], i) => reiheAls(`→ ${name}`, stunden.map(({ wert, konflikt }) =>
        element("td", konflikt ? "konflikt" : wert === GERAETE[name][0] ? "aktiv" : "", konflikt ? "!" : wert)), i ? "" : "trenn"));
      tabelle.append(kopf, rumpf);
      this.$(".breit").replaceChildren(tabelle);

      const funde = [];
      for (const [name, stunden] of Object.entries(tag)) {
        const paare = new Map();
        stunden.forEach(({ konflikt }, h) => { if (konflikt) paare.set(konflikt.join(" und "), [...(paare.get(konflikt.join(" und ")) ?? []), h]); });
        paare.forEach((h, wer) => funde.push(`⚠ ${name}: Die Regeln ${wer} widersprechen sich (Stunde ${h.join(", ")}).`));
      }
      const heizt = tag.Heizung.map((s, h) => (s.wert === "an" ? h : -1)).filter((h) => h >= 0);
      const offen = heizt.filter((h) => SENSOREN.Fenster.werte[h] === "offen").length;
      const leer = heizt.filter((h) => SENSOREN.Anwesend.werte[h] === "nein").length;
      if (heizt.length) funde.push(`Die Heizung läuft ${heizt.length} Stunden, davon ${offen} bei offenem Fenster und ${leer} im leeren Haus.`);
      for (const z of this.ziele) {
        const falsch = reihe((h) => h).filter((h) => h >= z.von && h < z.bis && (tag[z.geraet][h].konflikt || tag[z.geraet][h].wert !== z.wert));
        funde.push(`${falsch.length ? "✗" : "✓"} Wunsch: ${z.geraet} ${z.wert} von ${z.von} bis ${z.bis} Uhr${falsch.length ? ` – klappt nicht in Stunde ${falsch.join(", ")}` : ""}`);
      }
      this.$(".funde").replaceChildren(...funde.map((f) => element("li", "", f)));

      const { ort, regeln } = this.stand;
      this.orte.forEach((k) => k.setAttribute("aria-pressed", String(k.dataset.ort === ort)));
      const benutzt = [...new Set(regeln.flatMap((r) => r.wenn.map((b) => b.sensor)))].filter((s) => SENSOREN[s].verrat);
      const daten = ort === "haus"
        ? ["Die Messwerte bleiben im Haus. Fällt das Internet aus, gelten die Regeln weiter."]
        : [...benutzt.map((s) => `${s} geht an den Anbieter und verrät: ${SENSOREN[s].verrat}.`), benutzt.length ? "Fällt das Internet aus, gelten die Regeln nicht mehr." : "Deine Regeln brauchen nur die Uhrzeit. Es fließen keine Messwerte ab."];
      this.$(".daten").replaceChildren(...daten.map((d) => element("li", "", d)));
    }
  }

  if (!customElements.get("smart-home-regeln")) customElements.define("smart-home-regeln", SmartHomeRegeln);
}
