---
title: Rückblick
index: 3
permaid: ki-entscheidungsbaum-rueckblick
scripts:
  - /wc/ki-entscheidungsbaum.js
---

# Rückblick

## Das kann ich jetzt

- [ ] Ich kann Merkmale und Klassen in einem Datensatz benennen. ([Lektion 1](./01-einen-baum-bauen))
- [ ] Ich kann aus Beispielen einen Entscheidungsbaum entwickeln und ihn benutzen. ([Lektion 1](./01-einen-baum-bauen))
- [ ] Ich kann beschreiben, wie überwachtes Lernen funktioniert. ([Lektion 1](./01-einen-baum-bauen))
- [ ] Ich kann den Unterschied von Trainings- und Testdaten erläutern. ([Lektion 2](./02-trainieren-und-testen))
- [ ] Ich kann Überanpassung an den Fehlerzahlen erkennen. ([Lektion 2](./02-trainieren-und-testen))

## Gemischte Aufgaben

Ein Fahrradverleih möchte vorhersagen, welche Räder in die Werkstatt müssen.

::::snippet{#aufgabe}

**Basisaufgabe: Vom Datensatz zum Baum**

a) Nenne die Merkmale und die Klassen.

b) Entwickle einen Baum, der alle zwölf Räder richtig einordnet. Zeichne ihn zuerst auf Papier und baue ihn dann nach.

c) Prüfe ihn mit den Testdaten. Bei welchen Rädern liegt er falsch?

::::

<ki-entscheidungsbaum id="ki-entscheidungsbaum-rueckblick-rad" namen automatik titel="Leihrad: fahrbereit oder Werkstatt?" daten="Rad,Bremse quietscht,Kilometer,Alter (Jahre),Zustand;R1,ja,320,1,Werkstatt;R2,nein,210,2,fahrbereit;R3,nein,940,3,Werkstatt;R4,nein,450,5,fahrbereit;R5,ja,690,4,Werkstatt;R6,nein,1120,2,Werkstatt;R7,nein,380,1,fahrbereit;R8,nein,610,3,fahrbereit;R9,ja,150,2,Werkstatt;R10,nein,760,4,fahrbereit;R11,nein,880,1,Werkstatt;R12,nein,90,5,fahrbereit" testdaten="T1,ja,500,3,Werkstatt;T2,nein,990,4,Werkstatt;T3,nein,300,2,fahrbereit;T4,nein,700,5,fahrbereit;T5,nein,840,2,fahrbereit;T6,ja,60,1,fahrbereit"></ki-entscheidungsbaum>

:::::collapsible{title="Tipp 1"}

Zwei Fragen genügen. Ein Merkmal brauchst du gar nicht.

:::::

:::::collapsible{title="Tipp 2"}

Sortiere die Räder ohne quietschende Bremse nach Kilometern. Zwischen welchen beiden Werten wechselt die Klasse?

:::::

::::protect{password="ki-2-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Merkmale: *Bremse quietscht*, *Kilometer*, *Alter*. Klassen: *Werkstatt* und *fahrbereit*.

b) *Bremse quietscht?* Ja → Werkstatt. Nein → *Kilometer höchstens 820?* Ja → fahrbereit. Nein → Werkstatt. Das Alter wird nicht gebraucht. Jede Grenze zwischen 760 und 880 Kilometern trennt die Trainingsdaten gleich gut. Das Werkzeug nimmt die Mitte.

c) Zwei von sechs Testrädern sind falsch: **T5** (840 km, aber fahrbereit) und **T6** (Bremse quietscht, aber fahrbereit).

::::

::::snippet{#aufgabe}

**Standardaufgabe: Den Fehlern nachgehen**

a) Vermute für T5 und T6, warum der Baum falsch liegt.

b) Der Verleih fragt: „Sollen wir die Grenze auf 850 km setzen, dann stimmt T5?“ Nimm dazu Stellung.

c) Ein Rad, das in die Werkstatt muss, wird als fahrbereit eingestuft. Ein fahrbereites Rad wird in die Werkstatt geschickt. Welcher Fehler ist schlimmer? Was folgt daraus für den Baum?

