---
name: Oberflächen und fremde Bibliotheken
index: 10
lang: de
permaid: java-gui
keywords:
  - java
  - qphase
  - lk
  - oberfläche
  - bibliothek
---

# Oberflächen und fremde Bibliotheken

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

## Worum geht es hier?

Knöpfe, Regler und Textfelder musst du nicht selbst erfinden. Andere haben sie längst programmiert und als :t[Klassenbibliothek]{#klassenbibliothek} veröffentlicht. Du musst nur herausfinden, wie man sie benutzt, und zwar **allein aus ihrer Dokumentation**.

Mit solchen Bausteinen baust du eine :t[grafische Oberfläche]{#grafische-oberflaeche}. Dabei begegnet dir eine Frage, die über gute und schlechte Entwürfe entscheidet: Welche Klasse darf was wissen?

:::snippet{#merken}
**Eine gute Oberfläche zeigt nur an und nimmt Eingaben entgegen. Gerechnet wird woanders.**
:::

## Für dieses Kapitel musst du …

- Klassen von anderen Klassen erben lassen und Methoden überschreiben ([Generalisierung und Spezialisierung](../01-vertiefte-objektorientierung/03-generalisierung-und-spezialisierung))
- Schnittstellen schreiben und erfüllen ([Schnittstellen](../01-vertiefte-objektorientierung/06-schnittstellen))
- Klassendiagramme lesen ([Implementationsdiagramme](../01-vertiefte-objektorientierung/01-implementationsdiagramme))
- Normalfälle und Grenzfälle testen ([Systematisch testen](../07-testen-und-laufzeit/01-systematisch-testen))

## Hier lernst du …

- eine unbekannte Klasse nur mit ihrer Dokumentation zu benutzen
- ein Fenster mit Bedienelementen aufzubauen
- auf Ereignisse zu reagieren, durch Überschreiben und mit eigenen Schnittstellen
- Oberfläche und Daten zu trennen und Schnittstellen zu dokumentieren
- Sonderfälle und Fehlermeldungen systematisch zu testen

## Die Lektionen

| Lektion | Darum geht es |
| --- | --- |
| [Dokumentation lesen](./01-dokumentation-lesen) | vom Klassennamen zum laufenden Programm |
| [Fenster und Bedienelemente](./02-fenster-und-bedienelemente) | Elemente auswählen, anordnen, entwerfen |
| [Auf Ereignisse reagieren](./03-auf-ereignisse-reagieren) | Wer ruft hier eigentlich wen auf? |
| [Oberfläche und Daten trennen](./04-oberflaeche-und-daten-trennen) | eine Logik, zwei Oberflächen |
| [Kleines Projekt: Rechnung teilen](./05-rechnung-teilen) | alles zusammen in einer Anwendung |
| [Rückblick](./06-rueckblick) | gemischte Aufgaben und Selbsttest |
| [Mach dein Ding](./07-mach-dein-ding) | eigene App, freiwillig |

Plane für die Lektionen 1 bis 5 etwa sechs Unterrichtsstunden ein. In jeder Lektion gibt es eine Basisaufgabe, eine Standardaufgabe und eine Knobelaufgabe. Du musst nicht alle drei bearbeiten.

:::alert{info}
**Zwei Bibliotheken.** Im Browser arbeitest du mit den Bedienelementen von [Scratch for Java](https://scratch4j.openpatch.org). Du brauchst dafür keine Vorkenntnisse. Die Bibliothek **Swing**, die zu Java gehört, läuft im Browser **nicht**. Dafür gibt es in Lektion 4 ein Projekt zum Herunterladen.
:::

<!--
Bezug zum Kernlehrplan (nur für Lehrkräfte, erscheint nicht im Hyperbook)
Quelle: Kernlehrplan Informatik SII NRW, 07.08.2026, Qualifikationsphase, Leistungskurs

| Kompetenzerwartung im Wortlaut | Lektion |
| --- | --- |
| implementieren Klassen und Schnittstellen in einer Programmiersprache auch unter Nutzung selbstrecherchierter Klassenbibliotheken (I) | 1, 2, 3, 4, 5 |
| modellieren objektorientierte Entwürfe mit Klassen, Schnittstellen und ihren Beziehungen (M) | 3, 4, 5 |
| dokumentieren Klassen und Schnittstellen (A) | 3, 4 |
| entwickeln Testanwendungen zum systematischen Prüfen der Funktionalität von Programmen auch unter Berücksichtigung von Sonderfällen und Fehlermeldungen (I) | 4, 5, 6 |

Zeitbedarf: etwa 6 Stunden (Lektionen 1 bis 5), dazu der Rückblick zum Üben.
Teile der grafischen Oberfläche sind vorgegeben, damit die Zeit für Entwurf
und Tests reicht.
-->
