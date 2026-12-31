---
title: Merkmale und Einstellungen
index: 2
permaid: ki-merkmale-einstellungen
scripts:
  - /wc/ki-trainingslabor.js
---

# Merkmale und Einstellungen

Zwei Gruppen trainieren ein Modell mit denselben Pflanzendaten. Gruppe A erreicht im Test 54 Prozent, Gruppe B 100 Prozent. Beide haben nur geklickt, bis es gut aussah, und wissen nicht mehr, was sie eingestellt hatten. Wie macht man es besser?

## Versuche planen

::::snippet{#merken}

**Regeln für gute Versuche**

1. Stelle eine **Frage**: Was will ich herausfinden?
2. Sage das Ergebnis **voraus**.
3. Verändere **nur eine Sache** und lass alles andere gleich, auch den Startwert.
4. **Protokolliere** Einstellungen und Ergebnis.
5. **Deute** das Ergebnis: Passt es zu deiner Vorhersage?

::::

Diese Stellschrauben hast du:

| Einstellung | Bedeutung |
| --- | --- |
| **Merkmale** | Welche Angaben darf das Netz benutzen? |
| **Zwischenschichten** und **Neuronen je Schicht** | Wie groß ist das Netz? Je mehr davon, desto mehr verstellbare Zahlen hat es und desto kompliziertere Grenzen kann es ziehen. |
| **Lernrate** | Wie groß sind die Schritte, in denen das Netz seine Zahlen verändert? |
| **Durchläufe** | Wie lange wird trainiert? |

## Welche Merkmale helfen?

::::snippet{#aufgabe}

**Basisaufgabe: Drei Merkmale im Vergleich**

Jetzt geht es wieder um die Lieder. Untersuche, wie gut das Modell mit verschiedenen Merkmalen wird.

a) Sage voraus: Welches der drei Merkmale nützt am wenigsten?

b) Trainiere jeweils genau **100 Durchläufe** und trage jeden Versuch ins Versuchsprotokoll ein: nur Tempo, nur Energie, nur Dauer, Tempo und Energie. Beim Ändern der Merkmale beginnt das Netz automatisch von vorn.

c) Formuliere ein Ergebnis in ein oder zwei Sätzen.

::::

<ki-trainingslabor id="ki-merkmale-einstellungen-songs" titel="Trainingslabor: Lieder" datensatz="songs" schichten="1" neuronen="4" lernrate="0.01" startwert="2"></ki-trainingslabor>

:::::collapsible{title="Tipp 1: Merkmale wechseln"}

Setze zuerst den neuen Haken und nimm dann den alten weg. Mindestens ein Merkmal muss immer ausgewählt sein.

:::::

:::::collapsible{title="Tipp 2: Mit dem Zufall vergleichen"}

Wer bei zwei gleich großen Klassen nur rät, liegt etwa in der Hälfte der Fälle richtig. Welcher Versuch ist kaum besser?

:::::

::::protect{password="ki-3-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Mit den voreingestellten Werten nach 100 Durchläufen:

| Merkmale | Training | Test |
| --- | --- | --- |
| Tempo | 86 % | 94 % |
| Energie | 90 % | 72 % |
| Dauer | 57 % | 50 % |
| Tempo, Energie | 95 % | 89 % |

c) Die **Dauer** hilft nicht, das Modell rät damit nur. **Tempo** und **Energie** enthalten beide nützliche Hinweise. Dass „nur Tempo“ im Test etwas besser aussieht als beide zusammen, liegt an einem einzigen von 18 Liedern. Das ist kein sicherer Unterschied.

::::

::::snippet{#merken}

Ein Modell kann nur so gut sein wie seine **Merkmale**. Ein Merkmal, das nichts mit der Antwort zu tun hat, hilft nicht, auch nicht mit einem größeren Netz.

::::

## Wie groß muss das Netz sein?

Zimmerpflanzen gedeihen mit einer mittleren Menge Wasser und einer mittleren Menge Licht. Zu wenig schadet, zu viel auch.

::::snippet{#aufgabe}

**Standardaufgabe: Netzgröße und Lernrate**

a) Sieh dir das Punktbild an. Kann eine **gerade Linie** die beiden Klassen trennen?

b) Trainiere ohne Zwischenschicht („keine“) 100 Durchläufe. Was siehst du?

c) Vergleiche danach eine Zwischenschicht mit 2, 4 und 8 Neuronen, jeweils 100 Durchläufe. Protokolliere.

d) Stelle eine Zwischenschicht mit 8 Neuronen ein. Vergleiche nach **10 Durchläufen** die Lernraten 0,001, 0,1 und 1. Beschreibe die Unterschiede.

::::

<ki-trainingslabor id="ki-merkmale-einstellungen-pflanzen" titel="Trainingslabor: Zimmerpflanzen" datensatz="pflanzen" schichten="0" neuronen="4" lernrate="0.03" startwert="1"></ki-trainingslabor>

::textinput{id="ki-merkmale-einstellungen-deutung" placeholder="Meine Deutung: Ohne Zwischenschicht … Mit mehr Neuronen … Eine sehr große Lernrate …" height="140px"}

:::::collapsible{title="Tipp 1: zu b)"}

Achte auf die Form der Grenze zwischen den Hintergrundfarben.

:::::

:::::collapsible{title="Tipp 2: zu d)"}

Stell dir vor, du suchst mit verbundenen Augen den tiefsten Punkt einer Mulde. Was passiert mit winzigen Schritten? Was mit riesigen?

:::::

