// Eine einzelne Addition in drei anwählbaren Momentaufnahmen.
class ProzessorModell extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    const erklaerungen = {
      Speicherwerk: "Hier liegen Befehle und Daten in nummerierten Zellen. Die Nummer einer Zelle heißt Adresse. Der Prozessor kann eine Zelle lesen oder einen Wert hineinschreiben.",
      Bus: "Über diese Leitungen wählt der Prozessor eine Speicherzelle aus und überträgt Bitmuster. Der rote Pfeil zeigt die Richtung der Übertragung.",
      Prozessor: "Im Prozessor arbeiten Steuerwerk und Rechenwerk zusammen. Das Steuerwerk gibt vor, was zu tun ist. Das Rechenwerk führt die Rechnung aus.",
      Steuerwerk: "Es holt den Befehl, entschlüsselt ihn und steuert die anderen Bauteile. Bei einer Addition veranlasst es das Lesen der zweiten Zahl und die Addition.",
      Befehlszähler: "Unser Modell startet bei 0. Nach dem Holen von LADE 3 aus Zelle 0 steht der Zähler auf 1. Hier siehst du, wie er beim Holen des zweiten Befehls von 1 auf 2 steigt.",
      Befehlsregister: "Dieses Register hält das gelesene Bitmuster fest. So bleibt der Befehl verfügbar, während der Bus schon die zweite Zahl überträgt.",
      Dekodierer: "Er zerlegt das Bitmuster in zwei Teile. Die ersten drei Bits bestimmen die Aktion. Bei einer Addition geben die übrigen fünf Bits die Adresse der zweiten Zahl an.",
      Rechenwerk: "Es enthält die Recheneinheit und den Akkumulator. Für eine Addition braucht es den bisherigen Wert des Akkumulators und eine zweite Zahl.",
      ALU: "Die arithmetisch-logische Einheit (ALU) kann zum Beispiel addieren und subtrahieren. Für die Addition nutzt sie ein Addierwerk.",
      Akkumulator: "Dieses Register hält eine Zahl für die nächste Rechnung bereit. Beim Ausführen ersetzt das Ergebnis die bisherige Zahl. Die Werte im Speicher bleiben bei der Addition gleich.",
    };
    const phasen = [
      {
        name: "Holen", aktiv: ["Befehlszähler", "Befehlsregister"],
        text: "Das Steuerwerk liest Zelle 1 über den Bus. Das Bitmuster landet im Befehlsregister. Der Befehlszähler steigt von 1 auf 2 und zeigt schon auf den nächsten Befehl.",
      },
      {
        name: "Dekodieren", aktiv: ["Befehlsregister", "Dekodierer"],
        text: "Der Dekodierer liest 010 als ADDIERE und 00100 als Adresse 4. Die 4 sagt, wo die zweite Zahl steht. Der Bus bleibt in dieser Phase frei.",
      },
      {
        name: "Ausführen", aktiv: ["ALU", "Akkumulator"],
        text: "Aus Zelle 4 kommt die Zahl 3 über den Bus. Die ALU addiert sie zur 5 aus dem Akkumulator. Dort steht jetzt 8. Als Nächstes holt das Steuerwerk STOPP aus Zelle 2.",
      },
    ];
    const teil = name => `<button data-teil="${name}" aria-pressed="false">${name}</button>`;
    root.innerHTML = `
      <style>
        :host { display:block; container-type:inline-size; margin:1em 0 }
        * { box-sizing:border-box }
        section {
          --grund:var(--color-background, white);
          --text:var(--color-text, #222);
          --marke:var(--color-brand, #ba7720);
          --akzent:color-mix(in srgb,var(--marke) 70%,var(--text));
          --linie:color-mix(in srgb,var(--text) 26%,var(--grund));
          --kopf:color-mix(in srgb,var(--marke) 17%,var(--grund));
          --feld:color-mix(in srgb,var(--marke) 6%,var(--grund));
          --rot:var(--color-sync-error, #b91c1c);
          --aktiv:color-mix(in srgb,var(--rot) 16%,var(--grund));
          border:1px solid var(--linie); border-radius:9px; overflow:hidden;
          font-size:15px; line-height:1.45; color:var(--text); background:var(--grund)
        }
        button { cursor:pointer; font:inherit; font-weight:600; color:inherit; border:0; background:none; padding:4px }
        button:focus-visible { outline:2px solid var(--akzent); outline-offset:-3px }
        button[data-teil] { text-decoration:underline dotted; text-underline-offset:4px }
        button:hover, button[data-teil][aria-pressed=true] { color:var(--akzent); text-decoration:underline solid }
        nav { display:flex; border-bottom:1px solid var(--linie) }
        nav button { flex:1; padding:10px 0 }
        nav [aria-pressed=true] { background:var(--akzent); color:var(--grund) }
        .plan { display:grid; grid-template-columns:30% 16% 54%; padding:16px }
        .speicher, .cpu, article { border:1px solid var(--linie); border-radius:6px; background:var(--feld); overflow:hidden }
        .speicher { display:grid; grid-template-rows:repeat(6,1fr) }
        .speicher div, .register { display:flex; align-items:center; justify-content:space-between; padding:4px 10px }
        .speicher div { border-top:1px solid var(--linie) }
        .speicher div span { font-size:13px }
        code { font:bold 15px/1.5 monospace; white-space:nowrap }
        .cpu { border:2px solid var(--akzent); background:var(--grund); padding:0 10px 10px; text-align:center }
        .cpu > button { color:var(--akzent); padding:7px; font-size:16px }
        article + article { margin-top:10px }
        article > button, .speicher > button { width:100%; background:var(--kopf) }
        .register { font-size:14px }
        .register button { font-weight:normal }
        .register code { border:1px solid var(--linie); background:var(--grund); padding:2px 6px; min-width:4ch }
        .speicher .aktiv, .aktiv code { background:var(--aktiv); border-color:var(--rot) }
        .alu { display:grid; grid-template-columns:1fr 1fr; align-items:center; padding:6px 10px; gap:4px }
        .alu button { background:var(--akzent); color:var(--grund); clip-path:polygon(0 0,40% 0,50% 20%,60% 0,100% 0,80% 100%,20% 100%); padding:10px 0 }
        .alu.aktiv button { background:var(--rot); color:var(--grund) }
        .bus { display:grid; grid-template-rows:repeat(12,1fr); align-items:center; text-align:center }
        .bus button { grid-row:7/9; grid-column:1 }
        .bus i { position:relative; border-top:4px solid var(--linie) }
        .bus i:first-child { grid-row:5/7; grid-column:1 }
        .bus i:last-child { grid-row:11/13; grid-column:1 }
        .bus i.aktiv { border-color:var(--rot) }
        .bus i.aktiv::after { content:""; position:absolute; right:0; top:-9px; border:7px solid transparent; border-left:11px solid var(--rot); border-right:0 }
        .bus i.aktiv::before { content:""; position:absolute; top:-6px; left:0; width:8px; height:8px; border-radius:50%; background:var(--rot) }
        @media (prefers-reduced-motion:no-preference) {
          .bus i.aktiv::before { animation:transport 1.6s ease-in-out infinite }
          @keyframes transport { to { left:calc(100% - 10px) } }
        }
        #ablauf, #info { padding:10px 14px; min-height:4.3em }
        #ablauf { background:var(--feld); border-left:4px solid var(--akzent) }
        #info { background:var(--color-nav,#f5f5f5); border-top:1px solid var(--linie) }
        #info strong { display:block; margin-bottom:3px; color:var(--akzent) }
        @container (max-width:680px) {
          section, .register, code { font-size:13px }
          .plan { padding:8px; grid-template-columns:31% 12% 57% }
          .register, .speicher div { padding:3px }
          .cpu { padding:0 4px 4px }
        }
        @container (max-width:480px) {
          .plan { grid-template-columns:1fr; padding:6px }
          .speicher { grid-template-rows:auto; grid-template-columns:1fr 1.65fr 1fr .8fr .8fr }
          .speicher > button { grid-column:1/-1 }
          .speicher div { flex-direction:column; justify-content:center }
          .speicher div span, .speicher code { font-size:clamp(10px,3.4cqw,13px) }
          .bus { height:42px; display:flex; justify-content:center; position:relative }
          .bus i { position:absolute; height:100%; border:0; border-left:4px solid var(--linie) }
          .bus i:first-child { left:35% }
          .bus i:last-child { left:92% }
          .bus i.aktiv { border-color:var(--rot) }
          .bus i.aktiv::after { top:auto; bottom:0; left:-9px; border:7px solid transparent; border-top:10px solid var(--rot); border-bottom:0 }
          .bus i.aktiv::before { display:none }
        }
      </style>
      <section aria-label="Ein Befehl im Prozessor">
        <nav aria-label="Befehlszyklus">${phasen.map((p,i) => `<button>${i+1} · ${p.name}</button>`).join("")}</nav>
        <div id="ablauf" role="status"></div>
        <div class="plan">
          <div class="speicher">
            ${teil("Speicherwerk")}
            ${["LADE 3","010 00100","STOPP","5","3"].map((wert,i) => `<div><span>Zelle ${i}</span><code>${wert}</code></div>`).join("")}
          </div>
          <div class="bus"><i></i>${teil("Bus")}<i></i></div>
          <div class="cpu">
            ${teil("Prozessor")}
            <article>
              ${teil("Steuerwerk")}
              <div class="register">${teil("Befehlszähler")}<code id="zaehler"></code></div>
              <div class="register">${teil("Befehlsregister")}<code>010 00100</code></div>
              <div class="register">${teil("Dekodierer")}<code id="befehl"></code></div>
            </article>
            <article>
              ${teil("Rechenwerk")}
              <div class="alu">${teil("ALU")}<code id="summe"></code></div>
              <div class="register">${teil("Akkumulator")}<code id="akku"></code></div>
            </article>
          </div>
        </div>
        <div id="info" role="status"><strong></strong> <span></span></div>
      </section>`;

    const teile = root.querySelectorAll("[data-teil]");
    const schritte = root.querySelectorAll("nav button");
    const zeigeTeil = name => {
      teile.forEach(button => button.setAttribute("aria-pressed", button.dataset.teil === name));
      root.querySelector("#info strong").textContent = name;
      root.querySelector("#info span").textContent = erklaerungen[name];
    };
    const zeigePhase = i => {
      const phase = phasen[i];
      schritte.forEach((button,j) => button.setAttribute("aria-pressed", i === j));
      root.getElementById("ablauf").textContent = phase.text;
      root.getElementById("zaehler").textContent = i === 0 ? "1 → 2" : "2";
      root.getElementById("befehl").textContent = i === 0 ? "–" : "ADDIERE 4";
      root.getElementById("summe").textContent = i === 2 ? "5 + 3 = 8" : "–";
      root.getElementById("akku").textContent = i === 2 ? "8" : "5";
      root.querySelectorAll(".register, .alu").forEach(row =>
        row.classList.toggle("aktiv", phase.aktiv.includes(row.querySelector("button").dataset.teil)));
      root.querySelectorAll(".speicher div").forEach((row,j) =>
        row.classList.toggle("aktiv", (i === 0 && j === 1) || (i === 2 && j === 4)));
      root.querySelectorAll(".bus i").forEach((weg,j) => weg.classList.toggle("aktiv", i === j * 2));
      zeigeTeil(["Steuerwerk","Dekodierer","Rechenwerk"][i]);
    };
    teile.forEach(button => button.onclick = () => zeigeTeil(button.dataset.teil));
    schritte.forEach((button,i) => button.onclick = () => zeigePhase(i));
    zeigePhase(0);
  }
}

customElements.define("prozessor-modell", ProzessorModell);
