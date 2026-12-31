---
title: Das erste Training
index: 1
permaid: ki-erstes-training
scripts:
  - /wc/ki-trainingslabor.js
---

# Das erste Training

Eine App soll Lieder in zwei Listen sortieren: *Party* und *Entspannen*. Zu 60 Liedern haben Menschen die passende Liste notiert. Dazu kennt die App Tempo und Energie jedes Lieds. Kann eine Maschine daraus lernen, neue Lieder richtig einzuordnen?

## Ein Netz als Werkzeug

::::snippet{#definition}

Ein :t[neuronales Netz]{#neuronales-netz} ist ein Modell mit vielen verstellbaren Zahlen. Beim **Training** werden diese Zahlen Schritt für Schritt so verändert, dass die Antworten immer besser zu den Trainingsdaten passen.

Ein **Durchlauf** ist beendet, wenn das Netz jedes Trainingsbeispiel einmal benutzt hat.

::::

Wie das Netz im Inneren rechnet, musst du hier nicht wissen. Du musst es bedienen und prüfen können. Auch das ist überwachtes Lernen, denn zu jedem Trainingslied ist die richtige Liste bekannt.

So liest du das Trainingslabor:

- Jedes Zeichen im linken Bild ist ein Lied. **Gefüllte** Zeichen gehören zu den Trainingsdaten, **hohle** zu den Testdaten.
- Die **Hintergrundfarbe** zeigt, was das Modell an dieser Stelle antworten würde.
- Ein **Kreuz** markiert Lieder, die das Modell falsch einordnet.
- Rechts siehst du, wie sich der Anteil falscher Antworten beim Training verändert.

::::snippet{#aufgabe}

**Vorhersage:** Sieh dir das linke Bild an, bevor du trainierst. Wo würdest **du** eine Grenze zwischen den beiden Listen ziehen? Beschreibe ihre Lage.

::textinput{id="ki-erstes-training-vorhersage" placeholder="Die Grenze verläuft ungefähr von … nach …" height="80px"}

::::

::::snippet{#aufgabe}

**Basisaufgabe: Trainieren und ablesen**

a) Klappe *Daten ansehen* auf. Wie viele Merkmale hat jedes Lied? Welche davon sieht das Netz gerade?

b) Notiere Trainings- und Testergebnis **vor** dem Training.

c) Drücke einmal auf *10 Durchläufe* und dann einmal auf *100 Durchläufe*. Notiere jedes Mal beide Ergebnisse.

d) Vergleiche die Grenze im Bild mit deiner Vorhersage.

::::

<ki-trainingslabor id="ki-erstes-training-songs" titel="Trainingslabor: Party oder Entspannen?" datensatz="songs" schichten="1" neuronen="4" lernrate="0.01" startwert="2"></ki-trainingslabor>

:::::collapsible{title="Tipp 1: Wo stehen die Ergebnisse?"}

Unter den Bildern stehen drei Kästen: Durchläufe, *Training richtig* und *Test richtig*.

:::::

:::::collapsible{title="Tipp 2: Ich habe mich verklickt"}

Mit *Von vorn* beginnt der Versuch neu. Weil der Startwert gleich bleibt, kommt bei gleichen Schritten wieder dasselbe Ergebnis heraus.

:::::

::::protect{password="ki-3-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Drei Merkmale: Tempo, Energie und Dauer. Das Netz sieht nur Tempo und Energie.

b) bis c) Mit den voreingestellten Werten (Startwert 2):

| Durchläufe | Training richtig | Test richtig |
| --- | --- | --- |
| 0 | 24 von 42 (57 %) | 13 von 18 (72 %) |
| 10 | 39 von 42 (93 %) | 18 von 18 (100 %) |
| 110 | 40 von 42 (95 %) | 16 von 18 (89 %) |

d) Die Grenze verläuft schräg: Je langsamer ein Lied ist, desto mehr Energie braucht es, um als Party zu gelten.

::::

::::snippet{#merken}

Vor dem Training sind die Antworten **geraten**. Dass dabei manchmal viele stimmen, ist Zufall.

Erst der Test zeigt, ob das Modell für neue Lieder taugt. Bei nur 18 Testliedern macht ein einziges Lied schon 5 bis 6 Prozentpunkte aus. Kleine Unterschiede bedeuten deshalb wenig.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Das Modell benutzen**

a) Klappe *Neues Beispiel vorhersagen* auf. Lass das Modell ein Lied mit Tempo 120 und Energie 7 einordnen und eines mit Tempo 70 und Energie 3.

b) Halte die Energie bei 5,5 fest. Verändere das Tempo in kleinen Schritten. Bei welchem Tempo wechselt die Antwort ungefähr? Was passiert dort mit der angezeigten Sicherheit?

