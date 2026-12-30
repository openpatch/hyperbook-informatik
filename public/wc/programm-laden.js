// Verwendet den Assembler und die Bitdarstellung aus mini-prozessor.js.
class ProgrammLaden extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    const quelle = ["LADE 5", "ADDIERE 6", "SPEICHERE 7", "STOPP"];
    const muster = quelle.map(text => mpBits(mpUebersetze(text, 8)));
    const hinweise = [
      "Der Quelltext steht im Editor. Wähle „Übersetzen“, um die Maschinenbefehle zu sehen.",
      "Der Assembler übersetzt jede Zeile in ein Byte. Aus LADE 5 wird 001 00101. Im RAM ist das Programm noch nicht angekommen.",
      "Die vier Befehle stehen jetzt in den Zellen 0 bis 3. Der Befehlszähler zeigt auf Zelle 0. Noch kein Befehl wurde geholt.",
      "Das Steuerwerk holt eine Kopie aus Zelle 0 ins Befehlsregister. Der Befehlszähler steigt auf 1. Die 5 in LADE 5 ist die Adresse für den späteren Datenzugriff.",
    ];
    root.innerHTML = `
      <style>
        :host { display:block; container-type:inline-size; margin:1em 0 }
        * { box-sizing:border-box }
        section {
          --grund:var(--color-background, white);
          --text:var(--color-text, #222);
          --marke:var(--color-brand, #ba7720);
          --akzent:color-mix(in srgb,var(--marke) 70%,var(--text));
          --linie:color-mix(in srgb,var(--text) 24%,var(--grund));
          --kopf:color-mix(in srgb,var(--marke) 16%,var(--grund));
          --feld:color-mix(in srgb,var(--marke) 6%,var(--grund));
          --rot:var(--color-sync-error, #b91c1c);
          --aktiv:color-mix(in srgb,var(--rot) 16%,var(--grund));
          color:var(--text); background:var(--grund); border:1px solid var(--linie);
          border-radius:9px; overflow:hidden; font-size:15px; line-height:1.45
        }
        nav { display:flex; border-bottom:1px solid var(--linie) }
        button { cursor:pointer; font:inherit; font-weight:600; color:inherit; border:0; background:none }
        nav button { flex:1; padding:10px 0 }
        button:hover { text-decoration:underline }
        button:focus-visible { outline:2px solid currentColor; outline-offset:-4px }
        [aria-pressed=true] { background:var(--akzent); color:var(--grund) }
        [role=status] { padding:10px 14px; min-height:4.4em; border-left:4px solid var(--akzent); background:var(--feld) }
        .plan { display:grid; grid-template-columns:30% 5% 27% 5% 33%; margin:14px; align-items:center }
        article { border:1px solid var(--linie); border-radius:6px; background:var(--feld) }
        header { padding:7px 0; font-weight:700; background:var(--kopf); text-align:center; border-radius:5px 5px 0 0 }
        .zeile { height:38px; display:flex; align-items:center; justify-content:center; border-top:1px solid var(--linie) }
        code { font:bold 15px/1.5 monospace; white-space:nowrap }
        b, #neu { color:var(--akzent) }
        .pfeil { text-align:center; font-size:1.5em; color:color-mix(in srgb,var(--text) 65%,var(--grund)) }
        .an, .adresse { color:var(--rot) }
        .ram .zeile { display:grid; grid-template-columns:28% 72%; text-align:center }
        .adresse { font:600 13px monospace; border-right:1px solid var(--linie) }
        .aktiv { background:var(--aktiv) }
        .aktiv b { color:inherit }
        .cpu { margin:0 14px 12px; border:1px solid var(--akzent); border-radius:6px; text-align:center }
        .register { display:flex; justify-content:space-around; gap:5px; padding:9px 3px }
        .register div { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:6px }
        .register code { padding:3px 6px; border:1px solid var(--linie); min-width:5ch }
        footer { display:flex; align-items:center; justify-content:space-between; padding:6px 12px;
          background:var(--color-nav,#f5f5f5); font-size:13px }
        @container (max-width:560px) {
          section, footer { font-size:12px }
          .plan { margin:10px 4px; grid-template-columns:31% 5% 26% 5% 33% }
          code, .adresse { font-size:clamp(10px, 3.45cqw, 13px) }
          .pfeil { font-size:14px }
          .cpu { margin:0 4px 10px }
          .register div { flex-direction:column }
          footer { padding:6px 3px }
          nav button { display:grid; gap:2px }
        }
      </style>
      <section aria-label="Vom Quelltext zum ersten Befehl">
        <nav aria-label="Schritte zum Programmstart">
          ${["Übersetzen","Laden","Starten"].map((titel,i) => `<button><span>${i+1}.</span> ${titel}</button>`).join("")}
        </nav>
        <div role="status"></div>
        <div class="plan">
          <article><header>Quelltext</header>
            ${quelle.map(text => `<div class="zeile"><code>${text}</code></div>`).join("")}
          </article>
          <span class="pfeil" aria-hidden="true">→</span>
          <article class="assembler"><header>Assembler</header>
            ${quelle.map(() => '<div class="zeile"><code></code></div>').join("")}
          </article>
          <span class="pfeil" aria-hidden="true">→</span>
          <article class="ram"><header>RAM</header>
            ${quelle.map((_, i) => `<div class="zeile"><span class="adresse">${i}</span><code></code></div>`).join("")}
          </article>
        </div>
        <div class="cpu">
          <header>Steuerwerk</header>
          <div class="register">
            <div>Befehlszähler <code id="bz"></code></div>
            <div>Befehlsregister <code id="br"></code></div>
          </div>
        </div>
        <footer><span>RAM-Ausschnitt · Zellen 0 bis 3</span><button id="neu">Von vorn</button></footer>
      </section>`;

    const knoepfe = root.querySelectorAll("nav button");
    const text = root.querySelectorAll(".plan article:first-child code");
    const bits = root.querySelectorAll(".assembler code");
    const ram = root.querySelectorAll(".ram code");
    const br = root.getElementById("br");
    const bz = root.getElementById("bz");

    function uebertrage(von, nach, delay = 0) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const start = von.getBoundingClientRect();
      const ziel = nach.getBoundingClientRect();
      const x = start.left - ziel.left + (start.width - ziel.width) / 2;
      const y = start.top - ziel.top + (start.height - ziel.height) / 2;
      nach.animate([
        { transform: `translate(${x}px,${y}px)`, opacity: 0 },
        { opacity: 1, background: "var(--aktiv)", offset: 0.35 },
        { transform: "translate(0,0)" },
      ], { duration: 620, delay, fill: "backwards" });
    }

    function zeige(schritt) {
      root.getAnimations().forEach(animation => animation.cancel());
      knoepfe.forEach((knopf,i) => knopf.setAttribute("aria-pressed", schritt === i + 1));
      root.querySelector("[role=status]").textContent = hinweise[schritt];
      root.querySelectorAll(".pfeil").forEach((pfeil,i) => pfeil.classList.toggle("an", schritt === i+1));
      const adresse = schritt === 2 ? 0 : schritt === 3 ? 1 : null;
      muster.forEach((wert,i) => {
        bits[i].innerHTML = schritt >= 1 ? wert : "–";
        ram[i].innerHTML = schritt >= 2 ? wert : "–";
        const zeile = ram[i].parentElement;
        zeile.firstElementChild.textContent = (adresse === i ? "▶" : "") + i;
        zeile.classList.toggle("aktiv", schritt === 3 && i === 0);
      });
      bz.textContent = schritt === 3 ? "0 → 1" : adresse ?? "–";
      br.innerHTML = schritt === 3 ? muster[0] : "–";
      br.classList.toggle("aktiv", schritt === 3);
      if (schritt === 1) bits.forEach((ziel,i) => uebertrage(text[i], ziel, i * 120));
      if (schritt === 2) ram.forEach((ziel,i) => uebertrage(bits[i], ziel, i * 120));
      if (schritt === 3) uebertrage(ram[0], br);
    }

    knoepfe.forEach((knopf,i) => knopf.onclick = () => zeige(i + 1));
    root.getElementById("neu").onclick = () => zeige(0);
    zeige(0);
  }
}

customElements.define("programm-laden", ProgrammLaden);
