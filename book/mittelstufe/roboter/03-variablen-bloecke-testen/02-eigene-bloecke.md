---
title: Eigene Blöcke
index: 2
lang: de
permaid: roboter-bloecke
---

# Eigene Blöcke

„Fahr bis zur Wand, dreh dich rechts, fahr bis zur Wand …“ So würdest du einem Menschen den Weg durch ein Labyrinth beschreiben. Warum nicht auch dem Roboter?

::::snippet{#definition}
:t[Modularisierung]{#modularisierung} bedeutet, ein Programm in kleine Teile zu zerlegen, die jeweils **eine** Aufgabe erledigen und einen Namen haben. In Codebude erstellst du dafür **eigene Blöcke**.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Ein Programm mit Namen lesen**

Welt: **Labyrinth**. Das Programm benutzt zwei eigene Blöcke: „bis zur Wand“ und „rechts drehen“.

a) Lies zuerst nur die zwei Zeilen unter „wenn das Programm startet“. Verstehst du, was passiert, ohne die Definitionen zu lesen?

b) Wie funktioniert „rechts drehen“? Welcher Sensor hilft?

c) Starte das Programm. Wie weit kommt der Roboter?
::::

::codebude{type="ev3" project="labyrinth" id=@labyrinth height="680px" dock="Durch das Labyrinth"}

::::protect{password="robo-3-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Der Kreiselsensor wird auf 0 gesetzt. Dann dreht sich der Roboter, bis der Winkel größer als 87 Grad ist. Der Rest bis 90 Grad kommt durch den Schwung.

c) Er fährt bis zur ersten Wand und dreht sich nach rechts. Dann ist das Programm zu Ende.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Bis zum grünen Feld**

a) Erstelle einen eigenen Block „links drehen“.

b) Führe den Roboter bis zum grünen Feld. Dort soll er anhalten.
::::

::::collapsible{title="Tipp zu a)"}

Kopiere „rechts drehen“. Die Lenkung wird −100, und der Winkel zählt in die andere Richtung: kleiner als −87.

::::

::::collapsible{title="Tipp zu b): Wegbeschreibung"}

Zeichne den Weg erst auf Papier: Wand, rechts, Wand, rechts, …

::::

::::protect{password="robo-3-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```text
wenn das Programm startet
bis zur Wand
rechts drehen
bis zur Wand
rechts drehen
bis zur Wand
links drehen
bis zur Wand
links drehen
setze Fahrtempo auf 30 %
fahre los, Lenkung 0
warte, bis Farbe grün
halte an

definiere links drehen
setze Winkel auf 0
setze Fahrtempo auf 15 %
fahre los, Lenkung -100
warte, bis Winkel < -87
halte an
warte 0.2 Sekunden
```

::::

::::snippet{#challenge}
**Knobelaufgabe: Ein anderes Labyrinth**

Baut mit Kartons ein echtes Labyrinth. Erst eine andere Gruppe stellt das Ziel auf.

a) Welche deiner Blöcke kannst du **unverändert** übernehmen, welche Zahlen musst du anpassen?

b) Die Regel „immer an der rechten Wand entlang“ findet in vielen Labyrinthen den Ausgang, ohne den Weg zu kennen. Beschreibe sie als Ablaufplan. Welchen zusätzlichen Sensor könntest du gebrauchen?
::::

::::protect{password="robo-3-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die Blöcke bleiben gleich. Anpassen musst du wahrscheinlich den Wandabstand, den Winkel, bei dem die Drehung endet, und das Tempo.

b) Wiederhole: Ist rechts frei, drehe rechts und fahre ein Stück. Sonst: Ist vorn frei, fahre ein Stück. Sonst drehe links. Hilfreich ist ein Ultraschallsensor, der nach rechts schaut.

::::

---

## Selbsttest

::::multievent

**1. Was ist der wichtigste Vorteil eigener Blöcke?**

{r1{Man braucht keine Sensoren mehr.}}

{r1{!Das Programm ist leichter zu lesen und zu ändern.}}

{r1{Der Roboter fährt schneller.}}

{H{Richtig.}}

**2. „rechts drehen“ dreht zu weit. An wie vielen Stellen musst du ändern, wenn der Block viermal benutzt wird? {z{1}}**

{H{Richtig, nur in der Definition.}}

**3. Welcher Name ist für einen eigenen Block am besten?**

{r3{mach das}}

{r3{Block 3}}

{r3{!bis zur Wand}}

{H{Richtig.}}

::::
