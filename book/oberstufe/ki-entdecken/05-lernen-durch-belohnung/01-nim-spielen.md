---
title: NIM spielen
index: 1
permaid: ki-nim-spielen
scripts:
  - /wc/ki-nim.js
---

# NIM spielen

Zehn Streichhölzer, zwei Personen, drei Regeln. Nach ein paar Partien hast du den Verdacht: Hier gewinnt jemand nicht aus Glück. Welchen Trick gibt es?

## Die Regeln

::::snippet{#merken}

1. Zu Beginn liegen **10 Hölzer** auf dem Tisch.
2. Abwechselnd nimmt man **1, 2 oder 3** Hölzer.
3. Wer das **letzte Holz** nimmt, gewinnt.

::::

::::snippet{#aufgabe}

**Basisaufgabe: Erst zu zweit**

a) Spielt mindestens sechs Partien mit Stiften oder Hölzern. Wechselt ab, wer beginnt.

b) Notiert bei jeder Partie die Zahl der Hölzer nach jedem Zug, zum Beispiel 10 → 8 → 7 → 4 → 3 → 0.

c) Bei welcher Zahl von Hölzern ist man froh, dran zu sein? Bei welcher nicht?

::textinput{id="ki-nim-spielen-partien" placeholder="Partie 1: 10 → … Gewonnen hat, wer …" height="140px"}

::::

:::::collapsible{title="Tipp 1: Vom Ende her denken"}

Es liegen noch 1, 2 oder 3 Hölzer und du bist dran. Was tust du?

:::::

:::::collapsible{title="Tipp 2: Und bei 4 Hölzern?"}

Du bist dran und es liegen noch 4 Hölzer. Probiere alle drei Züge aus. Was tut dein Gegenüber jeweils?

:::::

::::protect{password="ki-5-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

c) Bei **1, 2 oder 3** Hölzern gewinnt, wer dran ist: Man nimmt alle.

Bei **4** verliert, wer dran ist, falls das Gegenüber aufpasst: Nach jedem Zug liegen noch 3, 2 oder 1 auf dem Tisch.

Bei **5, 6 oder 7** kann man das Gegenüber auf 4 bringen und gewinnt. Bei **8** geht das nicht, dort verliert man wieder.

::::

## Der erste Gegner

Diese Maschine kennt die Regeln, aber keine Strategie. Sie zieht zufällig: Für jeden Spielstand gibt es einen Becher mit Perlen, für jeden Zug eine Farbe mit einer Nummer. Liegen noch 7 Hölzer, greift sie blind in Becher 7. Die Nummer der gezogenen Perle ist ihr Zug.

::::snippet{#aufgabe}

**Standardaufgabe: Die Strategie finden**

a) Spiele drei Partien gegen die Maschine und versuche, immer zu gewinnen.

b) Fülle die Tabelle aus. Trage ein, wie viele Hölzer man nehmen sollte. Gibt es keinen sicheren Zug, trage einen Strich ein.

| Hölzer auf dem Tisch | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| nimm … | | | | | | | | | | |

c) Formuliere die Strategie in einem Satz.

d) Möchtest du bei 10 Hölzern beginnen? Begründe.

::::

<ki-nim id="ki-nim-spielen-anfaenger" titel="NIM gegen die Anfänger-Maschine" ohne-training></ki-nim>

:::::collapsible{title="Tipp zu b)"}

Welche Zahl willst du dem anderen hinterlassen? Rechne von 4 aus weiter.

:::::

::::protect{password="ki-5-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b)

| Hölzer | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| nimm … | 1 | 2 | 3 | – | 1 | 2 | 3 | – | 1 | 2 |

c) Nimm so viele Hölzer, dass dein Gegenüber **8, 4 oder 0** Hölzer vorfindet, also ein Vielfaches von 4.

d) Ja. Mit 2 Hölzern im ersten Zug bleiben 8 übrig. Danach ergänzt du jeden Zug des Gegenübers auf 4: Nimmt es 1, nimmst du 3, nimmt es 2, nimmst du 2, nimmt es 3, nimmst du 1.

::::

## Ein Programm mit fester Strategie

Mit der Tabelle könnte man sofort ein unschlagbares Programm schreiben, ganz ohne Lernen. Das wäre ein **regelbasiertes System**. Aber was, wenn niemand die Strategie kennt, weil das Spiel viel komplizierter ist? Dann muss die Maschine sie selbst finden.

::::snippet{#challenge}

**Knobelaufgabe: Andere Regeln**

Wähle eine Änderung und finde die Strategie dazu:

- Man darf nur 1 oder 2 Hölzer nehmen.
- Wer das letzte Holz nimmt, **verliert**.
- Man darf 1, 2, 3 oder 4 Hölzer nehmen und beginnt mit 21.

Vermute, wie die Strategie allgemein lautet, wenn man bis zu m Hölzer nehmen darf.

::::

::::protect{password="ki-5-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

- **Nur 1 oder 2:** Hinterlasse ein Vielfaches von 3.
- **Letztes Holz verliert** (1 bis 3 nehmen): Hinterlasse 1, 5 oder 9 Hölzer, also ein Holz mehr als ein Vielfaches von 4.
- **Bis zu 4, Start mit 21:** Hinterlasse ein Vielfaches von 5. Wer beginnt, nimmt 1 und hinterlässt 20.

Allgemein (letztes Holz gewinnt): Darf man bis zu m Hölzer nehmen, hinterlässt man ein Vielfaches von m + 1. Dann kann man jeden Zug auf m + 1 ergänzen.

::::

<!-- KLP EF: Vorbereitung auf: beschreiben die grundlegenden Funktionsweisen der Arten
     des maschinellen Lernens (A), hier: bestärkendes Lernen -->

---

## Selbsttest

::::multievent

**1. Es liegen 7 Hölzer. Wie viele nimmst du, um sicher zu gewinnen? {z{3}}**

{h{Welche Zahl soll übrig bleiben?}}

{H{Richtig. Es bleiben 4.}}

**2. Es liegen 9 Hölzer. Wie viele nimmst du? {z{1}}**

{h{Hinterlasse ein Vielfaches von 4.}}

{H{Richtig. Es bleiben 8.}}

**3. Du bist dran und es liegen 8 Hölzer. Was gilt?**

{r3{!Gegen einen perfekten Gegner verlierst du.}}

{r3{Du gewinnst mit dem Zug 2.}}

{r3{Du gewinnst mit jedem Zug.}}

{h{Kannst du ein Vielfaches von 4 hinterlassen?}}

{H{Richtig.}}

**4. Woher weiß die Anfänger-Maschine, welchen Zug sie macht?**

{r4{!Sie zieht zufällig eine Perle.}}

{r4{Sie fragt eine Datenbank ab.}}

{r4{Sie berechnet die beste Zahl.}}

{h{Was liegt in den Bechern?}}

{H{Richtig.}}

**5. Ein Programm bekommt die fertige Strategietabelle. Was für ein System ist das?**

{r5{ein datenbasiertes System}}

{r5{!ein regelbasiertes System}}

{r5{eine generative KI}}

{h{Wer hat die Regeln festgelegt?}}

{H{Richtig.}}

::::
