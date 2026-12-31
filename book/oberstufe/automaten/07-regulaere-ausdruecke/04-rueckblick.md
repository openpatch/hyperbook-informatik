---
title: Rückblick
index: 4
lang: de
permaid: automaten-regex-rueckblick
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
  - /wc/regex-tester.js
---

# Rückblick

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Ein regulärer Ausdruck ist schnell geschrieben. Ob er taugt, zeigt sich erst, wenn du versuchst, ihn zu widerlegen.

## Das kann ich jetzt

- [ ] Ich kann zu einer Beschreibung einen regulären Ausdruck entwickeln. ([7.1](./01-muster-beschreiben))
- [ ] Ich kann die Schreibweise des Unterrichts von der in Java unterscheiden. ([7.2](./02-ausdruecke-bewerten))
- [ ] Ich kann einen Ausdruck mit passenden und unpassenden Wörtern bewerten. ([7.2](./02-ausdruecke-bewerten))
- [ ] Ich kann einfache Ausdrücke in Automaten übersetzen und umgekehrt. ([7.3](./03-ausdruck-und-automat))
- [ ] Ich kann begründen, warum manche Sprachen keinen regulären Ausdruck haben. ([7.3](./03-ausdruck-und-automat))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Hashtags**

Ein Hashtag beginnt mit `#`. Danach kommen mindestens ein Kleinbuchstabe und dahinter beliebig viele Kleinbuchstaben oder Ziffern.

a) Entwickle einen Ausdruck.

b) Gib zwei Testwörter an, die knapp **nicht** passen, und erkläre, warum sie besonders nützlich sind.
:::

<regex-tester id="automaten-regex-rueckblick-hashtag" titel="Hashtags" ausdruck="#" tests="#info:ja; #q2:ja; #a:ja; #:nein; info:nein; #2go:nein; ##info:nein; #info!:nein; #abi27:ja"></regex-tester>

:::protect{password="auto-7-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<regex-tester id="automaten-regex-rueckblick-hashtag-loesung" fest titel="Hashtags (Lösung)" ausdruck="#[a-z][a-z0-9]*" tests="#q2:ja; #2go:nein"></regex-tester>

b) Zum Beispiel `#` und `#2go`. Sie verletzen jeweils nur **eine** Bedingung. Passt der Ausdruck trotzdem, weiß man sofort, welche Bedingung falsch umgesetzt ist.
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Dieselbe Sprache dreimal**

Gegeben ist der Ausdruck `a*(b|cc)`.

a) Zeichne einen NEA.

b) Gib eine rechtsreguläre Grammatik an.

c) Welche der drei Beschreibungen findest du für diese Sprache am besten geeignet? Begründe.
:::

<automat-labor id="automaten-regex-rueckblick-dreimal-nea" typ="nea" titel="a) NEA" alphabet="abc" zustaende=">S" tests="ε:nein; b:ja; ab:ja; cc:ja; acc:ja; c:nein; aac:nein; bcc:nein; aab:ja; ccc:nein"></automat-labor>

<grammatik-ableitung id="automaten-regex-rueckblick-dreimal-grammatik" aendern form-zeigen titel="b) Grammatik" regeln="S → aS" verlangt="rechtsregulaer" tests="ε:nein; b:ja; ab:ja; cc:ja; acc:ja; c:nein; aac:nein; bcc:nein; aab:ja; ccc:nein"></grammatik-ableitung>

:::protect{password="auto-7-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-regex-rueckblick-dreimal-nea-loesung" typ="nea" fest titel="a) NEA" alphabet="abc" zustaende=">S@0,0 C@150,80 X*@300,0" uebergaenge="S a S; S b X; S c C; C c X" nur="diagramm"></automat-labor>

<grammatik-ableitung id="automaten-regex-rueckblick-dreimal-grammatik-loesung" titel="b) Grammatik" regeln="S → aS | b | cC; C → c" verlangt="rechtsregulaer" ziel="acc"></grammatik-ableitung>

c) Zum Beispiel der Ausdruck: Er ist am kürzesten und liest sich fast wie die Beschreibung in Worten. Mit einer guten Begründung ist jede Wahl richtig.
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Gleichwertig oder nicht?**

Zwei Ausdrücke heißen gleichwertig, wenn sie dieselbe Sprache beschreiben. Entscheide und begründe. Widerlege falsche Paare mit einem Wort.

1. `(a|b)*` und `(a*b*)*`
2. `(ab)*a` und `a(ba)*`
3. `(a|b)*` und `a*|b*`
4. `(aa)*a` und `a*`
:::

:::protect{password="auto-7-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. **Gleichwertig.** Jedes Wort über {a, b} zerfällt in Blöcke aus `a` und `b`, und `a*b*` kann auch ein einzelnes `a` oder `b` sein.
2. **Gleichwertig.** Beide beschreiben die Wörter, die mit `a` beginnen und enden und in denen sich `a` und `b` abwechseln.
3. **Nicht gleichwertig.** `ab` passt nur zum ersten.
4. **Nicht gleichwertig.** `aa` und ε passen nur zum zweiten. Der erste Ausdruck verlangt eine ungerade Anzahl.
:::

---

## Selbsttest

::::multievent

**1. Welcher Ausdruck beschreibt alle Wörter über a und b mit mindestens einem b?**

{r1{a*b}}

{r1{!(a oder b)*, dann b, dann (a oder b)*}}

{r1{b*}}

{h{Vor und nach dem b darf alles stehen.}}
{H{Richtig!}}

**2. Welches Wort passt nicht zu (a oder bb)+?**

{r2{a}}

{r2{abb}}

{r2{!ab}}

{r2{bba}}

{h{Das b kommt nur im Doppelpack.}}
{H{Richtig!}}

**3. In Java steht im Quelltext ein String mit zwei Rückwärtsschrägstrichen und einem d. Was prüft er?**

{r3{!eine Ziffer}}

{r3{einen Schrägstrich und ein d}}

{r3{zwei Buchstaben d}}

{h{Der erste Schrägstrich schützt den zweiten im String.}}
{H{Richtig!}}

**4. Ein Ausdruck lässt alle gültigen und auch einige ungültige Eingaben zu. Was ist ein sinnvoller nächster Schritt?**

{r4{!ein Gegenbeispiel suchen und den Ausdruck enger fassen}}

{r4{noch mehr gültige Eingaben testen}}

{r4{den Ausdruck löschen}}

{h{Welche Seite ist das Problem: zu viel oder zu wenig?}}
{H{Richtig!}}

**5. Welche Sprache hat keinen regulären Ausdruck?**

{r5{alle Wörter mit gerader Länge}}

{r5{!alle Palindrome über a und b}}

{r5{alle Wörter ohne aa}}

{h{Für welche gibt es keinen endlichen Automaten?}}
{H{Richtig!}}

::::
