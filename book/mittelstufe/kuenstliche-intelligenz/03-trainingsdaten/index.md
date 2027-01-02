---
name: Trainingsdaten
index: 3
lang: de
permaid: maschinen-daten
scripts:
  - /wc/ki-bildtrainer.js
  - /wc/sortier-karten.js
---

# Trainingsdaten

Eine Maschine erkennt Kreise und Kreuze perfekt, solange die Kreise links und die Kreuze rechts stehen. Rutscht ein Kreuz nach links, sagt sie „Kreis“. Ist die Maschine dumm? Oder waren es die Daten?

## Für dieses Kapitel musst du …

- Trainings- und Testdaten unterscheiden ([Kapitel 2](../02-lernen-mit-beispielen))

## Hier lernst du …

- ein kleines Bildmodell zu trainieren
- zu zeigen, wie einseitige Daten ein Modell verderben
- Regeln für gute und faire Trainingsdaten aufzustellen

::::snippet{#aufgabe}
**Basisaufgabe: Ein Bildmodell trainieren**

a) Drücke auf „Trainieren“. Wie viele Testbilder erkennt das Modell?

b) Zeichne selbst einen Kreis und ein Kreuz. Was sagt das Modell?

c) Zeichne etwas ganz anderes, zum Beispiel einen Buchstaben. Was fällt dir auf?
::::

<ki-bildtrainer id="maschinen-daten-gut" titel="Kreis oder Kreuz?" klassen="Kreis|Kreuz" vorlage="gemischt"></ki-bildtrainer>

::::protect{password="maschine-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es erkennt alle oder fast alle Testbilder.

c) Das Modell antwortet trotzdem mit „Kreis“ oder „Kreuz“. Etwas anderes kennt es nicht.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Der Fehler steckt in den Daten**

Dieses Modell wurde mit anderen Bildern trainiert.

a) Sieh dir **zuerst die Trainingsbilder** an. Was ist an ihnen auffällig? Sage voraus, was schiefgehen wird.

b) Trainiere. Wie viele Trainingsbilder, wie viele Testbilder sind richtig?

c) Verbessere das Modell, **ohne** das Verfahren zu ändern: Zeichne passende Trainingsbilder dazu. Wie viele brauchst du, bis mindestens 18 Testbilder stimmen?
::::

<ki-bildtrainer id="maschinen-daten-schief" titel="Das schiefe Modell" klassen="Kreis|Kreuz" vorlage="schief"></ki-bildtrainer>

::textinput{id="maschinen-daten-schief-notiz" placeholder="a) … b) … c) …" height="160px"}

::::collapsible{title="Tipp zu a)"}

Achte nicht auf die Form, sondern auf den **Ort** der Zeichnungen.

::::

::::collapsible{title="Tipp zu c)"}

Zeichne Kreise dort, wo bisher nur Kreuze waren, und umgekehrt.

::::

::::protect{password="maschine-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Kreise stehen immer in einem anderen Bereich als Kreuze.

b) Alle Trainingsbilder sind richtig, aber nur 11 von 24 Testbildern. Das ist nicht besser als Raten.

c) Das hängt von deinen Zeichnungen ab. Wichtig ist, dass jede Form an vielen verschiedenen Stellen vorkommt. Das Modell hatte die **Stelle** gelernt statt der **Form**, denn auch damit konnte es alle Trainingsbilder richtig beantworten.

::::

::::snippet{#definition}
Ein :t[Bias]{#bias} ist eine Verzerrung: Das Modell bevorzugt oder benachteiligt etwas, weil die Trainingsdaten **einseitig** waren.
::::

## Wenn es um Menschen geht

::::snippet{#beispiel}
Eine Firma trainiert ein Modell mit den Bewerbungen der letzten zehn Jahre. Das Label ist „eingestellt“ oder „abgelehnt“. Früher wurden für die Technik fast nur Männer eingestellt.
::::

::::snippet{#aufgabe}
**Standardaufgabe: Das Bewerbungsmodell**

a) Was wird das Modell lernen? Vergleiche mit dem schiefen Bildmodell.

b) Die Firma löscht die Spalte „Geschlecht“. Reicht das? Denke an Angaben wie „Kapitän der Herrenmannschaft“.

c) Stelle drei Regeln für faire Trainingsdaten auf.
::::

::textinput{id="maschinen-daten-fair" placeholder="a) … b) … c) 1. … 2. … 3. …" height="180px"}

::::protect{password="maschine-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es lernt das alte Muster: Merkmale, die bei Männern häufiger sind, gelten als „gut“. Beim Bildmodell war es der Ort, hier ist es das Geschlecht.

b) Nein. Andere Angaben verraten das Geschlecht indirekt, etwa Vereine, Vornamen oder Pausen im Lebenslauf.

c) Zum Beispiel: 1. Alle Gruppen müssen ausreichend vorkommen. 2. Vor dem Einsatz prüfen, ob das Modell bei allen Gruppen gleich gut arbeitet. 3. Ein Mensch entscheidet und muss die Entscheidung begründen.

