---
title: "Üben: Listen"
index: 6
permaid: turtle-klassenarbeit-listen
---

# Üben: Listen

Diese Seite wiederholt [Kapitel 5](../05-listen/07-rueckblick): Index und Länge, Listen durchlaufen und auswerten, Zeichnen aus Listen. Bearbeite jede Aufgabe zuerst auf Papier.

## Aufgabe 1: Listen lesen

:::snippet{#aufgabe}
```python
werte = [4, 8, 15, 16, 23, 42]
print(len(werte))
print(werte[2])
print(werte[len(werte) - 2])
werte[0] = werte[1] + werte[2]
print(werte)

summe = 0
for w in werte:
    if w % 2 == 0:
        summe = summe + w
print(summe)
```

a) Notiere alle Ausgaben.

b) Beschreibe in einem Satz, was die Schleife am Ende berechnet.

c) Was passiert bei `print(werte[6])`? Begründe.
:::

:::codebude{id="e33b230fa3133ffe3bbbfe147fc7fed9bf85072d06e3e6b65fa0aa79549bdc9e" height="400px" dock="Python: Aufgabe 1: Listen lesen"}

```python
werte = [4, 8, 15, 16, 23, 42]
print(len(werte))
print(werte[2])
print(werte[len(werte) - 2])
werte[0] = werte[1] + werte[2]
print(werte)

summe = 0
for w in werte:
    if w % 2 == 0:
        summe = summe + w
print(summe)
```

:::

