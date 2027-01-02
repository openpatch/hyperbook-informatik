---
name: Der Roboter als Automat
index: 4
lang: de
permaid: roboter-automat
scripts:
  - /wc/zustands-automat.js
---

# Der Roboter als Automat

Ein Putzroboter fährt, weicht aus, warnt. In jeder dieser Lagen soll er sich **anders** verhalten, auch wenn die Sensoren dasselbe messen. Dafür braucht er ein Gedächtnis: seinen Zustand.

## Für dieses Kapitel musst du …

- Variablen und Verzweigungen benutzen können ([Kapitel 3](../03-variablen-bloecke-testen))

## Hier lernst du …

- das Verhalten eines Roboters als Zustandsübergangsdiagramm zu entwerfen
- den Entwurf in ein Programm zu übersetzen

::::alert{info}
Noch nie von Zuständen gehört? Die Grundlagen stehen im Lernpfad [Automaten](/mittelstufe/automaten/01-zustaende).
::::

## Erst der Plan

::::snippet{#definition}
Ein :t[Automat]{#automat} ist immer in genau einem **Zustand**. Eine Eingabe, hier ein Sensorereignis, führt in den nächsten Zustand.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Den Plan lesen**

a) Welche zwei Zustände hat der Putzroboter? Welche Eingaben kennt er?

b) Was macht der Roboter laut Plan, wenn er gegen eine Kiste fährt?
::::

<zustands-automat id="roboter-automat-plan" fest titel="Plan des Putzroboters" eingaben="Kante; Kiste; Drehung fertig" zustaende=">FAHREN@150,130; AUSWEICHEN@450,130" uebergaenge="FAHREN | Kante | AUSWEICHEN | zurück und drehen ;; FAHREN | Kiste | FAHREN ;; FAHREN | Drehung fertig | FAHREN ;; AUSWEICHEN | Kante | AUSWEICHEN ;; AUSWEICHEN | Kiste | AUSWEICHEN ;; AUSWEICHEN | Drehung fertig | FAHREN | losfahren"></zustands-automat>

::::protect{password="robo-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) FAHREN und AUSWEICHEN. Eingaben: Kante, Kiste, Drehung fertig.

b) Nichts. Er bleibt im Zustand FAHREN und drückt weiter gegen die Kiste.

::::

## Dann das Programm

Der Zustand steht in einer Variablen: 1 bedeutet FAHREN, 2 bedeutet AUSWEICHEN.

::::snippet{#aufgabe}
**Basisaufgabe: Den Fehler sehen**

Welt: **Tisch mit Kiste**. Starte das Programm und beobachte, was an der Kante und was an der Kiste geschieht. Zeige im Programm, wo jeder Pfeil des Plans steckt.
::::

::codebude{type="ev3" project="putzroboter" id=@putzen height="680px" dock="Der Putzroboter"}

::::snippet{#aufgabe}
**Standardaufgabe: Ein dritter Zustand**

Vor der Kiste soll der Roboter in den Zustand **WARNEN** wechseln: anhalten, rotes Tastenlicht, Ton. Danach weicht er aus.

a) Ergänze den Plan.

b) Übertrage ihn in das Programm. WARNEN bekommt die Nummer 3.
::::

<zustands-automat id="roboter-automat-plan-drei" analyse titel="Dein Plan mit drei Zuständen" eingaben="Kante; Kiste; Signal fertig; Drehung fertig" aktionen="zurück und drehen; Ton und rotes Licht; losfahren" zustaende=">FAHREN@120,110; AUSWEICHEN@480,110" uebergaenge="FAHREN | Kante | AUSWEICHEN | zurück und drehen ;; AUSWEICHEN | Drehung fertig | FAHREN | losfahren" tests="Kiste => ! Ton und rotes Licht ;; Kiste, Signal fertig => ! Ton und rotes Licht, zurück und drehen ;; Kiste, Signal fertig, Drehung fertig => FAHREN ;; Kante, Drehung fertig => FAHREN"></zustands-automat>

::::collapsible{title="Tipp zum Programm 1"}

Im Zustand 1 kommt eine zweite Abfrage dazu: „falls Abstand < 12 cm, dann setze Zustand auf 3“.

::::

::::collapsible{title="Tipp zum Programm 2"}

Der Roboter bleibt manchmal trotzdem hängen? Der Ultraschallsensor hat einen toten Winkel. Verbinde ihn mit „oder“ mit dem Berührungssensor.

::::

::::protect{password="robo-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Plan:

| Zustand | Kante | Kiste | Signal fertig | Drehung fertig |
| --- | --- | --- | --- | --- |
| → FAHREN | AUSWEICHEN / zurück und drehen | WARNEN / Ton und rotes Licht | FAHREN | FAHREN |
| AUSWEICHEN | AUSWEICHEN | AUSWEICHEN | AUSWEICHEN | FAHREN / losfahren |
| WARNEN | WARNEN | WARNEN | AUSWEICHEN / zurück und drehen | WARNEN |

Programm (neu sind die markierten Teile):

```text
falls Zustand = 1, dann
    zeige Text FAHREN in Zeile 1
    setze Tastenlicht auf grün                                    ← neu
    fahre los, Lenkung 0
    falls Licht < 10 %, dann
        setze Zustand auf 2
    falls Abstand < 12 cm oder Berührungssensor gedrückt, dann     ← neu
        setze Zustand auf 3
falls Zustand = 2, dann
    … wie bisher …
falls Zustand = 3, dann                                            ← neu
    zeige Text WARNEN in Zeile 1
    halte an
    setze Tastenlicht auf rot
    Ton mit 440 Hertz für 0.5 Sekunden
    setze Zustand auf 2
```

::::

::::snippet{#challenge}
**Knobelaufgabe: Feierabend**

Der Putzroboter soll nach drei Warnungen aufgeben: Zustand **HILFE**, anhalten, blinken, bis jemand den Berührungssensor drückt.

a) Warum ist es unpraktisch, die Warnungen allein mit Zuständen zu zählen? Was benutzt du zusätzlich?

b) Baue es und schreibe zwei Testfälle auf.
::::

::::protect{password="robo-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Man bräuchte für jede Anzahl einen eigenen Zustand: WARNEN 1, WARNEN 2, WARNEN 3. Bequemer ist eine zweite Variable *Warnungen*, die im Zustand WARNEN um 1 steigt.

b) Ab *Warnungen* = 3 geht es von WARNEN nach HILFE statt nach AUSWEICHEN. Beim Verlassen von HILFE wird *Warnungen* wieder auf 0 gesetzt. Tests: Nach zwei Kisten fährt er weiter. Nach der dritten bleibt er stehen, bis der Sensor gedrückt wird, und danach zählt er wieder von vorn.

::::

---

## Selbsttest

::::multievent

**1. Wo merkt sich der Putzroboter seinen Zustand?**

{r1{im Ultraschallsensor}}

{r1{in der Lenkung}}

{r1{!in einer Variablen}}

{H{Richtig.}}

**2. Warum zeichnet man zuerst den Plan?**

{r2{Ohne Zeichnung startet das Programm nicht.}}

{r2{!Man findet Lücken, bevor man programmiert.}}

{H{Richtig.}}

**3. Der Roboter ist in WARNEN. Welche Eingabe bringt ihn nach AUSWEICHEN?**

{r3{!Signal fertig}}

{r3{Kiste}}

{r3{Kante}}

{H{Richtig.}}

**4. Wie viele Übergänge hat ein vollständiger Plan mit 3 Zuständen und 4 Eingaben? {z{12}}**

{H{Richtig.}}

::::