::::protect{password="ki-3-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Nein. Die gedeihenden Pflanzen liegen in der Mitte, die anderen ringsherum.

b) Ohne Zwischenschicht zieht das Netz nur eine gerade Grenze. Es erreicht 56 % im Training und 57 % im Test, kaum mehr als geraten. Weiteres Training hilft nicht.

c) Startwert 1, Lernrate 0,03, je 100 Durchläufe:

| Neuronen | Training | Test |
| --- | --- | --- |
| 2 | 94 % | 75 % |
| 4 | 100 % | 93 % |
| 8 | 100 % | 96 % |

Ab 4 Neuronen kann das Netz die Mitte umschließen.

d) Nach 10 Durchläufen mit 8 Neuronen: Bei 0,001 sind 69 % im Training richtig, das Netz lernt sehr langsam. Bei 0,1 sind es schon 97 %. Bei 1 sind es nur 56 %: Die Schritte sind so groß, dass das Netz immer wieder über gute Einstellungen hinausspringt.

::::

::::snippet{#merken}

- **Zu kleines Netz:** Es kann das Muster nicht darstellen. Trainings- **und** Testergebnis bleiben schlecht. Das heißt :t[Unteranpassung]{#unteranpassung}.
- **Zu kleine Lernrate:** Das Lernen dauert sehr lange.
- **Zu große Lernrate:** Das Lernen springt und findet oft keine gute Lösung.

::::

::::snippet{#challenge}

**Knobelaufgabe: Stört ein nutzloses Merkmal?**

Nimm bei den Pflanzen zusätzlich die **Topfhöhe** dazu. Sie hat in diesen Daten nichts mit dem Zustand zu tun.

a) Plane einen fairen Vergleich mit und ohne Topfhöhe. Benutze eine Zwischenschicht mit 8 Neuronen und die Lernrate 0,03.

b) Wiederhole ihn mit drei verschiedenen Startwerten. Warum ist das nötig?

c) Erkläre, wie ein nutzloses Merkmal schaden kann.

::::

::::protect{password="ki-3-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) und b) Ergebnisse nach 100 Durchläufen:

| Startwert | Test ohne Topfhöhe | Test mit Topfhöhe |
| --- | --- | --- |
| 1 | 96 % | 82 % |
| 2 | 96 % | 89 % |
| 3 | 93 % | 79 % |

Im Training sind es jedes Mal 100 %. Bei anderen Startwerten kann der Unterschied verschwinden: Mit Startwert 4 erreichen beide im Test 100 %.

Ein einzelner Startwert kann täuschen, weil Aufteilung und Anfangszahlen zufällig sind. Erst wenn sich ein Unterschied bei mehreren Startwerten zeigt, darf man ihm trauen.

c) Das Netz findet auch in zufälligen Werten scheinbare Muster, etwa „gedeihende Pflanzen im Training hatten eher hohe Töpfe“. Diese Muster stimmen nur für die Trainingsdaten.

::::

<!-- KLP EF: beschreiben die grundlegenden Funktionsweisen der Arten des maschinellen
     Lernens (A); beurteilen anhand vorgegebener Kriterien informatische Problemlösungen -->

---

## Selbsttest

::::multievent

**1. Was ist die wichtigste Regel beim Vergleichen von Versuchen?**

{r1{So lange klicken, bis das Ergebnis passt.}}

{r1{Möglichst viele Einstellungen zugleich ändern.}}

{r1{!Nur eine Sache verändern.}}

{h{Sonst weißt du nicht, woran der Unterschied liegt.}}

{H{Richtig.}}

**2. Ein Modell mit nur einem Merkmal liegt bei zwei gleich großen Klassen zu 50 Prozent richtig. Was heißt das?**

{r2{Es ist ein gutes Modell.}}

{r2{!Es ist nicht besser als Raten.}}

{r2{Es ist zur Hälfte fertig trainiert.}}

{h{Wie oft triffst du mit einer Münze?}}

{H{Richtig.}}

**3. Trainings- und Testergebnis sind beide schlecht, auch nach langem Training. Was hilft am ehesten?**

{r3{die Testdaten weglassen}}

{r3{!ein größeres Netz oder bessere Merkmale}}

{r3{die Testdaten zum Training dazunehmen}}

{h{Vielleicht kann das Netz das Muster gar nicht darstellen.}}

{H{Richtig. Das ist Unteranpassung.}}

**4. Woran erkennst du eine zu große Lernrate?**

{r4{!Das Ergebnis springt und wird nicht zuverlässig besser.}}

{r4{Die Datenpunkte verschwinden.}}

{r4{Das Netz lernt sehr langsam, aber stetig.}}

{h{Denke an die Mulde und riesige Schritte.}}

{H{Richtig.}}

**5. Was gehört in ein Versuchsprotokoll? (Mehrfachauswahl)**

{c5{!Startwert und Anzahl der Durchläufe}}

{c5{!die benutzten Merkmale}}

{c5{nur der beste Versuch}}

{c5{!Trainings- und Testergebnis}}

{h{Jemand anderes soll deinen Versuch wiederholen können.}}

{H{Richtig. Auch misslungene Versuche gehören hinein.}}

**6. Warum scheitert das Netz ohne Zwischenschicht bei den Pflanzen?**

{r6{Die Lernrate ist null.}}

{r6{!Es kann nur eine gerade Grenze ziehen.}}

{r6{Es hat zu wenige Pflanzen gesehen.}}

{h{Wo liegen die gedeihenden Pflanzen im Bild?}}

{H{Richtig.}}

::::
