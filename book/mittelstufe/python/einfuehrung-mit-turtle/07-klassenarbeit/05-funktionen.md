---
title: "Üben: Funktionen"
index: 5
permaid: turtle-klassenarbeit-funktionen
---

# Üben: Funktionen

Diese Seite wiederholt [Kapitel 4](../04-funktionen/05-rueckblick): Funktionen definieren und aufrufen, Parameter und Argumente, Rückgabewerte. Bearbeite jede Aufgabe zuerst auf Papier.

## Aufgabe 1: Was wird ausgegeben?

:::snippet{#aufgabe}
```python
def flaeche(breite, hoehe):
    return breite * hoehe


def zeige(text, zahl):
    print(text, zahl)


def verdopple(zahl):
    zahl = zahl * 2
    print("innen:", zahl)


a = flaeche(3, 4)
zeige("Fläche:", a)
zeige("Summe:", flaeche(2, 5) + flaeche(1, 1))
verdopple(a)
print("außen:", a)
```

a) Notiere alle Ausgaben in der richtigen Reihenfolge.

b) Nenne in der Zeile `zeige("Fläche:", a)` die **Argumente** und in der Definition von `zeige` die **Parameter**.

c) Warum gibt die letzte Zeile nicht 24 aus, obwohl `verdopple(a)` vorher aufgerufen wurde?

d) Welche der drei Funktionen kann man in einer Rechnung weiterverwenden? Begründe.
:::

:::pyide{height="450px" dock="Python: Aufgabe 1: Was wird ausgegeben?"}

```python
def flaeche(breite, hoehe):
    return breite * hoehe


def zeige(text, zahl):
    print(text, zahl)


def verdopple(zahl):
    zahl = zahl * 2
    print("innen:", zahl)


a = flaeche(3, 4)
zeige("Fläche:", a)
zeige("Summe:", flaeche(2, 5) + flaeche(1, 1))
verdopple(a)
print("außen:", a)
```

:::

:::protect{password="turtle-ka-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```
Fläche: 12
Summe: 11
innen: 24
außen: 12
```

b) Argumente: `"Fläche:"` und `a` (mit dem Wert 12). Parameter: `text` und `zahl`.

c) Beim Aufruf bekommt der Parameter `zahl` den **Wert** von `a`, also 12. Innerhalb der Funktion wird nur `zahl` verändert, nicht `a`. Die Variable `a` außerhalb der Funktion bleibt deshalb 12.

d) Nur `flaeche`, denn nur sie **gibt** mit `return` einen Wert **zurück**. `zeige` und `verdopple` geben nur etwas aus und liefern `None`.

:::

## Aufgabe 2: Funktionen mit Rückgabewert

:::snippet{#aufgabe}
a) Schreibe die Funktion `umfang(breite, hoehe)`. Sie gibt den Umfang eines Rechtecks zurück.

b) Schreibe die Funktion `ist_teilbar(zahl, teiler)`. Sie gibt `True` zurück, wenn `zahl` ohne Rest durch `teiler` teilbar ist, sonst `False`.

Klicke auf **Testen**, um beide Funktionen zu prüfen.
:::

:::pyide{height="450px" dock="Python: Aufgabe 2: Funktionen mit Rückgabewert"}

```python
def umfang(breite, hoehe):
    # Dein Code hier
    return 0


def ist_teilbar(zahl, teiler):
    # Dein Code hier
    return False


print(umfang(3, 4))
print(ist_teilbar(12, 4))
```

```python file="test_1.py" role="test" hidden
#SCRIPT#
if umfang(3, 4) == 14:
    print("Bestanden: Ein Rechteck mit 3 und 4 hat den Umfang 14")
else:
    print("Nicht bestanden: umfang(3, 4) ergibt", umfang(3, 4), "statt 14")
```

```python file="test_2.py" role="test" hidden
#SCRIPT#
if umfang(10, 10) == 40:
    print("Bestanden: Ein Quadrat mit Seite 10 hat den Umfang 40")
else:
    print("Nicht bestanden: umfang(10, 10) ergibt", umfang(10, 10), "statt 40")
```

```python file="test_3.py" role="test" hidden
#SCRIPT#
if ist_teilbar(12, 4) == True:
    print("Bestanden: 12 ist durch 4 teilbar")
else:
    print("Nicht bestanden: 12 ist durch 4 teilbar")
```

```python file="test_4.py" role="test" hidden
#SCRIPT#
if ist_teilbar(13, 4) == False:
    print("Bestanden: 13 ist nicht durch 4 teilbar")
else:
    print("Nicht bestanden: 13 ist nicht durch 4 teilbar")
```

```python file="test_5.py" role="test" hidden
#SCRIPT#
if ist_teilbar(7, 7) == True:
    print("Bestanden: Jede Zahl ist durch sich selbst teilbar")
else:
    print("Nicht bestanden: 7 ist durch 7 teilbar")
```

:::

::::collapsible{title="Tipp zu b)"}

Ob beim Teilen ein Rest bleibt, verrät dir der Operator `%`.

::::

:::protect{password="turtle-ka-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
def umfang(breite, hoehe):
    return 2 * breite + 2 * hoehe


def ist_teilbar(zahl, teiler):
    return zahl % teiler == 0
```

Bei `ist_teilbar` ist der Vergleich `zahl % teiler == 0` selbst schon ein Wahrheitswert. Ein `if` mit `return True` und `return False` ist auch richtig, aber länger.

:::

## Aufgabe 3: Quadrate mit Parametern

:::snippet{#aufgabe}
Das Hauptprogramm unten ist fertig. Es ruft die Funktion `quadrat(x, y, seite, farbe)` viermal auf.

Schreibe die Funktion so, dass sie ein gefülltes Quadrat zeichnet. Seine **linke untere Ecke** liegt bei (x, y). Vergleiche dein Bild mit dem Zielbild.
:::

:::pyide{canvas compare pass=95 height="600px" dock="Python: Aufgabe 3: Quadrate mit Parametern"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()


def quadrat(x, y, seite, farbe):
    # Dein Code hier
    pass


# Hauptprogramm – hier musst du nichts ändern
quadrat(-250, -100, 60, "red")
quadrat(-160, -100, 90, "orange")
quadrat(-40, -100, 120, "gold")
quadrat(110, -100, 150, "green")
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()


def quadrat(x, y, seite, farbe):
    penup()
    goto(x, y)
    setheading(0)
    pendown()
    fillcolor(farbe)
    begin_fill()
    for i in range(4):
        forward(seite)
        left(90)
    end_fill()


quadrat(-250, -100, 60, "red")
quadrat(-160, -100, 90, "orange")
quadrat(-40, -100, 120, "gold")
quadrat(110, -100, 150, "green")
```

:::

::::collapsible{title="Tipp: Was gehört in die Funktion?"}

Alles, was für **jedes** Quadrat gleich abläuft: Stift hoch, zur Ecke, Stift runter, Füllfarbe setzen, vier Seiten mit einer Schleife, Füllen beenden. Nur die Werte `x`, `y`, `seite` und `farbe` sind jedes Mal anders – genau dafür gibt es die Parameter.

::::

:::protect{password="turtle-ka-5-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
def quadrat(x, y, seite, farbe):
    penup()
    goto(x, y)
    setheading(0)
    pendown()
    fillcolor(farbe)
    begin_fill()
    for i in range(4):
        forward(seite)
        left(90)
    end_fill()
```

`setheading(0)` ist nicht unbedingt nötig, weil die Turtle nach vier Linksdrehungen um 90° wieder nach rechts schaut. Es schadet aber nicht und macht die Funktion sicherer.

:::
