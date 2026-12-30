---
title: "Üben: Turtle, Rechnen und Variablen"
index: 2
permaid: turtle-klassenarbeit-grundlagen
---

# Üben: Turtle, Rechnen und Variablen

Diese Seite wiederholt [Kapitel 1](../01-grundlagen/05-rueckblick) und den Anfang von [Kapitel 2](../02-variablen-und-kontrollstrukturen/01-variablen-mit-der-turtle). Bearbeite jede Aufgabe zuerst auf Papier und prüfe erst danach im Editor.

## Aufgabe 1: Rechnen und Variablen verfolgen

:::snippet{#aufgabe}
```python
a = 7
b = 2
print(a + b * 3)
print((a + b) * 3)
print(a / b)
print(a // b)
print(a % b)
print(b ** 3)
a = a + b
b = a - b
print(a, b)
```

a) Notiere alle Ausgaben in der richtigen Reihenfolge.

b) Erkläre den Unterschied zwischen `/` und `//` an diesem Beispiel.

c) Wie kannst du mit `%` prüfen, ob eine Zahl gerade ist? Schreibe die Bedingung auf.

d) Die letzten drei Zeilen verändern `a` und `b`. Lege eine Tabelle an, in der du nach jeder Zeile die Werte beider Variablen notierst.
:::

:::codebude{id="04336fb0e70339036f740b0202e3af2a15a47e427dbaf6e81cba9656aea43988" height="400px" dock="Python: Aufgabe 1: Rechnen und Variablen verfolgen"}

```python
a = 7
b = 2
print(a + b * 3)
print((a + b) * 3)
print(a / b)
print(a // b)
print(a % b)
print(b ** 3)
a = a + b
b = a - b
print(a, b)
```

:::

:::protect{password="turtle-ka-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```
13
27
3.5
3
1
8
9 7
```

b) `/` ist die normale Division und liefert eine Kommazahl: 7 / 2 = 3.5. `//` ist die Ganzzahldivision und schneidet den Rest ab: 7 // 2 = 3.

c) Eine Zahl ist gerade, wenn beim Teilen durch 2 kein Rest bleibt: `zahl % 2 == 0`.

d)

| Zeile | a | b |
| --- | --- | --- |
| vorher | 7 | 2 |
| `a = a + b` | 9 | 2 |
| `b = a - b` | 9 | 7 |

Wichtig: In der Zeile `b = a - b` hat `a` schon den **neuen** Wert 9. Rechts vom `=` wird immer mit den aktuellen Werten gerechnet.

:::

## Aufgabe 2: Was zeichnet die Turtle?

:::snippet{#aufgabe}
```python
from turtle import *
shape("turtle")
pensize(3)

forward(100)
left(90)
forward(50)
left(90)
forward(100)
left(90)
forward(50)

penup()
goto(0, 100)
pendown()
pencolor("red")
dot(30)
```

a) Skizziere auf Kästchenpapier, was die Turtle zeichnet. Trage die Koordinaten der Eckpunkte ein. Die Turtle startet bei (0, 0) und schaut nach rechts.

b) Wo steht die Turtle am Ende, und in welche Richtung schaut sie?

c) Was wäre anders, wenn `penup()` fehlen würde?
:::

:::codebude{id="02fb30059af2a414b0388872cb536c07fd1a2df5606ee55d441c30c82f20d154" height="500px" dock="Python: Aufgabe 2: Was zeichnet die Turtle?"}

```python
from turtle import *
shape("turtle")
pensize(3)

forward(100)
left(90)
forward(50)
left(90)
forward(100)
left(90)
forward(50)

penup()
goto(0, 100)
pendown()
pencolor("red")
dot(30)
```

:::

:::protect{password="turtle-ka-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ein Rechteck, 100 breit und 50 hoch, mit den Eckpunkten (0, 0), (100, 0), (100, 50) und (0, 50). Die Turtle läuft es gegen den Uhrzeigersinn ab. Darüber, bei (0, 100), liegt ein roter Punkt mit dem Durchmesser 30.

b) Sie steht bei (0, 100). Sie hat sich dreimal um 90° nach links gedreht, also um 270°. Sie schaut deshalb nach **unten**. `goto` verändert die Blickrichtung nicht.

c) Dann würde die Turtle beim `goto` eine schwarze Linie von (0, 0) nach (0, 100) zeichnen.

:::

## Aufgabe 3: Eine Ampel

:::snippet{#aufgabe}
Baue das Zielbild nach. Es besteht aus drei Teilen:

- **Gehäuse:** ein schwarz gefülltes Rechteck, 80 breit und 220 hoch. Die linke untere Ecke liegt bei (-40, -110).
- **Lichter:** drei Punkte mit dem Durchmesser 60 – rot bei (0, 70), gelb bei (0, 0), grün bei (0, -70).
- **Mast:** eine graue Linie mit der Stiftdicke 16 von (0, -110) aus 110 Schritte senkrecht nach unten.

Plane zuerst auf Papier, in welcher Reihenfolge die Turtle zeichnet und wo sie den Stift anhebt.
:::

:::codebude{id="7a1cfaf3b96c4e291ec154814584326794d86fdc2aa9e5da98a36d12442b4bda" compare pass="95" height="600px" dock="Python: Aufgabe 3: Eine Ampel"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

penup()
goto(-40, -110)
pendown()
fillcolor("black")
begin_fill()
forward(80)
left(90)
forward(220)
left(90)
forward(80)
left(90)
forward(220)
left(90)
end_fill()

penup()
goto(0, 70)
pencolor("red")
dot(60)
goto(0, 0)
pencolor("yellow")
dot(60)
goto(0, -70)
pencolor("green")
dot(60)

goto(0, -110)
setheading(270)
pencolor("gray")
pensize(16)
pendown()
forward(110)
```

:::

::::collapsible{title="Tipp: Die Reihenfolge"}

1. Stift hoch, zur Ecke (-40, -110), Stift runter.
2. Rechteck mit `begin_fill()` und `end_fill()` zeichnen und füllen.
3. Stift hoch – die Lichter sind Punkte, dafür muss der Stift nicht unten sein.
4. Für den Mast zuerst die Richtung mit `setheading(270)` nach unten stellen.

::::

:::protect{password="turtle-ka-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

# Gehäuse
penup()
goto(-40, -110)
pendown()
fillcolor("black")
begin_fill()
forward(80)
left(90)
forward(220)
left(90)
forward(80)
left(90)
forward(220)
left(90)
end_fill()

# Lichter
penup()
goto(0, 70)
pencolor("red")
dot(60)
goto(0, 0)
pencolor("yellow")
dot(60)
goto(0, -70)
pencolor("green")
dot(60)

# Mast
goto(0, -110)
setheading(270)
pencolor("gray")
pensize(16)
pendown()
forward(110)
```

:::
