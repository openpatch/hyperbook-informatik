---
name: Programmieren mit KI
index: 10
lang: de
permaid: java-ki
keywords:
  - java
  - ef
  - ki
  - prompt
---

# Programmieren mit KI

## Worum geht es hier?

Ein :t[generatives]{#generative-ki} KI-System schreibt dir in Sekunden eine Java-Methode. Sie sieht ordentlich aus, ist kommentiert und lässt sich oft sofort starten. Ob sie das **Richtige** tut, weißt du damit noch nicht.

In diesem Kapitel lernst du, wie du gute :t[Prompts]{#prompt} für Quellcode schreibst und wie du die Antwort prüfst.

:::snippet{#merken}
**Ein Prompt ist erst fertig, wenn das Ergebnis geprüft ist.**
:::

## Für dieses Kapitel musst du …

- Methoden mit Parametern und Rückgabewert schreiben ([Kapitel 4](../04-methoden-und-modularisierung))
- Felder mit einer Schleife durchlaufen ([Kapitel 5](../05-felder))
- Testklassen starten und lesen können ([Rückgabewerte](../04-methoden-und-modularisierung/02-rueckgabewerte))
- Klassen und Objekte kennen ([Kapitel 6](../06-objektorientierung))
- einen Algorithmus an einem Beispiel durchspielen ([Kapitel 7](../07-algorithmen-suchen-und-sortieren))

## Hier lernst du …

- Prompts mit Ziel, Vorgaben, Beispielen, Einschränkungen und Ausgabeform zu formulieren
- erzeugten Code zu lesen und mit eigenen Tests zu prüfen
- Fehler einzugrenzen und gezielt nachbessern zu lassen
- deine KI-Nutzung nachvollziehbar zu dokumentieren
- Möglichkeiten und Grenzen eines KI-Systems beim Programmieren zu erläutern

## Die Lektionen

| Lektion | Darum geht es | Kern |
| --- | --- | --- |
| [Gute Prompts](./01-gute-prompts) | fünf Bausteine für einen klaren Auftrag | ja |
| [Code lesen und testen](./02-code-lesen-und-testen) | erst vorhersagen, dann testen | ja |
| [Fehler finden und nachbessern](./03-fehler-finden-und-nachbessern) | typische Fehler, Ursache, zweiter Prompt | ja |
| [Nutzung dokumentieren](./04-nutzung-dokumentieren) | Protokoll, Eigenleistung, Grenzen | kurz |
| [Rückblick](./05-rueckblick) | gemischte Aufgaben und Selbsttest | zum Üben |
| [Mach dein Ding](./06-mach-dein-ding) | eigenes kleines Werkzeug | freiwillig |

Der Kern dauert etwa zwei Stunden, wenn du je Lektion **eine** Aufgabe auswählst. Basisaufgabe, Standardaufgabe und Knobelaufgabe sind verschieden schwer. Später kannst du hier jederzeit nachschlagen.

:::alert{info}
**Du brauchst keinen Chatbot.** Alle KI-Antworten in diesem Kapitel haben wir selbst geschrieben. Sie zeigen, wie eine Antwort aussehen **könnte**. Es sind keine echten Ausgaben eines bestimmten Systems. Manche sind richtig, manche nicht. Das herauszufinden ist deine Aufgabe.

Wenn ihr im Unterricht einen Chatbot ausprobiert, nehmt **AIS.chat** und klärt vorher mit eurer Lehrkraft, wofür.
:::

<!--
Bezug zum Kernlehrplan (nur für Lehrkräfte, erscheint nicht im Hyperbook)
Quelle: Kernlehrplan Informatik SII NRW, 07.08.2026, Einführungsphase

| Kompetenzerwartung | Lektion |
| --- | --- |
| formulieren Prompts für ein generatives KI-System bei der Entwicklung von Quellcodes | 1, 3, 5 |
| testen Programme anhand von Beispielen auch unter Berücksichtigung von Fehlermeldungen (I) | 2, 3, 5 |
| erläutern Möglichkeiten zur reflektierten Nutzung von generativen KI-Systemen | 4, 5, 6 |
| erläutern Möglichkeiten und Grenzen eines KI-Systems bei der Lösung von informatischen Problemstellungen (A) | 3, 4, 5 |

Zeitbedarf: etwa 2 Stunden für den Kern (Lektionen 1 bis 3, Lektion 4 in Auszügen).
-->
