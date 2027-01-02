---
title: Zählen mit Variablen
index: 1
lang: de
permaid: roboter-variablen
scripts:
  - /wc/sortier-karten.js
---

# Zählen mit Variablen

Fünf farbige Streifen liegen auf dem Boden. Der Roboter soll sie zählen. Sein Ergebnis: mehrere Tausend. Was ist da los?

::::snippet{#definition}
Eine :t[Variable]{#variable} ist ein benannter Speicherplatz für einen Wert. Du kannst sie setzen, verändern und auslesen. Werte haben verschiedene **Typen**: Zahlen (`5`), Texte (`FAHREN`) und Wahrheitswerte (wahr oder falsch).
::::

::::snippet{#aufgabe}
**Basisaufgabe: Den Fehler beobachten**

Welt: **Farbfelder**. Die Variable *Streifen* zählt die dunkleren Felder.

a) Starte und lies das Ergebnis in Zeile 1.

b) Wie oft läuft die Schleife, während der Sensor über **einem** Streifen steht? Erkläre damit die riesige Zahl.
::::

::codebude{type="ev3" project="streifen-zaehlen" id=@zaehlen height="640px" dock="Streifen zählen"}

::::protect{password="robo-3-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Die Schleife läuft sehr oft in der Sekunde. Solange der Sensor über dem Streifen ist, stimmt die Bedingung jedes Mal, und es wird jedes Mal um 1 erhöht. Gezählt werden also Messungen, nicht Streifen.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Richtig zählen**

Verändere das Programm so, dass jeder Streifen genau **einmal** zählt. Das Ergebnis muss 5 sein.
::::

::::collapsible{title="Tipp 1"}

Nach dem Zählen soll das Programm erst weitermachen, wenn der Streifen **zu Ende** ist.

::::

::::collapsible{title="Tipp 2"}

Weiß misst 84 %, Gelb 68 %. Ergänze nach dem Zählen „warte, bis reflektiertes Licht > 80 %“.

::::

::::collapsible{title="Tipp 3: Es kommt 4 heraus?"}

Dann hält der Roboter an, bevor er den letzten Streifen zählt. Stelle den Abstand für das Schleifenende etwas kleiner ein, zum Beispiel auf 5 cm.

::::

::::protect{password="robo-3-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```text
setze Streifen auf 0
setze Fahrtempo auf 20 %
fahre vorwärts für 1 cm, Lenkung 0
fahre los, Lenkung 0
wiederhole, bis Abstand < 5 cm
    falls reflektiertes Licht < 75 %, dann
        ändere Streifen um 1
        zeige Zahl (Streifen) in Zeile 1
        warte, bis reflektiertes Licht > 80 %
halte an
```

::::

::::snippet{#aufgabe}
**Basisaufgabe: Welcher Typ?**

Welchen Typ hat der Wert?
::::

<sortier-karten id="roboter-variablen-typen" titel="Zahl, Text oder Wahrheitswert?" kategorien="Zahl|Text|Wahrheitswert" karten="Abstand in Zentimetern => Zahl ;; die Anzeige „AUSWEICHEN“ => Text ;; Ist der Berührungssensor gedrückt? => Wahrheitswert => Es gibt nur ja oder nein. ;; der Drehwinkel => Zahl ;; Ist das Licht kleiner als 45? => Wahrheitswert => Ein Vergleich ergibt immer wahr oder falsch. ;; der Name des Roboters => Text"></sortier-karten>

::::snippet{#challenge}
**Knobelaufgabe: Barcode**

Der Roboter soll nicht nur zählen, sondern am Ende sagen, ob es **gerade oder ungerade** viele Streifen waren, etwa mit einem hohen oder tiefen Ton. Kommst du ohne Zählen aus, nur mit einer Variablen, die wie ein Schalter zwischen 0 und 1 wechselt?
::::

::::protect{password="robo-3-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Mit Zählvariable: Teile am Ende durch 2 und prüfe den Rest. Ohne Zählen: Eine Variable *ungerade* beginnt mit 0 und wird bei jedem Streifen umgeschaltet: setze *ungerade* auf 1 − *ungerade*. Am Ende steht dort 1 bei ungerader, 0 bei gerader Anzahl. Bei fünf Streifen: 1.

::::

---

## Selbsttest

::::multievent

**1. Was tut „ändere Streifen um 1“?**

{r1{Es entsteht eine zweite Variable.}}

{r1{!Der Wert wird um 1 größer.}}

{r1{Der Wert wird auf 1 gesetzt.}}

{H{Richtig.}}

**2. Eine Variable hat den Wert 3. Danach: ändere um 2, setze auf 4, ändere um 1. Welchen Wert hat sie? {z{5}}**

{h{„setze“ überschreibt alles davor.}}

{H{Richtig.}}

**3. Warum steht „setze Streifen auf 0“ am Anfang?**

{r3{Damit das Programm schneller läuft.}}

{r3{!Damit jeder Start bei null beginnt.}}

{H{Richtig.}}

**4. Welchen Typ hat das Ergebnis von „Abstand kleiner als 10“?**

{r4{Text}}

{r4{!Wahrheitswert}}

{r4{Zahl}}

{H{Richtig.}}

::::
