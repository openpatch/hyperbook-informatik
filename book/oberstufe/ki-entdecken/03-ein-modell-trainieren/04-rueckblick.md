---
title: Rückblick
index: 4
permaid: ki-modell-rueckblick
scripts:
  - /wc/ki-trainingslabor.js
---

# Rückblick

## Das kann ich jetzt

- [ ] Ich kann ein neuronales Netz als Werkzeug trainieren und sein Ergebnis ablesen. ([Lektion 1](./01-das-erste-training))
- [ ] Ich kann Versuche planen, bei denen sich nur eine Sache ändert, und sie protokollieren. ([Lektion 2](./02-merkmale-und-einstellungen))
- [ ] Ich kann beurteilen, ob ein Merkmal dem Modell hilft. ([Lektion 2](./02-merkmale-und-einstellungen))
- [ ] Ich kann Über- und Unteranpassung an Trainings- und Testergebnis unterscheiden. ([Lektion 3](./03-zu-viel-gelernt))

## Gemischte Aufgaben

In der Sporthalle liegen Tischtennisbälle, Golfbälle und Tennisbälle durcheinander. Eine Sortiermaschine misst Durchmesser, Gewicht und wie hoch ein Ball zurückspringt.

::::snippet{#aufgabe}

**Basisaufgabe: So wenig messen wie möglich**

Jede Messung kostet Geld. Die Maschine soll mit **einem** Merkmal auskommen.

a) Sage voraus, welches Merkmal allein genügt. Klappe dazu *Daten ansehen* auf.

b) Prüfe deine Vorhersage. Trainiere jeweils 100 Durchläufe und protokolliere.

::::

<ki-trainingslabor id="ki-modell-rueckblick-baelle" titel="Trainingslabor: Bälle sortieren" datensatz="baelle" merkmale="1" schichten="1" neuronen="4" lernrate="0.01" startwert="2"></ki-trainingslabor>

:::::collapsible{title="Tipp"}

Vergleiche die Durchmesser von Tischtennis- und Golfbällen. Vergleiche dann ihre Gewichte.

:::::

::::protect{password="ki-3-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Nach 100 Durchläufen (Startwert 2):

| Merkmal | Training | Test |
| --- | --- | --- |
| Durchmesser | 92 % | 83 % |
| Gewicht | 100 % | 100 % |
| Sprunghöhe | 78 % | 71 % |

Das **Gewicht** genügt. Tischtennis- und Golfbälle sind fast gleich groß und springen ähnlich hoch, aber ein Golfball ist viel schwerer.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Ein Protokoll beurteilen**

Eine Gruppe hat zum Wetterdatensatz notiert:

| Nr. | Netz | Lernrate | Startwert | Durchläufe | Training | Test |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | keine | 0,03 | 1 | 100 | 79 % | 77 % |
| 2 | 2 × 16 | 0,1 | 3 | 1000 | 100 % | 68 % |

Sie schreibt: „Das große Netz ist besser. Es hat 100 Prozent.“

a) Nenne zwei Gründe, warum die beiden Versuche nicht fair verglichen wurden.

b) Beurteile die Schlussfolgerung.

c) Formuliere einen besseren Versuchsplan.

::::

::::protect{password="ki-3-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es wurden mehrere Dinge zugleich verändert: Netzgröße, Lernrate, Startwert und Durchläufe. Außerdem gehören zu verschiedenen Startwerten verschiedene Testdaten.

b) Die Schlussfolgerung ist falsch begründet. 100 % gelten nur für das Training. Im Test ist das große Netz schlechter (68 % statt 77 %). Der Abstand von 32 Prozentpunkten zwischen Training und Test spricht für Überanpassung.

c) Zum Beispiel: gleicher Startwert, gleiche Lernrate, gleiche Durchläufe, nur die Netzgröße ändert sich. Das Ganze mit mindestens drei Startwerten wiederholen und die Testergebnisse vergleichen.

::::

::::snippet{#challenge}

**Knobelaufgabe: Der verschwundene Ball**

Eines Tages rollt ein **Squashball** auf das Band. Er misst etwa 40 mm und wiegt etwa 24 g.

a) Was wird das Modell mit dem Merkmal Gewicht antworten? Prüfe es mit *Neues Beispiel vorhersagen*.

b) Warum kann das Modell nicht „kenne ich nicht“ sagen?

c) Wie würdest du die Maschine verbessern?

::::

::::protect{password="ki-3-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Das Modell nennt Tischtennisball oder Golfball, denn 24 g liegt zwischen beiden. Je nach Einstellung wirkt es dabei unterschiedlich sicher.

b) Es kennt nur die drei Klassen aus dem Training und muss eine davon wählen.

c) Zum Beispiel Squashbälle in die Trainingsdaten aufnehmen und eine vierte Klasse einführen. Oder: Liegt das Gewicht zwischen etwa 10 g und 35 g, sortiert eine feste Regel den Ball in eine Kiste „Bitte ansehen“. Regeln und gelernte Modelle lassen sich gut verbinden.

::::

---

## Selbsttest

::::multievent

**1. Welche Angabe gehört **nicht** zu den Merkmalen eines Balls?**

{r1{Gewicht}}

{r1{!Tennisball}}

{r1{Durchmesser}}

{h{Was soll die Maschine herausfinden?}}

{H{Richtig. Das ist die Klasse.}}

**2. Du willst wissen, ob mehr Neuronen helfen. Was änderst du?**

{r2{Neuronen und Startwert}}

{r2{Neuronen und Lernrate}}

{r2{!nur die Anzahl der Neuronen}}

{h{Eine Sache!}}

{H{Richtig.}}

**3. Welches Ergebnis ist das beste für neue Fälle?**

{r3{!Training 91 Prozent, Test 89 Prozent}}

{r3{Training 60 Prozent, Test 61 Prozent}}

{r3{Training 100 Prozent, Test 70 Prozent}}

{h{Das Testergebnis entscheidet.}}

{H{Richtig.}}

**4. Das Netz bekommt ein Beispiel einer Klasse, die im Training nie vorkam. Was passiert?**

{r4{Es erfindet eine neue Klasse.}}

{r4{!Es nennt trotzdem eine der bekannten Klassen.}}

{r4{Es meldet sich und fragt nach.}}

{h{Denke an den Squashball.}}

{H{Richtig.}}

**5. Sind Trainings- und Testergebnis beide schlecht, spricht man von {t{Unteranpassung}}.**

{h{Das Gegenteil von Überanpassung.}}

{H{Richtig.}}

**6. Was bedeutet ein Durchlauf?**

{r6{!Das Netz hat jedes Trainingsbeispiel einmal benutzt.}}

{r6{Ein Trainingsbeispiel wurde benutzt.}}

{r6{Das Netz wurde einmal getestet.}}

{h{Es geht um alle Trainingsbeispiele.}}

{H{Richtig.}}

::::
