---
title: Im Logiksimulator bauen
index: 4
permaid: rechner-schaltungen-logiksimulator
layout: wide
scripts:
  - /wc/logik-simulator.js
---

# Im Logiksimulator bauen

Bisher war jede Schaltung schon aufgebaut, und du hast nur Gatter ausgewählt. Jetzt arbeitest du wie in der Chipentwicklung: Du ziehst Gatter auf eine leere Fläche, verbindest sie selbst – und machst aus einer fertigen Schaltung einen **Baustein**, den du immer wieder einsetzen kannst.

:::alert{info}
**So bedienst du den Simulator:** Zieh ein Bauteil aus der Leiste links auf die Fläche. Für eine Leitung tippst du erst auf einen Anschluss und dann auf den anderen (oder du ziehst von Anschluss zu Anschluss). Ein Klick auf einen Schalter schaltet ihn um. Unter **Hilfe** findest du ein kurzes Tutorial.

Deine Schaltung wird in diesem Browser gespeichert. **Zurücksetzen** stellt die Vorlage wieder her – deine Änderungen und eigenen Bausteine sind dann weg. Der Knopf mit den vier Ecken schaltet auf Vollbild.
:::

<logik-simulator id="rechner-logiksimulator-addierwerk" hoehe="640" dock="Logiksimulator: Addierwerk">
eingaenge: A, B
O = oder(A, B)
C = und(A, B)
N = nicht(C)
S = und(O, N)
ausgaenge: S, C
</logik-simulator>

## Ein Halbaddierer ohne XOR

Der Simulator kennt nur **UND**, **ODER** und **NICHT** – ein XOR-Gatter gibt es nicht. Die Vorlage zeigt trotzdem einen Halbaddierer.

:::snippet{#aufgabe}
1. Probiere alle vier Kombinationen von A und B aus. Vergleiche S und C mit der Wahrheitstabelle des Halbaddierers aus [3.3](./03-addierer).
2. Die Summe S entsteht hier als „(A ODER B) UND NICHT (A UND B)“. Erkläre mit eigenen Worten, warum das dasselbe ist wie A XOR B.
3. Öffne die **Wertetabelle** und prüfe deine Antwort aus 1.
:::

::textinput{id="rechner-logiksimulator-ha" placeholder="1. … 2. … 3. …" height="100px"}

## Vom Halbaddierer zum Baustein

Ein Volladdierer besteht aus zwei Halbaddierern und einem ODER-Gatter. Statt alle Gatter noch einmal zu verdrahten, machst du aus dem Halbaddierer einen Baustein.

:::snippet{#aufgabe}
4. Klicke auf **Baustein speichern** und nenne den Baustein **HA**. Er erscheint links unter „Eigene Bausteine“ – mit den Eingängen A, B und den Ausgängen S, C.
5. Leere die Fläche (**Datei → Neue Schaltung**) und baue aus zwei HA-Bausteinen und einem ODER-Gatter einen **Volladdierer** mit den Eingängen A, B, Cin und den Ausgängen S, Cout. Prüfe ihn mit der Wertetabelle und speichere ihn als Baustein **VA**.
6. Baue aus VA-Bausteinen ein **Addierwerk für zwei 4-Bit-Zahlen**. Schließe die Ergebnis-Bits an eine **Zahlenanzeige** an. Teste 7 + 5 und 15 + 1.
:::

::textinput{id="rechner-logiksimulator-addierwerk-antworten" placeholder="5. … 6. …" height="100px"}

::::collapsible{title="Tipp zu 5"}

Der erste Halbaddierer addiert A und B. Der zweite addiert sein Ergebnis S und Cin. Einen Übertrag gibt es, wenn **einer der beiden** Halbaddierer einen Übertrag liefert – deshalb das ODER-Gatter.

::::

::::collapsible{title="Tipp zu 6"}

Lege für jede Zahl vier Schalter an und beschrifte sie, z. B. A3 A2 A1 A0. Die rechte Stelle bekommt einen VA, dessen Cin unbelegt bleibt (unbelegt heißt 0). Der Cout jeder Stelle geht in den Cin der Stelle links daneben. Bei der Zahlenanzeige kannst du die Anzahl der Bits einstellen – mit dem letzten Übertrag sind es fünf.

::::

:::protect{password="rechner-3-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. S = 1 genau bei A ≠ B, C = 1 nur bei A = B = 1 – wie beim Halbaddierer.
2. „A ODER B“ ist 1, wenn mindestens ein Eingang 1 ist. „NICHT (A UND B)“ schließt den Fall aus, dass beide 1 sind. Übrig bleibt: **genau einer** ist 1 – das ist XOR.
5. HA1 bekommt A und B. HA2 bekommt S von HA1 und Cin; sein S ist das Summenbit. Cout = C von HA1 ODER C von HA2.
6. 7 + 5: 0111 + 0101 = 01100 = 12. 15 + 1: 1111 + 0001 = 10000 = 16 – das fünfte Bit ist der Überlauf. Ohne das fünfte Bit zeigt die Anzeige 0.

:::

:::snippet{#brain}
Zähle nach: Aus wie vielen Grundgattern (UND, ODER, NICHT) besteht dein 4-Bit-Addierwerk, wenn du jeden Baustein wieder auspackst? Wie viele wären es für 64 Bit?
:::

:::snippet{#merken}
Große Schaltungen entstehen aus kleinen: Eine geprüfte Schaltung wird zum **Baustein** mit festgelegten Ein- und Ausgängen. Wer den Baustein benutzt, muss sein Inneres nicht mehr kennen. So entsteht ein Prozessor mit Milliarden Transistoren – Schicht für Schicht aus UND, ODER und NICHT.
:::
