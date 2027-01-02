---
title: Gezielt testen
index: 3
lang: de
permaid: roboter-testen
---

# Gezielt testen

„Bei mir hat es funktioniert.“ Das sagt fast jeder, dessen Roboter gerade vor Publikum vom Tisch gefallen ist. Einmal ausprobieren ist noch kein Test.

::::snippet{#definition}
Ein **Testfall** besteht aus drei Teilen: der **Ausgangslage**, dem **erwarteten Ergebnis** und dem **beobachteten Ergebnis**. Gute Testfälle prüfen auch **Grenzfälle**, also Situationen genau am Rand.
::::

::::snippet{#beispiel}
Programm „Anhalten vor der Kiste“, Schwellenwert 15 cm:

| Nr. | Ausgangslage | erwartet | beobachtet |
| --- | --- | --- | --- |
| 1 | Kiste 40 cm entfernt | hält bei etwa 15 cm | … |
| 2 | Kiste 10 cm entfernt | bleibt sofort stehen | … |
| 3 | keine Kiste, freie Bahn | fährt weiter | … |
| 4 | Kiste steht schräg | hält bei etwa 15 cm | … |
::::

::::snippet{#aufgabe}
**Basisaufgabe: Testfälle ausführen**

Welt: **Tisch mit Kiste**. Verschiebe den Roboter mit der Maus und führe die Fälle 1 bis 3 aus. Trage deine Beobachtungen ein.

Was passiert bei Fall 3 auf dem Tisch? Was folgt daraus für das Programm?
::::

::codebude{type="ev3" project="../02-steuern/vor-der-kiste" id=@kiste height="640px" dock="Anhalten testen"}

::textinput{id="roboter-testen-protokoll" placeholder="1: … 2: … 3: …" height="120px"}

::::protect{password="robo-3-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Bei Fall 3 fährt er an der Kiste vorbei und über die Tischkante. Das Programm erfüllt seine Aufgabe, aber nicht alle Anforderungen, die man in Wirklichkeit hat. Man braucht zusätzlich die Kantenprüfung.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Tests für fremde Programme**

Ein Team hat den Streifenzähler gebaut und sagt: „Bei fünf Streifen kommt 5 heraus, also ist er fertig.“

a) Entwirf vier weitere Testfälle mit erwartetem Ergebnis. Denke an: kein Streifen, Streifen direkt am Start, zwei Streifen dicht nebeneinander, anderes Tempo.

b) Bei welchem Test vermutest du einen Fehler? Begründe mit dem Programm.

c) Formuliere eine Rückmeldung an das Team.
::::

::textinput{id="roboter-testen-testplan" placeholder="1. … erwartet: …" height="180px"}

::::protect{password="robo-3-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Kein Streifen: 0. Start auf einem Streifen: 1, wenn man ihn mitzählen will. Zwei Streifen mit 1 cm Abstand: 2. Fünf Streifen bei Tempo 80 %: 5.

b) Dicht nebeneinander: Der Sensor sieht vielleicht nie mehr als 80 % und zählt nur einen Streifen. Bei hohem Tempo kann ein schmaler Streifen zwischen zwei Messungen verschwinden.

c) Zum Beispiel: „Euer Zähler ist beim normalen Tempo zuverlässig. Bei dicht liegenden Streifen zählt er zu wenig. Schreibt in die Anleitung, welchen Abstand er braucht.“

::::

::::snippet{#challenge}
**Knobelaufgabe: Zehn Fahrten**

Lass den echten Roboter zehnmal vor einer Kiste anhalten und miss jedes Mal den Abstand.

a) Berechne den Mittelwert sowie den größten und den kleinsten Wert.

b) Reicht „im Mittel 15 cm“ als Garantie, dass nichts berührt wird? Welche Zahl ist wichtiger?
::::

::::protect{password="robo-3-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Der **kleinste** Abstand ist wichtiger. Für die Sicherheit zählt der schlechteste Fall, nicht der Durchschnitt.

::::

::::snippet{#merken}
**Testen kann zeigen, dass ein Fehler da ist. Es beweist nie, dass keiner da ist.** Deshalb wählt man Testfälle gezielt: normal, am Rand, unerwartet.
::::

---

## Selbsttest

::::multievent

**1. Was gehört zu einem Testfall? (mehrere Antworten)**

{c1{Name des Roboters}}

{c1{!erwartetes Ergebnis}}

{c1{!Ausgangslage}}

{H{Richtig.}}

**2. Der Schwellenwert ist 15 cm. Welche Ausgangslage ist ein Grenzfall?**

{r2{!Die Kiste steht genau 15 cm entfernt.}}

{r2{Die Kiste steht 80 cm entfernt.}}

{H{Richtig.}}

**3. Zehn Tests sind bestanden. Was weißt du sicher?**

{r3{Das Programm ist fehlerfrei.}}

{r3{!In diesen zehn Fällen hat es funktioniert.}}

{H{Richtig.}}

**4. Wann legt man das erwartete Ergebnis fest?**

{r4{!vor dem Test}}

{r4{nach dem Test}}

{H{Richtig.}}

::::
