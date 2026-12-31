---
name: Graphen
index: 5
lang: de
permaid: java-graph
keywords:
  - java
  - qphase
  - lk
  - graph
---

# Graphen

![Inseln, die durch Brücken und Wege verbunden sind. Eine Figur mit Rucksack und Karte plant ihren Weg.](/images/lernpfade/graphen.jpg "KI-generiertes Bild (OpenAI Codex)")

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

## Worum geht es hier?

Welcher Bus bringt dich am schnellsten zur Schule? Über wie viele Ecken kennst du jemanden? Wie findet eine Spielfigur aus dem Labyrinth? Hinter all diesen Fragen steckt dieselbe Struktur: Dinge und ihre Verbindungen. In der Informatik heißt sie :t[Graph]{#graph}.

In diesem Kapitel beschreibst du Netze als Graphen, durchsuchst sie und berechnest kürzeste Wege.

## Für dieses Kapitel musst du …

- Bäume und ihre Fachbegriffe kennen ([Baumstrukturen](../baumstrukturen))
- mit [Listen](../../04-lineare-datenstrukturen/liste), [Stapeln](../../04-lineare-datenstrukturen/stapel) und [Warteschlangen](../../04-lineare-datenstrukturen/warteschlange) umgehen
- rekursive Methoden lesen und schreiben ([Rekursion](../../03-rekursion-und-problemloesestrategien/01-rekursion))
- die Idee des [Backtrackings](../../03-rekursion-und-problemloesestrategien/03-backtracking) kennen
- [zweidimensionale Felder](../../02-felder-referenzen-generik/01-zweidimensionale-felder) durchlaufen

## Hier lernst du …

- Netze als gerichtete, ungerichtete und gewichtete Graphen zu modellieren
- einen Graphen als Zeichnung, Adjazenzmatrix und Adjazenzliste darzustellen
- mit den Klassen `Graph`, `Vertex` und `Edge` zu programmieren
- Graphen mit Breitensuche und Tiefensuche zu durchlaufen
- kürzeste Wege mit dem Algorithmus von Dijkstra zu berechnen
- Operationen eines Graphen selbst zu implementieren und ihren Aufwand zu beurteilen

## Die Lektionen

| Lektion | Darum geht es |
| --- | --- |
| [Netze modellieren](./01-netze-modellieren) | Knoten, Kanten, Gewichte, Richtungen |
| [Darstellungen](./02-darstellungen) | Zeichnung, Matrix und Liste |
| [Die Klasse Graph](./03-klasse-graph) | Dokumentation lesen, Graphen in Java aufbauen |
| [Breitensuche](./04-breitensuche) | Ring für Ring, mit einer Schlange |
| [Tiefensuche](./05-tiefensuche) | so weit wie möglich, dann zurück |
| [Kürzeste Wege](./06-kuerzeste-wege) | der Algorithmus von Dijkstra |
| [Selbst implementieren](./07-selbst-implementieren) | eigene Graphklasse, Aufwand beurteilen |
| [Rückblick](./08-rueckblick) | gemischte Aufgaben und Selbsttest |
| [Mach dein Ding](./09-mach-dein-ding) | eigenes Projekt, freiwillig |

Jede Lektion enthält eine **Basisaufgabe** mit gestuften Tipps, eine **Standardaufgabe** und eine offene **Knobelaufgabe**. Du musst nicht alle bearbeiten.

:::snippet{#merken}
**Unser Begleiter ist das Busnetz von Graphenau**, einer erfundenen Stadt. Du triffst es in jeder Lektion wieder. So kannst du die Verfahren an demselben Netz vergleichen.
:::

<!--
Bezug zum Kernlehrplan (nur für Lehrkräfte, erscheint nicht im Hyperbook)
Quelle: Kernlehrplan Informatik SII NRW, 07.08.2026, Qualifikationsphase, Leistungskurs

| Kompetenzerwartung | Lektion |
| --- | --- |
| stellen Datenstrukturen grafisch dar und erläutern ihren Aufbau (DI) | 1, 2, 8 |
| entwickeln Algorithmen auch unter Nutzung informatischer Problemlösestrategien (M) | 4, 5, 6, 7 |
| implementieren Algorithmen in einer Programmiersprache auch unter Verwendung von Datenstrukturen (ein- oder mehrdimensionales Feld, Stapel, Schlange, Liste, Baum, Graph) (I) | 2, 3, 4, 5, 6 |
| erläutern Operationen dynamischer Datenstrukturen (Stapel, Schlange, Liste, Baum, Graph) (A) | 3, 7, 8 |
| implementieren Operationen dynamischer Datenstrukturen (I) | 7 |
| beurteilen Algorithmen unter Berücksichtigung des Speicherbedarfs und der Zahl der Operationen (A) | 2, 5, 6, 7, 8 |

Zeitbedarf: etwa 17 Stunden, davon 7 für das Modellieren (Lektionen 1 bis 3)
und 10 für die Algorithmen (Lektionen 4 bis 8). Das Projekt ist freiwillig.

Reihenfolge der Nachbarn: Im graph-labor und in allen Aufgaben alphabetisch.
Graph.getNeighbours liefert die Reihenfolge, in der die Kanten eingefügt wurden.
In den Programmen sind die Kanten deshalb alphabetisch eingefügt (A-B, A-C,
B-C, ...), dann stimmen beide Reihenfolgen überein.
-->
