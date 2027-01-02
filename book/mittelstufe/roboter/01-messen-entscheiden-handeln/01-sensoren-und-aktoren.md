---
title: Sensoren und Aktoren
index: 1
lang: de
permaid: roboter-sensoren
scripts:
  - /wc/sortier-karten.js
---

# Sensoren und Aktoren

Du gehst nachts zur Haustür, und das Licht geht an. Was muss die Lampe dafür alles können?

::::snippet{#definition}
- Ein :t[Sensor]{#sensor} **misst** etwas in der Umgebung und macht daraus einen Wert, zum Beispiel Helligkeit, Abstand oder Druck.
- Ein :t[Aktor]{#aktor} **bewirkt** etwas in der Umgebung, zum Beispiel ein Motor, eine Lampe oder ein Lautsprecher.
- Dazwischen **entscheidet** ein Programm: Welcher Messwert führt zu welcher Handlung?
::::

```mermaid
flowchart LR
    U[Umgebung] --> S[Sensor misst]
    S --> P[Programm entscheidet]
    P --> A[Aktor handelt]
    A --> U
```

Der Kreislauf beginnt immer wieder von vorn, bei manchen Geräten viele Male in der Sekunde.

::::snippet{#aufgabe}
**Basisaufgabe: Was misst, was handelt?**

Ordne die Bauteile zu. Achtung: Bei manchen lohnt sich ein zweiter Gedanke.
::::

<sortier-karten id="roboter-sensoren-bauteile" titel="Sensor oder Aktor?" kategorien="Sensor|Aktor" karten="Mikrofon => Sensor => Es macht aus Schall Messwerte. ;; Lautsprecher => Aktor => Er macht aus Werten Schall. ;; Motor eines Rollladens => Aktor ;; Rauchmelder-Messkammer => Sensor ;; Sirene des Rauchmelders => Aktor => Im Rauchmelder steckt beides. ;; Lichtschranke am Aufzug => Sensor ;; Heizungsventil => Aktor ;; Kamera => Sensor => Sie misst Helligkeit und Farbe an sehr vielen Punkten. ;; Vibration im Handy => Aktor ;; Feuchtefühler im Blumentopf => Sensor"></sortier-karten>

::::snippet{#aufgabe}
**Standardaufgabe: Geräte zerlegen**

Wähle zwei Geräte: automatische Schiebetür, Waschmaschine, Fitnessuhr, Parkhilfe im Auto.

a) Nenne zu jedem Gerät mindestens zwei Sensoren und einen Aktor.

b) Schreibe zu jedem Gerät eine Entscheidung in der Form „**Wenn** …, **dann** …“.

c) Was passiert, wenn der Sensor falsch misst? Beschreibe für ein Gerät die Folge.
::::

::textinput{id="roboter-sensoren-geraete" placeholder="Gerät 1: … Gerät 2: …" height="180px"}

::::protect{password="robo-1-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Schiebetür: Bewegungsmelder und Lichtschranke, Motor. „Wenn jemand in der Lichtschranke steht, dann schließe nicht.“ Misst die Lichtschranke falsch, wird jemand eingeklemmt.

Waschmaschine: Wasserstand, Temperatur, Türschalter; Motor, Pumpe, Heizung. „Wenn das Wasser 40 Grad erreicht, dann schalte die Heizung aus.“ Ein falscher Wert ruiniert die Wäsche.

Fitnessuhr: Beschleunigung, Puls; Bildschirm, Vibration. „Wenn 60 Minuten keine Schritte gezählt wurden, dann vibriere.“

Parkhilfe: Ultraschall vorn und hinten, Radgeschwindigkeit; Lautsprecher. „Wenn der Abstand kleiner als 30 cm ist, dann piepe dauernd.“

::::

::::snippet{#challenge}
**Knobelaufgabe: Der blinde Fleck**

Ein Ultraschallsensor misst, wie lange ein Ton bis zu einem Hindernis und zurück braucht. Schall legt in der Luft etwa 34 cm in einer Millisekunde zurück.

a) Der Ton ist nach 2 Millisekunden zurück. Wie weit ist das Hindernis entfernt?

b) Warum übersieht der Sensor manchmal eine schräg stehende glatte Wand?

c) Welchen zweiten Sensor würdest du einbauen, um das auszugleichen?
::::

::::protect{password="robo-1-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In 2 ms legt der Ton 68 cm zurück, hin **und** zurück. Das Hindernis ist also 34 cm entfernt.

b) Der Ton wird wie ein Ball zur Seite abgelenkt und kommt nicht zum Sensor zurück.

c) Zum Beispiel einen Berührungssensor als Stoßstange. Er reagiert spät, aber sicher.

::::

---

## Selbsttest

::::multievent

**1. Welches Bauteil ist ein Aktor?**

{r1{!Motor}}

{r1{Lichtschranke}}

{r1{Temperaturfühler}}

{H{Richtig.}}

**2. Was steht zwischen Sensor und Aktor?**

{r2{ein zweiter Sensor}}

{r2{!ein Programm, das entscheidet}}

{r2{die Umgebung}}

{H{Richtig.}}

**3. Welche Geräte enthalten Sensoren und Aktoren? (mehrere Antworten)**

{c3{!Rauchmelder}}

{c3{!automatische Schiebetür}}

{c3{Holzstuhl}}

{H{Richtig.}}

**4. Ein Ton legt 34 cm pro Millisekunde zurück und kommt nach 4 ms zurück. Wie viele Zentimeter ist das Hindernis entfernt? {z{68}}**

{h{Der Ton läuft hin und zurück.}}

{H{Richtig.}}

::::
