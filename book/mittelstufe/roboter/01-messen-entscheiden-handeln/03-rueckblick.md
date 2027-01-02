---
title: Rückblick
index: 3
lang: de
permaid: roboter-1-rueckblick
---

# Rückblick

Messen, entscheiden, handeln: Sitzt der Kreislauf?

## Das kann ich jetzt

- [ ] Ich kann **Sensoren und Aktoren** an einem Gerät benennen. ([Sensoren und Aktoren](./01-sensoren-und-aktoren))
- [ ] Ich kann eine Entscheidung als **Wenn-dann-Satz** formulieren. ([Sensoren und Aktoren](./01-sensoren-und-aktoren))
- [ ] Ich kann ein Programm **starten und verändern** und **vorhersagen**, was es tut. ([Dein erstes Roboterprogramm](./02-erstes-programm))
- [ ] Ich kann **Messwerte** ablesen und vergleichen. ([Dein erstes Roboterprogramm](./02-erstes-programm))

::::snippet{#aufgabe}
**Aufgabe 1 (Basis)**

Eine Gewächshausanlage misst Feuchtigkeit und Temperatur. Sie hat eine Pumpe und ein Fenster mit Motor. Zeichne den Kreislauf und schreibe zwei Wenn-dann-Sätze.
::::

::::protect{password="robo-1-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Sensoren: Feuchte, Temperatur. Aktoren: Pumpe, Fenstermotor. „Wenn die Erde zu trocken ist, dann schalte die Pumpe ein.“ „Wenn es wärmer als 28 Grad ist, dann öffne das Fenster.“

::::

::::snippet{#aufgabe}
**Aufgabe 2 (Standard)**

Der Roboter soll ein Rechteck fahren, 40 cm lang und 20 cm breit. Schreibe das Programm zuerst auf Papier und probiere es dann in der Simulation aus.
::::

::::protect{password="robo-1-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```text
wiederhole 2 mal
    fahre vorwärts für 40 cm, Lenkung 0
    fahre mit Lenkung 100 für 193 Grad mit 20 % Tempo
    fahre vorwärts für 20 cm, Lenkung 0
    fahre mit Lenkung 100 für 193 Grad mit 20 % Tempo
```

::::

---

## Selbsttest

::::multievent

**1. In welcher Reihenfolge läuft der Kreislauf?**

{r1{entscheiden, messen, handeln}}

{r1{!messen, entscheiden, handeln}}

{r1{handeln, entscheiden, messen}}

{H{Richtig.}}

**2. Was ist eine Kamera?**

{r2{!ein Sensor}}

{r2{ein Aktor}}

{H{Richtig.}}

**3. Was solltest du tun, bevor du ein Programm startest?**

{r3{!vorhersagen, was passiert}}

{r3{alle Zahlen verdoppeln}}

{H{Richtig.}}

::::
