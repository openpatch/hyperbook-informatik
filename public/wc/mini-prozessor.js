// Quelltext und Anfangsdaten sind getrennt. Erst „In RAM laden“ erzeugt
// den Startzustand, den der Prozessor für jeden Durchlauf kopiert.
const MP_MAX_ZELLEN = 2 ** 5; // Fünf Adressbits
const MP_NAMEN = ["STOPP", "LADE", "ADDIERE", "SUBTRAHIERE", "SPEICHERE", "SPRINGE", "SPRINGE BEI NULL"];
const MP_PHASEN = ["Holen", "Dekodieren", "Ausführen"];

function mpUebersetze(text, anzahl) {
  const zeile = text.split(";")[0].trim().toUpperCase();
  if (/^\d+$/.test(zeile)) {
    if (+zeile > 255) throw new Error("Eine Zahl muss zwischen 0 und 255 liegen.");
    return +zeile;
  }
  const teile = zeile.split(/\s+/);
  if (teile[0] === "STOPP") {
    if (teile.length > 1) throw new Error("STOPP braucht keine Adresse.");
    return 0;
  }
  const ziel = teile.pop();
  const op = MP_NAMEN.indexOf(teile.join(" "));
  if (op < 1) throw new Error("Gib einen Befehl mit Adresse, STOPP oder eine Zahl ein.");
  if (!/^\d+$/.test(ziel) || +ziel >= anzahl) {
    throw new Error(`Erwarte eine Adresse von 0 bis ${anzahl - 1}, z. B. ${MP_NAMEN[op]} 0.`);
  }
  return op * 32 + Number(ziel);
}

function mpBits(wert) {
  const bits = wert.toString(2).padStart(8, "0");
  return `<b>${bits.slice(0, 3)}</b> ${bits.slice(3)}`;
}

function mpBefehl(wert) {
  const op = wert >> 5;
  if (!MP_NAMEN[op]) return "unbekannt";
  return MP_NAMEN[op] + (op ? " " + (wert & 31) : "");
}

