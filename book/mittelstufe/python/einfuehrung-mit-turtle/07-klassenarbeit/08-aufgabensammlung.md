---
title: Aufgabensammlung
index: 8
permaid: turtle-klassenarbeit-aufgabensammlung
---

<!-- Übertragen aus schule-material: informatik/book/k10/computerprogramme-mit-system-entwickeln/xx-aufgaben/aufgabensammlung-klassenarbeit-2.typ (UV-INF-SEK1-10-01 „Computerprogramme mit System entwickeln“). Vorbereitung auf die 2. Klassenarbeit (Kap. 3 und 4, ohne Listen). -->

# Aufgabensammlung: Logik und Funktionen

Diese Sammlung übt [Kapitel 3 (Logik)](../03-logik/04-rueckblick) und [Kapitel 4 (Funktionen)](../04-funktionen/05-rueckblick) – ohne Listen. Weitere Übungen dazu findest du auf den Seiten [Üben: Logik](./04-logik) und [Üben: Funktionen](./05-funktionen).

:::snippet{#merken}
Bearbeite jede Aufgabe **ohne Rechner** – so wie in der Arbeit. Quelltext schreibst du in dein Heft. Erst danach öffnest du **Selbst prüfen** unter der Aufgabe: Dort kreuzt du deine Ergebnisse an oder probierst sie im Editor aus. Zum Schluss vergleichst du mit der Lösung.
:::

## Überblick

| Teil | Aufgabe | Das kannst du danach | Nachlesen |
| --- | --- | --- | --- |
| A: Funktionen | 1 | bei einem Funktionsaufruf erkennen, ob er Parameter hat und ob er einen Wert zurückgibt | [Parameter](../04-funktionen/02-funktionen-mit-parametern), [Rückgabewert](../04-funktionen/03-funktionen-mit-rueckgabewert) |
| | 2 | ein Programm mit eigenen Funktionen verfolgen und den Unterschied zwischen `return` und `print` erklären | [Rückgabewert](../04-funktionen/03-funktionen-mit-rueckgabewert) |
| B: Logik | 3 | Ausdrücke mit `and`, `or` und `not` nach den Vorfahrtsregeln auswerten | [Logische Verknüpfungen](../03-logik/01-logische-verknuepfungen), [Vorfahrtsregeln](../03-logik/03-vorfahrtsregeln) |
| | 4 | eine Wahrheitstafel aufstellen und in Worten deuten | [Logische Verknüpfungen](../03-logik/01-logische-verknuepfungen) |
| | 5 | eine Regel aus einem Text als Bedingung schreiben – und umgekehrt | [Vorfahrtsregeln](../03-logik/03-vorfahrtsregeln) |
| C: Logik und Funktionen | 6 | vorhersagen, was ein Turtle-Programm mit Bedingung zeichnet, und die Bedingung gezielt ändern | [Logische Verknüpfungen](../03-logik/01-logische-verknuepfungen) |
| | 7 | eine Funktion schreiben, die `True` oder `False` zurückgibt | [Rückgabewert](../04-funktionen/03-funktionen-mit-rueckgabewert) |
| | 8 | einen Fehler in einer Funktion mit einem passenden Testfall nachweisen | [Rückgabewert](../04-funktionen/03-funktionen-mit-rueckgabewert) |
| | 9 | eine eigene Funktion in einer anderen wiederverwenden, auch mit `not` | [Rückgabewert](../04-funktionen/03-funktionen-mit-rueckgabewert) |
| Zusatz | 10 | Bedingungen und Funktionen kürzer schreiben | [Vorfahrtsregeln](../03-logik/03-vorfahrtsregeln) |

## Teil A: Funktionen

### Aufgabe 1: Parameter und Rückgabewert

:::snippet{#aufgabe}
Gib für jeden Aufruf an, ob er **Parameter** bekommt und ob er einen **Rückgabewert** liefert.

| Aufruf | Parameter? | Rückgabewert? |
| --- | --- | --- |
| `right(45)` | | |
| `ycor()` | | |
| `pendown()` | | |
| `randint(0, 9)` | | |
| `print("Hallo")` | | |
:::

:::::collapsible{title="Selbst prüfen"}

::::multievent{id="turtle-ka-8-a1"}

Kreuze für jeden Aufruf an.

**right(45)** – Parameter: {r1{!ja}} {r1{nein}} – Rückgabewert: {r2{ja}} {r2{!nein}}

**ycor()** – Parameter: {r3{ja}} {r3{!nein}} – Rückgabewert: {r4{!ja}} {r4{nein}}

**pendown()** – Parameter: {r5{ja}} {r5{!nein}} – Rückgabewert: {r6{ja}} {r6{!nein}}

**randint(0, 9)** – Parameter: {r7{!ja}} {r7{nein}} – Rückgabewert: {r8{!ja}} {r8{nein}}

**print("Hallo")** – Parameter: {r9{!ja}} {r9{nein}} – Rückgabewert: {r10{ja}} {r10{!nein}}

{h{Ein Rückgabewert ist ein Wert, mit dem man weiterrechnen kann. Etwas auf dem Bildschirm anzeigen ist kein Rückgabewert.}}
{H{Richtig! Nur ycor und randint liefern einen Wert zurück.}}

::::

:::::

:::collapsible{title="Lösung"}

| Aufruf | Parameter | Rückgabewert |
| --- | --- | --- |
| `right(45)` | ja | nein |
| `ycor()` | nein | ja (y-Koordinate) |
| `pendown()` | nein | nein |
| `randint(0, 9)` | ja (zwei) | ja (Zufallszahl) |
| `print("Hallo")` | ja | nein – es wird nur etwas angezeigt |

:::

### Aufgabe 2: Programm mit Funktionen verfolgen

:::snippet{#aufgabe}
```python
def verdoppeln(zahl):
    return 2 * zahl

def plus_drei(zahl):
    print(zahl + 3)

def preis(anzahl, einzelpreis):
    return anzahl * einzelpreis

p = preis(3, 4)
q = verdoppeln(p) - 5
plus_drei(q)
print(p, q)
```

a) Gib die Werte von `p` und `q` und die Ausgabe des Programms an.

b) Gib an, was `print(verdoppeln(verdoppeln(3)) + preis(2, 5))` ausgibt.

c) Tim schreibt `r = plus_drei(5)` und danach `print(r * 2)`. Beschreibe, was passiert, und erkläre, warum.

