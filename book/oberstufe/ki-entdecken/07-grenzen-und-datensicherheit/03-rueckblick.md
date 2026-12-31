---
title: Rückblick
index: 3
permaid: ki-grenzen-rueckblick
---

# Rückblick

## Das kann ich jetzt

- [ ] Ich kann Möglichkeiten und Grenzen eines KI-Systems erläutern. ([Lektion 1](./01-moeglichkeiten-und-grenzen))
- [ ] Ich kann erklären, wie Verzerrungen in Trainingsdaten entstehen und was sie bewirken. ([Lektion 1](./01-moeglichkeiten-und-grenzen))
- [ ] Ich kann Vertraulichkeit, Integrität und Verfügbarkeit unterscheiden. ([Lektion 2](./02-sind-die-daten-sicher))
- [ ] Ich kann einen Fall mit den drei Schutzzielen beurteilen. ([Lektion 2](./02-sind-die-daten-sicher))

## Gemischte Aufgaben

Lies den folgenden erfundenen Fall. Alle drei Aufgaben beziehen sich darauf.

> **Der Vereinscoach.** Ein Sportverein testet eine App, die Trainingspläne vorschlägt. Sie hat aus den Daten von 200 erwachsenen Läuferinnen und Läufern gelernt. Jetzt soll sie auch der Jugendgruppe helfen. Die Jugendlichen tragen Puls, Schlafdauer und Verletzungen ein. Alle Daten liegen in einer Tabelle, auf die sämtliche Trainerinnen und Trainer mit demselben Passwort zugreifen. Die App gibt zu jedem Plan eine „Sicherheit“ in Prozent an.

::::snippet{#aufgabe}

**Basisaufgabe: Den Fall ordnen**

a) Welche Art des maschinellen Lernens könnte dahinterstecken? Begründe.

b) Nenne eine Stärke und zwei Grenzen der App in dieser Situation.

c) Prüfe die Vertraulichkeit der Daten.

::::

:::::collapsible{title="Tipp zu b)"}

Vergleiche, mit wem die App gelernt hat und wem sie jetzt helfen soll.

:::::

::::protect{password="ki-7-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Vermutlich überwachtes Lernen: Beispiele mit Trainingsplan und Ergebnis. Wer mit Belohnung für Fortschritte argumentiert und das begründet, liegt ebenfalls richtig.

b) Stärke: Die App kann viele Werte zugleich berücksichtigen. Grenzen: Sie kennt nur Erwachsene, für Jugendliche können die Pläne falsch sein. Und sie weiß nichts über Dinge, die niemand eingetragen hat, etwa Schmerzen.

c) Verletzungen, Puls und Schlaf sind Angaben zur Gesundheit und besonders schützenswert. Alle Trainer können alles lesen, auch wenn sie die Person gar nicht trainieren. Wegen des gemeinsamen Passworts lässt sich nicht feststellen, wer zugegriffen hat.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Ein vollständiges Urteil**

Schreibe eine Beurteilung für den Vereinsvorstand (etwa eine halbe Seite). Gehe auf die Eignung der Trainingsdaten, die drei Schutzziele und die Verantwortung ein. Schließe mit einer Empfehlung und zwei Bedingungen.

::textinput{id="ki-grenzen-rueckblick-urteil" placeholder="Sehr geehrter Vorstand, …" height="240px"}

::::

::::protect{password="ki-7-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Eine gute Beurteilung enthält zum Beispiel:

- **Daten:** Das Modell wurde nur mit Erwachsenen trainiert. Vor dem Einsatz bei Jugendlichen müsste es mit passenden Daten trainiert und getestet werden.
- **Vertraulichkeit:** Jede Trainerin sieht nur die eigene Gruppe, mit eigenem Zugang.
- **Integrität:** Weil alle alles ändern können, kann ein falscher Wert unbemerkt zu einem falschen Plan führen. Änderungen sollten nachvollziehbar sein.
- **Verfügbarkeit:** Fällt die App aus, muss das Training trotzdem stattfinden können.
- **Verantwortung:** Die Prozentzahl beweist nichts. Eine Trainerin muss jeden Plan prüfen.
- **Empfehlung:** Vorerst nicht für die Jugendgruppe einsetzen. Bedingungen für später: passende Trainings- und Testdaten sowie getrennte Zugänge.

::::

::::snippet{#challenge}

**Knobelaufgabe: Der bessere Vereinscoach**

Entwirf eine Version der App, die mit **möglichst wenigen Daten** auskommt und trotzdem nützlich ist. Was kann sie nicht mehr? Lohnt sich der Verzicht?

::::

---

## Selbsttest

::::multievent

**1. Ein Modell hat nur Erwachsene gesehen und soll Jugendlichen helfen. Wo liegt das Problem?**

{r1{Die Lernrate ist zu groß.}}

{r1{Es fehlt ein Passwort.}}

{r1{!Die Trainingsdaten passen nicht zum Einsatz.}}

{h{Mit wem hat das Modell gelernt?}}

{H{Richtig.}}

**2. Zehn Personen benutzen dasselbe Passwort. Was ist dabei besonders problematisch?**

{r2{!Man kann nicht feststellen, wer etwas gelesen oder geändert hat.}}

{r2{Das System lernt langsamer.}}

{r2{Das Passwort nutzt sich ab.}}

{h{Denke an Vertraulichkeit und Integrität.}}

{H{Richtig.}}

**3. Welche Schutzziele gehören zur Datensicherheit? (Mehrfachauswahl)**

{c3{!Vertraulichkeit}}

{c3{!Verfügbarkeit}}

{c3{Schnelligkeit}}

{c3{!Integrität}}

{h{Es sind genau drei.}}

{H{Richtig.}}

**4. Die App zeigt „97 Prozent sicher“. Was bedeutet das für die Trainerin?**

{r4{Sie kann den Plan ungeprüft übernehmen.}}

{r4{!Sie muss den Plan trotzdem prüfen.}}

{r4{Der Plan ist für jeden Menschen geeignet.}}

{h{Erinnere dich an das Lied mit Tempo 400.}}

{H{Richtig.}}

**5. Was ist das beste Beispiel für eine Verletzung der Integrität?**

{r5{Der Akku des Tablets ist leer.}}

{r5{!Eine Verletzung wird versehentlich bei der falschen Person eingetragen.}}

{r5{Jemand liest fremde Pulswerte.}}

{h{Welche Daten stimmen nicht mehr?}}

{H{Richtig.}}

::::
