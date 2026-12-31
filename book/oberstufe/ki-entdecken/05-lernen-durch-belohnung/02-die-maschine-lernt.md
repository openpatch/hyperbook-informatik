---
title: Die Maschine lernt
index: 2
permaid: ki-maschine-lernt
scripts:
  - /wc/ki-nim.js
---

# Die Maschine lernt

Die Maschine kennt weder die Tabelle noch den Trick mit der 4. Trotzdem wird sie nach ein paar Hundert Partien kaum noch zu schlagen sein. Alles, was sie dafür braucht, sind Becher, Perlen und eine Rückmeldung am Ende jeder Partie.

## Belohnung und Bestrafung

Nach jeder Partie schaut die Maschine nach, welche Perlen sie gezogen hat:

- **Gewonnen:** In jeden benutzten Becher kommt eine zusätzliche Perle der gezogenen Farbe. Der Zug wird beim nächsten Mal wahrscheinlicher.
- **Verloren:** Aus jedem benutzten Becher wird eine Perle der gezogenen Farbe entfernt. Der Zug wird unwahrscheinlicher.
- Wird ein Becher dabei leer, füllt sie ihn wieder mit dem Anfangsvorrat.

::::snippet{#aufgabe}

**Basisaufgabe: Eine Partie von Hand auswerten**

In jedem Becher liegen am Anfang 4 Perlen je Zug. Eine Partie verläuft so:

| | Hölzer vorher | Zug |
| --- | --- | --- |
| Maschine | 10 | 1 |
| Mensch | 9 | 1 |
| Maschine | 8 | 3 |
| Mensch | 5 | 1 |
| Maschine | 4 | 2 |
| Mensch | 2 | 2 |

a) Wer hat gewonnen?

b) Welche Becher verändern sich, und wie?

c) Sind nach dieser Partie alle Züge schlechter bewertet, die wirklich schlecht waren? Und waren alle bestraften Züge wirklich schlecht?

::::

:::::collapsible{title="Tipp 1: zu a)"}

Der Mensch nimmt am Ende 2 von 2 Hölzern.

:::::

:::::collapsible{title="Tipp 2: zu c)"}

Bei 8 und 4 Hölzern gibt es keinen sicheren Zug. Wo wurde der entscheidende Fehler gemacht?

:::::

::::protect{password="ki-5-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Mensch, denn er nimmt das letzte Holz.

b) Die Maschine wird bestraft: Becher 10 verliert eine Perle für Zug 1, Becher 8 eine für Zug 3, Becher 4 eine für Zug 2. Es bleiben dort jeweils 3 statt 4.

c) Der erste Zug (10 → 9) war wirklich schlecht, besser wäre 2 gewesen. Bei 8 und 4 Hölzern konnte die Maschine gegen einen guten Gegner nichts mehr retten. Die Züge dort werden trotzdem bestraft. Eine **einzelne** Partie sagt also wenig. Erst über **viele** Partien setzt sich durch, was wirklich hilft.

::::

## Selbst trainieren

::::snippet{#aufgabe}

**Standardaufgabe: Vom Anfänger zum Profi**

a) Sage voraus, welche Perle sich in Becher 7 durchsetzen wird. Und in Becher 4?

b) Spiele eine Partie gegen die Maschine und beobachte, welche Becher sich verändern.

c) Lass sie gegen sich selbst üben: zuerst 100 Partien, dann noch einmal 1000. Beschreibe die Kurve.

d) Vergleiche den Inhalt der Becher mit deiner Strategietabelle aus der letzten Lektion. Schalte danach *beste Züge anzeigen* ein.

e) Warum setzt sich in den Bechern 4 und 8 keine Farbe durch?

::::

<ki-nim id="ki-maschine-lernt-training" titel="NIM gegen die lernende Maschine"></ki-nim>

::textinput{id="ki-maschine-lernt-beobachtung" placeholder="Nach 100 Partien … Nach 1100 Partien … In Becher 4 …" height="130px"}

:::::collapsible{title="Tipp zu e)"}

Welche Züge führen bei 4 Hölzern zum Sieg, wenn der Gegner gut spielt?

:::::

::::protect{password="ki-5-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In Becher 7 sollte sich die 3 durchsetzen, denn dann bleiben 4 Hölzer übrig. In Becher 4 gibt es keinen guten Zug.

c) Am Anfang zieht die Maschine in 36 % der Fälle den besten Zug, sie rät also. In den ersten 100 bis 200 Partien steigt die Kurve steil, danach flacht sie ab und liegt nahe bei 100 %. Der genaue Verlauf hängt vom Zufall ab.

d) Die Farben mit den meisten Perlen stimmen mit der Tabelle überein: Becher 5 → 1, Becher 6 → 2, Becher 7 → 3, Becher 9 → 1, Becher 10 → 2. Manchmal bleibt ein seltener Becher noch unentschieden.

e) Bei 4 und 8 verliert jeder Zug gegen einen guten Gegner. Alle Farben werden bestraft, der Becher wird leer und wieder aufgefüllt.