d) Ändere `plus_drei` so, dass Tims Programm `16` ausgibt.
:::

:::::collapsible{title="Selbst prüfen"}

::::multievent{id="turtle-ka-8-a2"}

a) Wert von p: {z{12}} – Wert von q: {z{19}}

Erste Zeile der Ausgabe: {t{22}} – zweite Zeile der Ausgabe: {t{12 19}}

{h{Rechne zuerst p aus, dann q. Achte darauf, dass plus_drei selbst etwas ausgibt – und zwar vor dem letzten print.}}
{H{Richtig! plus_drei(19) gibt 22 aus, danach folgt 12 19.}}

b) Ausgabe: {z{22}}

{h{Werte zuerst den inneren Aufruf verdoppeln(3) aus.}}
{H{Richtig! 12 + 10 = 22.}}

c) Was passiert bei r = plus_drei(5) und danach print(r * 2)?

{r1{Es wird 16 ausgegeben.}}

{r1{Es wird erst 8 und dann 16 ausgegeben.}}

{r1{!Es wird 8 ausgegeben, danach bricht das Programm mit einem Fehler ab.}}

{r1{Es wird gar nichts ausgegeben.}}

{h{Hat plus_drei ein return? Welchen Wert bekommt r dann?}}
{H{Richtig! Ohne return bekommt r den Wert None – damit kann man nicht rechnen.}}

::::

:::codebude{id="e0d10407629b87989eebcca6ed9f46f57e8f39db48b6eadef943e53fc35645e9" height="450px" dock="Python: Aufgabensammlung – Aufgabe 2"}

```python
def verdoppeln(zahl):
    return 2 * zahl

def plus_drei(zahl):
    print(zahl + 3)

def preis(anzahl, einzelpreis):
    return anzahl * einzelpreis

p = preis(3, 4)
q = verdoppeln(p) - 5
plus_drei(q)
print(p, q)
```

:::

:::::

:::collapsible{title="Lösung"}

a) `p = preis(3, 4) = 12`, `q = verdoppeln(12) - 5 = 19`. Ausgabe: zuerst `22` (aus `plus_drei(19)`), dann `12 19`.

