// Krypto-Werkbank: mit einfachen Verfahren ver- und entschlüsseln, Häufigkeiten
// zählen und beim Caesar-Verfahren alle Schlüssel durchprobieren.
// Nur zum Lernen: Keines der Verfahren schützt echte Daten.
{
  const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const VERFAHREN = {
    caesar: "Caesar",
    mono: "Buchstabentausch",
    vigenere: "Vigenère",
    xor: "XOR",
  };
  // Ungefährer Anteil der Buchstaben in deutschen Texten in Prozent.
  const DEUTSCH = {
    A: 6.5, B: 1.9, C: 3.1, D: 5.1, E: 17.4, F: 1.7, G: 3.0, H: 4.8, I: 7.6,
    J: 0.3, K: 1.2, L: 3.4, M: 2.5, N: 9.8, O: 2.5, P: 0.8, Q: 0.0, R: 7.0,
    S: 7.3, T: 6.2, U: 4.4, V: 0.7, W: 1.9, X: 0.0, Y: 0.0, Z: 1.1,
  };
  const LEER = ".".repeat(26);

  const grossbuchstaben = (text) =>
    text.normalize("NFC").replace(/ß/g, "SS").toUpperCase()
      .replace(/Ä/g, "AE").replace(/Ö/g, "OE").replace(/Ü/g, "UE");
  const verschiebe = (zeichen, um) => {
    const i = ALPHABET.indexOf(zeichen);
    return i < 0 ? zeichen : ALPHABET[(((i + um) % 26) + 26) % 26];
  };
  const caesar = (text, um) => [...text].map((z) => verschiebe(z, um)).join("");
  const alsHex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, "0").toUpperCase()).join(" ");
  const alsBits = (byte) => byte.toString(2).padStart(8, "0");
  // Liefert null, wenn der Text keine vollständigen Hexadezimalzahlen enthält.
  const ausHex = (text) => {
    const ziffern = text.replace(/\s+/g, "");
    if (ziffern.length % 2 || /[^0-9a-f]/i.test(ziffern)) return null;
    return Uint8Array.from(ziffern.match(/../g) ?? [], (paar) => parseInt(paar, 16));
  };
  const zufallsbytes = (anzahl) => {
    const bytes = new Uint8Array(anzahl);
    for (let i = 0; i < anzahl; i += 65536) crypto.getRandomValues(bytes.subarray(i, i + 65536));
    return bytes;
  };
  const element = (name, klasse, text) => {
    const e = document.createElement(name);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  class KryptoWerkbank extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      const gewuenscht = (this.getAttribute("verfahren") ?? "").split(",").map((v) => v.trim());
      this.erlaubt = gewuenscht.filter((v) => VERFAHREN[v]);
      if (!this.erlaubt.length) this.erlaubt = Object.keys(VERFAHREN);
      this.werkzeuge = (this.getAttribute("werkzeuge") ?? "haeufigkeiten,durchprobieren").split(",").map((v) => v.trim());
      this.sortiert = false;
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      const stand = {
        verfahren: this.erlaubt[0],
        entschluesseln: this.getAttribute("richtung") === "entschluesseln",
        text: this.getAttribute("text") ?? "TREFFEN UM ACHT",
        schluessel: { caesar: 3, mono: LEER, vigenere: "HUND", xor: "" },
      };
      const vorgabe = this.getAttribute("schluessel");
      if (vorgabe !== null) {
        const wert = this.erlaubt[0] === "caesar" ? Number(vorgabe) : this.erlaubt[0] === "xor" ? vorgabe : grossbuchstaben(vorgabe);
        if (this.schluesselPasst(this.erlaubt[0], wert)) stand.schluessel[this.erlaubt[0]] = wert;
        else console.warn("krypto-werkbank: unpassender Schlüssel", vorgabe);
      }
      return stand;
    }

    schluesselPasst(verfahren, wert) {
      if (verfahren === "caesar") return Number.isInteger(wert) && wert >= 0 && wert < 26;
      if (typeof wert !== "string") return false;
      if (verfahren !== "mono") return true;
      const buchstaben = wert.replace(/\./g, "");
      return /^[A-Z.]{26}$/.test(wert) && new Set(buchstaben).size === buchstaben.length;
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
        const s = JSON.parse(zeile.payload);
        const passt = this.erlaubt.includes(s.verfahren) && typeof s.entschluesseln === "boolean" &&
          typeof s.text === "string" && Object.keys(VERFAHREN).every((v) => this.schluesselPasst(v, s.schluessel?.[v]));
        if (passt) this.stand = { verfahren: s.verfahren, entschluesseln: s.entschluesseln, text: s.text, schluessel: s.schluessel };
      } catch (fehler) {
        console.warn("krypto-werkbank: Stand nicht lesbar", fehler);
      }
    }

    // Kurze Pause, damit beim Tippen nicht jeder Buchstabe gespeichert wird.
    speichere() {
      clearTimeout(this.uhr);
      if (!this.id || !this.tabelle) return;
      this.uhr = setTimeout(async () => {
        try {
          await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, ...this.stand }) });
        } catch (fehler) {
          console.warn("krypto-werkbank: Stand nicht gespeichert", fehler);
        }
      }, 300);
    }

    // --- Rechnen --------------------------------------------------------
    // Liefert { ausgabe, geheim, hinweis, bits }.
    rechne() {
      const { verfahren, entschluesseln: zurueck, schluessel } = this.stand;
      if (verfahren === "xor") return this.rechneXor();
      const text = grossbuchstaben(this.stand.text);
      let ausgabe = "";
      let hinweis = "";
      if (verfahren === "caesar") {
        ausgabe = caesar(text, zurueck ? -schluessel.caesar : schluessel.caesar);
        if (schluessel.caesar === 0) hinweis = "Mit dem Schlüssel 0 bleibt der Text unverändert.";
      } else if (verfahren === "mono") {
        const karte = zurueck ? this.umkehrung() : schluessel.mono;
        ausgabe = [...text].map((z) => (ALPHABET.includes(z) ? karte[ALPHABET.indexOf(z)].replace(".", "·") : z)).join("");
        const offen = karte.split(".").length - 1;
        if (offen) hinweis = `Buchstaben ohne Zuordnung: ${offen} von 26. Im Ergebnis steht dafür ·`;
      } else {
        const wort = grossbuchstaben(schluessel.vigenere).replace(/[^A-Z]/g, "");
        if (!wort) return { ausgabe: "", geheim: "", hinweis: "Gib ein Schlüsselwort aus Buchstaben ein." };
        let i = 0;
        ausgabe = [...text].map((z) => {
          if (!ALPHABET.includes(z)) return z;
          const um = ALPHABET.indexOf(wort[i++ % wort.length]);
          return verschiebe(z, zurueck ? -um : um);
        }).join("");
      }
      return { ausgabe, geheim: zurueck ? text : ausgabe, hinweis };
    }

    rechneXor() {
      const { entschluesseln: zurueck, text, schluessel } = this.stand;
      const eingabe = zurueck ? ausHex(text) : new TextEncoder().encode(text);
      if (!eingabe) return { ausgabe: "", hinweis: "Der Geheimtext muss aus Paaren von Hexadezimalziffern bestehen, zum Beispiel 4F 0A." };
      const k = ausHex(schluessel.xor);
      if (!k) return { ausgabe: "", hinweis: "Der Schlüssel muss aus Paaren von Hexadezimalziffern bestehen, zum Beispiel 4F 0A." };
      if (!k.length) return { ausgabe: "", hinweis: "Gib einen Schlüssel ein oder erzeuge einen." };
      const ergebnis = eingabe.map((b, i) => b ^ k[i % k.length]);
      const klar = zurueck ? ergebnis : eingabe;
      const geheim = zurueck ? eingabe : ergebnis;
      const hinweis = k.length < eingabe.length
        ? `Der Schlüssel hat ${k.length} Byte, der Text ${eingabe.length}. Der Schlüssel wird wiederholt und ist damit kein Einmalschlüssel.`
        : `Der Schlüssel (${k.length} Byte) ist mindestens so lang wie der Text (${eingabe.length} Byte).`;
      return {
        ausgabe: zurueck ? new TextDecoder().decode(ergebnis) : alsHex(ergebnis),
        hinweis,
        bits: [...klar.slice(0, 8)].map((b, i) => ({
          zeichen: b > 32 && b < 127 ? String.fromCharCode(b) : b === 32 ? "␣" : "?",
          klar: alsBits(b), schluessel: alsBits(k[i % k.length]), geheim: alsBits(geheim[i]),
        })),
        laenge: klar.length,
      };
    }

    umkehrung() {
      return [...ALPHABET].map((g) => {
        const i = this.stand.schluessel.mono.indexOf(g);
        return i < 0 ? "." : ALPHABET[i];
      }).join("");
    }

    // Ordnet Klartextbuchstabe -> Geheimtextbuchstabe zu; jeder kommt nur einmal vor.
    ordneZu(klar, geheim) {
      const karte = [...this.stand.schluessel.mono];
      if (geheim !== ".") karte.forEach((z, i) => { if (z === geheim) karte[i] = "."; });
      karte[klar] = geheim;
      this.stand.schluessel.mono = karte.join("");
    }

    setzeAnOrt(ort, buchstabe) {
      if (!this.stand.entschluesseln) return this.ordneZu(ort, buchstabe);
      const alt = this.stand.schluessel.mono.indexOf(ALPHABET[ort]);
      if (alt >= 0) this.ordneZu(alt, ".");
      if (buchstabe !== ".") this.ordneZu(ALPHABET.indexOf(buchstabe), ALPHABET[ort]);
    }

    // --- Darstellung ----------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
          * { box-sizing: border-box; }
          [hidden] { display: none !important; }
          .rahmen { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 14px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); color: var(--color-text, black); }
          .titel { font-weight: bold; overflow-wrap: anywhere; }
          .reihe { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
          button, input, textarea { font: inherit; color: var(--color-text, black); background: var(--color-background, white); border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; }
          button { min-height: 44px; padding: 6px 14px; cursor: pointer; }
          button:hover { border-color: var(--color-text, black); }
          button[aria-pressed="true"] { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); font-weight: bold; }
          :is(button, input, textarea, summary):focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          label, .marke { display: block; margin-bottom: 4px; font-weight: bold; }
          textarea { display: block; width: 100%; min-height: 84px; padding: 8px; resize: vertical; font-family: monospace; font-size: 1rem; }
          input { min-height: 44px; padding: 6px 8px; font-family: monospace; font-size: 1rem; max-width: 100%; }
          .zahl { width: 5rem; text-align: center; }
          .wort { width: 100%; }
          output { display: block; min-height: 44px; padding: 8px; border: 2px solid color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); border-radius: 6px; background: var(--color-background, white); font-family: monospace; font-size: 1rem; white-space: pre-wrap; overflow-wrap: anywhere; }
          .hinweis { margin: 0; min-height: 1.4em; }
          .tausch { display: grid; grid-template-columns: repeat(13, minmax(0, 1fr)); gap: 6px; }
          .paar { display: grid; justify-items: center; gap: 2px; font-family: monospace; }
          .paar span { font-size: 1rem; }
          .paar .unten { font-weight: bold; }
          .paar input { width: 100%; padding: 2px; text-align: center; font-weight: bold; }
          details { border-top: 1px solid var(--color-spacer, #a4a4a4); padding-top: 8px; }
          summary { min-height: 44px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: bold; }
          summary::before { content: "▸"; }
          details[open] > summary::before { content: "▾"; }
          .saeulen { display: grid; grid-template-columns: repeat(26, minmax(0, 1fr)); gap: 2px; margin-top: 10px; }
          .saeule { text-align: center; font-family: monospace; font-size: .85rem; }
          .flaeche { position: relative; height: 130px; border-bottom: 1px solid var(--color-text, black); }
          .balken { position: absolute; inset: auto 0 0; border-radius: 3px 3px 0 0; background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); }
          .strich { position: absolute; left: 0; right: 0; border-top: 2px dashed var(--color-text, black); box-shadow: 0 0 0 1px var(--color-nav, #f5f5f5); }
          .legende { display: flex; flex-wrap: wrap; gap: 4px 18px; font-size: .9rem; }
          .legende i { display: inline-block; width: 16px; vertical-align: middle; margin-right: 6px; }
          .legende .b { height: 12px; border-radius: 2px; background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); }
          .legende .s { border-top: 2px dashed var(--color-text, black); }
          .kandidaten { display: grid; gap: 4px; margin-top: 6px; max-height: 340px; overflow-y: auto; padding: 4px; }
          .kandidaten button { display: grid; grid-template-columns: 2.2rem minmax(0, 1fr); gap: 8px; align-items: center; width: 100%; padding: 4px 8px; text-align: left; font-family: monospace; }
          .kandidaten button span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .breit { overflow-x: auto; }
          table { border-collapse: collapse; font-family: monospace; font-size: .95rem; }
          th, td { padding: 4px 8px; border: 1px solid var(--color-spacer, #a4a4a4); text-align: center; }
          th[scope="row"] { text-align: left; font-family: sans-serif; }
          @container (max-width: 560px) {
            .tausch { grid-template-columns: repeat(7, minmax(0, 1fr)); }
            .saeulen { gap: 1px; } .saeule { font-size: .7rem; }
          }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <div class="reihe auswahl" role="group" aria-label="Verfahren"></div>
          <div class="reihe" role="group" aria-label="Richtung">
            <button type="button" class="hin">Verschlüsseln</button>
            <button type="button" class="her">Entschlüsseln</button>
          </div>
          <div><label for="ein" class="einmarke"></label><textarea id="ein" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></div>
          <div class="schluessel"></div>
          <div><div class="marke ausmarke" id="aus"></div><output aria-labelledby="aus"></output></div>
          <p class="hinweis" role="status"></p>
          <div class="breit bits" tabindex="0" role="region" aria-label="Rechnung mit Bits"></div>
          <div class="reihe">
            <button type="button" class="drehen">Ergebnis übernehmen und Richtung wechseln</button>
            <button type="button" class="neu">Zurücksetzen</button>
          </div>
          <details class="haeufigkeiten">
            <summary>Häufigkeiten im Geheimtext</summary>
            <div class="reihe"><button type="button" class="sortieren" aria-pressed="false">Nach Häufigkeit sortieren</button></div>
            <div class="saeulen" aria-hidden="true"></div>
            <div class="legende"><span><i class="b"></i>dein Geheimtext</span><span class="vergleich"><i class="s"></i>typischer deutscher Text</span></div>
            <p class="rangliste"></p>
          </details>
          <details class="durchprobieren">
            <summary>Alle Schlüssel durchprobieren</summary>
            <div>Jede Zeile zeigt den Anfang des Textes, der mit diesem Schlüssel entsteht. Wähle eine Zeile, um den Schlüssel zu übernehmen.</div>
            <div class="kandidaten"></div>
          </details>
        </div>`;
      const $ = (auswahl) => this.shadowRoot.querySelector(auswahl);
      this.$ = $;
      $(".titel").textContent = this.getAttribute("titel") ?? "Krypto-Werkbank";
      $(".auswahl").hidden = this.erlaubt.length < 2;
      this.verfahrenKnoepfe = this.erlaubt.map((v) => {
        const knopf = element("button", "", VERFAHREN[v]);
        knopf.type = "button";
        knopf.dataset.verfahren = v;
        knopf.addEventListener("click", () => this.aendere(() => { this.stand.verfahren = v; }, true));
        return knopf;
      });
      $(".auswahl").append(...this.verfahrenKnoepfe);
      $(".hin").addEventListener("click", () => this.aendere(() => { this.stand.entschluesseln = false; }, true));
      $(".her").addEventListener("click", () => this.aendere(() => { this.stand.entschluesseln = true; }, true));
      $("textarea").addEventListener("input", (e) => this.aendere(() => { this.stand.text = e.target.value; }));
      $(".drehen").addEventListener("click", () => this.aendere(() => {
        this.stand.text = this.rechne().ausgabe;
        this.stand.entschluesseln = !this.stand.entschluesseln;
      }, true));
      $(".neu").addEventListener("click", () => this.aendere(() => { this.stand = this.anfang(); }, true));
      $(".sortieren").addEventListener("click", () => { this.sortiert = !this.sortiert; this.zeigeHaeufigkeiten(); });
      $(".haeufigkeiten").addEventListener("toggle", () => this.zeigeHaeufigkeiten());
      $(".durchprobieren").addEventListener("toggle", () => this.zeigeKandidaten());
      this.baueSchluessel();
    }

    aendere(tat, neuerSchluesselbereich = false) {
      tat();
      if (neuerSchluesselbereich) this.baueSchluessel();
      this.zeige();
      this.speichere();
    }

    baueSchluessel() {
      const { verfahren, schluessel, entschluesseln } = this.stand;
      const bereich = this.$(".schluessel");
      bereich.replaceChildren();
      const marke = element("label", "", "Schlüssel");
      const reihe = element("div", "reihe");
      const knopf = (text, tat, name) => {
        const k = element("button", "", text);
        k.type = "button";
        if (name) k.setAttribute("aria-label", name);
        k.addEventListener("click", tat);
        return k;
      };
      const feld = element("input");
      feld.id = "schluessel";
      marke.htmlFor = "schluessel";
      feld.spellcheck = false;
      feld.autocomplete = "off";
      this.feld = feld;
      if (verfahren === "caesar") {
        marke.textContent = "Schlüssel (Verschiebung von 0 bis 25)";
        feld.className = "zahl";
        feld.inputMode = "numeric";
        const setze = (wert) => { this.stand.schluessel.caesar = (wert + 26) % 26; };
        feld.addEventListener("input", () => {
          const wert = Number(feld.value);
          if (feld.value.trim() && Number.isInteger(wert) && wert >= 0 && wert < 26) this.aendere(() => setze(wert));
        });
        feld.addEventListener("change", () => { feld.value = this.stand.schluessel.caesar; });
        reihe.append(
          knopf("−", () => this.aendere(() => setze(this.stand.schluessel.caesar - 1)), "Schlüssel um 1 verkleinern"), feld,
          knopf("+", () => this.aendere(() => setze(this.stand.schluessel.caesar + 1)), "Schlüssel um 1 vergrößern"));
        const zeilen = element("div", "zeilen", "Oben steht der Klartextbuchstabe, darunter der Geheimtextbuchstabe.");
        zeilen.style.marginTop = "10px";
        bereich.append(marke, reihe, zeilen, this.baueTausch(false));
      } else if (verfahren === "mono") {
        const text = element("div", "marke", entschluesseln
          ? "Schlüssel (oben Geheimtext, unten Klartext)" : "Schlüssel (oben Klartext, unten Geheimtext)");
        // Beim Knacken soll die Tabelle nicht versehentlich überschrieben werden.
        if (!entschluesseln) reihe.append(
          knopf("Zufälliger Schlüssel", () => this.aendere(() => {
            const b = [...ALPHABET];
            for (let i = 25; i > 0; i--) { // Mischen nach Fisher und Yates
              const j = Math.floor(Math.random() * (i + 1));
              [b[i], b[j]] = [b[j], b[i]];
            }
            this.stand.schluessel.mono = b.join("");
          })));
        reihe.append(
          knopf("Alle Zuordnungen löschen", () => this.aendere(() => { this.stand.schluessel.mono = LEER; })));
        bereich.append(text, this.baueTausch(true), reihe);
        reihe.style.marginTop = "10px";
      } else {
        feld.className = "wort";
        feld.value = schluessel[verfahren];
        feld.addEventListener("input", () => this.aendere(() => { this.stand.schluessel[verfahren] = feld.value; }));
        marke.textContent = verfahren === "xor" ? "Schlüssel (hexadezimal, zwei Ziffern je Byte)" : "Schlüsselwort";
        bereich.append(marke, feld);
        if (verfahren === "xor") {
          const erzeuge = (laenge) => this.aendere(() => { this.stand.schluessel.xor = alsHex(zufallsbytes(laenge)); feld.value = this.stand.schluessel.xor; });
          const textlaenge = () => (this.stand.entschluesseln ? ausHex(this.stand.text)?.length : new TextEncoder().encode(this.stand.text).length) || 1;
          reihe.append(knopf("Einmalschlüssel erzeugen", () => erzeuge(textlaenge())), knopf("Kurzen Schlüssel erzeugen", () => erzeuge(2)));
          reihe.style.marginTop = "10px";
          bereich.append(reihe);
        }
      }
    }

    baueTausch(eingaben) {
      const tausch = element("div", "tausch");
      tausch.style.marginTop = "10px";
      this.paare = [...ALPHABET].map((buchstabe, ort) => {
        const paar = element("div", "paar");
        paar.append(element("span", "", buchstabe));
        const unten = element(eingaben ? "input" : "span", "unten");
        if (eingaben) {
          unten.autocomplete = "off";
          unten.setAttribute("aria-label", this.stand.entschluesseln ? `Geheimtextbuchstabe ${buchstabe} bedeutet` : `Klartextbuchstabe ${buchstabe} wird zu`);
          unten.addEventListener("input", () => {
            const letzter = grossbuchstaben(unten.value).replace(/[^A-Z]/g, "").slice(-1);
            this.aendere(() => this.setzeAnOrt(ort, letzter || "."));
          });
          unten.addEventListener("focus", () => unten.select());
        }
        paar.append(unten);
        tausch.append(paar);
        return unten;
      });
      return tausch;
    }

    zeige() {
      const { verfahren, entschluesseln, text, schluessel } = this.stand;
      const $ = this.$;
      const hex = verfahren === "xor" ? " (hexadezimal)" : "";
      this.verfahrenKnoepfe.forEach((k) => k.setAttribute("aria-pressed", String(k.dataset.verfahren === verfahren)));
      $(".hin").setAttribute("aria-pressed", String(!entschluesseln));
      $(".her").setAttribute("aria-pressed", String(entschluesseln));
      $(".einmarke").textContent = entschluesseln ? `Geheimtext${hex}` : "Klartext";
      $(".ausmarke").textContent = entschluesseln ? "Klartext" : `Geheimtext${hex}`;
      if ($("textarea").value !== text) $("textarea").value = text;
      this.ergebnis = this.rechne();
      $("output").textContent = this.ergebnis.ausgabe;
      $(".hinweis").textContent = this.ergebnis.hinweis;
      $(".hinweis").hidden = !this.ergebnis.hinweis;
      if (verfahren === "caesar") {
        if (this.shadowRoot.activeElement !== this.feld || Number(this.feld.value) !== schluessel.caesar) this.feld.value = schluessel.caesar;
        this.paare.forEach((p, i) => { p.textContent = verschiebe(ALPHABET[i], schluessel.caesar); });
      }
      if (verfahren === "mono") {
        const karte = entschluesseln ? this.umkehrung() : schluessel.mono;
        this.paare.forEach((p, i) => { p.value = karte[i].replace(".", ""); });
      }
      this.zeigeBits();
      $(".haeufigkeiten").hidden = verfahren === "xor" || !this.werkzeuge.includes("haeufigkeiten");
      $(".durchprobieren").hidden = verfahren !== "caesar" || !entschluesseln || !this.werkzeuge.includes("durchprobieren");
      this.zeigeHaeufigkeiten();
      this.zeigeKandidaten();
    }

    zeigeBits() {
      const kasten = this.$(".bits");
      const { bits, laenge } = this.ergebnis;
      kasten.hidden = !bits?.length;
      kasten.replaceChildren();
      if (!bits?.length) return;
      const tabelle = element("table");
      const zeile = (name, werte) => {
        const tr = element("tr");
        const th = element("th", "", name);
        th.scope = "row";
        tr.append(th, ...werte.map((w) => element("td", "", w)));
        tabelle.append(tr);
      };
      zeile("Zeichen", bits.map((b) => b.zeichen));
      zeile("Klartext", bits.map((b) => b.klar));
      zeile("Schlüssel", bits.map((b) => b.schluessel));
      zeile("Geheimtext", bits.map((b) => b.geheim));
      kasten.append(tabelle);
      if (laenge > 8) kasten.append(element("div", "", `Gezeigt werden die ersten 8 von ${laenge} Byte.`));
    }

    zeigeHaeufigkeiten() {
      const $ = this.$;
      if ($(".haeufigkeiten").hidden || !$(".haeufigkeiten").open) return;
      const buchstaben = [...this.ergebnis.geheim].filter((z) => ALPHABET.includes(z));
      const zahl = Object.fromEntries([...ALPHABET].map((b) => [b, 0]));
      buchstaben.forEach((b) => zahl[b]++);
      const n = buchstaben.length || 1;
      const rang = [...ALPHABET].sort((a, b) => zahl[b] - zahl[a] || a.localeCompare(b));
      const folge = this.sortiert ? rang : [...ALPHABET];
      const hoechster = Math.max(18, ...folge.map((b) => (100 * zahl[b]) / n));
      $(".saeulen").replaceChildren(...folge.map((b) => {
        const saeule = element("div", "saeule");
        const flaeche = element("div", "flaeche");
        const balken = element("div", "balken");
        balken.style.height = `${(100 * ((100 * zahl[b]) / n)) / hoechster}%`;
        flaeche.append(balken);
        if (!this.sortiert) {
          const strich = element("div", "strich");
          strich.style.bottom = `${(100 * DEUTSCH[b]) / hoechster}%`;
          flaeche.append(strich);
        }
        saeule.title = `${b}: ${zahl[b]}-mal`;
        saeule.append(flaeche, element("div", "", b));
        return saeule;
      }));
      $(".vergleich").hidden = this.sortiert;
      $(".sortieren").setAttribute("aria-pressed", String(this.sortiert));
      const liste = rang.filter((b) => zahl[b]).map((b) => `${b} ${zahl[b]}-mal (${Math.round((100 * zahl[b]) / n)} %)`);
      $(".rangliste").textContent = liste.length
        ? `${buchstaben.length} Buchstaben. Am häufigsten: ${liste.slice(0, 8).join(", ")}.`
        : "Im Geheimtext stehen noch keine Buchstaben.";
    }

    zeigeKandidaten() {
      const $ = this.$;
      if ($(".durchprobieren").hidden || !$(".durchprobieren").open) return;
      const anfang = grossbuchstaben(this.stand.text).slice(0, 60);
      const zeilen = $(".kandidaten");
      if (!zeilen.children.length) {
        zeilen.append(...[...ALPHABET].map((_, k) => {
          const knopf = element("button");
          knopf.type = "button";
          knopf.append(element("span", "", k), element("span"));
          knopf.addEventListener("click", () => this.aendere(() => { this.stand.schluessel.caesar = k; }));
          return knopf;
        }));
      }
      [...zeilen.children].forEach((knopf, k) => {
        knopf.lastChild.textContent = caesar(anfang, -k);
        knopf.setAttribute("aria-pressed", String(this.stand.schluessel.caesar === k));
      });
    }
  }

  if (!customElements.get("krypto-werkbank")) customElements.define("krypto-werkbank", KryptoWerkbank);
}
