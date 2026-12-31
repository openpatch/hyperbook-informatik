---
title: Abläufe als Sequenzdiagramm
index: 2
permaid: netzwerke-sequenzdiagramm
scripts:
  - /wc/netz-simulator.js
---

# Abläufe als Sequenzdiagramm

Ada hat gewählt. Ihr Bildschirm zeigt trotzdem kein Ergebnis. Ist das Programm kaputt, ist die Nachricht noch unterwegs, oder überlegt Ben einfach noch? Um das zu klären, musst du den Ablauf aufzeichnen.

## So liest du das Diagramm

:::snippet{#definition}
Ein :t[Sequenzdiagramm]{#sequenzdiagramm} zeigt, wer wem in welcher Reihenfolge Nachrichten schickt.

- Jeder Beteiligte hat eine senkrechte **Lebenslinie**.
- Die Zeit läuft von **oben nach unten**.
- Ein **Pfeil** ist eine Nachricht. Er beginnt beim Absender und endet beim Empfänger.
:::

```mermaid
sequenceDiagram
    participant A as Client Ada
    participant S as Server
    participant B as Client Ben
    A->>S: ANMELDEN Ada
    S->>A: WILLKOMMEN Ada
    B->>S: ANMELDEN Ben
    S->>B: WILLKOMMEN Ben
    S->>B: START Ada
    S->>A: START Ben
```

:::snippet{#aufgabe}
Lies das Diagramm.

a) Woran erkennst du, dass Ada sich vor Ben angemeldet hat?

b) Ada bekommt nur `WILLKOMMEN`, Ben zusätzlich sofort `START`. Warum?

c) Warum steht hinter `START` bei Ada ein anderer Name als bei Ben?
:::

::::collapsible{title="Auflösung"}

a) Ihr Pfeil steht weiter oben, und oben ist früher.

b) Als Ada sich anmeldete, fehlte noch eine zweite Person. Mit Bens Anmeldung sind beide da, und der Server startet das Spiel für **beide**.

c) `START` nennt jeweils den Namen der **anderen** Person.

::::

## Eine ganze Runde

:::snippet{#aufgabe}
a) Zeichne **auf Papier** weiter: Ada wählt Stein, Ben wählt Schere. Welche Nachrichten gehen hin und her?

b) Spiele die Runde im Simulator nach und vergleiche.
:::

<netz-simulator id="netzwerke-sequenzdiagramm-runde" stoerungen="keine" titel="Schere, Stein, Papier"></netz-simulator>

::::collapsible{title="Vergleich"}

Nach dem Start kommen:

1. Ada an Server: `WAHL STEIN`
2. Server an Ada: `ANGENOMMEN`
3. Ben an Server: `WAHL SCHERE`
4. Server an Ben: `ANGENOMMEN`
5. Server an Ben: `ERGEBNIS VERLOREN STEIN`
6. Server an Ada: `ERGEBNIS GEWONNEN SCHERE`

Das `ERGEBNIS` nennt das Urteil für die Person selbst und die Wahl der **anderen** Person. Der Server darf Adas Wahl erst nach Bens Wahl verraten.

::::

## Nachrichten brauchen Zeit

Bisher kamen alle Nachrichten sofort an. In Wirklichkeit dauert es, mal kürzer und mal länger. Jetzt bist du das Netz: Du bestimmst, wann eine Nachricht ankommt.

<netz-simulator id="netzwerke-sequenzdiagramm-zeit" stoerungen="verspaetet" an="verspaetet" titel="Du bist das Netz" aufgabe="Stelle die Nachrichten selbst zu. Achte darauf, wofür sich ein Client hält und was der Server weiß."></netz-simulator>

:::snippet{#merken}
Jeder Rechner kennt nur, was bei ihm **angekommen** ist. Solange eine Nachricht unterwegs ist, haben Client und Server ein verschiedenes Bild der Lage.

Die Verbindungen in diesem Lernpfad nutzen **TCP**. TCP sorgt dafür, dass Nachrichten auf **einer** Verbindung in der richtigen Reihenfolge ankommen. Zwischen **verschiedenen** Clients gibt es diese Garantie nicht: Bens Nachricht kann vor Adas ankommen, obwohl Ada zuerst gesendet hat.
:::

## Aufgaben

### Basisaufgabe: Wer weiß was?

:::snippet{#aufgabe}
Verbinde im Simulator „Du bist das Netz“ beide Clients und sende `ANMELDEN Ada`. Stelle die Nachricht dem Server zu, aber noch **nicht** die Antwort.

a) Wofür hält sich Ada? In welchem Zustand sieht sie der Server?

b) Wodurch wird der Unterschied aufgehoben?
:::

::::collapsible{title="Tipp 1: Wo steht das?"}

Adas Sicht steht in ihrem Kasten hinter „hält sich für“. Die Sicht des Servers steht in seiner Tabelle.

::::

::::collapsible{title="Tipp 2: Zwei verschiedene Nachrichten"}

