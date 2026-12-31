// KI-NIM: gegen eine Maschine spielen, die durch Belohnung und Bestrafung
// lernt. Ihr Gedächtnis sind Becher mit Perlen: ein Becher je Spielstand,
// eine Perlenfarbe je Zug. Gezogen wird zufällig, belohnt mit Perlen.
{
  const FARBEN = ["#1d4ed8", "#b45309", "#7e22ce"];
  const GEGNER = { selbst: "sich selbst", zufall: "Zufallsspieler", perfekt: "Perfekter Spieler" };
  const BLOCK = 50;

  function zufall(startwert) {
    let a = startwert >>> 0;
    const f = () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.stand = () => a;
    return f;
  }

  class Maschine {
    constructor({ hoelzer, maxZug, letzter, start, startwert }) {
      Object.assign(this, { hoelzer, maxZug, letzter, start });
      this.wuerfel = zufall(Math.imul(startwert, 2654435761) >>> 0);
      this.becher = Array.from({ length: hoelzer + 1 }, (_, n) => this.voll(n));
      this.partien = 0;
      this.verlauf = [];
    }

    voll(n) {
      return Array.from({ length: Math.min(this.maxZug, n) }, () => this.start);
    }

    // Zug, der den Gegner in eine Verluststellung bringt (0: gibt es nicht)
    guterZug(n) {
      const rest = this.letzter === "gewinnt" ? n % (this.maxZug + 1) : (n - 1) % (this.maxZug + 1);
      return rest > 0 && rest <= n ? rest : 0;
    }

    zieh(n) {
      const b = this.becher[n];
      let wurf = this.wuerfel() * b.reduce((s, x) => s + x, 0);
      for (let i = 0; i < b.length; i++) {
        wurf -= b[i];
        if (wurf < 0) return i + 1;
      }
      return b.length;
    }

    lerne(zuege, gewonnen, lohn, strafe) {
      for (const [n, zug] of zuege) {
        const b = this.becher[n];
        b[zug - 1] = Math.min(999, Math.max(0, b[zug - 1] + (gewonnen ? lohn : -strafe)));
        if (b.every((x) => x === 0)) this.becher[n] = this.voll(n);
      }
    }

    gegnerZug(art, n) {
      if (art === "selbst") return this.zieh(n);
      return (art === "perfekt" && this.guterZug(n)) || 1 + Math.floor(this.wuerfel() * Math.min(this.maxZug, n));
    }

    // Eine Trainingspartie. Die Maschine beginnt abwechselnd.
    partie(gegner, lohn, strafe) {
      const meine = [];
      const andere = [];
      let n = this.hoelzer;
      let maschineDran = this.partien % 2 === 0;
      let letzte;
      while (n > 0) {
        const zug = maschineDran ? this.zieh(n) : this.gegnerZug(gegner, n);
        (maschineDran ? meine : andere).push([n, zug]);
        n -= zug;
        letzte = maschineDran;
        maschineDran = !maschineDran;
      }
      const sieg = letzte === (this.letzter === "gewinnt");
      this.lerne(meine, sieg, lohn, strafe);
      if (gegner === "selbst") this.lerne(andere, !sieg, lohn, strafe);
      this.partien++;
      return sieg;
    }

    // Wie gut ist die Maschine? Anteil der guten Züge in Spielständen, in denen es einen gibt.
    koennen() {
      let summe = 0;
      let zahl = 0;
      this.becher.forEach((b, n) => {
        const g = this.guterZug(n);
        if (n < 2 || !g || b.length < 2) return;
        summe += b[g - 1] / b.reduce((s, x) => s + x, 0);
        zahl++;
      });
      return zahl ? summe / zahl : 0;
    }
  }

  class KiNim extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      const ganz = (name, sonst, min, max) => {
        const w = Math.round(Number(this.getAttribute(name) ?? sonst));
        return Number.isFinite(w) ? Math.min(max, Math.max(min, w)) : sonst;
      };
      this.regeln = {
        hoelzer: ganz("hoelzer", 10, 3, 21),
        maxZug: ganz("max-zug", 3, 2, 3),
        letzter: this.getAttribute("letzter") === "verliert" ? "verliert" : "gewinnt",
        start: ganz("perlen", 4, 1, 20),
        startwert: ganz("startwert", 1, 1, 9999),
      };
      this.lohn = ganz("belohnung", 1, 0, 5);
      this.strafe = ganz("bestrafung", 1, 0, 5);
      this.gegner = Object.hasOwn(GEGNER, this.getAttribute("gegner") ?? "") ? this.getAttribute("gegner") : "selbst";
      this.beginnt = "mensch";
      this.stand = { mensch: 0, maschine: 0 };
      this.zeigeGut = false;
      this.vergiss();
      await this.lade();
      this.baue();
      this.neuePartie(false);
      this.zeige();
      document.addEventListener("colorschemechange", () => requestAnimationFrame(() => this.zeichne()));
      this.beobachter = new ResizeObserver(() => this.zeichne());
      this.beobachter.observe(this.shadowRoot.querySelector(".kurve"));
    }

    vergiss() {
      this.m = new Maschine(this.regeln);
      this.m.verlauf = [[0, this.m.koennen()]];
    }

    // --- Speicher ---------------------------------------------------------
    get tabelle() {
      return window.hyperbook?.store?.db?.custom;
    }

    async lade() {
      if (!this.id || !this.tabelle) return;
      try {
        const zeile = await this.tabelle.get(this.id);
        if (!zeile) return;
        const s = JSON.parse(zeile.payload);
        if (s.version !== 1) return;
        const ok =
          Array.isArray(s.becher) &&
          s.becher.length === this.m.becher.length &&
          s.becher.every((b, n) => Array.isArray(b) && b.length === this.m.becher[n].length && b.every((x) => Number.isInteger(x) && x >= 0 && x <= 999) && (n === 0 || b.some((x) => x > 0)));
        if (!ok) return;
        this.m.becher = s.becher;
        this.m.partien = Math.max(0, Math.floor(Number(s.partien) || 0));
        if (Number.isInteger(s.wuerfel)) this.m.wuerfel = zufall(s.wuerfel);
        if (Array.isArray(s.verlauf) && s.verlauf.length && s.verlauf.every((v) => Array.isArray(v) && v.length === 2 && v.every(Number.isFinite))) this.m.verlauf = s.verlauf;
        if (Number.isInteger(s.lohn)) this.lohn = Math.min(5, Math.max(0, s.lohn));
        if (Number.isInteger(s.strafe)) this.strafe = Math.min(5, Math.max(0, s.strafe));
        if (Object.hasOwn(GEGNER, s.gegner)) this.gegner = s.gegner;
        if (s.beginnt === "maschine") this.beginnt = "maschine";
        if (Number.isInteger(s.stand?.mensch) && Number.isInteger(s.stand?.maschine)) this.stand = { mensch: s.stand.mensch, maschine: s.stand.maschine };
        this.zeigeGut = s.zeigeGut === true;
      } catch (fehler) {
        console.warn("ki-nim: Stand nicht lesbar", fehler);
      }
    }

    async speichere() {
      if (!this.id || !this.tabelle) return;
      const { becher, partien, verlauf, wuerfel } = this.m;
      try {
        await this.tabelle.put({
          id: this.id,
          payload: JSON.stringify({
            version: 1, becher, partien, verlauf, wuerfel: wuerfel.stand(),
            lohn: this.lohn, strafe: this.strafe, gegner: this.gegner, beginnt: this.beginnt, stand: this.stand, zeigeGut: this.zeigeGut,
          }),
        });
      } catch (fehler) {
        console.warn("ki-nim: Stand nicht gespeichert", fehler);
      }
    }

    // --- Partie Mensch gegen Maschine --------------------------------------
    neuePartie(sprich = true) {
      this.rest = this.regeln.hoelzer;
      this.zuege = [];
      this.vorbei = false;
      this.text = this.beginnt === "mensch" ? "Du beginnst. Nimm 1 bis " + this.regeln.maxZug + " Hölzer." : "";
      if (this.beginnt === "maschine") this.maschinenZug("Die Maschine beginnt. ");
      if (sprich) this.zeige();
    }

    maschinenZug(vorweg = "") {
      const n = this.rest;
      const zug = this.m.zieh(n);
      this.zuege.push([n, zug]);
      this.rest -= zug;
      this.text = `${vorweg ? vorweg + "Sie" : "Die Maschine"} greift in Becher ${n} und zieht eine ${zug}. Sie nimmt ${zug === 1 ? "ein Holz" : zug + " Hölzer"}.`;
      if (this.rest === 0) this.ende(this.regeln.letzter === "gewinnt");
      else this.text += " Du bist dran.";
    }

    menschZug(zug) {
      if (this.vorbei || zug > this.rest) return;
      this.rest -= zug;
      if (this.rest === 0) {
        this.text = "";
        this.ende(this.regeln.letzter !== "gewinnt");
      } else this.maschinenZug();
      this.zeige();
      const ziel = this.vorbei ? ".nochmal" : `[data-zug="${zug}"]:not(:disabled)`;
      (this.$(ziel) ?? this.$("[data-zug]:not(:disabled)"))?.focus({ preventScroll: true });
      if (this.vorbei) this.speichere();
    }

    ende(maschineSiegt) {
      this.vorbei = true;
      this.m.lerne(this.zuege, maschineSiegt, this.lohn, this.strafe);
      this.m.partien++;
      this.merkeVerlauf();
      this.stand[maschineSiegt ? "maschine" : "mensch"]++;
      const becher = this.zuege.map(([n, z]) => `Becher ${n}: Zug ${z}`).join(", ");
      const folge = !this.zuege.length
        ? "Sie kam nicht zum Zug und lernt nichts."
        : maschineSiegt
          ? `Belohnung: je ${this.lohn} ${this.lohn === 1 ? "Perle" : "Perlen"} dazu (${becher}).`
          : `Bestrafung: je ${this.strafe} ${this.strafe === 1 ? "Perle" : "Perlen"} weg (${becher}).`;
      this.text = `${this.text} ${maschineSiegt ? "Die Maschine gewinnt." : "Du gewinnst!"} ${folge}`.trim();
    }

    merkeVerlauf() {
      const v = this.m.verlauf;
      v.push([this.m.partien, Math.round(this.m.koennen() * 1000) / 1000]);
      if (v.length > 240) this.m.verlauf = v.filter((_, i) => i % 2 === 0 || i === v.length - 1);
    }

    trainiere(anzahl) {
      let siege = 0;
      const block = Math.max(1, Math.min(BLOCK, Math.floor(anzahl / 20)));
      for (let i = 1; i <= anzahl; i++) {
        if (this.m.partie(this.gegner, this.lohn, this.strafe)) siege++;
        if (i % block === 0 || i === anzahl) this.merkeVerlauf();
      }
      this.trainingstext =
        this.gegner === "selbst"
          ? `${anzahl} ${anzahl === 1 ? "Partie" : "Partien"} gegen sich selbst gespielt. Beide Seiten haben dieselben Becher benutzt.`
          : `${anzahl} ${anzahl === 1 ? "Partie" : "Partien"} gespielt (${GEGNER[this.gegner]}), davon ${siege} gewonnen.`;
      this.neuePartie(false);
      this.zeige();
      this.speichere();
    }

    // --- Aufbau -----------------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
          * { box-sizing: border-box; }
          .rahmen { padding: 14px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
          h3 { margin: 0 0 6px; font-size: 1.1rem; overflow-wrap: anywhere; }
          h4 { margin: 0 0 6px; font-size: 1rem; }
          p { margin: 6px 0; }
          .klein { font-size: .9rem; }
          .teil { margin-top: 12px; padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; background: var(--color-background, white); }
          .hoelzer { display: flex; flex-wrap: wrap; gap: 9px; min-height: 66px; align-items: center; margin: 8px 0; }
          .holz { width: 9px; height: 60px; border-radius: 4px; background: linear-gradient(#b3261e 0 13px, #c79a5b 13px); border: 1px solid var(--color-text, black); }
          .holz.weg { background: none; border-style: dashed; border-color: var(--color-spacer, #777); }
          .status { min-height: 3em; }
          .knoepfe { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; align-items: end; }
          button { min-height: 44px; padding: 6px 14px; border: 2px solid var(--color-brand, #9a621a); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; font-weight: 600; cursor: pointer; }
          button.haupt { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
          button:disabled { border-style: dashed; cursor: not-allowed; font-weight: 400; background: var(--color-background, white); color: var(--color-text, black); }
          :focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          label { display: grid; gap: 4px; font-size: .9rem; }
          select { min-height: 44px; max-width: 100%; padding: 6px 8px; border: 1px solid var(--color-spacer, #777); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: inherit; }
          .haken { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 1rem; }
          .haken input { width: 22px; height: 22px; accent-color: var(--color-brand, #9a621a); }
          .becher { display: grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: 8px; }
          .topf { padding: 6px 8px; border: 2px solid var(--color-spacer, #a4a4a4); border-top-style: dashed; border-radius: 4px 4px 14px 14px; }
          .topf.dran { border-color: var(--color-brand, #9a621a); border-style: solid; }
          .topf h5 { margin: 0 0 4px; font-size: .9rem; }
          .zeile { display: grid; grid-template-columns: 24px minmax(0, 1fr) 34px; gap: 6px; align-items: center; font-size: .85rem; margin: 3px 0; }
          .perle { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; color: white; font-weight: 700; font-size: .8rem; }
          .spur { height: 10px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 5px; overflow: hidden; }
          .spur i { display: block; height: 100%; background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); }
          .zeile span:last-child { text-align: right; }
          .gut { font-size: .85rem; font-weight: 600; margin: 4px 0 0; }
          .kurve { width: 100%; }
          canvas { display: block; width: 100%; }
          [hidden] { display: none !important; }
        </style>
        <div class="rahmen">
          <h3></h3>
          <p class="regel klein"></p>
          <div class="teil">
            <div class="hoelzer" role="img"></div>
            <p class="status" role="status"></p>
            <div class="knoepfe zuege"></div>
            <div class="knoepfe">
              <label>Es beginnt <select class="beginnt"><option value="mensch">du</option><option value="maschine">die Maschine</option></select></label>
              <button type="button" class="nochmal">Neue Partie</button>
            </div>
            <p class="klein spielstand"></p>
          </div>
          <div class="teil training">
            <h4>Schnelles Training</h4>
            <div class="knoepfe">
              <label>Gegner beim Training <select class="gegner"></select></label>
              <label>Belohnung <select class="lohn"></select></label>
              <label>Bestrafung <select class="strafe"></select></label>
            </div>
            <div class="knoepfe">
              <button type="button" class="haupt" data-partien="1">1 Partie</button>
              <button type="button" class="haupt" data-partien="100">100 Partien</button>
              <button type="button" class="haupt" data-partien="1000">1000 Partien</button>
              <button type="button" class="vergiss">Alles vergessen</button>
            </div>
            <p class="klein trainingstext" role="status"></p>
            <h4>Wie oft zieht die Maschine den besten Zug?</h4>
            <div class="kurve"><canvas role="img"></canvas></div>
          </div>
          <div class="teil">
            <h4>Das Gedächtnis der Maschine</h4>
            <p class="klein">Ein Becher je Spielstand: Becher 7 gehört zu „noch 7 Hölzer“. Jede Perle steht für einen Zug. Je mehr Perlen ein Zug hat, desto eher wird er gezogen.</p>
            <label class="haken"><input type="checkbox" class="zeige-gut"> beste Züge anzeigen</label>
            <div class="becher"></div>
          </div>
        </div>`;
      const $ = (this.$ = (wahl) => this.shadowRoot.querySelector(wahl));
      const { hoelzer, maxZug, letzter } = this.regeln;
      $("h3").textContent = this.getAttribute("titel") ?? "NIM gegen die lernende Maschine";
      $(".regel").textContent = `${hoelzer} Hölzer. Abwechselnd nimmt man 1${maxZug === 3 ? ", 2 oder 3" : " oder 2"} Hölzer. Wer das letzte Holz nimmt, ${letzter}.`;
      for (let z = 1; z <= maxZug; z++) {
        const k = Object.assign(document.createElement("button"), { type: "button", className: "haupt", textContent: z === 1 ? "1 Holz nehmen" : `${z} Hölzer nehmen` });
        k.dataset.zug = z;
        k.addEventListener("click", () => this.menschZug(z));
        $(".zuege").append(k);
      }
      const option = (wert, text) => Object.assign(document.createElement("option"), { value: wert, textContent: text });
      Object.entries(GEGNER).forEach(([w, t]) => $(".gegner").append(option(w, t)));
      for (let i = 0; i <= 5; i++) {
        $(".lohn").append(option(i, i === 0 ? "keine" : `+${i} ${i === 1 ? "Perle" : "Perlen"}`));
        $(".strafe").append(option(i, i === 0 ? "keine" : `−${i} ${i === 1 ? "Perle" : "Perlen"}`));
      }
      $(".gegner").value = this.gegner;
      $(".lohn").value = this.lohn;
      $(".strafe").value = this.strafe;
      $(".beginnt").value = this.beginnt;
      $(".zeige-gut").checked = this.zeigeGut;
      $(".gegner").addEventListener("change", (e) => ((this.gegner = e.target.value), this.speichere()));
      $(".lohn").addEventListener("change", (e) => ((this.lohn = Number(e.target.value)), this.speichere()));
      $(".strafe").addEventListener("change", (e) => ((this.strafe = Number(e.target.value)), this.speichere()));
      $(".beginnt").addEventListener("change", (e) => {
        this.beginnt = e.target.value;
        this.neuePartie();
        this.speichere();
      });
      $(".nochmal").addEventListener("click", () => {
        this.neuePartie();
        this.$("[data-zug]:not(:disabled)")?.focus({ preventScroll: true });
      });
      $(".zeige-gut").addEventListener("change", (e) => {
        this.zeigeGut = e.target.checked;
        this.zeigeBecher();
        this.speichere();
      });
      this.shadowRoot.querySelectorAll("[data-partien]").forEach((k) => k.addEventListener("click", () => this.trainiere(Number(k.dataset.partien))));
      $(".vergiss").addEventListener("click", () => {
        this.vergiss();
        this.stand = { mensch: 0, maschine: 0 };
        this.trainingstext = "Die Maschine hat alles vergessen. In jedem Becher liegen wieder gleich viele Perlen.";
        this.neuePartie();
        this.speichere();
      });
      $(".training").hidden = this.hasAttribute("ohne-training");
    }

    // --- Anzeige ----------------------------------------------------------
    zeige() {
      const { hoelzer } = this.regeln;
      const reihe = this.$(".hoelzer");
      reihe.setAttribute("aria-label", `Noch ${this.rest} von ${hoelzer} Hölzern`);
      reihe.replaceChildren(...Array.from({ length: hoelzer }, (_, i) => Object.assign(document.createElement("span"), { className: "holz" + (i < this.rest ? "" : " weg") })));
      this.$(".status").textContent = `${this.rest === 0 ? "Kein Holz mehr da." : `Noch ${this.rest} ${this.rest === 1 ? "Holz" : "Hölzer"}.`} ${this.text}`;
      this.shadowRoot.querySelectorAll("[data-zug]").forEach((k) => (k.disabled = this.vorbei || Number(k.dataset.zug) > this.rest));
      this.$(".spielstand").textContent = `Gewonnen: du ${this.stand.mensch}, Maschine ${this.stand.maschine}. Die Maschine hat insgesamt ${this.m.partien} ${this.m.partien === 1 ? "Partie" : "Partien"} gespielt.`;
      this.$(".trainingstext").textContent = this.trainingstext ?? "";
      this.zeigeBecher();
      this.zeichne();
    }

    zeigeBecher() {
      const topf = (b, n) => {
        const kasten = document.createElement("div");
        kasten.className = "topf" + (this.zuege.some(([x]) => x === n) ? " dran" : "");
        kasten.append(Object.assign(document.createElement("h5"), { textContent: `Becher ${n}` }));
        const summe = b.reduce((s, x) => s + x, 0);
        b.forEach((anzahl, i) => {
          const z = document.createElement("div");
          z.className = "zeile";
          const perle = Object.assign(document.createElement("span"), { className: "perle", textContent: i + 1, title: `Zug ${i + 1}` });
          perle.style.background = FARBEN[i];
          const spur = Object.assign(document.createElement("span"), { className: "spur" });
          const balken = document.createElement("i");
          balken.style.width = `${(100 * anzahl) / summe}%`;
          spur.append(balken);
          const wert = Object.assign(document.createElement("span"), { textContent: anzahl });
          wert.setAttribute("aria-label", `${anzahl} Perlen für Zug ${i + 1}`);
          z.append(perle, spur, wert);
          kasten.append(z);
        });
        if (this.zeigeGut) {
          const g = this.m.guterZug(n);
          kasten.append(Object.assign(document.createElement("p"), { className: "gut", textContent: g ? `Bester Zug: ${g}` : "Kein Zug ist sicher." }));
        }
        return kasten;
      };
      this.$(".becher").replaceChildren(...this.m.becher.map((b, n) => [b, n]).slice(1).reverse().map(([b, n]) => topf(b, n)));
    }

    zeichne() {
      const leinwand = this.$("canvas");
      const b = leinwand.parentElement.clientWidth;
      if (!b) return;
      const h = 170;
      const dpr = window.devicePixelRatio || 1;
      leinwand.width = b * dpr;
      leinwand.height = h * dpr;
      leinwand.style.height = h + "px";
      const ctx = leinwand.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const stil = getComputedStyle(this);
      const farbe = (n, sonst) => stil.getPropertyValue(n).trim() || sonst;
      const text = farbe("--color-text", "#000");
      const { verlauf } = this.m;
      const ende = Math.max(10, verlauf.at(-1)[0]);
      const l = 48;
      const pb = b - l - 10;
      const ph = h - 50;
      ctx.font = "12px system-ui, sans-serif";
      ctx.fillStyle = text;
      ctx.strokeStyle = farbe("--color-spacer", "#a4a4a4");
      ctx.textBaseline = "middle";
      ctx.textAlign = "right";
      for (const p of [0, 50, 100]) {
        const y = 10 + ph * (1 - p / 100);
        ctx.fillText(`${p} %`, l - 6, y);
        ctx.beginPath();
        ctx.moveTo(l, y);
        ctx.lineTo(l + pb, y);
        ctx.stroke();
      }
      ctx.textBaseline = "top";
      ctx.textAlign = "left";
      ctx.fillText("0", l, h - 34);
      ctx.textAlign = "right";
      ctx.fillText(ende, l + pb, h - 34);
      ctx.textAlign = "center";
      ctx.fillText("gespielte Partien", l + pb / 2, h - 18);
      ctx.beginPath();
      verlauf.forEach(([p, k], i) => {
        const x = l + (p / ende) * pb;
        const y = 10 + ph * (1 - k);
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      });
      ctx.strokeStyle = farbe("--color-brand", "#9a621a");
      ctx.lineWidth = 2.5;
      ctx.stroke();
      const [p, k] = verlauf.at(-1);
      ctx.beginPath();
      ctx.arc(l + (p / ende) * pb, 10 + ph * (1 - k), 4, 0, 7);
      ctx.fillStyle = farbe("--color-brand", "#9a621a");
      ctx.fill();
      leinwand.setAttribute("aria-label", `Nach ${p} Partien zieht die Maschine in ${Math.round(k * 100)} Prozent der Fälle den besten Zug.`);
    }
  }

  // Für Prüfskripte erreichbar, ohne den globalen Bereich zu belegen.
  KiNim.Maschine = Maschine;

  if (!customElements.get("ki-nim")) customElements.define("ki-nim", KiNim);
}
