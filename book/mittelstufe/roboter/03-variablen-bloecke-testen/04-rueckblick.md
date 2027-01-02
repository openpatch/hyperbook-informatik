---
title: Rückblick
index: 4
lang: de
permaid: roboter-3-rueckblick
---

# Rückblick

Zählen, gliedern, prüfen: So arbeiten auch Profis.

## Das kann ich jetzt

- [ ] Ich kann mit **Variablen** zählen und kenne Zahl, Text und Wahrheitswert. ([Zählen mit Variablen](./01-variablen))
- [ ] Ich kann ein Programm mit **eigenen Blöcken** gliedern. ([Eigene Blöcke](./02-eigene-bloecke))
- [ ] Ich kann **Testfälle** entwerfen, auch für Grenzfälle. ([Gezielt testen](./03-gezielt-testen))

::::snippet{#aufgabe}
**Aufgabe 1 (Basis): Verfolgen**

Welchen Wert hat *Runden* am Ende?

```text
setze Runden auf 2
wiederhole 3 mal
    ändere Runden um 2
ändere Runden um -1
```
::::

::::protect{password="robo-3-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

2 + 2 + 2 + 2 = 8, dann 8 − 1 = **7**.

::::

::::snippet{#aufgabe}
**Aufgabe 2 (Standard): Der Bote**

Ein Roboter bringt Post zu drei Türen. An jeder Tür ist ein schwarzer Streifen. Er hält an jedem Streifen, piept und wartet drei Sekunden. Nach der dritten Tür dreht er um und fährt zurück.

a) Welche eigenen Blöcke würdest du anlegen? Gib ihnen Namen.

b) Wozu brauchst du eine Variable?

c) Entwirf drei Testfälle.
::::

::::protect{password="robo-3-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel „fahre zum nächsten Streifen“, „Post übergeben“, „umdrehen“.

b) Um die Türen zu zählen. Bei 3 wird umgedreht.

c) Normalfall mit drei Türen. Ein Hindernis steht im Weg, erwartet: anhalten. Der Roboter startet auf einem Streifen, erwartet: Dieser Streifen zählt nicht als Tür.

::::

---

## Selbsttest

::::multievent

**1. Welcher Wert passt zum Typ Wahrheitswert?**

{r1{links}}

{r1{42}}

{r1{!falsch}}

{H{Richtig.}}

**2. Welche Tests prüfen Grenzfälle? (mehrere Antworten)**

{c2{zehnmal dieselbe normale Fahrt}}

{c2{!Werte genau am Schwellenwert}}

{c2{!gar kein Hindernis}}

{H{Richtig.}}

**3. Ein Block „Post übergeben“ wird dreimal benutzt. Wie oft wird er definiert? {z{1}}**

{H{Richtig.}}

::::