::::

::::snippet{#aufgabe}
**Basisaufgabe: Wessen Bilder?**

Für ein Schulprojekt sollt ihr ein Modell trainieren, das fröhliche und traurige Gesichter unterscheidet. Ordne die Vorschläge ein.
::::

<sortier-karten id="maschinen-daten-bilder" titel="Woher kommen die Bilder?" kategorien="in Ordnung|nicht in Ordnung" karten="Selbst gezeichnete Gesichter verwenden => in Ordnung => Es sind keine Daten von Personen. ;; Profilbilder der Klasse aus dem Netz herunterladen => nicht in Ordnung => Es fehlt die Einwilligung, und die Bilder waren für einen anderen Zweck gedacht. ;; Eine freigegebene Bildsammlung mit passender Lizenz nutzen => in Ordnung => Prüfe, ob die Lizenz den Zweck erlaubt. ;; Heimlich in der Pause fotografieren => nicht in Ordnung ;; Fotos von Freiwilligen verwenden, die Bescheid wissen und zugestimmt haben, und sie danach löschen => in Ordnung => Bei Jugendlichen müssen auch die Eltern zustimmen."></sortier-karten>

::::snippet{#challenge}
**Knobelaufgabe: Drei Klassen und eine Falle**

a) Trainiere ein Modell mit drei Klassen. Welche werden am ehesten verwechselt?

b) **Überliste das Modell:** Finde eine Zeichnung, die für Menschen eindeutig ist, die es aber falsch erkennt. Verändere so wenige Kästchen wie möglich.

c) Erkläre die Ursache. Wo wäre so eine Schwäche im echten Leben gefährlich?
::::

<ki-bildtrainer id="maschinen-daten-drei" titel="Kreis, Kreuz oder Pfeil?" klassen="Kreis|Kreuz|Pfeil" vorlage="gemischt"></ki-bildtrainer>

::::protect{password="maschine-3-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Oft genügt es, einzelne Kästchen am Rand der Form zu setzen oder zu löschen.

c) Das Modell vergleicht Muster aus Kästchen und hat keinen Begriff von einem Kreis. Gefährlich wäre das zum Beispiel, wenn ein Auto ein beklebtes Verkehrsschild falsch liest.

::::

::::snippet{#merken}
Ein Modell ist nur so gut wie seine Trainingsdaten. Frage immer: **Wer oder was fehlt in den Daten?**
::::

---

## Selbsttest

::::multievent

**1. Ein Modell erkennt alle Trainingsbilder, aber nur die Hälfte der Testbilder. Was ist wahrscheinlich?**

{r1{Es ist fertig.}}

{r1{!Es hat etwas Falsches aus einseitigen Daten gelernt.}}

{r1{Die Testbilder sind verboten.}}

{H{Richtig.}}

**2. Was ist ein Bias?**

{r2{ein besonders gutes Modell}}

{r2{ein Rechenfehler im Prozessor}}

{r2{!eine Verzerrung durch einseitige Daten}}

{H{Richtig.}}

**3. Wie verbesserst du das schiefe Modell?**

{r3{indem du dieselben Bilder noch einmal trainierst}}

{r3{indem du die Testbilder löschst}}

{r3{!mit Trainingsbildern, bei denen jede Form an vielen Stellen vorkommt}}

{H{Richtig.}}

**4. Warum reicht es nicht, die Spalte „Geschlecht“ zu löschen?**

{r4{!Andere Angaben verraten es indirekt.}}

{r4{Die Spalte kommt von selbst wieder.}}

{H{Richtig.}}

::::
