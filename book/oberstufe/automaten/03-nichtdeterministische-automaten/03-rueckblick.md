---
title: Rückblick
index: 3
lang: de
permaid: automaten-nea-rueckblick
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Rückblick

Raten ist erlaubt, und trotzdem ist das Ergebnis eindeutig. Wenn du diesen Satz erklären kannst, hast du das Kapitel verstanden.

## Das kann ich jetzt

- [ ] Ich kann mehrdeutige und fehlende Übergänge eines NEA deuten. ([3.1](./01-mehrere-wege))
- [ ] Ich kann entscheiden, ob ein NEA ein Wort akzeptiert. ([3.1](./01-mehrere-wege))
- [ ] Ich kann zu einer Sprache einen NEA entwickeln. ([3.1](./01-mehrere-wege))
- [ ] Ich kann NEA und DEA derselben Sprache vergleichen und bewerten. ([3.2](./02-nea-und-dea-vergleichen))
- [ ] Vertiefung: Ich kann aus einem NEA einen DEA machen. ([3.2](./02-nea-und-dea-vergleichen))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Eine fremde Sprache**

a) Fülle für das Wort `0110` eine Tabelle mit den möglichen Zuständen nach jedem Zeichen aus.

b) Ermittle die Sprache des NEA.

c) Ändere **einen** Übergang, sodass der NEA alle Wörter akzeptiert, in denen zwei **verschiedene** Zeichen in der Reihenfolge `10` nebeneinanderstehen.
:::

<automat-labor id="automaten-nea-rueckblick-elf" typ="nea" fest titel="Was akzeptiert dieser NEA?" alphabet="01" zustaende=">z0 z1 z2*" uebergaenge="z0 01 z0; z0 1 z1; z1 1 z2; z2 01 z2" nur="diagramm lauf"></automat-labor>

::::collapsible{title="Tipp zu b)"}

z₀ und z₂ haben Schleifen mit allen Zeichen. Davor und danach ist also alles erlaubt. Was muss dazwischen stehen?
::::

:::protect{password="auto-3-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) {z₀}, dann mit `0` {z₀}, mit `1` {z₀, z₁}, mit `1` {z₀, z₁, z₂}, mit `0` {z₀, z₂}. Das Wort wird akzeptiert.

b) Alle Wörter über {0, 1}, die `11` enthalten.

c) Den Übergang von z₁ nach z₂ mit `0` statt mit `1` beschriften.
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Die Suche im Chat**

Eine Suchfunktion soll Nachrichten finden, in denen das Wort `lol` vorkommt. Zur Vereinfachung besteht das Alphabet aus `l`, `o` und `x`. Dabei steht `x` für jedes andere Zeichen.

a) Entwickle einen NEA.

b) Lies `lolol`. In welchen Zuständen kann der NEA nach dem dritten Zeichen sein?

c) Entwickle einen DEA mit höchstens vier Zuständen. Worauf musst du nach `lo` achten, wenn kein `l` folgt?
:::

<automat-labor id="automaten-nea-rueckblick-lol-nea" typ="nea" titel="a) NEA für lol" alphabet="lox" zustaende=">z0" tests="ε:nein; lol:ja; xlolx:ja; llol:ja; lool:nein; loxl:nein; lololl:ja; ol:nein"></automat-labor>

<automat-labor id="automaten-nea-rueckblick-lol-dea" typ="dea" titel="c) DEA für lol" alphabet="lox" zustaende=">z0" max-zustaende="4" tests="ε:nein; lol:ja; xlolx:ja; llol:ja; lool:nein; loxl:nein; lololl:ja; ol:nein; loolol:ja"></automat-labor>

:::protect{password="auto-3-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-nea-rueckblick-lol-nea-loesung" typ="nea" fest titel="NEA für lol" alphabet="lox" zustaende=">z0 z1 z2 z3*" uebergaenge="z0 lox z0; z0 l z1; z1 o z2; z2 l z3; z3 lox z3" nur="diagramm"></automat-labor>

b) {z₀, z₁, z₃}: z₃ wegen des gefundenen `lol`, z₁, weil das dritte Zeichen auch der Anfang eines neuen `lol` sein kann.

