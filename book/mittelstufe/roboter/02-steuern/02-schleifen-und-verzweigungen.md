---
title: Immer wieder entscheiden
index: 2
lang: de
permaid: roboter-entscheiden
---

# Immer wieder entscheiden

„Warte, bis …“ reagiert genau **einmal**. Ein Saugroboter muss aber dauernd aufpassen. Er braucht eine Schleife, in der er immer wieder entscheidet.

```mermaid
flowchart TD
    A([Start]) --> B[losfahren]
    B --> C{Farbe rot?}
    C -- ja --> D[anhalten und Signal geben]
    D --> E([Ende])
    C -- nein --> C
```

::::snippet{#aufgabe}
**Basisaufgabe: Ablaufplan und Programm vergleichen**

Welt: **Farbfelder**. Der Roboter fährt über farbige Felder und soll bei Rot anhalten.

a) Zeige im Programm, welcher Block zu welchem Kasten gehört. Wo steckt im Ablaufplan die Schleife?

b) Über welche Farben fährt er vorher? Starte und prüfe.
::::

::codebude{type="ev3" project="farben-melden" id=@farben height="640px" dock="Farben melden"}

::::protect{password="robo-2-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die Raute ist der Block „falls … dann“. Der Pfeil „nein“ zurück zur Raute ist die Schleife „wiederhole fortlaufend“.

b) Blau, Grün und Gelb.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Farben anzeigen**

Erweitere das Programm: Über **Gelb** soll das Tastenlicht orange leuchten, sonst grün. Bei Rot hält der Roboter weiterhin an und gibt ein Signal.

a) Ergänze zuerst den Ablaufplan auf Papier.

b) Programmiere. Teste danach **jede** Farbe.
::::

::::collapsible{title="Tipp"}

Du brauchst eine zweite Verzweigung **innerhalb** der Schleife, diesmal mit „sonst“.

::::

::::protect{password="robo-2-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```text
setze Fahrtempo auf 15 %
fahre los, Lenkung 0
wiederhole fortlaufend
    falls Farbe rot, dann
        halte an
        setze Tastenlicht auf rot
        Ton mit 220 Hertz für 0.5 Sekunden
        stoppe und Programm beenden
    falls Farbe gelb, dann
        setze Tastenlicht auf orange
    sonst
        setze Tastenlicht auf grün
```

::::

::::snippet{#challenge}
**Knobelaufgabe: Patrouille auf dem Tisch**

Welt: **Tisch mit Kiste**. Der Roboter soll eine Minute lang auf dem Tisch umherfahren, ohne herunterzufallen und ohne an der Kiste hängen zu bleiben.

a) Baue ein Programm mit einer Schleife. Bei Gefahr fährt er ein Stück zurück und dreht sich.

b) Beobachte ihn lange. Irgendwann bleibt er vielleicht doch an der Kiste hängen, obwohl der Ultraschallsensor nichts meldet. Finde die Ursache und behebe sie mit einem **zweiten** Sensor.
::::

::codebude{type="ev3" project="vor-der-kiste" id=@patrouille height="640px" dock="Patrouille auf dem Tisch"}

::::collapsible{title="Tipp zu b)"}

Der Ultraschallsensor schaut nur nach vorn. Was passiert, wenn der Roboter die Kiste mit der Ecke streift? Mit „oder“ verbindest du Bedingungen.

::::

::::protect{password="robo-2-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```text
setze Fahrtempo auf 25 %
wiederhole fortlaufend
    fahre los, Lenkung 0
    warte, bis Licht < 10 % oder Abstand < 12 cm oder Berührungssensor gedrückt
    halte an
    fahre rückwärts für 12 cm, Lenkung 0
    fahre mit Lenkung 100 für 240 Grad mit 25 % Tempo
```

Seitlich hat der Ultraschallsensor einen toten Winkel. Der Berührungssensor merkt den Stoß.

::::

::::snippet{#merken}
- **Schleife:** Der Roboter misst immer wieder.
- **Verzweigung:** Er entscheidet bei jeder Messung neu.
- **und / oder** verbinden mehrere Bedingungen.
::::

---

## Selbsttest

::::multievent

**1. Welcher Block steht für eine Raute im Ablaufplan?**

{r1{wiederhole 4 mal}}

{r1{fahre vorwärts}}

{r1{!falls … dann}}

{H{Richtig.}}

**2. Ein Roboter prüft die Kante nur einmal, gleich nach dem Start. Was passiert?**

{r2{!Er fährt später über die Kante.}}

{r2{Er hält rechtzeitig an.}}

{H{Richtig.}}

**3. Er soll bei Kante oder Kiste ausweichen. Wann ist die Bedingung mit „oder“ erfüllt?**

{r3{wenn keine zutrifft}}

{r3{!wenn mindestens eine von beiden zutrifft}}

{r3{nur wenn beide zutreffen}}

{H{Richtig.}}

**4. Wozu dient „sonst“?**

{r4{um das Programm zu beenden}}

{r4{!für den Fall, dass die Bedingung nicht erfüllt ist}}

{H{Richtig.}}

::::
