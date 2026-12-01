// Logische Schaltungen simulieren – mit Schaltzeichen nach DIN EN 60617 (Rechtecke mit
// &, ≥1, =1, 1). Eingänge werden durch Anklicken umgeschaltet, Leitungen mit Signal 1
// leuchten. Die Schaltung wird als Text beschrieben:
//
//   eingaenge="A, B"  schaltung="S = xor(A, B); C = und(A, B)"
//
// Gatter: und, oder, nicht, xor, nand, nor (und/oder/xor/nand/nor auch mit mehr als zwei
// Eingängen). Ausgänge sind die Gatter, die nicht weiterverwendet werden, oder die Liste
// in `ausgaenge`. Mit `waehlbar` werden Gatter zu Fragezeichen, deren Art die Lernenden
// selbst festlegen; `soll` gibt dann die gewünschte Wahrheitstabelle vor.
const LS_ARTEN = {
  und: { zeichen: "&", f: (xs) => xs.every(Boolean), neg: false, name: "UND" },
  oder: { zeichen: "≥1", f: (xs) => xs.some(Boolean), neg: false, name: "ODER" },
  nicht: { zeichen: "1", f: (xs) => !xs[0], neg: true, name: "NICHT" },
  xor: { zeichen: "=1", f: (xs) => xs.filter(Boolean).length % 2 === 1, neg: false, name: "XOR" },
  nand: { zeichen: "&", f: (xs) => !xs.every(Boolean), neg: true, name: "NAND" },
  nor: { zeichen: "≥1", f: (xs) => !xs.some(Boolean), neg: true, name: "NOR" },
};