b) `verdoppeln(verdoppeln(3))` = `verdoppeln(6)` = 12, `preis(2, 5)` = 10 → Ausgabe `22`. Der innere Aufruf wird zuerst ausgewertet.

c) Zuerst wird `8` ausgegeben (das `print` in `plus_drei`). Danach bricht das Programm mit einem `TypeError` ab: `plus_drei` hat kein `return`, `r` bekommt deshalb keinen Wert (`None`), und mit `None` kann man nicht rechnen.

d)

```python
def plus_drei(zahl):
    return zahl + 3
```

Dann ist `r = 8` und `print(r * 2)` gibt `16` aus (und sonst nichts).

:::

## Teil B: Logik

### Aufgabe 3: Ausdrücke auswerten

:::snippet{#aufgabe}
Es gilt:

```python
a = 4
b = 15
regen = True
wochenende = False
```

a) Gib für jeden Ausdruck an, ob er `True` oder `False` ergibt.

```python
a < 5 and b < 5                    # 1
a < 5 or b < 5                     # 2
not regen and b > 10               # 3
not (regen and b > 10)             # 4
regen or wochenende and a > b      # 5
(regen or wochenende) and a > b    # 6
not wochenende and not regen       # 7
not (wochenende and regen)         # 8
```

b) Erkläre mit den Vorfahrtsregeln, warum 5 und 6 verschiedene Ergebnisse liefern.

c) Schreibe Ausdruck 5 so mit Klammern auf, wie Python ihn liest.
:::

:::::collapsible{title="Selbst prüfen"}

::::multievent{id="turtle-ka-8-a3"}

a) Ergebnisse der acht Ausdrücke

**1** – a < 5 and b < 5 → {r1{True}} {r1{!False}}

**2** – a < 5 or b < 5 → {r2{!True}} {r2{False}}

**3** – not regen and b > 10 → {r3{True}} {r3{!False}}

**4** – not (regen and b > 10) → {r4{True}} {r4{!False}}

**5** – regen or wochenende and a > b → {r5{!True}} {r5{False}}

**6** – (regen or wochenende) and a > b → {r6{True}} {r6{!False}}

**7** – not wochenende and not regen → {r7{True}} {r7{!False}}

**8** – not (wochenende and regen) → {r8{!True}} {r8{False}}

{h{Setze zuerst für jeden Vergleich True oder False ein. Dann gilt: Klammern zuerst, dann not, dann and, zuletzt or.}}
{H{Richtig! Alle acht Ausdrücke stimmen.}}

c) Wie liest Python Ausdruck 5?

{r9{(regen or wochenende) and a > b}}

{r9{!regen or (wochenende and a > b)}}

{r9{regen or wochenende and (a > b)}} – nur der Vergleich steht in Klammern

{h{Welcher Operator bindet stärker: and oder or?}}
{H{Richtig! and bindet stärker als or.}}

::::

:::codebude{id="7299e63850932f000db4ff19a9c337b2b863d343ca3e1f8b13ac348178ef95cf" height="400px" dock="Python: Aufgabensammlung – Aufgabe 3"}

```python
a = 4
b = 15
regen = True
wochenende = False

print(a < 5 and b < 5)
```

:::

:::::

:::collapsible{title="Lösung"}

a)

| Nr. | Rechnung | Ergebnis |
| --- | --- | --- |
| 1 | `True and False` | `False` |
| 2 | `True or False` | `True` |
| 3 | `False and True` | `False` |
| 4 | `not (True and True)` = `not True` | `False` |
| 5 | `True or (False and False)` = `True or False` | `True` |
| 6 | `(True or False) and False` = `True and False` | `False` |
| 7 | `True and False` | `False` |
| 8 | `not (False and True)` = `not False` | `True` |

b) `and` bindet stärker als `or`. In 5 wird zuerst `wochenende and a > b` ausgewertet (`False`); danach `regen or False` – `regen` ist wahr, also `True`. In 6 erzwingt die Klammer, dass zuerst das `or` ausgewertet wird (`True`); danach steht `True and False`, also `False`.

c) `regen or (wochenende and a > b)`

:::

### Aufgabe 4: Wahrheitstafeln

