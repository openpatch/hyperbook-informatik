---
title: Welches Format wofür?
index: 3
lang: de
permaid: web-grafik-format
scripts:
  - /wc/sortier-karten.js
---

# Welches Format wofür?

Wenn Vektorgrafiken so praktisch sind: Warum speichert dein Handy Fotos nicht so?

| | Pixelgrafik | Vektorgrafik |
| --- | --- | --- |
| **gespeichert wird** | Farbe jedes Pixels | Formen und ihre Eigenschaften |
| **beim Vergrößern** | wird unscharf oder stufig | bleibt scharf |
| **Speicherbedarf** | wächst mit der Auflösung | wächst mit der Zahl der Formen |
| **gut für** | Fotos, gemalte Bilder | Logos, Symbole, Diagramme |
| **Formate** | JPEG, PNG, WebP | SVG |

::::snippet{#aufgabe}
**Basisaufgabe: Zuordnen**

Welche Art passt besser?
::::

<sortier-karten id="web-grafik-format-zuordnen" titel="Pixel oder Vektor?" kategorien="Pixelgrafik|Vektorgrafik" karten="Foto vom Klassenausflug => Pixelgrafik => Millionen feiner Farbunterschiede lassen sich kaum als Formen beschreiben. ;; Logo des Sportvereins => Vektorgrafik => Es muss auf dem Stift und auf dem Banner scharf sein. ;; Straßenschild für einen Verkehrsplan => Vektorgrafik ;; Aufnahme eines Mikroskops => Pixelgrafik ;; Säulendiagramm für die Homepage => Vektorgrafik => Es besteht aus Rechtecken, Linien und Text. ;; Bildschirmfoto aus einem Spiel => Pixelgrafik ;; Symbole für ein Menü => Vektorgrafik ;; Eingescannte Kinderzeichnung => Pixelgrafik => Der Scanner misst Farben an Punkten."></sortier-karten>

::::snippet{#aufgabe}
**Standardaufgabe: Beratung für die Homepage**

Für die Homepage einer Fahrradwerkstatt liegen bereit: ein Logo als JPEG mit 80 × 80 Pixeln, ein Foto mit 6000 × 4000 Pixeln und eine Anfahrtsskizze, die noch gezeichnet werden muss.

a) Gib zu jedem Bild eine Empfehlung mit Begründung.

b) Das Foto wird auf der Seite nur 800 Pixel breit gezeigt. Um welchen Faktor sinkt der unkomprimierte Speicherbedarf, wenn du es passend verkleinerst?

c) Warum ist das auch für Menschen mit langsamer Verbindung und für die Umwelt wichtig?
::::

::textinput{id="web-grafik-format-beratung" placeholder="Logo: … Foto: … Skizze: …" height="160px"}

::::protect{password="web-8-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Logo: als SVG neu zeichnen, denn 80 Pixel sind für Kopfzeile und Druck zu wenig. Foto: als JPEG oder WebP, aber verkleinert. Skizze: als SVG, sie besteht aus Linien und Text und lässt sich leicht ändern.

b) Breite 6000 : 800 = 7,5. Die Höhe schrumpft mit, also 7,5 · 7,5 = **56,25-mal** weniger.

c) Die Seite lädt schneller, verbraucht weniger Datenvolumen und weniger Energie bei der Übertragung.

::::

::::snippet{#challenge}
**Knobelaufgabe: Wo kippt es?**

a) Stelle in der Vergleichsgrafik der [vorigen Lektion](./02-vektorgrafik) die Auflösung so ein, dass die Pixelgrafik **weniger** Speicher braucht als der SVG-Text. Wie sieht sie dann aus?

b) Kann eine Vektorgrafik auch größer sein als eine Pixelgrafik desselben Bildes? Gib ein Beispiel.
::::

::::protect{password="web-8-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Bei 8 × 8 Pixeln sind es nur 192 Byte. Das Boot ist dann aber kaum zu erkennen.

b) Ja. Ein Foto, das in Hunderttausende kleiner Formen zerlegt wird, braucht als Text viel mehr Platz als das JPEG.

::::

---

## Selbsttest

::::multievent

**1. Welches Format ist eine Vektorgrafik?**

{r1{!SVG}}

{r1{JPEG}}

{r1{PNG}}

{H{Richtig.}}

**2. Warum eignet sich ein Foto schlecht als Vektorgrafik?**

{r2{!Es hat zu viele feine Farbunterschiede.}}

{r2{Fotos sind immer schwarz-weiß.}}

{H{Richtig.}}

**3. Wovon hängt der Speicherbedarf einer Vektorgrafik vor allem ab?**

{r3{von der Größe, in der sie gezeigt wird}}

{r3{!von der Zahl der Formen}}

{H{Richtig.}}

::::
