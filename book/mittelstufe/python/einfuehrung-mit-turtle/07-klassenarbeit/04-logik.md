---
title: "Üben: Logik"
index: 4
permaid: turtle-klassenarbeit-logik
---

# Üben: Logik

Diese Seite wiederholt [Kapitel 3](../03-logik/04-rueckblick): Wahrheitswerte, `and`, `or`, `not`, Wahrheitstafeln und die Vorfahrtsregeln. Bearbeite jede Aufgabe zuerst auf Papier.

## Aufgabe 1: Ausdrücke auswerten

:::snippet{#aufgabe}
Es gilt:

```python
a = 5
b = 10
regen = True
```

a) Notiere für jeden Ausdruck, ob er `True` oder `False` ergibt.

```python
a > 3 and b < 10              # 1
a > 3 or b < 10               # 2
not regen or a == 5           # 3
not (regen or a == 5)         # 4
a > b and regen or b == 10    # 5
a > b and (regen or b == 10)  # 6
```

b) Die Ausdrücke 5 und 6 unterscheiden sich nur durch die Klammern, liefern aber verschiedene Ergebnisse. Erkläre das mit den Vorfahrtsregeln.
:::

:::codebude{id="0aedc78c487c91aa4e99f137ce7b4310ad2255e098e42ff5cb1f77097088a42a" height="400px" dock="Python: Aufgabe 1: Ausdrücke auswerten"}

```python
a = 5
b = 10
regen = True

print(a > 3 and b < 10)
```

:::

:::protect{password="turtle-ka-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| Nr. | Rechnung | Ergebnis |
| --- | --- | --- |
| 1 | `True and False` | `False` |
| 2 | `True or False` | `True` |
| 3 | `False or True` | `True` |
| 4 | `not (True or True)` = `not True` | `False` |
| 5 | `(False and True) or True` = `False or True` | `True` |
| 6 | `False and (True or True)` = `False and True` | `False` |

b) `and` bindet stärker als `or`. In Ausdruck 5 wird deshalb zuerst `a > b and regen` ausgewertet (`False`), danach erst `or b == 10` – und das ist wahr. In Ausdruck 6 erzwingen die Klammern, dass zuerst das `or` ausgewertet wird. Danach steht `False and ...`, und das ist immer falsch.

:::

## Aufgabe 2: Eine Wahrheitstafel

:::snippet{#aufgabe}
Gegeben ist der Ausdruck

```python
(a or b) and not (a and b)
```

a) Stelle die Wahrheitstafel auf. Lege dafür Spalten für `a`, `b`, `a or b`, `a and b`, `not (a and b)` und das Ergebnis an.

b) Beschreibe in eigenen Worten, wann der Ausdruck wahr ist. Wie sagt man dazu im Alltag?
:::

::textinput{placeholder="Der Ausdruck ist wahr, wenn ..."}

:::protect{password="turtle-ka-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| a | b | a or b | a and b | not (a and b) | Ergebnis |
| --- | --- | --- | --- | --- | --- |
| False | False | False | False | True | **False** |
| False | True | True | False | True | **True** |
| True | False | True | False | True | **True** |
| True | True | True | True | False | **False** |

b) Der Ausdruck ist wahr, wenn **genau eine** der beiden Aussagen wahr ist. Im Alltag sagt man dazu „**entweder** … **oder** …“: Entweder Tee oder Kaffee – aber nicht beides.

:::

## Aufgabe 3: Darf ich mitfahren?

:::snippet{#aufgabe}
Am Eingang einer Achterbahn steht:

> Mitfahren darf, wer **mindestens 140 cm** groß ist und **entweder mindestens 12 Jahre** alt ist **oder** von einem Erwachsenen begleitet wird.

a) Schreibe die Funktion `darf_fahren(alter, groesse, begleitung)`. Sie soll `True` zurückgeben, wenn man mitfahren darf, sonst `False`. `begleitung` ist selbst ein Wahrheitswert.

b) Ein Kind schreibt die Bedingung ohne Klammern: `groesse >= 140 and alter >= 12 or begleitung`. Finde ein Beispiel, bei dem diese Fassung das falsche Ergebnis liefert.

Klicke auf **Testen**, um deine Funktion zu prüfen.
:::

:::codebude{id="3bbdff2326fec71e1929aaa22b09486e774abf31361737277821e2b19036ed0b" height="450px" dock="Python: Aufgabe 3: Darf ich mitfahren?"}

```python
def darf_fahren(alter, groesse, begleitung):
    # Dein Code hier
    return False


print(darf_fahren(13, 150, False))
```

```python file="test_1.py" role="test" hidden
from main import *


def test_1_13_jahre_und_150_cm_reichen():
    assert darf_fahren(13, 150, False) == True, "Mit 13 Jahren und 150 cm darf man fahren"
```

```python file="test_2.py" role="test" hidden
from main import *


def test_2_mit_10_jahren_ohne_begleitung_geht_es_nicht():
    assert darf_fahren(10, 150, False) == False, "Mit 10 Jahren ohne Begleitung darf man nicht fahren"
```

```python file="test_3.py" role="test" hidden
from main import *


def test_3_mit_begleitung_darf_auch_ein_10_jaehriger_fahren():
    assert darf_fahren(10, 150, True) == True, "Mit 10 Jahren, 150 cm und Begleitung darf man fahren"
```

```python file="test_4.py" role="test" hidden
from main import *


def test_4_unter_140_cm_hilft_auch_keine_begleitung():
    assert darf_fahren(15, 130, True) == False, "Mit 130 cm darf man nie fahren – auch nicht mit Begleitung"
```

```python file="test_5.py" role="test" hidden
from main import *


def test_5_genau_12_jahre_und_genau_140_cm_reichen():
    assert darf_fahren(12, 140, False) == True, "Mit genau 12 Jahren und genau 140 cm darf man fahren"
```

:::

::::collapsible{title="Tipp zu a)"}

Zerlege die Regel in zwei Teile, die beide erfüllt sein müssen:

1. groß genug
2. alt genug **oder** begleitet

Teil 2 gehört in Klammern, damit das `or` zuerst ausgewertet wird.

::::

:::protect{password="turtle-ka-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```python
def darf_fahren(alter, groesse, begleitung):
    return groesse >= 140 and (alter >= 12 or begleitung)
```

Auch eine Fassung mit `if` und `else` ist richtig, solange sie dieselbe Bedingung prüft.

b) Zum Beispiel `darf_fahren(15, 130, True)`: Ohne Klammern wird `(groesse >= 140 and alter >= 12) or begleitung` ausgewertet, also `False or True` – das ergibt `True`. Das Kind mit 130 cm dürfte also fahren, nur weil ein Erwachsener dabei ist.

:::