:::snippet{#aufgabe}
a) Vervollständige die Wahrheitstafel.

| `a` | `b` | `a and b` | `not (a and b)` | `not a or not b` |
| --- | --- | --- | --- | --- |
| `False` | `False` | | | |
| `False` | `True` | | | |
| `True` | `False` | | | |
| `True` | `True` | | | |

b) Vergleiche die beiden letzten Spalten. Setze `a = hat_hunger` und `b = ist_muede` ein und beschreibe in einem Satz, wann `not (a and b)` wahr ist.

c) Stelle in deinem Heft die Wahrheitstafel für drei Variablen `a`, `b`, `c` auf (8 Zeilen) mit den Spalten `a and b or c` und `a and (b or c)`. Markiere die Zeilen, in denen sich die beiden Ausdrücke unterscheiden, und erkläre, was diese Zeilen gemeinsam haben.
:::

::textinput{placeholder="not (hat_hunger and ist_muede) ist wahr, wenn ..."}

:::::collapsible{title="Selbst prüfen"}

::::multievent{id="turtle-ka-8-a4"}

a) Wahrheitstafel

| a | b | a and b | not (a and b) | not a or not b |
| --- | --- | --- | --- | --- |
| False | False | {S1{False}} | {S2{True}} | {S3{True}} |
| False | True | {S1{False}} | {S2{True}} | {S3{True}} |
| True | False | {S1{False}} | {S2{True}} | {S3{True}} |
| True | True | {S1{True}} | {S2{False}} | {S3{False}} |

{h{and ist nur wahr, wenn beide Seiten wahr sind. or ist wahr, sobald eine Seite wahr ist.}}
{H{Richtig! Die beiden letzten Spalten stimmen überein.}}

c) In wie vielen der acht Zeilen unterscheiden sich a and b or c und a and (b or c)? {z{2}}

{h{Vergleiche die beiden Spalten Zeile für Zeile. Schau besonders auf die Zeilen, in denen a falsch ist.}}
{H{Richtig! Genau dann, wenn a falsch und c wahr ist.}}

::::

:::::

:::collapsible{title="Lösung"}

a)

| `a` | `b` | `a and b` | `not (a and b)` | `not a or not b` |
| --- | --- | --- | --- | --- |
| `False` | `False` | `False` | `True` | `True` |
| `False` | `True` | `False` | `True` | `True` |
| `True` | `False` | `False` | `True` | `True` |
| `True` | `True` | `True` | `False` | `False` |

b) Die Spalten stimmen überein. `not (hat_hunger and ist_muede)` ist wahr, wenn man **nicht beides gleichzeitig** ist – also nicht hungrig oder nicht müde (oder keins von beidem).

c)

| `a` | `b` | `c` | `a and b or c` | `a and (b or c)` |
| --- | --- | --- | --- | --- |
| `False` | `False` | `False` | `False` | `False` |
| **`False`** | **`False`** | **`True`** | **`True`** | **`False`** |
| `False` | `True` | `False` | `False` | `False` |
| **`False`** | **`True`** | **`True`** | **`True`** | **`False`** |
| `True` | `False` | `False` | `False` | `False` |
| `True` | `False` | `True` | `True` | `True` |
| `True` | `True` | `False` | `True` | `True` |
| `True` | `True` | `True` | `True` | `True` |

Unterschied nur, wenn `a` falsch und `c` wahr ist: Ohne Klammer reicht das wahre `c` hinter dem `or`; mit Klammer ist `a and …` wegen des falschen `a` immer falsch.

:::

### Aufgabe 5: Regeln als Bedingungen

:::snippet{#aufgabe}
Die Variablen `temperatur` (Zahl), `regen` und `wind` (Wahrheitswerte) beschreiben das Wetter.

a) Schreibe jede Regel als Bedingung in Python.

1. Die Temperatur liegt zwischen 15 und 25 Grad (beide Grenzen gehören dazu).
2. Es regnet nicht und es ist nicht windig.
3. Es ist kälter als 0 Grad oder wärmer als 30 Grad.
4. Es ist weder regnerisch noch windig, und es sind mindestens 20 Grad.
5. Es regnet, aber es ist nicht kalt (unter 10 Grad gilt als kalt).