::::

::::protect{password="ki-2-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) T5: Zwischen 760 und 880 km gab es keine Trainingsbeispiele. Die Grenze 820 ist nur geraten. T6: In den Trainingsdaten mussten alle quietschenden Räder in die Werkstatt. Dass eine Bremse auch harmlos quietschen kann, etwa bei Nässe, kam nicht vor.

b) Die Grenze 850 passt weiterhin zu allen Trainingsdaten. Wer sie aber nur wegen T5 ändert, lernt aus den Testdaten. Danach braucht man neue Testdaten, um das Modell ehrlich zu prüfen. Besser: mehr Trainingsräder mit 760 bis 880 km sammeln.

c) Ein kaputtes Rad als fahrbereit auszugeben, ist gefährlich. Ein unnötiger Werkstattbesuch kostet nur Zeit. Man wird die Grenze deshalb eher vorsichtig wählen, also niedriger. Nicht nur die **Anzahl** der Fehler zählt, sondern auch ihre **Art**.

::::

::::snippet{#challenge}

**Knobelaufgabe: Der perfekte und nutzlose Baum**

Ein Baum darf auch nach der Nummer des Rades fragen: „Ist es R1? Ist es R2? …“

a) Wie groß ist sein Trainingsfehler? Was antwortet er für das Rad R13?

b) Formuliere eine allgemeine Regel, welche Spalten eines Datensatzes nicht als Merkmal taugen.

::::

::::protect{password="ki-2-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Trainingsfehler ist null, denn jedes Rad hat sein eigenes Blatt. Für R13 passt keine Frage. Der Baum landet im letzten Nein-Ast und gibt eine Antwort, die nichts mit R13 zu tun hat.

b) Ungeeignet sind Angaben, die bei jedem Beispiel anders sind (Nummern, Namen), denn sie sagen nichts über neue Beispiele. Ebenfalls ungeeignet sind Angaben, die erst feststehen, **nachdem** die Antwort bekannt ist, zum Beispiel „Reparaturkosten“.

::::

---

## Selbsttest

::::multievent

**1. Was ist ein Blatt in einem Entscheidungsbaum?**

{r1{die erste Frage}}

{r1{ein Merkmal}}

{r1{!die Stelle, an der die Antwort steht}}

{h{Bei einem Blatt geht es nicht mehr weiter.}}

{H{Richtig.}}

**2. Welche Daten legt man vor dem Training zurück?**

{r2{die Merkmale}}

{r2{die Trainingsdaten}}

{r2{!die Testdaten}}

{h{Damit wird später geprüft.}}

{H{Richtig.}}

**3. Ein Modell macht 3 Fehler bei 12 Trainingsbeispielen. Wie viele Beispiele hat es richtig? {z{9}}**

{h{Ziehe die Fehler ab.}}

{H{Richtig.}}

**4. Welcher Baum ist für neue Fälle vermutlich am besten?**

{r4{Trainingsfehler 15 von 40, Testfehler 8 von 20}}

{r4{!Trainingsfehler 2 von 40, Testfehler 1 von 20}}

{r4{Trainingsfehler 0 von 40, Testfehler 7 von 20}}

{h{Welche Zahl zählt für neue Fälle?}}

{H{Richtig. Entscheidend ist der Testfehler.}}

**5. Was braucht man für überwachtes Lernen? (Mehrfachauswahl)**

{c5{!Beispiele mit Merkmalen}}

{c5{!die richtige Antwort zu jedem Beispiel}}

{c5{ein Gerät mit Kamera}}

{c5{eine Belohnung für gute Züge}}

{h{Denke an die Tabellen in diesem Kapitel.}}

{H{Richtig.}}

**6. Warum taugt die Radnummer nicht als Merkmal?**

{r6{Nummern sind keine Zahlen.}}

{r6{!Jede Nummer kommt nur einmal vor und sagt nichts über neue Räder.}}

{r6{Ein Baum kann nicht nach Zahlen fragen.}}

{h{Was nützt die Regel „R1 muss in die Werkstatt“ für R13?}}

{H{Richtig.}}

::::