c)

<automat-labor id="automaten-nea-rueckblick-lol-dea-loesung" typ="dea" fest titel="DEA für lol" alphabet="lox" max-zustaende="4" zustaende=">z0 z1 z2 z3*" uebergaenge="z0 l z1; z0 ox z0; z1 l z1; z1 o z2; z1 x z0; z2 l z3; z2 ox z0; z3 lox z3" nur="diagramm tabelle"></automat-labor>

Nach `lo` führen `o` und `x` ganz zurück zu z₀, denn das Ende von `loo` oder `lox` ist kein Anfang von `lol`.
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Rückwärts lesen**

Gegeben ist ein DEA mit genau einem Endzustand. Gesucht ist ein Automat, der genau die **rückwärts geschriebenen** Wörter akzeptiert.

a) Beschreibe ein Verfahren, bei dem du nur Pfeile und Markierungen änderst.

b) Warum entsteht dabei im Allgemeinen ein NEA und kein DEA? Gib ein Beispiel an.

c) Was könntest du tun, wenn der DEA mehrere Endzustände hat und du nur einen Startzustand verwenden darfst?
:::

:::protect{password="auto-3-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Alle Pfeile umdrehen, der Endzustand wird Startzustand, der alte Startzustand wird der einzige Endzustand.

b) In einem DEA dürfen mehrere Pfeile mit demselben Zeichen in einen Zustand **hineinführen**. Nach dem Umdrehen führen sie **heraus**. Beispiel: „beginnt mit `a`“. Dort führen die Schleifen mit `a` und `b` sowie der Pfeil mit `a` von z₀ in z₁ hinein. Umgedreht gibt es von z₁ mit `a` zwei Möglichkeiten.

c) Man führt einen neuen Startzustand ein. Er bekommt alle umgedrehten Pfeile, die von den alten Endzuständen ausgehen. Wird ε akzeptiert, wird er zusätzlich Endzustand.
:::

---

## Selbsttest

::::multievent

**1. Ein NEA verfolgt nach einigen Zeichen keinen einzigen Weg mehr. Was gilt für das Wort?**

{r1{!Es wird nicht akzeptiert, egal was noch folgt.}}

{r1{Es wird akzeptiert.}}

{r1{Der Automat beginnt von vorn.}}

{h{Aus der leeren Menge führt kein Weg heraus.}}
{H{Richtig!}}

**2. Welche Tabelle gehört sicher nicht zu einem DEA?**

{r2{!eine mit einem Feld, in dem zwei Zustände stehen}}

{r2{eine, in der jede Zeile gleich aussieht}}

{r2{eine, in der der Startzustand Endzustand ist}}

{h{Was bedeutet „deterministisch“?}}
{H{Richtig!}}

**3. Wie viele Zustände genügen einem NEA für „das fünftletzte Zeichen ist a“?**

Antwort: {z{6}}

{h{Einer zum Warten, dann eine Kette.}}
{H{Richtig!}}

**4. Beim Verfahren mit Mengen entsteht die Menge {z0, z2}. Nur z2 ist Endzustand des NEA. Ist die Menge ein Endzustand des DEA?**

{r4{!ja}}

{r4{nein}}

{h{Mindestens ein Endzustand genügt.}}
{H{Richtig!}}

**5. Warum ist nichtdeterministisch nicht dasselbe wie zufällig?**

{r5{!Für jedes Wort steht fest, ob es einen erfolgreichen Weg gibt.}}

{r5{Weil der Automat immer den kürzesten Weg nimmt.}}

{r5{Weil es nur einen Weg gibt.}}

{h{Die Antwort ist bei jedem Lesen dieselbe.}}
{H{Richtig!}}

::::