b) Beschreibe in einem Satz, wann die Bedingung wahr ist:

```python
not regen and (temperatur > 25 or not wind)
```
:::

::textinput{placeholder="Die Bedingung ist wahr, wenn ..."}

:::::collapsible{title="Selbst prüfen"}

::::multievent{id="turtle-ka-8-a5"}

a) Welche Bedingung passt zu Regel 4 „Es ist weder regnerisch noch windig, und es sind mindestens 20 Grad“? (Mehrfachauswahl)

{c1{!not (regen or wind) and temperatur >= 20}}

{c1{!not regen and not wind and temperatur >= 20}}

{c1{not regen or not wind and temperatur >= 20}}

{c1{not (regen and wind) and temperatur > 20}}

{h{„weder … noch“ heißt: beides nicht. „mindestens 20“ schließt die 20 mit ein.}}
{H{Richtig! Beide Schreibweisen sind gleichwertig.}}

b) Bei welchem Wetter ist not regen and (temperatur > 25 or not wind) wahr? (Mehrfachauswahl)

{c2{Es regnet, 30 Grad, kein Wind.}}

{c2{!Kein Regen, 30 Grad, windig.}}

{c2{!Kein Regen, 18 Grad, kein Wind.}}

{c2{Kein Regen, 18 Grad, windig.}}

{h{Prüfe zuerst den Regen. Ist es trocken, muss es entweder wärmer als 25 Grad oder windstill sein.}}
{H{Richtig! Regnet es, ist die Bedingung immer falsch.}}

::::

:::::

:::collapsible{title="Lösung"}

a)

1. `temperatur >= 15 and temperatur <= 25`
2. `not regen and not wind` (gleichwertig: `not (regen or wind)`)
3. `temperatur < 0 or temperatur > 30`
4. `not (regen or wind) and temperatur >= 20`
5. `regen and not temperatur < 10` (gleichwertig: `regen and temperatur >= 10`)

b) Die Bedingung ist wahr, wenn es nicht regnet und es außerdem entweder wärmer als 25 Grad oder nicht windig ist. Regnet es, ist sie immer falsch.

:::

## Teil C: Logik und Funktionen zusammen

### Aufgabe 6: Punktmuster

:::snippet{#aufgabe}
Die Turtle startet in der Mitte und schaut nach rechts. Ein Kästchen entspricht 40 Pixeln.

```python
from turtle import *

def muster(anzahl, grenze):
    for i in range(anzahl):
        if i % 2 == 1 and i < grenze:
            dot(30)
        else:
            dot(10)
        forward(40)

penup()
goto(-160, 80)
muster(9, 6)
goto(-160, -80)
muster(7, 3)
```

![Leeres Raster von -200 bis 200 in beiden Richtungen, ein Kästchen entspricht 40 Pixeln](./08-raster.png)

a) Zeichne auf Karopapier (oder in eine Kopie des Rasters), was das Programm zeichnet. Unterscheide große und kleine Punkte deutlich.

b) Ändere jeweils **nur die Bedingung** in Zeile 5. Für den Aufruf `muster(9, 6)` sollen groß werden:

1. nur der erste und der letzte Punkt – die Bedingung soll auch für andere Werte von `anzahl` stimmen,
2. alle Punkte außer dem mittleren (`i = 4`),
3. die ersten drei und die letzten zwei Punkte.
:::

:::::collapsible{title="Selbst prüfen"}

::::multievent{id="turtle-ka-8-a6"}

a) Wie viele große Punkte gibt es in der oberen Reihe? {z{3}} – in der unteren Reihe? {z{1}}

An welchen x-Koordinaten liegen die großen Punkte der oberen Reihe? (Mehrfachauswahl)

{c1{-160}} {c1{!-120}} {c1{-80}} {c1{!-40}} {c1{0}} {c1{!40}} {c1{80}} {c1{120}} {c1{160}}

{h{Mach eine Tabelle mit i, x und der Bedingung. Die Turtle startet bei -160 und geht pro Durchlauf 40 weiter.}}
{H{Richtig! Groß sind i = 1, 3 und 5. In der unteren Reihe ist nur i = 1 kleiner als 3.}}

b) Welche Bedingung macht nur den ersten und den letzten Punkt groß – für jede Anzahl?

{r1{i == 0 or i == 8}}

