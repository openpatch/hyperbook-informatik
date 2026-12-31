---
title: "Rückblick: Drei Arten zu lernen"
index: 3
permaid: ki-belohnung-rueckblick
scripts:
  - /wc/card-matching.js
---

# Rückblick: Drei Arten zu lernen

## Das kann ich jetzt

- [ ] Ich kann die Gewinnstrategie von NIM erklären. ([Lektion 1](./01-nim-spielen))
- [ ] Ich kann beschreiben, wie eine Maschine durch Belohnung und Bestrafung lernt. ([Lektion 2](./02-die-maschine-lernt))
- [ ] Ich kann Zustand, Aktion und Belohnung an einem Beispiel benennen. ([Lektion 2](./02-die-maschine-lernt))
- [ ] Ich kann überwachtes, unüberwachtes und bestärkendes Lernen vergleichen. (diese Seite)

## Die drei Arten im Vergleich

::::snippet{#definition}

| | überwacht (Weg A) | unüberwacht (Weg B) | bestärkend (Weg C) |
| --- | --- | --- | --- |
| **Was bekommt die Maschine?** | Beispiele mit Label | Beispiele ohne Label | Rückmeldung auf ihr Handeln |
| **Was lernt sie?** | die Antwort für neue Fälle | Gruppen und Auffälligkeiten | ein Verhalten, das Belohnung bringt |
| **Woran misst man den Erfolg?** | Fehler auf Testdaten | Sind die Gruppen klar und sinnvoll? | Wie viel Belohnung sammelt sie? |
| **Dein Beispiel** | Entscheidungsbaum, neuronales Netz | Spielstile, Bibliothek | NIM |

::::

::::snippet{#aufgabe}

**Basisaufgabe: Karten verbinden**

Ziehe jede Karte auf ihre passende Partnerkarte.

::::

<card-matching id="ki-belohnung-rueckblick-karten" pairs='[{"blue":"text:Fotos mit Namen der Vogelart","orange":"text:überwacht"},{"blue":"text:Einkäufe ohne Vorgabe gruppieren","orange":"text:unüberwacht"},{"blue":"text:Roboterarm übt mit Punkten das Greifen","orange":"text:bestärkend"}]'></card-matching>

:::::collapsible{title="Am Handy oder mit der Tastatur? Hier ist dieselbe Aufgabe zum Ankreuzen"}

::::multievent{id="ki-belohnung-rueckblick-ankreuzen"}

**Fotos mit Namen der Vogelart**

{r1{!überwacht}} {r1{unüberwacht}} {r1{bestärkend}}

**Einkäufe ohne Vorgabe gruppieren**

{r2{überwacht}} {r2{!unüberwacht}} {r2{bestärkend}}

**Ein Roboterarm übt mit Punkten das Greifen**

{r3{überwacht}} {r3{unüberwacht}} {r3{!bestärkend}}

{h{Suche nach Labels, Gruppen oder Punkten.}}

{H{Richtig.}}

::::

:::::

:::::collapsible{title="Tipp"}

Suche in jeder Beschreibung nach einem **Label**, nach **Gruppen** oder nach **Punkten** für das Handeln.

:::::

::::snippet{#aufgabe}

**Vorhersage prüfen:** In [Kapitel 1](../01-was-ist-ki/02-erkennen-oder-erzeugen) hast du drei Beispiele den Wegen A, B und C zugeordnet: Roboter mit Ball, Pflanzen-App, Museum. Vergleiche deine Vermutung mit deinem heutigen Wissen.

::::

::::protect{password="ki-5-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Vogelfotos mit Namen: **überwacht**. Einkäufe gruppieren: **unüberwacht**. Roboterarm mit Punkten: **bestärkend**.

Zu Kapitel 1: Der Roboter lernt das Balancieren **bestärkend** (Weg C), zum Beispiel mit Punkten für jede Sekunde, die der Ball oben bleibt. Die Pflanzen-App lernt **überwacht** (Weg A). Das Museum sucht Gruppen, also **unüberwacht** (Weg B).

::::

::::snippet{#aufgabe}

**Standardaufgabe: Drei Wege für eine Aufgabe**

Ein Verein möchte eine Schach-App für Kinder entwickeln. Beschreibe je eine Funktion der App, die

a) mit überwachtem Lernen,

b) mit unüberwachtem Lernen,

c) mit bestärkendem Lernen

entstehen könnte. Nenne jedes Mal, welche Daten oder welche Belohnung man braucht.

::::

:::::collapsible{title="Tipp"}

Denke an Stellungen, die Fachleute bewertet haben, an die Spielweise vieler Kinder und an einen Computergegner.

:::::

::::protect{password="ki-5-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Eine mögliche Lösung:

a) Die App schätzt ein, wie schwierig eine Schachaufgabe ist. Daten: Aufgaben, bei denen Trainerinnen „leicht“, „mittel“ oder „schwer“ notiert haben.

b) Die App findet Gruppen von Spielweisen, um passende Übungen anzubieten. Daten: anonyme Merkmale der Partien, etwa Bedenkzeit und Zahl der Angriffe.

c) Ein Computergegner lernt das Spielen, indem er gegen sich selbst antritt. Belohnung für gewonnene Partien, Bestrafung für verlorene.

