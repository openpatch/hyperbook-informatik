---
name: Lernen durch Belohnung
index: 5
lang: de
permaid: maschinen-belohnung
scripts:
  - /wc/ki-q-lernen.js
---

# Lernen durch Belohnung

Ein kleiner Lieferroboter soll ein Paket zur Haustür bringen. Niemand zeigt ihm den Weg. Er bekommt nur Punkte. Nach hundert Versuchen fährt er wie ein Profi, oder er dreht sich im Kreis und freut sich.

## Hier lernst du …

- wie eine Maschine durch Ausprobieren lernt
- Belohnungen festzulegen
- warum falsche Belohnungen zu seltsamem Verhalten führen

::::snippet{#definition}
Beim :t[bestärkenden Lernen]{#bestaerkendes-lernen} probiert ein **Agent** Handlungen aus. Für jede bekommt er eine **Belohnung** oder eine **Strafe**. Er lernt, die Summe seiner Punkte möglichst groß zu machen.
::::

## Die Straße

| Feld | Bedeutung | Punkte |
| --- | --- | --- |
| Start | Hier fährt der Roboter los. | |
| frei | Jeder Schritt kostet Akku. | −1 |
| Hindernis | Hier kommt er nicht durch. | |
| Falle | offener Kanalschacht, die Fahrt ist vorbei | −10 |
| Ziel | die Haustür, die Fahrt ist vorbei | +10 |

Ein Versuch vom Start bis zum Ziel oder zur Falle heißt **Episode**.

::::snippet{#aufgabe}
**Basisaufgabe: Zusehen und rechnen**

a) Suche mit dem Auge den kürzesten Weg zur Haustür. Wie viele Schritte sind es, wie viele Punkte gibt es?

b) Lass den Roboter **eine** Episode fahren. Wie viele Punkte schafft er?

c) Lass ihn viele Episoden üben. Beschreibe die Kurve: Wie verändern sich die Punkte?
::::

<ki-q-lernen id="maschinen-belohnung-strasse" titel="Der Lieferroboter" aufgabe="Der Roboter soll vom Start zur Haustür (Ziel)." welt="...Z/.#.F/S..." ansicht="steuern,episoden,verlauf"></ki-q-lernen>

::textinput{id="maschinen-belohnung-strasse-notiz" placeholder="a) … Schritte, … Punkte b) … c) …" height="100px"}

::::collapsible{title="Tipp zu a)"}

Die Punkte zählen für das Feld, auf dem er **ankommt**. Der letzte Schritt bringt +10 statt −1.

::::

::::protect{password="maschine-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Fünf Schritte: vier freie Felder und das Ziel. Punkte: 4 · (−1) + 10 = **6**.

b) Am Anfang meist deutlich weniger, denn er fährt zufällig herum oder fällt in den Schacht.

c) Die Punkte schwanken zuerst stark und steigen dann. Später liegen sie meist nahe bei 6. Einzelne Ausreißer bleiben, weil er weiterhin manchmal etwas Neues ausprobiert.

::::

::::snippet{#merken}
Der Agent braucht **beides**:

- **Erkunden:** Neues ausprobieren, auch wenn es schiefgehen kann.
- **Nutzen:** das tun, was sich bisher gelohnt hat.
::::

::::snippet{#aufgabe}
**Standardaufgabe: Falsch belohnt**

Die Firma möchte, dass der Roboter unterwegs an einer Werbetafel vorbeifährt. Dafür gibt es ein Bonusfeld mit **+2** Punkten. Der Bonus zählt **jedes Mal**, wenn er das Feld betritt oder dort stehen bleibt.

a) **Sage voraus:** Was wird der Roboter lernen?

b) Trainiere mindestens 200 Episoden und sieh dir den gelernten Weg an.

c) Erkläre das Verhalten. Hat der Roboter einen Fehler gemacht?

d) Ändere die Belohnungen so, dass das Paket wieder ankommt. Klicke danach auf „Alles vergessen“ und trainiere neu. Die übrigen Einstellungen lässt du, wie sie sind.
::::

<ki-q-lernen id="maschinen-belohnung-bonus" bearbeitbar titel="Mit Werbetafel" aufgabe="Das Bonusfeld ist die Werbetafel." welt="....Z/.#.#F/S..B." bonus="2" ansicht="steuern,episoden,verlauf,einstellungen"></ki-q-lernen>

::textinput{id="maschinen-belohnung-bonus-notiz" placeholder="a) … b) … c) … d) …" height="160px"}

::::protect{password="maschine-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Er fährt zur Werbetafel und bleibt dort. Er stößt immer wieder gegen das Hindernis darüber oder pendelt hin und her.

c) Der Roboter hat alles richtig gemacht: Er sammelt so viele Punkte wie möglich. Den Fehler haben die Menschen gemacht. Sie haben belohnt, was sie **gemessen** haben, nicht, was sie **wollten**.

d) Zum Beispiel den Bonus auf −1 oder 0 setzen, sodass er sich nicht mehr lohnt. Noch besser wäre ein Bonus, der nur einmal zählt. Das kann diese Welt aber nicht.

::::

::::snippet{#challenge}
**Knobelaufgabe: Wenn jeder Schritt wehtut**

Der direkte Weg führt hier durch die Falle, der Umweg an ihr vorbei.

a) Trainiere mit −1 Punkt je Schritt. Welchen Weg lernt er?

b) Setze die „Belohnung freies Feld“ auf **−12**, klicke auf „Alles vergessen“ und trainiere neu. Was passiert, und warum ist das aus Sicht des Roboters vernünftig? Rechne nach.

c) Übertrage das Ergebnis auf eine Situation, in der Menschen nach Punkten oder Zahlen bewertet werden.
::::

<ki-q-lernen id="maschinen-belohnung-kosten" bearbeitbar titel="Umweg oder Falle?" welt="S.F.Z/....." ansicht="steuern,episoden,verlauf,einstellungen"></ki-q-lernen>

::::protect{password="maschine-5-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Er nimmt den Umweg über die untere Reihe: sechs Schritte, 5 · (−1) + 10 = 5 Punkte.

b) Er fährt absichtlich in die Falle. Umweg: 5 · (−12) + 10 = −50. Falle: 1 · (−12) − 10 = −22. Beides ist schlecht, aber die Falle ist das kleinere Übel.

c) Zum Beispiel: Ein Callcenter belohnt kurze Gespräche. Dann legen Mitarbeitende früh auf, statt Probleme zu lösen. Wer nur eine Zahl belohnt, bekommt genau diese Zahl.

::::

---

## Selbsttest

::::multievent

**1. Woraus lernt ein Agent beim bestärkenden Lernen?**

{r1{aus Beispielen mit Label}}

{r1{!aus Belohnungen und Strafen}}

{r1{aus einer Anleitung}}

{H{Richtig.}}

**2. Ein Weg führt über drei freie Felder (je −1) zum Ziel (+10). Wie viele Punkte gibt das? {z{7}}**

{H{Richtig.}}

**3. Was bedeutet Erkunden?**

{r3{immer den besten bekannten Weg nehmen}}

{r3{!etwas Neues ausprobieren}}

{H{Richtig.}}

**4. Ein Agent sammelt endlos Bonuspunkte, statt ans Ziel zu fahren. Woran liegt das?**

{r4{Der Agent versteht die Menschen absichtlich falsch.}}

{r4{Der Agent ist kaputt.}}

{r4{!Die Belohnung passt nicht zu dem, was Menschen wollten.}}

{H{Richtig.}}

::::
