---
title: Das Maximum finden
index: 4
permaid: turtle-listen-maximum
---

# Das Maximum finden

Eine typische Frage an eine Liste lautet: Welcher Wert ist der größte? Dafür musst du jedes Element ansehen und dir den bisher größten merken.

## Aufgabe 1: Das Maximum finden

:::snippet{#aufgabe}
Gegeben ist die folgende Vorlage. Ergänze den fehlenden Programmtext so, dass am Ende in der Variablen `maximum` immer die **größte** Zahl der Liste steht.

Teste deine Lösung mit verschiedenen Werten in der Liste.
:::

:::pyide{id="0910dd9c1bf5efb9b0036be5d63c1a45d79591d81df36de8478dc2c75831af04" dock="Python: Aufgabe 1: Das Maximum finden"}

```python
def maximum(zahlen):
    groesstes = 0
    zaehler = 0
    while zaehler < len(zahlen):
        # Hier fehlt etwas!
        zaehler = zaehler + 1
    return groesstes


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
if maximum([7]) == 7:
    print("Bestanden: Bei einer einelementigen Liste ist das Maximum das Element selbst")
else:
    print("Nicht bestanden: erwartet 7, erhalten", maximum([7]))
```

```python file="test_3.py" role="test" hidden
#SCRIPT#
if maximum([5, 5, 5]) == 5:
    print("Bestanden: Auch bei gleichen Werten stimmt das Ergebnis")
else:
    print("Nicht bestanden: erwartet 5, erhalten", maximum([5, 5, 5]))
```

:::

::::collapsible{title="Tipp 1: Die Idee"}

Stell dir vor, du gehst mit einem Zettel an einer Reihe von Personen entlang und willst die größte finden.

Auf dem Zettel steht immer die bisher größte Körpergröße. Bei jeder neuen Person vergleichst du – und schreibst nur dann etwas Neues auf, wenn sie größer ist.

::::

::::collapsible{title="Tipp 2: Als Code"}

```python
if zahlen[zaehler] > groesstes:
    groesstes = zahlen[zaehler]
```

::::

:::protect{password="turtle-5-1-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
def maximum(zahlen):
    groesstes = 0
    zaehler = 0
    while zaehler < len(zahlen):
        if zahlen[zaehler] > groesstes:
            groesstes = zahlen[zaehler]
        zaehler = zaehler + 1
    return groesstes
```

:::

## Zusatzaufgabe: Ein Problem mit negativen Zahlen

:::snippet{#aufgabe}
Das Programm aus Aufgabe 1 liefert möglicherweise **falsche Werte**, wenn die Liste ausschließlich negative Zahlen enthält.

a) Probiere es aus: Was liefert deine Lösung für `[-5, -20, -3]`? Was wäre richtig?

b) Erkläre, woran das liegt.

c) Modifiziere das Programm so, dass es auch dann das korrekte Ergebnis liefert.
:::

::::collapsible{title="Tipp zu b)"}

Die Startbelegung `groesstes = 0` behauptet im Grunde: „Ich habe schon eine Zahl gesehen, nämlich die 0." Das ist aber gar nicht wahr – und die 0 ist größer als jede negative Zahl.

::::

::::collapsible{title="Tipp zu c)"}

Belege `groesstes` nicht mit 0, sondern mit dem **ersten Element der Liste**. Das ist garantiert eine Zahl, die wirklich vorkommt.

```python
groesstes = zahlen[0]
```

::::

---

## Selbsttest

::::multievent

**1. Warum ist groesstes = 0 als Startwert beim Maximum problematisch?**

{r2{Weil 0 keine Zahl ist}}

{r2{!Weil 0 größer ist als alle negativen Zahlen der Liste}}

{r2{Weil die Liste leer sein könnte}}

{h{Was passiert bei einer Liste, die nur negative Zahlen enthält?}}
{H{Richtig! Dann bliebe fälschlicherweise die 0 als Ergebnis stehen.}}

::::
