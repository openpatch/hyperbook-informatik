---
title: Rückblick
index: 3
permaid: netzwerke-lesen-rueckblick
scripts:
  - /wc/protokoll-pruefer.js
---

# Rückblick

Ein Protokoll hat drei Teile: Format, Ablauf und Verhalten im Fehlerfall. Die ersten beiden kannst du jetzt lesen. Hier übst du es an einem neuen Beispiel.

## Das kann ich jetzt

- [ ] Ich kann Syntax und Semantik einer Nachricht unterscheiden. ([2.1](./01-nachrichtenformat))
- [ ] Ich kann eine Nachricht in Java zerlegen und prüfen. ([2.1](./01-nachrichtenformat))
- [ ] Ich kann zu einer Nachricht die passende Regel finden und den Folgezustand angeben. ([2.2](./02-ablauf-und-zustaende))
- [ ] Ich kann Nachrichten eines Clients von Ereignissen auf dem Server unterscheiden. ([2.2](./02-ablauf-und-zustaende))

## Gemischte Aufgaben

Eine Bibliothek hat ein Rückgabegerät. Es ist ein Client und spricht mit dem Server der Bibliothek.

| Zustand | Nachricht | Antwort | Folgezustand |
| --- | --- | --- | --- |
| `NEU` | `AUSWEIS nummer` | `HALLO` | `BEREIT` |
| `BEREIT` | `BUCH nummer` | `OK titel` | `BEREIT` |
| `BEREIT` | `FERTIG` | `QUITTUNG anzahl` | `BEENDET` |

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Lesen**

a) Gib alle Antworten des Servers an, wenn das Gerät nacheinander `AUSWEIS 4711`, `BUCH 12`, `BUCH 40` und `FERTIG` sendet.

b) Welche Nachrichten sind syntaktisch gültig: `BUCH`, `BUCH 7`, `BUCH 7 8`?

c) Zeichne das Zustandsdiagramm.
:::

::::collapsible{title="Tipp zu c)"}

Eine Regel darf in denselben Zustand zurückführen. Im Diagramm ist das ein Pfeil, der wieder bei seinem eigenen Zustand endet.

::::

::::protect{password="netz-2-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `HALLO`, `OK` mit dem Titel von Buch 12, `OK` mit dem Titel von Buch 40, `QUITTUNG 2`

b) Nur `BUCH 7`. Bei `BUCH` fehlt die Angabe, bei `BUCH 7 8` ist eine zu viel.

c) `NEU` führt mit `AUSWEIS` nach `BEREIT`. Bei `BEREIT` gibt es eine Schleife mit `BUCH`. `FERTIG` führt nach `BEENDET`.

::::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Verbessern**

a) Prüfe das Protokoll. Beschreibe zu jeder Lücke eine Situation am Gerät, in der sie auftritt.

b) Zwei Fälle sind im Alltag besonders wichtig: Das Buch gehört nicht zur Bibliothek, und jemand geht weg, ohne `FERTIG` zu drücken. Warum findet der Prüfer sie nicht?
:::

<protokoll-pruefer id="netzwerke-lesen-rueckblick-buch" titel="Das Rückgabegerät" nachrichten="AUSWEIS nummer; BUCH nummer; FERTIG" regeln="NEU | AUSWEIS nummer | HALLO | BEREIT ;; BEREIT | BUCH nummer | OK titel | BEREIT ;; BEREIT | FERTIG | QUITTUNG anzahl | BEENDET" tests="Zwei Bücher: AUSWEIS 4711 > BUCH 12 > BUCH 40 > FERTIG ;; Ohne Ausweis: BUCH 12"></protokoll-pruefer>

::::protect{password="netz-2-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Drei Lücken:

- `NEU` und `BUCH`: Jemand legt ein Buch ein, ohne den Ausweis zu zeigen.
- `NEU` und `FERTIG`: Jemand drückt sofort auf „Fertig“.
- `BEREIT` und `AUSWEIS`: Jemand hält den Ausweis zweimal ans Gerät.

b) Der Prüfer kennt nur Nachrichten und Ereignisse, die in der Tabelle oder in den Testabläufen **vorkommen**. Ob Buch 12 zur Bibliothek gehört, hängt vom Inhalt der Datenbank ab. Für das Weggehen fehlt ein Ereignis wie `[60 Sekunden keine Nachricht]`. Solche Fälle musst du selbst finden.

::::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Die Quittung stimmt nicht**

Das Gerät sendet `BUCH 12`. Das Buch wird gebucht, aber die Antwort `OK` geht durch einen Abbruch verloren. Das Gerät verbindet sich neu und sendet `BUCH 12` noch einmal.

a) Was könnte schiefgehen?

b) Ändere das Protokoll so, dass eine Wiederholung keinen Schaden anrichtet.
:::

::::protect{password="netz-2-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Server könnte das Buch doppelt zählen oder einen Fehler melden, weil es schon zurückgegeben ist.

b) Der Server behandelt eine zweite Rückgabe desselben Buches durch dieselbe Person als erledigt: Er antwortet wieder `OK`, zählt aber nicht noch einmal. Dafür muss er sich merken, welche Bücher in dieser Rückgabe schon dabei waren. Allgemein kann jede Nachricht eine laufende Nummer tragen. Kommt dieselbe Nummer erneut, wiederholt der Server nur seine Antwort.

::::

---

## Selbsttest

::::multievent{id="netzwerke-lesen-rueckblick-quiz"}

**1. BUCH abc soll abgelehnt werden, weil eine Nummer aus Ziffern besteht. Wogegen verstößt die Nachricht?**

{r1{!gegen die Syntax}}

{r1{gegen den Ablauf}}

{r1{gegen TCP}}

{h{Es geht um die Schreibweise der Angabe.}}
{H{Richtig.}}

**2. BUCH 12 kommt vor AUSWEIS 4711 an. Wogegen verstößt die Nachricht?**

{r2{gegen die Syntax}}

{r2{!gegen den Ablauf}}

{r2{gegen das Nachrichtenformat}}

{h{Die Schreibweise ist in Ordnung.}}
{H{Richtig. Im Zustand NEU ist sie nicht vorgesehen.}}

**3. Was steht in eckigen Klammern?**

{r3{eine freiwillige Nachricht}}

{r3{eine Nachricht des Servers}}

{r3{!ein Ereignis auf dem Server}}

{h{Der betroffene Client hat dabei nichts gesendet.}}
{H{Richtig.}}

**4. Zwei Regeln haben denselben Zustand und dieselbe Nachricht, aber verschiedene Antworten. Was ist das?**

{r4{eine Lücke}}

{r4{!eine Mehrdeutigkeit}}

{r4{eine Sackgasse}}

{h{Der Server weiß nicht, welche Regel gilt.}}
{H{Richtig.}}

**5. Welche Angaben gehören zu einer Regel in der Tabelle?** (Mehrfachauswahl)

{c1{!Zustand}}

{c1{!Nachricht oder Ereignis}}

{c1{!Antwort}}

{c1{!Folgezustand}}

{c1{IP-Adresse}}

{h{Eine der Angaben gehört zur Verbindung, nicht zur Regel.}}
{H{Richtig.}}

::::
