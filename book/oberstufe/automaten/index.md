---
name: Automaten und formale Sprachen
index: 5
lang: de
permaid: automaten
keywords:
  - automaten
  - qphase
---

# Automaten und formale Sprachen

![Eine Spielzeugeisenbahn fährt über Schienen zwischen runden Stationen. Die letzte Station hat einen doppelten Ring, daneben steht ein Tellerstapel.](/images/lernpfade/automaten.jpg "KI-generiertes Bild (OpenAI Codex)")

## Worum geht es hier?

Ein Drehkreuz, eine Getränkekasse und die Prüfung einer Postleitzahl haben etwas gemeinsam: Eine kleine Maschine liest Zeichen für Zeichen und merkt sich dabei nur, in welchem **Zustand** sie gerade ist. In diesem Lernpfad baust du solche Maschinen. Du beschreibst Sprachen mit Automaten und mit Regeln und findest heraus, warum beides oft dasselbe leistet.

Am Ende kannst du begründen, **was eine Maschine mit endlich vielen Zuständen erkennt und was nicht**. Im Leistungskurs gibst du ihr zusätzlich einen Speicher und findest auch dessen Grenze.

## Wie du mit diesem Lernpfad arbeitest

:::snippet{#merken}
- **Automaten, Grammatiken und Ausdrücke** probierst du direkt im Browser aus. Dein Stand wird auf diesem Gerät gespeichert.
- **Erst vorhersagen, dann ausprobieren.** Viele Aufgaben fragen zuerst nach deiner Vermutung.
- Jede Lektion hat eine **Basisaufgabe**, eine **Standardaufgabe** und eine **Knobelaufgabe**. Du musst nicht alle drei bearbeiten.
- **Tipps** sind gestuft. Öffne immer nur den nächsten.
- **Lösungen** sind geschützt. Alle Passwörter stehen auf der Seite [Lösungspasswörter](/loesungen).
- Jede Lektion endet mit einem **Selbsttest**.
:::

:::alert{info}
**Bestandene Testwörter sind kein Beweis.** Das Labor prüft nur die Wörter in der Liste. Zu jeder Lösung gehört deshalb eine Begründung, warum sie für **alle** Wörter stimmt.
:::

## Die Kapitel

| Kapitel | Darum geht es | Kurs |
| --- | --- | --- |
| [1 Zustände und Übergänge](./01-zustaende-und-uebergaenge) | deterministische endliche Automaten als Diagramm, Tabelle und Java-Programm | GK und LK |
| [2 Automaten entwickeln](./02-automaten-entwickeln) | Sprachen ermitteln, Automaten entwerfen und bewerten | GK und LK |
| [3 Nichtdeterministische Automaten](./03-nichtdeterministische-automaten) | mehrere Wege gleichzeitig | GK und LK |
| [4 Reguläre Grammatiken](./04-regulaere-grammatiken) | Wörter mit Regeln erzeugen | GK und LK |
| [5 Automat und Grammatik](./05-automat-und-grammatik) | vom Automaten zur Grammatik und zurück | GK und LK |
| [6 Grenzen und kontextfreie Grammatiken](./06-grenzen-und-kontextfreie-grammatiken) | warum endliche Automaten nicht zählen können | GK und LK |
| [7 Reguläre Ausdrücke](./07-regulaere-ausdruecke) | Suchmuster entwickeln und prüfen | nur LK |
| [8 Kellerautomaten](./08-kellerautomaten) | ein Automat mit Speicher und seine Grenze | nur LK |
| [9 Rückblick und Referenz](./09-rueckblick-und-referenz) | gemischte Aufgaben, alle Festlegungen, freie Labore | GK und LK |
| [Mach dein Ding](./10-mach-dein-ding) | freiwillige Mini-Projekte | GK und LK |

## Was du schon können solltest

Für das meiste brauchst du **keine Programmierkenntnisse**. Die Java-Aufgaben nutzen Klassen, Verzweigungen, Schleifen und Felder aus den [Grundlagen](/oberstufe/oop/01-grundlagen). Im Leistungskurs kommt in Kapitel 8 der [Stapel](/oberstufe/oop/02-erweiterungen/04-lineare-datenstrukturen/stapel) dazu.

Schreibweisen unterscheiden sich von Buch zu Buch. Dieser Lernpfad benutzt überall dieselben. Sie stehen gesammelt in der [Referenz](./09-rueckblick-und-referenz/03-referenz).

<!--
Bezug zum Kernlehrplan (nur für Lehrkräfte, erscheint nicht im Hyperbook)
Quelle: Kernlehrplan Informatik SII NRW, 07.08.2026
Inhaltsfeld Formale Sprachen und Automaten; dazu Informatik, Mensch und Gesellschaft

| Kompetenzerwartung | Kurs | Kapitel |
| --- | --- | --- |
| entwickeln endliche Automaten (M) | GK | 1, 2, 3 |
| ermitteln die Sprache, die ein endlicher Automat akzeptiert (DI) | GK | 2.1, 3 |
| bewerten endliche Automaten (A) | GK | 2.3, 3.2 |
| entwickeln Grammatiken regulärer Sprachen (M) | GK | 4.2, 4.3, 5.1 |
| ermitteln die formale Sprache, die durch eine Grammatik erzeugt wird (A) | GK | 4.1, 4.2, 6.2 |
| erläutern den Zusammenhang zwischen Grammatiken und endlichen Automaten (A) | GK | 5 |
| bewerten Grammatiken (A) | GK | 4.3, 6.2 |
| erläutern die Grenzen endlicher Automaten und regulärer Grammatiken (A) | GK | 6.1 |
| beurteilen Möglichkeiten und Grenzen des Problemlösens mit Informatiksystemen (A) | GK und LK | 6.1, 8.5 |
| entwickeln endliche Automaten und Kellerautomaten (M) | LK | 1 bis 3, 8.1 bis 8.3 |
| ermitteln die Sprache, die ein endlicher Automat bzw. ein Kellerautomat akzeptiert (DI) | LK | 2.1, 3, 8.1, 8.2 |
| bewerten endliche Automaten und Kellerautomaten (A) | LK | 2.3, 3.2, 8.2 |
| entwickeln Grammatiken regulärer und kontextfreier Sprachen (M) | LK | 4, 5.1, 8.3 |
| ermitteln die formale Sprache, die durch eine Grammatik erzeugt wird (A) | LK | 4, 6.2, 8.3 |
| erläutern den Zusammenhang zwischen Grammatiken und endlichen Automaten bzw. Kellerautomaten (A) | LK | 5, 8.4 |
| bewerten Grammatiken (A) | LK | 4.3, 6.2, 8.3 |
| entwickeln reguläre Ausdrücke (M) | LK | 7.1, 7.3 |
| bewerten reguläre Ausdrücke (A) | LK | 7.2 |
| erläutern die Grenzen endlicher Automaten und regulärer Grammatiken (A) | LK | 6.1 |
| erläutern die Grenzen von Kellerautomaten und kontextfreier Grammatiken (A) | LK | 8.5 |

Nicht in diesem Lernpfad: Syntax und Semantik von Programmen und Datenbankabfragen
(Lernpfade Java und Datenbanken), Protokolle in Netzwerken (Lernpfad Netzwerke).

Im GK werden Grammatiken regulärer Sprachen selbst entwickelt. Kontextfreie Grammatiken
werden gelesen, bewertet und zur Abgrenzung genutzt (Kapitel 6.2). Das Verfahren vom NEA
zum DEA (3.2) ist Vertiefung. Kellerautomaten werden als nichtdeterministische Automaten
eingeführt. Die Schreibweise der regulären Ausdrücke ist an die Abiturvorgaben anzupassen.

Zeit: GK etwa 21 Stunden (Kapitel 1 und 2: 6, 3: 4, 4: 5, 5: 3, 6: 3), LK etwa 32 Stunden
(1 bis 3: 8, 4 und 5: 6, 7: 5, 6.2 und 8.1 bis 8.4: 9, 6.1 und 8.5: 4).
-->
