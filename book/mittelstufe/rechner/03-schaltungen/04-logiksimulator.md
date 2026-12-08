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

## Schaltungen aus dem Alltag

Jetzt baust du Schaltungen ohne Vorlage – so, wie du sie auf Papier entwirfst: erst die Wahrheitstabelle, dann die Gatter. Leere dafür die Fläche mit **Datei → Neue Schaltung**. Deine Halbaddierer-Vorlage holst du später mit **Zurücksetzen** zurück.

:::snippet{#aufgabe}

4. Stelle jeweils die Wahrheitstabelle auf, baue die Schaltung und vergleiche die **Wertetabelle** Zeile für Zeile mit deiner Tabelle.
   - a) Ein Aufzug fährt los (F = 1), wenn ein Knopf gedrückt ist (K = 1), die Tür geschlossen ist (T = 1) und er **nicht** zu schwer beladen ist (G = 1 heißt: zu schwer).
   - b) Eine Türklingel läutet (L = 1), wenn unten an der Haustür (H = 1) **oder** oben an der Wohnungstür (W = 1) gedrückt wird – aber **nicht**, wenn die Ruhetaste gedrückt ist (R = 1).
   - c) ★ Im Flur gibt es zwei Lichtschalter A und B. Das Licht (Y = 1) ist an, wenn **genau einer** der beiden Schalter oben steht. Baue die Schaltung nur aus UND, ODER und NICHT – und zwar anders als die Halbaddierer-Vorlage.

:::

::textinput{id="rechner-logiksimulator-alltag" placeholder="a) … b) … c) …" height="100px"}

::::collapsible{title="Tipp zu 4"}

Übersetze die Wörter in Gatter: „und“ wird zu UND, „oder“ zu ODER, „nicht“ zu NICHT. Ein UND-Gatter hat zwei Eingänge – für drei Bedingungen schaltest du zwei UND-Gatter hintereinander. Zu c): „Genau einer“ heißt „A an und B aus“ oder „A aus und B an“.

::::

Lena hat für den Aufzug aus 4 a) die Schaltung unten gebaut: F = K UND (T ODER NICHT G).

<logik-simulator id="rechner-logiksimulator-lena" hoehe="420">
eingaenge: K, T, G
N = nicht(G)
O = oder(T, N)
F = und(K, O)
ausgaenge: F
</logik-simulator>

:::snippet{#aufgabe}

5. Prüfe Lenas Schaltung mit der **Wertetabelle**. Vergleiche sie mit deiner Tabelle aus 4 a). In welchen Fällen arbeitet sie falsch? Warum ist das gefährlich? Wie muss Lena ihre Schaltung ändern?

:::

::textinput{id="rechner-logiksimulator-lena-antwort" placeholder="5. …" height="100px"}

:::protect{password="rechner-3-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. S = 1 genau bei A ≠ B, C = 1 nur bei A = B = 1 – wie beim Halbaddierer.
2. „A ODER B“ ist 1, wenn mindestens ein Eingang 1 ist. „NICHT (A UND B)“ schließt den Fall aus, dass beide 1 sind. Übrig bleibt: **genau einer** ist 1 – das ist XOR.
4. Schaltungen aus dem Alltag:
   - a) F = K UND T UND (NICHT G). Nur bei K = 1, T = 1, G = 0 fährt der Aufzug los. Im Simulator: G an ein NICHT-Gatter, K und T an ein UND-Gatter, dessen Ausgang und das NICHT an ein zweites UND-Gatter.
   - b) L = (H ODER W) UND (NICHT R). L = 1 in den Zeilen H W R = 010, 100 und 110.
   - c) Y = (A UND NICHT B) ODER (NICHT A UND B) – das ist XOR, genau wie die Summe S des Halbaddierers, aber mit fünf statt vier Gattern.
5. Falsch bei K T G = 100 und 111: Lenas Aufzug fährt mit **offener Tür** los, wenn er nicht zu schwer ist, und er fährt **zu schwer beladen** los, wenn die Tür zu ist. Statt ODER braucht sie ein UND: F = K UND (T UND NICHT G).

:::

## Vom Halbaddierer zum Baustein

Ein Volladdierer besteht aus zwei Halbaddierern und einem ODER-Gatter. Statt alle Gatter noch einmal zu verdrahten, machst du aus dem Halbaddierer einen Baustein.

:::snippet{#aufgabe}
6. Klicke auf **Baustein speichern** und nenne den Baustein **HA**. Er erscheint links unter „Eigene Bausteine“ – mit den Eingängen A, B und den Ausgängen S, C.
7. Leere die Fläche (**Datei → Neue Schaltung**) und baue aus zwei HA-Bausteinen und einem ODER-Gatter einen **Volladdierer** mit den Eingängen A, B, Cin und den Ausgängen S, Cout. Prüfe ihn mit der Wertetabelle und speichere ihn als Baustein **VA**.
8. Baue aus VA-Bausteinen ein **Addierwerk für zwei 4-Bit-Zahlen**. Schließe die Ergebnis-Bits an eine **Zahlenanzeige** an. Teste 7 + 5 und 15 + 1.
:::

::textinput{id="rechner-logiksimulator-addierwerk-antworten" placeholder="7. … 8. …" height="100px"}

::::collapsible{title="Tipp zu 7"}

Der erste Halbaddierer addiert A und B. Der zweite addiert sein Ergebnis S und Cin. Einen Übertrag gibt es, wenn **einer der beiden** Halbaddierer einen Übertrag liefert – deshalb das ODER-Gatter.

::::

::::collapsible{title="Tipp zu 8"}

Lege für jede Zahl vier Schalter an und beschrifte sie, z. B. A3 A2 A1 A0. Die rechte Stelle bekommt einen VA, dessen Cin unbelegt bleibt (unbelegt heißt 0). Der Cout jeder Stelle geht in den Cin der Stelle links daneben. Bei der Zahlenanzeige kannst du die Anzahl der Bits einstellen – mit dem letzten Übertrag sind es fünf.

::::

:::protect{password="rechner-3-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

7. HA1 bekommt A und B. HA2 bekommt S von HA1 und Cin; sein S ist das Summenbit. Cout = C von HA1 ODER C von HA2.
8. 7 + 5: 0111 + 0101 = 01100 = 12. 15 + 1: 1111 + 0001 = 10000 = 16 – das fünfte Bit ist der Überlauf. Ohne das fünfte Bit zeigt die Anzeige 0.

:::

:::snippet{#brain}
Zähle nach: Aus wie vielen Grundgattern (UND, ODER, NICHT) besteht dein 4-Bit-Addierwerk, wenn du jeden Baustein wieder auspackst? Wie viele wären es für 64 Bit?
:::

:::snippet{#merken}
Große Schaltungen entstehen aus kleinen: Eine geprüfte Schaltung wird zum **Baustein** mit festgelegten Ein- und Ausgängen. Wer den Baustein benutzt, muss sein Inneres nicht mehr kennen. So entsteht ein Prozessor mit Milliarden Transistoren – Schicht für Schicht aus UND, ODER und NICHT.
:::
