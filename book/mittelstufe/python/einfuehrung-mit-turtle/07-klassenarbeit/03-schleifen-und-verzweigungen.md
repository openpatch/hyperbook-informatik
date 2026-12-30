---
title: "Üben: Schleifen und Verzweigungen"
index: 3
permaid: turtle-klassenarbeit-schleifen
---

# Üben: Schleifen und Verzweigungen

Diese Seite wiederholt [Kapitel 2](../02-variablen-und-kontrollstrukturen/08-rueckblick): `for`, `while`, verschachtelte Schleifen und `if`/`elif`/`else`. Bearbeite jede Aufgabe zuerst auf Papier.

## Aufgabe 1: Werte verfolgen

:::snippet{#aufgabe}
Führe für jedes Programm eine Tabelle mit allen Variablen und notiere die Ausgabe.

```python
# Programm A
summe = 0
for i in range(5):
    if i % 2 == 0:
        summe = summe + i
    else:
        summe = summe - 1
print(summe)
```

```python
# Programm B
x = 1
anzahl = 0
while x < 50:
    x = x * 3
    anzahl = anzahl + 1
print(x, anzahl)
```

```python
# Programm C
zaehler = 0
for a in range(4):
    for b in range(3):
        zaehler = zaehler + 1
print(zaehler)
```

a) Notiere die Ausgabe jedes Programms.

b) Warum endet die `while`-Schleife in Programm B? Und warum ist `x` am Ende größer als 50?

c) Wie oft wird in Programm C die Zeile `zaehler = zaehler + 1` ausgeführt? Gib die Rechnung an, ohne alle Durchläufe aufzuschreiben.
:::

:::codebude{id="40883367adc9563d567042dd01120c61c265af7a88852ac8990480e3d9e9bebf" height="400px" dock="Python: Aufgabe 1: Werte verfolgen"}

```python
# Füge hier eines der Programme ein und prüfe deine Tabelle
```

:::

:::protect{password="turtle-ka-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Programm A gibt `4` aus:

| i | gerade? | summe |
| --- | --- | --- |
| – | – | 0 |
| 0 | ja | 0 |
| 1 | nein | -1 |
| 2 | ja | 1 |
| 3 | nein | 0 |
| 4 | ja | 4 |

Programm B gibt `81 4` aus:

| x | anzahl |
| --- | --- |
| 1 | 0 |
| 3 | 1 |
| 9 | 2 |
| 27 | 3 |
| 81 | 4 |

Programm C gibt `12` aus.

b) `x` wird in jedem Durchlauf größer, deshalb ist die Bedingung `x < 50` irgendwann falsch. Geprüft wird aber nur **am Anfang** eines Durchlaufs: Bei `x = 27` ist die Bedingung noch wahr, also läuft die Schleife ein weiteres Mal und macht daraus 81.

c) 4 · 3 = **12**-mal. Die innere Schleife läuft bei jedem der 4 Durchläufe der äußeren vollständig, also jeweils 3-mal.

:::

## Aufgabe 2: Die Reihenfolge der Bedingungen

:::snippet{#aufgabe}
```python
punkte = int(input("Punkte: "))
if punkte >= 50:
    print("bestanden")
elif punkte >= 80:
    print("gut bestanden")
else:
    print("nicht bestanden")
```

a) Was gibt das Programm bei den Eingaben 30, 65 und 90 aus?

b) Begründe, warum „gut bestanden“ **nie** ausgegeben wird.

c) Korrigiere das Programm, sodass es bei 90 „gut bestanden“ ausgibt.

d) Warum braucht man in der ersten Zeile `int(...)`?
:::

:::codebude{id="98561b4a8ce0640c94745821014c7852ee993814e12061be6dc8ba848b3b7355" height="350px" dock="Python: Aufgabe 2: Die Reihenfolge der Bedingungen"}

```python
punkte = int(input("Punkte: "))
if punkte >= 50:
    print("bestanden")
elif punkte >= 80:
    print("gut bestanden")
else:
    print("nicht bestanden")
```

:::

:::protect{password="turtle-ka-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 30 → „nicht bestanden“, 65 → „bestanden“, 90 → „bestanden“.

b) Python prüft die Bedingungen von oben nach unten und nimmt die **erste**, die zutrifft. Jede Zahl ab 80 ist auch mindestens 50 – die erste Bedingung greift also immer zuerst, und das `elif` wird übersprungen.

