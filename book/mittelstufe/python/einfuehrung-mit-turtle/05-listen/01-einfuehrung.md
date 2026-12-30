---
title: Einführung in Listen
index: 1
permaid: turtle-listen-einfuehrung
---

# Einführung in Listen

## Aufgabe 1: Zwei Wege zum selben Bild

:::snippet{#aufgabe}
a) Analysiere die beiden folgenden Beispiele nacheinander. Beide erzeugen dasselbe Bild.

b) Formuliere Vermutungen über die neuen Aspekte im zweiten Beispiel: Was ist neu? Was wird damit gemacht? Was bewirken die neuen Schreibweisen?

c) Begründe, warum das zweite Beispiel besser umgesetzt ist.
:::

![Fünf Säulen unterschiedlicher Höhe](./01-saeulen-aus-liste.png)

**Erstes Beispiel – mit einzelnen Variablen**

:::codebude{id="9a72573cc1c1b897b60ceddbbab5463687027b6b6aff104a5772bde43e96b396" dock="Python: Aufgabe 1: Zwei Wege zum selben Bild"}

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

hoehe0 = 40
hoehe1 = 60
hoehe2 = 20
hoehe3 = 100
hoehe4 = 80

forward(hoehe0)
backward(hoehe0)
penup()
right(90)
forward(20)
left(90)
pendown()

forward(hoehe1)
backward(hoehe1)
penup()
right(90)
forward(20)
left(90)
pendown()

forward(hoehe2)
backward(hoehe2)
penup()
right(90)
forward(20)
left(90)
pendown()

forward(hoehe3)
backward(hoehe3)
penup()
right(90)
forward(20)
left(90)
pendown()

forward(hoehe4)
backward(hoehe4)
```

:::

**Zweites Beispiel – mit einer Liste**

:::codebude{id="d7c874eb62c63ada9710daa42a29e9f98cc2d15fd8a9fd9e16c8cd133e94cb2a" dock="Python: Aufgabe 1: Zwei Wege zum selben Bild (2)"}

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
zaehler = 0

while zaehler < len(hoehen):
    forward(hoehen[zaehler])
    backward(hoehen[zaehler])
    penup()
    right(90)
    forward(20)
    left(90)
    pendown()
    zaehler = zaehler + 1
```

:::

