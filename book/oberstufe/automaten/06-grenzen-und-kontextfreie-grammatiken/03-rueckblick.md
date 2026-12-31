---
title: Rückblick
index: 3
lang: de
permaid: automaten-grenzen-rueckblick
keywords:
  - automaten
  - qphase
scripts:
  - /wc/grammatik-ableitung.js
---

# Rückblick

„Mir ist kein Automat eingefallen“ ist keine Begründung. „Es kann keinen geben, denn …“ schon. Hier übst du den Unterschied.

## Das kann ich jetzt

- [ ] Ich kann erklären, warum endliche Automaten nicht unbegrenzt zählen können. ([6.1](./01-grenzen-endlicher-automaten))
- [ ] Ich kann begründen, dass eine Sprache nicht regulär ist. ([6.1](./01-grenzen-endlicher-automaten))
- [ ] Ich kann beurteilen, ob ein endlicher Automat für einen Zweck genügt. ([6.1](./01-grenzen-endlicher-automaten))
- [ ] Ich kann eine kontextfreie Grammatik lesen und ihre Sprache ermitteln. ([6.2](./02-kontextfreie-grammatiken))
- [ ] Ich kann reguläre und kontextfreie Grammatiken voneinander abgrenzen. ([6.2](./02-kontextfreie-grammatiken))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Regulär, kontextfrei oder beides?**

Ordne jede Sprache ein und gib ein Wort an, das dazugehört.

1. Wörter über {a, b}, die mit `a` beginnen
2. { aⁿbⁿ | n ≥ 0 }
3. { aⁿbᵐ | n, m ≥ 0 }
4. richtig geklammerte Ausdrücke mit höchstens drei Klammerpaaren
5. richtig geklammerte Ausdrücke beliebiger Länge
:::

:::protect{password="auto-6-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. regulär und damit auch kontextfrei, zum Beispiel `ab`
2. kontextfrei, aber nicht regulär, zum Beispiel `aabb`
3. regulär und kontextfrei, zum Beispiel `aab`: Die Anzahlen sind **unabhängig** voneinander.
4. regulär und kontextfrei, zum Beispiel `(())`: Es sind nur endlich viele Wörter.
5. kontextfrei, aber nicht regulär, zum Beispiel `()(())`
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Verschachtelte Listen**

Die Grammatik S → [L], L → xL | SL | ε beschreibt einfache Listen. `x` ist ein Eintrag.

a) Leite `[x[x]]` ab.

b) Beschreibe die Sprache in Worten.

c) Begründe, warum die Grammatik nicht rechtsregulär ist und warum es auch keine reguläre Grammatik für diese Sprache geben kann.
:::

<grammatik-ableitung id="automaten-grenzen-rueckblick-listen" form-zeigen titel="Listen in Listen" regeln="S → [L]; L → xL | SL | ε" ziel="[x[x]]"></grammatik-ableitung>

::::collapsible{title="Tipp zu c)"}

Welche Wörter spielen die Rolle von a, aa, aaa, …?
::::

:::protect{password="auto-6-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) S ⇒ [L] ⇒ [xL] ⇒ [xSL] ⇒ [x[L]L] ⇒ [x[xL]L] ⇒ [x[x]L] ⇒ [x[x]]

b) Eine Liste steht in eckigen Klammern und enthält beliebig viele Einträge `x` und weitere Listen in beliebiger Reihenfolge und Tiefe.

c) In S → [L] steht das Nichtterminal zwischen zwei Terminalen, und in L → SL stehen zwei Nichtterminale. Angenommen, es gäbe einen DEA mit k Zuständen. Von den Wörtern aus 1, 2, …, k + 1 öffnenden Klammern enden zwei im selben Zustand, mit i und j Klammern, i ≠ j. Mit i schließenden Klammern dahinter wird nur das erste zu einer gültigen Liste. Widerspruch.
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Ein falscher Beweis**

Lena schreibt:

> „Die Sprache aller Wörter über {a, b} ist nicht regulär. Beweis: Sie enthält alle Wörter aⁿbⁿ, und die sind nicht regulär.“

a) Widerlege die Behauptung mit einem Automaten.

b) Welcher Denkfehler steckt im Beweis?

c) Finde umgekehrt eine reguläre Sprache, die in { aⁿbⁿ | n ≥ 0 } enthalten ist.
:::

:::protect{password="auto-6-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ein DEA mit einem einzigen Zustand, der Start- und Endzustand ist und Schleifen mit `a` und `b` hat, akzeptiert alle Wörter.

b) Dass eine Sprache eine nicht reguläre Teilmenge hat, sagt nichts über sie selbst. Schwierig ist nicht, die Wörter aⁿbⁿ zu akzeptieren, sondern **alle anderen abzulehnen**.

c) Zum Beispiel { ab } oder { ε, ab, aabb }. Jede endliche Teilmenge ist regulär.
:::

---

## Selbsttest

::::multievent

**1. Welche Begründung zeigt, dass eine Sprache nicht regulär ist?**

{r1{Ich habe lange gesucht und keinen Automaten gefunden.}}

{r1{!Zwei Wörter enden im selben Zustand, müssten aber bei gleicher Fortsetzung verschieden beantwortet werden.}}

{r1{Die Sprache hat unendlich viele Wörter.}}

{h{Eine Begründung muss alle denkbaren Automaten treffen.}}
{H{Richtig!}}

**2. Für welche Aufgabe genügt ein endlicher Automat?**

{r2{!prüfen, ob eine Eingabe aus genau fünf Ziffern besteht}}

{r2{prüfen, ob ein beliebig langer Text richtig geklammert ist}}

{r2{prüfen, ob ein beliebig langes Wort ein Palindrom ist}}

{h{Bei welcher Aufgabe steht die Grenze vorher fest?}}
{H{Richtig!}}

**3. Gegeben ist S → aSbb oder S → ε. Welche Wörter gehören zur Sprache?** (Mehrfachauswahl)

{c3{!ε}}

{c3{!aabbbb}}

{c3{ab}}

{c3{abab}}

{h{Zu jedem a gehören zwei b.}}
{H{Richtig!}}

**4. Welche Sprachen kann man mit kontextfreien Grammatiken beschreiben?**

{r4{!alle regulären Sprachen und noch weitere}}

{r4{nur nicht reguläre Sprachen}}

{r4{weniger als mit regulären Grammatiken}}

{h{Jede reguläre Grammatik erfüllt auch die Bedingung für kontextfreie.}}
{H{Richtig!}}

**5. Die Sprache enthält alle aⁿbᵐ, n und m beliebig. Muss ein Automat dafür zählen?**

{r5{ja}}

{r5{!nein}}

{h{Die beiden Anzahlen haben nichts miteinander zu tun.}}
{H{Richtig!}}

::::
