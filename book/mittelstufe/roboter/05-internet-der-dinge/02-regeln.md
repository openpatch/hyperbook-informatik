---
title: Regeln für ein Haus
index: 2
lang: de
permaid: roboter-regeln
scripts:
  - /wc/smart-home-regeln.js
---

# Regeln für ein Haus

„Wenn es dunkel ist, mach das Licht an.“ Klingt vernünftig. Bis um drei Uhr nachts das ganze Haus leuchtet.

::::snippet{#merken}
Ein Smart Home arbeitet mit Regeln: **Wenn** Bedingungen erfüllt sind, **dann** schaltet ein Gerät. Mehrere Bedingungen verbindet man mit **und**. Widersprechen sich zwei Regeln, ist das ein **Konflikt**.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Licht, aber richtig**

Die Regel schaltet das Licht bei Dunkelheit an.

a) **Erst überlegen:** In welchen Stunden brennt das Licht? Vergleiche mit der Tabelle.

b) Ergänze mit „+ und“ eine zweite Bedingung, sodass beide Wünsche erfüllt sind: abends hell, nachts dunkel.
::::

<smart-home-regeln id="roboter-regeln-licht" titel="Licht im Flur" regeln="Helligkeit &lt; 20 -> Licht = an" ziele="Licht = an @ 17-22 ;; Licht = aus @ 0-6"></smart-home-regeln>

::::collapsible{title="Tipp"}

Welcher Sensor merkt, dass jemand wach ist und umherläuft? Vergleiche die Zeilen „Anwesend“ und „Bewegung“ in der Nacht.

::::

::::protect{password="robo-5-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Wenn Helligkeit < 20 **und** Bewegung = ja, dann Licht = an.

„Anwesend = ja“ reicht nicht: Nachts sind alle da, aber sie schlafen.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Streit um die Heizung**

Drei Regeln steuern die Heizung.

a) In welchen Stunden gibt es Konflikte? Welche Regeln streiten sich?

b) Verändere die Regeln so, dass alle Wünsche erfüllt sind und **kein** Konflikt bleibt. Es dürfen auch weniger Regeln werden.

c) Wie viele Heizstunden spart deine Lösung gegenüber der einfachen Regel „Wenn Temperatur < 19, dann Heizung an“?
::::

<smart-home-regeln id="roboter-regeln-heizung" titel="Die Heizung" regeln="Temperatur &lt; 19 -> Heizung = an ;; Fenster = offen -> Heizung = aus ;; Anwesend = nein -> Heizung = aus" ziele="Heizung = an @ 5-7 ;; Heizung = aus @ 7-15 ;; Heizung = an @ 15-16 ;; Heizung = aus @ 16-18"></smart-home-regeln>

::::collapsible{title="Tipp 1"}

Die zweite und die dritte Regel sind Ausnahmen von der ersten. Du kannst sie in die erste Regel **einbauen**.

::::

::::collapsible{title="Tipp 2"}

Ohne passende Regel ist die Heizung aus. Eine einzige Regel mit drei Bedingungen genügt.

::::

::::protect{password="robo-5-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Regel 1 und 2 in den Stunden 7, 16 und 17, Regel 1 und 3 in den Stunden 8 bis 14.

b) Eine Regel genügt: Wenn Temperatur < 19 **und** Fenster = zu **und** Anwesend = ja, dann Heizung = an.

c) Die einfache Regel heizt 21 Stunden, die neue nur 11. Das spart 10 Stunden.

::::

::::snippet{#challenge}
**Knobelaufgabe: Was verrät dein Haus?**

a) Schalte bei der Heizung um auf „beim Anbieter im Internet“. Welche Sensoren deiner Lösung senden Daten? Was verraten sie?

b) Entwirf für das Licht eine Regel, die mit möglichst wenig Verrat auskommt und abends trotzdem hell macht. Was gibst du dafür auf?

c) Welche Vorteile hat die Auswertung im Haus, welche die im Internet? Für welche Geräte würdest du was wählen?
::::

::::protect{password="robo-5-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Temperatur, Fenster und Anwesenheit. Vor allem „wann das Haus leer steht“ ist heikel.

b) Zum Beispiel „Wenn Uhrzeit > 16 und Uhrzeit < 22, dann Licht = an“. Es fließen keine Messwerte ab. Dafür brennt das Licht auch, wenn niemand da ist oder es im Sommer noch hell ist.

c) Im Haus: Daten bleiben da, es funktioniert ohne Internet. Im Internet: Man kann von unterwegs steuern, und Aktualisierungen kommen automatisch. Alarm und Heizung sollten auch ohne Netz arbeiten.

::::

---

## Selbsttest

::::multievent

**1. Zwei Regeln schalten dieselbe Heizung zur selben Zeit an und aus. Wie heißt das?**

{r1{!Konflikt}}

{r1{Vermittler}}

{r1{Schwellenwert}}

{H{Richtig.}}

**2. Warum reicht „Anwesend = ja“ nicht für das Flurlicht?**

{r2{Der Sensor misst nur tagsüber.}}

{r2{!Nachts sind alle da, sollen aber schlafen.}}

{H{Richtig.}}

**3. Zwei Bedingungen sind mit „und“ verbunden. Wann schaltet die Regel?**

{r3{!nur wenn beide erfüllt sind}}

{r3{wenn eine erfüllt ist}}

{H{Richtig.}}

**4. Welche Messreihe verrät am ehesten, wann ein Haus leer steht?**

{r4{!Anwesenheit}}

{r4{Helligkeit draußen}}

{H{Richtig.}}

::::
