---
title: Rückblick
index: 3
permaid: ki-gruppen-rueckblick
scripts:
  - /wc/ki-punktwolke.js
---

# Rückblick

## Das kann ich jetzt

- [ ] Ich kann Daten ohne Labels in sinnvolle Gruppen einteilen. ([Lektion 1](./01-gruppen-von-hand))
- [ ] Ich kann beschreiben, wie eine Maschine mit Mittelpunkten Gruppen findet. ([Lektion 2](./02-die-maschine-sucht-gruppen))
- [ ] Ich kann Gruppen deuten und sagen, was die Daten nicht verraten. ([Lektion 2](./02-die-maschine-sucht-gruppen))
- [ ] Ich kann überwachtes und unüberwachtes Lernen unterscheiden. ([Lektion 2](./02-die-maschine-sucht-gruppen))

## Gemischte Aufgaben

Eine Bibliothek zählt ohne Namen: Wie viele Bücher leiht jemand bei einem Besuch aus, und wie lange bleibt die Person? Daraus sind 13 Punkte entstanden.

::::snippet{#aufgabe}

**Basisaufgabe: Gruppen beschreiben**

a) Stelle die Anzahl der Gruppen auf 3 und lass das Verfahren mehrmals bis zum Ende laufen. Welche Einteilung überzeugt dich?

b) Beschreibe jede Gruppe in einem Satz und gib ihr einen Namen.

::::

<ki-punktwolke id="ki-gruppen-rueckblick-bibliothek" modus="kmeans" normiert k="2" punkte="1,55;2,70;1,85;3,60;2,48;9,12;11,8;8,15;12,10;10,18;7,10;9,62;11,75" x-min="0" x-max="14" y-min="0" y-max="100" x-label="ausgeliehene Bücher" y-label="Aufenthalt (min)"></ki-punktwolke>

:::::collapsible{title="Tipp"}

Achte auf die beiden Punkte oben rechts. Diese Personen bleiben lange **und** leihen viel aus.

:::::

::::protect{password="ki-4-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Überzeugend ist die Einteilung in fünf, sechs und zwei Punkte:

- **Lesen vor Ort:** wenige Bücher (1 bis 3), lange Besuche (48 bis 85 min). Fünf Punkte.
- **Schnell ausleihen:** viele Bücher (7 bis 12), kurze Besuche (8 bis 18 min). Sechs Punkte.
- **Beides:** viele Bücher (9 und 11) und lange Besuche (62 und 75 min). Zwei Punkte.

Andere Namen sind genauso gut. Bei manchen Startpunkten findet das Verfahren schlechtere Einteilungen.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Folgen einer Einteilung**

a) Die Bibliothek möchte Arbeitsplätze abschaffen, weil „die meisten Leute nur kurz bleiben“. Prüfe das mit den Daten.

b) Welche Angaben fehlen, um so eine Entscheidung zu treffen?

c) Jemand schlägt vor, die Namen der Personen mitzuspeichern, „vielleicht brauchen wir sie mal“. Nimm Stellung.

::::

::::protect{password="ki-4-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Sechs von 13 bleiben höchstens 18 Minuten. Sieben von 13 bleiben 48 Minuten oder länger. Die Behauptung stimmt für diese Daten nicht.

b) Zum Beispiel: Wann und wie lange wurde gezählt? Saßen die Leute an den Arbeitsplätzen oder standen sie an den Regalen? 13 Besuche sind außerdem sehr wenige.

c) Für die Frage nach Gruppen braucht man keine Namen. Wer Daten auf Vorrat sammelt, schafft ein Risiko ohne Nutzen. Mehr dazu in [Kapitel 7](../07-grenzen-und-datensicherheit).

::::

::::snippet{#challenge}

**Knobelaufgabe: Zwei Gruppen, zwei Antworten**

Stelle die Anzahl auf 2 und probiere den Schalter *Merkmale normieren* aus.

a) Lass das Verfahren ohne Normieren mehrmals laufen. Wohin kommen die beiden Punkte oben rechts?

b) Schalte das Normieren ein und starte wieder mehrmals. Was ändert sich?

c) Erkläre den Unterschied mit der Größe der Zahlen auf den beiden Achsen.

::::

::::protect{password="ki-4-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Immer zu den Personen, die lange bleiben.

b) Jetzt kommen sie mal zu den Langbleibenden, mal zu den Vielausleihenden. Es hängt vom Start ab.

c) Die Minuten reichen bis 85, die Bücher nur bis 12. Ohne Normieren bestimmen die Minuten fast allein den Abstand. Mit Normieren zählen beide Merkmale etwa gleich viel. Die beiden Punkte sind dann der einen Gruppe durch die Besuchsdauer ähnlich und der anderen durch die Bücher. Eine eindeutige Antwort gibt es nicht.

::::

---

## Selbsttest

::::multievent

**1. Wozu gehört Clusterbildung?**

{r1{zum überwachten Lernen}}

{r1{!zum unüberwachten Lernen}}

{r1{zu den festen Regeln}}

{h{Gibt es Labels?}}

{H{Richtig.}}

**2. Ein System soll neue E-Mails als Spam erkennen und hat 5000 markierte Beispiele. Welche Art zu lernen passt?**

{r2{!überwachtes Lernen}}

{r2{unüberwachtes Lernen}}

{h{Markiert heißt: mit Label.}}

{H{Richtig.}}

**3. Drei Mittelpunkte, 15 Punkte, jede Gruppe gleich groß. Wie viele Punkte hat jede Gruppe? {z{5}}**

{h{Teile gerecht auf.}}

{H{Richtig.}}

**4. Du verlangst vier Gruppen, obwohl die Daten nur drei haben. Was tut das Verfahren?**

{r4{Es bildet nur drei Gruppen.}}

{r4{Es meldet einen Fehler.}}

{r4{!Es teilt trotzdem in vier Gruppen.}}

{h{Wer entscheidet über die Anzahl?}}

{H{Richtig.}}

**5. Was verraten die Bibliotheksdaten **nicht**? (Mehrfachauswahl)**

{c5{!wer die Personen sind}}

{c5{!warum die Personen kommen}}

{c5{wie lange die Besuche dauern}}

{c5{wie viele Bücher ausgeliehen werden}}

{h{Sieh dir die Achsen an.}}

{H{Richtig.}}

::::