{r1{i == 0 and i == anzahl - 1}}

{r1{!i == 0 or i == anzahl - 1}}

{r1{i == 1 or i == anzahl}}

{h{i läuft von 0 bis anzahl - 1. Kann i gleichzeitig zwei verschiedene Werte haben?}}
{H{Richtig! Mit i == 8 würde es nur für anzahl = 9 stimmen.}}

::::

:::codebude{id="c70ccdff27362c286f1009b082d51eccd5a6154c34d1e5a30661c3f099e1e780" height="550px" dock="Python: Aufgabensammlung – Aufgabe 6"}

```python
from turtle import *

def muster(anzahl, grenze):
    for i in range(anzahl):
        if i % 2 == 1 and i < grenze:
            dot(30)
        else:
            dot(10)
        forward(40)

penup()
goto(-160, 80)
muster(9, 6)
goto(-160, -80)
muster(7, 3)
```

:::

:::::

:::collapsible{title="Lösung"}

a)

![Obere Reihe: neun Punkte, groß bei x = -120, -40 und 40. Untere Reihe: sieben Punkte, groß nur bei x = -120](./08-raster-loesung.png)

Obere Reihe (`muster(9, 6)`, y = 80): neun Punkte von -160 bis 160, groß bei `i` = 1, 3, 5 (x = -120, -40, 40).

Untere Reihe (`muster(7, 3)`, y = -80): sieben Punkte von -160 bis 80, groß nur bei `i` = 1 (x = -120) – `i` = 3 und 5 sind zwar ungerade, aber nicht kleiner als 3.

Keine Linien, weil der Stift oben ist.

b)

1. `i == 0 or i == anzahl - 1` – mit `i == 8` stimmt es nur für `anzahl = 9`.
2. `i != 4` oder `not i == 4`
3. `i < 3 or i >= 7` (auch `i <= 2 or i > 6`)

:::

### Aufgabe 7: Funktionen mit Wahrheitswert

:::snippet{#aufgabe}
Schreibe die Funktionen in dein Heft. Jede soll `True` oder `False` **zurückgeben**.

a) `ist_teenager(alter)`: wahr für ein Alter von 13 bis einschließlich 19.

b) `am_rand(x, y)`: wahr, wenn der Punkt (x | y) **außerhalb** des Feldes liegt, das in x- und y-Richtung von -200 bis 200 reicht.

c) `freier_eintritt(alter, schuelerausweis)`: Im Museum ist der Eintritt frei für Kinder unter 6 Jahren, für Menschen ab 65 Jahren und für alle mit Schülerausweis. `schuelerausweis` ist ein Wahrheitswert.

Übertrage deine Funktionen danach in den Editor und klicke auf **Testen**.
:::

:::::collapsible{title="Selbst prüfen"}

:::codebude{id="a1ef5373b1eaeb52fd7761a0c0c2cf886477c1f21069f724500d11497a700678" height="450px" dock="Python: Aufgabensammlung – Aufgabe 7"}

```python
def ist_teenager(alter):
    # Deine Lösung zu a)
    return False


def am_rand(x, y):
    # Deine Lösung zu b)
    return False


def freier_eintritt(alter, schuelerausweis):
    # Deine Lösung zu c)
    return False
```

```python file="test_1.py" role="test" hidden
from main import *


def test_1_ist_teenager_stimmt_auch_an_den_grenzen_13_und_19():
    fehler = []
    for alter, erwartet in [(12, False), (13, True), (16, True), (19, True), (20, False)]:
        if ist_teenager(alter) != erwartet:
            fehler.append("ist_teenager(" + str(alter) + ") sollte " + str(erwartet) + " sein")
    assert len(fehler) == 0, f"{fehler[0]}"
```

```python file="test_2.py" role="test" hidden
from main import *


def test_2_am_rand_stimmt_auch_genau_auf_der_grenze():
    fehler = []
    for x, y, erwartet in [(0, 0, False), (200, 200, False), (-200, 0, False), (201, 0, True), (0, -201, True), (-250, 300, True)]:
        if am_rand(x, y) != erwartet:
            fehler.append("am_rand(" + str(x) + ", " + str(y) + ") sollte " + str(erwartet) + " sein")
    assert len(fehler) == 0, f"{fehler[0]}"
```

