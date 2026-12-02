---
title: Auswerten mit for-in
index: 6
permaid: turtle-listen-auswerten
---

# Auswerten mit `for-in`

Mit der `for-in`-Schleife werden Auswertungen kurz und lesbar. Hier bestimmst du Maximum, Minimum und Mittelwert einer Liste – und stellst das Ergebnis zum Schluss als Diagramm dar.

## Aufgabe 1: Das Maximum – noch einmal

:::snippet{#aufgabe}
Modifiziere die Maximum-Funktion aus [Das Maximum finden](./04-maximum) so, dass sie die neue Schleifenform verwendet.

Denke daran, das Problem mit den negativen Zahlen gleich mit zu lösen.
:::

:::pyide{id="71a23b60d299fd5db21299f580e1a32b569c32faa79bfb88abb97e17d0e750c0" dock="Python: Aufgabe 1: Das Maximum – noch einmal"}

```python
def maximum(zahlen):
    # Dein Code hier
    return 0


print(maximum([40, 60, 20, 100, 80]))
```

```python file="test_1.py" role="test" hidden
#SCRIPT#
if maximum([40, 60, 20, 100, 80]) == 100:
    print("Bestanden: Das Maximum ist 100")
else:
    print("Nicht bestanden: erwartet 100, erhalten", maximum([40, 60, 20, 100, 80]))
```

```python file="test_2.py" role="test" hidden
#SCRIPT#
if maximum([-5, -20, -3]) == -3:
    print("Bestanden: Auch bei negativen Zahlen stimmt das Ergebnis")
else:
    print("Nicht bestanden: erwartet -3, erhalten", maximum([-5, -20, -3]))
```

```python file="test_3.py" role="test" hidden
#SCRIPT#
if maximum([7]) == 7:
    print("Bestanden: Einelementige Liste")
else:
    print("Nicht bestanden: erwartet 7, erhalten", maximum([7]))
```

:::

:::protect{password="turtle-5-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
def maximum(zahlen):
    groesstes = zahlen[0]
    for zahl in zahlen:
        if zahl > groesstes:
            groesstes = zahl
    return groesstes
```

:::

## Aufgabe 2: Das Minimum

:::snippet{#aufgabe}
Entwickle eine Funktion `minimum(zahlen)`, die die **kleinste** Zahl einer Liste bestimmt.
:::

:::pyide{id="f8cdca12ee722dd8d0117334c92fdaaa4bf0db9e52f0e6ce18272682d9b3fb5c" dock="Python: Aufgabe 2: Das Minimum"}

```python
def minimum(zahlen):
    # Dein Code hier
    return 0


print(minimum([40, 60, 20, 100, 80]))
```

```python file="test_1.py" role="test" hidden
#SCRIPT#
if minimum([40, 60, 20, 100, 80]) == 20:
    print("Bestanden: Das Minimum ist 20")
else:
    print("Nicht bestanden: erwartet 20, erhalten", minimum([40, 60, 20, 100, 80]))
```

```python file="test_2.py" role="test" hidden
#SCRIPT#
if minimum([-5, -20, -3]) == -20:
    print("Bestanden: Auch bei negativen Zahlen stimmt das Ergebnis")
else:
    print("Nicht bestanden: erwartet -20, erhalten", minimum([-5, -20, -3]))
```

:::

::::collapsible{title="Tipp"}

Du musst am Maximum nur zwei Kleinigkeiten ändern: den Namen der Variablen und die Richtung des Vergleichs.

::::

## Aufgabe 3: Der Mittelwert

:::snippet{#aufgabe}
Entwickle eine Funktion `mittelwert(zahlen)`, die den Mittelwert der Zahlen einer Liste berechnet.

**Hinweis:** Sind in der Liste zum Beispiel die Zahlen 10, 20 und 60 gespeichert, ist das Ergebnis 30.
:::

:::pyide{id="cb630301a5804d9cca26c6cc70be613a8e9e96d7d322055af95640d04c6b4290" dock="Python: Aufgabe 3: Der Mittelwert"}

```python
def mittelwert(zahlen):
    # Dein Code hier
    return 0


print(mittelwert([10, 20, 60]))
```

```python file="test_1.py" role="test" hidden
#SCRIPT#
if mittelwert([10, 20, 60]) == 30:
    print("Bestanden: Der Mittelwert ist 30")
else:
    print("Nicht bestanden: erwartet 30, erhalten", mittelwert([10, 20, 60]))
```

```python file="test_2.py" role="test" hidden
#SCRIPT#
if mittelwert([5, 5, 5, 5]) == 5:
    print("Bestanden: Bei gleichen Werten ist der Mittelwert dieser Wert")
else:
    print("Nicht bestanden: erwartet 5, erhalten", mittelwert([5, 5, 5, 5]))
```

```python file="test_3.py" role="test" hidden
#SCRIPT#
if mittelwert([1, 2]) == 1.5:
    print("Bestanden: Auch Kommaergebnisse stimmen")
else:
    print("Nicht bestanden: erwartet 1.5, erhalten", mittelwert([1, 2]))
```

:::

::::collapsible{title="Tipp 1: Zwei Schritte"}

Der Mittelwert ist die Summe aller Zahlen geteilt durch ihre Anzahl.

Die Summe bildest du mit einer `for-in`-Schleife, die Anzahl liefert `len(zahlen)`.

::::

::::collapsible{title="Tipp 2: Welche Division?"}

Achte darauf, die **normale** Division mit dem einfachen Schrägstrich zu verwenden. Mit der Ganzzahldivision würde bei `[1, 2]` fälschlicherweise 1 statt 1.5 herauskommen.

::::

:::protect{password="turtle-5-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
def mittelwert(zahlen):
    summe = 0
    for zahl in zahlen:
        summe = summe + zahl
    return summe / len(zahlen)
```

:::

## Zusatzaufgabe 1: Das Maximum hervorheben

:::snippet{#aufgabe}
Entwickelt werden soll ein Programm, das Folgendes leistet:

In einer Liste sind positive Werte vorgegeben. Die Turtle zeichnet dazu ein Säulendiagramm. Der **größte** dieser Werte wird dabei rot hervorgehoben, die übrigen Säulen sind schwarz. Kommt der maximale Wert mehrfach vor, wird er auch mehrfach markiert.

Jede Säule ist `wert * 1.6` hoch, die Säulen stehen 30 Pixel auseinander. Baue so das Zielbild nach.
:::

:::pyide{canvas compare pass=95 height="600px" dock="Python: Zusatzaufgabe 1: Das Maximum hervorheben"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

werte = [40, 60, 20, 100, 80, 100, 50]

pensize(20)
penup()
goto(-90, -120)
setheading(90)

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()


def maximum(zahlen):
    groesstes = zahlen[0]
    for zahl in zahlen:
        if zahl > groesstes:
            groesstes = zahl
    return groesstes


werte = [40, 60, 20, 100, 80, 100, 50]
groesstes = maximum(werte)

pensize(20)
penup()
goto(-90, -120)
setheading(90)

for wert in werte:
    if wert == groesstes:
        pencolor("red")
    else:
        pencolor("black")
    pendown()
    forward(wert * 1.6)
    penup()
    backward(wert * 1.6)
    right(90)
    forward(30)
    left(90)
```

:::

::::collapsible{title="Tipp 1: Zwei Durchgänge"}

Du brauchst zwei Schleifen nacheinander:

1. Zuerst das Maximum bestimmen – dafür kannst du deine Funktion aus Aufgabe 1 verwenden.
2. Dann zeichnen und bei jedem Wert prüfen, ob er dem Maximum entspricht.

::::

::::collapsible{title="Tipp 2: Warum zwei Durchgänge nötig sind"}

Beim Zeichnen der ersten Säule weißt du noch gar nicht, ob später eine höhere kommt. Das Maximum muss also **vorher** feststehen.

::::

:::protect{password="turtle-5-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()


def maximum(zahlen):
    groesstes = zahlen[0]
    for zahl in zahlen:
        if zahl > groesstes:
            groesstes = zahl
    return groesstes


werte = [40, 60, 20, 100, 80, 100, 50]
groesstes = maximum(werte)

pensize(20)
penup()
goto(-90, -120)
setheading(90)

for wert in werte:
    if wert == groesstes:
        pencolor("red")
    else:
        pencolor("black")
    pendown()
    forward(wert * 1.6)
    penup()
    backward(wert * 1.6)
    right(90)
    forward(30)
    left(90)
```

:::

## Zusatzaufgabe 2: Noch mehr Markierungen

:::snippet{#aufgabe}
Erweitere das Programm aus Zusatzaufgabe 1 so, dass auch das **Minimum** und der **Mittelwert** in geeigneter Weise markiert werden.

Überlege dir selbst, wie du den Mittelwert sinnvoll darstellst – er entspricht ja meist keiner der Säulen.
:::

::::collapsible{title="Tipp: Der Mittelwert als Linie"}

Zeichne den Mittelwert als **waagerechte Linie** quer über das Diagramm. Dafür musst du nur die Turtle auf die passende Höhe setzen und einmal quer laufen lassen.

::::

---

## Selbsttest

::::multievent

**1. Womit sollte man die Variable für das Maximum sinnvoll vorbelegen?**

{r2{Mit 0}}

{r2{!Mit dem ersten Element der Liste}}

{r2{Mit der Länge der Liste}}

{h{Was passierte bei einer Liste mit ausschließlich negativen Zahlen?}}
{H{Richtig! Das erste Element kommt garantiert in der Liste vor.}}

**2. Welche Division brauchst du für den Mittelwert?**

{r3{Die Ganzzahldivision}}

{r3{!Die normale Division}}

{r3{Den Modulo-Operator}}

{h{Der Mittelwert von 1 und 2 ist 1.5 – das darf nicht abgeschnitten werden.}}
{H{Richtig!}}

**3. Warum muss man beim markierten Säulendiagramm zweimal durch die Liste gehen?**

{r4{Weil Schleifen immer doppelt laufen}}

{r4{!Weil das Maximum feststehen muss, bevor gezeichnet wird}}

{r4{Weil man Listen nur einmal durchlaufen darf}}

{h{Was weiß man beim Zeichnen der ersten Säule über die späteren?}}
{H{Genau! Erst nach dem ersten Durchgang ist bekannt, welcher Wert der größte ist.}}

::::
