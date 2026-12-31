// Krypto-Schlüsseltausch: Alice und Bob verständigen sich über eine Leitung, an
// der Eve mithört. Schritt für Schritt mit der Frage: Was sieht Eve?
{
  // Arten von Wissen. Das Wort steht immer dabei, damit nichts allein an der Farbe hängt.
  const ARTEN = { geheim: "geheim", offen: "öffentlich", klar: "Klartext", chiffrat: "Geheimtext", verraten: "nicht mehr geheim" };
  const w = (art, text, farbe) => ({ art, text, farbe });

  const FARBEN = { Gelb: [245, 200, 40], Rot: [205, 45, 45], Blau: [40, 85, 190], Grün: [35, 140, 75], Weiß: [245, 245, 245] };
  const GEHEIMFARBEN = ["Rot", "Blau", "Grün", "Weiß"];
  const mische = (...namen) => {
    const summe = [0, 1, 2].map((i) => namen.reduce((s, n) => s + FARBEN[n][i], 0) / namen.length);
    return `rgb(${summe.map(Math.round).join(", ")})`;
  };
  const G = 5;
  const P = 23;
  const potenz = (basis, hoch) => {
    let ergebnis = 1;
    for (let i = 0; i < hoch; i++) ergebnis = (ergebnis * basis) % P;
    return ergebnis;
  };

  // Jeder Schritt: text, sendung { von, nach, was }, alice/bob/eve (neues Wissen),
  // frage { text, antworten, richtig, grund }, eingabe ("farben" oder "zahlen").
  const SZENARIEN = {
    symmetrisch: {
      name: "Symmetrisch",
      schritte: () => [
        { text: "Alice und Bob haben sich noch nie getroffen. Alice denkt sich einen Schlüssel K aus.", alice: [w("geheim", "Schlüssel K")] },
        {
          text: "Bob braucht denselben Schlüssel. Alice schickt ihn über die Leitung.",
          sendung: { von: "Alice", nach: "Bob", was: "Schlüssel K" },
          bob: [w("geheim", "Schlüssel K")], eve: [w("verraten", "Schlüssel K")],
          frage: {
            text: "Was sieht Eve?", richtig: 1,
            antworten: ["Nur, dass etwas gesendet wurde", "Den Schlüssel K", "Nichts"],
            grund: "Der Schlüssel ging unverschlüsselt über die Leitung. Eve hat jetzt eine Kopie.",
          },
        },
        { text: "Alice verschlüsselt ihre Nachricht mit K.", alice: [w("klar", "Nachricht"), w("chiffrat", "Nachricht, verschlüsselt mit K")] },
        {
          text: "Alice sendet den Geheimtext.",
          sendung: { von: "Alice", nach: "Bob", was: "Nachricht, verschlüsselt mit K" },
          bob: [w("chiffrat", "Nachricht, verschlüsselt mit K")], eve: [w("chiffrat", "Nachricht, verschlüsselt mit K"), w("klar", "Nachricht")],
          frage: {
            text: "Kann Eve die Nachricht lesen?", richtig: 0,
            antworten: ["Ja, sie hat Geheimtext und Schlüssel", "Nein, die Nachricht ist verschlüsselt"],
            grund: "Bei einem symmetrischen Verfahren reicht der eine Schlüssel zum Entschlüsseln. Eve kann genauso viel wie Bob.",
          },
        },
        { text: "Auch Bob entschlüsselt mit K. Das Verfahren kann noch so gut sein: Wer den Schlüssel offen verschickt, verrät alles.", bob: [w("klar", "Nachricht")] },
      ],
    },
    farben: {
      name: "Schlüsselaustausch mit Farben",
      schritte: ({ farbeA: a, farbeB: b }) => [
        {
          text: "Alice und Bob einigen sich offen auf eine gemeinsame Farbe: Gelb.",
          sendung: { von: "Alice", nach: "Bob", was: "Gelb" },
          alice: [w("offen", "Gelb", mische("Gelb"))], bob: [w("offen", "Gelb", mische("Gelb"))], eve: [w("offen", "Gelb", mische("Gelb"))],
        },
        {
          text: "Beide wählen für sich eine geheime Farbe. Du darfst sie aussuchen. Verschickt werden diese Farben nie.",
          eingabe: "farben", alice: [w("geheim", a, mische(a))], bob: [w("geheim", b, mische(b))],
        },
        {
          text: "Beide mischen ihre geheime Farbe zu gleichen Teilen mit Gelb.",
          alice: [w("offen", `Gelb + ${a}`, mische("Gelb", a))], bob: [w("offen", `Gelb + ${b}`, mische("Gelb", b))],
        },
        {
          text: "Sie tauschen die Mischungen aus.",
          sendung: { von: "Alice", nach: "Bob", was: "Alices Mischung", zurueck: "Bobs Mischung" },
          alice: [w("offen", "Bobs Mischung", mische("Gelb", b))], bob: [w("offen", "Alices Mischung", mische("Gelb", a))],
          eve: [w("offen", "Alices Mischung", mische("Gelb", a)), w("offen", "Bobs Mischung", mische("Gelb", b))],
          frage: {
            text: "Was sieht Eve?", richtig: 2,
            antworten: ["Die beiden geheimen Farben", "Nur Gelb", "Gelb und beide Mischungen"],
            grund: "Eve sieht alles, was über die Leitung geht. Eine Mischung wieder in ihre Farben zu zerlegen, ist im Modell zu schwer.",
          },
        },
        {
          text: "Beide geben ihre eigene geheime Farbe zur Mischung des anderen dazu.",
          alice: [w("geheim", "Gemeinsame Farbe", mische("Gelb", a, b))], bob: [w("geheim", "Gemeinsame Farbe", mische("Gelb", a, b))],
        },
        {
          text: "Alice und Bob haben jetzt dieselbe Farbe. Sie dient als gemeinsamer Schlüssel.",
          eve: [w("offen", "Eves Versuch: beide Mischungen zusammen", mische("Gelb", a, "Gelb", b))],
          frage: {
            text: "Eve schüttet die beiden Mischungen zusammen. Erhält sie die gemeinsame Farbe?", richtig: 1,
            antworten: ["Ja, es sind ja dieselben Farben drin", "Nein, sie hat zu viel Gelb in der Mischung"],
            grund: "In Eves Mischung steckt Gelb doppelt. Ohne eine der geheimen Farben kommt sie nicht zum gemeinsamen Schlüssel.",
          },
        },
      ],
    },
    zahlen: {
      name: "Schlüsselaustausch mit Zahlen",
      schritte: ({ zahlA: a, zahlB: b }) => {
        const A = potenz(G, a);
        const B = potenz(G, b);
        const s = potenz(B, a);
        const versuche = Array.from({ length: Math.min(a, 6) }, (_, i) => `${G}^${i + 1} mod ${P} = ${potenz(G, i + 1)}`);
        return [
          {
            text: `Alice und Bob einigen sich offen auf zwei Zahlen: g = ${G} und p = ${P}.`,
            sendung: { von: "Alice", nach: "Bob", was: `g = ${G}, p = ${P}` },
            alice: [w("offen", `g = ${G}, p = ${P}`)], bob: [w("offen", `g = ${G}, p = ${P}`)], eve: [w("offen", `g = ${G}, p = ${P}`)],
          },
          {
            text: "Beide wählen eine geheime Zahl zwischen 2 und 21. Du darfst sie festlegen.",
            eingabe: "zahlen", alice: [w("geheim", `a = ${a}`)], bob: [w("geheim", `b = ${b}`)],
          },
          {
            text: "Beide rechnen: g hoch geheime Zahl, davon der Rest beim Teilen durch p.",
            alice: [w("offen", `A = ${G}^${a} mod ${P} = ${A}`)], bob: [w("offen", `B = ${G}^${b} mod ${P} = ${B}`)],
          },
          {
            text: "Sie tauschen die Ergebnisse A und B aus.",
            sendung: { von: "Alice", nach: "Bob", was: `A = ${A}`, zurueck: `B = ${B}` },
            alice: [w("offen", `B = ${B}`)], bob: [w("offen", `A = ${A}`)], eve: [w("offen", `A = ${A}`), w("offen", `B = ${B}`)],
            frage: {
              text: "Was sieht Eve?", richtig: 0,
              antworten: ["g, p, A und B", "a und b", "Nur A und B, aber nicht g und p"],
              grund: "g, p, A und B gingen alle über die Leitung. Die geheimen Zahlen a und b wurden nie verschickt.",
            },
          },
          {
            text: "Beide rechnen noch einmal, jetzt mit der Zahl des anderen.",
            alice: [w("geheim", `Schlüssel ${B}^${a} mod ${P} = ${s}`)], bob: [w("geheim", `Schlüssel ${A}^${b} mod ${P} = ${potenz(A, b)}`)],
          },
          {
            text: `Alice und Bob haben denselben Schlüssel: ${s}. Eve probiert nun der Reihe nach alle geheimen Zahlen aus: ${versuche.join(", ")}${a > 6 ? " und so weiter" : ""}. Bei ${a} trifft sie A = ${A}.`,
            eve: [w("verraten", `a = ${a}`), w("verraten", `Schlüssel ${s}`)],
            frage: {
              text: "Warum schützt das Verfahren in Wirklichkeit trotzdem?", richtig: 1,
              antworten: ["Weil Eve die Zahlen g und p nicht kennt", "Weil echte Zahlen so groß sind, dass Ausprobieren aussichtslos ist", "Weil Alice und Bob die Rechnung geheim halten"],
              grund: `Bei p = ${P} gibt es nur wenige Möglichkeiten. In echten Verfahren sind es so viele, dass Eve mit heutiger Rechentechnik nicht zum Ziel kommt.`,
            },
          },
        ];
      },
    },
    asymmetrisch: {
      name: "Asymmetrisch",
      schritte: () => [
        { text: "Bob erzeugt ein Schlüsselpaar: einen öffentlichen und einen privaten Schlüssel.", bob: [w("offen", "Bobs öffentlicher Schlüssel"), w("geheim", "Bobs privater Schlüssel")] },
        {
          text: "Bob schickt Alice den öffentlichen Schlüssel.",
          sendung: { von: "Bob", nach: "Alice", was: "Bobs öffentlicher Schlüssel" },
          alice: [w("offen", "Bobs öffentlicher Schlüssel")], eve: [w("offen", "Bobs öffentlicher Schlüssel")],
          frage: {
            text: "Eve hat mitgelesen. Ist das schlimm?", richtig: 1,
            antworten: ["Ja, Bob muss sofort ein neues Paar erzeugen", "Nein, dieser Schlüssel darf allen bekannt sein"],
            grund: "Der öffentliche Schlüssel ist zum Verteilen da. Nur der private muss geheim bleiben.",
          },
        },
        { text: "Alice verschlüsselt ihre Nachricht mit Bobs öffentlichem Schlüssel.", alice: [w("klar", "Nachricht"), w("chiffrat", "Nachricht, verschlüsselt für Bob")] },
        {
          text: "Alice sendet den Geheimtext.",
          sendung: { von: "Alice", nach: "Bob", was: "Nachricht, verschlüsselt für Bob" },
          bob: [w("chiffrat", "Nachricht, verschlüsselt für Bob")], eve: [w("chiffrat", "Nachricht, verschlüsselt für Bob")],
          frage: {
            text: "Kann Eve die Nachricht mit Bobs öffentlichem Schlüssel entschlüsseln?", richtig: 1,
            antworten: ["Ja, damit wurde sie ja verschlüsselt", "Nein, dafür braucht man Bobs privaten Schlüssel"],
            grund: "Der öffentliche Schlüssel verschlüsselt nur. Selbst Alice könnte ihren Geheimtext damit nicht wieder öffnen.",
          },
        },
        { text: "Bob entschlüsselt mit seinem privaten Schlüssel. Der hat Bobs Gerät nie verlassen.", bob: [w("klar", "Nachricht")] },
        {
          text: "Bob möchte Alice verschlüsselt antworten.",
          frage: {
            text: "Welchen Schlüssel braucht Bob dafür?", richtig: 2,
            antworten: ["Seinen eigenen privaten Schlüssel", "Seinen eigenen öffentlichen Schlüssel", "Alices öffentlichen Schlüssel"],
            grund: "Verschlüsselt wird immer mit dem öffentlichen Schlüssel der Person, die lesen soll. Alice braucht also ein eigenes Schlüsselpaar.",
          },
        },
      ],
    },
    hybrid: {
      name: "Hybrid",
      schritte: () => [
        {
          text: "Bob erzeugt ein Schlüsselpaar und schickt Alice den öffentlichen Schlüssel.",
          sendung: { von: "Bob", nach: "Alice", was: "Bobs öffentlicher Schlüssel" },
          alice: [w("offen", "Bobs öffentlicher Schlüssel")], bob: [w("offen", "Bobs öffentlicher Schlüssel"), w("geheim", "Bobs privater Schlüssel")], eve: [w("offen", "Bobs öffentlicher Schlüssel")],
        },
        { text: "Alice möchte ein großes Video senden. Sie erzeugt einen zufälligen Sitzungsschlüssel S für ein symmetrisches Verfahren.", alice: [w("klar", "Video"), w("geheim", "Sitzungsschlüssel S")] },
        {
          text: "Alice verschlüsselt das Video schnell und symmetrisch mit S.",
          alice: [w("chiffrat", "Video, verschlüsselt mit S")],
          frage: {
            text: "Wie kommt S jetzt sicher zu Bob?", richtig: 0,
            antworten: ["Verschlüsselt mit Bobs öffentlichem Schlüssel", "Unverschlüsselt zusammen mit dem Video", "Verschlüsselt mit S selbst"],
            grund: "S ist kurz. Dafür lohnt sich das langsamere asymmetrische Verfahren.",
          },
        },
        { text: "Alice verschlüsselt den Sitzungsschlüssel S mit Bobs öffentlichem Schlüssel.", alice: [w("chiffrat", "S, verschlüsselt für Bob")] },
        {
          text: "Alice sendet beide Geheimtexte.",
          sendung: { von: "Alice", nach: "Bob", was: "S, verschlüsselt für Bob, und Video, verschlüsselt mit S" },
          bob: [w("chiffrat", "S, verschlüsselt für Bob"), w("chiffrat", "Video, verschlüsselt mit S")],
          eve: [w("chiffrat", "S, verschlüsselt für Bob"), w("chiffrat", "Video, verschlüsselt mit S")],
          frage: {
            text: "Was erfährt Eve?", richtig: 2,
            antworten: ["Das Video, aber nicht S", "S, aber nicht das Video", "Weder S noch das Video, aber dass Alice Bob etwas Großes geschickt hat"],
            grund: "Der Inhalt ist geschützt. Wer wann mit wem spricht und wie viel gesendet wird, sieht Eve trotzdem.",
          },
        },
        { text: "Bob öffnet zuerst S mit seinem privaten Schlüssel und danach mit S das Video.", bob: [w("geheim", "Sitzungsschlüssel S"), w("klar", "Video")] },
      ],
    },
    mitte: {
      name: "Eve greift ein",
      schritte: () => [
        { text: "Eve hört nicht mehr nur mit. Sie kontrolliert die Leitung und kann Nachrichten austauschen. Auch sie hat ein Schlüsselpaar.", bob: [w("offen", "Bobs öffentlicher Schlüssel"), w("geheim", "Bobs privater Schlüssel")], eve: [w("offen", "Eves öffentlicher Schlüssel"), w("geheim", "Eves privater Schlüssel")] },
        {
          text: "Bob schickt seinen öffentlichen Schlüssel. Eve fängt ihn ab und schickt Alice stattdessen ihren eigenen mit den Worten: „Hier ist Bobs Schlüssel.“",
          sendung: { von: "Eve", nach: "Alice", was: "Eves öffentlicher Schlüssel, ausgegeben als Bobs" },
          alice: [w("offen", "angeblich Bobs öffentlicher Schlüssel")], eve: [w("offen", "Bobs öffentlicher Schlüssel")],
          frage: {
            text: "Kann Alice dem Schlüssel ansehen, dass er nicht von Bob stammt?", richtig: 1,
            antworten: ["Ja, er sieht anders aus", "Nein, ein Schlüssel ist nur eine lange Zahl ohne Namen", "Ja, die Verschlüsselung würde fehlschlagen"],
            grund: "Alice kennt Bobs echten Schlüssel nicht. Ohne Vergleich fällt ihr nichts auf.",
          },
        },
        { text: "Alice verschlüsselt ihre Nachricht mit dem angeblichen Schlüssel von Bob.", alice: [w("klar", "Nachricht"), w("chiffrat", "Nachricht, in Wahrheit verschlüsselt für Eve")] },
        {
          text: "Alice sendet den Geheimtext, und Eve fängt ihn ab.",
          sendung: { von: "Alice", nach: "Eve", was: "Nachricht, in Wahrheit verschlüsselt für Eve" },
          eve: [w("klar", "Nachricht")],
          frage: {
            text: "Was kann Eve damit tun?", richtig: 2,
            antworten: ["Nichts, sie ist ja verschlüsselt", "Nur lesen", "Lesen und verändern"],
            grund: "Die Nachricht wurde mit Eves öffentlichem Schlüssel verschlüsselt. Eve öffnet sie mit ihrem privaten.",
          },
        },
        {
          text: "Eve verschlüsselt die Nachricht neu, diesmal mit Bobs echtem Schlüssel, und schickt sie weiter.",
          sendung: { von: "Eve", nach: "Bob", was: "Nachricht, verschlüsselt für Bob" },
          bob: [w("chiffrat", "Nachricht, verschlüsselt für Bob"), w("klar", "Nachricht, vielleicht verändert")],
          frage: {
            text: "Merkt Bob etwas?", richtig: 0,
            antworten: ["Nein, er kann die Nachricht wie erwartet entschlüsseln", "Ja, sein privater Schlüssel passt nicht mehr"],
            grund: "Für Bob sieht alles richtig aus. Dieser Angriff heißt Mann in der Mitte.",
          },
        },
        {
          text: "Alice und Bob treffen sich und vergleichen den Schlüssel, den Alice für Bobs hält, mit Bobs echtem Schlüssel. Die beiden stimmen nicht überein. Der Angriff ist aufgeflogen.",
          alice: [w("offen", "Bobs echter öffentlicher Schlüssel")],
        },
      ],
    },
  };

  const element = (name, klasse, text) => {
    const e = document.createElement(name);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  class KryptoSchluesseltausch extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }

    async connectedCallback() {
      if (this.bereit) return;
      this.bereit = true;
      const gewuenscht = (this.getAttribute("szenario") ?? "").split(",").map((s) => s.trim());
      this.erlaubt = gewuenscht.filter((s) => SZENARIEN[s]);
      if (!this.erlaubt.length) this.erlaubt = Object.keys(SZENARIEN);
      this.stand = this.anfang();
      await this.lade();
      this.baue();
      this.zeige();
    }

    anfang() {
      return {
        szenario: this.erlaubt[0],
        schritt: Object.fromEntries(this.erlaubt.map((s) => [s, 0])),
        antworten: Object.fromEntries(this.erlaubt.map((s) => [s, {}])),
        wahl: { farbeA: "Rot", farbeB: "Blau", zahlA: 6, zahlB: 15 },
      };
    }

    get szenario() {
      return SZENARIEN[this.stand.szenario];
    }

    get nummer() {
      return this.stand.schritt[this.stand.szenario];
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
        const neu = this.anfang();
        if (this.erlaubt.includes(s.szenario)) neu.szenario = s.szenario;
        const { farbeA, farbeB, zahlA, zahlB } = s.wahl ?? {};
        if (GEHEIMFARBEN.includes(farbeA)) neu.wahl.farbeA = farbeA;
        if (GEHEIMFARBEN.includes(farbeB)) neu.wahl.farbeB = farbeB;
        if (this.zahlPasst(zahlA)) neu.wahl.zahlA = zahlA;
        if (this.zahlPasst(zahlB)) neu.wahl.zahlB = zahlB;
        this.erlaubt.forEach((name) => {
          const schritte = SZENARIEN[name].schritte(neu.wahl);
          const nr = s.schritt?.[name];
          if (Number.isInteger(nr) && nr >= 0 && nr < schritte.length) neu.schritt[name] = nr;
          schritte.forEach(({ frage }, i) => {
            const antwort = s.antworten?.[name]?.[i];
            if (frage && Number.isInteger(antwort) && antwort >= 0 && antwort < frage.antworten.length) neu.antworten[name][i] = antwort;
          });
        });
        this.stand = neu;
      } catch (fehler) {
        console.warn("krypto-schluesseltausch: Stand nicht lesbar", fehler);
      }
    }

    async speichere() {
      if (!this.id || !this.tabelle) return;
      try {
        await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, ...this.stand }) });
      } catch (fehler) {
        console.warn("krypto-schluesseltausch: Stand nicht gespeichert", fehler);
      }
    }

    zahlPasst(zahl) {
      return Number.isInteger(zahl) && zahl >= 2 && zahl <= P - 2;
    }

    // --- Darstellung ----------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
          * { box-sizing: border-box; }
          [hidden] { display: none !important; }
          .rahmen { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 14px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
          .titel { font-weight: bold; }
          .reihe { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
          button, select, input { font: inherit; min-height: 44px; padding: 6px 14px; color: var(--color-text, black); background: var(--color-background, white); border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 6px; }
          button { cursor: pointer; text-align: left; }
          button:hover:not(:disabled) { border-color: var(--color-text, black); }
          button[aria-pressed="true"], .weiter:not(:disabled) { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); font-weight: bold; }
          button:disabled { cursor: default; border-style: dashed; }
          :is(button, select, input, .meldung):focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          input { width: 5rem; }
          label { display: inline-flex; align-items: center; gap: 8px; }
          .schritt { margin: 0; }
          .zaehler { font-weight: bold; }
          .sendung { padding: 8px 12px; border: 2px dashed var(--color-text, black); border-radius: 6px; background: var(--color-background, white); overflow-wrap: anywhere; }
          .sendung div { display: flex; flex-wrap: wrap; gap: 4px 10px; }
          .personen { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
          .person { padding: 10px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-background, white); }
          .person.eve { border: 2px solid color-mix(in srgb, #b91c1c 55%, var(--color-text, black)); }
          .person h4 { margin: 0 0 8px; font-size: 1rem; }
          ul { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
          li { padding: 6px 8px; border-left: 4px solid var(--color-spacer, #a4a4a4); background: var(--color-nav, #f5f5f5); overflow-wrap: anywhere; }
          li.neu { border-left-color: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); font-weight: bold; }
          li small { display: block; font-weight: normal; font-size: .85rem; }
          .probe { display: inline-block; width: 22px; height: 22px; margin-right: 6px; vertical-align: middle; border: 1px solid var(--color-text, black); border-radius: 50%; }
          .frage { display: grid; gap: 8px; margin: 0; padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-background, white); min-width: 0; }
          .frage legend { padding: 0 6px; font-weight: bold; }
          .richtig { border: 2px solid color-mix(in srgb, #047857 60%, var(--color-text, black)); font-weight: bold; }
          .falsch { border: 2px solid color-mix(in srgb, #b91c1c 55%, var(--color-text, black)); }
          .grund { margin: 0; }
          @container (max-width: 620px) { .personen { grid-template-columns: minmax(0, 1fr); } }
        </style>
        <div class="rahmen">
          <div class="titel"></div>
          <div class="reihe auswahl" role="group" aria-label="Szenario"></div>
          <div class="meldung" tabindex="-1" aria-live="polite"><span class="zaehler"></span><p class="schritt"></p></div>
          <div class="reihe eingabe"></div>
          <div class="sendung"></div>
          <fieldset class="frage"></fieldset>
          <div class="personen">
            <section class="person alice"><h4>Alice kennt</h4><ul></ul></section>
            <section class="person eve"><h4>Eve kennt</h4><ul></ul></section>
            <section class="person bob"><h4>Bob kennt</h4><ul></ul></section>
          </div>
          <div class="reihe">
            <button type="button" class="zurueck">Zurück</button>
            <button type="button" class="weiter">Weiter</button>
            <button type="button" class="vorn">Von vorn</button>
          </div>
        </div>`;
      this.$ = (auswahl) => this.shadowRoot.querySelector(auswahl);
      this.$(".titel").textContent = this.getAttribute("titel") ?? "Was sieht Eve?";
      this.$(".auswahl").hidden = this.erlaubt.length < 2;
      this.knoepfe = this.erlaubt.map((name) => {
        const knopf = element("button", "", SZENARIEN[name].name);
        knopf.type = "button";
        knopf.addEventListener("click", () => this.aendere(() => { this.stand.szenario = name; }));
        return knopf;
      });
      this.$(".auswahl").append(...this.knoepfe);
      this.$(".zurueck").addEventListener("click", () => this.gehe(this.nummer - 1));
      this.$(".weiter").addEventListener("click", () => this.gehe(this.nummer + 1));
      this.$(".vorn").addEventListener("click", () => {
        this.stand.antworten[this.stand.szenario] = {};
        this.gehe(0);
      });
    }

    aendere(tat) {
      tat();
      this.zeige();
      this.speichere();
    }

    gehe(nummer) {
      this.aendere(() => { this.stand.schritt[this.stand.szenario] = nummer; });
      // Ein gesperrter Knopf verliert den Fokus; dann geht es beim Text weiter.
      if (!this.shadowRoot.activeElement || this.shadowRoot.activeElement.disabled) this.$(".meldung").focus({ preventScroll: true });
    }

    zeige() {
      const $ = this.$;
      const { szenario, wahl } = this.stand;
      const schritte = this.szenario.schritte(wahl);
      const nr = this.nummer;
      const schritt = schritte[nr];
      const antwort = this.stand.antworten[szenario][nr];
      const offen = Boolean(schritt.frage) && antwort === undefined;
      this.knoepfe.forEach((k, i) => k.setAttribute("aria-pressed", String(this.erlaubt[i] === szenario)));
      $(".zaehler").textContent = `Schritt ${nr + 1} von ${schritte.length}`;
      $(".schritt").textContent = schritt.text;
      this.zeigeSendung(schritt.sendung);
      this.zeigeEingabe(schritt.eingabe);
      this.zeigeFrage(schritt.frage, antwort);
      ["alice", "eve", "bob"].forEach((person) => {
        const eintraege = [];
        schritte.slice(0, nr + 1).forEach((s, i) => {
          // Eves neues Wissen bleibt verdeckt, bis die Frage beantwortet ist.
          if (person === "eve" && i === nr && offen) return;
          (s[person] ?? []).forEach((wissen) => eintraege.push(this.baueWissen(wissen, i === nr)));
        });
        if (person === "eve" && offen) eintraege.push(element("li", "", "Beantworte zuerst die Frage."));
        if (!eintraege.length) eintraege.push(element("li", "", "noch nichts"));
        $(`.${person} ul`).replaceChildren(...eintraege);
      });
      $(".zurueck").disabled = nr === 0;
      $(".weiter").disabled = offen || nr === schritte.length - 1;
      $(".weiter").textContent = nr === schritte.length - 1 && !offen ? "Fertig" : "Weiter";
    }

    zeigeSendung(sendung) {
      const kasten = this.$(".sendung");
      kasten.hidden = !sendung;
      if (!sendung) return;
      const zeile = (von, nach, was) => {
        const div = element("div");
        div.append(element("strong", "", `${von} → ${nach}`), element("span", "", was));
        return div;
      };
      kasten.replaceChildren(zeile(sendung.von, sendung.nach, sendung.was));
      if (sendung.zurueck) kasten.append(zeile(sendung.nach, sendung.von, sendung.zurueck));
    }

    zeigeEingabe(art) {
      const kasten = this.$(".eingabe");
      kasten.hidden = !art;
      if (this.eingabeArt === art && art) return; // Felder stehen lassen, damit der Fokus bleibt
      this.eingabeArt = art;
      kasten.replaceChildren();
      if (!art) return;
      for (const [person, buchstabe] of [["Alice", "A"], ["Bob", "B"]]) {
        const marke = element("label");
        const name = (art === "farben" ? "farbe" : "zahl") + buchstabe;
        const feld = element(art === "farben" ? "select" : "input");
        if (art === "farben") {
          feld.append(...GEHEIMFARBEN.map((f) => element("option", "", f)));
          feld.addEventListener("change", () => this.aendere(() => { this.stand.wahl[name] = feld.value; }));
        } else {
          feld.type = "number";
          feld.min = 2;
          feld.max = P - 2;
          feld.addEventListener("input", () => {
            const zahl = Number(feld.value);
            if (this.zahlPasst(zahl)) this.aendere(() => { this.stand.wahl[name] = zahl; });
          });
          feld.addEventListener("change", () => { feld.value = this.stand.wahl[name]; });
        }
        feld.value = this.stand.wahl[name];
        marke.append(element("span", "", art === "farben" ? `${person}s geheime Farbe` : `${person}s geheime Zahl`), feld);
        kasten.append(marke);
      }
    }

    zeigeFrage(frage, antwort) {
      const kasten = this.$(".frage");
      kasten.hidden = !frage;
      if (!frage) return;
      const fertig = antwort !== undefined;
      const knoepfe = frage.antworten.map((text, i) => {
        const zeichen = fertig && i === frage.richtig ? "✓ " : fertig && i === antwort ? "✗ " : "";
        const knopf = element("button", fertig && i === frage.richtig ? "richtig" : fertig && i === antwort ? "falsch" : "", zeichen + text);
        knopf.type = "button";
        knopf.disabled = fertig;
        knopf.addEventListener("click", () => {
          this.aendere(() => { this.stand.antworten[this.stand.szenario][this.nummer] = i; });
          this.$(".grund").focus({ preventScroll: true });
        });
        return knopf;
      });
      kasten.replaceChildren(element("legend", "", frage.text), ...knoepfe);
      if (fertig) {
        const grund = element("p", "grund", `${antwort === frage.richtig ? "Richtig." : "Nicht ganz."} ${frage.grund}`);
        grund.tabIndex = -1;
        kasten.append(grund);
      }
    }

    baueWissen({ art, text, farbe }, neu) {
      const zeile = element("li", neu ? "neu" : "");
      if (farbe) {
        const probe = element("span", "probe");
        probe.style.background = farbe;
        zeile.append(probe);
      }
      zeile.append(text, element("small", "", neu ? `${ARTEN[art]}, neu` : ARTEN[art]));
      return zeile;
    }
  }

  if (!customElements.get("krypto-schluesseltausch")) customElements.define("krypto-schluesseltausch", KryptoSchluesseltausch);
}
