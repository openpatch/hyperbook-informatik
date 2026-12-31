---
title: Zu viel gelernt
index: 3
permaid: ki-zu-viel-gelernt
scripts:
  - /wc/ki-trainingslabor.js
---

# Zu viel gelernt

Größeres Netz, mehr Durchläufe, bessere Ergebnisse: Stimmt das immer? Heute sollst du aus Luftdruck und Luftfeuchte vorhersagen, ob es morgen regnet. Beim Wetter gibt es Ausnahmen. Es bleibt auch mal trocken, wenn alles nach Regen aussieht.

## Klein gegen groß

::::snippet{#aufgabe}

**Vorhersage:** Du trainierst zwei Netze auf denselben Wetterdaten:

- **Klein:** keine Zwischenschicht
- **Groß:** zwei Zwischenschichten mit je 16 Neuronen

Welches ist nach 1000 Durchläufen im **Training** besser? Welches im **Test**?

::textinput{id="ki-zu-viel-gelernt-vorhersage" placeholder="Training: … Test: … Begründung: …" height="100px"}

::::

::::snippet{#aufgabe}

**Basisaufgabe: Der Vergleich**

a) Trainiere das kleine Netz 1000 Durchläufe und trage den Versuch ein.

b) Stelle das große Netz ein und mache dasselbe.

c) Beschreibe die Grenze, die das große Netz gezogen hat.

d) Welches Modell würdest du für eine Wetter-App nehmen? Begründe mit den Zahlen.

::::

<ki-trainingslabor id="ki-zu-viel-gelernt-wetter" titel="Trainingslabor: Regnet es morgen?" datensatz="wetter" schichten="0" neuronen="16" lernrate="0.03" startwert="2"></ki-trainingslabor>

:::::collapsible{title="Tipp 1: zu c)"}

Suche kleine Inseln und schmale Streifen in der Hintergrundfarbe. Welche Punkte liegen darin?

:::::

:::::collapsible{title="Tipp 2: zu d)"}

Welche der beiden Zahlen, Training oder Test, sagt etwas über das Wetter von morgen?

:::::

::::protect{password="ki-3-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Netz | Durchläufe | Training | Test |
| --- | --- | --- | --- |
| klein (keine Zwischenschicht) | 1000 | 79 % | 68 % |
| groß (2 × 16) | 1000 | 98 % | 59 % |

c) Die Grenze ist zerklüftet. Sie macht Umwege um einzelne Trainingstage und bildet Streifen und Zungen.

d) Das kleine Netz. Es ist im Training schlechter, im Test aber besser. Für neue Tage zählt nur das Testergebnis. Mit 15 statt 13 richtigen von 22 Testtagen ist der Vorsprung allerdings klein.

::::

::::snippet{#merken}

**So deutest du die beiden Ergebnisse**

| Training | Test | Deutung |
| --- | --- | --- |
| schlecht | schlecht | :t[Unteranpassung]{#unteranpassung}: Das Netz erfasst das Muster nicht. |
| gut | ähnlich gut | Das Modell hat etwas Allgemeines gelernt. |
| sehr gut | deutlich schlechter | :t[Überanpassung]{#ueberanpassung}: Das Netz hat auch die Zufälle der Trainingsdaten gelernt. |

::::

::::snippet{#aufgabe}

**Standardaufgabe: Der richtige Moment**

a) Setze das große Netz mit *Von vorn* zurück. Trainiere jetzt in kleinen Schritten: fünfmal 10 Durchläufe, dann mehrmals 100. Notiere jeweils Training und Test.

b) Beschreibe die beiden Kurven. Ab wann gehen sie auseinander?

c) Eine Idee lautet: „Wir hören auf zu trainieren, sobald der Test nicht mehr besser wird.“ Was spricht dafür? Was ist daran heikel?

::::

:::::collapsible{title="Tipp zu c)"}

Erinnere dich an Kapitel 2: Was passiert mit Testdaten, die man benutzt, um Entscheidungen über das Modell zu treffen?

:::::

::::protect{password="ki-3-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) und b) Mit Startwert 2 zum Beispiel:

| Durchläufe | Training | Test |
| --- | --- | --- |
| 10 | 81 % | 68 % |
| 20 | 83 % | 73 % |
| 50 | 83 % | 59 % |
| 150 | 94 % | 59 % |
| 250 | 96 % | 50 % |
| 450 | 98 % | 50 % |

Der Trainingsfehler sinkt fast ununterbrochen weiter. Das Testergebnis wird nach den ersten Durchläufen nicht mehr besser, sondern schlechter. Ab dort lernt das Netz vor allem Zufälle.

c) Dafür spricht: Man vermeidet Überanpassung und spart Rechenzeit. Heikel ist: Wer mit den Testdaten entscheidet, wann Schluss ist, hat sie schon zum Lernen benutzt. Fachleute legen deshalb eine **dritte** Datenmenge zurück, die nur für solche Entscheidungen da ist.

::::

::::snippet{#challenge}

**Knobelaufgabe: Absichtlich schlechte Daten**

Sieh dir im Trainingslabor von [Mach dein Ding](../09-mach-dein-ding) das Feld für eigene Daten an. Übernimm die Beispieldaten von dort und verschlechtere sie gezielt:

a) Vertausche bei fünf Beispielen die Klasse. Wie verändern sich Training und Test bei einem kleinen und bei einem großen Netz?

b) Lösche fast alle Beispiele einer Klasse. Warum kann das Modell trotzdem eine hohe Trefferquote haben?

