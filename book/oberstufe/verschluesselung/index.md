---
name: Verschlüsselung
index: 6
lang: de
permaid: krypto
keywords:
  - verschlüsselung
  - kryptologie
  - datensicherheit
  - qphase
---

# Verschlüsselung

![Zwei Menschen an gegenüberliegenden Ufern, zwischen ihnen fährt eine Truhe mit zwei Schlössern auf einem Boot, eine Eule schaut zu.](/images/lernpfade/verschluesselung.jpg "KI-generiertes Bild (OpenAI Codex)")

## Worum geht es hier?

Du schreibst eine Nachricht, und unterwegs kommt sie an vielen fremden Geräten vorbei. Trotzdem soll nur eine Person sie lesen können. In diesem Lernpfad findest du heraus, wie das geht. Du beginnst mit einer Geheimschrift, die du in Minuten knackst, und kommst zu der Frage, wie zwei Fremde vor aller Augen ein gemeinsames Geheimnis vereinbaren.

Am Ende kannst du begründen, **welche Verschlüsselung zu welchem Zweck passt**. Die Mathematik dahinter ist hier nur ein freiwilliger Ausflug.

## Wie du mit diesem Lernpfad arbeitest

:::snippet{#merken}
- **Werkbank und Schlüsseltausch** laufen direkt im Browser. Dein Stand wird auf diesem Gerät gespeichert.
- **Erst vorhersagen, dann ausprobieren.** Viele Aufgaben fragen zuerst nach deiner Vermutung.
- Jede Lektion hat eine **Basisaufgabe**, eine **Standardaufgabe** und eine **Knobelaufgabe**. Du musst nicht alle drei bearbeiten.
- **Tipps** sind gestuft. Öffne immer nur den nächsten.
- **Lösungen** sind geschützt. Alle Passwörter stehen auf der Seite [Lösungspasswörter](/loesungen).
- Jede Lektion endet mit einem **Selbsttest**.
:::

:::alert{warn}
**Spielzeug, kein Schutz.** Alle Verfahren, die du hier selbst ausprobierst oder programmierst, sind absichtlich einfach und **nicht sicher**. Schütze damit nie echte Daten. Echte Anwendungen nutzen geprüfte Bibliotheken.
:::

## Die Kapitel

| Kapitel | Darum geht es |
| --- | --- |
| [1 Geheime Nachrichten](./01-geheime-nachrichten) | Klartext, Schlüssel, Geheimtext und zwei Angriffe |
| [2 Symmetrische Verschlüsselung](./02-symmetrische-verschluesselung) | ein gemeinsamer Schlüssel, vom Schlüsselwort zu modernen Verfahren |
| [3 Schlüsselaustausch](./03-schluesselaustausch) | ein Geheimnis vereinbaren, während jemand zuhört |
| [4 Asymmetrische Verschlüsselung](./04-asymmetrische-verschluesselung) | ein öffentlicher und ein privater Schlüssel |
| [5 Beides kombiniert](./05-beides-kombiniert) | Messenger, Webseiten und die Frage, wem ein Schlüssel gehört |
| [6 Einsatzbereiche](./06-einsatzbereiche) | Verfahren vergleichen, im Leistungskurs auch beurteilen |
| [7 Rückblick](./07-rueckblick) | gemischte Aufgaben über alle Kapitel |
| [Mach dein Ding](./08-mach-dein-ding) | freiwillige Mini-Projekte |

## Was du schon können solltest

Für die meisten Aufgaben brauchst du **keine Programmierkenntnisse**. Einige Knobelaufgaben nutzen Java mit Feldern und Methoden aus den [Grundlagen](/oberstufe/oop/01-grundlagen).

Die drei Schutzziele Vertraulichkeit, Integrität und Verfügbarkeit stehen in der Lektion [Datensicherheit](/oberstufe/datenbanken/08-datenschutz-und-datensicherheit/02-datensicherheit). Caesar und Vigenère als Java-Klassen programmierst du im Projekt [Messenger](/projekte/messenger/feature-verschluesselung).

<!--
Bezug zum Kernlehrplan (nur für Lehrkräfte, erscheint nicht im Hyperbook)
Quelle: Kernlehrplan Informatik SII NRW, 07.08.2026

| Kompetenzerwartung | Kurs | Kapitel |
| --- | --- | --- |
| erläutern Einsatzbereiche der symmetrischen und der asymmetrischen Verschlüsselung (A) | GK | 2, 4, 5, 6.1, 7 |
| beurteilen Einsatzbereiche der symmetrischen und der asymmetrischen Verschlüsselung (A) | LK | 5, 6.2, 7 |
| beurteilen Fallbeispiele auf Grundlage der Grundprinzipien der Datensicherheit und des Datenschutzes (A) | GK und LK | 5.2, 6.1, 6.2, 7 |

Verlangt sind Idee und Einsatzbereiche, nicht die Mathematik eines asymmetrischen
Verfahrens. RSA (4.2) und die Zahlenversion des Schlüsselaustauschs (3) sind Vertiefung.

Zeit: Der Kern umfasst etwa sechs Stunden (Kapitel 1 bis 3, 4.1, 5.1 mit 5.2, 6.1), im LK
kommt 6.2 dazu. Kürzere Fassung mit etwa vier Stunden: in Kapitel 1 nur den Caesar-Angriff,
in Kapitel 2 ohne Java, in Kapitel 3 nur das Farbmodell.
Die fünf Grundprinzipien des Datenschutzes werden im Lernpfad Datenbanken, Kapitel 8, eingeführt.
-->
