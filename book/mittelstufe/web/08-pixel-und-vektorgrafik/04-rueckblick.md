---
title: Rückblick
index: 4
lang: de
permaid: web-grafik-rueckblick
---

# Rückblick

Quadrate oder Befehle: Du kennst jetzt beide Arten, ein Bild zu speichern.

## Das kann ich jetzt

- [ ] Ich kann beschreiben, wie eine **Pixelgrafik** gespeichert wird, und ihren **Speicherbedarf** berechnen. ([Bilder aus Pixeln](./01-pixelgrafik))
- [ ] Ich kann einfachen **SVG-Quelltext** lesen, berichtigen und schreiben. ([Bilder aus Befehlen](./02-vektorgrafik))
- [ ] Ich kann ein passendes **Format** auswählen und begründen. ([Welches Format wofür?](./03-welches-format))

::::snippet{#aufgabe}
**Aufgabe 1 (Basis)**

Ein Symbol hat 48 × 48 Pixel mit 24 Bit Farbe. Berechne den Speicherbedarf in Byte.
::::

::::protect{password="web-8-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

48 · 48 · 3 = **6912 Byte**

::::

::::snippet{#aufgabe}
**Aufgabe 2 (Standard): Flagge**

Zeichne die Flagge Japans als SVG: Seitenverhältnis 3 zu 2, weißer Grund, roter Kreis in der Mitte. Sein Durchmesser beträgt drei Fünftel der Höhe.
::::

:::codebude{id="web-grafik-rueckblick-flagge" height="420px"}

```html
<svg viewBox="0 0 150 100" width="300" style="border: 1px solid gray">

</svg>
```

:::

::::protect{password="web-8-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Höhe 100, Durchmesser 60, also Radius 30. Mittelpunkt bei 75 und 50.

```html
<svg viewBox="0 0 150 100" width="300" style="border: 1px solid gray">
  <rect x="0" y="0" width="150" height="100" fill="white" />
  <circle cx="75" cy="50" r="30" fill="crimson" />
</svg>
```

::::

::::snippet{#aufgabe}
**Aufgabe 3 (Knobeln): Erkläre es einem Kind**

Erkläre einem neunjährigen Kind den Unterschied zwischen Pixel- und Vektorgrafik, ohne die Wörter „Pixel“, „Vektor“ und „Datei“ zu benutzen. Finde einen Vergleich.
::::

::textinput{id="web-grafik-rueckblick-erklaerung" placeholder="Stell dir vor …" height="120px"}

---

## Selbsttest

::::multievent

**1. Welche Bilder bleiben beim Vergrößern scharf?**

{r1{Pixelgrafiken}}

{r1{!Vektorgrafiken}}

{H{Richtig.}}

**2. Ein Schwarz-Weiß-Bild mit 1 Bit je Pixel hat 80 mal 10 Pixel. Wie viele Byte sind das? {z{100}}**

{h{8 Bit sind 1 Byte.}}

{H{Richtig.}}

**3. Was ist an diesem Kreis falsch: circle cx=50 cy=50 radius=10?**

{r3{Ein Kreis braucht width.}}

{r3{!Der Radius heißt r.}}

{r3{Der Mittelpunkt heißt x und y.}}

{H{Richtig.}}

::::