Adas Nachricht ist beim Server angekommen. Welche Nachricht fehlt Ada noch?

::::

::::protect{password="netz-1-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ada hält sich noch für `NEU`. Der Server führt sie schon als `WARTEND`.

b) Durch die Antwort `WILLKOMMEN Ada`. Erst wenn sie ankommt, weiß Ada, dass die Anmeldung geklappt hat.

::::

### Standardaufgabe: Überholen

:::snippet{#aufgabe}
Erzeuge im Simulator diesen Ablauf und erkläre ihn: Ada **sendet** ihre Wahl vor Ben, aber der Server erfährt Bens Wahl zuerst.

a) Zeichne das Sequenzdiagramm mit schrägen Pfeilen.

b) Ändert sich dadurch, wer gewinnt? Begründe.

c) Nenne ein Spiel, bei dem ein solches Überholen das Ergebnis ändern **würde**.
:::

::::collapsible{title="Tipp 1: Vorbereitung"}

Beide müssen angemeldet sein, und beide müssen `START` bekommen haben. Stelle also zuerst alle Nachrichten zu.

::::

::::collapsible{title="Tipp 2: Das Überholen"}

Lass Ada wählen und stelle **nichts** zu. Lass dann Ben wählen und stelle zuerst Bens Nachricht zu.

::::

::::protect{password="netz-1-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Pfeil von Ada beginnt oben und endet weit unten. Der Pfeil von Ben beginnt später, endet aber früher. Die Pfeile laufen auf verschiedenen Seiten des Servers.

b) Nein. Der Server wertet erst aus, wenn beide Wahlen da sind. Welche zuerst kam, spielt keine Rolle.

c) Jedes Spiel, bei dem die Schnellste gewinnt, etwa ein Quiz mit Buzzer. Der Server kennt nur die Reihenfolge der **Ankunft**. Wer eine langsamere Verbindung hat, ist im Nachteil.

::::

### Knobelaufgabe: Fairer Buzzer

:::snippet{#challenge}
Entwirf ein Quiz mit Buzzer für zwei Personen, das auch bei verschieden schnellen Verbindungen fair ist.

a) Welche Information müssten die Clients mitschicken?

b) Wie könnte eine Person mit dieser Information betrügen?

c) Beurteile: Lässt sich das Problem allein durch ein Protokoll lösen?
:::

::::protect{password="netz-1-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Eine mögliche Lösung:

a) Jeder Client misst die Zeit zwischen dem **Anzeigen** der Frage und dem Drücken und schickt sie mit, zum Beispiel `BUZZER 412`. Der Server wartet kurz auf die zweite Nachricht und vergleicht die Zeiten.

b) Ein verändertes Programm kann einfach eine kleinere Zeit schicken.

c) Nicht vollständig. Entweder vertraut der Server den Angaben der Clients, oder er benachteiligt langsame Verbindungen. Der Server kann aber die Laufzeit der Nachrichten messen und unglaubwürdige Zeiten ablehnen. Es bleibt eine Abwägung.

::::

---

## Selbsttest

::::multievent{id="netzwerke-sequenzdiagramm-quiz"}

**1. In welche Richtung läuft in einem Sequenzdiagramm die Zeit?**

{r1{von links nach rechts}}

{r1{!von oben nach unten}}

{r1{in Richtung der Pfeile}}

{h{Lies die Pfeile der Reihe nach.}}
{H{Richtig.}}

**2. Was bedeutet ein schräger Pfeil?**

{r2{!Zwischen Senden und Ankommen vergeht Zeit.}}

{r2{Die Nachricht ist verloren.}}

{r2{Der Empfänger lehnt die Nachricht ab.}}

{h{Der Pfeil endet weiter unten, als er beginnt.}}
{H{Richtig. Unten bedeutet später.}}

**3. Ada bekommt ERGEBNIS VERLOREN PAPIER. Was hat Ada gewählt?**

{r3{SCHERE}}

{r3{!STEIN}}

{r3{PAPIER}}

{h{Die Geste in der Nachricht ist die Wahl der anderen Person.}}
{H{Richtig. Papier schlägt Stein.}}

**4. Was garantiert TCP?**

{r4{dass jede Nachricht nach spätestens einer Sekunde ankommt}}

{r4{dass die Nachrichten aller Clients in der Reihenfolge des Absendens ankommen}}

{r4{!dass die Nachrichten auf einer Verbindung einander nicht überholen}}

{h{Die Garantie gilt nur für eine einzelne Verbindung.}}
{H{Richtig. Zwischen verschiedenen Clients gibt es keine feste Reihenfolge.}}

**5. Warum verrät der Server Adas Wahl nicht sofort an Ben?**

{r5{weil die Nachricht zu lang wäre}}

{r5{!weil Ben sonst passend wählen könnte}}

{r5{weil Ben noch nicht verbunden ist}}

{h{Was könnte Ben mit dem Wissen anfangen?}}
{H{Richtig. Der Server macht das Spiel fair.}}

::::
