---
title: Bilder aus Befehlen
index: 2
lang: de
permaid: web-grafik-vektor
scripts:
  - /wc/grafik-vergleich.js
---

# Bilder aus Befehlen

Du kannst jemandem ein Bild auch am Telefon beschreiben: „Mal einen gelben Kreis in die Mitte.“ Genau so arbeitet eine Vektorgrafik.

::::snippet{#definition}
Eine :t[Vektorgrafik]{#vektorgrafik} speichert **Formen** mit ihren Eigenschaften: Art, Lage, Größe, Farbe. Der Browser zeichnet sie bei jeder Größe neu. Das wichtigste Format im Web heißt **SVG** und ist Text, den man lesen kann.
::::

::::snippet{#aufgabe}
**Vermutung**

Dasselbe Bild steht hier zweimal. Was passiert links und rechts, wenn du die Vergrößerung hochdrehst? Und welche Fassung braucht mehr Speicher? Schreibe es auf und prüfe.
::::

<grafik-vergleich id="web-grafik-vektor-boot" motiv="boot" pixel="32"></grafik-vergleich>

## SVG lesen

```html
<svg viewBox="0 0 100 100" width="200">
  <rect x="0" y="0" width="100" height="100" fill="skyblue" />
  <circle cx="70" cy="30" r="12" fill="gold" />
</svg>
```

::::snippet{#merken}
- `viewBox="0 0 100 100"` legt die Zeichenfläche fest: 100 Einheiten breit, 100 hoch.
- Der Nullpunkt liegt **oben links**. `y` wächst nach **unten**.
- `rect` ist ein Rechteck (`x`, `y`, `width`, `height`), `circle` ein Kreis (Mittelpunkt `cx`, `cy`, Radius `r`), `line` eine Linie, `polygon` ein Vieleck.
- Was **später** im Quelltext steht, liegt **weiter vorn**.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Verändern**

a) Verschiebe die Sonne nach links oben und mache sie größer.

b) Ergänze eine grüne Wiese im unteren Viertel. Welche Werte brauchen `y` und `height`?

c) Was passiert, wenn die Wiese **vor** dem Himmel im Quelltext steht?
::::

:::codebude{id="web-grafik-vektor-verschieben" height="420px" dock="Dein erstes SVG"}

```html
<svg viewBox="0 0 100 100" width="300">
  <rect x="0" y="0" width="100" height="100" fill="skyblue" />
  <circle cx="70" cy="30" r="12" fill="gold" />
</svg>
```

:::

::::protect{password="web-8-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel `cx="25" cy="22" r="16"`.

b) `<rect x="0" y="75" width="100" height="25" fill="green" />`

c) Der Himmel verdeckt sie, denn er wird danach gezeichnet.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Fehler finden und Logo bauen**

a) Im Quelltext stecken **vier** Fehler. Finde und verbessere sie, bis ein Haus mit Dach, Tür und Fenster zu sehen ist.

b) Baue danach dein eigenes Logo aus mindestens fünf Formen.
::::

:::codebude{id="web-grafik-vektor-fehler" height="480px" dock="Fehlersuche im SVG"}

```html
<svg viewBox="0 0 100 100" width="300">
  <rect x="20" y="45" width="60" height="45" fill="orange" />
  <polygon points="15,45 50,15 85,45" fil="brown" />
  <rect x="44" y="65" width="14" height="25 fill="saddlebrown" />
  <circle cx="32" cy="60" radius="7" fill="lightblue" />
<svg>
```

:::

::::collapsible{title="Tipp"}

Prüfe jede Zeile: Heißt das Attribut wirklich so? Sind alle Anführungszeichen geschlossen? Ist jedes Element beendet?

::::

::::protect{password="web-8-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `fil` muss `fill` heißen. Nach `height="25` fehlt das Anführungszeichen. Beim Kreis heißt der Radius `r`, nicht `radius`. Am Ende muss `</svg>` stehen.

```html
<svg viewBox="0 0 100 100" width="300">
  <rect x="20" y="45" width="60" height="45" fill="orange" />
  <polygon points="15,45 50,15 85,45" fill="brown" />
  <rect x="44" y="65" width="14" height="25" fill="saddlebrown" />
  <circle cx="32" cy="60" r="7" fill="lightblue" />
</svg>
```

::::

::::snippet{#challenge}
**Knobelaufgabe: Ein Muster mit wenig Text**

Mit `<g id="blume">…</g>` fasst du Formen zusammen. Mit `<use href="#blume" x="20" y="0" />` zeichnest du sie noch einmal, um 20 Einheiten verschoben.

Zeichne eine Blume aus mindestens vier Kreisen und daraus eine Wiese mit sechs Blumen. Wie viele Kreise musstest du dadurch nicht einzeln schreiben?
::::

:::codebude{id="web-grafik-vektor-muster" height="460px" dock="Blumenwiese"}

```html
<svg viewBox="0 0 100 100" width="300">
  <rect x="0" y="0" width="100" height="100" fill="palegreen" />
  <g id="blume">
    <circle cx="15" cy="15" r="4" fill="gold" />
  </g>
  <use href="#blume" x="30" y="0" />
</svg>
```

:::

::::protect{password="web-8-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Zum Beispiel vier rosa Kreise um die goldene Mitte:

```html
<g id="blume">
  <circle cx="15" cy="9" r="5" fill="hotpink" />
  <circle cx="15" cy="21" r="5" fill="hotpink" />
  <circle cx="9" cy="15" r="5" fill="hotpink" />
  <circle cx="21" cy="15" r="5" fill="hotpink" />
  <circle cx="15" cy="15" r="4" fill="gold" />
</g>
<use href="#blume" x="30" y="0" />
<use href="#blume" x="60" y="0" />
<use href="#blume" x="0" y="40" />
<use href="#blume" x="30" y="40" />
<use href="#blume" x="60" y="40" />
```

Gezeichnet werden 30 Kreise, geschrieben hast du nur fünf und dazu fünf kurze `use`-Zeilen. Gespart sind also 25 Kreise.

::::

---

## Selbsttest

::::multievent

**1. Was speichert eine Vektorgrafik?**

{r1{die Farbe jedes Pixels}}

{r1{!Formen mit Lage, Größe und Farbe}}

{H{Richtig.}}

**2. Wo liegt bei SVG der Nullpunkt?**

{r2{!oben links}}

{r2{in der Mitte}}

{r2{unten links}}

{H{Richtig.}}

**3. Zwei Formen überlappen sich. Welche liegt vorn?**

{r3{die hellere}}

{r3{die größere}}

{r3{!die, die später im Quelltext steht}}

{H{Richtig.}}

**4. Eine Fläche ist 100 hoch. Ein Streifen soll die unteren 30 Einheiten füllen. Welcher Wert gehört zu y? {z{70}}**

{H{Richtig.}}

::::
