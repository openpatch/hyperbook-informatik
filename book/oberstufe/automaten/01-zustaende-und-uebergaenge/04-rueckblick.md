---
title: Rückblick
index: 4
lang: de
permaid: automaten-zustaende-rueckblick
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Rückblick

Diagramm, Tabelle und Programm sagen dasselbe auf drei Arten. Hier prüfst du, ob du zwischen ihnen wechseln kannst.

## Das kann ich jetzt

- [ ] Ich kann ein Alltagsgerät mit Zuständen und Übergängen beschreiben. ([1.1](./01-automaten-im-alltag))
- [ ] Ich kann die fünf Bestandteile eines DEA nennen und erklären. ([1.2](./02-diagramm-und-tabelle))
- [ ] Ich kann Diagramm und Tabelle ineinander überführen. ([1.2](./02-diagramm-und-tabelle))
- [ ] Ich kann entscheiden, ob ein DEA ein Wort akzeptiert. ([1.2](./02-diagramm-und-tabelle))
- [ ] Ich kann einen DEA in Java umsetzen. ([1.3](./03-automaten-in-java))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Der kaputte Automat**

Jemand hat einen DEA gezeichnet, der Wörter über {a, b} akzeptieren soll, die **mit a beginnen**. Das Labor meldet Fehler.

a) Welche Bedingungen eines DEA sind verletzt?

b) Repariere den Automaten.
:::

<automat-labor id="automaten-zustaende-rueckblick-kaputt" titel="Der kaputte Automat" alphabet="ab" zustaende=">z0@0,0 z1*@150,0 z2@75,130" uebergaenge="z0 a z1; z0 a z2; z1 a z1; z1 b z1; z2 a z2" tests="ε:nein; a:ja; b:nein; ab:ja; ba:nein; abb:ja; baa:nein"></automat-labor>

::::collapsible{title="Tipp"}

Suche in der Tabelle nach „mehrdeutig“ und „fehlt“. Wofür ist z₂ wohl gedacht?
::::

:::protect{password="auto-1-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Von z₀ führt `a` zu zwei Zuständen, also ist δ dort nicht eindeutig. Von z₀ und von z₂ fehlt der Übergang mit `b`, also ist δ nicht für alle Felder festgelegt.

b) z₂ ist als Fangzustand für Wörter gedacht, die mit `b` beginnen. Der Übergang von z₀ mit `a` nach z₂ muss weg, dafür kommen z₀ mit `b` nach z₂ und die Schleife mit `b` an z₂ dazu.

<automat-labor id="automaten-zustaende-rueckblick-kaputt-loesung" fest titel="Reparierter Automat" alphabet="ab" zustaende=">z0@0,0 z1*@150,0 z2@75,130" uebergaenge="z0 a z1; z0 b z2; z1 ab z1; z2 ab z2" nur="diagramm tabelle"></automat-labor>
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Die Schultür**

Eine Schultür hat drei Zustände: offen, zu und abgeschlossen. Die Zeichen sind `o` (öffnen), `z` (zuziehen), `s` (abschließen) und `f` (aufschließen). Sinnlose Aktionen ändern nichts: Eine offene Tür lässt sich zum Beispiel nicht abschließen. Am Anfang ist die Tür zu.

a) Stelle die Zustandsübergangstabelle auf.

b) Der Hausmeister ist zufrieden, wenn die Tür am Ende **abgeschlossen** ist. Zeichne den DEA dazu.

c) Gib eine Folge aus genau fünf Zeichen an, bei der jedes Zeichen den Zustand ändert und die akzeptiert wird.
:::

<automat-labor id="automaten-zustaende-rueckblick-tuer" titel="Die Schultür" alphabet="ozsf" zustaende=">zu offen zugesp." tests="ε:nein; s:ja; o:nein; os:nein; ozs:ja; sf:nein; sfs:ja; so:ja; soz:ja; sfo:nein"></automat-labor>

::::collapsible{title="Tipp zu c)"}

Jede Aktion muss wirken. Beginne bei „zu“ und verfolge nur Pfeile, die keine Schleifen sind. Rückwärts denken hilft: Das letzte Zeichen muss `s` sein.
::::