:::snippet{#merken}
- Eine **Liste** speichert mehrere Werte unter **einem** Namen: `hoehen = [40, 60, 20, 100, 80]`
- Die einzelnen Werte heißen **Elemente**. Auf sie greifst du über ihre Position zu: `hoehen[0]`, `hoehen[1]`, …
- **Gezählt wird ab 0!** Das erste Element ist `hoehen[0]`, das fünfte `hoehen[4]`.
- `len(hoehen)` liefert die **Länge** der Liste, hier also 5.
- Der letzte gültige Index ist deshalb immer `len(liste) - 1`.
:::

:::snippet{#brain}
Warum wird ab 0 gezählt? Das wirkt zunächst unlogisch, hat aber einen historischen Grund: Der Index gibt eigentlich an, **wie weit** ein Element vom Listenanfang entfernt ist. Das erste Element steht direkt am Anfang – der Abstand ist also 0.

Fast alle Programmiersprachen machen es so. Gewöhne dich früh daran, dann ersparst du dir viele Fehler.
:::

::::collapsible{title="Auflösung zu c)"}

Das zweite Beispiel ist aus mehreren Gründen besser:

1. **Es ist viel kürzer.** Der Zeichenvorgang steht nur einmal da statt fünfmal.
2. **Es ist leichter zu ändern.** Willst du eine sechste Säule, ergänzt du eine Zahl in der Liste – mehr nicht.
3. **Es ist weniger fehleranfällig.** Beim Kopieren des Blocks im ersten Beispiel vergisst man leicht, `hoehe1` in `hoehe2` zu ändern.
4. **Die Anzahl ist flexibel.** Durch `len(hoehen)` passt sich die Schleife automatisch an.

::::

## Aufgabe 2: Mit Listen arbeiten

:::snippet{#aufgabe}
Beschreibe, wie man die folgenden Punkte in einem Programm jeweils umsetzen kann. Teste es im Zweifel am Rechner.

- Die **Länge** einer Liste soll angezeigt werden.
- Die **komplette** Liste soll angezeigt werden.
- Der **allererste** Eintrag soll als einziger angezeigt werden.
- Ein Eintrag soll einen **neuen Wert** erhalten.
:::

:::codebude{id="62fdedc400da839150d22329c08bef076aa5cc0ecfd1119ed18546b84e5fcc34" dock="Python: Aufgabe 2: Mit Listen arbeiten"}

```python
zahlen = [40, 60, 20, 100, 80]

# Probiere hier aus
```

:::

:::protect{password="turtle-5-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
zahlen = [40, 60, 20, 100, 80]

print(len(zahlen))    # Länge: 5
print(zahlen)         # die ganze Liste
print(zahlen[0])      # nur der erste Eintrag: 40

zahlen[2] = 999       # der dritte Eintrag bekommt einen neuen Wert
print(zahlen)
```

:::

## Aufgabe 3: Das erste und das letzte Element

:::snippet{#aufgabe}
a) Vervollständige die Funktion `erstes(liste)`. Sie soll das **erste** Element der Liste zurückgeben.

b) Vervollständige die Funktion `letztes(liste)`. Sie soll das **letzte** Element zurückgeben – und zwar bei Listen **jeder** Länge.

Klicke auf **Testen**, um deine Funktionen mit weiteren Listen zu prüfen.
:::

:::codebude{id="a6530fea6b09aac0bf20a67f5d48ac26c56861293922efec5f2f943390e0ad99" height="450px" dock="Python: Aufgabe 3: Das erste und das letzte Element"}

```python
def erstes(liste):
    # Dein Code hier
    return 0


def letztes(liste):
    # Dein Code hier
    return 0


print(erstes([40, 60, 20, 100, 80]))
print(letztes([40, 60, 20, 100, 80]))
```

```python file="test_1.py" role="test" hidden
from main import *


def test_1_das_erste_element_ist_40():
    assert erstes([40, 60, 20, 100, 80]) == 40, f"erwartet 40, erhalten {erstes([40, 60, 20, 100, 80])}"
```

```python file="test_2.py" role="test" hidden
from main import *


def test_2_auch_bei_texten_stimmt_das_erste_element():
    assert erstes(["red", "green", "blue"]) == "red", " ".join(map(str, ("erwartet red, erhalten", erstes(["red", "green", "blue"]))))
```

```python file="test_3.py" role="test" hidden
from main import *


def test_3_das_letzte_element_ist_80():
    assert letztes([40, 60, 20, 100, 80]) == 80, f"erwartet 80, erhalten {letztes([40, 60, 20, 100, 80])}"
```

```python file="test_4.py" role="test" hidden
from main import *


def test_4_auch_bei_einer_kuerzeren_liste_stimmt_das_letzte():
    assert letztes([3, 9]) == 9, f"Bei [3, 9] erwartet 9, erhalten {letztes([3, 9])}"
```

```python file="test_5.py" role="test" hidden
from main import *


def test_5_bei_einer_einelementigen_liste_ist_das_letzte():
    assert letztes([7]) == 7, f"Bei [7] erwartet 7, erhalten {letztes([7])}"
```

:::

::::collapsible{title="Tipp zu b)"}

Mit `liste[4]` klappt es nur bei Listen mit genau fünf Elementen – die Tests prüfen aber auch kürzere Listen.

Der letzte gültige Index hängt von der Länge der Liste ab. Schau noch einmal in den Merkkasten oben.

::::

:::protect{password="turtle-5-1-5" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
def erstes(liste):
    return liste[0]


def letztes(liste):
    return liste[len(liste) - 1]
```

:::

## Aufgabe 4: Alle Elemente zusammenzählen

:::snippet{#aufgabe}
a) Die Funktion `summe(zahlen)` soll alle Zahlen der Liste zusammenzählen. Die Schleife ist schon da – ergänze die fehlende Zeile.

b) Ein Test prüft die **leere Liste** `[]`. Erkläre, warum deine Funktion dafür 0 liefert, obwohl du dafür nichts extra programmiert hast.
:::

:::codebude{id="3b070240cb95da1066a6affc9b4d76ca6f22e69d9f3f7e780d97e4d0c580de62" height="450px" dock="Python: Aufgabe 4: Alle Elemente zusammenzählen"}

```python
def summe(zahlen):
    ergebnis = 0
    zaehler = 0
    while zaehler < len(zahlen):
        # Hier fehlt eine Zeile
        zaehler = zaehler + 1
    return ergebnis


print(summe([40, 60, 20, 100, 80]))
```

```python file="test_1.py" role="test" hidden
from main import *


def test_1_die_summe_ist_300():
    assert summe([40, 60, 20, 100, 80]) == 300, f"erwartet 300, erhalten {summe([40, 60, 20, 100, 80])}"
```

```python file="test_2.py" role="test" hidden
from main import *


def test_2_bei_einer_einelementigen_liste_ist_die_summe_das():
    assert summe([7]) == 7, f"Bei [7] erwartet 7, erhalten {summe([7])}"
```

```python file="test_3.py" role="test" hidden
from main import *


def test_3_auch_negative_zahlen_werden_richtig_gezaehlt():
    assert summe([3, -1]) == 2, f"Bei [3, -1] erwartet 2, erhalten {summe([3, -1])}"
```

```python file="test_4.py" role="test" hidden
from main import *


def test_4_die_leere_liste_hat_die_summe_0():
    assert summe([]) == 0, f"Bei [] erwartet 0, erhalten {summe([])}"
```

:::

::::collapsible{title="Tipp zu a)"}

In jedem Durchlauf kommt **ein** Element zum bisherigen Ergebnis dazu. Welches Element gerade dran ist, verrät dir der Zähler: `zahlen[zaehler]`.

::::

:::protect{password="turtle-5-1-6" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```python
def summe(zahlen):
    ergebnis = 0
    zaehler = 0
    while zaehler < len(zahlen):
        ergebnis = ergebnis + zahlen[zaehler]
        zaehler = zaehler + 1
    return ergebnis
```

b) Bei `[]` ist `len(zahlen)` gleich 0. Die Bedingung `0 < 0` ist sofort falsch, die Schleife läuft also kein einziges Mal. Zurückgegeben wird der Startwert von `ergebnis` – und der ist 0.

:::

---

## Selbsttest

::::multievent

**1. Welchen Wert liefert zahlen[1]? Die Liste lautet: 40, 60, 20, 100, 80**

{z{60}}

{h{Achtung: Gezählt wird ab 0.}}
{H{Richtig! Der Index 1 bezeichnet das zweite Element.}}

**2. Was liefert len() bei dieser Liste zurück?**

{z{5}}

{h{len liefert die Anzahl der Elemente.}}
{H{Richtig!}}

**3. Was ist der größte gültige Index bei einer Liste mit 5 Elementen?**

{z{4}}

{h{Der erste Index ist 0, nicht 1.}}
{H{Richtig! Der letzte Index ist immer die Länge minus eins.}}

**4. Welche Vorteile hat eine Liste gegenüber vielen Einzelvariablen?** (Mehrfachauswahl)

{c1{!Man kann mit einer Schleife über alle Werte gehen}}

{c1{!Man kann problemlos Werte ergänzen}}

{c1{!Die Anzahl lässt sich mit len abfragen}}

{c1{Die Werte werden automatisch sortiert}}

{h{Eine der Aussagen stimmt nicht – Listen sortieren nichts von allein.}}
{H{Richtig!}}

**5. Was passiert bei zahlen[2] = 999?**

{r1{Es wird ein neues Element angehängt}}

{r1{!Das dritte Element bekommt den Wert 999}}

{r1{Die ganze Liste wird auf 999 gesetzt}}

{h{Denke daran, ab wo gezählt wird.}}
{H{Richtig!}}

::::