c) Ändere den **Startwert** auf 3 und trainiere wieder 10 und 100 Durchläufe. Warum unterscheiden sich die Ergebnisse, obwohl die Lieder dieselben sind?

::::

:::::collapsible{title="Tipp zu c)"}

Der Startwert legt zweierlei fest: mit welchen zufälligen Zahlen das Netz beginnt und welche Lieder zum Training und welche zum Test gehören.

:::::

::::protect{password="ki-3-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Das erste Lied wird *Party*, das zweite *Entspannen*.

b) Nach 110 Durchläufen wechselt die Antwort etwa bei Tempo 98. In der Nähe der Grenze sinkt die Sicherheit auf etwa 50 %. Das Modell hat dort kaum einen Hinweis, in welche Liste das Lied gehört.

c) Mit einem anderen Startwert sind andere Lieder in den Testdaten, und das Netz beginnt mit anderen Zahlen. Wer Versuche vergleichen will, muss den Startwert deshalb gleich lassen und mit aufschreiben.

::::

::::snippet{#challenge}

**Knobelaufgabe: Das unmögliche Lied**

Lass das trainierte Modell ein Lied mit **Tempo 400** und **Energie 1** einordnen. So ein Lied gibt es in den Daten nicht, und tanzen könnte dazu niemand.

a) Was antwortet das Modell, und wie sicher gibt es sich?

b) Erkläre das Ergebnis mithilfe der schrägen Grenze.

c) Was schließt du daraus für die Prozentzahl, die KI-Systeme als „Sicherheit“ anzeigen?

::::

::::protect{password="ki-3-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Das Modell antwortet *Party* und zeigt 100 % Sicherheit an.

b) Das Netz kennt keine Lieder jenseits von etwa 160 Schlägen pro Minute. Es verlängert einfach die gelernte Grenze ins Unbekannte. Bei Tempo 400 liegt das Lied weit auf der Party-Seite.

c) Die „Sicherheit“ sagt nur, wie weit ein Beispiel aus Sicht des Modells von der Grenze entfernt ist. Sie sagt nicht, ob das Beispiel überhaupt zu den Trainingsdaten passt. Ein Modell kann sich also **sehr sicher irren**.

::::

<!-- KLP EF: beschreiben die grundlegenden Funktionsweisen der Arten des maschinellen
     Lernens (A); erläutern den Unterschied von Trainings- und Testdaten (A).
     Neuronale Netze nur als Werkzeug; Aufbau und Propagation folgen in der Q-Phase. -->

---

## Selbsttest

::::multievent

**1. Was geschieht beim Training eines neuronalen Netzes?**

{r1{Ein Mensch zeichnet die Grenze ein.}}

{r1{Das Netz speichert alle Testdaten.}}

{r1{!Verstellbare Zahlen werden schrittweise so verändert, dass die Antworten besser passen.}}

{h{Lies die Definition am Anfang.}}

{H{Richtig.}}

**2. Wann ist ein Durchlauf beendet?**

{r2{Alle Testbeispiele wurden gelernt.}}

{r2{Das Netz macht keine Fehler mehr.}}

{r2{!Jedes Trainingsbeispiel wurde einmal benutzt.}}

{h{Es geht nur um die Trainingsdaten.}}

{H{Richtig.}}

**3. Was bedeutet ein hohles Zeichen im Bild?**

{r3{Das Beispiel wurde falsch erkannt.}}

{r3{Das Beispiel hat keine Klasse.}}

{r3{!Das Beispiel gehört zu den Testdaten.}}

{h{Falsch erkannte Beispiele haben ein Kreuz.}}

{H{Richtig.}}

**4. Warum ist das Trainieren mit den Liedern überwachtes Lernen?**

{r4{Das Netz wird für gute Antworten mit Punkten belohnt.}}

{r4{!Zu jedem Trainingslied ist die richtige Liste bekannt.}}

{r4{Du schaust beim Training zu.}}

{h{Was haben Menschen zu den Liedern notiert?}}

{H{Richtig.}}

**5. Ein Modell gibt 100 % Sicherheit an. Was weißt du?**

{r5{!Es kann trotzdem falschliegen.}}

{r5{Die Antwort ist bewiesen.}}

{r5{Das Beispiel war in den Trainingsdaten.}}

{h{Denke an das Lied mit Tempo 400.}}

{H{Richtig.}}

**6. Wozu lässt man beim Vergleichen den Startwert gleich?**

{r6{Damit der Testfehler null wird.}}

{r6{!Damit sich nur das ändert, was man untersuchen will.}}

{r6{Damit das Training schneller wird.}}

{h{Was legt der Startwert alles fest?}}

{H{Richtig.}}

::::