::::

::::snippet{#merken}

Beim :t[bestärkenden Lernen]{#bestaerkendes-lernen} bekommt die Maschine keine richtigen Antworten, sondern eine **Rückmeldung zu ihrem Handeln**: Belohnung oder Bestrafung. Durch viele Versuche findet sie heraus, welches Verhalten auf Dauer die meiste Belohnung bringt. Das ist **Weg C** aus Kapitel 1.

::::

::::snippet{#definition}

Wichtige Begriffe beim bestärkenden Lernen, mit dem Beispiel NIM:

| Begriff | Bedeutung | bei NIM |
| --- | --- | --- |
| **Zustand** | die Lage, in der die Maschine entscheidet | Zahl der Hölzer (welcher Becher?) |
| **Aktion** | was sie tun kann | 1, 2 oder 3 nehmen (welche Perle?) |
| **Belohnung** | die Rückmeldung | Perle dazu oder Perle weg |

::::

::::snippet{#challenge}

**Knobelaufgabe: Der falsche Trainer**

Setze die Maschine mit *Alles vergessen* zurück.

a) Trainiere sie mit 1000 Partien gegen den **Zufallsspieler**. Notiere, wie oft sie den besten Zug zieht. Sieh dir besonders die Becher 5, 6 und 7 an.

b) Setze sie zurück und trainiere 1000 Partien gegen **sich selbst**. Vergleiche.

c) Erkläre, warum ein schwacher Gegner ein schlechter Trainer ist.

d) Stelle die Belohnung auf „keine“ und lass nur die Bestrafung wirken. Lernt die Maschine trotzdem? Formuliere eine Vermutung, bevor du es testest.

::::

::::protect{password="ki-5-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) und b) Die Zahlen schwanken. Gegen den Zufallsspieler zieht sie nach 1000 Partien meist nur in etwa 65 bis 80 % der Fälle den besten Zug, gegen sich selbst meist in über 90 %.

c) Der Zufallsspieler bestraft Fehler nur selten. Auch mit einem schlechten Zug gewinnt die Maschine oft und wird dafür belohnt. So festigt sich schlechtes Verhalten.

d) Ja, sie lernt sogar gut: Schlechte Züge verschwinden nach und nach, übrig bleiben die guten. In Bechern mit einem sicheren Zug wird dieser gegen einen aufmerksamen Gegner kaum bestraft.

::::

::::snippet{#brain}

**Belohnt wird, was gemessen wird.** Ein Saugroboter bekommt Punkte für jedes aufgesaugte Staubkorn. Er könnte lernen, den Beutel auszukippen und denselben Staub noch einmal aufzusaugen. Wie müsste man die Belohnung ändern?

::::

<!-- KLP EF: beschreiben die grundlegenden Funktionsweisen der Arten des maschinellen
     Lernens (A), hier: bestärkendes Lernen -->

---

## Selbsttest

::::multievent

**1. Was bekommt die Maschine beim bestärkenden Lernen als Rückmeldung?**

{r1{!Belohnung oder Bestrafung}}

{r1{gar nichts}}

{r1{die richtige Lösung zu jedem Spielstand}}

{h{Was passiert mit den Perlen am Ende einer Partie?}}

{H{Richtig.}}

**2. Die Maschine hat gewonnen. Was geschieht mit den gezogenen Farben?**

{r2{Alle Becher werden geleert.}}

{r2{!In die benutzten Becher kommt je eine Perle dieser Farbe dazu.}}

{r2{Es passiert nichts.}}

{h{Der Zug soll wahrscheinlicher werden.}}

{H{Richtig.}}

**3. Was ist bei NIM der Zustand?**

{r3{!die Zahl der Hölzer auf dem Tisch}}

{r3{die gezogene Perle}}

{r3{die Zahl der gewonnenen Partien}}

{h{Welcher Becher wird benutzt?}}

{H{Richtig.}}

**4. In einem Becher liegen 6 Perlen für Zug 1, 2 für Zug 2 und 2 für Zug 3. Mit wie viel Prozent zieht die Maschine Zug 1? {z{60}} %**

{h{Es sind zusammen 10 Perlen.}}

{H{Richtig. 6 von 10 sind 60 Prozent.}}

**5. Warum genügt eine einzige Partie nicht zum Lernen?**

{r5{Die Becher sind zu klein.}}

{r5{Die Maschine vergisst jede Partie.}}

{r5{!Auch gute Züge können in einer verlorenen Partie vorkommen.}}

{h{Denke an die Partie, die du von Hand ausgewertet hast.}}

{H{Richtig.}}

**6. Warum ist ein Zufallsspieler ein schlechter Trainer?**

{r6{Er spielt nach anderen Regeln.}}

{r6{!Er lässt auch schlechte Züge oft gewinnen.}}

{r6{Er gewinnt immer.}}

{h{Wann bekommt die Maschine eine Belohnung?}}

{H{Richtig.}}

::::