```python file="test_3.py" role="test" hidden
from main import *


def test_3_freier_eintritt_stimmt_auch_an_den_grenzen_6_und():
    fehler = []
    for alter, ausweis, erwartet in [(5, False, True), (6, False, False), (64, False, False), (65, False, True), (30, True, True), (30, False, False)]:
        if freier_eintritt(alter, ausweis) != erwartet:
            fehler.append("freier_eintritt(" + str(alter) + ", " + str(ausweis) + ") sollte " + str(erwartet) + " sein")
    assert len(fehler) == 0, f"{fehler[0]}"
```

:::

:::::

:::collapsible{title="Lösung"}

```python
def ist_teenager(alter):
    return alter >= 13 and alter <= 19

def am_rand(x, y):
    return x < -200 or x > 200 or y < -200 or y > 200

def freier_eintritt(alter, schuelerausweis):
    return alter < 6 or alter >= 65 or schuelerausweis
```

Fassungen mit `if … return True` und `else: return False` sind ebenso richtig. Bei `am_rand` genügt **eine** verletzte Grenze, deshalb `or` – anders als bei „im Feld“, wo alle Grenzen gleichzeitig eingehalten sein müssen (`and`).

:::

### Aufgabe 8: Fehler mit Testfällen finden

:::snippet{#aufgabe}
a) Mia hat geschrieben:

```python
def ist_teenager(alter):
    return alter > 13 and alter < 19
```

Gib zwei Aufrufe an, bei denen Mias Funktion ein falsches Ergebnis liefert. Begründe, warum man beim Testen genau solche Werte wählen sollte.

b) Die Funktion soll prüfen, ob eine Zahl gerade **und** positiv ist:

```python
def gerade_und_positiv(zahl):
    if zahl % 2 == 0:
        return True
    if zahl > 0:
        return True
    return False
```

Gib einen Aufruf an, bei dem die Funktion ein falsches Ergebnis liefert, und erkläre den Fehler. Gib eine richtige Fassung an.
:::

:::::collapsible{title="Selbst prüfen"}

::::multievent{id="turtle-ka-8-a8"}

a) Bei welchen Aufrufen liefert Mias Funktion ein falsches Ergebnis? (Mehrfachauswahl)

{c1{ist_teenager(12)}} {c1{!ist_teenager(13)}} {c1{ist_teenager(16)}} {c1{!ist_teenager(19)}} {c1{ist_teenager(20)}}

{h{Überlege zuerst, was richtig wäre. Dann rechne Mias Bedingung für jeden Wert aus.}}
{H{Richtig! Die Fehler zeigen sich nur an den Grenzen.}}

b) Bei welchen Aufrufen liefert gerade_und_positiv ein falsches Ergebnis? (Mehrfachauswahl)

{c2{gerade_und_positiv(4)}} {c2{!gerade_und_positiv(-4)}} {c2{!gerade_und_positiv(3)}} {c2{gerade_und_positiv(-3)}} {c2{!gerade_und_positiv(0)}}

{h{Die Funktion gibt schon True zurück, wenn die erste Bedingung stimmt. Und: Ist 0 positiv?}}
{H{Richtig! Die Funktion wirkt wie ein or statt wie ein and.}}

::::

:::codebude{id="7291bee19866acac7dec05ddb061c678e7d6eca5858822c44cbdb7942e08b466" height="400px" dock="Python: Aufgabensammlung – Aufgabe 8"}

```python
def ist_teenager(alter):
    return alter > 13 and alter < 19


def gerade_und_positiv(zahl):
    if zahl % 2 == 0:
        return True
    if zahl > 0:
        return True
    return False


print(ist_teenager(16))
print(gerade_und_positiv(4))
```

:::

:::::

:::collapsible{title="Lösung"}

a) `ist_teenager(13)` und `ist_teenager(19)` liefern `False`, richtig wäre `True`. Es sind **Grenzwerte**: Genau dort wechselt das Ergebnis, und Fehler wie `>` statt `>=` fallen nur an der Grenze auf. Ein Wert wie 16 hätte den Fehler nicht gezeigt.