::::

::::snippet{#challenge}

**Knobelaufgabe: Belohnung mit Nebenwirkung**

Eine Video-Plattform lässt ein System lernen, welche Videos es vorschlägt. Belohnt wird jede Minute, die jemand zuschaut.

a) Benenne Zustand, Aktion und Belohnung.

b) Welches Verhalten könnte das System lernen, das niemand ausdrücklich gewollt hat?

c) Entwirf eine bessere Belohnung. Welchen neuen Nachteil hat sie?

::::

::::protect{password="ki-5-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zustand: was gerade und zuletzt angesehen wurde. Aktion: welches Video als Nächstes vorgeschlagen wird. Belohnung: die Zeit, die jemand zuschaut.

b) Es könnte immer reißerischere Videos vorschlagen oder solche, die spätabends wach halten, weil das die Zeit verlängert. Das System verfolgt keine böse Absicht. Es tut genau das, was belohnt wird.

c) Zum Beispiel eine Belohnung, wenn Menschen später angeben, dass sich das Video gelohnt hat. Nachteil: Viele antworten nicht, und die Antworten müssen gespeichert werden.

::::

<!-- KLP EF: beschreiben die grundlegenden Funktionsweisen der Arten des maschinellen
     Lernens (A) -->

---

## Selbsttest

::::multievent

**1. Eine Maschine bekommt Röntgenbilder und zu jedem den Befund. Wie lernt sie?**

{r1{bestärkend}}

{r1{!überwacht}}

{r1{unüberwacht}}

{h{Der Befund ist die richtige Antwort.}}

{H{Richtig.}}

**2. Ein Laufroboter bekommt Punkte für jeden Meter ohne Sturz. Wie lernt er?**

{r2{unüberwacht}}

{r2{überwacht}}

{r2{!bestärkend}}

{h{Punkte für das Handeln.}}

{H{Richtig.}}

**3. Ein Programm teilt tausend Zeitungsartikel in Themengruppen ein, die niemand vorgegeben hat. Wie lernt es?**

{r3{bestärkend}}

{r3{!unüberwacht}}

{r3{überwacht}}

{h{Gibt es Labels oder Punkte?}}

{H{Richtig.}}

**4. Welche Aussagen stimmen? (Mehrfachauswahl)**

{c4{!Beim überwachten Lernen misst man Fehler auf Testdaten.}}

{c4{Beim bestärkenden Lernen braucht jeder Spielstand ein Label.}}

{c4{Beim unüberwachten Lernen sitzt niemand am Computer.}}

{c4{!Beim bestärkenden Lernen probiert die Maschine Verhalten aus.}}

{h{Vergleiche mit der Tabelle.}}

{H{Richtig.}}

**5. Zustand, Aktion und Belohnung gehören zum {t{bestärkenden}} Lernen.**

{h{Es stärkt Verhalten, das Erfolg hat.}}

{H{Richtig.}}

**6. Bei NIM liegen 6 Hölzer. Wie viele nimmst du? {z{2}}**

{h{Es sollen 4 übrig bleiben.}}

{H{Richtig.}}

::::
