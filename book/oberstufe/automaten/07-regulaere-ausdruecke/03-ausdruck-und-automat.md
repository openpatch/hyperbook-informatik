---
title: Ausdruck und Automat
index: 3
lang: de
permaid: automaten-regex-automat
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/automat-labor.js
  - /wc/regex-tester.js
---

# Ausdruck und Automat

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Der Tester entscheidet in einem Augenblick, ob ein Wort passt. Wie macht er das? Er übersetzt deinen Ausdruck heimlich in etwas, das du schon kennst.

<!-- KLP QPh LK, Formale Sprachen und Automaten: entwickeln reguläre Ausdrücke (M) -->

## Zwei Wege zur selben Sprache

:::snippet{#satz}
Zu jedem regulären Ausdruck gibt es einen endlichen Automaten, der genau die passenden Wörter akzeptiert, und zu jedem endlichen Automaten einen regulären Ausdruck. Reguläre Ausdrücke beschreiben also genau die **regulären Sprachen**.
:::

Die Bausteine entsprechen einander:

| Ausdruck | im Automaten |
| --- | --- |
| Verkettung RS | zwei Wege hintereinander |
| Alternative R\|S | zwei Wege nebeneinander |
| Wiederholung R\* | ein Weg, der zu seinem Anfang zurückführt |

:::snippet{#beispiel}
Zu `a(b|c)*d` gehört dieser NEA:

<automat-labor id="automaten-regex-automat-beispiel" typ="nea" fest titel="a(b|c)*d" alphabet="abcd" zustaende=">z0 z1 z2*" uebergaenge="z0 a z1; z1 bc z1; z1 d z2" nur="diagramm lauf" wort="abcd"></automat-labor>
:::

:::snippet{#merken}
Aus dem Satz folgt sofort: Für { aⁿbⁿ | n ≥ 0 } gibt es **keinen** regulären Ausdruck. Er ließe sich ja in einen endlichen Automaten übersetzen, und den gibt es nicht ([Kapitel 6](../06-grenzen-und-kontextfreie-grammatiken/01-grenzen-endlicher-automaten)).
:::

:::alert{info}
Manche Programmiersprachen kennen in ihren Ausdrücken zusätzliche Zeichen, zum Beispiel Rückbezüge auf schon gelesenen Text. Damit lassen sich auch nicht reguläre Sprachen beschreiben. Der Name „regulärer Ausdruck“ passt dann streng genommen nicht mehr.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Vom Ausdruck zum NEA**

Zeichne einen NEA zu `(ab|b)*`.
:::

<automat-labor id="automaten-regex-automat-basis" typ="nea" titel="(ab|b)*" alphabet="ab" zustaende=">z0" tests="ε:ja; ab:ja; b:ja; a:nein; ba:nein; bab:ja; abb:ja; aab:nein; abab:ja; bba:nein"></automat-labor>

::::collapsible{title="Tipp 1: Der Stern"}

Der Stern bedeutet: Nach jeder Runde bist du wieder am Anfang. Zeichne beide Möglichkeiten als Runden, die in z₀ beginnen und enden.
::::

::::collapsible{title="Tipp 2: Zustände zählen"}

Die Runde `b` braucht keinen weiteren Zustand. Die Runde `ab` braucht einen Zwischenhalt.
::::

:::protect{password="auto-7-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-regex-automat-basis-loesung" typ="nea" fest titel="(ab|b)* als NEA" alphabet="ab" zustaende=">z0* z1" uebergaenge="z0 a z1; z1 b z0; z0 b z0" nur="diagramm tabelle"></automat-labor>
:::

:::snippet{#aufgabe}
**Standardaufgabe: Vom Automaten zum Ausdruck**

Entwickle zu dem Automaten einen regulären Ausdruck. Gehe so vor: Welche Wörter führen zum **ersten** Mal in den Endzustand? Was darf danach noch kommen?
:::

<automat-labor id="automaten-regex-automat-standard-automat" fest titel="Gesucht ist der Ausdruck" alphabet="ab" zustaende=">z0 z1*" uebergaenge="z0 b z0; z0 a z1; z1 b z1; z1 a z0" nur="diagramm lauf"></automat-labor>

<regex-tester id="automaten-regex-automat-standard" titel="Dein Ausdruck" ausdruck="" tests="ε:nein; a:ja; b:nein; ba:ja; ab:ja; aa:nein; aaa:ja; babab:nein; abaab:ja; bbabb:ja; aabaaa:ja"></regex-tester>

::::collapsible{title="Tipp 1: Die Sprache"}

Der Automat zählt, ob die Anzahl der `a` ungerade ist.
::::

::::collapsible{title="Tipp 2: Die Rundreise"}

Vom Endzustand aus führt jede Runde über z₀ zurück: ein `a`, beliebig viele `b`, wieder ein `a`. In z₁ sind zusätzlich beliebig viele `b` erlaubt.
::::

:::protect{password="auto-7-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<regex-tester id="automaten-regex-automat-standard-loesung" fest titel="Ungerade viele a" ausdruck="b*a(b|ab*a)*"></regex-tester>

`b*a` führt zum ersten Mal nach z₁. Danach folgen beliebig viele Runden: entweder die Schleife `b` oder der Umweg `ab*a` über z₀.
:::

:::snippet{#challenge}
**Knobelaufgabe: Zustände entfernen**

Es gibt ein Verfahren, das zu **jedem** endlichen Automaten einen Ausdruck liefert: Entferne die Zustände nacheinander und beschrifte die übrigen Pfeile mit Ausdrücken statt mit Zeichen. Wird der Zustand q entfernt, bekommt jedes Paar aus einem Pfeil **zu** q (Beschriftung R) und einem Pfeil **von** q (S) einen neuen Pfeil mit **R T\* S**. Dabei ist T die Beschriftung der Schleife an q.

a) Entferne im Automaten der Standardaufgabe auf dem Papier zuerst z₀. Füge dafür einen neuen Startzustand vor z₀ und einen neuen Endzustand hinter z₁ ein. Die neuen Pfeile tragen ε.

b) Wende das Verfahren auf „die Anzahl der `a` ist durch 3 teilbar“ an.

c) Beurteile: Wann ist ein Ausdruck die bessere Beschreibung, wann der Automat?
:::

<regex-tester id="automaten-regex-automat-knobel" titel="b) Anzahl der a durch 3 teilbar" ausdruck="" tests="ε:ja; b:ja; a:nein; aa:nein; aaa:ja; abab:nein; ababab:ja; bbaabba:ja; aaaa:nein; aaaaaa:ja"></regex-tester>

:::protect{password="auto-7-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Nach dem Entfernen von z₀ führt vom neuen Start ein Pfeil `b*a` nach z₁, und an z₁ hängt die Schleife `b|ab*a`. Entfernt man danach z₁, bleibt `b*a(b|ab*a)*` übrig, also derselbe Ausdruck wie oben.

b)

<regex-tester id="automaten-regex-automat-knobel-loesung" fest titel="Anzahl der a durch 3 teilbar" ausdruck="(b|ab*ab*a)*"></regex-tester>

c) Ein Ausdruck ist kurz, lässt sich in ein Programm tippen und ist gut für Muster, die man von links nach rechts beschreiben kann. Ein Automat macht sichtbar, was gemerkt wird, und ist besser, wenn gezählt wird, wenn es Verbote gibt oder wenn man die Arbeitsweise erklären will.
:::

---

## Selbsttest

::::multievent

**1. Was entspricht dem Stern im Automaten?**

{r1{!ein Weg, der zurück an seinen Anfang führt}}

{r1{ein Endzustand}}

{r1{ein Fangzustand}}

{h{Nach einer Runde kann die nächste beginnen.}}
{H{Richtig!}}

**2. Welche Beschreibungen sind gleich mächtig?** (Mehrfachauswahl)

{c2{!reguläre Ausdrücke}}

{c2{!endliche Automaten}}

{c2{!rechtsreguläre Grammatiken}}

{c2{kontextfreie Grammatiken}}

{h{Eine davon kann aⁿbⁿ beschreiben.}}
{H{Richtig!}}

**3. Warum gibt es keinen regulären Ausdruck für richtig geklammerte Ausdrücke beliebiger Tiefe?**

{r3{weil Klammern Sonderzeichen sind}}

{r3{!weil es keinen endlichen Automaten dafür gibt}}

{r3{weil das Alphabet zu klein ist}}

{h{Nutze den Satz dieser Lektion.}}
{H{Richtig!}}

**4. Welcher Ausdruck gehört zu einem Automaten mit einem Zustand, der Start- und Endzustand ist und nur eine Schleife mit a hat?**

{r4{a}}

{r4{!a*}}

{r4{a+}}

{h{Akzeptiert der Automat das leere Wort?}}
{H{Richtig!}}

**5. Wie viele Zustände genügen einem NEA für abc, also für genau dieses eine Wort?**

Antwort: {z{4}}

{h{Ein Zustand vor jedem Zeichen und einer am Ende.}}
{H{Richtig!}}

::::