class MiniProzessor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.beobachter = new ResizeObserver(() => this.leitungen());
    this.beobachter.observe(this);
    if (this.shadowRoot.childElementCount) return;
    const vorlage = (this.getAttribute("speicher") || "LADE 5; ADDIERE 6; SPEICHERE 7; STOPP; 0; 3; 4; 0").split(";").map(t => t.trim());
    const trennung = vorlage.findLastIndex(t => /^[a-z]/i.test(t)) + 1 || vorlage.length;
    this.vorlage = {
      groesse: Math.min(MP_MAX_ZELLEN, Math.max(4, parseInt(this.getAttribute("zellen"), 10) || Math.max(8, vorlage.length))),
      quelltext: vorlage.slice(0, trennung),
      daten: vorlage.map((t, i) => i >= trennung ? t : "0"),
    };
    this.aufbauen();
    const el = id => this.element(id);
    el("ram").onscroll = () => this.leitungen();
    el("groesse").replaceChildren(...Array.from({ length: MP_MAX_ZELLEN - 3 },
      (_, i) => new Option(`${i + 4} Byte`, i + 4)));
    el("groesse").onchange = () => {
      this.sichern();
      this.ramErstellen(Number(el("groesse").value), this.daten);
      this.neustart(false);
    };
    el("rueckgaengig").onclick = () => this.wiederherstellen(this.kopie);
    el("mehr").onclick = () => this.zeileEinfuegen(this.felder.length);
    el("laden").onclick = () => this.laden();
    el("schritt").onclick = () => this.schritt();
    el("befehl").onclick = () => {
      do this.schritt();
      while (this.phase && !this.ende);
    };
    el("lauf").onclick = () => {
      if (this.timer) return this.pause();
      this.timer = setInterval(() => this.schritt(), 650);
      this.schritt();
    };
    el("reset").onclick = () => {
      this.neustart(this.geladen);
      el("ram").scrollTop = el("editor").scrollTop = 0;
    };
    el("vorlage").onclick = () => this.wiederherstellen(this.vorlage);
    this.wiederherstellen(this.vorlage);
  }

  get anzahl() { return this.zeilen.length; }

  stand() {
    return { groesse: this.anzahl, quelltext: this.felder.map(f => f.value), daten: [...this.daten] };
  }

  sichern() {
    this.kopie = this.stand();
    this.element("rueckgaengig").hidden = false;
  }

  wiederherstellen(stand) {
    this.element("rueckgaengig").hidden = true;
    this.ramErstellen(stand.groesse, stand.daten);
    this.editorErstellen(stand.quelltext);
    this.element("ram").scrollTop = this.element("editor").scrollTop = 0;
    this.neustart(false);
  }

  ramErstellen(anzahl, daten) {
    const ram = this.element("ram");
    this.element("groesse").value = anzahl;
    this.daten = Array.from({ length: anzahl }, (_, i) => daten[i] || "0");
    this.start = this.daten.map(text => /^\d+$/.test(text) && Number(text) <= 255 ? Number(text) : 0);
    this.speicher = [...this.start];
    ram.querySelectorAll(".zelle").forEach(row => row.remove());
    this.zeilen = this.daten.map((wert, i) => {
      const row = document.createElement("div");
      row.className = "zelle";
      row.innerHTML = `<span></span><span></span><input aria-label="Daten in Zelle ${i}" inputmode="numeric">`;
      const feld = row.lastElementChild;
      feld.value = wert;
      feld.onfocus = () => { if (!feld.readOnly) feld.select(); };
      feld.oninput = () => {
        this.daten[i] = feld.value;
        this.aenderung();
      };
      ram.append(row);
      return row;
    });
    this.programmLaenge = 0;
  }

  editorErstellen(zeilen) {
    const editor = this.element("editor");
    editor.querySelectorAll(".eintrag").forEach(row => row.remove());
    this.felder = zeilen.map((text, i) => {
      const nr = i + 1;
      const row = document.createElement("div");
      row.className = "eintrag";
      row.innerHTML = `<span>${nr}</span><input aria-label="Programmzeile ${nr}" spellcheck="false" autocomplete="off">
        <button title="Zeile ${nr} löschen" aria-label="Zeile ${nr} löschen">×</button>`;
      const feld = row.querySelector("input");
      feld.value = text;
      feld.oninput = () => this.aenderung();
      feld.onpaste = event => this.einfuegen(event, i);
      feld.onkeydown = event => {
        if (event.key === "Enter") {
          event.preventDefault();
          this.zeileEinfuegen(i + 1);
        }
      };
      row.querySelector("button").onclick = () => {
        this.sichern();
        const neu = this.kopie.quelltext.filter((_, j) => j !== i);
        this.editorErstellen(neu.length ? neu : [""]);
        this.aenderung();
        this.felder[Math.min(i, this.felder.length - 1)].focus();
      };
      editor.append(row);
      return feld;
    });
  }

  zeileEinfuegen(index) {
    this.sichern();
    const neu = [...this.kopie.quelltext];
    neu.splice(index, 0, "");
    this.editorErstellen(neu);
    this.aenderung();
    this.felder[index].focus();
  }

  einfuegen(event, start) {
    const zeilen = event.clipboardData.getData("text").trim().split(/\r?\n/);
    if (zeilen.length === 1) return;
    event.preventDefault();
    this.sichern();
    const neu = [...this.kopie.quelltext];
    neu.splice(start, zeilen.length, ...zeilen.map(z => z.trim()));
    this.editorErstellen(neu);
    this.aenderung();
    this.felder[start].focus();
  }

  datenfelder() {
    const belegt = this.felder.filter(f => f.value.split(";")[0].trim()).length;
    this.zeilen.forEach((row, i) => {
      const feld = row.lastElementChild;
      feld.readOnly = i < belegt || this.schritte > 0;
      feld.tabIndex = feld.readOnly ? -1 : 0;
      if (i < belegt) {
        row.title = this.geladen ? mpBefehl(this.speicher[i]) : "Für das Programm reserviert";
      } else if (this.schritte > 0) {
        row.title = "Zum Ändern der Startwerte zuerst zurücksetzen.";
      } else {
        row.title = `Startwert für Zelle ${i} eingeben (0 bis 255)`;
        if (feld.value !== this.daten[i]) feld.value = this.daten[i];
        const text = feld.value.trim();
        const ok = /^\d+$/.test(text) && Number(text) <= 255;
        row.children[1].innerHTML = ok ? mpBits(Number(text)) : "–";
        if (!ok) feld.setAttribute("aria-invalid", "true");
      }
    });
    this.element("datentipp").textContent = this.schritte > 0
      ? "Zum Ändern der Daten zuerst „Zurücksetzen“ wählen."
      : belegt >= this.anzahl ? "Kein Platz für Daten. Vergrößere den RAM oder kürze das Programm."
      : `Ab Zelle ${belegt} kannst du unter „Zahl“ Startwerte von 0 bis 255 eingeben.`;
  }

  aenderung() {
    this.pause();
    this.geladen = false;
    this.ende = true;
    this.shadowRoot.querySelectorAll("[aria-invalid]").forEach(f => f.removeAttribute("aria-invalid"));
    if (this.schritte > 0) this.neustart(false);
    else this.datenfelder();
    this.felder.forEach(feld => feld.classList.remove("aktuell"));
    this.element("meldung").textContent = "Änderungen noch nicht geladen. Klicke auf „In RAM laden“.";
    this.tasten();
  }

  laden() {
    this.aenderung();
    const quelle = this.felder.map(f => f.value);
    const programm = [];
    const nummern = [];
    let feld;
    try {
      quelle.forEach((text, i) => {
        if (!text.split(";")[0].trim()) return;
        feld = this.felder[i];
        if (programm.length >= this.anzahl) throw new Error("Zu wenig RAM. Vergrößere den Speicher oder kürze das Programm.");
        programm.push(mpUebersetze(text, this.anzahl));
        nummern.push(i);
      });
      if (!programm.length) throw new Error("Schreibe zuerst einen Befehl.");
      const start = this.daten.map((text, i) => {
        if (i < programm.length) return programm[i];
        feld = this.zeilen[i].lastElementChild;
        if (!/^\d+$/.test(text.trim()) || Number(text) > 255) throw new Error("Eine Datenzelle braucht eine Zahl von 0 bis 255.");
        return Number(text);
      });
      this.start = start;
      this.nummern = nummern;
      this.programmLaenge = programm.length;
    } catch (e) {
      feld?.setAttribute("aria-invalid", "true");
      feld?.focus();
      this.element("meldung").textContent = e.message;
      return;
    }
    this.element("ram").scrollTop = this.element("editor").scrollTop = 0;
    this.neustart(true);
  }

  element(id) {
    return this.shadowRoot.getElementById(id);
  }

  disconnectedCallback() {
    this.beobachter.disconnect();
    this.pause();
  }

  pause() {
    clearInterval(this.timer);
    this.timer = null;
    this.tasten();
  }

  tasten() {
    this.element("laden").disabled = !!this.timer;
    this.element("lauf").classList.toggle("pausieren", !!this.timer);
    this.element("lauf").textContent = this.timer ? "Pause" : "Start";
    this.element("reset").disabled = !this.geladen;
    this.element("lauf").disabled = this.ende;
    this.element("schritt").disabled = this.element("befehl").disabled = this.ende || !!this.timer;
  }

  neustart(geladen) {
    this.pause();
    this.geladen = geladen;
    this.ende = !geladen;
    this.bz = this.akku = this.phase = this.schritte = 0;
    this.br = null;
    this.speicher = [...this.start];
    this.meldung = geladen
      ? `${this.programmLaenge} Byte geladen. Der Befehlszähler steht auf 0. Mit „Schritt“ holst du den ersten Befehl aus Zelle 0.`
      : "Der Prozessor liest seine Befehle aus dem Arbeitsspeicher. Klicke zuerst auf „In RAM laden“.";
    this.anzeigen();
  }

  schritt() {
    if (this.ende) return;
    this.schritte++;
    const phase = this.phase;
    this.phase = (phase + 1) % 3;
    if (phase === 0) {
      if (this.bz >= this.anzahl) return this.halt("Der Befehlszähler zeigt hinter den Speicher.");
      const i = this.bz++;
      this.adresse = i;
      this.br = this.speicher[i];
      this.meldung = `Zelle ${i} liefert den Befehl fürs Befehlsregister. Der Befehlszähler steigt von ${i} auf ${this.bz}.`;
      return this.anzeigen(["br", "bz"], i, "lesen");
    }

    const op = this.br >> 5;
    const adr = this.br & 31;
    if (phase === 1) {
      if (!MP_NAMEN[op]) return this.halt("Für diese ersten drei Bits gibt es keinen Befehl.");
      const bits = this.br.toString(2).padStart(8, "0");
      this.meldung = `${bits.slice(0, 3)} bedeutet ${MP_NAMEN[op]}. ` +
        (op ? `${bits.slice(3)} steht für die Adresse ${adr}.` : "Die übrigen fünf Bits spielen keine Rolle.");
      return this.anzeigen(["br", "dekodiert"]);
    }

    if (!op) return this.halt("STOPP – das Programm ist beendet.");
    if (adr >= this.anzahl) return this.halt(`Zelle ${adr} gibt es in diesem Speicher nicht.`);
    const wert = this.speicher[adr];
    const alt = this.akku;
    switch (MP_NAMEN[op]) {
      case "SPRINGE BEI NULL":
        if (this.akku !== 0) {
          this.meldung = `Im Akkumulator steht ${this.akku}. Kein Sprung, weiter mit Zelle ${this.bz}.`;
          return this.anzeigen(["akku", "bz"]);
        }
        // Bei null gilt derselbe Sprung wie bei SPRINGE.
      case "SPRINGE":
        this.bz = adr;
        this.meldung = `Der Befehlszähler springt auf ${adr}. Dort geht es weiter.`;
        return this.anzeigen(["bz"]);
      case "SPEICHERE":
        this.speicher[adr] = alt;
        this.meldung = `Der Akkumulator behält die ${alt}. Eine Kopie steht jetzt in Zelle ${adr}.`;
        return this.anzeigen(["akku"], adr, "schreiben");
      case "LADE":
        this.akku = wert;
        this.meldung = `Der Akkumulator übernimmt den Wert ${wert} aus Zelle ${adr}.`;
        return this.anzeigen(["akku"], adr, "lesen");
      default: {
        const ergebnis = op === 2 ? alt + wert : alt - wert;
        this.akku = ergebnis & 255;
        const rechnung = `${alt} ${op === 2 ? "+" : "−"} ${wert} = ${ergebnis}`;
        this.meldung = `Das Rechenwerk rechnet ${rechnung}.` +
          (ergebnis === this.akku ? "" : ` Mit 8 Bit bleibt im Akkumulator ${this.akku}.`);
        return this.anzeigen(["akku", "rechnung"], adr, "lesen", rechnung, alt);
      }
    }
  }

  halt(text) {
    this.ende = true;
    this.meldung = text;
    this.pause();
    this.anzeigen(["br"]);
  }

  // Nur den gemeinsamen Ausschnitt verschieben, nicht die Buchseite.
  sichtbar(row) {
    const fenster = row.parentElement;
    const oben = fenster.firstElementChild.getBoundingClientRect().bottom;
    const unten = fenster.getBoundingClientRect().bottom;
    const zeile = row.getBoundingClientRect();
    if (zeile.top < oben) fenster.scrollTop -= Math.ceil(oben - zeile.top);
    else if (zeile.bottom > unten) fenster.scrollTop += Math.ceil(zeile.bottom - unten);
  }

  // Der Bus verbindet die tatsächlichen Positionen der Zellen und Register.
  leitungen() {
    const el = id => this.element(id);
    const box = el("modell").getBoundingClientRect();
    if (!box.width) return;
    const schmal = el("cpu").getBoundingClientRect().top > box.top + 10;
    const x = schmal ? box.width - 9 : el("ram").getBoundingClientRect().right - box.left +
      (el("cpu").getBoundingClientRect().left - el("ram").getBoundingClientRect().right) / 2;
    const anschluss = node => {
      const r = node.getBoundingClientRect();
      const mitte = node === el("operand") ? node.querySelector("code").getBoundingClientRect() : r;
      return [(!schmal && el("cpu").contains(node) ? r.left : r.right) - box.left, mitte.top + mitte.height / 2 - box.top];
    };
    const zellen = this.zeilen.map(anschluss);
    const register = ["br", "operand", "akku"].map(id => anschluss(el(id)));
    const oben = el("spalten").getBoundingClientRect().bottom - box.top;
    const unten = el("ram").getBoundingClientRect().bottom - box.top;
    const sichtbar = ([, y]) => y >= oben && y <= unten;
    const punkte = [...zellen.filter(sichtbar), ...register];
    const y = punkte.map(p => p[1]);
    const netz = `M${x} ${Math.min(...y)} V${Math.max(...y)} ` +
      punkte.map(([a,b]) => `M${a} ${b} H${x}`).join(" ");
    el("netz").setAttribute("d", netz);
    el("kern").setAttribute("d", netz);
    const { zelle, ziel, schreiben } = this.transfer;
    let weg = "";
    if (zelle !== null && sichtbar(zellen[zelle])) {
      const [von, nach] = schreiben ? [anschluss(el(ziel)), zellen[zelle]] : [zellen[zelle], anschluss(el(ziel))];
      weg = `M${von} H${x} V${nach[1]} H${nach[0]}`;
    }
    el("weg").setAttribute("d", weg);
    el("fluss").setAttribute("d", weg);
  }

  anzeigen(aktiv = [], zelle = null, richtung = "lesen", rechnung = "–", vorher = "–", operand = this.speicher[zelle]) {
    const el = id => this.element(id);
    const phase = (this.schritte - 1) % 3;
    const rechnen = aktiv.includes("rechnung");
    const ziel = phase === 0 ? "br" : rechnen ? "operand" : "akku";
    this.transfer = { zelle, ziel, schreiben: richtung === "schreiben" };
    [...el("phasen").children].forEach((teil, i) => teil.classList.toggle("aktiv", i === phase));
    for (const id of ["bz", "br", "dekodiert", "akku", "rechnung"]) {
      el(id).classList.toggle("aktiv", aktiv.includes(id));
    }
    el("bz").lastElementChild.textContent = this.bz;
    el("br").lastElementChild.innerHTML = this.br === null ? "–" : mpBits(this.br);
    el("dekodiert").lastElementChild.textContent = phase < 1 || this.br === null ? "–" : mpBefehl(this.br);
    el("akku").lastElementChild.textContent = this.akku;
    el("operand").classList.toggle("aktiv", rechnen);
    el("operand").querySelector("code").textContent = rechnen ? operand : "–";
    el("vorher").textContent = vorher;
    el("alu").classList.toggle("aktiv", rechnen);
    el("operator").textContent = rechnen ? rechnung.split(" ")[1] : "±";
    el("rechnung").textContent = rechnung;
    el("meldung").textContent = (phase >= 0 ? `Schritt ${this.schritte} · ` : "") + this.meldung;
    const register = { br:"Befehlsregister", operand:"Operand", akku:"Akkumulator" }[ziel];
    el("bus").textContent = zelle === null ? "kein Transfer" : richtung === "lesen"
      ? `Zelle ${zelle} → ${register}` : `${register} → Zelle ${zelle}`;
    el("zugriff").textContent = zelle === null ? "Kein Zugriff" : `Zelle ${zelle} ${richtung}`;
    el("zugriff").classList.toggle("aktiv", zelle !== null);
    const aktuell = this.br !== null ? this.nummern[this.adresse] : null;
    this.felder.forEach((feld, i) => feld.classList.toggle("aktuell", i === aktuell));
    this.speicher.forEach((w, i) => {
      const row = this.zeilen[i];
      row.classList.toggle("aktiv", i === zelle);
      row.classList.toggle("geladen", this.geladen && !this.schritte && i < this.programmLaenge);
      row.children[0].textContent = (!this.ende && i === this.bz ? "▶ " : "") + i;
      row.children[1].innerHTML = mpBits(w);
      const feld = row.lastElementChild;
      feld.value = w;
    });
    this.datenfelder();
    if (zelle !== null) this.sichtbar(this.zeilen[zelle]);
    if (aktuell != null) this.sichtbar(this.felder[aktuell].parentElement);
    this.leitungen();
    this.tasten();
  }

  aufbauen() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; margin:1em 0; container-type:inline-size }
        * { box-sizing:border-box }
        section {
          --grund:var(--color-background, white);
          --text:var(--color-text, #222);
          --leiste:var(--color-nav, #f5f5f5);
          --marke:var(--color-brand, #ba7720);
          --akzent:color-mix(in srgb, var(--marke) 70%, var(--text));
          --linie:color-mix(in srgb, var(--text) 20%, var(--grund));
          --rahmen:color-mix(in srgb, var(--text) 35%, var(--grund));
          --sekundaer:color-mix(in srgb, var(--text) 75%, var(--grund));
          --kopf:color-mix(in srgb, var(--marke) 17%, var(--grund));
          --feld:color-mix(in srgb, var(--marke) 6%, var(--grund));
          --rot:var(--color-sync-error, #b91c1c);
          --aktiv:color-mix(in srgb, var(--rot) 18%, var(--grund));
          --gelb:color-mix(in srgb, #ffce32 35%, var(--grund));
          background:var(--grund); color:var(--text); border:1px solid var(--linie);
          border-radius:9px; font-size:14px; line-height:1.4; overflow:hidden }
        nav, footer, #phasen, .status { display:flex; gap:6px; align-items:center; flex-wrap:wrap }
        nav, footer { padding:10px 12px; background:var(--leiste) }
        button { font:inherit; font-weight:550; color:inherit; border:1px solid var(--rahmen); border-radius:5px;
          background:var(--grund); padding:6px 10px; cursor:pointer }
        button:hover:enabled { border-color:var(--akzent); box-shadow:0 0 0 1px var(--akzent) }
        button:disabled { opacity:.5; cursor:default }
        #lauf { background:var(--akzent); color:var(--grund); border-color:var(--akzent); min-width:6em }
        #lauf::before { content:"▶ "; font-size:12px }
        #lauf.pausieren::before { content:"Ⅱ " }
        #reset, #vorlage { margin-left:auto }
        #phasen { border-block:1px solid var(--linie); background:var(--grund); color:var(--sekundaer); gap:0 }
        #phasen span { flex:1; text-align:center; padding:7px 0; font-weight:600 }
        #phasen .aktiv { background:var(--akzent); color:var(--grund) }
        #modell { position:relative; margin:14px 12px; display:grid; grid-template-columns:54% 39%; justify-content:space-between }
        [hidden] { display:none !important }
        #speicher { min-width:0; display:grid; grid-template-columns:45% 1fr; gap:10px }
        #ram, #editor, article { border:1px solid var(--rahmen); border-radius:5px; overflow:hidden }
        #ram, #editor { min-width:0; height:370px; overflow-y:auto; scroll-padding-top:86px }
        .fest { position:sticky; top:0; z-index:1; background:var(--grund) }
        .fest header { height:52px; font-size:14px; padding:6px 0 }
        .eintrag, .zelle { height:35px }
        .eintrag span { font:11px monospace; color:var(--sekundaer); align-self:center; padding:0 3px }
        .zelle input { text-align:center; font-weight:bold; padding:0; height:100% }
        .zelle input:not([readonly]) { background:var(--grund); border:1px solid var(--akzent);
          border-radius:4px; height:27px; width:calc(100% - 4px); justify-self:center }
        .zelle.aktiv input { background:transparent }
        .zelle.geladen { background:var(--kopf) }
        #laden { color:var(--grund); background:var(--akzent) }
        #editor header { align-items:center }
        #ram { background:var(--feld) }
        #editor header { background:var(--leiste) }
        #zugriff { display:block; font-size:12px; font-weight:500; letter-spacing:0 }
        #zugriff.aktiv { color:var(--rot); font-weight:bold }
        #editor header { display:grid; align-items:center }
        .spalten, .zelle { display:grid; grid-template-columns:24% 51% 25%; align-items:center; text-align:center }
        .spalten, .hinweis { font-size:12px; color:var(--sekundaer); background:var(--leiste);
          padding:6px 0; text-align:center; font-weight:600 }
        .zelle { font:bold 14px/1.5 monospace; border-top:1px solid var(--linie); white-space:nowrap }
        .zelle span:first-child { font-size:12px; color:var(--sekundaer) }
        .zelle input { border-left:1px solid var(--linie) }
        b { color:var(--akzent) }
        .eintrag { display:flex; min-width:0; border-top:1px solid var(--linie) }
        .eintrag button { border:none; border-radius:0; padding:0; width:24px; flex:none; color:var(--sekundaer); font-size:17px }
        .eintrag button:hover { color:var(--rot); background:var(--aktiv); box-shadow:none }
        select { background:var(--grund); color:var(--text); font:inherit; border:1px solid var(--rahmen); border-radius:4px; padding:5px }
        #erweitern small { flex-basis:100%; font-size:12px }
        input { border:none; min-width:0; width:100%; background:transparent; color:inherit; font:14px/1.5 monospace; padding:0 5px }
        input:focus { outline:2px solid var(--akzent); outline-offset:-2px }
        [aria-invalid] { background:var(--aktiv); box-shadow:inset 0 0 0 2px var(--rot) }
        input.aktuell { background:var(--gelb) }
        .zelle.aktiv, .aktiv code, #rechnung.aktiv { background:var(--aktiv); color:var(--text) }
        .zelle.aktiv b { color:inherit }
        #erweitern { grid-column:1; display:flex; align-items:center; gap:8px; flex-wrap:wrap;
          margin-top:8px; color:var(--sekundaer); font-size:12px }
        #mehr { color:var(--akzent) }
        #cpu { grid-column:2; grid-row:1; max-height:460px; display:flex; flex-direction:column; gap:14px; justify-content:space-between }
        article { background:var(--feld); flex:auto; display:flex; flex-direction:column }
        header { padding:7px 0; text-align:center; font-size:15px; font-weight:700; letter-spacing:.03em; background:var(--kopf) }
        .reg { display:flex; justify-content:space-between; align-items:center; padding:5px 9px; gap:3px; flex:1; font-size:13px }
        code, #rechnung { font:bold 14px/1.6 monospace; background:var(--grund); border:1px solid var(--rahmen); padding:1px 5px; min-width:4ch; text-align:center }
        #dekodiert { background:var(--kopf); flex-wrap:wrap }
        #dekodiert code { font-size:13px }
        .eingang { display:flex; text-align:center; font-size:12px; padding-top:4px }
        .eingang div { width:50% }
        .eingang code { display:table; margin:2px auto 0 }
        #alu { width:100%; max-width:390px; align-self:center; height:56px; display:block; background:
          linear-gradient(currentColor,currentColor) 25% 0 / 3px 20px no-repeat,
          linear-gradient(currentColor,currentColor) 75% 0 / 3px 20px no-repeat,
          linear-gradient(currentColor,currentColor) 50% 100% / 3px 14px no-repeat }
        #akku { margin-top:5px; background:var(--kopf) }
        #alu.aktiv { color:var(--rot) }
        #rechnung { align-self:center; margin:0; min-width:12ch }
        #leitungen { pointer-events:none; position:absolute; inset:0; width:100%; height:100%; overflow:visible }
        #fluss { animation:fluss 1s linear infinite }
        @keyframes fluss { to { stroke-dashoffset:-32 } }
        @media (prefers-reduced-motion:reduce) { #fluss { animation:none } }
        .status { padding:9px 12px; background:color-mix(in srgb, var(--rot) 7%, var(--grund)); border-left:5px solid var(--rot); gap:4px 14px }
        .status strong { color:var(--rot) }
        footer { font-size:12px }
        @container (max-width:780px) {
          #speicher { column-gap:5px }
          .zelle, input { font-size:12px }
        }
        @container (max-width:680px) {
          .spalten, .hinweis, .zelle span:first-child { font-size:11px }
          input, .zelle, code, #dekodiert code { font-size:12px }
          .reg { font-size:12px; padding:5px }
          #modell { margin:10px 6px }
          button { padding:5px; font-size:13px }
        }
        @container (max-width:620px) {
          #modell { grid-template-columns:calc(100% - 28px); gap:12px }
          #cpu { grid-column:1; grid-row:3; gap:12px }
          #phasen, nav, header { font-size:12px }
          #reset, #vorlage { margin-left:0 }
          input { padding:0 2px }
          .eintrag button { width:18px }
          .eintrag span { padding:0 1px }
          .zelle span:first-child { font-size:10px }
          #ram, #editor { height:365px }
          nav { justify-content:center; padding:6px }
          .reg { padding:4px 10px }
        }
      </style>
      <section aria-label="Mini-Prozessor">
        <nav>
          <button id="laden">In RAM laden</button>
          <button id="lauf">Start</button><button id="schritt">Schritt</button>
          <button id="befehl">Ganzer Befehl</button><button id="reset">Zurücksetzen</button>
        </nav>
        <div id="phasen">${MP_PHASEN.map((p,i) => `<span>${i+1} · ${p}</span>`).join("")}</div>
        <div id="modell">
          <div id="speicher">
            <div id="editor">
              <div class="fest"><header>Programm</header><div class="hinweis">Eingabe</div></div>
            </div>
            <div id="ram">
              <div class="fest">
                <header>Speicherwerk<span id="zugriff"></span></header>
                <div class="spalten" id="spalten"><span>Zelle</span><span>Bitmuster</span><span>Zahl</span></div>
              </div>
            </div>
          </div>
          <div id="erweitern">
            <button id="mehr">+ Zeile hinzufügen</button>
            <label>Arbeitsspeicher <select id="groesse"></select></label>
            <button id="rueckgaengig" hidden>Rückgängig</button>
            <small id="datentipp"></small>
            <small>× löscht eine Programmzeile. Prüfe danach die Sprungziele.</small>
          </div>
          <div id="cpu">
            <article><header>Steuerwerk</header>
              <div class="reg" id="bz">Befehlszähler <code></code></div>
              <div class="reg" id="br">Befehlsregister <code></code></div>
              <div class="reg" id="dekodiert">Dekodierer <code></code></div>
            </article>
            <article><header>Rechenwerk</header>
              <div class="eingang" id="operand">
                <div>Operand <code></code></div>
                <div>Akku vorher <code id="vorher"></code></div>
              </div>
              <svg id="alu" viewBox="0 0 220 58" aria-label="Recheneinheit">
                <path d="M0 10 H92 L110 23 L128 10 H220 L157 46 H63Z" fill="var(--akzent)" stroke="var(--akzent)"/>
                <text x="78" y="35" fill="var(--grund)" font-size="14" font-weight="bold">ALU</text>
                <text id="operator" x="125" y="37" fill="var(--grund)" font-size="22" font-weight="bold"></text>
              </svg>
              <div id="rechnung"></div>
              <div class="reg" id="akku">Akkumulator <code></code></div>
            </article>
          </div>
          <svg id="leitungen" aria-hidden="true">
            <defs><marker id="pfeil" orient="auto" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="14" refX="10" refY="7">
              <path d="M0 0L10 7L0 14Z" fill="var(--rot)"/></marker></defs>
            <g fill="none" stroke-linejoin="round">
              <path id="netz" stroke="var(--rahmen)" stroke-width="7"/>
              <path id="kern" stroke="var(--kopf)" stroke-width="4"/>
              <path id="weg" stroke="var(--rot)" stroke-width="5" marker-end="url(#pfeil)"/>
              <path id="fluss" stroke="var(--aktiv)" stroke-width="2" stroke-dasharray="6 10"/>
            </g>
          </svg>
        </div>
        <div class="status" role="status"><strong>Bus · <span id="bus"></span></strong><span id="meldung"></span></div>
        <footer>▶ Nächster Befehl · Gelb markiert den aktuellen Befehl.
          <button id="vorlage">Vorlage wiederherstellen</button>
        </footer>
      </section>`;
  }
}

customElements.define("mini-prozessor", MiniProzessor);