c) Die strengere Bedingung muss nach oben:

```python
punkte = int(input("Punkte: "))
if punkte >= 80:
    print("gut bestanden")
elif punkte >= 50:
    print("bestanden")
else:
    print("nicht bestanden")
```

d) `input` liefert immer einen **Text**. Mit einem Text kann man nicht wie mit einer Zahl vergleichen. `int` wandelt den Text in eine ganze Zahl um.

:::

## Aufgabe 3: Jeder dritte Punkt

:::snippet{#aufgabe}
Baue das Zielbild nach: 12 Punkte in einer Reihe. Der erste liegt bei (-250, 0), die Mittelpunkte liegen 45 Schritte auseinander.

Jeder **dritte** Punkt (also der 3., 6., 9. und 12.) ist rot mit dem Durchmesser 36. Alle anderen sind blau mit dem Durchmesser 20.

Verwende eine Schleife und eine Verzweigung.
:::

:::codebude{id="525737d74be105abb3d555b8947b6d6c47771403cccfbae9ca82f6e278900bec" compare pass="95" height="600px" dock="Python: Aufgabe 3: Jeder dritte Punkt"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

penup()
goto(-250, 0)

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

penup()
goto(-250, 0)

for i in range(12):
    if i % 3 == 2:
        pencolor("red")
        dot(36)
    else:
        pencolor("blue")
        dot(20)
    forward(45)
```

:::

::::collapsible{title="Tipp: Welche Werte hat i?"}

Bei `for i in range(12):` läuft `i` von 0 bis 11. Der 3. Punkt hat also `i = 2`, der 6. hat `i = 5`. Schreib dir die Werte `i % 3` für die ersten sechs Punkte auf – fällt dir etwas auf?

::::

:::protect{password="turtle-ka-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

penup()
goto(-250, 0)

for i in range(12):
    if i % 3 == 2:
        pencolor("red")
        dot(36)
    else:
        pencolor("blue")
        dot(20)
    forward(45)
```

Weil `i` bei 0 beginnt, haben der 3., 6., 9. und 12. Punkt die Werte 2, 5, 8 und 11. Bei all diesen bleibt beim Teilen durch 3 der Rest 2.

:::

## Aufgabe 4: Ein Punktefeld

:::snippet{#aufgabe}
Baue das Zielbild nach: ein Feld aus 4 Zeilen mit je 6 Punkten (Durchmesser 30). Der Punkt oben links liegt bei (-125, 75), benachbarte Punkte sind 50 Schritte voneinander entfernt.

Die Zeilen sind abwechselnd orange (`"orange"`) und lila (`"purple"`) gefärbt, die oberste ist orange.

a) Entwickle das Programm mit zwei verschachtelten Schleifen.

b) Wie viele Punkte zeichnet dein Programm? Begründe mit einer Rechnung.
:::

:::codebude{id="a12bc60e190407691c4b74c562f8ca569df7b5aac722bb3f1da179daabb2c3b1" compare pass="95" height="600px" dock="Python: Aufgabe 4: Ein Punktefeld"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()
penup()

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()
penup()

for zeile in range(4):
    if zeile % 2 == 0:
        pencolor("orange")
    else:
        pencolor("purple")
    for spalte in range(6):
        goto(-125 + spalte * 50, 75 - zeile * 50)
        dot(30)
```

:::

::::collapsible{title="Tipp: Die Position ausrechnen"}

Mit jeder Spalte wandert der Punkt 50 nach rechts, mit jeder Zeile 50 nach unten. Die Position kannst du deshalb direkt ausrechnen:

```python
goto(-125 + spalte * 50, 75 - zeile * 50)
```

::::

:::protect{password="turtle-ka-3-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()
penup()

for zeile in range(4):
    if zeile % 2 == 0:
        pencolor("orange")
    else:
        pencolor("purple")
    for spalte in range(6):
        goto(-125 + spalte * 50, 75 - zeile * 50)
        dot(30)
```

Die Farbe hängt nur von der Zeile ab. Deshalb steht die Verzweigung in der **äußeren** Schleife.

b) 4 · 6 = **24** Punkte.

:::