b) `gerade_und_positiv(-4)` liefert `True`, obwohl -4 nicht positiv ist. Die Funktion gibt schon `True` zurück, wenn **eine** der beiden Bedingungen erfüllt ist (auch `gerade_und_positiv(3)` liefert `True`) – sie wirkt wie ein `or`. Richtig:

```python
def gerade_und_positiv(zahl):
    return zahl % 2 == 0 and zahl > 0
```

:::

### Aufgabe 9: Funktionen wiederverwenden

:::snippet{#aufgabe}
Benutze in jeder Teilaufgabe eine bereits vorhandene Funktion.

a) Gegeben ist `ist_gerade(zahl)`, die `True` für gerade Zahlen zurückgibt. Schreibe `ist_ungerade(zahl)`.

b) Schreibe `im_feld(x, y)` mithilfe deiner Funktion `am_rand` aus Aufgabe 7 b).

c) Die Feldgrenze soll von 200 auf 180 geändert werden. Erkläre, warum es sich jetzt auszahlt, dass `im_feld` die Funktion `am_rand` benutzt.
:::

:::::collapsible{title="Selbst prüfen"}

:::codebude{id="e2dcf9def5db399508cab1e0c3785fd581cd662f9ecaf77073e8ebe2c700fb48" height="450px" dock="Python: Aufgabensammlung – Aufgabe 9"}

```python
def ist_gerade(zahl):
    return zahl % 2 == 0


def am_rand(x, y):
    return x < -200 or x > 200 or y < -200 or y > 200


def ist_ungerade(zahl):
    # Deine Lösung zu a)
    return False


def im_feld(x, y):
    # Deine Lösung zu b)
    return False
```

```python file="test_1.py" role="test" hidden
from main import *


def test_1_ist_ungerade_stimmt():
    assert ist_ungerade(7) == True and ist_ungerade(8) == False and ist_ungerade(0) == False, "ist_ungerade(7) sollte True, ist_ungerade(8) und ist_ungerade(0) sollten False sein"
```

```python file="test_2.py" role="test" hidden
from main import *


def test_2_im_feld_stimmt_auch_genau_auf_der_grenze():
    assert im_feld(0, 0) == True and im_feld(200, -200) == True and im_feld(201, 0) == False and im_feld(0, -300) == False, "im_feld(0, 0) und im_feld(200, -200) sollten True, im_feld(201, 0) und im_feld(0, -300) False sein"
```

:::

:::::

:::collapsible{title="Lösung"}

```python
def ist_ungerade(zahl):
    return not ist_gerade(zahl)

def im_feld(x, y):
    return not am_rand(x, y)
```

c) Die Grenze steht nur an einer Stelle, in `am_rand`. Ändert man sie dort, stimmt `im_feld` automatisch mit. Hätte man die Grenzen in beiden Funktionen hingeschrieben, müsste man an zwei Stellen ändern – und könnte eine vergessen.

:::

## Zusatz

### Aufgabe 10: Kürzer schreiben

:::snippet{#aufgabe}
Schreibe kürzer, ohne dass sich die Wirkung ändert.

(1)

```python
if fertig == True:
    print("Geschafft")
```

(2)

```python
def ist_volljaehrig(alter):
    if alter >= 18:
        return True
    else:
        return False
```

(3) ohne `not`

```python
if not (x < 0 or x > 100):
    dot(10)
```
:::

:::::collapsible{title="Selbst prüfen"}

::::multievent{id="turtle-ka-8-a10"}

(3) Welche Bedingung hat dieselbe Wirkung wie not (x < 0 or x > 100)?

{r1{x < 0 and x > 100}}

{r1{x >= 0 or x <= 100}}

{r1{!x >= 0 and x <= 100}}

{r1{x > 0 and x < 100}}

{h{x soll weder kleiner als 0 noch größer als 100 sein. Achte auch auf die Grenzen 0 und 100.}}
{H{Richtig! Aus not (… or …) wird „beides nicht“ – also ein and.}}

::::

:::::

:::collapsible{title="Lösung"}

1. `if fertig:` – die Variable ist schon ein Wahrheitswert.
2. `return alter >= 18` – der Vergleich liefert selbst schon `True` oder `False`.
3. `if x >= 0 and x <= 100:` – aus `not (… or …)` wird „beides nicht“: `x` ist nicht kleiner als 0 **und** nicht größer als 100.

:::