:::protect{password="turtle-ka-6-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```
6
15
23
[23, 8, 15, 16, 23, 42]
66
```

`werte[len(werte) - 2]` ist `werte[4]`, das vorletzte Element. `werte[0]` bekommt 8 + 15 = 23.

b) Die Schleife addiert alle **geraden** Zahlen der Liste: 8 + 16 + 42 = 66.

c) Python meldet einen Fehler, weil es den Index 6 nicht gibt. Die Liste hat 6 Elemente mit den Indizes 0 bis 5.

:::

## Aufgabe 2: Fehler finden

:::snippet{#aufgabe}
Das Programm soll alle Zahlen der Liste untereinander ausgeben.

```python
zahlen = [3, 7, 2]
i = 1
while i <= len(zahlen):
    print(zahlen[i])
    i = i + 1
```

a) Was gibt das Programm tatsächlich aus, bevor es abbricht?

b) Das Programm enthält **zwei** Fehler. Nenne beide und korrigiere sie.

c) Schreibe das Programm mit einer `for-in`-Schleife. Warum kann dir dabei keiner der beiden Fehler passieren?
:::

:::codebude{id="819e6558b3008f33a8873f1f0b5da3170668d1afdaaff8f82c0774c29440d60c" height="350px" dock="Python: Aufgabe 2: Fehler finden"}

```python
zahlen = [3, 7, 2]
i = 1
while i <= len(zahlen):
    print(zahlen[i])
    i = i + 1
```

:::

:::protect{password="turtle-ka-6-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es gibt `7` und `2` aus und bricht dann mit einem Fehler ab.

b)

1. `i` beginnt bei 1. Damit wird das **erste** Element (Index 0) übersprungen. Richtig: `i = 0`.
2. Die Bedingung `i <= len(zahlen)` lässt `i = 3` noch zu. Den Index 3 gibt es aber nicht. Richtig: `i < len(zahlen)`.

```python
zahlen = [3, 7, 2]
i = 0
while i < len(zahlen):
    print(zahlen[i])
    i = i + 1
```

c)

```python
zahlen = [3, 7, 2]
for zahl in zahlen:
    print(zahl)
```

Die `for-in`-Schleife kümmert sich selbst darum, bei welchem Element sie anfängt und wann sie aufhört. Es gibt keinen Index, den man falsch setzen kann.

:::

## Aufgabe 3: Auswerten mit Funktionen

:::snippet{#aufgabe}
a) Schreibe die Funktion `anzahl_groesser(zahlen, grenze)`. Sie gibt zurück, wie viele Zahlen der Liste **größer** als `grenze` sind.

b) Schreibe die Funktion `enthaelt(liste, wert)`. Sie gibt `True` zurück, wenn `wert` in der Liste vorkommt, sonst `False`.

Klicke auf **Testen**, um beide Funktionen zu prüfen.
:::

:::codebude{id="4185928ab7fbe4726ff5262b110a39172e2cda75ae35d23732d4aeec1ffdc8c6" height="450px" dock="Python: Aufgabe 3: Auswerten mit Funktionen"}

```python
def anzahl_groesser(zahlen, grenze):
    # Dein Code hier
    return 0


def enthaelt(liste, wert):
    # Dein Code hier
    return False


print(anzahl_groesser([3, 9, 12, 5, 20], 8))
print(enthaelt([3, 9, 12], 9))
```

```python file="test_1.py" role="test" hidden
from main import *


def test_1_9_12_und_20_sind_groesser_als_8():
    assert anzahl_groesser([3, 9, 12, 5, 20], 8) == 3, f"erwartet 3, erhalten {anzahl_groesser([3, 9, 12, 5, 20], 8)}"
```

```python file="test_2.py" role="test" hidden
from main import *


def test_2_gleich_grosse_zahlen_zaehlen_nicht_mit():
    assert anzahl_groesser([5, 5, 6], 5) == 1, f"Bei [5, 5, 6] und Grenze 5 erwartet 1, erhalten {anzahl_groesser([5, 5, 6], 5)}"
```

```python file="test_3.py" role="test" hidden
from main import *


def test_3_eine_leere_liste_enthaelt_keine_groesseren_zahlen():
    assert anzahl_groesser([], 0) == 0, f"Bei [] erwartet 0, erhalten {anzahl_groesser([], 0)}"
```

```python file="test_4.py" role="test" hidden
from main import *


def test_4_9_kommt_in_der_liste_vor():
    assert enthaelt([3, 9, 12], 9) == True, "9 kommt in [3, 9, 12] vor"
```

```python file="test_5.py" role="test" hidden
from main import *


def test_5_4_kommt_in_der_liste_nicht_vor():
    assert enthaelt([3, 9, 12], 4) == False, "4 kommt in [3, 9, 12] nicht vor"
```

```python file="test_6.py" role="test" hidden
from main import *


def test_6_auch_texte_werden_gefunden():
    assert enthaelt(["rot", "grün"], "grün") == True, " ".join(map(str, ("Nicht bestanden: \"grün\" kommt in [\"rot\", \"grün\"] vor",)))
```

:::

::::collapsible{title="Tipp zu a)"}

Das ist das Zählen aus Kapitel 5: ein Zähler, der bei 0 beginnt und bei jedem passenden Element um 1 wächst.

::::

::::collapsible{title="Tipp zu b)"}

Sobald du den Wert gefunden hast, kannst du sofort `return True` schreiben. Erst wenn die Schleife ganz durchgelaufen ist, steht fest, dass der Wert **nicht** vorkommt.

::::

:::protect{password="turtle-ka-6-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
def anzahl_groesser(zahlen, grenze):
    anzahl = 0
    for zahl in zahlen:
        if zahl > grenze:
            anzahl = anzahl + 1
    return anzahl


def enthaelt(liste, wert):
    for element in liste:
        if element == wert:
            return True
    return False
```

Ein häufiger Fehler bei `enthaelt`: ein `else: return False` innerhalb der Schleife. Dann wird nur das **erste** Element geprüft, weil die Funktion danach sofort endet.

:::

## Aufgabe 4: Balken aus zwei Listen

:::snippet{#aufgabe}
Baue das Zielbild nach. Es zeigt vier waagerechte Balken, die zu diesen Listen gehören:

```python
laengen = [120, 200, 80, 160]
farben = ["red", "orange", "gold", "green"]
```

Jeder Balken ist eine Linie mit der Stiftdicke 30. Alle Balken beginnen bei x = -150. Der oberste liegt auf der Höhe y = 120, jeder weitere 50 Schritte tiefer.

Begründe, welche Schleifenform du verwendest.
:::

:::codebude{id="5807af3cddbeaa2730053cb4ab39667f035d8ebd22dbdc79498a9f097ba4560e" compare pass="95" height="600px" dock="Python: Aufgabe 4: Balken aus zwei Listen"}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

laengen = [120, 200, 80, 160]
farben = ["red", "orange", "gold", "green"]

pensize(30)

# Dein Code hier
```

```python file="solution.py" role="solution" hidden
from turtle import *
shape("turtle")
speed(0)
hideturtle()

laengen = [120, 200, 80, 160]
farben = ["red", "orange", "gold", "green"]

pensize(30)

for i in range(len(laengen)):
    penup()
    goto(-150, 120 - i * 50)
    pendown()
    pencolor(farben[i])
    forward(laengen[i])
```

:::

:::protect{password="turtle-ka-6-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
from turtle import *
shape("turtle")
speed(0)
hideturtle()

laengen = [120, 200, 80, 160]
farben = ["red", "orange", "gold", "green"]

pensize(30)

for i in range(len(laengen)):
    penup()
    goto(-150, 120 - i * 50)
    pendown()
    pencolor(farben[i])
    forward(laengen[i])
```

Hier passt eine Schleife mit **Index**, denn für jeden Balken braucht man Werte aus **zwei** Listen an derselben Position. Eine `for-in`-Schleife liefert nur die Werte einer Liste. Auch eine `while`-Schleife mit Zähler ist richtig.

:::