c) Welcher der beiden Eingriffe ist schwerer zu bemerken?

::::

::::protect{password="ki-3-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ein kleines Netz wird im Training etwas schlechter, weil es die vertauschten Beispiele nicht unterbringt. Ein großes Netz kann sie auswendig lernen: Das Training bleibt gut, der Test leidet.

b) Wenn 95 von 100 Beispielen zu einer Klasse gehören, liegt ein Modell, das immer diese Klasse nennt, zu 95 % richtig. Die seltene Klasse erkennt es nie. Man muss die Klassen deshalb auch einzeln betrachten.

c) Meist der zweite. Die Zahlen sehen gut aus, und nichts weist darauf hin, dass eine Gruppe fehlt.

::::

<!-- KLP EF: erläutern den Unterschied von Trainings- und Testdaten (A); erläutern
     Möglichkeiten und Grenzen eines KI-Systems bei der Lösung von informatischen
     Problemstellungen (A). Vertiefung: Über- und Unteranpassung -->

---

## Selbsttest

::::multievent

**1. Training 98 Prozent, Test 59 Prozent. Wie deutest du das?**

{r1{!Überanpassung}}

{r1{ein sehr gutes Modell}}

{r1{Unteranpassung}}

{h{Der Abstand zwischen beiden Zahlen ist groß.}}

{H{Richtig.}}

**2. Training 55 Prozent, Test 54 Prozent bei zwei gleich großen Klassen. Wie deutest du das?**

{r2{Überanpassung}}

{r2{!Unteranpassung}}

{r2{ein perfektes Modell}}

{h{Beide Zahlen liegen nahe am Raten.}}

{H{Richtig.}}

**3. Woran erkennst du Überanpassung im Punktbild?**

{r3{!Die Grenze macht Umwege um einzelne Trainingspunkte.}}

{r3{Es gibt keine Testpunkte.}}

{r3{Die Grenze ist eine gerade Linie.}}

{h{Denke an Inseln und schmale Streifen.}}

{H{Richtig.}}

**4. Was hilft gegen Überanpassung? (Mehrfachauswahl)**

{c4{die Testdaten weglassen}}

{c4{!ein kleineres Netz}}

{c4{!mehr Trainingsdaten}}

{c4{!weniger lange trainieren}}

{h{Weglassen von Testdaten versteckt das Problem nur.}}

{H{Richtig.}}

**5. Warum schafft auch ein gutes Modell beim Wetter keine 100 Prozent im Test?**

{r5{Die Testdaten sind immer falsch.}}

{r5{!Die Merkmale legen nicht eindeutig fest, ob es regnet.}}

{r5{Computer können nicht mit Wetterdaten umgehen.}}

{h{Es gibt Tage mit gleichen Werten und verschiedenem Ausgang.}}

{H{Richtig.}}

**6. Welche Zahl nennst du zuerst, wenn dich jemand fragt, wie gut dein Modell ist?**

{r6{das Trainingsergebnis}}

{r6{die Anzahl der Durchläufe}}

{r6{!das Testergebnis}}

{h{Es geht um neue Fälle.}}

{H{Richtig.}}

::::