class LogikSchaltung extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.werte = {};
    this.gewaehlt = {};
    this.tabellenEingabe = {};
    this.geprueft = null;
    this.fehler = "";
  }

  async connectedCallback() {
    this.eingaengeText = this.getAttribute("eingaenge") || "A, B";
    this.schaltungText = this.getAttribute("schaltung") || "Y = und(A, B)";
    this.ausgaengeText = this.getAttribute("ausgaenge") || "";
    this.waehlbarListe = (this.getAttribute("waehlbar") || "")
      .split(",").map((s) => s.trim()).filter(Boolean);
    this.artenAuswahl = (this.getAttribute("arten") || "und,oder,nicht,xor,nand,nor")
      .split(",").map((s) => s.trim().toLowerCase()).filter((a) => LS_ARTEN[a]);
    this.tabelle = (this.getAttribute("tabelle") || "aus").toLowerCase();
    this.sollText = this.getAttribute("soll") || "";
    this.editierbar = this.hasAttribute("editierbar");
    this.aufgabe = this.getAttribute("aufgabe") || "";
    await this.ladeZustand();
    this.baue();
    this.render();
  }

  // --- Zustand ------------------------------------------------------------

  // Der Speicher liegt je nach Hyperbook-Version unter hyperbook.store.db (aktuell)
  // oder als globales store-Objekt (früher).
  datenbank() {
    if (typeof hyperbook !== "undefined" && hyperbook.store && hyperbook.store.db) return hyperbook.store.db;
    if (typeof store !== "undefined" && store) return store.db || (store.custom ? store : null);
    return null;
  }

  async ladeZustand() {
    const id = this.getAttribute("id");
    const db = this.datenbank();
    if (!id || !db) return;
    try {
      const data = await db.custom.get(id);
      if (!data) return;
      const z = JSON.parse(data.payload);
      this.werte = z.werte || {};
      this.gewaehlt = z.gewaehlt || {};
      this.tabellenEingabe = z.tabellenEingabe || {};
      if (this.editierbar && z.eingaengeText) {
        this.eingaengeText = z.eingaengeText;
        this.schaltungText = z.schaltungText;
        this.ausgaengeText = z.ausgaengeText || "";
      }
    } catch (e) {
      console.error("logik-schaltung: Zustand nicht lesbar", e);
    }
  }

  async speichereZustand() {
    const id = this.getAttribute("id");
    const db = this.datenbank();
    if (!id || !db) return;
    const z = { werte: this.werte, gewaehlt: this.gewaehlt, tabellenEingabe: this.tabellenEingabe };
    if (this.editierbar) {
      Object.assign(z, {
        eingaengeText: this.eingaengeText,
        schaltungText: this.schaltungText,
        ausgaengeText: this.ausgaengeText,
      });
    }
    try {
      await db.custom.put({ id, payload: JSON.stringify(z) });
    } catch (e) {
      console.error("logik-schaltung: Zustand nicht speicherbar", e);
    }
  }

  // --- Schaltung einlesen -------------------------------------------------

  baue() {
    this.fehler = "";
    this.eingaenge = this.eingaengeText.split(",").map((s) => s.trim()).filter(Boolean);
    this.gatter = [];
    const namen = new Set(this.eingaenge);
    const zeilen = this.schaltungText.split(/[;\n]/).map((s) => s.trim()).filter(Boolean);
    for (const zeile of zeilen) {
      const m = zeile.match(/^([A-Za-z_][\wäöüÄÖÜ]*)\s*=\s*([a-zA-Z?]+)\s*\(([^)]*)\)$/);
      if (!m) {
        this.fehler = `Diese Zeile verstehe ich nicht: „${zeile}“. Schreibe zum Beispiel: Y = und(A, B)`;
        break;
      }
      const [, name, artRoh, argText] = m;
      const art = artRoh.toLowerCase();
      if (art !== "?" && !LS_ARTEN[art]) {
        this.fehler = `Unbekanntes Gatter „${artRoh}“. Erlaubt: ${Object.keys(LS_ARTEN).join(", ")}.`;
        break;
      }
      const args = argText.split(",").map((s) => s.trim()).filter(Boolean);
      for (const a of args) {
        if (!namen.has(a)) {
          this.fehler = `„${a}“ in „${zeile}“ ist weder ein Eingang noch ein Gatter weiter oben.`;
          break;
        }
      }
      if (this.fehler) break;
      if (art === "nicht" && args.length !== 1) {
        this.fehler = `Ein NICHT-Gatter hat genau einen Eingang („${zeile}“).`;
        break;
      }
      if (art !== "nicht" && art !== "?" && args.length < 2) {
        this.fehler = `Ein ${LS_ARTEN[art].name}-Gatter braucht mindestens zwei Eingänge („${zeile}“).`;
        break;
      }
      if (namen.has(name)) {
        this.fehler = `Der Name „${name}“ ist doppelt vergeben.`;
        break;
      }
      namen.add(name);
      this.gatter.push({ name, art, args, waehlbar: this.waehlbarListe.includes(name) || art === "?" });
    }
    if (this.eingaenge.length === 0) this.fehler = "Die Schaltung braucht mindestens einen Eingang.";
    if (this.eingaenge.length > 5) this.fehler = "Höchstens fünf Eingänge, sonst wird die Tabelle zu lang.";
    if (this.fehler) {
      this.gatter = [];
      this.ausgaenge = [];
      return;
    }
    const benutzt = new Set(this.gatter.flatMap((g) => g.args));
    const ausgabe = this.ausgaengeText.split(",").map((s) => s.trim()).filter(Boolean);
    this.ausgaenge = ausgabe.length
      ? ausgabe.filter((a) => namen.has(a))
      : this.gatter.filter((g) => !benutzt.has(g.name)).map((g) => g.name);
    for (const e of this.eingaenge) if (this.werte[e] === undefined) this.werte[e] = 0;
    this.soll = this.leseSoll();
    this.layout();
  }

  leseSoll() {
    // "S: 0110; C: 0001" – Zeilen der Tabelle in der Reihenfolge 00…0 bis 11…1.
    const soll = {};
    for (const teil of this.sollText.split(/[;\n]/)) {
      const m = teil.trim().match(/^([\wäöüÄÖÜ]+)\s*:\s*([01\s]+)$/);
      if (m) soll[m[1]] = m[2].replace(/\s/g, "");
    }
    return soll;
  }

  artVon(g) {
    if (!g.waehlbar) return g.art;
    return this.gewaehlt[g.name] || null;
  }

  // Werte aller Knoten für eine Belegung der Eingänge; null = unbestimmt (Gatter ohne Art).
  rechne(belegung) {
    const w = { ...belegung };
    for (const g of this.gatter) {
      const art = this.artVon(g);
      const xs = g.args.map((a) => w[a]);
      if (!art || xs.some((x) => x === null)) w[g.name] = null;
      else w[g.name] = LS_ARTEN[art].f(xs.map(Boolean)) ? 1 : 0;
    }
    return w;
  }

  belegungen() {
    const n = this.eingaenge.length;
    const zeilen = [];
    for (let k = 0; k < 2 ** n; k++) {
      const b = {};
      this.eingaenge.forEach((e, i) => (b[e] = (k >> (n - 1 - i)) & 1));
      zeilen.push(b);
    }
    return zeilen;
  }

  // --- Layout -------------------------------------------------------------

  layout() {
    const tiefe = {};
    this.eingaenge.forEach((e) => (tiefe[e] = 0));
    for (const g of this.gatter) tiefe[g.name] = 1 + Math.max(...g.args.map((a) => tiefe[a]));
    this.maxTiefe = Math.max(0, ...this.gatter.map((g) => tiefe[g.name]));
    this.tiefe = tiefe;

    const rand = 50 + 11 * Math.max(1, ...this.eingaenge.map((e) => e.length));
    const spalteX = (t) => rand + t * 150;
    const pos = {};
    const abstand = 78;
    // Eingänge gleichmäßig verteilen.
    const hoeheEingaenge = Math.max(1, this.eingaenge.length) * abstand;
    this.eingaenge.forEach((e, i) => (pos[e] = { x: spalteX(0), y: 50 + i * abstand }));

    // Gatter je Spalte: Wunschhöhe = Mittel der Quellen, dann Kollisionen auflösen.
    for (let t = 1; t <= this.maxTiefe; t++) {
      const spalte = this.gatter.filter((g) => tiefe[g.name] === t);
      spalte.forEach((g) => {
        const ys = g.args.map((a) => pos[a].y);
        g.wunsch = ys.reduce((s, y) => s + y, 0) / ys.length;
      });
      spalte.sort((a, b) => a.wunsch - b.wunsch);
      let letztes = -Infinity;
      for (const g of spalte) {
        const y = Math.max(g.wunsch, letztes + abstand);
        pos[g.name] = { x: spalteX(t), y };
        letztes = y;
      }
    }
    this.pos = pos;
    this.ausgabeX = spalteX(this.maxTiefe + 1) - 40;
    // Lampen nach Höhe sortieren und Mindestabstand erzwingen.
    this.lampeY = {};
    let letzte = -Infinity;
    const reihenfolge = this.ausgaengeText.trim()
      ? [...this.ausgaenge]
      : [...this.ausgaenge].sort((a, b) => pos[a].y - pos[b].y);
    reihenfolge.forEach((a) => {
        const y = Math.max(pos[a].y, letzte + 48);
        this.lampeY[a] = y;
        letzte = y;
      });
    const alleY = [...Object.values(pos).map((p) => p.y), ...Object.values(this.lampeY)];
    this.hoehe = Math.max(hoeheEingaenge, ...alleY.map((y) => y + 50)) + 20;
    // Ausgangsleitungen, die waagerecht durch ein Gatter laufen würden, führen unter der
    // Schaltung entlang.
    const unterkante = Math.max(...this.gatter.map((g) => pos[g.name].y + 26), 0);
    this.umweg = {};
    let kanal = 0;
    this.ausgaenge.forEach((a) => {
      const y = pos[a].y;
      const xStart = pos[a].x + 40;
      const kreuzt = this.gatter.some((g) => {
        const p = pos[g.name];
        return g.name !== a && p.x - 30 > xStart && Math.abs(p.y - y) < 30;
      });
      if (kreuzt) this.umweg[a] = unterkante + 18 + 10 * kanal++;
    });
    if (kanal) this.hoehe = Math.max(this.hoehe, unterkante + 18 + 10 * kanal + 20);
    this.breite = this.ausgabeX + 90;
  }

  // --- Zeichnen -----------------------------------------------------------

  svg() {
    // Zeichenstil wie im Logiksimulator (logik-simulator.js): Gatterkörper mit Anschluss-
    // stummeln und Pins, Schalter als Kippschalter, Ausgänge als LEDs.
    const w = this.rechne(this.werte);
    const G = 26; // halbe Gatterhöhe
    const teile = [];
    const sig = (v) => (v === 1 ? "s1" : v === 0 ? "s0" : "su");
    const pin = (x, y, v) => `<circle class="pin ${sig(v)}" cx="${x}" cy="${y}" r="3.5"/>`;
    const ausgangX = (name) => (this.eingaenge.includes(name) ? this.pos[name].x + 22 : this.pos[name].x + 40);
    const eingangY = (g, i) => {
      const p = this.pos[g.name], n = g.args.length;
      return n === 1 ? p.y : p.y - G + 10 + (i * (2 * G - 20)) / (n - 1);
    };

    // Leitungen zuerst, damit die Bauteile darüber liegen.
    const leitungen = [];
    // Je Spalte bekommt jede Quelle eine eigene senkrechte Spur.
    const spuren = {};
    this.gatter.forEach((g) => {
      const t = this.tiefe[g.name];
      spuren[t] = spuren[t] || [];
      g.args.forEach((a) => {
        if (!spuren[t].includes(a)) spuren[t].push(a);
      });
    });
    this.gatter.forEach((g) => {
      const p = this.pos[g.name];
      g.args.forEach((a, i) => {
        const x1 = ausgangX(a), y1 = this.pos[a].y;
        const x2 = p.x - 38, y2 = eingangY(g, i);
        const spur = spuren[this.tiefe[g.name]].indexOf(a);
        const xm = x2 - 12 - (spur % 7) * 9;
        leitungen.push({ d: `M ${x1} ${y1} H ${xm} V ${y2} H ${x2}`, v: w[a] });
      });
    });
    this.ausgaenge.forEach((a, i) => {
      const q = this.pos[a];
      const ly = this.lampeY[a];
      const xm = this.ausgabeX - 30 - i * 9;
      const ende = this.ausgabeX - 22;
      const d = this.umweg[a] !== undefined
        ? `M ${ausgangX(a)} ${q.y} H ${ausgangX(a) + 14 + i * 6} V ${this.umweg[a]} H ${xm} V ${ly} H ${ende}`
        : `M ${ausgangX(a)} ${q.y} H ${xm} V ${ly} H ${ende}`;
      leitungen.push({ d, v: w[a] });
    });
    for (const l of leitungen) teile.push(`<path class="wire ${sig(l.v)}" d="${l.d}"/>`);

    // Abzweigpunkte an Quellen mit mehreren Zielen.
    const ziele = {};
    this.gatter.forEach((g) => g.args.forEach((a) => (ziele[a] = (ziele[a] || 0) + 1)));
    this.ausgaenge.forEach((a) => (ziele[a] = (ziele[a] || 0) + 1));
    Object.entries(ziele).forEach(([a, z]) => {
      if (z > 1) teile.push(`<circle class="jn ${sig(w[a])}" cx="${ausgangX(a) + 8}" cy="${this.pos[a].y}" r="4"/>`);
    });

    // Eingänge als Kippschalter.
    this.eingaenge.forEach((e) => {
      const p = this.pos[e];
      const v = w[e];
      teile.push(`
        <g class="schalter${v ? " an" : ""}" data-eingang="${e}" tabindex="0" role="switch" aria-checked="${v === 1}" aria-label="Eingang ${e}">
          <line class="lead ${sig(v)}" x1="${p.x + 8}" y1="${p.y}" x2="${p.x + 22}" y2="${p.y}"/>
          <rect class="sw-aussen" x="${p.x - 40}" y="${p.y - 20}" width="48" height="40" rx="9"/>
          <rect class="sw-innen" x="${p.x - 34}" y="${p.y - 13}" width="36" height="33" rx="6"/>
          <text class="sw-bit" x="${p.x - 16}" y="${p.y + 4}">${v}</text>
          ${pin(p.x + 22, p.y, v)}
          <text class="lbl" x="${p.x - 48}" y="${p.y}" text-anchor="end">${e}</text>
        </g>`);
    });

    // Gatter als Rechtecke mit Anschlussstummeln.
    this.gatter.forEach((g) => {
      const p = this.pos[g.name];
      const art = this.artVon(g);
      const info = art ? LS_ARTEN[art] : null;
      const klickbar = g.waehlbar;
      const neg = info && info.neg;
      const stummel = g.args
        .map((a, i) => {
          const y = eingangY(g, i);
          return `<line class="lead ${sig(w[a])}" x1="${p.x - 38}" y1="${y}" x2="${p.x - 25}" y2="${y}"/>${pin(p.x - 38, y, w[a])}`;
        })
        .join("");
      const vo = w[g.name];
      teile.push(`
        <g class="gatter${klickbar ? " waehlbar" : ""}" ${klickbar ? `data-gatter="${g.name}" tabindex="0" role="button" aria-label="Gatter ${g.name}: ${info ? info.name : "noch nicht festgelegt"}. Klicken zum Ändern."` : ""}>
          ${stummel}
          <line class="lead ${sig(vo)}" x1="${p.x + (neg ? 33 : 25)}" y1="${p.y}" x2="${p.x + 40}" y2="${p.y}"/>
          <rect class="body" x="${p.x - 25}" y="${p.y - G}" width="50" height="${2 * G}" rx="2"/>
          ${neg ? `<circle class="body neg" cx="${p.x + 29}" cy="${p.y}" r="4"/>` : ""}
          <text class="sym" x="${p.x}" y="${p.y}">${info ? info.zeichen : "?"}</text>
          ${pin(p.x + 40, p.y, vo)}
          <text class="gname" x="${p.x}" y="${p.y - G - 6}">${g.name}</text>
        </g>`);
    });

    // Ausgänge als LEDs.
    this.ausgaenge.forEach((a) => {
      const x = this.ausgabeX, y = this.lampeY[a], v = w[a];
      teile.push(`
        <g class="led ${sig(v)}" role="img" aria-label="Ausgang ${a}: ${v === null ? "unbestimmt" : v}">
          <line class="lead ${sig(v)}" x1="${x - 22}" y1="${y}" x2="${x - 13}" y2="${y}"/>
          ${v === 1 ? `<circle class="glow" cx="${x}" cy="${y}" r="19"/>` : ""}
          <circle class="lampe" cx="${x}" cy="${y}" r="13"/>
          ${v === 1 ? `<circle class="glanz" cx="${x - 4}" cy="${y - 4}" r="4"/>` : ""}
          <text class="led-bit" x="${x}" y="${y + 1}">${v === null ? "?" : v}</text>
          <text class="lbl" x="${x + 22}" y="${y}">${a}</text>
        </g>`);
    });

    return `<svg viewBox="0 0 ${this.breite} ${this.hoehe}" width="${this.breite}" style="max-width:100%;height:auto" role="img" aria-label="Schaltung">${teile.join("")}</svg>`;
  }

  istNegiert(name) {
    const g = this.gatter.find((x) => x.name === name);
    if (!g) return false;
    const art = this.artVon(g);
    return !!(art && LS_ARTEN[art].neg);
  }

  tabelleHtml() {
    if (this.tabelle === "aus" || this.fehler) return "";
    const zeilen = this.belegungen();
    const aktuell = this.eingaenge.map((e) => this.werte[e]).join("");
    const ausfuellen = this.tabelle === "ausfuellen";
    const kopf = `<tr>${this.eingaenge.map((e) => `<th>${e}</th>`).join("")}${this.ausgaenge
      .map((a, i) => `<th class="${i === 0 ? "trenn" : ""}">${a}</th>`)
      .join("")}</tr>`;
    const koerper = zeilen
      .map((b) => {
        const schluessel = this.eingaenge.map((e) => b[e]).join("");
        const w = this.rechne(b);
        const zellen = this.ausgaenge
          .map((a, i) => {
            const trenn = i === 0 ? "trenn" : "";
            if (!ausfuellen) return `<td class="${trenn}${w[a] === 1 ? " v1" : ""}">${w[a] === null ? "?" : w[a]}</td>`;
            const eingabe = this.tabellenEingabe[`${a}:${schluessel}`] ?? "";
            let zustand = "";
            if (this.geprueft === "tabelle") zustand = String(w[a]) === eingabe ? "richtig" : "falsch";
            return `<td class="${trenn}"><button class="tz ${zustand}" data-zelle="${a}:${schluessel}" aria-label="${a} bei ${schluessel}">${eingabe}</button></td>`;
          })
          .join("");
        return `<tr class="${schluessel === aktuell ? "aktiv" : ""}" data-zeile="${schluessel}">${this.eingaenge
          .map((e) => `<td class="${b[e] ? "v1" : ""}">${b[e]}</td>`)
          .join("")}${zellen}</tr>`;
      })
      .join("");
    return `
      <div class="tabelle">
        <table><thead>${kopf}</thead><tbody>${koerper}</tbody></table>
        <div class="klein">${ausfuellen ? "Klicke in die Ausgabespalte: leer → 0 → 1. Ein Klick auf die Eingänge einer Zeile stellt sie in der Schaltung ein." : "Ein Klick auf eine Zeile stellt diese Eingänge in der Schaltung ein."}</div>
        ${ausfuellen ? `<button class="knopf primaer" data-aktion="tabelle-pruefen">Tabelle prüfen</button>` : ""}
      </div>`;
  }

  meldungHtml() {
    if (this.geprueft === "tabelle") {
      const alle = this.belegungen().every((b) => {
        const s = this.eingaenge.map((e) => b[e]).join("");
        const w = this.rechne(b);
        return this.ausgaenge.every((a) => String(w[a]) === (this.tabellenEingabe[`${a}:${s}`] ?? ""));
      });
      return alle
        ? `<div class="meldung ok">✔ Die Tabelle stimmt.</div>`
        : `<div class="meldung falsch">Rot markierte Felder stimmen nicht. Stelle die Eingänge in der Schaltung ein und lies die Lampe ab.</div>`;
    }
    if (this.geprueft === "soll") {
      const offen = this.gatter.filter((g) => g.waehlbar && !this.artVon(g));
      if (offen.length) return `<div class="meldung falsch">Lege zuerst für jedes Fragezeichen ein Gatter fest.</div>`;
      const fehlerhaft = [];
      this.belegungen().forEach((b, k) => {
        const w = this.rechne(b);
        for (const [a, bits] of Object.entries(this.soll)) {
          if (bits[k] !== undefined && String(w[a]) !== bits[k]) {
            fehlerhaft.push(this.eingaenge.map((e) => `${e}=${b[e]}`).join(", ") + ` → ${a} soll ${bits[k]} sein`);
          }
        }
      });
      return fehlerhaft.length === 0
        ? `<div class="meldung ok">✔ Die Schaltung erfüllt die Vorgabe.</div>`
        : `<div class="meldung falsch">Noch nicht. Zum Beispiel: ${fehlerhaft[0]}.</div>`;
    }
    return "";
  }

  render() {
    const hatSoll = Object.keys(this.soll || {}).length > 0;
    const sollTabelle = hatSoll && !this.fehler ? this.sollTabelleHtml() : "";
    this.shadowRoot.innerHTML = `
      <style>
        /* Farben und Formen wie im Logiksimulator (logik-simulator.js), aus dem Hyperbook-Thema */
        :host {
          display: block; margin: 1em 0;
          --bg: var(--color-background, #fff); --panel: var(--color-background, #fff); --panel-2: var(--color-nav, #f4f7fb);
          --ink: var(--color-text, #1e293b); --line: var(--color-nav-border, #d7dde5);
          --muted: color-mix(in srgb, var(--color-text-deactivated, #64748b) 70%, var(--ink));
          --accent: var(--color-brand, #2563eb); --accent-weak: color-mix(in srgb, var(--accent) 18%, transparent);
          --one: #16a34a; --one-weak: #dcfce7; --one-text: color-mix(in srgb, #16a34a 65%, var(--ink));
          --zero: color-mix(in srgb, #9aa5b4 70%, var(--ink));
          --unbestimmt: var(--zero);
          --ok: color-mix(in srgb, #16a34a 70%, var(--ink)); --falsch: color-mix(in srgb, #dc2626 75%, var(--ink));
        }
        .rahmen { border: 1px solid var(--line); border-radius: 8px; overflow: hidden; background: var(--bg); color: var(--ink); }
        .aufgabe { padding: 10px 14px; border-bottom: 1px solid var(--line); background: var(--panel-2); }
        .flaeche {
          display: flex; gap: 20px; flex-wrap: wrap; align-items: flex-start; justify-content: center; padding: 16px;
          background-color: var(--bg);
          background-image: radial-gradient(circle, color-mix(in srgb, var(--line) 45%, var(--bg)) 1.1px, transparent 1.3px);
          background-size: 20px 20px;
        }
        .zeichnung { overflow-x: auto; max-width: 100%; }
        svg text { font-family: inherit; fill: var(--ink); }
        svg .wire { fill: none; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
        svg .wire.s1 { stroke-width: 3.6; }
        svg .lead { stroke-width: 2.5; stroke-linecap: round; }
        svg .s0 { stroke: var(--zero); } svg .s1 { stroke: var(--one); } svg .su { stroke: var(--unbestimmt); stroke-dasharray: 5 4; }
        svg .jn { stroke: none; } svg .jn.s0 { fill: var(--zero); } svg .jn.s1 { fill: var(--one); } svg .jn.su { fill: var(--unbestimmt); }
        svg .pin { fill: var(--panel); stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: none; }
        svg .pin.s1 { fill: var(--one); stroke: var(--one); }
        svg .body { fill: var(--panel); stroke: var(--ink); stroke-width: 2; }
        svg .sym { font-weight: 750; font-size: 19px; text-anchor: middle; dominant-baseline: central; pointer-events: none; }
        svg .gname { font-size: 11px; font-weight: 600; fill: var(--muted); text-anchor: middle; }
        svg .lbl { font-size: 15px; font-weight: 750; dominant-baseline: central; }
        svg .waehlbar .body { fill: var(--accent-weak); stroke: var(--accent); stroke-dasharray: 6 3; }
        svg .waehlbar .neg { stroke-dasharray: none; fill: var(--panel); }
        svg .waehlbar:hover .body { stroke-width: 3; }
        svg .sw-aussen { fill: #f1f5f9; stroke: #475569; stroke-width: 2; }
        svg .sw-innen { fill: #cbd5e1; }
        svg .sw-bit { font-size: 18px; font-weight: 750; text-anchor: middle; dominant-baseline: central; fill: #334155; }
        svg .schalter.an .sw-aussen { fill: var(--one-weak); stroke: var(--one); }
        svg .schalter.an .sw-innen { fill: #15803d; }
        svg .schalter.an .sw-bit { fill: #fff; }
        svg .schalter:hover .sw-aussen { stroke-width: 3; }
        svg .lampe { fill: #e2e8f0; stroke: #475569; stroke-width: 2; }
        svg .led.s1 .lampe { fill: #22c55e; stroke: #22c55e; }
        svg .led.su .lampe { stroke-dasharray: 4 3; }
        svg .glow { fill: #22c55e; opacity: .25; }
        svg .glanz { fill: #fff; opacity: .6; }
        svg .led-bit { font-size: 13px; font-weight: 750; text-anchor: middle; dominant-baseline: central; fill: #334155; }
        svg .led.s1 .led-bit { fill: #052e16; }
        svg .schalter, svg .waehlbar { cursor: pointer; }
        svg .schalter:focus, svg .waehlbar:focus { outline: none; }
        svg .schalter:focus-visible .sw-aussen, svg .waehlbar:focus-visible .body { stroke: var(--accent); stroke-width: 4; }
        /* Tabellen wie die Wertetabelle des Simulators */
        table {
          border-collapse: separate; border-spacing: 0; font-variant-numeric: tabular-nums; font-size: 14px;
          background: var(--panel); border: 1px solid var(--line); border-radius: 8px; overflow: hidden;
        }
        th, td { padding: 4px 12px; text-align: center; border-bottom: 1px solid var(--line); }
        tbody tr:last-child td { border-bottom: none; }
        th { background: var(--panel-2); font-weight: 700; color: color-mix(in srgb, var(--accent) 45%, var(--ink)); }
        th.trenn ~ th, th.trenn { color: color-mix(in srgb, #ea580c 55%, var(--ink)); }
        th.trenn, td.trenn { border-left: 2px solid var(--line); }
        td { color: var(--muted); }
        td.v1 { color: var(--one-text); font-weight: 750; }
        tbody tr { cursor: pointer; }
        tbody tr:hover td { background: var(--panel-2); }
        tr.aktiv td { background: color-mix(in srgb, #facc15 35%, transparent) !important; color: var(--ink); }
        .soll caption { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .07em; color: var(--muted); padding-bottom: 4px; }
        button.tz {
          width: 30px; height: 26px; border: 1.5px dashed var(--accent); border-radius: 6px;
          background: var(--panel); color: var(--ink); font: inherit; font-weight: 700; cursor: pointer;
        }
        button.tz.richtig { border-style: solid; border-color: var(--ok); background: color-mix(in srgb, #16a34a 15%, var(--panel)); }
        button.tz.falsch { border-style: solid; border-color: var(--falsch); background: color-mix(in srgb, #dc2626 15%, var(--panel)); }
        .tabelle { display: grid; gap: 6px; justify-items: start; }
        .klein { font-size: 12.5px; color: var(--muted); max-width: 22em; line-height: 1.4; }
        /* Knöpfe wie im Simulator */
        .knopf {
          display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border: 1px solid var(--line); border-radius: 6px;
          background: var(--panel); color: var(--ink); font: inherit; font-size: 14px; cursor: pointer;
        }
        .knopf:hover { background: var(--panel-2); }
        .knopf.primaer { background: color-mix(in srgb, var(--accent) 75%, var(--ink)); border-color: transparent; color: var(--bg); }
        .knopf.primaer:hover { filter: brightness(1.08); }
        .leiste {
          display: flex; gap: 8px 12px; align-items: center; flex-wrap: wrap; padding: 6px 10px;
          border-top: 1px solid var(--line); background: var(--panel-2);
        }
        .legende { font-size: 12.5px; color: var(--muted); flex: 1; min-width: 14em; }
        .meldung { padding: 8px 14px; border-top: 1px solid var(--line); font-weight: 600; }
        .meldung.ok { color: var(--ok); }
        .meldung.falsch { color: var(--falsch); }
        .editor { padding: 10px 14px 14px; display: grid; gap: 6px; border-top: 1px solid var(--line); }
        .editor label { font-size: 13px; font-weight: 600; color: var(--muted); }
        .editor input, .editor textarea {
          font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 16px; padding: 6px 8px; border-radius: 6px;
          border: 1px solid var(--line); background: var(--panel); color: var(--ink);
        }
        .editor .knoepfe { display: flex; gap: 8px; flex-wrap: wrap; }
        .fehler { color: var(--falsch); padding: 12px 14px; }
        @media (pointer: coarse) { .knopf { height: 40px; } button.tz { width: 38px; height: 34px; } }
      </style>
      <div class="rahmen">
        ${this.aufgabe ? `<div class="aufgabe">${this.aufgabe}</div>` : ""}
        ${
          this.fehler
            ? `<div class="fehler">⚠ ${this.fehler}</div>`
            : `<div class="flaeche">
                <div class="zeichnung">${this.svg()}</div>
                ${this.tabelleHtml()}
                ${sollTabelle}
              </div>
              <div class="leiste">
                <div class="legende">Klicke auf einen Schalter, um den Eingang umzuschalten.${
                  this.gatter.some((g) => g.waehlbar) ? " Klicke auf ein gestricheltes Gatter, um seine Art zu wechseln." : ""
                }</div>
                ${hatSoll ? `<button class="knopf primaer" data-aktion="soll-pruefen">Schaltung prüfen</button>` : ""}
              </div>`
        }
        ${this.meldungHtml()}
        ${
          this.editierbar
            ? `<div class="editor">
                <label for="ein">Eingänge (durch Komma getrennt)</label>
                <input id="ein" value="${this.eingaengeText.replace(/"/g, "&quot;")}">
                <label for="sch">Schaltung – eine Zeile je Gatter, z. B. <code>Y = und(A, B)</code></label>
                <textarea id="sch" rows="5">${this.schaltungText.replace(/;\s*/g, "\n").replace(/</g, "&lt;")}</textarea>
                <div class="knoepfe">
                  <button class="knopf primaer" data-aktion="uebernehmen">Schaltung zeichnen</button>
                  <button class="knopf" data-aktion="zuruecksetzen">Zurücksetzen</button>
                </div>
              </div>`
            : ""
        }
      </div>`;
    this.verbinde();
  }

  sollTabelleHtml() {
    const zeilen = this.belegungen();
    const namen = Object.keys(this.soll);
    return `<table class="soll"><caption>Vorgabe</caption>
      <thead><tr>${this.eingaenge.map((e) => `<th>${e}</th>`).join("")}${namen
        .map((a, i) => `<th class="${i === 0 ? "trenn" : ""}">${a}</th>`)
        .join("")}</tr></thead>
      <tbody>${zeilen
        .map(
          (b, k) =>
            `<tr data-zeile="${this.eingaenge.map((e) => b[e]).join("")}">${this.eingaenge
              .map((e) => `<td>${b[e]}</td>`)
              .join("")}${namen.map((a, i) => `<td class="${i === 0 ? "trenn" : ""}${this.soll[a][k] === "1" ? " v1" : ""}">${this.soll[a][k] ?? ""}</td>`).join("")}</tr>`,
        )
        .join("")}</tbody></table>`;
  }

  verbinde() {
    const root = this.shadowRoot;
    const aktiviere = (el, f) => {
      el.addEventListener("click", f);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          f();
        }
      });
    };
    root.querySelectorAll("[data-eingang]").forEach((el) =>
      aktiviere(el, async () => {
        const e = el.dataset.eingang;
        this.werte[e] = this.werte[e] ? 0 : 1;
        this.render();
        this.shadowRoot.querySelector(`[data-eingang="${e}"]`)?.focus();
        await this.speichereZustand();
      }),
    );
    root.querySelectorAll("[data-gatter]").forEach((el) =>
      aktiviere(el, async () => {
        const name = el.dataset.gatter;
        const g = this.gatter.find((x) => x.name === name);
        const erlaubt = this.artenAuswahl.filter((a) => (g.args.length === 1 ? a === "nicht" : a !== "nicht"));
        const jetzt = this.gewaehlt[name];
        const i = erlaubt.indexOf(jetzt);
        this.gewaehlt[name] = i === -1 ? erlaubt[0] : i === erlaubt.length - 1 ? null : erlaubt[i + 1];
        this.geprueft = null;
        this.render();
        this.shadowRoot.querySelector(`[data-gatter="${name}"]`)?.focus();
        await this.speichereZustand();
      }),
    );
    root.querySelectorAll("tr[data-zeile]").forEach((tr) =>
      tr.addEventListener("click", (ev) => {
        if (ev.target.closest("button")) return;
        const s = tr.dataset.zeile;
        this.eingaenge.forEach((e, i) => (this.werte[e] = Number(s[i])));
        this.render();
        this.speichereZustand();
      }),
    );
    root.querySelectorAll("button.tz").forEach((b) =>
      b.addEventListener("click", async () => {
        const k = b.dataset.zelle;
        const w = this.tabellenEingabe[k] ?? "";
        this.tabellenEingabe[k] = w === "" ? "0" : w === "0" ? "1" : "";
        this.geprueft = null;
        this.render();
        await this.speichereZustand();
      }),
    );
    root.querySelector("[data-aktion=tabelle-pruefen]")?.addEventListener("click", () => {
      this.geprueft = "tabelle";
      this.render();
    });
    root.querySelector("[data-aktion=soll-pruefen]")?.addEventListener("click", () => {
      this.geprueft = "soll";
      this.render();
    });
    root.querySelector("[data-aktion=uebernehmen]")?.addEventListener("click", async () => {
      this.eingaengeText = root.getElementById("ein").value;
      this.schaltungText = root.getElementById("sch").value;
      this.ausgaengeText = "";
      this.geprueft = null;
      this.baue();
      this.render();
      await this.speichereZustand();
    });
    root.querySelector("[data-aktion=zuruecksetzen]")?.addEventListener("click", async () => {
      this.eingaengeText = this.getAttribute("eingaenge") || "A, B";
      this.schaltungText = this.getAttribute("schaltung") || "Y = und(A, B)";
      this.ausgaengeText = this.getAttribute("ausgaenge") || "";
      this.werte = {};
      this.geprueft = null;
      this.baue();
      this.render();
      await this.speichereZustand();
    });
  }
}

customElements.define("logik-schaltung", LogikSchaltung);
