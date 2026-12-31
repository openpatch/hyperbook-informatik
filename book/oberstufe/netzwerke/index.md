---
name: Netzwerke und Protokolle
index: 7
lang: de
permaid: netzwerke
keywords:
  - netzwerke
  - protokoll
  - client
  - server
  - qphase
  - lk
scripts:
  - /wc/netz-simulator.js
---

# Netzwerke und Protokolle

![Zwei Holzhäuser und ein Turm in der Mitte, dazwischen fliegen Briefe und Papierflieger hin und her.](/images/lernpfade/netzwerke.jpg "KI-generiertes Bild (OpenAI Codex)")

:::alert{info}
**Nur Leistungskurs.** Der ganze Lernpfad gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du ihn überspringen.
:::

Zwei Personen spielen Schere, Stein, Papier, jede an ihrem eigenen Rechner. Woher weiß dein Rechner, dass die andere Person gewählt hat? Und was passiert, wenn sie mitten im Spiel den Laptop zuklappt? Programme können nicht nachfragen: „Wie meinst du das?“ Sie brauchen genaue Absprachen, ein :t[Protokoll]{#protokoll}.

In diesem Lernpfad liest du ein fertiges Protokoll, erweiterst es und **entwickelst dein eigenes**. Am Ende läuft es als Java-Programm mit einem Server und mehreren Clients.

<netz-simulator id="netzwerke-vorschau" titel="Probiere es aus: ein Spiel über das Netz" stoerungen="keine" aufgabe="Verbinde beide Clients, melde sie an und spiele eine Runde. Beobachte, welche Nachrichten hin- und hergehen."></netz-simulator>

## Wie du mit diesem Lernpfad arbeitest

:::snippet{#merken}
- Im **Netz-Simulator** steuerst du alle Rechner auf einer Seite. Sage zuerst voraus, welche Nachrichten kommen. Probiere es dann aus.
- Im **Protokoll-Prüfer** trägst du eigene Regeln ein. Er zeigt dir Lücken und mehrdeutige Stellen.
- **Programmierbereiche** laufen direkt im Browser. Für echte Netzwerkverbindungen lädst du in Kapitel 6 ein Projekt herunter.
- Jede Lektion hat eine **Basisaufgabe**, eine **Standardaufgabe** und eine **Knobelaufgabe**. Beginne dort, wo es für dich passt.
- **Tipps** sind gestuft. Öffne immer nur den nächsten.
- **Lösungen** sind mit einem Passwort geschützt. Alle Passwörter stehen auf der Seite [Lösungspasswörter](/loesungen).
- Am Ende jeder Lektion findest du einen **Selbsttest**.
:::

## Die Kapitel

| Kapitel | Darum geht es | Zeit |
| --- | --- | --- |
| 1. [Client und Server](./01-client-und-server) | Rollen, Nachrichten, Sequenzdiagramme | 3 Std. |
| 2. [Ein Protokoll lesen](./02-protokoll-lesen) | Format, Ablauf, Zustände | 2 Std. |
| 3. [Ein Protokoll erweitern](./03-protokoll-erweitern) | Fehlerfälle und neue Spielregeln | 3 Std. |
| 4. [Mehrere Clients gleichzeitig](./04-mehrere-clients) | Threads auf dem Server, Konflikte | 3 Std. |
| 5. [Ein eigenes Protokoll entwickeln](./05-eigenes-protokoll) | von der Idee zur geprüften Regeltabelle | 2 Std. |
| 6. [Umsetzen in Java](./06-umsetzen) | Protokolllogik, Klassen `Client` und `Server` | 3 Std. |
| 7. [Vernetzte Systeme bewerten](./07-vernetzte-systeme-bewerten) | Auswirkungen, Rückblick auf alles | 2 Std. |
| [Mach dein Ding](./08-mini-projekte) | freiwillige Mini-Projekte | nach Lust |

## Was du mitbringen solltest

- Klassen, Vererbung und abstrakte Klassen in Java ([Erweiterungen der Programmierung mit Java](/oberstufe/oop/02-erweiterungen))
- die Schlange `Queue` ([Lineare Datenstrukturen](/oberstufe/oop/02-erweiterungen/04-lineare-datenstrukturen)), erst ab Kapitel 6
- das Kapitel [Nebenläufigkeit](/oberstufe/oop/02-erweiterungen/08-nebenlaeufigkeit), erst ab Kapitel 4

<!--
Bezug zum Kernlehrplan (nur für Lehrkräfte, erscheint nicht im Hyperbook)

Quelle: Kernlehrplan Informatik SII NRW, 07.08.2026, Qualifikationsphase, Leistungskurs.
Zeitrahmen: 18 Unterrichtsstunden, die Mini-Projekte kommen freiwillig dazu.

| Kompetenzerwartung im Wortlaut | Kapitel |
| --- | --- |
| entwickeln Protokolle zur Kommunikation in Netzwerken nach dem Client-Server-Modell (M) | 1 und 2 (Grundlage), 3, 5 |
| erläutern das Prinzip der Nebenläufigkeit (A) | 4 |
| implementieren Klassen und Schnittstellen in einer Programmiersprache auch unter Nutzung selbstrecherchierter Klassenbibliotheken (I) | 2, 6 |
| bewerten Auswirkungen des Einsatzes von Informatiksystemen auch unter Berücksichtigung von Künstlicher Intelligenz und von vernetzten Systemen nach dem Client-Server-Modell (A) | 7 |

Verlangt ist die Entwicklung von Protokollen. Die Programmierung wird mit vorgegebenen Klassen unterstützt.
Kapitel 6 lässt sich auch ohne Netzwerkfreigabe im Schulnetz bearbeiten: Server und Clients laufen auf einem Rechner.
-->
