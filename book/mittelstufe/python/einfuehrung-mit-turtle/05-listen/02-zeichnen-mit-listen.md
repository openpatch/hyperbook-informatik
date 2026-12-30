---
title: Zeichnen mit Listen
index: 2
permaid: turtle-listen-zeichnen
---

# Zeichnen mit Listen

Jetzt bringst du Listen und Turtle zusammen: Die Liste liefert die Werte, die Schleife zeichnet daraus das Bild. Jede Aufgabe hat ein Zielbild, mit dem du dein Ergebnis vergleichen kannst.

## Aufgabe 1: Punkte aus einer Liste

:::snippet{#aufgabe}
In einem Programm wird diese Liste vorgegeben:

```python
durchmesser = [50, 80, 40, 100, 40]
```

Zeichne mithilfe einer Schleife Punkte mit den entsprechenden Durchmessern nebeneinander. Die Mittelpunkte liegen 90 Pixel auseinander.
:::

:::snippet{#merken}
**Zielbild-Abgleich.** Ab hier zeichnest du wieder nach einem Zielbild wie in [Kapitel 4](../04-funktionen/02-funktionen-mit-parametern). Neu ist ein Blick auf die Prozentzahl:

- Fährst du mit der Maus darüber, siehst du, woraus sie sich zusammensetzt: **Farbe**, **Umriss** und **Fläche**.
- Gelöst ist die Aufgabe erst, wenn **alle drei** mindestens 95 % erreichen. Ein Punkt an der richtigen Stelle, aber in der falschen Farbe, reicht also nicht.
- Halte **Ziel** gedrückt, um das ganze Zielbild auf einmal zu sehen.
:::

:::codebude{id="22ad3dc9ed05aab2f8786ff00b9b0941e41f9cbb4ab98ffca7a7ae287d01c235" compare pass="95" height="600px" dock="Python: Aufgabe 1: Punkte aus einer Liste"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

durchmesser = [50, 80, 40, 100, 40]

penup()
goto(-180, 0)

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

durchmesser = [50, 80, 40, 100, 40]

penup()
goto(-180, 0)

zaehler = 0
while zaehler < len(durchmesser):
    dot(durchmesser[zaehler])
    forward(90)
    zaehler = zaehler + 1
```

:::

::::collapsible{title="Tipp: Der Aufbau der Schleife"}

Übernimm den Aufbau aus dem Säulen-Beispiel oder aus der [Summen-Aufgabe](./01-einfuehrung):

```python
zaehler = 0
while zaehler < len(durchmesser):
    # einen Punkt zeichnen und weiterrücken
    zaehler = zaehler + 1
```

::::

:::protect{password="turtle-5-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

durchmesser = [50, 80, 40, 100, 40]

penup()
goto(-180, 0)

zaehler = 0
while zaehler < len(durchmesser):
    dot(durchmesser[zaehler])
    forward(90)
    zaehler = zaehler + 1
```

:::

## Aufgabe 2: Die Liste hinter dem Bild

:::snippet{#aufgabe}
Diesmal ist es umgekehrt: Das Programm ist fertig, nur die **Liste** stimmt noch nicht.

a) Finde die Liste `hoehen`, aus der das Zielbild entstanden ist. Ändere dafür **nur** die Liste, nicht die Schleife. Alle Höhen sind Vielfache von 20.

b) Woran erkennst du am Zielbild, wie viele Elemente die Liste hat?
:::

:::codebude{id="91082e91a74a54a419241281e11664cb3aeaaa30b8b5e9a7ae4aad5c0162f61c" compare pass="95" height="600px" dock="Python: Aufgabe 2: Die Liste hinter dem Bild"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

# Nur diese Liste sollst du ändern
hoehen = [100]

pensize(20)
penup()
goto(-100, -150)
left(90)

zaehler = 0
while zaehler < len(hoehen):
    pendown()
    forward(hoehen[zaehler])
    penup()
    backward(hoehen[zaehler])
    right(90)
    forward(40)
    left(90)
    zaehler = zaehler + 1
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

hoehen = [120, 60, 200, 160, 40, 100]

pensize(20)
penup()
goto(-100, -150)
left(90)

zaehler = 0
while zaehler < len(hoehen):
    pendown()
    forward(hoehen[zaehler])
    penup()
    backward(hoehen[zaehler])
    right(90)
    forward(40)
    left(90)
    zaehler = zaehler + 1
```

:::

::::collapsible{title="Tipp: So findest du die Höhen"}

- Zieh die **Trennlinie** langsam über eine Säule: Ragt deine Säule über die des Ziels hinaus, oder fehlt ein Stück?
- **Unterschiede** markiert genau die Stellen, die noch nicht passen. Fang mit der ersten Säule an und arbeite dich nach rechts vor.
- Zum Vergleich: Die Säule aus dem Startprogramm ist 100 hoch.

::::

:::protect{password="turtle-5-1-7" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```python
hoehen = [120, 60, 200, 160, 40, 100]
```

b) Die Schleife zeichnet für **jedes** Element genau eine Säule. Sechs Säulen im Bild bedeuten also sechs Elemente in der Liste.

:::

## Aufgabe 3: Texte in Listen

:::snippet{#aufgabe}
Man kann auch Texte in Listen speichern:

```python
farben = ["red", "green", "red", "blue", "magenta"]
```

Zeichne mithilfe dieser Liste verschiedenfarbige Punkte wie im Zielbild. Jeder Punkt hat den Durchmesser 40, die Mittelpunkte liegen 80 Pixel auseinander.
:::

:::codebude{id="31c9b587a4ff4899fde655b0741c01d673826f2d37c650dbdbca4cbccd78924a" compare pass="95" height="600px" dock="Python: Aufgabe 3: Texte in Listen"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

farben = ["red", "green", "red", "blue", "magenta"]

penup()
goto(-160, 0)

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

farben = ["red", "green", "red", "blue", "magenta"]

penup()
goto(-160, 0)

zaehler = 0
while zaehler < len(farben):
    pencolor(farben[zaehler])
    dot(40)
    forward(80)
    zaehler = zaehler + 1
```

:::

::::collapsible{title="Tipp"}

Ein Element der Liste ist hier ein Text wie `"red"`. Du kannst es direkt an `pencolor` übergeben: `pencolor(farben[zaehler])`.

::::

:::protect{password="turtle-5-1-8" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

farben = ["red", "green", "red", "blue", "magenta"]

penup()
goto(-160, 0)

zaehler = 0
while zaehler < len(farben):
    pencolor(farben[zaehler])
    dot(40)
    forward(80)
    zaehler = zaehler + 1
```

:::
