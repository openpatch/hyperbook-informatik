---
title: Rückblick
index: 4
lang: de
permaid: roboter-2-rueckblick
---

# Rückblick

Dein Roboter hält an, entscheidet und folgt einer Linie. Kannst du auch erklären, warum?

## Das kann ich jetzt

- [ ] Ich kann einen **Schwellenwert** messen und begründen. ([Warten, bis etwas passiert](./01-schwellenwerte))
- [ ] Ich kann mit **Schleifen und Verzweigungen** auf Messwerte reagieren. ([Immer wieder entscheiden](./02-schleifen-und-verzweigungen))
- [ ] Ich kann einen Algorithmus als **Ablaufplan** darstellen. ([Immer wieder entscheiden](./02-schleifen-und-verzweigungen))
- [ ] Ich kann zwei Algorithmen **vergleichen und beurteilen**. ([Der Linie nach](./03-linie-folgen))

::::snippet{#aufgabe}
**Aufgabe 1 (Basis): Programm lesen**

Was macht der Roboter? Zeichne den Ablaufplan.

```text
wiederhole fortlaufend
    falls Abstand < 20 cm, dann
        fahre rückwärts für 10 cm
    sonst
        halte an
```
::::

::::protect{password="robo-2-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Er steht still, bis ihm etwas näher als 20 cm kommt. Dann weicht er 10 cm zurück und misst wieder. Der Ablaufplan hat eine Raute „Abstand < 20 cm?“. Von beiden Kästen führt ein Pfeil zurück zur Raute.

::::

::::snippet{#aufgabe}
**Aufgabe 2 (Standard): Fehlersuche**

Der Roboter soll an der Tischkante umdrehen. Er tut es einmal und fällt beim zweiten Mal herunter.

```text
fahre los, Lenkung 0
warte, bis Licht < 10 %
fahre rückwärts für 12 cm
fahre mit Lenkung 100 für 386 Grad
fahre los, Lenkung 0
warte 20 Sekunden
```

Finde die Ursache und verbessere das Programm.
::::

::::protect{password="robo-2-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Nach der ersten Drehung prüft er die Kante nicht mehr, er wartet nur noch auf die Zeit. Die ersten vier Schritte gehören in „wiederhole fortlaufend“.

::::

::::snippet{#aufgabe}
**Aufgabe 3 (Knobeln): Welcher Sensor?**

Ein Mähroboter soll nicht auf die Straße fahren. Vergleiche drei Lösungen: Farbsensor (Gras ist grün), Ultraschallsensor (Hecke am Rand), Kabel im Boden mit eigenem Sensor. Nenne zu jeder eine Situation, in der sie versagt.
::::

::::protect{password="robo-2-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Farbsensor: Laub, Schnee oder ein trockener, gelber Rasen. Ultraschallsensor: eine Lücke in der Hecke. Kabel: Es ist durchtrennt oder hat keinen Strom. Ein sicheres Gerät hält deshalb an, sobald das Signal fehlt.

::::

---

## Selbsttest

::::multievent

**1. Weiß misst 90 %, schwarz 10 %. Welcher Schwellenwert ist sinnvoll? {z{50}}**

{H{Richtig.}}

**2. Welche Bausteine braucht ein Programm, das dauernd auf Messwerte reagiert? (mehrere Antworten)**

{c2{!Schleife}}

{c2{Zufallszahl}}

{c2{!Verzweigung}}

{H{Richtig.}}

**3. Der Fehler ist negativ. Was heißt das beim Linienfolger?**

{r3{!Der Sensor steht zu weit auf dem Dunklen.}}

{r3{Der Roboter steht im Hellen.}}

{r3{Der Sensor ist kaputt.}}

{H{Richtig.}}

::::
