---
title: Rückblick
index: 4
lang: de
permaid: automaten-grammatik-rueckblick
keywords:
  - automaten
  - qphase
scripts:
  - /wc/grammatik-ableitung.js
---

# Rückblick

Eine Grammatik ist erst fertig, wenn du beide Richtungen beantworten kannst: Warum entstehen alle gesuchten Wörter? Und warum keine anderen?

## Das kann ich jetzt

- [ ] Ich kann die vier Bestandteile einer Grammatik nennen und erklären. ([4.1](./01-woerter-ableiten))
- [ ] Ich kann ein Wort ableiten und den Ableitungsbaum lesen. ([4.1](./01-woerter-ableiten))
- [ ] Ich kann die Sprache einer Grammatik ermitteln. ([4.1](./01-woerter-ableiten))
- [ ] Ich kann rechts- und linksreguläre Grammatiken unterscheiden. ([4.2](./02-rechts-und-linksregulaer))
- [ ] Ich kann ε-Produktionen gezielt einsetzen. ([4.2](./02-rechts-und-linksregulaer))
- [ ] Ich kann eine Grammatik entwickeln und bewerten. ([4.3](./03-grammatiken-entwickeln))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Lesen und verstehen**

a) Ist die Grammatik rechtsregulär, linksregulär oder keins davon?

b) Leite `001` ab.

c) Ermittle die Sprache.
:::

<grammatik-ableitung id="automaten-grammatik-rueckblick-lesen" titel="Eine fremde Grammatik" regeln="S → A1; A → A0 | ε" ziel="001" woerter="4"></grammatik-ableitung>

:::protect{password="auto-4-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) linksregulär: In S → A1 und A → A0 steht das Nichtterminal links, dazu kommt eine ε-Produktion.

b) S ⇒ A1 ⇒ A01 ⇒ A001 ⇒ 001

c) L(G) = { 0ⁿ1 | n ≥ 0 }: beliebig viele Nullen, dann genau eine Eins.
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Der Trommelrhythmus**

Ein Rhythmus besteht aus Schlägen (`s`) und Pausen (`p`). Er soll mit einem Schlag beginnen, mit einem Schlag enden, und es dürfen **nie zwei Pausen** hintereinander kommen. Ein einzelner Schlag ist erlaubt.

a) Entwickle eine rechtsreguläre Grammatik.

b) Leite `spssps` ab.
:::

<grammatik-ableitung id="automaten-grammatik-rueckblick-rhythmus" aendern form-zeigen titel="Trommelrhythmus" regeln="S → s" verlangt="rechtsregulaer" tests="ε:nein; ss:ja; s:ja; sps:ja; sp:nein; ps:nein; spps:nein; spssps:ja; sspss:ja; p:nein"></grammatik-ableitung>

::::collapsible{title="Tipp"}

Was darf nach einem Schlag kommen? Ein Schlag, eine Pause oder nichts. Was darf nach einer Pause kommen?
::::

:::protect{password="auto-4-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

A bedeutet „zuletzt kam ein Schlag“, B „zuletzt kam eine Pause“.

<grammatik-ableitung id="automaten-grammatik-rueckblick-rhythmus-loesung" titel="Trommelrhythmus (Lösung)" regeln="S → sA; A → sA | pB | ε; B → sA" verlangt="rechtsregulaer" ziel="spssps"></grammatik-ableitung>

b) S ⇒ sA ⇒ spB ⇒ spsA ⇒ spssA ⇒ spsspB ⇒ spsspsA ⇒ spssps
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Nicht mehr als zwei**

a) Entwickle eine rechtsreguläre Grammatik für alle Wörter über {a, b} mit **höchstens zwei** `a`.

b) Wie viele Nichtterminale brauchst du für „höchstens k viele `a`“?

c) Warum lässt sich „**gleich viele** `a` und `b`“ mit diesem Verfahren nicht beschreiben?
:::

<grammatik-ableitung id="automaten-grammatik-rueckblick-hoechstens" aendern form-zeigen titel="Höchstens zwei a" regeln="S → bS" verlangt="rechtsregulaer" tests="ε:ja; b:ja; a:ja; aa:ja; aaa:nein; baba:ja; bbabb:ja; ababa:nein; aabb:ja; aabba:nein"></grammatik-ableitung>

:::protect{password="auto-4-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<grammatik-ableitung id="automaten-grammatik-rueckblick-hoechstens-loesung" titel="Höchstens zwei a (Lösung)" regeln="S → bS | aA | ε; A → bA | aB | ε; B → bB | ε" verlangt="rechtsregulaer" ziel="baba"></grammatik-ableitung>

b) k + 1: eines für jede Anzahl von 0 bis k.

c) Der Unterschied zwischen der Anzahl der `a` und der `b` kann beliebig groß werden. Für jeden Wert bräuchte man ein eigenes Nichtterminal, es dürfen aber nur endlich viele sein. Das ist eine Begründung, warum **dieses Verfahren** scheitert. Dass es auch sonst keine reguläre Grammatik gibt, zeigt Kapitel 6.
:::

---

## Selbsttest

::::multievent

**1. Welche Angabe fehlt in G = (N, T, P, ...)?**

{r1{der Endzustand}}

{r1{!das Startsymbol}}

{r1{das leere Wort}}

{h{Womit beginnt jede Ableitung?}}
{H{Richtig!}}

**2. Gegeben sind S → bS und S → a. Wie lautet das kürzeste Wort?**

Antwort: {t{a}}

{h{Welche Produktion beendet die Ableitung sofort?}}
{H{Richtig!}}

**3. Welche Grammatik ist linksregulär?**

{r3{S → aS, S → b}}

{r3{!S → Sa, S → b}}

{r3{S → aSb, S → ε}}

{h{Das Nichtterminal steht ganz links.}}
{H{Richtig!}}

**4. Eine Grammatik hat nur die Produktionen S → aS und S → bS. Welche Sprache erzeugt sie?**

{r4{alle Wörter über a und b}}

{r4{nur das leere Wort}}

{r4{!die leere Menge}}

{h{Wird das S jemals verschwinden?}}
{H{Richtig!}}

**5. Welcher Unterschied besteht zwischen der leeren Menge und der Menge, die nur ε enthält?**

{r5{!Die leere Menge enthält kein Wort, die andere genau eines.}}

{r5{Es gibt keinen Unterschied.}}

{r5{Beide enthalten unendlich viele Wörter.}}

{h{ε ist ein Wort, wenn auch ein sehr kurzes.}}
{H{Richtig!}}

**6. Ein Wort hat zwei verschiedene Ableitungsbäume. Wie heißt die Grammatik dann?**

{r6{!mehrdeutig}}

{r6{nichtdeterministisch}}

{r6{linksregulär}}

{h{Das Kriterium in der Tabelle hieß Eindeutigkeit.}}
{H{Richtig!}}

::::
