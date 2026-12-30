---
title: for-in-Schleifen
index: 5
permaid: turtle-for-schleifen
---

# `for-in`-Schleifen

Bisher hast du Listen immer mit einem Zähler durchlaufen:

```python
zaehler = 0
while zaehler < len(hoehen):
    forward(hoehen[zaehler])
    zaehler = zaehler + 1
```

Das funktioniert – ist aber umständlich. Für den häufigsten Fall gibt es eine kürzere Schreibweise.

## Aufgabe 1: Eine neue Art von Schleife

:::snippet{#aufgabe}
Wir betrachten eine Modifikation des Säulen-Beispiels aus der [Einführung](./01-einfuehrung).

Analysiere, wie die hier neu eingeführte Art von Schleife funktioniert. Vergleiche sie Zeile für Zeile mit der Version mit Zähler.
:::

:::codebude{id="2d8791bb9f85b250fb92104810d4a4873f1b59e0dde9634e398095466a5835b0" dock="Python: Aufgabe 1: Eine neue Art von Schleife"}

```python
from turtle import *
shape("turtle")
screensize(400, 300)
speed(0)

pensize(20)
penup()
goto(-60, -80)
left(90)
pendown()

hoehen = [40, 60, 20, 100, 80]

for zahl in hoehen:
    forward(zahl)
    backward(zahl)
    penup()
    right(90)
    forward(20)
    left(90)
    pendown()
```

:::

:::snippet{#merken}
- `for zahl in hoehen:` bedeutet: **„Nimm nacheinander jedes Element der Liste und nenne es `zahl`."**
- Die Schleifenvariable enthält direkt den **Wert**, nicht den Index. Du brauchst also kein `hoehen[...]` mehr.
- Der Zähler entfällt vollständig: kein `zaehler = 0`, kein `len(...)`, kein `zaehler = zaehler + 1`.
- Diese Schleifenform heißt **for-each-Schleife** („für jedes Element").

Die dir bekannte Form `for i in range(10):` ist übrigens dasselbe Prinzip: `range(10)` erzeugt die Zahlen 0 bis 9, und die Schleife geht sie der Reihe nach durch.
:::

## Aufgabe 2: Wann passt welche Schleife?

:::snippet{#aufgabe}
Beurteile, ob sich diese Aufgaben ebenfalls mit der neuen Schleifenform umsetzen lassen:

a) die **Punkte** aus der Liste `durchmesser` ([Zeichnen mit Listen](./02-zeichnen-mit-listen)),

b) die **Bäume** aus den beiden Listen `durchmesser` und `hoehen` ([Zwei Listen und Wahrheitswerte](./03-mehrere-listen)).

Modifiziere die Programme oder erkläre, warum es nicht sinnvoll wäre.
:::

::textinput{placeholder="Bei a) ... / Bei b) ..."}

::::collapsible{title="Auflösung"}

**a) Ja, problemlos.** Es gibt nur eine Liste, und wir brauchen nur die Werte:

```python
for d in durchmesser:
    dot(d)
    forward(90)
```

**b) Nein, hier nicht sinnvoll.** Wir brauchen bei jedem Schritt Werte aus **zwei** Listen, die zusammengehören. Die `for-in`-Schleife läuft aber immer nur über **eine** Liste – der Index zur Nummer des Baums fehlt dann.

**Faustregel:**

- Brauchst du nur die Werte einer Liste → `for-in`
- Brauchst du die Position, oder greifst du auf mehrere Listen gleichzeitig zu → Schleife mit Zähler

::::

## Aufgabe 3: Farben aus dem Zielbild

:::snippet{#aufgabe}
Das Zielbild besteht aus fünf senkrechten Streifen. Welche Farben sie haben, steht diesmal **nicht** im Text – du holst sie dir aus dem Zielbild.

a) Neben der Prozentzahl zeigt die Zeichenfläche die Farben des Zielbilds. Klickst du auf eine Farbe, wird ihr Wert (zum Beispiel `#2a9d8f`) kopiert. Baue damit die Liste `farben` – in der Reihenfolge von links nach rechts.

b) Zeichne die Streifen mit einer `for-in`-Schleife. Jeder Streifen ist 300 Pixel hoch und 60 Pixel breit (`pensize(60)`), die Mitten liegen 80 Pixel auseinander.
:::

:::codebude{id="072f0b38fde6e32ada447094d6188f9e503fa4613f3c1b0bcf009a37fa0ec729" compare pass="95" height="600px" dock="Python: Aufgabe 3: Farben aus dem Zielbild"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

# Trage hier die Farben aus dem Zielbild ein
farben = ["black"]

pensize(60)
penup()
goto(-160, -150)

# Deine for-in-Schleife
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

farben = ["#264653", "#2a9d8f", "#e9c46a", "#f4a261", "#e76f51"]

pensize(60)
penup()
goto(-160, -150)

for farbe in farben:
    pencolor(farbe)
    setheading(90)
    pendown()
    forward(300)
    penup()
    backward(300)
    setheading(0)
    forward(80)
```

:::

::::collapsible{title="Tipp 1: Welche Farbe gehört wohin?"}

Die Farbleiste sagt dir, **welche** Farben vorkommen, aber nicht, **wo**. Zieh die Trennlinie ganz nach links, dann siehst du das Zielbild. Hältst du **Ziel** gedrückt, siehst du es ebenfalls ganz.

::::

::::collapsible{title="Tipp 2: Ein Streifen"}

Ein Streifen ist eine dicke Linie nach oben. Danach geht die Turtle zurück nach unten und rückt nach rechts:

```python
pencolor(farbe)
setheading(90)
pendown()
forward(300)
penup()
backward(300)
setheading(0)
forward(80)
```

::::

:::protect{password="turtle-5-2-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

farben = ["#264653", "#2a9d8f", "#e9c46a", "#f4a261", "#e76f51"]

pensize(60)
penup()
goto(-160, -150)

for farbe in farben:
    pencolor(farbe)
    setheading(90)
    pendown()
    forward(300)
    penup()
    backward(300)
    setheading(0)
    forward(80)
```

Hier passt `for-in` gut: Du brauchst nur die Farben selbst, nicht ihre Position.

:::

---

## Selbsttest

::::multievent

**1. Was enthält die Variable zahl während des Durchlaufs? Die Schleife lautet: for zahl in hoehen:**

{r1{Den Index des Elements}}

{r1{!Den Wert des Elements}}

{r1{Die Länge der Liste}}

{h{Genau darin unterscheidet sich diese Schleife von der Variante mit Zähler.}}
{H{Richtig! Deshalb braucht man keine eckigen Klammern mehr.}}

**2. Wann ist eine Schleife mit Zähler besser geeignet?** (Mehrfachauswahl)

{c1{!Wenn man die Position eines Elements braucht}}

{c1{!Wenn man auf zwei Listen gleichzeitig zugreift}}

{c1{Wenn die Liste sehr lang ist}}

{c1{Wenn die Liste Texte enthält}}

{h{Denke an die Baum-Aufgabe mit zwei Listen.}}
{H{Richtig!}}

**3. Wie viele Durchläufe macht for x in werte: bei einer Liste mit 7 Elementen?**

{z{7}}

{h{Einmal pro Element.}}
{H{Richtig!}}

::::