:::protect{password="auto-1-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) und b)

<automat-labor id="automaten-zustaende-rueckblick-tuer-loesung" fest titel="Die Schultür (Lösung)" alphabet="ozsf" zustaende="offen@0,0 >zu@150,0 zugesp.*@320,0" uebergaenge="offen z zu; offen osf offen; zu o offen; zu s zugesp.; zu zf zu; zugesp. f zu; zugesp. ozs zugesp." nur="diagramm tabelle"></automat-labor>

c) Zum Beispiel `ozozs` oder `sfozs`.
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Zwei Automaten auf einmal**

Der eine DEA akzeptiert Wörter mit gerader Anzahl von `a`, der andere Wörter mit gerader Anzahl von `b`. Entwickle **einen** DEA, der genau die Wörter akzeptiert, die beide Bedingungen erfüllen.

Wie viele Zustände braucht dein Verfahren, wenn der erste Automat 3 und der zweite 5 Zustände hat?
:::

<automat-labor id="automaten-zustaende-rueckblick-produkt" titel="Zwei Bedingungen auf einmal" alphabet="ab" zustaende=">z0" tests="ε:ja; a:nein; b:nein; aa:ja; ab:nein; bb:ja; abab:ja; abba:ja; aab:nein; babab:nein"></automat-labor>

::::collapsible{title="Tipp"}

Lass beide Automaten in Gedanken **gleichzeitig** laufen. Ein Zustand des neuen Automaten ist ein **Paar** aus einem Zustand des ersten und einem des zweiten.
::::

:::protect{password="auto-1-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Der Name sagt, ob die Anzahl der `a` und die der `b` gerade (g) oder ungerade (u) sind.

<automat-labor id="automaten-zustaende-rueckblick-produkt-loesung" fest titel="Paare von Zuständen" alphabet="ab" zustaende=">gg*@0,0 ug@180,0 gu@0,160 uu@180,160" uebergaenge="gg a ug; ug a gg; gu a uu; uu a gu; gg b gu; gu b gg; ug b uu; uu b ug" nur="diagramm tabelle"></automat-labor>

Aus 3 und 5 Zuständen werden bis zu 3 · 5 = **15** Paare. Manche davon sind vielleicht vom Startzustand aus nie erreichbar und können entfallen.
:::

---

## Selbsttest

::::multievent

**1. Welches Feld einer Tabelle zeigt, dass sie keinen DEA beschreibt?**

{r1{ein Feld mit dem Zustand der eigenen Zeile}}

{r1{!ein leeres Feld}}

{r1{ein Feld mit dem Startzustand}}

{h{δ muss für jeden Zustand und jedes Zeichen einen Wert haben.}}
{H{Richtig!}}

**2. Ein DEA hat genau einen Zustand, und dieser ist Endzustand. Welche Wörter akzeptiert er?**

{r2{nur das leere Wort}}

{r2{!alle Wörter über seinem Alphabet}}

{r2{kein Wort}}

{h{Wohin führen alle seine Übergänge?}}
{H{Richtig!}}

**3. Welche Rolle spielt ein Fangzustand?**

{r3{!Er sammelt Wörter, die nicht mehr akzeptiert werden können.}}

{r3{Er beendet das Lesen vorzeitig.}}

{r3{Er ersetzt den Startzustand.}}

{h{Der Automat liest auch dort bis zum Wortende weiter.}}
{H{Richtig!}}

**4. Der Startzustand eines DEA ist sein einziger Endzustand. Was gilt sicher?**

{r4{!Er akzeptiert das leere Wort.}}

{r4{Er akzeptiert nur das leere Wort.}}

{r4{Er akzeptiert jedes Wort.}}

{h{Vielleicht führen Wege wieder zurück.}}
{H{Richtig!}}

**5. Wie heißt die Funktion, die Zustand und Zeichen einen Folgezustand zuordnet? Schreibe den griechischen Buchstaben als Wort.**

Antwort: {t{Delta}}

{h{Es ist nicht Sigma und nicht Epsilon.}}
{H{Richtig!}}

::::
