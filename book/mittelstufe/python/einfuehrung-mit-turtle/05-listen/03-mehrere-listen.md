---
title: Zwei Listen und Wahrheitswerte
index: 3
permaid: turtle-listen-mehrere
---

# Zwei Listen und Wahrheitswerte

Eine Liste pro Bild reicht nicht immer. Hier greifst du mit einem Zähler auf zwei Listen zugleich zu – und lässt eine Liste aus Wahrheitswerten entscheiden, wo gezeichnet wird.

## Aufgabe 1: Zwei Listen gleichzeitig

:::snippet{#aufgabe}
Nun werden gleich **zwei** Listen vorgegeben:

```python
durchmesser = [50, 80, 40, 80, 40]
hoehen = [40, 60, 20, 100, 80]
```

Zeichne damit Bäume wie im Zielbild. Der erste Baum hat also eine grüne Krone mit Durchmesser 50 auf einem braunen, 40 Pixel hohen Stamm. Die Stämme sind 12 Pixel dick und stehen 110 Pixel auseinander.
:::

:::codebude{id="6e202ef35505bcd71dd952bbe5167da73d215b98765efd3a73fe20c6f92c23a1" compare pass="95" height="600px" dock="Python: Aufgabe 1: Zwei Listen gleichzeitig"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

durchmesser = [50, 80, 40, 80, 40]
hoehen = [40, 60, 20, 100, 80]

penup()
goto(-240, -120)

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

durchmesser = [50, 80, 40, 80, 40]
hoehen = [40, 60, 20, 100, 80]

penup()
goto(-240, -120)

zaehler = 0
while zaehler < len(hoehen):
    setheading(90)
    pensize(12)
    pencolor("brown")
    pendown()
    forward(hoehen[zaehler])
    pencolor("green")
    dot(durchmesser[zaehler])
    penup()
    backward(hoehen[zaehler])
    setheading(0)
    forward(110)
    zaehler = zaehler + 1
```

:::

::::collapsible{title="Tipp: Ein Zähler für beide Listen"}

Beide Listen sind gleich lang und gehören zusammen: Der Baum Nummer `zaehler` hat die Krone `durchmesser[zaehler]` und den Stamm `hoehen[zaehler]`.

Du brauchst also nur **einen** Zähler für beide Listen.

::::

:::protect{password="turtle-5-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

durchmesser = [50, 80, 40, 80, 40]
hoehen = [40, 60, 20, 100, 80]

penup()
goto(-240, -120)

zaehler = 0
while zaehler < len(hoehen):
    setheading(90)
    pensize(12)
    pencolor("brown")
    pendown()
    forward(hoehen[zaehler])
    pencolor("green")
    dot(durchmesser[zaehler])
    penup()
    backward(hoehen[zaehler])
    setheading(0)
    forward(110)
    zaehler = zaehler + 1
```

:::

## Aufgabe 2: Wahrheitswerte in Listen

:::snippet{#aufgabe}
In dieser Aufgabe wird eine Liste mit Wahrheitswerten vorgegeben:

```python
baum = [True, True, False, True, True, False, False, True]
```

Damit soll eine Reihe von Bäumen gezeichnet werden. `True` steht für einen Baum, `False` für eine **Lücke** in der Reihe.

Entwickle ein Programm, das das Zielbild nachbaut. Ein Baum hat einen braunen Stamm (60 hoch, 12 dick) und eine grüne Krone mit Durchmesser 50. Die Plätze liegen 80 Pixel auseinander.
:::

:::codebude{id="0b575f8fae6c620a305be21c631585b371b5eb3da7f0e454ba049c1cfc642ca8" compare pass="95" height="600px" dock="Python: Aufgabe 2: Wahrheitswerte in Listen"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

baum = [True, True, False, True, True, False, False, True]

penup()
goto(-280, -100)

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

baum = [True, True, False, True, True, False, False, True]

penup()
goto(-280, -100)

zaehler = 0
while zaehler < len(baum):
    if baum[zaehler]:
        setheading(90)
        pensize(12)
        pencolor("brown")
        pendown()
        forward(60)
        pencolor("green")
        dot(50)
        penup()
        backward(60)
        setheading(0)
    forward(80)
    zaehler = zaehler + 1
```

:::

::::collapsible{title="Tipp 1: Zwei Konzepte kombinieren"}

Hier kommen Listen und Verzweigungen zusammen: In der Schleife fragst du ab, ob an dieser Stelle ein Baum stehen soll.

```python
if baum[zaehler]:
    # Baum zeichnen
```

::::

::::collapsible{title="Tipp 2: Die Lücke nicht vergessen"}

Wichtig: Die Turtle muss **immer** weiterrücken – auch dann, wenn kein Baum gezeichnet wurde. Sonst rutschen die folgenden Bäume zusammen.

Das Weiterrücken gehört also **außerhalb** der `if`-Abfrage, aber innerhalb der Schleife. Mit **Überlagern** siehst du sofort, ob deine Bäume nach einer Lücke verrutscht sind.

::::

:::protect{password="turtle-5-1-9" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

baum = [True, True, False, True, True, False, False, True]

penup()
goto(-280, -100)

zaehler = 0
while zaehler < len(baum):
    if baum[zaehler]:
        setheading(90)
        pensize(12)
        pencolor("brown")
        pendown()
        forward(60)
        pencolor("green")
        dot(50)
        penup()
        backward(60)
        setheading(0)
    forward(80)
    zaehler = zaehler + 1
```

:::
