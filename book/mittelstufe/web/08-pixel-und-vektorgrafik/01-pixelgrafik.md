---
title: Bilder aus Pixeln
index: 1
lang: de
permaid: web-grafik-pixel
scripts:
  - /wc/pixel-editor.js
---

# Bilder aus Pixeln

Zieh ein Handyfoto ganz groß auf. Irgendwann siehst du nur noch bunte Quadrate.

::::snippet{#definition}
Eine :t[Pixelgrafik]{#pixelgrafik} (auch Rastergrafik) speichert für **jeden Bildpunkt** eine Farbe. Ein Bildpunkt heißt **Pixel**. Die Zahl der Pixel in Breite und Höhe ist die **Auflösung**.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Ein Bild als Zahlen**

Im einfachsten Fall ist jedes Pixel weiß (0) oder schwarz (1).

a) Zeichne ein Herz oder einen Buchstaben. Beobachte, wie sich die Zahlen ändern.

b) Ändere eine Zahl im Text und sieh nach, welches Pixel sich ändert.

c) Beschreibe in zwei Sätzen, wie der Computer das Bild speichert.
::::

<pixel-editor id="web-grafik-pixel-editor" format="P1"></pixel-editor>

::::protect{password="web-8-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

c) Er geht Zeile für Zeile durch das Bild und notiert für jedes Pixel eine Zahl. Dazu muss er wissen, wie breit und wie hoch das Bild ist, sonst weiß er nicht, wo eine Zeile endet.

::::

::::snippet{#merken}
**Speicherbedarf ohne Komprimierung** = Breite · Höhe · Bit je Pixel

- schwarz-weiß: 1 Bit je Pixel
- Farbe (Rot, Grün und Blau mit je 8 Bit): 24 Bit = **3 Byte** je Pixel
::::

::::snippet{#aufgabe}
**Standardaufgabe: Nachrechnen**

a) Ein Symbol hat 32 × 32 Pixel in Farbe. Wie viele Byte sind das?

b) Verdopple Breite und Höhe. Wie verändert sich der Speicherbedarf?

c) Ein Handyfoto hat 4000 × 3000 Pixel. Wie viele Megabyte sind das ohne Komprimierung? (1 Megabyte = 1 000 000 Byte)

d) Deine Fotodatei ist aber nur etwa 3 MB groß. Wie kann das sein?
::::

::::collapsible{title="Tipp zu c)"}

Rechne erst die Pixel aus, dann mal 3.

::::

::::protect{password="web-8-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 32 · 32 · 3 = **3072 Byte**

b) 64 · 64 · 3 = 12 288 Byte, also **viermal** so viel.

c) 4000 · 3000 · 3 = 36 000 000 Byte = **36 MB**

d) Das Foto ist komprimiert, zum Beispiel im Format JPEG. Dabei werden feine Unterschiede weggelassen, die man kaum sieht.

::::

::::snippet{#challenge}
**Knobelaufgabe: Weniger Farben**

Ein Bild mit 200 × 100 Pixeln benutzt nur vier verschiedene Farben.

a) Wie viele Bit braucht man je Pixel, wenn man die Farben durchnummeriert?

b) Wie viel Speicher spart das gegenüber 24 Bit? Was muss man zusätzlich speichern?
::::

::::protect{password="web-8-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 2 Bit, denn damit lassen sich vier Nummern schreiben: 00, 01, 10, 11.

b) 200 · 100 · 2 Bit = 40 000 Bit = 5000 Byte statt 60 000 Byte. Zusätzlich braucht man eine Farbtabelle: vier Farben zu je 3 Byte, also 12 Byte.

::::

---

## Selbsttest

::::multievent

**1. Was speichert eine Pixelgrafik?**

{r1{!für jeden Bildpunkt eine Farbe}}

{r1{Befehle zum Zeichnen von Formen}}

{H{Richtig.}}

**2. Wie viele Byte braucht ein Farbpixel mit 24 Bit? {z{3}}**

{H{Richtig.}}

**3. Ein Farbbild hat 10 mal 10 Pixel mit 24 Bit. Wie viele Byte sind das? {z{300}}**

{H{Richtig.}}

**4. Breite und Höhe werden verdreifacht. Der Speicherbedarf wird …**

{r4{!neunmal so groß.}}

{r4{dreimal so groß.}}

{r4{sechsmal so groß.}}

{H{Richtig.}}

::::
