---
title: Schaltungen bauen und prüfen
index: 5
permaid: rechner-schaltungen-bauen-und-pruefen
scripts:
  - /wc/logik-schaltung.js
---

# Schaltungen bauen und prüfen

Auf dieser Seite übst du beides, was du in [3.2](./02-schaltungen-entwerfen) gelernt hast: fremde Schaltungen **prüfen** und eigene Schaltungen **bauen**. Bearbeite jede Aufgabe zuerst auf Papier und teste erst danach hier.

:::snippet{#merken}
**So entwirfst du eine Schaltung:**

1. Benenne Eingänge und Ausgang: Was bedeutet jeweils **1**?
2. Stelle die **Wahrheitstabelle** auf: 2 Eingänge → 4 Zeilen, 3 Eingänge → 8 Zeilen.
3. Formuliere die Bedingung **in Worten**: „und“, „oder“, „nicht“, „kein“, „aus“.
4. Übersetze die Wörter in **Gatter** und baue die Schaltung.
5. **Prüfe** die Schaltung Zeile für Zeile mit deiner Tabelle.

Achtung: Steht im Text „L = 1 heißt leer“, das Gerät soll aber nur laufen, wenn es **nicht** leer ist, gehört ein **NICHT**-Gatter vor diesen Eingang.
:::

## Schaltungen bewerten

### Mias Garagenlüftung

:::snippet{#aufgabe}
Die Lüftung einer Tiefgarage soll laufen (L = 1), wenn ein Motor läuft (M = 1) **oder** die Abgaswerte zu hoch sind (G = 1) – aber nur, wenn das Tor **nicht** offen ist (T = 1 heißt: Tor offen). Mia hat dafür die folgende Schaltung gebaut.

1. Stelle auf Papier die **Soll-Tabelle** auf: Wann soll die Lüftung laufen?
2. Fülle unten die Tabelle für Mias Schaltung aus und vergleiche mit deiner Soll-Tabelle. In welchen Zeilen arbeitet Mias Schaltung falsch?
3. Beschreibe Mias Fehler in einem Satz.
:::

<logik-schaltung id="rechner-bp-mia" eingaenge="M, G, T" schaltung="NT = nicht(T); U = und(G, NT); L = oder(M, U)" tabelle="ausfuellen"></logik-schaltung>

::textinput{id="rechner-bp-mia-text" placeholder="2. Falsch in den Zeilen … 3. Mias Fehler: …" height="100px"}

:::snippet{#aufgabe}
4. Korrigiere Mias Schaltung unten und prüfe sie mit der Vorgabe.
:::

<logik-schaltung id="rechner-bp-mia-korrektur" eingaenge="M, G, T" schaltung="NT = nicht(T); U = und(G, NT); L = oder(M, U)" soll="L: 00101010" tabelle="zeigen" editierbar></logik-schaltung>

::::collapsible{title="Tipp"}

Worauf soll sich „aber nur, wenn das Tor nicht offen ist“ beziehen – nur auf die Abgaswerte oder auf „Motor **oder** Abgas“? Welches Gatter muss deshalb ganz am Ende stehen?

::::

:::protect{password="rechner-3-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| M | G | T | L soll | L Mia |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | **1** |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | **1** |

2. Falsch in den Zeilen **101** und **111**: Läuft ein Motor, schaltet Mias Lüftung auch bei offenem Tor ein.
3. Das NICHT T wirkt nur auf G, nicht auf „M oder G“ – M ist direkt an das ODER-Gatter am Ende angeschlossen.
4. Zuerst M ODER G, dann mit NICHT T durch UND verbinden:
   ```
   O = oder(M, G)
   NT = nicht(T)
   L = und(O, NT)
   ```

:::

### Der Tresor: Tim oder Ali?

:::snippet{#aufgabe}
Ein Tresor soll sich öffnen (O = 1), wenn der Code stimmt (C = 1) und **kein** Alarm ausgelöst ist (A = 1 heißt: Alarm). Tim und Ali haben verschiedene Schaltungen gebaut.

1. Stelle auf Papier die Soll-Tabelle auf. Fülle dann unten die Tabellen für Tims und Alis Schaltung aus.
2. Ali sagt: „Meine Schaltung ist genauso gut wie Tims.“ Hat er recht? Welche Schaltung würdest du bauen? Begründe.
:::

**Tims Schaltung**

<logik-schaltung id="rechner-bp-tresor-tim" eingaenge="C, A" schaltung="NA = nicht(A); O = und(C, NA)" tabelle="ausfuellen"></logik-schaltung>

**Alis Schaltung**

<logik-schaltung id="rechner-bp-tresor-ali" eingaenge="C, A" schaltung="NC = nicht(C); X = oder(NC, A); O = nicht(X)" tabelle="ausfuellen"></logik-schaltung>

::textinput{id="rechner-bp-tresor-text" placeholder="2. Ali hat … recht, weil … Ich würde … bauen, weil …" height="100px"}

:::protect{password="rechner-3-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| C | A | O soll | O Tim | O Ali |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 |

Beide Schaltungen sind **richtig**: Ihre Tabellen stimmen in allen vier Zeilen mit der Soll-Tabelle überein. Ali hat also recht, was die Funktion angeht. Tims Schaltung ist aber **besser**: Sie braucht nur zwei statt drei Gatter – sie ist billiger, schneller und leichter zu verstehen.

:::

:::snippet{#merken}
Zwei Schaltungen mit **gleicher Wahrheitstabelle** tun dasselbe. Dann gewinnt die Schaltung mit **weniger Gattern**.
:::

## Schaltungen selbst bauen

In den Schaltungen unten kannst du die Zeilen selbst ändern. Jede Zeile ist ein Gatter, z. B. `N = nicht(L)` oder `D = und(G, W, N)`. UND- und ODER-Gatter dürfen auch **drei** Eingänge haben.

### Getränkeautomat

:::snippet{#aufgabe}
Ein Getränkeautomat gibt ein Getränk aus (D = 1), wenn Geld eingeworfen wurde (G = 1), ein Getränk gewählt wurde (W = 1) und das Fach **nicht** leer ist (L = 1 heißt: leer).

1. Stelle auf Papier die Wahrheitstabelle auf.
2. Baue die Schaltung und vergleiche die Wahrheitstabelle Zeile für Zeile mit deiner.
:::

<logik-schaltung id="rechner-bp-automat" eingaenge="G, W, L" schaltung="D = und(G, W)" tabelle="zeigen" editierbar></logik-schaltung>

### ★ Warnton im Auto

:::snippet{#aufgabe}
Ein Auto gibt einen Warnton aus (P = 1), wenn der Motor läuft (M = 1) und der Gurt **nicht** angelegt ist (G = 1 heißt: Gurt angelegt). Es piept **auch**, wenn das Licht noch an ist (L = 1), obwohl der Motor **aus** ist.

1. Stelle auf Papier die Wahrheitstabelle auf.
2. Baue die Schaltung und vergleiche die Wahrheitstabelle Zeile für Zeile mit deiner.
:::

<logik-schaltung id="rechner-bp-warnton" eingaenge="M, G, L" schaltung="P = und(M, G)" tabelle="zeigen" editierbar></logik-schaltung>

::::collapsible{title="Tipp"}

Es gibt zwei Fälle, in denen es piept. Baue für jeden Fall eine eigene kleine Schaltung und verbinde die beiden am Ende mit einem **ODER**-Gatter.

::::

### ★ Nur die Tabelle

:::snippet{#aufgabe}
Hier ist nur die Vorgabe gegeben. Finde eine passende Schaltung und prüfe sie.

_Tipp:_ Vergleiche die obere Hälfte der Tabelle (A = 0) mit der unteren (A = 1).
:::

<logik-schaltung id="rechner-bp-tabelle" eingaenge="A, B, C" schaltung="Y = oder(B, C)" soll="Y: 01110000" tabelle="zeigen" editierbar></logik-schaltung>

:::protect{password="rechner-3-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**Getränkeautomat:** D = G UND W UND (NICHT L). Nur in Zeile G W L = 110 wird ein Getränk ausgegeben.

```
N = nicht(L)
D = und(G, W, N)
```

**Warnton:** P = (M UND NICHT G) ODER (L UND NICHT M). P = 1 in den Zeilen M G L = 001, 011, 100 und 101. Andere richtige Lösungen sind möglich – prüfe sie mit der Tabelle.

```
NG = nicht(G)
NM = nicht(M)
F1 = und(M, NG)
F2 = und(L, NM)
P = oder(F1, F2)
```

**Nur die Tabelle:** Für A = 1 ist Y immer 0. Für A = 0 sieht Y aus wie B ODER C. Also: Y = (NICHT A) UND (B ODER C).

```
NA = nicht(A)
O = oder(B, C)
Y = und(NA, O)
```

:::

### Deine eigene Schaltung

:::snippet{#aufgabe}
1. Denke dir eine Situation aus dem Alltag aus, die man mit einer Schaltung steuern kann (2 oder 3 Eingänge). Schreibe sie auf – mit der Bedeutung von **1** für jeden Eingang – und stelle selbst die Wahrheitstabelle auf.
2. Gib die Beschreibung deinem Nachbarn oder deiner Nachbarin. Er oder sie baut die Schaltung unten.
3. Du prüfst die Schaltung mit deiner Wahrheitstabelle – Zeile für Zeile.
:::

::textinput{id="rechner-bp-eigene-text" placeholder="Situation: … Eingänge: … = 1 heißt … Ausgang: …" height="100px"}

<logik-schaltung id="rechner-bp-eigene" eingaenge="A, B, C" schaltung="Y = und(A, B, C)" tabelle="zeigen" editierbar></logik-schaltung>
